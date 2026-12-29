import { randomUUID } from "node:crypto";
import { mkdir, readdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { get, list, put } from "@vercel/blob";

export type InquiryStatus = "new" | "contacted";

export interface Inquiry {
  id: string;
  createdAt: string;
  source: "contact" | "newsletter";
  name: string;
  email: string;
  company: string;
  jobtitle: string;
  industry: string;
  message: string;
}

export interface SavedInquiry extends Inquiry {
  status: InquiryStatus;
}

const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function isBlobStorage() {
  if (process.env.VERCEL) {
    if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) {
      throw new Error("Persistent inquiry storage is not configured on Vercel.");
    }
    return true;
  }
  return false;
}

function prefix() {
  return process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
    ? `inquiries-${process.env.VERCEL_ENV}`
    : "inquiries";
}

function directory() {
  return path.resolve(
    /*turbopackIgnore: true*/ process.env.INQUIRIES_DIR ||
      path.join(/*turbopackIgnore: true*/ process.cwd(), ".data", "inquiries")
  );
}

async function write(name: string, value: unknown, overwrite = false) {
  const content = JSON.stringify(value, null, 2);
  if (isBlobStorage()) {
    await put(`${prefix()}/${name}`, content, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: overwrite,
      contentType: "application/json",
    });
    return;
  }
  const dir = directory();
  await mkdir(dir, { recursive: true, mode: 0o700 });
  const target = path.join(dir, name);
  const temp = path.join(dir, `${name}.${randomUUID()}.tmp`);
  await writeFile(temp, content, { mode: 0o600, flag: "wx" });
  await rename(temp, target);
}

async function read<T>(name: string): Promise<T | null> {
  if (isBlobStorage()) {
    const result = await get(`${prefix()}/${name}`, { access: "private", useCache: false });
    if (!result) return null;
    if (result.statusCode !== 200) throw new Error("Could not read inquiry.");
    return (await new Response(result.stream).json()) as T;
  }
  try {
    return JSON.parse(await readFile(path.join(directory(), name), "utf8")) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export function validInquiryId(id: unknown): id is string {
  return typeof id === "string" && idPattern.test(id);
}

export async function saveInquiry(data: Omit<Inquiry, "id" | "createdAt">): Promise<Inquiry> {
  const inquiry: Inquiry = { ...data, id: randomUUID(), createdAt: new Date().toISOString() };
  await write(`${inquiry.id}.json`, inquiry);
  return inquiry;
}

export async function listInquiries(): Promise<SavedInquiry[]> {
  const files = new Map<string, () => Promise<unknown>>();
  if (isBlobStorage()) {
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: `${prefix()}/`, cursor, limit: 1000 });
      for (const blob of page.blobs) {
        const name = blob.pathname.slice(prefix().length + 1);
        files.set(name, () => read(name));
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
  } else {
    try {
      for (const name of await readdir(directory())) files.set(name, () => read(name));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }

  const names = [...files.keys()].filter((name) => name.endsWith(".json") && validInquiryId(name.slice(0, -5)));
  const inquiries: SavedInquiry[] = [];
  for (let i = 0; i < names.length; i += 10) {
    const batch = await Promise.all(
      names.slice(i, i + 10).map(async (name) => {
        const inquiry = (await files.get(name)!()) as Inquiry | null;
        if (!inquiry) return null;
        const statusName = `${inquiry.id}.status.json`;
        const status = files.has(statusName)
          ? ((await files.get(statusName)!()) as { status: InquiryStatus } | null)
          : null;
        return { ...inquiry, status: status?.status || "new" } as SavedInquiry;
      })
    );
    for (const inquiry of batch) if (inquiry) inquiries.push(inquiry);
  }
  return inquiries.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function updateInquiryStatus(id: string, status: InquiryStatus): Promise<boolean> {
  if (!validInquiryId(id)) return false;
  const inquiry = await read<Inquiry>(`${id}.json`);
  if (!inquiry) return false;
  await write(`${id}.status.json`, { status, updatedAt: new Date().toISOString() }, true);
  return true;
}

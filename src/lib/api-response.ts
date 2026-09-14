import { NextResponse } from "next/server";

export type ApiIssue = { field: string; message: string };

export type ApiBody = {
  ok: boolean;
  error?: string;
  issues?: ApiIssue[];
  dev?: boolean;
};

export function apiJson(status: number, body: ApiBody) {
  return NextResponse.json(body, { status });
}

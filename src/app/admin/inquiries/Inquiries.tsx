"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { InquiryStatus, SavedInquiry } from "@/lib/inquiries";
import "./inquiries.css";

function csvCell(value: string) {
  const safe = /^[\s]*[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export default function Inquiries() {
  const [inquiries, setInquiries] = useState<SavedInquiry[]>([]);
  const [password, setPassword] = useState("");
  const [input, setInput] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [updating, setUpdating] = useState<string | null>(null);

  const load = useCallback(async (secret: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/inquiries/", {
        cache: "no-store",
        headers: {
          "x-inquiries-request": "1",
          ...(secret ? { "x-inquiries-password": encodeURIComponent(secret) } : {}),
        },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (res.status === 401) {
          setAuthenticated(false);
          setInquiries([]);
        }
        setError(res.status === 401 && !secret ? "" : data.error || "Could not load inquiries.");
        return;
      }
      setInquiries(data.inquiries);
      setPassword(secret);
      setAuthenticated(true);
      setInput("");
    } catch {
      setError("Could not load inquiries. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => void load(""), 0);
    return () => clearTimeout(timer);
  }, [load]);

  async function changeStatus(id: string, status: InquiryStatus) {
    setUpdating(id);
    setError("");
    try {
      const res = await fetch("/api/admin/inquiries/", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-inquiries-request": "1",
          ...(password ? { "x-inquiries-password": encodeURIComponent(password) } : {}),
        },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Could not update inquiry.");
      setInquiries((items) => items.map((item) => (item.id === id ? { ...item, status } : item)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update inquiry.");
    } finally {
      setUpdating(null);
    }
  }

  const visible = inquiries.filter((item) => {
    if (filter !== "all" && item.status !== filter) return false;
    const text = [item.name, item.email, item.company, item.jobtitle, item.industry, item.message].join(" ").toLowerCase();
    return text.includes(query.trim().toLowerCase());
  });

  function download() {
    const rows = [
      ["Submitted at", "Source", "Status", "Name", "Email", "Company", "Job title", "Industry", "Project requirements"],
      ...visible.map((i) => [
        i.createdAt,
        i.source === "newsletter" ? "Newsletter" : "Contact form",
        i.status === "contacted" ? "Contacted" : "New",
        i.name,
        i.email,
        i.company,
        i.jobtitle,
        i.industry,
        i.message,
      ]),
    ];
    const blob = new Blob(["\ufeff" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `deepedge-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function login(e: FormEvent) {
    e.preventDefault();
    void load(input);
  }

  return (
    <main className="inquiries">
      <div className="inquiries-head">
        <div>
          <h1>Website inquiries</h1>
          {authenticated && (
            <p>
              {inquiries.length} total · {inquiries.filter((i) => i.status === "new").length} new
            </p>
          )}
        </div>
        {authenticated && (
          <div className="inquiries-actions">
            <button type="button" onClick={() => void load(password)} disabled={loading}>Refresh</button>
            <button type="button" className="inquiries-primary" onClick={download} disabled={!visible.length}>Download CSV</button>
            {password && (
              <button type="button" onClick={() => {
                setAuthenticated(false);
                setPassword("");
                setInquiries([]);
              }}>Sign out</button>
            )}
          </div>
        )}
      </div>

      {error && <p className="inquiries-error" role="alert">{error}</p>}

      {!authenticated && !loading && (
        <form className="inquiries-login" onSubmit={login}>
          <label htmlFor="inquiries-password">Admin password</label>
          <input id="inquiries-password" type="password" autoComplete="current-password" value={input} onChange={(e) => setInput(e.target.value)} required />
          <button className="inquiries-primary" type="submit">View inquiries</button>
        </form>
      )}

      {authenticated && (
        <>
          <div className="inquiries-filters">
            <input type="search" aria-label="Search inquiries" placeholder="Search by name, email, company, or message" value={query} onChange={(e) => setQuery(e.target.value)} />
            <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All inquiries</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
            </select>
          </div>
          {!visible.length && <div className="inquiries-empty">{inquiries.length ? "No inquiries match your search." : "No inquiries yet. New submissions will appear here."}</div>}
          <div className="inquiries-list">
            {visible.map((item) => (
              <article className="inquiry" key={item.id}>
                <div className="inquiry-head">
                  <div>
                    <h2>{item.name}</h2>
                    <p className="inquiry-meta">
                      <time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleString()}</time>
                      {" · "}{item.source === "newsletter" ? "Newsletter" : "Contact form"}
                    </p>
                  </div>
                  <span className={`inquiry-status ${item.status}`}>{item.status === "new" ? "New" : "Contacted"}</span>
                </div>
                <dl>
                  <div><dt>Email</dt><dd><a href={`mailto:${encodeURIComponent(item.email).replace(/%40/g, "@")}`}>{item.email}</a></dd></div>
                  {item.company && <div><dt>Company</dt><dd>{item.company}</dd></div>}
                  {item.jobtitle && <div><dt>Job title</dt><dd>{item.jobtitle}</dd></div>}
                  {item.industry && <div><dt>Industry</dt><dd>{item.industry}</dd></div>}
                </dl>
                <p className="inquiry-message">{item.message}</p>
                <div className="inquiries-actions">
                  <a className="inquiries-primary inquiries-link" href={`mailto:${encodeURIComponent(item.email).replace(/%40/g, "@")}?subject=${encodeURIComponent("Your inquiry to DeepEdge")}`}>Reply by email</a>
                  <button type="button" disabled={updating === item.id} onClick={() => void changeStatus(item.id, item.status === "new" ? "contacted" : "new")}>
                    {item.status === "new" ? "Mark as contacted" : "Mark as new"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
      {loading && <p role="status">Loading inquiries…</p>}
    </main>
  );
}

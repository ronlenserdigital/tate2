"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Upload, Loader2, CheckCircle2, XCircle, Users } from "lucide-react";
import { formatPhone } from "@/lib/utils";
import {
  PageHeader,
  Card,
  CardHeader,
  CardTitle,
  EmptyState,
  Chip,
  Button,
  Stat,
} from "@/components/ui";

interface Contact {
  id: string;
  name: string;
  phone: string;
  lastServiceDate: string | null;
  serviceType: string | null;
  totalSpend: number | null;
  notes: string | null;
  isDormant: boolean;
  priorityScore: number;
  segment: string;
  status: string;
}

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [uploadResult, setUploadResult] = useState<{ imported: number; skipped: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadContacts = useCallback(async () => {
    setLoading(true);
    try {
      const r = await fetch("/api/contacts");
      const d = await r.json();
      setContacts(d.contacts || []);
    } catch {
      setError("Failed to load contacts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  async function handleFile(file: File) {
    setUploading(true);
    setError("");
    setUploadResult(null);
    const form = new FormData();
    form.append("file", file);
    try {
      const r = await fetch("/api/contacts/upload", { method: "POST", body: form });
      const d = await r.json();
      if (!r.ok) {
        setError(d.error || "Upload failed");
        return;
      }
      setUploadResult({ imported: d.imported, skipped: d.skipped });
      await loadContacts();
    } catch {
      setError("Upload failed");
    } finally {
      setUploading(false);
    }
  }

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [loadContacts] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const segments = {
    high_value_dormant: contacts.filter((c) => c.segment === "high_value_dormant").length,
    standard_dormant: contacts.filter((c) => c.segment === "standard_dormant").length,
    recent_or_active: contacts.filter((c) => c.segment === "recent_or_active").length,
  };

  const segmentChip = (seg: string) => {
    if (seg === "high_value_dormant") return <Chip tone="warm">High value</Chip>;
    if (seg === "standard_dormant") return <Chip tone="neutral">Dormant</Chip>;
    if (seg === "recent_or_active") return <Chip tone="brand">Recent</Chip>;
    return <Chip tone="neutral">{seg}</Chip>;
  };

  return (
    <div>
      <PageHeader
        title="Contacts"
        description="Upload your customer list — CSV or Excel. We only strictly need a phone number."
        action={
          <Button onClick={() => inputRef.current?.click()} disabled={uploading}>
            <Upload className="h-4 w-4" />
            Upload list
          </Button>
        }
      />

      <input
        ref={inputRef}
        type="file"
        accept=".csv,.xlsx,.xls"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />

      {error && (
        <div className="mb-6 flex items-start gap-2.5 rounded-md px-4 py-3 bg-[var(--danger-soft)] text-[var(--danger-ink)] border border-[var(--danger-soft)]">
          <XCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {uploadResult && (
        <div className="mb-6 flex items-start gap-2.5 rounded-md px-4 py-3 bg-[var(--brand-soft)] text-brand-ink border border-[color-mix(in_oklch,var(--brand)_20%,var(--border))]">
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
          <span className="text-sm">
            Imported <strong className="tnum">{uploadResult.imported}</strong> contacts.{" "}
            {uploadResult.skipped > 0 && (
              <>
                <strong className="tnum">{uploadResult.skipped}</strong> skipped (duplicates or missing phone).
              </>
            )}
          </span>
        </div>
      )}

      {loading ? (
        <div className="card px-8 py-16 flex items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-faint" />
        </div>
      ) : contacts.length === 0 ? (
        <div
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className="card px-8 py-20 text-center cursor-pointer border-dashed hover:border-[var(--brand)] hover:bg-[var(--brand-soft)]/40 transition-colors"
          style={{ borderStyle: "dashed" }}
        >
          <div className="flex flex-col items-center gap-4">
            {uploading ? (
              <Loader2 className="h-8 w-8 text-[var(--brand)] animate-spin" />
            ) : (
              <Upload className="h-8 w-8 text-faint" />
            )}
            <div>
              <p className="text-ink font-medium">
                {uploading ? "Uploading…" : "Drop your customer list here"}
              </p>
              <p className="text-sm text-muted mt-1">
                CSV or Excel (.xlsx). Needs a phone column at minimum.
              </p>
            </div>
            {!uploading && (
              <p className="text-xs text-subtle max-w-sm">
                Name, last service date, service type, and spend will make messages more
                personal — but none are required.
              </p>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Stat label="Total" value={contacts.length.toLocaleString()} />
            <Stat
              label="High-value dormant"
              value={segments.high_value_dormant.toLocaleString()}
              tone="warm"
            />
            <Stat label="Dormant" value={segments.standard_dormant.toLocaleString()} />
            <Stat label="Recent / active" value={segments.recent_or_active.toLocaleString()} />
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-faint" />
                <CardTitle>{contacts.length.toLocaleString()} contacts</CardTitle>
              </div>
              <button
                onClick={() => inputRef.current?.click()}
                className="text-xs font-medium text-brand-ink hover:text-ink transition-colors"
              >
                + Upload more
              </button>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-app bg-sunken/50">
                    <Th>Name</Th>
                    <Th>Phone</Th>
                    <Th>Last service</Th>
                    <Th>Type</Th>
                    <Th className="text-right">Spend</Th>
                    <Th>Segment</Th>
                    <Th className="text-right">Score</Th>
                    <Th>Status</Th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((c) => (
                    <tr
                      key={c.id}
                      className="border-b border-app last:border-0 hover:bg-sunken transition-colors"
                    >
                      <Td className="font-medium text-ink">{c.name || <span className="text-faint">—</span>}</Td>
                      <Td className="font-mono text-muted text-[0.8125rem]">{formatPhone(c.phone)}</Td>
                      <Td className="text-muted text-[0.8125rem]">
                        {c.lastServiceDate ? (
                          new Date(c.lastServiceDate).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "2-digit",
                          })
                        ) : (
                          <span className="text-faint">—</span>
                        )}
                      </Td>
                      <Td className="text-muted">
                        {c.serviceType || <span className="text-faint">—</span>}
                      </Td>
                      <Td className="text-right font-medium text-ink tnum">
                        {c.totalSpend ? (
                          `$${c.totalSpend.toLocaleString()}`
                        ) : (
                          <span className="text-faint font-normal">—</span>
                        )}
                      </Td>
                      <Td>{segmentChip(c.segment)}</Td>
                      <Td>
                        <div className="flex items-center gap-2 justify-end">
                          <div className="h-1 w-14 rounded-full overflow-hidden bg-[var(--border)]">
                            <div
                              className="h-full bg-[var(--brand)]"
                              style={{ width: `${c.priorityScore}%` }}
                            />
                          </div>
                          <span className="text-xs text-subtle tnum w-6 text-right">
                            {c.priorityScore}
                          </span>
                        </div>
                      </Td>
                      <Td>
                        {c.status === "OPTED_OUT" ? (
                          <Chip tone="danger">Opted out</Chip>
                        ) : (
                          <Chip tone="neutral">Active</Chip>
                        )}
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

function Th({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <th
      className={`px-5 py-2.5 text-left text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-subtle ${className}`}
    >
      {children}
    </th>
  );
}

function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-5 py-3 text-sm align-middle ${className}`}>{children}</td>;
}

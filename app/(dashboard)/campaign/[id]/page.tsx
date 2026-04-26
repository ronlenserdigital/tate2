"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Loader2,
  Send,
  Edit3,
  Check,
  X,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { formatPhone } from "@/lib/utils";
import {
  Card,
  CardHeader,
  CardTitle,
  Button,
  Chip,
  Textarea,
} from "@/components/ui";

interface CampaignContact {
  id: string;
  messageBody: string;
  status: string;
  sentAt: string | null;
  contact: {
    id: string;
    name: string;
    phone: string;
    serviceType: string | null;
    segment: string;
  };
}

interface Campaign {
  id: string;
  status: string;
  sentCount: number;
  warmLeads: number;
  contacts: CampaignContact[];
}

export default function CampaignDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [editVal, setEditVal] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    fetch(`/api/campaigns/${id}`)
      .then((r) => r.json())
      .then((d) => {
        setCampaign(d.campaign);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  async function saveEdit(ccId: string) {
    await fetch(`/api/campaigns/${id}/messages/${ccId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messageBody: editVal }),
    });
    setCampaign((prev) =>
      prev
        ? {
            ...prev,
            contacts: prev.contacts.map((c) =>
              c.id === ccId ? { ...c, messageBody: editVal } : c
            ),
          }
        : prev
    );
    setEditId(null);
  }

  async function sendCampaign() {
    setSending(true);
    setError("");
    try {
      const r = await fetch(`/api/campaigns/${id}/send`, { method: "POST" });
      const d = await r.json();
      if (!r.ok) {
        setError(d.error || "Send failed");
        return;
      }
      setSent(true);
      const updated = await fetch(`/api/campaigns/${id}`).then((r) => r.json());
      setCampaign(updated.campaign);
    } catch {
      setError("Send failed");
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return (
      <div className="card px-8 py-16 flex items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-faint" />
      </div>
    );
  }

  if (!campaign) {
    return (
      <div>
        <Link href="/campaign" className="text-sm text-muted hover:text-ink inline-flex items-center gap-1.5 mb-6">
          <ArrowLeft className="h-3.5 w-3.5" /> Campaigns
        </Link>
        <p className="text-muted">Campaign not found.</p>
      </div>
    );
  }

  const pending = campaign.contacts.filter((c) => c.status === "PENDING").length;
  const sentCount = campaign.contacts.filter((c) => c.status === "SENT").length;
  const isReady = campaign.status === "READY";
  const isComplete = campaign.status === "COMPLETE";

  return (
    <div>
      <Link
        href="/campaign"
        className="text-sm text-muted hover:text-ink inline-flex items-center gap-1.5 mb-4"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Campaigns
      </Link>

      <div className="flex items-start justify-between gap-6 mb-8">
        <div className="space-y-1.5">
          <h1 className="text-display-md font-display text-ink">Campaign review</h1>
          <p className="text-[0.9375rem] text-muted max-w-xl">
            <span className="tnum font-medium text-ink">{campaign.contacts.length}</span>{" "}
            messages drafted. Click the pencil to edit any one. Nothing sends until you
            approve.
          </p>
        </div>

        {isReady && (
          <div className="flex flex-col items-end gap-1.5">
            <Button onClick={sendCampaign} disabled={sending} size="lg">
              {sending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> Approve &amp; send{" "}
                  <span className="tnum">{pending}</span>
                </>
              )}
            </Button>
            <p className="text-xs text-subtle">
              Staggered over ~{Math.round(pending * 0.4)} minutes
            </p>
          </div>
        )}

        {isComplete && (
          <div className="card px-4 py-3 flex items-center gap-2.5 bg-[var(--brand-soft)] border-[color-mix(in_oklch,var(--brand)_20%,var(--border))]">
            <CheckCircle2 className="h-4 w-4 text-[var(--brand)]" />
            <span className="text-sm font-medium text-brand-ink">
              Complete — <span className="tnum">{sentCount}</span> sent
            </span>
          </div>
        )}
      </div>

      {sent && (
        <div className="mb-6 rounded-md px-4 py-3 bg-[var(--brand-soft)] text-brand-ink text-sm border border-[color-mix(in_oklch,var(--brand)_20%,var(--border))] flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Messages are delivering. Replies will land in your Inbox.
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-md px-4 py-3 bg-[var(--danger-soft)] text-[var(--danger-ink)] text-sm border border-[var(--danger-soft)]">
          {error}
        </div>
      )}

      {sending && (
        <div className="card px-5 py-4 mb-6 bg-sunken flex items-center gap-3">
          <Loader2 className="h-4 w-4 text-[var(--brand)] animate-spin shrink-0" />
          <div>
            <p className="text-sm font-medium text-ink">Sending via Twilio…</p>
            <p className="text-xs text-subtle mt-0.5">May take a minute for large lists.</p>
          </div>
        </div>
      )}

      <Card>
        <div className="divide-y divide-[var(--border)]">
          {campaign.contacts.map((cc) => (
            <div key={cc.id} className="px-5 py-5">
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-ink text-[0.9375rem]">
                    {cc.contact.name || "—"}
                  </span>
                  <span className="text-xs text-subtle font-mono">
                    {formatPhone(cc.contact.phone)}
                  </span>
                  {cc.contact.serviceType && (
                    <span className="text-xs text-subtle">· {cc.contact.serviceType}</span>
                  )}
                </div>
                <div>
                  {cc.status === "SENT" ? (
                    <Chip tone="brand">
                      <Check className="h-3 w-3" /> Sent
                    </Chip>
                  ) : cc.status === "FAILED" ? (
                    <Chip tone="danger">Failed</Chip>
                  ) : (
                    <Chip tone="neutral">Pending</Chip>
                  )}
                </div>
              </div>

              {editId === cc.id ? (
                <div className="flex gap-2 items-start">
                  <Textarea
                    value={editVal}
                    onChange={(e) => setEditVal(e.target.value)}
                    rows={3}
                    maxLength={320}
                    className="flex-1 !bg-white font-mono text-[13px] leading-relaxed"
                  />
                  <div className="flex flex-col gap-1.5">
                    <button
                      onClick={() => saveEdit(cc.id)}
                      className="h-8 w-8 inline-flex items-center justify-center rounded-md bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)] transition-colors"
                      aria-label="Save"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="h-8 w-8 inline-flex items-center justify-center rounded-md bg-sunken text-muted hover:text-ink hover:bg-[var(--border)] transition-colors"
                      aria-label="Cancel"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-2">
                  <div className="flex-1 rounded-md px-3.5 py-2.5 bg-sunken text-[0.9375rem] text-ink leading-relaxed border border-[var(--border)]">
                    {cc.messageBody}
                  </div>
                  {!isComplete && cc.status !== "SENT" && (
                    <button
                      onClick={() => {
                        setEditId(cc.id);
                        setEditVal(cc.messageBody);
                      }}
                      className="h-8 w-8 inline-flex items-center justify-center rounded-md text-faint hover:text-ink hover:bg-sunken transition-colors"
                      aria-label="Edit"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}
              <p className="text-[10px] text-faint tnum mt-1.5 text-right">
                {cc.messageBody.length} / 320
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

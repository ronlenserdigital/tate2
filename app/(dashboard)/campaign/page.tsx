"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Loader2, Sparkles, ChevronRight, Megaphone } from "lucide-react";
import {
  PageHeader,
  Card,
  EmptyState,
  Chip,
  Button,
  LinkButton,
} from "@/components/ui";

interface Campaign {
  id: string;
  status: string;
  sentCount: number;
  warmLeads: number;
  createdAt: string;
  _count: { contacts: number };
}

export default function CampaignListPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/campaigns")
      .then((r) => r.json())
      .then((d) => setCampaigns(d.campaigns || []))
      .finally(() => setLoading(false));
  }, []);

  async function createCampaign() {
    setCreating(true);
    setError("");
    try {
      const r = await fetch("/api/campaigns/create", { method: "POST" });
      const d = await r.json();
      if (!r.ok) {
        setError(d.error || "Failed to create campaign");
        return;
      }
      window.location.href = `/campaign/${d.campaignId}`;
    } catch {
      setError("Network error");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="Campaigns"
        description="Each campaign pulls your dormant contacts and writes a personal SMS for each one. You review before anything sends."
        action={
          <Button onClick={createCampaign} disabled={creating}>
            {creating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Generating…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> New campaign
              </>
            )}
          </Button>
        }
      />

      {creating && (
        <div className="card px-5 py-4 mb-6 bg-[var(--brand-soft)] border-[color-mix(in_oklch,var(--brand)_20%,var(--border))] flex items-start gap-3">
          <Loader2 className="h-4 w-4 text-[var(--brand)] animate-spin shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-brand-ink">Writing your messages…</p>
            <p className="text-sm text-muted mt-0.5">
              Segmenting your contacts and drafting personalized SMS. Takes 30–60 seconds.
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-md px-4 py-3 bg-[var(--danger-soft)] text-[var(--danger-ink)] text-sm border border-[var(--danger-soft)]">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card px-8 py-16 flex items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-faint" />
        </div>
      ) : campaigns.length === 0 ? (
        <EmptyState
          icon={<Megaphone className="h-7 w-7" />}
          title="No campaigns yet"
          description="Upload your contacts first, then start your first campaign. We&rsquo;ll write the messages — you approve before they send."
          action={
            <div className="flex items-center gap-2">
              <LinkButton href="/contacts" variant="secondary">Upload contacts</LinkButton>
              <Button onClick={createCampaign} disabled={creating}>
                <Sparkles className="h-4 w-4" /> Start first campaign
              </Button>
            </div>
          }
        />
      ) : (
        <Card>
          <div className="divide-y divide-[var(--border)]">
            {campaigns.map((c) => (
              <Link
                key={c.id}
                href={`/campaign/${c.id}`}
                className="flex items-center justify-between px-5 py-4 hover:bg-sunken transition-colors group"
              >
                <div className="flex items-center gap-5">
                  <div className="text-xs font-mono text-faint tnum min-w-[70px]">
                    {new Date(c.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                  <div>
                    <p className="text-[0.9375rem] font-medium text-ink">
                      Campaign · {c._count.contacts.toLocaleString()} contacts
                    </p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-subtle">
                      {c.sentCount > 0 && (
                        <span className="tnum">{c.sentCount.toLocaleString()} sent</span>
                      )}
                      {c.warmLeads > 0 && (
                        <span className="text-warm font-medium tnum">
                          {c.warmLeads.toLocaleString()} warm leads
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <StatusChip status={c.status} />
                  <ChevronRight className="h-4 w-4 text-faint group-hover:text-ink transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function StatusChip({ status }: { status: string }) {
  const tone =
    status === "COMPLETE" ? "brand" :
    status === "SENDING" ? "brand" :
    status === "READY" ? "warm" :
    status === "GENERATING" ? "brand" :
    "neutral";
  const label =
    status === "COMPLETE" ? "Complete" :
    status === "SENDING" ? "Sending" :
    status === "READY" ? "Ready to send" :
    status === "GENERATING" ? "Generating" :
    status === "DRAFT" ? "Draft" :
    status.toLowerCase();
  return <Chip tone={tone as "brand" | "warm" | "neutral"}>{label}</Chip>;
}

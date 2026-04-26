"use client";

import { useState, useEffect } from "react";
import { Save, Loader2, CheckCircle2 } from "lucide-react";
import {
  PageHeader,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  Field,
  Input,
  Textarea,
  Button,
} from "@/components/ui";

interface Business {
  name: string;
  ownerName: string;
  ownerPhone: string;
  twilioFromNumber: string;
  voiceNotes: string;
  calendlyUrl: string;
  dormantDays: number;
}

export default function SettingsPage() {
  const [form, setForm] = useState<Business>({
    name: "",
    ownerName: "",
    ownerPhone: "",
    twilioFromNumber: "",
    voiceNotes: "",
    calendlyUrl: "",
    dormantDays: 90,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.business) setForm(d.business);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      const r = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!r.ok) {
        const d = await r.json();
        setError(d.error || "Failed to save");
      } else {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="card px-8 py-16 flex items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-faint" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <PageHeader
        title="Settings"
        description="Tell us how you talk and who gets alerts. We use this so every message sounds like you wrote it yourself."
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Business profile</CardTitle>
            <CardDescription>The basics about you and your shop.</CardDescription>
          </CardHeader>
          <div className="px-6 py-5 space-y-4 border-t border-app">
            <Field label="Business name">
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Acme Plumbing"
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Your first name">
                <Input
                  value={form.ownerName}
                  onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                  placeholder="Mike"
                />
              </Field>
              <Field
                label="Your cell"
                hint="We text you here when a lead is ready to book."
              >
                <Input
                  value={form.ownerPhone}
                  onChange={(e) => setForm({ ...form, ownerPhone: e.target.value })}
                  placeholder="+1 555 123 4567"
                />
              </Field>
            </div>
            <Field
              label="Twilio number"
              hint="The number your customers receive texts from. Buy one in the Twilio console."
            >
              <Input
                value={form.twilioFromNumber}
                onChange={(e) =>
                  setForm({ ...form, twilioFromNumber: e.target.value })
                }
                placeholder="+1 555 987 6543"
              />
            </Field>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your voice</CardTitle>
            <CardDescription>
              How do you actually text? The more specific, the better every message reads.
            </CardDescription>
          </CardHeader>
          <div className="px-6 py-5 space-y-4 border-t border-app">
            <Field
              label="Voice notes"
              hint="Short sentences. Phrases you use. What you&rsquo;d never say."
            >
              <Textarea
                value={form.voiceNotes}
                onChange={(e) => setForm({ ...form, voiceNotes: e.target.value })}
                rows={5}
                placeholder={`Short sentences. Say "hey" not "hello". Local & down-to-earth. Dry humor. I say "no worries" and "whenever works" a lot. Never corporate.`}
              />
            </Field>
            <Field
              label="Calendly link"
              hint="Optional. We drop it in when a customer is ready to book."
            >
              <Input
                value={form.calendlyUrl}
                onChange={(e) => setForm({ ...form, calendlyUrl: e.target.value })}
                placeholder="https://calendly.com/your-name/15min"
              />
            </Field>
            <Field
              label="Dormant window"
              hint="How many days since last service before we count a contact as dormant."
            >
              <Input
                type="number"
                value={form.dormantDays}
                onChange={(e) =>
                  setForm({
                    ...form,
                    dormantDays: parseInt(e.target.value) || 0,
                  })
                }
                placeholder="90"
              />
            </Field>
          </div>
        </Card>

        {error && (
          <div className="rounded-md px-4 py-3 bg-[var(--danger-soft)] text-[var(--danger-ink)] text-sm border border-[var(--danger-soft)]">
            {error}
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          {saved && (
            <span className="text-sm text-[var(--brand-ink)] font-medium inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" /> Saved
            </span>
          )}
          <Button type="submit" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Saving…
              </>
            ) : (
              <>
                <Save className="h-4 w-4" /> Save settings
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}

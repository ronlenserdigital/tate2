import Papa from "papaparse";
import { toE164 } from "./utils";

export interface NormalizedContact {
  name: string;
  phone: string;
  email?: string;
  lastServiceDate?: Date;
  serviceType?: string;
  totalSpend?: number;
  notes?: string;
}

const COLUMN_ALIASES: Record<string, string[]> = {
  name: ["name", "full name", "customer name", "client", "contact"],
  phone: ["phone", "mobile", "cell", "phone number", "telephone", "sms"],
  email: ["email", "e-mail", "email address"],
  lastServiceDate: ["last_service_date", "last service", "last visit", "last job", "service date", "date"],
  serviceType: ["service", "service type", "job type", "product", "description"],
  totalSpend: ["total_spend", "total", "amount", "lifetime value", "ltv", "revenue", "paid"],
  notes: ["notes", "memo", "comments", "details"],
};

function norm(s: string) {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

function mapColumns(headers: string[]): Record<string, string> {
  const lower = Object.fromEntries(headers.map((h) => [norm(h), h]));
  const result: Record<string, string> = {};
  for (const [canonical, aliases] of Object.entries(COLUMN_ALIASES)) {
    for (const a of aliases) {
      if (lower[norm(a)]) {
        result[canonical] = lower[norm(a)];
        break;
      }
    }
  }
  return result;
}

function parseDate(val: string | undefined): Date | undefined {
  if (!val) return undefined;
  const d = new Date(val);
  return isNaN(d.getTime()) ? undefined : d;
}

function parseSpend(val: string | undefined): number | undefined {
  if (!val) return undefined;
  const n = parseFloat(val.replace(/[^0-9.\-]/g, ""));
  return isNaN(n) ? undefined : n;
}

export async function normalizeCSV(buffer: Buffer): Promise<NormalizedContact[]> {
  const text = buffer.toString("utf-8");
  const result = Papa.parse<Record<string, string>>(text, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim(),
  });

  if (!result.data.length) return [];
  const headers = Object.keys(result.data[0]);
  const mapping = mapColumns(headers);

  if (!mapping.phone) {
    throw new Error("No phone column found. Expected headers like: phone, mobile, cell");
  }

  const contacts: NormalizedContact[] = [];
  const seen = new Set<string>();

  for (const row of result.data) {
    const rawPhone = row[mapping.phone] ?? "";
    const phone = toE164(rawPhone);
    if (!phone || seen.has(phone)) continue;
    seen.add(phone);

    const name = (row[mapping.name ?? ""] ?? "").trim() || "Customer";
    contacts.push({
      name,
      phone,
      email: mapping.email ? (row[mapping.email] ?? "").trim() || undefined : undefined,
      lastServiceDate: parseDate(mapping.lastServiceDate ? row[mapping.lastServiceDate] : undefined),
      serviceType: mapping.serviceType ? (row[mapping.serviceType] ?? "").trim() || undefined : undefined,
      totalSpend: parseSpend(mapping.totalSpend ? row[mapping.totalSpend] : undefined),
      notes: mapping.notes ? (row[mapping.notes] ?? "").trim() || undefined : undefined,
    });
  }

  return contacts;
}

export async function normalizeXLSX(buffer: Buffer): Promise<NormalizedContact[]> {
  const XLSX = await import("xlsx");
  const wb = XLSX.read(buffer, { type: "buffer", cellDates: true });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: "" });

  if (!rows.length) return [];
  const headers = Object.keys(rows[0]);
  const mapping = mapColumns(headers);

  if (!mapping.phone) {
    throw new Error("No phone column found. Expected headers like: phone, mobile, cell");
  }

  const contacts: NormalizedContact[] = [];
  const seen = new Set<string>();

  for (const row of rows) {
    const rawPhone = String(row[mapping.phone] ?? "");
    const phone = toE164(rawPhone);
    if (!phone || seen.has(phone)) continue;
    seen.add(phone);

    const name = String(row[mapping.name ?? ""] ?? "").trim() || "Customer";
    const rawDate = mapping.lastServiceDate ? row[mapping.lastServiceDate] : undefined;
    let lastServiceDate: Date | undefined;
    if (rawDate instanceof Date) {
      lastServiceDate = rawDate;
    } else if (rawDate) {
      lastServiceDate = parseDate(String(rawDate));
    }

    contacts.push({
      name,
      phone,
      email: mapping.email ? String(row[mapping.email] ?? "").trim() || undefined : undefined,
      lastServiceDate,
      serviceType: mapping.serviceType ? String(row[mapping.serviceType] ?? "").trim() || undefined : undefined,
      totalSpend: parseSpend(mapping.totalSpend ? String(row[mapping.totalSpend] ?? "") : undefined),
      notes: mapping.notes ? String(row[mapping.notes] ?? "").trim() || undefined : undefined,
    });
  }

  return contacts;
}

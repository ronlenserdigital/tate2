import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  value: number | null | undefined,
  opts: { currency?: string; maximumFractionDigits?: number } = {}
): string {
  if (value == null || Number.isNaN(value)) return "—";
  const { currency = "USD", maximumFractionDigits = 0 } = opts;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits,
  }).format(value);
}

export function toE164(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const digits = String(raw).replace(/[^\d+]/g, "");
  if (!digits) return null;
  if (digits.startsWith("+")) {
    const rest = digits.slice(1).replace(/\D/g, "");
    if (rest.length < 8 || rest.length > 15) return null;
    return `+${rest}`;
  }
  const onlyDigits = digits.replace(/\D/g, "");
  if (onlyDigits.length === 10) return `+1${onlyDigits}`;
  if (onlyDigits.length === 11 && onlyDigits.startsWith("1")) return `+${onlyDigits}`;
  if (onlyDigits.length >= 8 && onlyDigits.length <= 15) return `+${onlyDigits}`;
  return null;
}

export function formatPhone(phone: string | null | undefined): string {
  if (!phone) return "";
  const e164 = phone.startsWith("+") ? phone : toE164(phone) ?? phone;
  const m = e164.match(/^\+1(\d{3})(\d{3})(\d{4})$/);
  if (m) return `(${m[1]}) ${m[2]}-${m[3]}`;
  return e164;
}

export function timeAgo(input: Date | string | number | null | undefined): string {
  if (input == null) return "";
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) return "";

  const diffMs = Date.now() - d.getTime();
  const diffSec = Math.round(diffMs / 1000);
  const absSec = Math.abs(diffSec);
  const future = diffSec < 0;

  const units: Array<[number, Intl.RelativeTimeFormatUnit]> = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.34524, "week"],
    [12, "month"],
    [Number.POSITIVE_INFINITY, "year"],
  ];

  let value = absSec;
  let unit: Intl.RelativeTimeFormatUnit = "second";
  for (const [divisor, u] of units) {
    if (value < divisor) {
      unit = u;
      break;
    }
    value /= divisor;
    unit = u;
  }

  const rounded = Math.round(value);
  const rtf = new Intl.RelativeTimeFormat("en-US", { numeric: "auto" });
  return rtf.format(future ? rounded : -rounded, unit);
}

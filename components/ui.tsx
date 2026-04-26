import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BtnSize = "sm" | "md" | "lg";
type BtnVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant;
  size?: BtnSize;
}
export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const variantClass =
    variant === "primary" ? "btn-primary" :
    variant === "secondary" ? "btn-secondary" :
    variant === "ghost" ? "btn-ghost" :
    "btn-danger";
  const sizeClass = size === "sm" ? "btn-sm" : size === "lg" ? "btn-lg" : "";
  return (
    <button className={cn("btn", variantClass, sizeClass, className)} {...props} />
  );
}

interface LinkBtnProps extends React.ComponentProps<typeof Link> {
  variant?: BtnVariant;
  size?: BtnSize;
}
export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  ...props
}: LinkBtnProps) {
  const variantClass =
    variant === "primary" ? "btn-primary" :
    variant === "secondary" ? "btn-secondary" :
    variant === "ghost" ? "btn-ghost" :
    "btn-danger";
  const sizeClass = size === "sm" ? "btn-sm" : size === "lg" ? "btn-lg" : "";
  return (
    <Link className={cn("btn", variantClass, sizeClass, className)} {...props} />
  );
}

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("card", className)} {...props} />;
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col gap-1 px-6 py-5", className)}
      {...props}
    />
  );
}

export function CardBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-6 py-5", className)} {...props} />;
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn("text-[0.9375rem] font-semibold text-ink leading-tight", className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-muted leading-relaxed", className)}
      {...props}
    />
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn("input-base", className)} {...props} />
  )
);
Input.displayName = "Input";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn("input-base resize-none", className)}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";

interface FieldProps {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}
export function Field({ label, hint, required, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[0.8125rem] font-medium text-ink flex items-center gap-1">
        {label}
        {required && <span className="text-[var(--danger)]">*</span>}
      </span>
      {children}
      {hint && <span className="text-xs text-subtle">{hint}</span>}
    </label>
  );
}

type ChipTone = "neutral" | "brand" | "warm" | "danger";
interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: ChipTone;
}
export function Chip({ tone = "neutral", className, ...props }: ChipProps) {
  const toneClass =
    tone === "brand" ? "chip-brand" :
    tone === "warm" ? "chip-warm" :
    tone === "danger" ? "chip-danger" :
    "chip-neutral";
  return <span className={cn("chip", toneClass, className)} {...props} />;
}

interface StatProps {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  tone?: "neutral" | "brand" | "warm";
}
/**
 * Stat — editorial hairline column. No card background, no border box.
 * Each stat sits on its own top rule with label-caps above and a large
 * tabular-numerals value. Use inside a parent with `.stat-row` for the
 * connected-column look (horizontal dividers between) or inside any grid
 * for standalone columns.
 */
export function Stat({ label, value, sub, tone = "neutral" }: StatProps) {
  const valueColor =
    tone === "brand" ? "text-brand-ink" :
    tone === "warm" ? "text-warm" :
    "text-ink";
  return (
    <div className="px-5 pt-4 pb-5 flex flex-col gap-2">
      <div className="label-caps text-muted">{label}</div>
      <div
        className={cn(
          "text-[2.25rem] font-semibold tnum leading-[0.95] tracking-[-0.02em]",
          valueColor,
        )}
      >
        {value}
      </div>
      {sub && <div className="text-xs text-subtle leading-snug">{sub}</div>}
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  /** Document-style code shown above the title, e.g. "E_002 / No data yet". */
  code?: string;
}
export function EmptyState({ title, description, action, icon, code }: EmptyStateProps) {
  return (
    <div className="card px-8 py-14 flex flex-col items-center text-center gap-4">
      {icon && <div className="text-[var(--ink-faint)]">{icon}</div>}
      <div className="space-y-2 max-w-sm">
        {code && <div className="label-mono text-faint">{code}</div>}
        <div className="text-base font-semibold text-ink">{title}</div>
        {description && <p className="text-sm text-muted leading-relaxed">{description}</p>}
      </div>
      {action && <div className="pt-1">{action}</div>}
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  /** Small document-style eyebrow above the title, e.g. "01 / Overview". */
  eyebrow?: string;
  /** Render a hairline rule below the header. Default true. */
  rule?: boolean;
}
export function PageHeader({
  title,
  description,
  action,
  eyebrow,
  rule = true,
}: PageHeaderProps) {
  return (
    <header className={cn("pt-1", rule ? "pb-6 mb-8 hairline-bottom" : "mb-8")}>
      <div className="flex items-start justify-between gap-6">
        <div className="space-y-2 min-w-0">
          {eyebrow && <div className="label-mono text-subtle">{eyebrow}</div>}
          <h1 className="text-display-md font-display text-ink tracking-[-0.025em] leading-[1.05]">
            {title}
          </h1>
          {description && (
            <p className="text-[0.9375rem] text-muted max-w-xl leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0 pt-1">{action}</div>}
      </div>
    </header>
  );
}

export function SectionTitle({
  children,
  action,
}: {
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4 mb-3">
      <h2 className="label-mono text-subtle">{children}</h2>
      {action}
    </div>
  );
}

export function KeyValue({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5 border-b border-app last:border-0">
      <span className="text-sm text-muted">{label}</span>
      <span className="text-sm text-ink font-medium tnum">{value}</span>
    </div>
  );
}

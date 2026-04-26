"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import {
  Home,
  Users,
  Send,
  Inbox,
  Sliders,
  CreditCard,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/components/mark";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  match?: (path: string) => boolean;
};

const primaryNav: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: Home },
  { href: "/contacts", label: "Contacts", icon: Users },
  { href: "/campaign", label: "Campaigns", icon: Send, match: (p) => p.startsWith("/campaign") },
  { href: "/inbox", label: "Inbox", icon: Inbox },
];

const secondaryNav: NavItem[] = [
  { href: "/settings", label: "Settings", icon: Sliders },
  { href: "/billing", label: "Billing", icon: CreditCard },
];

interface SidebarProps {
  businessName?: string | null;
  isAdmin?: boolean;
  warmLeadCount?: number;
}

export function Sidebar({ businessName, isAdmin, warmLeadCount = 0 }: SidebarProps) {
  const path = usePathname();

  const link = (item: NavItem) => {
    const active = item.match ? item.match(path) : path === item.href;
    const Icon = item.icon;
    const isInbox = item.href === "/inbox";
    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          "group relative flex items-center gap-3 pl-4 pr-2.5 py-[7px] text-[0.875rem] transition-colors",
          active
            ? "nav-accent text-ink font-medium"
            : "text-muted hover:text-ink hover:bg-[color-mix(in_oklch,var(--paper-deep)_55%,transparent)]",
        )}
      >
        <Icon
          className={cn(
            "h-[15px] w-[15px] shrink-0",
            active ? "text-[var(--brand)]" : "text-[var(--ink-faint)] group-hover:text-muted",
          )}
        />
        <span className="flex-1">{item.label}</span>
        {isInbox && warmLeadCount > 0 && (
          <span className="chip chip-warm text-[10px] px-1.5 py-0.5 tnum">{warmLeadCount}</span>
        )}
      </Link>
    );
  };

  return (
    <aside className="w-60 shrink-0 flex flex-col h-screen bg-paper fixed top-0 left-0 border-r border-rule-faint">
      {/* Brand block */}
      <div className="px-4 pt-6 pb-5 hairline-bottom-faint">
        <Link
          href="/dashboard"
          className="block text-ink hover:opacity-90 transition-opacity"
        >
          <Wordmark size="md" />
          {businessName && (
            <div className="mt-2.5 pl-[26px] label-mono text-subtle truncate">
              {businessName}
            </div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-5 overflow-y-auto">
        <div className="px-5 pb-2 label-mono text-faint">Primary</div>
        <div className="space-y-[2px] pb-5">{primaryNav.map(link)}</div>

        <div className="px-5 pb-2 pt-1 label-mono text-faint">Office</div>
        <div className="space-y-[2px]">{secondaryNav.map(link)}</div>

        {isAdmin && (
          <>
            <div className="px-5 pb-2 pt-5 label-mono text-faint">Admin</div>
            <div className="space-y-[2px]">
              {link({ href: "/admin/clients", label: "All clients", icon: Building2 })}
            </div>
          </>
        )}
      </nav>

      {/* User block */}
      <div className="px-4 py-4 hairline-top-faint">
        <div className="flex items-center gap-3">
          <UserButton
            appearance={{
              elements: {
                avatarBox: "w-7 h-7",
                userButtonTrigger: "focus:outline-none",
              },
            }}
          />
          <div className="min-w-0 flex-1 leading-none">
            <div className="label-mono text-faint">Signed in</div>
            <div className="mt-1.5 text-[12px] text-muted truncate">Account</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

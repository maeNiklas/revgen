"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Building2, Users, HandCoins } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Översikt", icon: LayoutDashboard },
  { href: "/companies", label: "Företag", icon: Building2 },
  { href: "/contacts", label: "Kontakter", icon: Users },
  { href: "/deals", label: "Deals", icon: HandCoins },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {links.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

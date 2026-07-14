"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@/components/sign-out-button";
import { cn } from "@/lib/utils";
import { dashboardNavItems } from "./nav";

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-eq-outline-variant/40 bg-eq-surface-container-low">
      <div className="flex h-16 items-center border-b border-eq-outline-variant/40 px-5">
        <Link
          href="/"
          className="font-heading text-xl font-bold tracking-tighter text-[#8ff5ff]"
        >
          EquiSynth
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {dashboardNavItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 font-heading text-sm font-medium transition-colors",
                isActive
                  ? "bg-[#8ff5ff]/10 text-[#8ff5ff]"
                  : "text-eq-secondary/70 hover:bg-eq-surface-container-high hover:text-eq-secondary",
              )}
            >
              <Icon className="size-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-eq-outline-variant/40 p-4">
        <SignOutButton />
      </div>
    </aside>
  );
}

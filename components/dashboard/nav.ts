import {
  Briefcase,
  LayoutDashboard,
  Link2,
  type LucideIcon,
} from "lucide-react";

export type DashboardNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const dashboardNavItems: DashboardNavItem[] = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Broker Connections",
    href: "/dashboard/brokers",
    icon: Link2,
  },
  {
    label: "Holdings",
    href: "/dashboard/holdings",
    icon: Briefcase,
  },
];

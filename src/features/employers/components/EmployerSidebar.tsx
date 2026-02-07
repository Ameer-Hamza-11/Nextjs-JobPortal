"use client";

import { employerNavItems, NavItem } from "@/config/constant";
import { handleLogoutAction } from "@/features/auth/server/auth.action";
import { isLinkActive } from "@/lib/navigation-utils";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  User,
  Plus,
  Briefcase,
  Bookmark,
  CreditCard,
  Building,
  Settings,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
// import { URLPattern } from "next/server";

const base = "/employer-dashboard";

const navigationItems = [
  { name: "Overview", icon: LayoutDashboard, href: base + "/" },
  { name: "Employers Profile", icon: User },
  { name: "Post a Job", icon: Plus, href: base + "/jobs/create" },
  { name: "My Jobs", icon: Briefcase, href: base + "/jobs" },
  { name: "Saved Candidate", icon: Bookmark },
  { name: "Plans & Billing", icon: CreditCard },
  { name: "All Companies", icon: Building },
  { name: "Settings", icon: Settings, href: base + "/settings" },
];

const EmployerSidebar = () => {
  const pathname = usePathname();
  console.log("pathname:", pathname);

  // function isLinkActive({ href, pathname }: { href?: string; pathname: string }) {
  //   if (!href) return false; // href na ho = never active

  //   const cleanHref = href.replace(/\/$/, "");
  //   const cleanPath = pathname.replace(/\/$/, "");

  //   // EXACT match (perfect match)
  //   if (cleanPath === cleanHref) return true;

  //   // Nested routes ONLY for pages that are not "/"
  //   if (cleanHref !== base && cleanPath.startsWith(cleanHref + "/")) return true;

  //   return false;
  // }

  return (
    <div className="w-64 bg-card border-r border-border fixed bottom-0 top-0">
      <div className="p-6">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          Employers Dashboard
        </h2>
      </div>

      <nav className="px-3 space-y-1">
        {employerNavItems.map((curNav: NavItem) => {
          const Icon = curNav.icon;
          const active = isLinkActive(pathname, curNav.href, curNav.exact);
          return (
            <Link
              key={curNav.name}
              href={curNav.href || "#"}
              className={cn(
                " flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                active
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
            >
              <Icon />
              {curNav.name}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-6 left-3 right-3">
        <button
          onClick={handleLogoutAction}
          className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors w-full"
        >
          <LogOut className="h-4 w-4" />
          Log-out
        </button>
      </div>
    </div>
  );
};

export default EmployerSidebar;

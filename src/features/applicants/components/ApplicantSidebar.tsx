"use client";

import { applicantNavItems, NavItem } from "@/config/constant";
import { handleLogoutAction } from "@/features/auth/server/auth.action";
import { isLinkActive } from "@/lib/navigation-utils";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Search,
  Briefcase,
  Bookmark,
  Settings,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { URLPattern } from "next/server";

const ApplicantSidebar = () => {
  const pathname = usePathname();
  console.log("pathname:", pathname);

  // function isLinkActive({
  //   href,
  //   pathname,
  //   base = "/",
  // }: {
  //   href: string;
  //   pathname: string;
  //   base?: string;
  // }) {
  //   try {
  //     const normalizedHref = href.replace(/\/$/, "") || "/";
  //     const pattern = new URLPattern({
  //       pathname: normalizedHref === base ? base : `${normalizedHref}{/*}?`,
  //     });
  //     return pattern.test({ pathname });
  //   } catch (error) {
  //     return pathname.startsWith(href);
  //   }
  // }

  return (
    <div className="w-64 bg-card border-r border-border fixed bottom-0 top-0">
      <div className="p-6">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          Applicant Dashboard
        </h2>
      </div>

      <nav className="px-3 space-y-1">
        {applicantNavItems.map((curNav: NavItem) => {
          const Icon = curNav.icon;
          const active = isLinkActive(pathname, curNav.href, curNav.exact);
          console.log("pathname: curNav.href: ", curNav.href);

          return (
            <Link
              key={curNav.name}
              href={curNav.href || "#"}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                active
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
            >
              <Icon className="h-4 w-4" />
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

export default ApplicantSidebar;

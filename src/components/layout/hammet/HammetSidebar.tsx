"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  BookOpen,
  Newspaper,
  LifeBuoy,
  TicketPercent,
  ChevronLeft,
  ChevronRight,
  FileText,
  Home,
  LogOut,
  Menu,
  ScrollText,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

import { useAuth } from "@/lib/auth/auth-context";
import { getAllHammetAiSchools } from "@/lib/api/hammet";
import type { AiSchool } from "@/lib/api/types";
import { useTheme } from "@/lib/use-theme";
import { canManageAdmins, canManageBlog, canManageCoupons, canManageSupport, canViewLearnerSummary, canViewLogs } from "@/lib/utils/roles";

const baseNavigation = [
  {
    label: "Dashboard",
    href: "/hammet",
    icon: Home,
  },
  {
    label: "AI Schools",
    href: "/hammet/ai-schools",
    icon: BookOpen,
  },
  {
    label: "Courses",
    href: "/hammet/courses",
    icon: FileText,
  },
  {
    label: "Learners",
    href: "/hammet/learners",
    icon: Users,
  },
];

const adminsNavigation = {
  label: "Administrators",
  href: "/hammet/admins",
  icon: ShieldCheck,
};

const couponsNavigation = {
  label: "Coupons",
  href: "/hammet/coupons",
  icon: TicketPercent,
};

const supportNavigation = {
  label: "Support",
  href: "/hammet/support",
  icon: LifeBuoy,
};

const blogNavigation = { label: "Blog", href: "/hammet/blog", icon: Newspaper };

const logsNavigation = {
  label: "Logs",
  href: "/hammet/logs",
  icon: ScrollText,
};

const STORAGE_KEY = "hammet-admin-sidebar-collapsed";

interface HammetShellProps {
  children: React.ReactNode;
}

export function HammetShell({ children }: HammetShellProps) {
  const pathname = usePathname();
  const { user, accessToken, refreshToken, logout } = useAuth();
  const { theme, toggle } = useTheme();

  // Only admins who can manage other admins see the Administrators link.
  const navigation = [
    ...baseNavigation.filter((item) => item.href !== "/hammet/learners" || canViewLearnerSummary(user)),
    ...(canManageCoupons(user) ? [couponsNavigation] : []),
    ...(canManageSupport(user) ? [supportNavigation] : []),
    ...(canManageBlog(user) ? [blogNavigation] : []),
    ...(canManageAdmins(user) ? [adminsNavigation] : []),
    ...(canViewLogs(user) ? [logsNavigation] : []),
  ];

  const [schools, setSchools] = useState<AiSchool[]>([]);
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return localStorage.getItem(STORAGE_KEY) === "true";
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!accessToken) return;

    const token = accessToken;
    let active = true;
    async function loadSchools() {
      try {
        const schoolsResponse = await getAllHammetAiSchools(token, refreshToken ?? (async () => null));
        if (active) setSchools(schoolsResponse);
      } catch {
        if (active) setSchools([]);
      }
    }

    void loadSchools();
    return () => {
      active = false;
    };
  }, [accessToken, refreshToken]);

  function toggleSidebar() {
    setCollapsed((current) => {
      const next = !current;

      localStorage.setItem(STORAGE_KEY, String(next));

      return next;
    });
  }

  function isActive(href: string) {
    if (href === "/hammet") {
      return pathname === "/hammet";
    }

    return pathname.startsWith(href);
  }

  const currentPage =
    navigation.find((item) => isActive(item.href))?.label ?? "Hammet";
  const primaryMobileNavigation = navigation.slice(0, 4);
  const activeNavigationItem = navigation.find((item) => isActive(item.href));
  const mobileNavigation =
    activeNavigationItem &&
    !primaryMobileNavigation.some((item) => item.href === activeNavigationItem.href)
      ? [...primaryMobileNavigation.slice(0, 3), activeNavigationItem]
      : primaryMobileNavigation;

  return (
    <div className="min-h-screen bg-[#F5F3FF] text-slate-950 transition-colors dark:bg-[#0D0A17] dark:text-white">
      {/* Desktop sidebar */}
      <aside
        className={[
          "fixed inset-y-0 left-0 z-40 hidden border-r border-black/[0.06] bg-white/80 backdrop-blur-xl transition-[width] duration-300 dark:border-white/[0.06] dark:bg-[#120E1D]/90 lg:flex lg:flex-col",
          collapsed ? "w-[76px]" : "w-[248px]",
        ].join(" ")}
      >
        <div
          className={[
            "flex h-full flex-col",
            collapsed ? "items-center px-3" : "px-4",
          ].join(" ")}
        >
          {/* Brand */}
          <div
            className={[
              "flex h-20 w-full items-center",
              collapsed
                ? "justify-center"
                : "justify-between px-2",
            ].join(" ")}
          >
            <Link
              href="/hammet"
              aria-label="Hammet dashboard"
              className="relative flex items-center font-black tracking-[-0.04em]"
            >
              {collapsed ? (
                <Image
                  src="/icon-512x512.png"
                  alt="Hammet"
                  width={36}
                  height={36}
                  className="h-9 w-9"
                  priority
                />
              ) : (
                <span className="text-[22px] bg-gradient-to-r from-purple-700 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                  Hammet
                </span>
              )}
            </Link>

            {!collapsed && (
              <button
                type="button"
                onClick={toggleSidebar}
                aria-label="Collapse sidebar"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Expand control */}
          {collapsed && (
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label="Expand sidebar"
              className="mb-5 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/[0.06] dark:hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}

          {/* Primary navigation */}
          <nav aria-label="Hammet admin navigation" className="w-full space-y-1">
            {!collapsed && (
              <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                Workspace
              </p>
            )}

            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "group relative flex h-11 items-center rounded-xl text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:focus-visible:ring-cyan-400 dark:focus-visible:ring-offset-[#120E1D]",
                    collapsed
                      ? "justify-center"
                      : "gap-3 px-3",
                    active
                      ? "bg-purple-100/80 font-semibold text-purple-900 ring-1 ring-purple-200/80 dark:bg-purple-500/15 dark:text-cyan-200 dark:ring-cyan-400/20"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-white",
                  ].join(" ")}
                >
                  {active && (
                    <motion.span
                      layoutId="hammet-active-nav"
                      className="absolute left-0 h-5 w-0.5 rounded-full bg-purple-600 dark:bg-cyan-400"
                    />
                  )}

                  <Icon
                    className={[
                      "h-[18px] w-[18px] shrink-0",
                      active
                        ? "text-purple-600 dark:text-cyan-400"
                        : "",
                    ].join(" ")}
                  />

                  {!collapsed && <span>{item.label}</span>}

                  {/* Collapsed tooltip */}
                  {collapsed && (
                    <span className="pointer-events-none absolute left-[calc(100%+12px)] z-50 whitespace-nowrap rounded-lg bg-slate-950 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 dark:bg-white dark:text-slate-950">
                      {item.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Schools */}
          {!collapsed && schools.length > 0 && (
            <div className="mt-6 w-full px-3">
              <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">Schools</p>
              <div className="space-y-1">
                {schools.map((school) => (
                  <Link key={school.id} href={`/hammet/courses/new?schoolId=${encodeURIComponent(school.id)}`} className="flex h-9 items-center gap-2 rounded-lg px-2 text-xs text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-500 dark:bg-cyan-400" />
                    <span className="truncate">{school.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* Secondary navigation */}
          <div className="w-full border-t border-black/[0.06] pt-4 dark:border-white/[0.06]">
            <Link
              href="/hammet/settings"
              className={[
                "group relative flex h-11 items-center rounded-xl text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-white",
                collapsed
                  ? "justify-center"
                  : "gap-3 px-3",
              ].join(" ")}
            >
              <Settings className="h-[18px] w-[18px] shrink-0" />

              {!collapsed && <span>Settings</span>}

              {collapsed && (
                <span className="pointer-events-none absolute left-[calc(100%+12px)] z-50 whitespace-nowrap rounded-lg bg-slate-950 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 dark:bg-white dark:text-slate-950">
                  Settings
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => void logout()}
              className={[
                "group relative mt-1 flex h-11 w-full items-center rounded-xl text-sm font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400",
                collapsed
                  ? "justify-center"
                  : "gap-3 px-3",
              ].join(" ")}
            >
              <LogOut className="h-[18px] w-[18px] shrink-0" />

              {!collapsed && <span>Sign out</span>}

              {collapsed && (
                <span className="pointer-events-none absolute left-[calc(100%+12px)] z-50 whitespace-nowrap rounded-lg bg-slate-950 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 dark:bg-white dark:text-slate-950">
                  Sign out
                </span>
              )}
            </button>
          </div>

          {/* Profile */}
          <div
            className={[
              "flex w-full items-center border-t border-black/[0.06] py-4 dark:border-white/[0.06]",
              collapsed
                ? "justify-center"
                : "gap-3 px-2",
            ].join(" ")}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 text-xs font-bold text-white">
              {user?.fullName?.charAt(0)?.toUpperCase() ?? "U"}
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {user?.fullName ?? "Admin"}
                </p>

                <p className="truncate text-xs text-slate-400">
                  Hammet Admin
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Mobile navigation drawer */}
      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-white shadow-2xl transition-transform duration-300 dark:bg-[#120E1D] lg:hidden",
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full",
        ].join(" ")}
      >
        <div className="flex h-20 items-center justify-between px-5">
          <Link
            href="/hammet"
            className="relative flex items-center"
          >
            <span className="text-[22px] font-black tracking-[-0.04em] bg-gradient-to-r from-purple-700 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
              Hammet
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Hammet admin navigation" className="space-y-1 px-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={[
                  "relative flex h-12 items-center gap-3 rounded-xl px-3 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500",
                  active
                    ? "bg-purple-100/80 font-semibold text-purple-900 ring-1 ring-purple-200/80 dark:bg-purple-500/15 dark:text-cyan-200 dark:ring-cyan-400/20"
                    : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.05]",
                ].join(" ")}
              >
                <Icon className="h-[18px] w-[18px]" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-black/[0.06] p-4 dark:border-white/[0.06]">
          <Link
            href="/hammet/settings"
            onClick={() => setMobileOpen(false)}
            className="flex h-11 items-center gap-3 rounded-xl px-3 text-sm text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.05]"
          >
            <Settings className="h-[18px] w-[18px]" />
            Settings
          </Link>

          <button
            type="button"
            onClick={() => void logout()}
            className="mt-1 flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-slate-500 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400"
          >
            <LogOut className="h-[18px] w-[18px]" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main application */}
      <div
        className={[
          "min-h-screen transition-[padding] duration-300",
          collapsed
            ? "lg:pl-[76px]"
            : "lg:pl-[248px]",
        ].join(" ")}
      >
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 border-b border-black/[0.06] bg-[#F5F3FF]/85 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#0D0A17]/85">
          <div className="flex h-full items-center justify-between px-5 sm:px-7 lg:px-9">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-white/70 dark:text-slate-400 dark:hover:bg-white/[0.05] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
                <span>Hammet</span>
                <span>/</span>
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {currentPage}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggle}
                aria-label={`Switch to ${
                  theme === "dark"
                    ? "light"
                    : "dark"
                } mode`}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-white"
              >
                {theme === "dark" ? "☼" : "◐"}
              </button>

              <Link
                href="/hammet/profile"
                aria-label="Open profile"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 text-xs font-bold text-white"
              >
                {user?.fullName?.charAt(0)?.toUpperCase() ?? "U"}
              </Link>
            </div>
          </div>
        </header>

        <main>{children}</main>
      </div>

      {/* Mobile bottom navigation */}
      <nav aria-label="Hammet admin mobile navigation" className="fixed inset-x-0 bottom-0 z-30 border-t border-black/[0.06] bg-white/90 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#120E1D]/90 lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-around">
          {mobileNavigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "flex min-h-12 min-w-[68px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-[10px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500",
                  active
                    ? "bg-purple-100/80 font-semibold text-purple-900 dark:bg-purple-500/15 dark:text-cyan-200"
                    : "text-slate-400",
                ].join(" ")}
              >
                <Icon className="h-[18px] w-[18px]" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

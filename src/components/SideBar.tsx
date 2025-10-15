"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Home,
  Users,
  Settings,
  ChevronRight,
  Component,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

interface SidebarProps {
  dir: "ltr" | "rtl";
  collapsed: boolean;
}

export default function Sidebar({ dir, collapsed }: SidebarProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const isRTL = locale === "ar";
  const t = useTranslations("navigation");

  const links = [
    {
      label: "Dashboard Home",
      arLabel: "الرئيسية",
      icon: Home,
      href: `/${locale}/dashboard`,
    },
    {
      label: "Organizations",
      arLabel: "المؤسسات",
      icon: Component,
      href: `/${locale}/dashboard/organizations`,
    },
    {
      label: "Course Bundles",
      arLabel: "حزم التعلم",
      icon: Component,
      href: `/${locale}/dashboard/bundles`,
    },
  ];

  return (
    <nav 
      className="flex h-full flex-col bg-[#4A8599] text-white drop-shadow-sm" 
      role="navigation"
      aria-label={isRTL ? "التنقل في لوحة التحكم" : "Dashboard navigation"}
      data-sidebar
    >
      <div className="flex items-center gap-2 border-b border-white/20 px-3 py-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/40 bg-white/10">
          <LayoutGrid size={18} className="text-white" />
        </div>
        {!collapsed && (
          <span className="truncate font-semibold text-white">
            {isRTL ? "لوحة التحكم" : "Dashboard"}
          </span>
        )}
      </div>

      <ul className="flex-1 space-y-1 p-2">
        {links.map(({ label, arLabel, icon: Icon, href }) => {
          const isActive = pathname === href;
          return (
            <li key={label}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition text-white focus:outline-none focus:ring-2 focus:ring-white/50",
                  isActive
                    ? "bg-[#066B87] text-white"
                    : "hover:bg-[#066B87]/70",
                ].join(" ")}>
                <Icon
                  size={18}
                  className={isActive ? "opacity-100" : "opacity-90"}
                />
                {!collapsed && (
                  <span className={
                    isRTL
                      ? "flex-1 truncate text-right"
                      : "flex-1 truncate text-left"
                  }>
                    {isRTL ? arLabel : label}
                  </span>
                )}
                {!collapsed && (
                  <ChevronRight
                    size={16}
                    className={[
                      "transition-transform opacity-80",
                      dir === "rtl" ? "-rotate-180" : "",
                    ].join(" ")}
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

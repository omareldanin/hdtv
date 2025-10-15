"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu } from "lucide-react";
import Navigation from "./Navigation";
import Sidebar from "./SideBar";
import { useLocale, useTranslations } from "next-intl";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const t = useTranslations("dashboard");

  const [open, setOpen] = useState(false); // mobile drawer
  const [collapsed, setCollapsed] = useState(false); // desktop collapse

  const dockSideClass = isRTL ? "right-0" : "left-0";
  const oppositeSideClass = isRTL ? "left-0" : "right-0";

  const desktopContentPad = useMemo(
    () =>
      isRTL
        ? collapsed
          ? "md:pr-20"
          : "md:pr-72"
        : collapsed
        ? "md:pl-20"
        : "md:pl-72",
    [isRTL, collapsed]
  );

  // Keyboard navigation and focus management
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      const firstFocusable = document.querySelector('[data-sidebar] a, [data-sidebar] button');
      (firstFocusable as HTMLElement)?.focus();
    }
  }, [open]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Main Navigation */}
      <Navigation />

      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen(true)}
        className={`fixed top-4 z-50 flex h-12 w-12 items-center justify-center rounded-xl bg-white border shadow-md md:hidden ${
          isRTL ? 'right-4' : 'left-4'
        }`}
        aria-label={t('openMenu')}
      >
        <Menu size={20} />
      </button>

      {/* Dashboard Content Area */}
      <div className="relative pt-4">
        {/* Desktop Sidebar Toggle */}
        <button
          onClick={() => setCollapsed((v) => !v)}
          className={`fixed top-20 z-40 hidden h-11 w-11 items-center justify-center rounded-lg bg-white border border-gray-200 shadow-md text-gray-600 hover:text-gray-900 transition-all duration-300 md:flex ${
            isRTL 
              ? collapsed ? 'right-5' : 'right-72' 
              : collapsed ? 'left-5' : 'left-72'
          }`}
          aria-label={t('toggleSidebar')}
          aria-expanded={!collapsed}
        >
          <Menu size={18} />
        </button>

        {/* Sidebar (Desktop) */}
        <aside
          className={[
            "fixed top-[100px] z-30 hidden h-[calc(100vh-100px)] select-none border bg-white md:block transition-all duration-300",
            dockSideClass,
            collapsed ? "w-20" : "w-72",
          ].join(" ")}>
          <Sidebar dir={!isRTL ? "ltr" : "rtl"} collapsed={collapsed} />
        </aside>

      {/* Sidebar (Mobile Drawer) */}
      <AnimatePresence>
        {open && (
          <>
            <motion.aside
              initial={{ x: !isRTL ? -320 : 320 }}
              animate={{ x: 0 }}
              exit={{ x: !isRTL ? -320 : 320 }}
              transition={{ type: "tween", duration: 0.25 }}
              className={[
                "fixed top-0 z-50 h-screen w-72 border bg-white md:hidden",
                dockSideClass,
              ].join(" ")}>
              <Sidebar dir={!isRTL ? "ltr" : "rtl"} collapsed={false} />
            </motion.aside>

            {/* Overlay */}
            <motion.button
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] md:hidden"
              onClick={() => setOpen(false)}
              onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
              aria-label={t('close')}
              tabIndex={0}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          </>
        )}
      </AnimatePresence>

        {/* Main Content */}
        <main
          className={[
            "mx-auto max-w-8xl px-4 py-6 transition-all min-h-[calc(100vh-100px)]",
            desktopContentPad,
          ].join(" ")}>
          {children}
        </main>

        {/* Bottom fixed helper chip */}
        <div
          className={[
            "pointer-events-none fixed bottom-3 z-40 hidden rounded-full border bg-white/90 px-3 py-1 text-xs text-gray-600 shadow md:block",
            oppositeSideClass,
            isRTL ? "ml-3" : "mr-3",
          ].join(" ")}>
          {t('sidebarDock')}: {isRTL ? t('right') : t('left')}
        </div>
      </div>
    </div>
  );
}

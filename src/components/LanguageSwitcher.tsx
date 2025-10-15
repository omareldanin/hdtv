"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleLanguageChange = (newLocale: string) => {
    // Use the next-intl router with locale parameter
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <button
      onClick={() => handleLanguageChange(locale === "ar" ? "en" : "ar")}
      className="flex items-center gap-2 px-3 py-2 rounded-[20px] border-2 border-[#066B87] text-[#066B87] hover:bg-[#066B87] hover:text-white transition-all duration-200 font-bold"
      aria-label={`Switch to ${locale === "ar" ? "English" : "Arabic"}`}
    >
      <i className="fa-solid fa-globe text-sm"></i>
      <span className="text-sm font-bold">
        {locale === "ar" ? "EN" : "عربي"}
      </span>
    </button>
  );
}

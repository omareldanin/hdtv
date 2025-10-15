"use client";

import { useLocale } from "next-intl";

interface LoadingSpinnerProps {
  text?: string;
  className?: string;
}

export default function LoadingSpinner({
  text,
  className = "",
}: LoadingSpinnerProps) {
  const locale = useLocale();

  const defaultText = locale === "ar" ? "جاري التحميل..." : "Loading...";

  return (
    <div className={`flex items-center justify-center space-x-2 ${className}`}>
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      {text !== undefined && (
        <span className="text-gray-600 text-sm">{text || defaultText}</span>
      )}
    </div>
  );
}

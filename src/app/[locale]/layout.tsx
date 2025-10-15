import type { Metadata } from "next";
import { Inter, Readex_Pro } from "next/font/google";
import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound, usePathname } from "next/navigation";
import { routing } from "@/i18n/routing";
import { AuthProvider } from "@/contexts/AuthContext";
import { NotificationProvider } from "@/contexts/NotificationContext";
import { OrganizationProvider } from "@/contexts/OrganizationContext";
import { BundlesProvider } from "@/contexts/BundlesContext";
import { RefineProvider } from "@/components/RefineProvider";
import ConditionalLayout from "@/components/ConditionalLayout";

const inter = Inter({ subsets: ["latin"] });
const readexPro = Readex_Pro({
  subsets: ["latin", "arabic"],
  weight: ["200", "300"],
});

export const metadata: Metadata = {
  title: "HDTCON",
  description: "Online Learning Platform",
};

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // Validate the locale
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Get messages for the current locale
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Readex+Pro:wght@200;300&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
          integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className={locale === "ar" ? readexPro.className : inter.className}>
        <NextIntlClientProvider messages={messages}>
          <AuthProvider>
            <NotificationProvider>
              <RefineProvider>
                <OrganizationProvider>
                  <BundlesProvider>
                    <ConditionalLayout>{children}</ConditionalLayout>
                  </BundlesProvider>
                </OrganizationProvider>
              </RefineProvider>
            </NotificationProvider>
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

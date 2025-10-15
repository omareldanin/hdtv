"use client";

import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Footer from "@/components/Footer";
import { isSocialSignInEnabled, isGoogleSignInEnabled, isFacebookSignInEnabled, isPhoneSignInEnabled } from "@/lib/features";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

type Props = {
  locale: string;
};

export default function SignInForm({ locale }: Props) {
  const t = useTranslations("signin");
  const currentLocale = useLocale();
  const isRTL = currentLocale === "ar";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: t('success') });
        // Use AuthContext to manage authentication state
        login(data.user, {
          access_token: data.access_token,
          refresh_token: data.refresh_token,
          expires: data.expires,
        });
        // Redirect to home using Next.js router (no page reload)
        setTimeout(() => {
          router.push(`/${locale}`);
        }, 1500);
      } else {
        setMessage({ type: 'error', text: data.error || t('error') });
      }
    } catch (error) {
      setMessage({ type: 'error', text: t('error') });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 py-20">
        <div className="w-full max-w-6xl p-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div
              className={`md:w-1/2 p-8 text-center ${
                isRTL ? "text-right" : "text-left"
              }`}
              dir={isRTL ? "rtl" : "ltr"}
            >
              <h1 className="text-3xl font-bold text-[#066B87] mb-4">
                {t("title")}
              </h1>
              <p className="text-gray-600 mb-8">{t("subtitle")}</p>
              <Image
                src="/images/login.png"
                alt="Sign In"
                width={400}
                height={400}
                className="mx-auto"
              />
            </div>
            <div className="md:w-1/2 p-8">
              <div className="w-full max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-center text-[#066B87] mb-6">
                  {t("welcome")}
                </h2>
                {isSocialSignInEnabled() && (
                  <>
                    <div className="space-y-4">
                      {isGoogleSignInEnabled() && (
                        <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                          <Image
                            src="/images/google-icon.png"
                            alt="Google"
                            width={20}
                            height={20}
                            className={isRTL ? "ml-2" : "mr-2"}
                          />
                          {t("google")}
                        </button>
                      )}
                      {isFacebookSignInEnabled() && (
                        <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                          <i
                            className={`fab fa-facebook text-blue-600 ${
                              isRTL ? "ml-2" : "mr-2"
                            }`}
                          ></i>
                          {t("facebook")}
                        </button>
                      )}
                      {isPhoneSignInEnabled() && (
                        <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                          <i
                            className={`fas fa-phone ${isRTL ? "ml-2" : "mr-2"}`}
                          ></i>
                          {t("phone")}
                        </button>
                      )}
                    </div>
                    <div className="my-6 relative">
                      <hr className="border-gray-300" />
                      <div className="absolute inset-0 flex justify-center items-center">
                        <span className="bg-gray-50 px-3 text-gray-500 text-sm">
                          {t("or")}
                        </span>
                      </div>
                    </div>
                  </>
                )}
                {message && (
                  <div className={`mb-4 p-3 rounded-md text-sm ${
                    message.type === 'success' 
                      ? 'bg-green-100 text-green-700 border border-green-300' 
                      : 'bg-red-100 text-red-700 border border-red-300'
                  }`}>
                    {message.text}
                  </div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700"
                    >
                      {t("emailLabel")}
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#066B87] focus:border-[#066B87] sm:text-sm"
                      placeholder={t("emailPlaceholder")}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium text-gray-700"
                    >
                      {t("passwordLabel")}
                    </label>
                    <input
                      type="password"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#066B87] focus:border-[#066B87] sm:text-sm"
                      placeholder={t("passwordPlaceholder")}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="mb-4 text-right">
                    <Link
                      href="#"
                      className="text-sm text-[#066B87] hover:text-[#055a73]"
                    >
                      {t("forgotPassword")}
                    </Link>
                  </div>
                  <button
                    type="submit"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#066B87] hover:bg-[#055a73] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#066B87] disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading}
                  >
                    {isLoading ? t("signingIn") : t("submit")}
                  </button>
                </form>
                <p className="mt-4 text-center text-sm text-gray-600">
                  {t("noAccount")}{" "}
                  <Link
                    href={`/${locale}/sign-up`}
                    className="font-medium text-[#066B87] hover:text-[#055a73]"
                  >
                    {t("signUp")}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
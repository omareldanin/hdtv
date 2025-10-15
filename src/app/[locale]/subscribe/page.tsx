"use client";

import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import Footer from "@/components/Footer";

type Props = {
  params: { locale: string };
};

export default function Subscribe({ params: { locale } }: Props) {
  const t = useTranslations("subscribe");
  const currentLocale = useLocale();
  const isRTL = currentLocale === "ar";
  const [paymentMethod, setPaymentMethod] = useState("");

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? "rtl" : "ltr"}>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-50 to-teal-50 py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div
              className={`lg:w-1/2 text-center ${
                isRTL ? "lg:text-right" : "lg:text-left"
              } mb-8 lg:mb-0`}
            >
              <h1 className="text-4xl font-bold text-[#066B87] mb-4">
                {t("title")}
              </h1>
              <p className="text-xl text-gray-600 mb-8">{t("subtitle")}</p>
              <div className="bg-[#E8A317] text-white px-6 py-3 rounded-full inline-block">
                <span className="font-semibold">{t("paymentDetails")}</span>
              </div>
            </div>
            <div className="lg:w-1/2 flex justify-center">
              <Image
                src="/images/payment.png"
                alt="Payment"
                width={400}
                height={400}
                className="max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
          {/* Plan Details Card */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-[#066B87] mb-2">
                  {t("quarterlyPlan")}
                </h2>
                <p className="text-gray-600">{t("planDescription")}</p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b">
                  <span className="text-gray-700">{t("studentSummary")}</span>
                </div>

                <div className="bg-[#E8A317] text-white p-4 rounded-lg text-center">
                  <p className="text-lg font-semibold">{t("quarterlyPrice")}</p>
                  <p className="text-sm">{t("priceDetails")}</p>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700">{t("quarterlyPlan")}</span>
                  <span className="font-semibold">{t("quarterlyAmount")}</span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700">
                    {t("quarterlyDiscount")}
                  </span>
                  <span className="font-semibold text-green-600">
                    {t("discountAmount")}
                  </span>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span>{t("total")}</span>
                    <span>{t("totalAmount")}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-500 mt-4">{t("renewalInfo")}</p>

                <button className="w-full bg-[#E8A317] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#d4921a] transition-colors">
                  {t("processPayment")}
                </button>
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-[#066B87] mb-6 text-center">
                {t("subscribeTitle")}
              </h2>

              <div className="mb-6">
                <p className="text-gray-600 mb-2">{t("registrationInfo")}</p>
                <p className="text-sm text-gray-500">
                  {t("emailInfo")} <strong>mina@gmail.com</strong>
                </p>
              </div>

              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="credit"
                      checked={paymentMethod === "credit"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className={isRTL ? "ml-4" : "mr-4"}
                    />
                    <div className="flex items-center">
                      <div
                        className={`w-8 h-8 bg-red-500 rounded ${
                          isRTL ? "ml-3" : "mr-3"
                        }`}
                      ></div>
                      <span className="font-medium">{t("creditCard")}</span>
                    </div>
                  </label>
                </div>

                <div className="border rounded-lg p-4">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="fawry"
                      checked={paymentMethod === "fawry"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className={isRTL ? "ml-4" : "mr-4"}
                    />
                    <div className="flex items-center">
                      <div
                        className={`w-8 h-8 bg-[#E8A317] rounded ${
                          isRTL ? "ml-3" : "mr-3"
                        } flex items-center justify-center`}
                      >
                        <span className="text-white text-xs font-bold">
                          فوري
                        </span>
                      </div>
                      <span className="font-medium">{t("fawryPay")}</span>
                    </div>
                  </label>
                </div>

                <div className="border rounded-lg p-4">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="wallet"
                      checked={paymentMethod === "wallet"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className={isRTL ? "ml-4" : "mr-4"}
                    />
                    <div className="flex items-center">
                      <div
                        className={`w-8 h-8 bg-blue-500 rounded ${
                          isRTL ? "ml-3" : "mr-3"
                        }`}
                      ></div>
                      <span className="font-medium">
                        {t("electronicWallet")}
                      </span>
                    </div>
                  </label>
                </div>

                <div className="border rounded-lg p-4">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="invoice"
                      checked={paymentMethod === "invoice"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className={isRTL ? "ml-4" : "mr-4"}
                    />
                    <div className="flex items-center">
                      <div
                        className={`w-8 h-8 bg-gray-400 rounded ${
                          isRTL ? "ml-3" : "mr-3"
                        }`}
                      ></div>
                      <span className="font-medium">{t("invoicePayment")}</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

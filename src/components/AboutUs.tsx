"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { directusAssetUrl } from "@/lib/app-utils";

interface AboutUsProps {
  title?: string;
  description?: string;
  imageOne?: string;
  imageTwo?: string;
}

export default function AboutUs({
  title,
  description,
  imageOne,
  imageTwo,
}: AboutUsProps) {
  const [isVisible, setIsVisible] = useState(false);
  const locale = useLocale();
  const isRTL = locale === "ar";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("about-us-section");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <div
      id="about-us-section"
      className="section-1 my-20 py-16 bg-gray-50 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#4A9CB8] opacity-10 rounded-full -translate-y-48 translate-x-48"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D7B13A] opacity-10 rounded-full translate-y-32 -translate-x-32"></div>

      <div className="w-[90%] mx-auto lg:flex justify-between items-center relative z-10">
        {/* Images Section */}
        <div
          className={`lg:w-[50%] relative mb-10 lg:mb-0 transition-all duration-1000 ${
            isVisible
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-10"
          }`}
        >
          <div className="relative">
            {/* Main office image */}
            <div
              className={`relative transition-all duration-1000 delay-300 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <Image
                src={
                  imageOne ? directusAssetUrl(imageOne) : "/images/rect-1.png"
                }
                alt="Modern Office Space"
                width={600}
                height={400}
                className="rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
              />
              {/* Decorative floating elements */}
              <div
                className={`absolute -top-6 -left-6 w-12 h-12 bg-[#D7B13A] rounded-full opacity-80 animate-float transition-all duration-1000 delay-500 ${
                  isVisible ? "opacity-80" : "opacity-0"
                }`}
              ></div>
              <div
                className={`absolute -bottom-4 -right-4 w-8 h-8 bg-[#066B87] rounded-full opacity-60 animate-upDown transition-all duration-1000 delay-700 ${
                  isVisible ? "opacity-60" : "opacity-0"
                }`}
              ></div>
            </div>

            {/* Bottom laptop/meeting image */}
            <div
              className={`absolute -bottom-10 -right-10 p-4 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-1000 delay-900 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <Image
                src={
                  imageTwo ? directusAssetUrl(imageTwo) : "/images/rect-2.png"
                }
                alt="Business Meeting"
                width={250}
                height={180}
                className="rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div
          className={`lg:w-[45%] ${
            isRTL ? "text-right" : "text-left"
          } bg-gradient-to-br from-[#4A9CB8] to-[#066B87] text-white p-8 lg:p-12 rounded-3xl shadow-2xl relative transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          dir={isRTL ? "rtl" : "ltr"}
        >
          {/* Decorative corner elements */}
          <div
            className={`absolute top-0 right-0 w-20 h-20 bg-[#D7B13A] opacity-20 rounded-full -translate-y-10 translate-x-10 animate-float transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-20" : "opacity-0"
            }`}
          ></div>
          <div
            className={`absolute bottom-0 left-0 w-16 h-16 bg-white opacity-10 rounded-full translate-y-8 -translate-x-8 animate-rightLeft transition-all duration-1000 delay-600 ${
              isVisible ? "opacity-10" : "opacity-0"
            }`}
          ></div>

          <h2
            className={`text-[#D7B13A] text-5xl lg:text-6xl font-bold mb-6 relative z-10 transition-all duration-1000 delay-500 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-5"
            }`}
          >
            {title || "من نحن"}
          </h2>
          <h3
            className={`text-2xl lg:text-3xl font-bold mb-8 leading-relaxed relative z-10 transition-all duration-1000 delay-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-5"
            }`}
          >
            <span>تقدم </span>
            <span className="bg-white text-[#066B87] px-2 py-1 rounded-lg">
              HDTC
            </span>
            <span
              className={`bg-[#D7B13A] text-white px-2 py-1 rounded-lg ${
                isRTL ? "mr-1" : "ml-1"
              }`}
            >
              ON
            </span>
            <span> أفضل الفرص</span>
            <br />
            <span>للطلاب حول العالم</span>
          </h3>
          {description ? (
            <div
              className={`text-base lg:text-lg font-medium leading-relaxed space-y-4 relative z-10 transition-all duration-1000 delay-900 ${
                isVisible
                  ? "opacity-95 translate-y-0"
                  : "opacity-0 translate-y-5"
              }`}
              dangerouslySetInnerHTML={{ __html: description }}
            />
          ) : (
            <div className="text-base lg:text-lg font-medium leading-relaxed space-y-4 relative z-10">
              <p
                className={`opacity-95 transition-all duration-1000 delay-900 ${
                  isVisible
                    ? "opacity-95 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
              >
                منصة HDTC-ON هي منصة تدريب إلكترونية متخصصة، تقدم مجموعة متميزة
                من الدورات التدريبية في مجالات متعددة مثل القيادة، الإدارة،
                التسويق، الإعلام، القانون، وتكنولوجيا المعلومات.
              </p>
              <p
                className={`opacity-95 transition-all duration-1000 delay-1000 ${
                  isVisible
                    ? "opacity-95 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
              >
                نسعى إلى تمكين الأفراد من تطوير مهاراتهم وصقل خبراتهم من خلال
                محتوى تدريبي عالي الجودة، يقدمه نخبة من المدربين المعتمدين.
              </p>
              <p
                className={`opacity-95 transition-all duration-1000 delay-1100 ${
                  isVisible
                    ? "opacity-95 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
              >
                نوفّر تجربة تعليمية مرنة وسهلة الوصول، تُمكِّن المتعلّمين من
                الدراسة في أي وقت ومن أي مكان، مع شهادات معتمدة تعزز فرصهم
                المهنية. رؤيتنا هي دعم التعلم المستمر وتقديم فرص حقيقية للنمو
                والتطور في سوق العمل.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

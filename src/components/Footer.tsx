import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";

export default function Footer() {
  const locale = useLocale();
  const isRTL = locale === "ar";
  return (
    <footer dir={isRTL ? "rtl" : "ltr"}>
      <div className="w-[90%] mx-auto">
        <div
          className={`flex justify-between items-center my-3 ${
            isRTL ? "flex-row-reverse" : "flex-row"
          }`}>
          <p
            className={`w-[60%] text-[#6F6C90] ${
              isRTL ? "text-right" : "text-left"
            }`}
            dir={isRTL ? "rtl" : "ltr"}>
            منصة HDTC-ON هي أول منصة تدريب واستشارات احترافية في الوطن العربي،
            تضم فريق عمل من المحترفين المعتمدين في مركز HDTC في العديد من مجالات
            التدريب والتعليم والحياة
          </p>
          <Image
            src="/images/HDTCon.png"
            alt="HDTCON Logo"
            width={200}
            height={40}
          />
        </div>
        <div className="w-[100%] bg-[#6F6C90]/30 h-[2px] my-5 -translate-x-[5%]"></div>
        <div
          className={`flex flex-wrap justify-between ${
            isRTL ? "text-right" : "text-left"
          } my-5 gap-y-7`}
          dir={isRTL ? "rtl" : "ltr"}>
          <div className="w-[45%] md:w-[22%] flex flex-col gap-y-3">
            <h2 className="text-[20px] font-bold text-[#170F49]">تحميل</h2>
            <Image
              src="/images/app-2.png"
              alt="App Store"
              width={150}
              height={50}
              className={isRTL ? "mr-auto" : "ml-auto"}
            />
            <Image
              src="/images/app-1.png"
              alt="Google Play"
              width={150}
              height={50}
              className={isRTL ? "mr-auto" : "ml-auto"}
            />
          </div>
          <div className="w-[45%] md:w-[22%] flex flex-col gap-y-3">
            <h2 className="text-[20px] font-bold text-[#170F49]">
              روابط إضافية
            </h2>
            <Link href="#" className="text-[#6F6C90] text-[18px] font-semibold">
              معلومات عنا
            </Link>
            <Link href="#" className="text-[#6F6C90] text-[18px] font-semibold">
              تواصل معنا
            </Link>
            <Link href="#" className="text-[#6F6C90] text-[18px] font-semibold">
              التحقق من الشهادة
            </Link>
            <Link href="#" className="text-[#6F6C90] text-[18px] font-semibold">
              الأسئلة الشائعة
            </Link>
            <Link href="#" className="text-[#6F6C90] text-[18px] font-semibold">
              كن مدرساً
            </Link>
            <Link href="#" className="text-[#6F6C90] text-[18px] font-semibold">
              المقالات
            </Link>
            <Link href="#" className="text-[#6F6C90] text-[18px] font-semibold">
              سياسة الشروط والأحكام
            </Link>
            <Link href="#" className="text-[#6F6C90] text-[18px] font-semibold">
              سياسة الخصوصية
            </Link>
          </div>
          <div className="w-[45%] md:w-[22%] flex flex-col gap-y-3">
            <h2 className="text-[20px] font-bold text-[#170F49]">تواصل معنا</h2>
            <Link
              href="mailto:info@hdtc-on.com"
              className={`text-[#6F6C90] flex items-center gap-2 ${
                isRTL ? "flex-row-reverse" : "flex-row"
              }`}>
              <i className="fa-solid fa-envelope"></i>
              <span>info@hdtc-on.com</span>
            </Link>
            <Link
              href="tel:+971529376837"
              className={`text-[#6F6C90] flex items-center gap-2 ${
                isRTL ? "flex-row-reverse" : "flex-row"
              }`}>
              <i className="fa-solid fa-phone"></i>
              <span>+971 52 937 6837</span>
            </Link>
            <Link
              href="#"
              className={`text-[#6F6C90] flex items-center gap-2 ${
                isRTL ? "flex-row-reverse" : "flex-row"
              }`}>
              <i className="fa-brands fa-instagram"></i>
              <span>إنستجرام</span>
            </Link>
            <Link
              href="#"
              className={`text-[#6F6C90] flex items-center gap-2 ${
                isRTL ? "flex-row-reverse" : "flex-row"
              }`}>
              <i className="fa-brands fa-facebook"></i>
              <span>فيسبوك</span>
            </Link>
            <Link
              href="#"
              className={`text-[#6F6C90] flex items-center gap-2 ${
                isRTL ? "flex-row-reverse" : "flex-row"
              }`}>
              <i className="fa-brands fa-x-twitter"></i>
              <span>إكس</span>
            </Link>
            <Link
              href="#"
              className={`text-[#6F6C90] flex items-center gap-2 ${
                isRTL ? "flex-row-reverse" : "flex-row"
              }`}>
              <i className="fa-brands fa-snapchat"></i>
              <span>سناب</span>
            </Link>
            <Link
              href="#"
              className={`text-[#6F6C90] flex items-center gap-2 ${
                isRTL ? "flex-row-reverse" : "flex-row"
              }`}>
              <i className="fa-brands fa-tiktok"></i>
              <span>تك توك</span>
            </Link>
            <Link
              href="#"
              className={`text-[#6F6C90] flex items-center gap-2 ${
                isRTL ? "flex-row-reverse" : "flex-row"
              }`}>
              <i className="fa-brands fa-linkedin-in"></i>
              <span>لينكدان</span>
            </Link>
          </div>
          <div className="w-[45%] md:w-[22%] flex flex-col gap-y-3">
            <h2 className="text-[20px] font-bold text-[#170F49]">انضم الينا</h2>
            <p className="text-[#6F6C90]">ابقى على الاطلاع بكل جديد</p>
            <input
              type="email"
              placeholder="ادخل البريد الالكترونى"
              className={`bg-white p-2 rounded-full outline-none border border-[#D9DBE9] ${
                isRTL ? "text-right" : "text-left"
              } placeholder:text-[#6F6C90] w-fit ${
                isRTL ? "mr-auto" : "ml-auto"
              }`}
              dir={isRTL ? "rtl" : "ltr"}
            />
            <button
              className={`bg-[#D7B13A] w-fit font-bold text-white rounded-full p-2 px-3 ${
                isRTL ? "mr-auto" : "ml-auto"
              }`}>
              انضم
            </button>
          </div>
        </div>
        <div className="w-[100%] bg-[#6F6C90]/30 h-[2px] my-5 -translate-x-[5%]"></div>
        <div
          className={`flex justify-between items-center text-[#6F6C90] py-5 ${
            isRTL ? "flex-row-reverse" : "flex-row"
          }`}
          dir={isRTL ? "rtl" : "ltr"}>
          <p>Copyright © 2022 BRIX Templates | All Rights Reserved</p>
          <div className="flex gap-x-3">
            <i className="fa-brands fa-facebook-f"></i>
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-linkedin-in"></i>
            <i className="fa-brands fa-youtube"></i>
          </div>
        </div>
      </div>
    </footer>
  );
}

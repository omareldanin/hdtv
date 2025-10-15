import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import AboutUs from "@/components/AboutUs";
import TrainerApplicationForm from "@/components/TrainerApplicationForm";
import { client } from "@/lib/graphql-client";
import { directusAssetUrl } from "@/lib/app-utils";
import { getTranslations } from "next-intl/server";
import { getLocalizedField } from "@/lib/locale-utils";
import { setRequestLocale } from "next-intl/server";
import { db } from "@/lib/db";
import { homePage } from "@/lib/db/schema";
import CategoriesSection from "@/components/CategoriesSection";
import { getCourses } from "@/services/courses";
import { getCategories } from "@/services/categories";

export default async function Home({
  params: { locale },
}: {
  params: { locale: string };
}) {
  // Enable static rendering
  setRequestLocale(locale);

  const t = await getTranslations("home");

  const [courses, categoriesData] = await Promise.all([
    getCourses(locale),
    getCategories(locale),
  ]);

  const { home_page: g_home_page, metrics } = await client.query({
    home_page: {
      hero_title_ar: true,
      hero_title_en: true,
      hero_subtitle_ar: true,
      hero_subtitle_en: true,
      hero_image: {
        id: true,
      },
      about_title_ar: true,
      about_title_en: true,
      about_description_ar: true,
      about_description_en: true,
      about_image_one: {
        id: true,
      },
      about_image_two: {
        id: true,
      },
    },
    metrics: {
      metrics: true,
    },
  });

  // Filter and get specific metrics based on slug
  const heroMetrics = {
    onlineCourses: metrics?.metrics?.find(
      (m: any) => m.slug === "online-courses"
    ),
    videoCourses: metrics?.metrics?.find(
      (m: any) => m.slug === "video-courses"
    ),
    tutors: metrics?.metrics?.find((m: any) => m.slug === "tutors"),
  };

  const [home_page] = await db.select().from(homePage);

  return (
    <div>
      <header>
        <div className="container mx-auto my-10 mt-20 lg:flex justify-between items-center">
          <div className="relative lg:w-[45%] my-10">
            <div className="w-fit relative mx-auto">
              <Image
                src={
                  home_page?.heroImage
                    ? directusAssetUrl(home_page.heroImage)
                    : "/images/img-home-removebg.png"
                }
                alt="Hero Image"
                width={400}
                height={400}
                className="bg-[#D7B13A] rounded-full p-5 relative z-40"
              />
              <Image
                src="/images/placeholder.png"
                alt="Placeholder"
                width={400}
                height={400}
                className="absolute -top-10 left-0 size-full"
              />
              {heroMetrics.onlineCourses && (
                <div
                  className={`border border-[#066B87] rounded-xl animate-upDown p-5 w-fit flex flex-col items-center gap-y-3 shadow-2xl absolute top-0 ${
                    locale === "ar" ? "-left-5" : "-right-5"
                  } z-40 bg-[#F5F5F4]`}>
                  <Image
                    src={
                      heroMetrics.onlineCourses.icon?.key
                        ? directusAssetUrl(heroMetrics.onlineCourses.icon.key)
                        : "/images/Ring.png"
                    }
                    alt="Online Courses"
                    width={80}
                    height={80}
                  />
                  <h2 className="font-bold text-3xl">
                    {heroMetrics.onlineCourses.value}
                  </h2>
                  <p className="opacity-50">
                    {locale === "ar"
                      ? heroMetrics.onlineCourses.label_ar
                      : heroMetrics.onlineCourses.label_en ||
                        t("hero.onlineCourses")}
                  </p>
                </div>
              )}
              {heroMetrics.videoCourses && (
                <div
                  className={`border border-[#066B87] rounded-xl animate-rightLeft p-3 w-fit flex items-center gap-y-3 shadow-2xl absolute top-1/2 -translate-y-1/2 ${
                    locale === "ar"
                      ? "md:-right-20 -right-5"
                      : "md:-left-20 -left-5"
                  } z-40 bg-[#F5F5F4] gap-x-3`}>
                  <div>
                    <Image
                      src={
                        heroMetrics.videoCourses.icon?.key
                          ? directusAssetUrl(heroMetrics.videoCourses.icon.key)
                          : "/images/icon (1).png"
                      }
                      alt="Video Courses"
                      width={30}
                      height={30}
                    />
                  </div>
                  <div>
                    <h2 className="font-bold text-2xl">
                      {heroMetrics.videoCourses.value}
                    </h2>
                    <p className="opacity-50">
                      {locale === "ar"
                        ? heroMetrics.videoCourses.label_ar
                        : heroMetrics.videoCourses.label_en ||
                          t("hero.videoCourses")}
                    </p>
                  </div>
                </div>
              )}
              {heroMetrics.tutors && (
                <div
                  className={`border border-[#066B87] rounded-xl p-3 w-fit animate-upDown flex items-center gap-y-3 shadow-2xl absolute bottom-10 ${
                    locale === "ar" ? "-left-5" : "-right-5"
                  } z-40 bg-[#F5F5F4] gap-x-3`}>
                  <div>
                    <Image
                      src={
                        heroMetrics.tutors.icon?.key
                          ? directusAssetUrl(heroMetrics.tutors.icon.key)
                          : "/images/icon.png"
                      }
                      alt="Tutors"
                      width={35}
                      height={35}
                    />
                  </div>
                  <div>
                    <p className="opacity-50">
                      {locale === "ar"
                        ? heroMetrics.tutors.label_ar
                        : heroMetrics.tutors.label_en || t("hero.tutors")}
                    </p>
                    <h2 className="font-bold text-2xl">
                      {heroMetrics.tutors.value}
                    </h2>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div
            className={`${
              locale === "ar" ? "text-end" : "text-start"
            } lg:w-[45%]`}>
            <div className="relative">
              <h1 className="text-[#066B87] text-6xl font-bold">
                {locale == "ar"
                  ? home_page?.heroTitleAr
                  : home_page?.heroTitleEn}
              </h1>
              <Image
                src="/images/Group 458.png"
                alt="Decoration"
                width={414}
                height={340}
                className="absolute -top-2/3 left-1/2 -translate-x-1/2 -z-10"
              />
              <Image
                src="/images/Ellipse 2.png"
                alt="Ellipse"
                width={43}
                height={43}
                className="absolute -top-10 left-1/2 -translate-x-1/2"
              />
            </div>

            <div
              className="text-lg font-bold my-5"
              dangerouslySetInnerHTML={{
                __html:
                  locale == "ar"
                    ? home_page?.heroSubtitleAr || ""
                    : home_page?.heroSubtitleEn || "",
              }}
            />

            <button
              className={`bg-[#F4D77E] text-[#D7B13A] rounded-lg p-2 px-5 font-bold m-5 ${
                locale === "ar" ? "me-0" : "ms-0"
              }`}>
              {t("hero.freeTrial")}
            </button>
            <button
              className={`bg-[#D7B13A] rounded-lg p-2 px-5 text-white font-bold m-5 ${
                locale === "ar" ? "me-0" : "ms-0"
              }`}>
              {t("hero.startNow")}
            </button>
          </div>
        </div>
      </header>

      <AboutUs
        title={getLocalizedField(g_home_page, "about_title", locale) || ""}
        description={
          getLocalizedField(g_home_page, "about_description", locale) || ""
        }
        imageOne={g_home_page?.about_image_one?.id || ""}
        imageTwo={g_home_page?.about_image_two?.id || ""}
      />

      {/* Statistics Section */}
      <div className="bg-[#F4D77E] p-10 md:flex-row flex flex-col gap-y-7 justify-around">
        <div className="card flex flex-col items-center">
          <Image
            src="/images/mdi_virtual-meeting.png"
            alt="Virtual Meeting"
            width={100}
            height={100}
          />
          <h2 className="text-[50px] text-[#066B87] font-bold">+500</h2>
          <p className="text-[25px] font-bold text-[#646464]">
            {t("stats.trainingCourses")}
          </p>
        </div>
        <div className="card flex flex-col items-center">
          <Image
            src="/images/mdi_graduation-cap.png"
            alt="Graduation Cap"
            width={100}
            height={100}
          />
          <h2 className="text-[50px] text-[#066B87] font-bold">+200.000</h2>
          <p className="text-[25px] font-bold text-[#646464]">
            {t("stats.monthlyVisitors")}
          </p>
        </div>
        <div className="card flex flex-col items-center">
          <Image
            src="/images/mdi_teacher.png"
            alt="Teacher"
            width={100}
            height={100}
          />
          <h2 className="text-[50px] text-[#066B87] font-bold">+150</h2>
          <p className="text-[25px] font-bold text-[#646464]">
            {t("stats.certifiedTrainers")}
          </p>
        </div>
      </div>

      {/* Programs Section */}
      <CategoriesSection
        locale={locale}
        categories={categoriesData?.data || []}
      />

      {/* Courses Preview Section */}
      <div className="container mx-auto my-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.data.map((course) => (
            <Link
              key={course.id}
              href={`/${locale}/course/${course.id}`}
              className="block">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden relative hover:scale-105 transition-transform duration-300">
                <Image
                  src={course.cover}
                  alt={course.name}
                  width={400}
                  height={250}
                  className="w-full h-56 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2 text-gray-800">
                    {course.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-[#066B87] font-bold text-lg">
                      {course.duration}
                    </span>
                    <div className="flex items-center gap-1">
                      <i className="fas fa-clock text-gray-500"></i>
                      <span className="text-sm text-gray-500">مدة الدورة</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <Link href={`/${locale}/courses`}>
            <button className="bg-[#066B87] text-white px-8 py-4 rounded-lg text-xl font-bold shadow-lg hover:bg-[#05556c] transition-colors duration-300">
              المزيد من الدورات
            </button>
          </Link>
        </div>
      </div>

      {/* Become a Trainer Section */}
      <div className="bg-gradient-to-r from-[#066B87] to-[#0891b2] py-16 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Image Side */}
            <div className="lg:w-1/2 flex justify-center relative">
              <div className="relative">
                {/* Main image container - made larger */}
                <div className="w-80 h-80 lg:w-96 lg:h-96 bg-white rounded-full flex items-center justify-center shadow-2xl relative z-20 animate-glow">
                  <Image
                    src="/images/be-trainer.png"
                    alt="Become a Trainer"
                    width={280}
                    height={280}
                    className="rounded-full object-cover lg:w-80 lg:h-80 hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Animated decorative shapes */}
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-[#F4D77E] rounded-full animate-bounce z-10 shadow-lg"></div>
                <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-[#D7B13A] rounded-full opacity-80 animate-pulse z-10 shadow-lg"></div>
                <div className="absolute top-1/4 -left-8 w-6 h-6 bg-[#F4D77E] rounded-full animate-ping opacity-75 shadow-md"></div>
                <div className="absolute bottom-1/4 -right-8 w-8 h-8 bg-white rounded-full animate-bounce delay-300 shadow-md"></div>

                {/* Large background decorative circles */}
                <div className="absolute -top-10 -left-10 w-32 h-32 border-4 border-[#F4D77E] rounded-full opacity-30 animate-spin-slow"></div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 border-4 border-white rounded-full opacity-20 animate-spin-slow-reverse"></div>

                {/* Floating geometric shapes */}
                <div className="absolute top-16 -right-12 w-4 h-4 bg-[#F4D77E] rotate-45 animate-float-gentle shadow-md"></div>
                <div className="absolute bottom-16 -left-12 w-6 h-6 bg-white rotate-45 animate-float-gentle delay-500 shadow-md"></div>
                <div className="absolute top-32 -left-16 w-3 h-3 bg-[#D7B13A] rounded-full animate-float delay-200 opacity-80"></div>
                <div className="absolute bottom-32 -right-16 w-5 h-5 bg-white rounded-full animate-float-gentle delay-700 opacity-70"></div>
              </div>
            </div>

            {/* Content Side */}
            <div
              className={`lg:w-1/2 ${
                locale === "ar" ? "text-right" : "text-left"
              } text-white`}>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                {t("becomeTrainer.title")}
              </h2>
              <p className="text-lg lg:text-xl mb-8 leading-relaxed opacity-90">
                {t("becomeTrainer.description")}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <TrainerApplicationForm
                  triggerText={t("becomeTrainer.startNow")}
                  triggerClassName="bg-[#F4D77E] text-[#066B87] px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#D7B13A] hover:text-white transition-colors duration-300 h-14 flex items-center justify-center min-w-fit"
                />
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-[#066B87] transition-colors duration-300 h-14 flex items-center justify-center min-w-fit">
                  {t("becomeTrainer.learnMore")}
                </button>
              </div>
            </div>

            {/* Background animated shapes */}
            <div className="absolute top-10 left-10 w-20 h-20 bg-[#F4D77E] rounded-full opacity-10 animate-float-gentle"></div>
            <div className="absolute bottom-20 right-20 w-16 h-16 bg-white rounded-full opacity-10 animate-bounce delay-300"></div>
            <div className="absolute top-1/2 left-5 w-8 h-8 bg-[#D7B13A] rotate-45 opacity-20 animate-spin-slow"></div>
            <div className="absolute top-20 right-5 w-12 h-12 bg-white rounded-full opacity-15 animate-pulse delay-100"></div>
            <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-[#F4D77E] rounded-full opacity-20 animate-float delay-400"></div>
            <div className="absolute bottom-1/3 left-1/4 w-10 h-10 bg-white rotate-45 opacity-10 animate-float-gentle delay-600"></div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

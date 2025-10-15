import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import HeroSection from "@/components/HeroSection";
import { getLatestCourses } from "@/lib/actions/courses";
import { getLocale, getTranslations } from "next-intl/server";
import { getCourses } from "@/services/courses";
import { getCategories } from "@/services/categories";

export default async function Courses() {
  const locale = await getLocale();
  const t = await getTranslations("courses");
  const isRTL = locale === "ar";

  // Fetch data from database with fallback to mock data
  const [latestCourses, categoriesData] = await Promise.all([
    getCourses(locale),
    getCategories(locale),
  ]);

  return (
    <div>
      <HeroSection
        title="افضل الدورات"
        imageSrc="/images/courses.png"
        imageAlt="Courses"
      />

      <div className="section-2 w-[90%] mx-auto mt-20">
        <div className="flex gap-6 flex-row w-full mx-auto flex-wrap items-center">
          {categoriesData.data.map((category, index) => (
            <Link
              key={category.id}
              href={`/${locale}/category/${category.id}`}
              className={`card-${
                index + 1
              } lg:w-[32%] bg-gradient-to-t to-[#D7B13A87] from-[#066B8799] h-[400px] flex items-center md:w-[48%] w-full relative rounded-xl hover:scale-105 transition-transform duration-300 cursor-pointer`}>
              <div className="mx-auto w-[90%] z-30 h-[30%] p-1 text-center">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={96}
                  height={96}
                  objectFit="cover"
                  className="mx-auto object-contain w-[95px] h-[95px]"
                />
                <p className="font-[600] text-[40px] text-white md:text-[30px] w-full items-center">
                  {category.name}
                </p>
                <p
                  dir={isRTL ? "rtl" : "ltr"}
                  className="font-[600] text-[40px] text-white md:text-[30px] items-center">
                  {category.id} {locale === "ar" ? "دورة" : "courses"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Latest Courses Section */}
      <div
        className="section-3 w-[90%] mx-auto mt-20 mb-16"
        dir={isRTL ? "rtl" : "ltr"}>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[#066B87] text-[32px] font-bold">
            {locale === "ar" ? "أحدث الدورات" : "Latest Courses"}
          </h2>
          <button className="bg-[#066B87] text-white px-6 py-2 rounded-lg hover:bg-[#055a73] transition-colors">
            {locale === "ar" ? "عرض الكل" : "View All"}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestCourses.data.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id.toString()}
              title={course.name}
              duration={course.duration || ""}
              image={course.thumbnail}
            />
          ))}
        </div>
      </div>

      {/* Top Rated Courses Section */}
      <div
        className="section-4 w-[90%] mx-auto mt-20 mb-16"
        dir={isRTL ? "rtl" : "ltr"}>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[#066B87] text-[32px] font-bold">
            {locale === "ar" ? "أعلى تقييمات الدورات" : "Top Rated Courses"}
          </h2>
          <button className="bg-[#066B87] text-white px-6 py-2 rounded-lg hover:bg-[#055a73] transition-colors">
            {locale === "ar" ? "عرض الكل" : "View All"}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestCourses.data.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id.toString()}
              title={course.name}
              duration={course.duration || ""}
              image={course.thumbnail}
            />
          ))}
        </div>
      </div>

      {/* Free Courses Section */}
      <div
        className="section-5 w-[90%] mx-auto mt-20 mb-16"
        dir={isRTL ? "rtl" : "ltr"}>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[#066B87] text-[32px] font-bold">
            {locale === "ar" ? "الدورات المجانية" : "Free Courses"}
          </h2>
          <button className="bg-[#066B87] text-white px-6 py-2 rounded-lg hover:bg-[#055a73] transition-colors">
            {locale === "ar" ? "عرض الكل" : "View All"}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestCourses.data.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id.toString()}
              title={course.name}
              duration={course.duration || ""}
              image={course.thumbnail}
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

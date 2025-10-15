"use client";

import Image from "next/image";
import { useLocale } from "next-intl";

const mockCourse = {
  title: "Course Title",
  description: "This is a detailed course description. It covers all the necessary information and aspects of the course.",
  duration: "5 hours",
  instructor: "John Doe",
  image: "/images/course-detail.png"
};

export default function CoursePage() {
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <div className="w-[90%] mx-auto mt-20">
      <h1 className="text-3xl font-bold text-[#066B87] text-center mb-8">{mockCourse.title}</h1>
      <div className="flex flex-col items-center mb-8">
        <div className="w-full lg:w-1/2">
          <Image
            src={mockCourse.image}
            alt="Course Detail"
            width={600}
            height={400}
            className="w-full h-auto object-cover rounded-lg"
          />
        </div>
        <p className="mt-6 text-lg text-center">{mockCourse.description}</p>
      </div>
      <div className="flex justify-between items-center mb-4">
        <span className="text-xl font-semibold text-[#066B87]">Instructor: {mockCourse.instructor}</span>
        <span className="text-xl font-semibold text-[#066B87]">Duration: {mockCourse.duration}</span>
      </div>
    </div>
  );
}


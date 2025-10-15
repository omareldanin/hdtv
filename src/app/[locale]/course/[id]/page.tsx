import Image from "next/image";
import { useLocale } from "next-intl";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { getCourseWithInstructor } from "@/lib/actions/courses";
import ClientCourseDetail from "./ClientCourseDetail";

interface CourseDetailPageProps {
  params: {
    locale: string;
    id: string;
  };
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const courseId = parseInt(params.id);

  return <ClientCourseDetail courseId={courseId} locale={params.locale} />;
}

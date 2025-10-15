import { notFound } from "next/navigation";
import { getCourseWithInstructor } from "@/lib/actions/courses";
import CoursePlayer from "./CoursePlayer";

interface CoursePlayerPageProps {
  params: {
    locale: string;
    id: string;
  };
}

// Mock course data as fallback
const mockCourseData = {
  id: 1,
  titleAr: "كيف تبدأ وتدير مشروعاً ناجحاً",
  titleEn: "How to Start and Manage a Successful Project",
  descriptionAr: "تعلم الأساسيات لبدء وإدارة مشروع ناجح من الصفر",
  descriptionEn: "Learn the fundamentals of starting and managing a successful project from scratch",
  duration: "15 ساعة",
  level: "مبتدئ",
  price: "299",
  isFree: undefined,
  rating: "4.8",
  totalStudents: 245,
  imageUrl: "/images/course-placeholder.jpg",
  categoryId: 1,
  instructorId: 1,
  status: "published",
  dateCreated: new Date().toISOString(),
  instructorNameAr: "د. محمد أحمد",
  instructorNameEn: "Dr. Mohamed Ahmed",
  instructorTitleAr: "خبير ريادة الأعمال",
  instructorTitleEn: "Entrepreneurship Expert",
  instructorBioAr: null,
  instructorBioEn: null,
  instructorRating: null,
  instructorProfileImg: null,
  categoryNameAr: "ريادة الأعمال",
  categoryNameEn: "Entrepreneurship"
};

export default async function CoursePlayerPage({ params }: CoursePlayerPageProps) {
  const courseId = parseInt(params.id);
  
  if (isNaN(courseId)) {
    notFound();
  }

  let courseData = await getCourseWithInstructor(courseId);

  // Fallback to mock data if course not found
  if (!courseData) {
    console.warn(`Course ${courseId} not found, using mock data for player`);
    courseData = { ...mockCourseData, id: courseId };
  }

  return <CoursePlayer courseData={courseData} locale={params.locale} />;
}
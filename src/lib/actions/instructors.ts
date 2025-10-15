"use server";

import { db } from "@/lib/db";
import { instructors, courses, directusFiles } from "@/lib/db/schema";
import { eq, desc, count } from "drizzle-orm";

export interface Instructor {
  id: number;
  nameAr: string;
  nameEn: string;
  titleAr?: string;
  titleEn?: string;
  bioAr?: string;
  bioEn?: string;
  email: string;
  phone?: string;
  rating?: string;
  totalStudents?: number;
  totalCourses?: number;
  profileImg?: string;
  isActive?: boolean;
}

export interface InstructorWithCourses extends Instructor {
  courses?: Array<{
    id: number;
    titleAr: string;
    titleEn: string;
    duration?: string;
    level?: string;
    rating?: string;
    totalStudents?: number;
    thumbnailImage?: string;
  }>;
}

// Mock data as fallback
const mockInstructors: Instructor[] = [
  {
    id: 1,
    nameAr: "زينب رضا",
    nameEn: "Zainab Reda",
    titleAr: "مطور فرونت إند",
    titleEn: "Front-End Developer",
    bioAr: "زينب رضا مطورة واجهات أمامية وعمدية تقنية، بخبرة في نظم المعلومات من مصر. انتقلت إلى عالم التكنولوجيا من خلال التعلم الذاتي، وهذا الجين فربت عشرات آلاف على لغة HTML، وسهولة الوصول، وتصميم واجهاتها من البناء من الصفر واستكمال دكتور ومبرمج تحليل، تحمل زينب المئات من المدربين في عالم الرمجة وخاصة المبتدئين في عالم التكنولوجيا.",
    bioEn: "Zainab Reda is a front-end developer and technical expert with experience in information systems from Egypt. She transitioned to the world of technology through self-learning and has trained tens of thousands on HTML language, accessibility, and interface design from scratch. Zainab holds hundreds of trainers in the world of programming, especially beginners in the world of technology.",
    email: "zainab@example.com",
    phone: "+966123456789",
    rating: "4.8",
    totalStudents: 5235,
    totalCourses: 8,
    profileImg: "/images/instructor1.jpg",
  },
];

export async function getInstructors(limit?: number): Promise<Instructor[]> {
  try {
    let query = db
      .select({
        id: instructors.id,
        nameAr: instructors.nameAr,
        nameEn: instructors.nameEn,
        titleAr: instructors.titleAr,
        titleEn: instructors.titleEn,
        bioAr: instructors.bioAr,
        bioEn: instructors.bioEn,
        email: instructors.email,
        phone: instructors.phone,
        rating: instructors.rating,
        totalStudents: instructors.totalStudents,
        totalCourses: instructors.totalCourses,
        profileImg: instructors.profileImg,
        isActive: instructors.isActive,
      })
      .from(instructors)
      .where(eq(instructors.isActive, true))
      .orderBy(desc(instructors.totalStudents));

    if (limit) {
      query = query.limit(limit) as any;
    }

    const result = await query;
    
    if (result && result.length > 0) {
      return result.map(instructor => ({
        ...instructor,
        titleAr: instructor.titleAr || undefined,
        titleEn: instructor.titleEn || undefined,
        bioAr: instructor.bioAr || undefined,
        bioEn: instructor.bioEn || undefined,
        phone: instructor.phone || undefined,
        rating: instructor.rating?.toString() || undefined,
        totalStudents: instructor.totalStudents || undefined,
        totalCourses: instructor.totalCourses || undefined,
        profileImg: instructor.profileImg?.toString() || undefined,
        isActive: instructor.isActive || undefined,
      }));
    }
    
    console.warn("No instructors found in database, using mock data");
    return limit ? mockInstructors.slice(0, limit) : mockInstructors;
  } catch (error) {
    console.error("Database connection error:", error);
    console.warn("Using mock data due to database error");
    return limit ? mockInstructors.slice(0, limit) : mockInstructors;
  }
}

export async function getInstructorById(id: number): Promise<Instructor | null> {
  try {
    const result = await db
      .select({
        id: instructors.id,
        nameAr: instructors.nameAr,
        nameEn: instructors.nameEn,
        titleAr: instructors.titleAr,
        titleEn: instructors.titleEn,
        bioAr: instructors.bioAr,
        bioEn: instructors.bioEn,
        email: instructors.email,
        phone: instructors.phone,
        rating: instructors.rating,
        totalStudents: instructors.totalStudents,
        totalCourses: instructors.totalCourses,
        profileImg: instructors.profileImg,
        isActive: instructors.isActive,
      })
      .from(instructors)
      .where(eq(instructors.id, id))
      .limit(1);

    if (result && result.length > 0) {
      const instructor = result[0];
      return {
        ...instructor,
        titleAr: instructor.titleAr || undefined,
        titleEn: instructor.titleEn || undefined,
        bioAr: instructor.bioAr || undefined,
        bioEn: instructor.bioEn || undefined,
        phone: instructor.phone || undefined,
        rating: instructor.rating?.toString() || undefined,
        totalStudents: instructor.totalStudents || undefined,
        totalCourses: instructor.totalCourses || undefined,
        profileImg: instructor.profileImg?.toString() || undefined,
        isActive: instructor.isActive || undefined,
      };
    }
    
    // Fallback to mock data if instructor not found in database
    const mockInstructor = mockInstructors.find(i => i.id === id);
    if (mockInstructor) {
      console.warn(`Instructor ${id} not found in database, using mock data`);
      return mockInstructor;
    }
    
    return null;
  } catch (error) {
    console.error(`Database error fetching instructor ${id}:`, error);
    // Fallback to mock data on error
    const mockInstructor = mockInstructors.find(i => i.id === id);
    if (mockInstructor) {
      console.warn(`Using mock data for instructor ${id} due to database error`);
      return mockInstructor;
    }
    return null;
  }
}

export async function getInstructorWithCourses(id: number): Promise<InstructorWithCourses | null> {
  try {
    // Get instructor details
    const instructorResult = await db
      .select({
        id: instructors.id,
        nameAr: instructors.nameAr,
        nameEn: instructors.nameEn,
        titleAr: instructors.titleAr,
        titleEn: instructors.titleEn,
        bioAr: instructors.bioAr,
        bioEn: instructors.bioEn,
        email: instructors.email,
        phone: instructors.phone,
        rating: instructors.rating,
        totalStudents: instructors.totalStudents,
        totalCourses: instructors.totalCourses,
        profileImg: instructors.profileImg,
        isActive: instructors.isActive,
      })
      .from(instructors)
      .where(eq(instructors.id, id))
      .limit(1);

    if (!instructorResult || instructorResult.length === 0) {
      // Fallback to mock data
      const mockInstructor = mockInstructors.find(i => i.id === id);
      if (mockInstructor) {
        console.warn(`Instructor ${id} not found in database, using mock data`);
        return { ...mockInstructor, courses: [] };
      }
      return null;
    }

    const instructor = instructorResult[0];

    // Get instructor's courses
    const coursesResult = await db
      .select({
        id: courses.id,
        titleAr: courses.titleAr,
        titleEn: courses.titleEn,
        duration: courses.duration,
        level: courses.level,
        rating: courses.rating,
        totalStudents: courses.totalStudents,
        thumbnailImage: courses.thumbnailImage,
      })
      .from(courses)
      .where(eq(courses.instructorId, id))
      .orderBy(desc(courses.dateCreated));

    return {
      ...instructor,
      titleAr: instructor.titleAr || undefined,
      titleEn: instructor.titleEn || undefined,
      bioAr: instructor.bioAr || undefined,
      bioEn: instructor.bioEn || undefined,
      phone: instructor.phone || undefined,
      rating: instructor.rating?.toString() || undefined,
      totalStudents: instructor.totalStudents || undefined,
      totalCourses: instructor.totalCourses || undefined,
      profileImg: instructor.profileImg?.toString() || undefined,
      isActive: instructor.isActive || undefined,
      courses: coursesResult.map(course => ({
        ...course,
        duration: course.duration || undefined,
        level: course.level || undefined,
        rating: course.rating?.toString() || undefined,
        totalStudents: course.totalStudents || undefined,
        thumbnailImage: course.thumbnailImage?.toString() || undefined,
      })),
    };
  } catch (error) {
    console.error(`Database error fetching instructor with courses ${id}:`, error);
    // Fallback to mock data
    const mockInstructor = mockInstructors.find(i => i.id === id);
    if (mockInstructor) {
      console.warn(`Using mock data for instructor ${id} due to database error`);
      return { ...mockInstructor, courses: [] };
    }
    return null;
  }
}
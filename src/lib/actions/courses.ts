"use server";

import { db } from "@/lib/db";
import { courses, categories, instructors } from "@/lib/db/schema";
import { eq, desc, asc, and } from "drizzle-orm";

export interface Course {
  id: number;
  titleAr: string;
  titleEn: string;
  descriptionAr?: string;
  descriptionEn?: string;
  duration?: string;
  level?: string;
  price?: string;
  isFree?: boolean;
  rating?: string;
  totalStudents?: number;
  imageUrl?: string;
  categoryId?: number;
  instructorId?: number;
  status?: string;
}

export interface Category {
  id: number;
  nameAr?: string;
  nameEn?: string;
  courseCount?: number;
}

// Mock data as fallback
const mockCourses: Course[] = [
  {
    id: 1,
    titleAr: "تحليل البيانات",
    titleEn: "Data Analysis",
    duration: "12 ساعة",
    imageUrl: "/images/course1.jpg",
    isFree: false,
    rating: "4.8",
    totalStudents: 245,
  },
  {
    id: 2,
    titleAr: "جودة الحياة بالعربي",
    titleEn: "Quality of Life in Arabic",
    duration: "8 ساعات",
    imageUrl: "/images/course2.jpg",
    isFree: true,
    rating: "4.5",
    totalStudents: 156,
  },
  {
    id: 3,
    titleAr: "الإعلام المعاصر",
    titleEn: "Contemporary Media",
    duration: "15 ساعة",
    imageUrl: "/images/course3.jpg",
    isFree: false,
    rating: "4.3",
    totalStudents: 89,
  },
  {
    id: 4,
    titleAr: "إدارة الأبحاث والتطوير",
    titleEn: "Research and Development Management",
    duration: "20 ساعة",
    imageUrl: "/images/course4.jpg",
    isFree: false,
    rating: "4.7",
    totalStudents: 67,
  },
  {
    id: 5,
    titleAr: "الإبداع والابتكار في العمل الاتصالي",
    titleEn: "Creativity and Innovation in Communication Work",
    duration: "10 ساعات",
    imageUrl: "/images/course5.jpg",
    isFree: false,
    rating: "4.6",
    totalStudents: 123,
  },
  {
    id: 6,
    titleAr: "إدارة المشاريع",
    titleEn: "Professional Project Management",
    duration: "18 ساعة",
    imageUrl: "/images/course6.jpg",
    isFree: false,
    rating: "4.9",
    totalStudents: 189,
  },
];

const mockCategories: Category[] = [
  { id: 1, nameAr: "ريادة الاعمال", nameEn: "Entrepreneurship", courseCount: 9 },
  { id: 2, nameAr: "المالية و اسواق المال", nameEn: "Finance & Markets", courseCount: 15 },
  { id: 3, nameAr: "الاعلام", nameEn: "Media", courseCount: 23 },
  { id: 4, nameAr: "القيادة و الادارة", nameEn: "Leadership & Management", courseCount: 66 },
  { id: 5, nameAr: "قانون و حقوق", nameEn: "Law & Rights", courseCount: 10 },
  { id: 6, nameAr: "تكنولوجيا المعلومات", nameEn: "Information Technology", courseCount: 55 },
];

export async function getCourses(limit?: number): Promise<Course[]> {
  try {
    let query = db
      .select({
        id: courses.id,
        titleAr: courses.titleAr,
        titleEn: courses.titleEn,
        descriptionAr: courses.descriptionAr,
        descriptionEn: courses.descriptionEn,
        duration: courses.duration,
        level: courses.level,
        price: courses.price,
        isFree: courses.isFree,
        rating: courses.rating,
        totalStudents: courses.totalStudents,
        imageUrl: courses.thumbnailImage, // Map thumbnailImage to imageUrl
        categoryId: courses.categoryId,
        instructorId: courses.instructorId,
        status: courses.status,
      })
      .from(courses)
      .where(eq(courses.status, 'published'))
      .orderBy(desc(courses.dateCreated));

    if (limit) {
      query = query.limit(limit) as any;
    }

    const result = await query;
    
    // Return live data if we have any, otherwise fall back to mock data
    if (result && result.length > 0) {
      return result.map(course => ({
        ...course,
        descriptionAr: course.descriptionAr || undefined,
        descriptionEn: course.descriptionEn || undefined,
        duration: course.duration || undefined,
        level: course.level || undefined,
        price: course.price || undefined,
        isFree: course.isFree || undefined,
        rating: course.rating || undefined,
        totalStudents: course.totalStudents || undefined,
        imageUrl: course.imageUrl || undefined,
        categoryId: course.categoryId || undefined,
        instructorId: course.instructorId || undefined,
        status: course.status || undefined,
      }));
    }
    
    console.warn("No courses found in database, using mock data");
    return limit ? mockCourses.slice(0, limit) : mockCourses;
  } catch (error) {
    console.error("Database connection error:", error);
    console.warn("Using mock data due to database error");
    return limit ? mockCourses.slice(0, limit) : mockCourses;
  }
}

export async function getLatestCourses(limit: number = 3): Promise<Course[]> {
  return getCourses(limit);
}

export async function getTopRatedCourses(limit: number = 3): Promise<Course[]> {
  try {
    const result = await db
      .select({
        id: courses.id,
        titleAr: courses.titleAr,
        titleEn: courses.titleEn,
        descriptionAr: courses.descriptionAr,
        descriptionEn: courses.descriptionEn,
        duration: courses.duration,
        level: courses.level,
        price: courses.price,
        isFree: courses.isFree,
        rating: courses.rating,
        totalStudents: courses.totalStudents,
        imageUrl: courses.thumbnailImage, // Map thumbnailImage to imageUrl
        categoryId: courses.categoryId,
        instructorId: courses.instructorId,
        status: courses.status,
      })
      .from(courses)
      .where(eq(courses.status, 'published'))
      .orderBy(desc(courses.rating))
      .limit(limit);

    if (result && result.length > 0) {
      return result.map(course => ({
        ...course,
        descriptionAr: course.descriptionAr || undefined,
        descriptionEn: course.descriptionEn || undefined,
        duration: course.duration || undefined,
        level: course.level || undefined,
        price: course.price || undefined,
        isFree: course.isFree || undefined,
        rating: course.rating || undefined,
        totalStudents: course.totalStudents || undefined,
        imageUrl: course.imageUrl || undefined,
        categoryId: course.categoryId || undefined,
        instructorId: course.instructorId || undefined,
        status: course.status || undefined,
      }));
    }
    
    console.warn("No top-rated courses found in database, using mock data");
    return mockCourses.slice(3, 3 + limit);
  } catch (error) {
    console.error("Database connection error for top-rated courses:", error);
    console.warn("Using mock data due to database error");
    return mockCourses.slice(3, 3 + limit);
  }
}

export async function getFreeCourses(limit: number = 3): Promise<Course[]> {
  try {
    const result = await db
      .select({
        id: courses.id,
        titleAr: courses.titleAr,
        titleEn: courses.titleEn,
        descriptionAr: courses.descriptionAr,
        descriptionEn: courses.descriptionEn,
        duration: courses.duration,
        level: courses.level,
        price: courses.price,
        isFree: courses.isFree,
        rating: courses.rating,
        totalStudents: courses.totalStudents,
        imageUrl: courses.thumbnailImage, // Map thumbnailImage to imageUrl
        categoryId: courses.categoryId,
        instructorId: courses.instructorId,
        status: courses.status,
      })
      .from(courses)
      .where(eq(courses.isFree, true))
      .orderBy(desc(courses.totalStudents))
      .limit(limit);

    if (result && result.length > 0) {
      return result.map(course => ({
        ...course,
        descriptionAr: course.descriptionAr || undefined,
        descriptionEn: course.descriptionEn || undefined,
        duration: course.duration || undefined,
        level: course.level || undefined,
        price: course.price || undefined,
        isFree: course.isFree || undefined,
        rating: course.rating || undefined,
        totalStudents: course.totalStudents || undefined,
        imageUrl: course.imageUrl || undefined,
        categoryId: course.categoryId || undefined,
        instructorId: course.instructorId || undefined,
        status: course.status || undefined,
      }));
    }
    
    console.warn("No free courses found in database, using mock data");
    return mockCourses.filter(c => c.isFree).slice(0, limit);
  } catch (error) {
    console.error("Database connection error for free courses:", error);
    console.warn("Using mock data due to database error");
    return mockCourses.filter(c => c.isFree).slice(0, limit);
  }
}

export async function getCourseById(id: number): Promise<Course | null> {
  try {
    const result = await db
      .select({
        id: courses.id,
        titleAr: courses.titleAr,
        titleEn: courses.titleEn,
        descriptionAr: courses.descriptionAr,
        descriptionEn: courses.descriptionEn,
        duration: courses.duration,
        level: courses.level,
        price: courses.price,
        isFree: courses.isFree,
        rating: courses.rating,
        totalStudents: courses.totalStudents,
        imageUrl: courses.thumbnailImage,
        categoryId: courses.categoryId,
        instructorId: courses.instructorId,
        status: courses.status,
      })
      .from(courses)
      .where(eq(courses.id, id))
      .limit(1);

    if (result && result.length > 0) {
      const course = result[0];
      return {
        ...course,
        descriptionAr: course.descriptionAr || undefined,
        descriptionEn: course.descriptionEn || undefined,
        duration: course.duration || undefined,
        level: course.level || undefined,
        price: course.price || undefined,
        isFree: course.isFree || undefined,
        rating: course.rating || undefined,
        totalStudents: course.totalStudents || undefined,
        imageUrl: course.imageUrl || undefined,
        categoryId: course.categoryId || undefined,
        instructorId: course.instructorId || undefined,
        status: course.status || undefined,
      };
    }
    
    // Fallback to mock data if course not found in database
    const mockCourse = mockCourses.find(c => c.id === id);
    if (mockCourse) {
      console.warn(`Course ${id} not found in database, using mock data`);
      return mockCourse;
    }
    
    return null;
  } catch (error) {
    console.error(`Database error fetching course ${id}:`, error);
    // Fallback to mock data on error
    const mockCourse = mockCourses.find(c => c.id === id);
    if (mockCourse) {
      console.warn(`Using mock data for course ${id} due to database error`);
      return mockCourse;
    }
    return null;
  }
}

export async function getCourseWithInstructor(id: number) {
  try {
    const result = await db
      .select({
        // Course fields
        id: courses.id,
        titleAr: courses.titleAr,
        titleEn: courses.titleEn,
        descriptionAr: courses.descriptionAr,
        descriptionEn: courses.descriptionEn,
        duration: courses.duration,
        level: courses.level,
        price: courses.price,
        isFree: courses.isFree,
        rating: courses.rating,
        totalStudents: courses.totalStudents,
        imageUrl: courses.thumbnailImage,
        categoryId: courses.categoryId,
        instructorId: courses.instructorId,
        status: courses.status,
        dateCreated: courses.dateCreated,
        // Instructor fields
        instructorNameAr: instructors.nameAr,
        instructorNameEn: instructors.nameEn,
        instructorTitleAr: instructors.titleAr,
        instructorTitleEn: instructors.titleEn,
        instructorBioAr: instructors.bioAr,
        instructorBioEn: instructors.bioEn,
        instructorRating: instructors.rating,
        instructorProfileImg: instructors.profileImg,
        // Category fields
        categoryNameAr: categories.nameAr,
        categoryNameEn: categories.nameEn,
      })
      .from(courses)
      .leftJoin(instructors, eq(courses.instructorId, instructors.id))
      .leftJoin(categories, eq(courses.categoryId, categories.id))
      .where(eq(courses.id, id))
      .limit(1);

    if (result && result.length > 0) {
      const course = result[0];
      return {
        ...course,
        descriptionAr: course.descriptionAr || undefined,
        descriptionEn: course.descriptionEn || undefined,
        duration: course.duration || undefined,
        level: course.level || undefined,
        price: course.price || undefined,
        isFree: course.isFree || undefined,
        rating: course.rating || undefined,
        totalStudents: course.totalStudents || undefined,
        imageUrl: course.imageUrl || undefined,
        categoryId: course.categoryId || undefined,
        instructorId: course.instructorId || undefined,
        status: course.status || undefined,
      };
    }
    
    return null;
  } catch (error) {
    console.error(`Database error fetching course with instructor ${id}:`, error);
    return null;
  }
}

export async function getCoursesByCategory(categoryId: number, limit?: number): Promise<Course[]> {
  try {
    let query = db
      .select({
        id: courses.id,
        titleAr: courses.titleAr,
        titleEn: courses.titleEn,
        descriptionAr: courses.descriptionAr,
        descriptionEn: courses.descriptionEn,
        duration: courses.duration,
        level: courses.level,
        price: courses.price,
        isFree: courses.isFree,
        rating: courses.rating,
        totalStudents: courses.totalStudents,
        imageUrl: courses.thumbnailImage,
        categoryId: courses.categoryId,
        instructorId: courses.instructorId,
        status: courses.status,
      })
      .from(courses)
      .where(and(
        eq(courses.categoryId, categoryId),
        eq(courses.status, 'published')
      ))
      .orderBy(desc(courses.dateCreated));

    if (limit) {
      query = query.limit(limit) as any;
    }

    const result = await query;
    
    if (result && result.length > 0) {
      return result.map(course => ({
        ...course,
        descriptionAr: course.descriptionAr || undefined,
        descriptionEn: course.descriptionEn || undefined,
        duration: course.duration || undefined,
        level: course.level || undefined,
        price: course.price || undefined,
        isFree: course.isFree || undefined,
        rating: course.rating || undefined,
        totalStudents: course.totalStudents || undefined,
        imageUrl: course.imageUrl || undefined,
        categoryId: course.categoryId || undefined,
        instructorId: course.instructorId || undefined,
        status: course.status || undefined,
      }));
    }
    
    console.warn(`No courses found for category ${categoryId}, using mock data`);
    return limit ? mockCourses.slice(0, limit) : mockCourses;
  } catch (error) {
    console.error(`Database connection error for category ${categoryId}:`, error);
    console.warn("Using mock data due to database error");
    return limit ? mockCourses.slice(0, limit) : mockCourses;
  }
}

export async function getCategoryById(id: number): Promise<Category | null> {
  try {
    const result = await db
      .select({
        id: categories.id,
        nameAr: categories.nameAr,
        nameEn: categories.nameEn,
        courseCount: categories.courseCount,
      })
      .from(categories)
      .where(eq(categories.id, id))
      .limit(1);

    if (result && result.length > 0) {
      const category = result[0];
      return {
        ...category,
        nameAr: category.nameAr || undefined,
        nameEn: category.nameEn || undefined,
        courseCount: category.courseCount || undefined,
      };
    }
    
    // Fallback to mock data
    const mockCategory = mockCategories.find(c => c.id === id);
    if (mockCategory) {
      console.warn(`Category ${id} not found in database, using mock data`);
      return mockCategory;
    }
    
    return null;
  } catch (error) {
    console.error(`Database error fetching category ${id}:`, error);
    // Fallback to mock data
    const mockCategory = mockCategories.find(c => c.id === id);
    if (mockCategory) {
      console.warn(`Using mock data for category ${id} due to database error`);
      return mockCategory;
    }
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const result = await db
      .select({
        id: categories.id,
        nameAr: categories.nameAr,
        nameEn: categories.nameEn,
        courseCount: categories.courseCount,
      })
      .from(categories)
      .orderBy(asc(categories.sort));

    if (result && result.length > 0) {
      return result.map(category => ({
        ...category,
        nameAr: category.nameAr || undefined,
        nameEn: category.nameEn || undefined,
        courseCount: category.courseCount || undefined,
      }));
    }
    
    console.warn("No categories found in database, using mock data");
    return mockCategories;
  } catch (error) {
    console.error("Database connection error for categories:", error);
    console.warn("Using mock data due to database error");
    return mockCategories;
  }
}
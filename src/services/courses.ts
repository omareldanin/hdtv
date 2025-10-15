import { fetchFromAPI } from "@/lib/api";

export interface Course {
  id: number;
  title: string;
  name: string; // slug
  description: string;
  objectives: string[];
  price: string;
  duration: string;
  difficulty_degree: string;
  thumbnail: string;
  cover: string;
  video: string;
  status: string;
  created_at: string;
  updated_at: string;

  // optional helper fields
  isFree?: boolean;
  rating?: string;
  level?: string;
}

export interface CoursesResponse {
  status: boolean;
  message: string;
  data: Course[];
}

export interface CourseResponse {
  status: boolean;
  message: string;
  data: Course;
}

/**
 * ✅ Get all courses
 */
export async function getCourses(
  lang: string,
  params?: Record<string, string | number | undefined>
): Promise<CoursesResponse> {
  const query = params
    ? "?" +
      new URLSearchParams(
        Object.entries(params).reduce((acc, [key, val]) => {
          if (val !== undefined && val !== null) acc[key] = String(val);
          return acc;
        }, {} as Record<string, string>)
      ).toString()
    : "";

  return fetchFromAPI<CoursesResponse>(`/courses${query}`, {
    headers: { "Accept-Language": lang },
  });
}

/**
 * ✅ Get courses by category
 */
export async function getCoursesByCategory(
  categoryId: number,
  lang: string,
  params?: Record<string, string | number | undefined>
): Promise<CoursesResponse> {
  const query = params
    ? "?" + new URLSearchParams(params as Record<string, string>).toString()
    : "";

  try {
    return await fetchFromAPI<CoursesResponse>(
      `/categories/${categoryId}/courses${query}`,
      { headers: { "Accept-Language": lang } }
    );
  } catch (err: any) {
    if (err.status === 404) {
      // 👇 Return empty dataset if no courses
      return { data: [], status: true, message: "" } as CoursesResponse;
    }
    throw err;
  }
}

/**
 * ✅ Get one course by ID or slug
 */
export async function getCourseById(
  idOrSlug: number | string,
  lang: string
): Promise<CourseResponse> {
  return fetchFromAPI<CourseResponse>(`/courses/${idOrSlug}`, {
    headers: { "Accept-Language": lang },
  });
}

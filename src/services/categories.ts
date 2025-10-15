import { fetchFromAPI } from "@/lib/api";

export interface Category {
  id: number;
  name: string;
  description: string;
  image: string;
  created_at: string;
  updated_at: string;
}

export interface CategoriesResponse {
  status: boolean;
  message: string;
  data: Category[];
}

export interface CategoryResponse {
  status: boolean;
  message: string;
  data: Category;
}

/**
 * Fetch categories with Accept-Language header
 */
export async function getCategories(lang: string): Promise<CategoriesResponse> {
  return fetchFromAPI<CategoriesResponse>("/categories", {
    headers: { "Accept-Language": lang },
  });
}

export async function getCategoryById(
  id: number,
  lang: string
): Promise<CategoryResponse> {
  return fetchFromAPI<CategoryResponse>(`/categories/${id}`, {
    headers: { "Accept-Language": lang },
  });
}

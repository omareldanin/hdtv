import { fetchFromAPI } from "@/lib/api";
export interface User {
  id: number;
  first_name: string;
  second_name: string;
  email: string;
  phone: string;
  avatar: string | null;
  gender: string | null;
  birth_date: string | null;
  status: string;
}

export interface Instructor {
  id: number;
  name: string;
  user_id: number;
  specialization: string;
  education: string;
  bio: string;
  experience: string;
  company: string;
  rate: string;
  twitter_url: string;
  linkedin_url: string;
  facebook_url: string;
  youtube_url: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  user: User;
}
export interface InstructorsResponse {
  status: boolean;
  message: string;
  data: Instructor[];
}

export interface InstructorResponse {
  status: boolean;
  message: string;
  data: Instructor;
}

export async function getInstructors(
  lang: string
): Promise<InstructorsResponse> {
  return fetchFromAPI<InstructorsResponse>("/instructors", {
    headers: { "Accept-Language": lang },
  });
}

export async function getInstructorById(
  id: number,
  lang: string
): Promise<{ status: boolean; message: string; data: Instructor }> {
  return fetchFromAPI(`/instructors/${id}`, {
    headers: { "Accept-Language": lang },
  });
}

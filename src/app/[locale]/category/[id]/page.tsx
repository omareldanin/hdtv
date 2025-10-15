import { notFound } from "next/navigation";
import { getCategoryById, getCoursesByCategory } from "@/lib/actions/courses";
import ClientCategoryPage from "./ClientCategoryPage";

interface CategoryPageProps {
  params: {
    locale: string;
    id: string;
  };
  searchParams: {
    level?: string;
    duration?: string;
    price?: string;
    rating?: string;
    sort?: string;
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const categoryId = parseInt(params.id);

  if (isNaN(categoryId)) {
    notFound();
  }

  return (
    <ClientCategoryPage
      coursesData={[]}
      locale={params.locale}
      searchParams={searchParams}
      categoryId={categoryId}
    />
  );
}

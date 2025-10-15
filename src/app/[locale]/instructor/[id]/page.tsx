"use client";

import { notFound } from "next/navigation";
import ClientInstructorDetail from "./ClientInstructorDetail";
import { useEffect, useState } from "react";
import { getInstructorById, Instructor } from "@/services/instructors";
import LoadingSpinner from "@/components/LoadingSpinner";
import Loading from "../../loading";

interface InstructorDetailPageProps {
  params: {
    locale: string;
    id: string;
  };
}

export default function InstructorDetailPage({
  params,
}: InstructorDetailPageProps) {
  const instructorId = parseInt(params.id);
  const [instructorData, setinstructorData] = useState<Instructor | undefined>(
    undefined
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  if (isNaN(instructorId)) {
    notFound();
  }

  useEffect(() => {
    getInstructorById(instructorId, params.locale)
      .then((res) => setinstructorData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [instructorId, params.locale]);

  if (loading) return <Loading />;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  if (!instructorData) {
    notFound();
  }

  return (
    <ClientInstructorDetail
      instructorData={instructorData}
      locale={params.locale}
    />
  );
}

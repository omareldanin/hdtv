"use client";

import RefineBundleForm from "../../refine-form";

interface EditBundlePageProps {
  params: { id: string };
}

export default function EditBundlePage({ params }: EditBundlePageProps) {
  return <RefineBundleForm mode="edit" id={params.id} />;
}
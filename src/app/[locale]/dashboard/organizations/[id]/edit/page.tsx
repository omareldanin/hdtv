"use client";

import RefineOrganizationForm from "../../refine-form";

interface EditOrganizationPageProps {
  params: { id: string };
}

export default function EditOrganizationPage({ params }: EditOrganizationPageProps) {
  return <RefineOrganizationForm mode="edit" id={params.id} />;
}
"use client";

import RefineEntityTable from "@/components/tables/RefineEntityTable";
import { organizationsConfig } from "@/config/entities/organizations.config";

export default function OrganizationsPage() {
  return <RefineEntityTable resource="organizations" config={organizationsConfig} />;
}

"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export interface Organization {
  id: number;
  arName: string;
  enName: string;
  status: string;
  studentsCount: number;
  logo: string;
}

interface OrgContextType {
  organizations: Organization[];
  addOrganization: (org: Omit<Organization, "id" | "studentsCount">) => void;
  updateOrganization: (id: number, updated: Partial<Organization>) => void;
  deleteOrganization: (id: number) => void;
  searchOrganizations: (query: string) => Organization[]; // 🔍 added
}

const OrganizationContext = createContext<OrgContextType | undefined>(
  undefined
);

export function OrganizationProvider({ children }: { children: ReactNode }) {
  const [organizations, setOrganizations] = useState<Organization[]>([
    {
      id: 1,
      arName: "جامعة القاهرة",
      enName: "Cairo University",
      status: "active",
      studentsCount: 5000,
      logo: "/images/Note-2.png",
    },
    {
      id: 2,
      arName: "جامعة عين شمس",
      enName: "Ain Shams University",
      status: "inactive",
      studentsCount: 3000,
      logo: "/images/Note-2.png",
    },
  ]);

  const addOrganization = (org: Omit<Organization, "id" | "studentsCount">) => {
    setOrganizations((prev) => [
      ...prev,
      {
        ...org,
        id: prev.length ? prev[prev.length - 1].id + 1 : 1,
        studentsCount: 0,
      },
    ]);
  };

  const updateOrganization = (id: number, updated: Partial<Organization>) => {
    setOrganizations((prev) =>
      prev.map((org) => (org.id === id ? { ...org, ...updated } : org))
    );
  };

  const deleteOrganization = (id: number) => {
    setOrganizations((prev) => prev.filter((org) => org.id !== id));
  };

  const searchOrganizations = (query: string) => {
    if (!query.trim()) return organizations;
    const lower = query.toLowerCase();
    return organizations.filter(
      (org) =>
        org.arName.includes(query) ||
        org.enName.toLowerCase().includes(lower) ||
        org.status.toLowerCase().includes(lower)
    );
  };

  return (
    <OrganizationContext.Provider
      value={{
        organizations,
        addOrganization,
        updateOrganization,
        deleteOrganization,
        searchOrganizations, // ✅
      }}>
      {children}
    </OrganizationContext.Provider>
  );
}

export function useOrganizations() {
  const ctx = useContext(OrganizationContext);
  if (!ctx)
    throw new Error(
      "useOrganizations must be used inside OrganizationProvider"
    );
  return ctx;
}

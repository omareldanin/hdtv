"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// 🗂️ Bundle type
export interface Bundle {
  id: number;
  arName: string;
  enName: string;
  status: "active" | "inactive" | "pending";
  organization: {
    id: number;
    nameAr: string;
    nameEn: string;
  };
  courses: { id: number; title: string }[];
  users: { id: number; name: string }[];
}

// 🎯 Context type
interface BundlesContextType {
  bundles: Bundle[];
  addBundle: (bundle: Omit<Bundle, "id">) => void;
  updateBundle: (id: number, updated: Partial<Bundle>) => void;
  deleteBundle: (id: number) => void;
  searchBundles: (query: string) => Bundle[];
}

const BundlesContext = createContext<BundlesContextType | undefined>(undefined);

export function BundlesProvider({ children }: { children: ReactNode }) {
  const [bundles, setBundles] = useState<Bundle[]>([
    {
      id: 1,
      arName: "باقة البرمجة",
      enName: "Programming Bundle",
      status: "active",
      organization: {
        id: 1,
        nameAr: "جامعة القاهرة",
        nameEn: "Cairo University",
      },
      courses: [
        { id: 101, title: "JavaScript Basics" },
        { id: 102, title: "React for Beginners" },
      ],
      users: [
        { id: 1, name: "Ahmed Ali" },
        { id: 2, name: "Sara Mohamed" },
      ],
    },
    {
      id: 2,
      arName: "باقة التصميم",
      enName: "Design Bundle",
      status: "inactive",
      organization: {
        id: 2,
        nameAr: "جامعة عين شمس",
        nameEn: "Ain Shams University",
      },
      courses: [
        { id: 201, title: "UI Fundamentals" },
        { id: 202, title: "Figma Workshop" },
      ],
      users: [{ id: 3, name: "Omar Hassan" }],
    },
  ]);

  const addBundle = (bundle: Omit<Bundle, "id">) => {
    setBundles((prev) => [
      ...prev,
      {
        ...bundle,
        id: prev.length ? prev[prev.length - 1].id + 1 : 1,
      },
    ]);
  };

  const updateBundle = (id: number, updated: Partial<Bundle>) => {
    setBundles((prev) =>
      prev.map((bundle) =>
        bundle.id === id ? { ...bundle, ...updated } : bundle
      )
    );
  };

  const deleteBundle = (id: number) => {
    setBundles((prev) => prev.filter((bundle) => bundle.id !== id));
  };

  const searchBundles = (query: string) => {
    if (!query.trim()) return bundles;
    return bundles.filter(
      (b) =>
        b.enName.toLowerCase().includes(query.toLowerCase()) ||
        b.arName.includes(query) ||
        b.organization.nameEn.toLowerCase().includes(query.toLowerCase()) ||
        b.organization.nameAr.includes(query)
    );
  };

  return (
    <BundlesContext.Provider
      value={{
        bundles,
        addBundle,
        updateBundle,
        deleteBundle,
        searchBundles,
      }}>
      {children}
    </BundlesContext.Provider>
  );
}

// 🔗 Hook
export function useBundles() {
  const ctx = useContext(BundlesContext);
  if (!ctx) throw new Error("useBundles must be used inside BundlesProvider");
  return ctx;
}

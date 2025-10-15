"use client";

import { Refine } from "@refinedev/core";
import { graphqlDataProvider as dataProvider } from "@/lib/graphql-data-provider";
import { ReactNode } from "react";

interface RefineProviderProps {
  children: ReactNode;
}

export function RefineProvider({ children }: RefineProviderProps) {
  return (
    <Refine
      dataProvider={dataProvider}
      resources={[
        {
          name: "organizations",
          list: "/dashboard/organizations",
          create: "/dashboard/organizations/add",
          edit: "/dashboard/organizations/:id/edit",
          show: "/dashboard/organizations/:id",
          meta: {
            label: "Organizations",
          },
        },
        {
          name: "bundles",
          list: "/dashboard/bundles",
          create: "/dashboard/bundles/add",
          edit: "/dashboard/bundles/:id/edit",
          show: "/dashboard/bundles/:id",
          meta: {
            label: "Bundles",
          },
        },
      ]}
      options={{
        syncWithLocation: false,
        warnWhenUnsavedChanges: true,
      }}
    >
      {children}
    </Refine>
  );
}
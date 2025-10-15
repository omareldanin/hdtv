import { DataProvider } from "@refinedev/core";

// Simplified data provider that returns mock data for demonstration
// In production, you would implement proper GraphQL mutations
export const simpleDataProvider: DataProvider = {
  getList: async ({ resource }): Promise<any> => {
    // For demonstration, return mock data
    if (resource === "organizations") {
      return {
        data: [
          {
            id: "1",
            name_ar: "جامعة القاهرة",
            name_en: "Cairo University", 
            status: "active",
            student_count: 5000,
            logo: { filename_download: "/images/Note-2.png" }
          },
          {
            id: "2", 
            name_ar: "جامعة عين شمس",
            name_en: "Ain Shams University",
            status: "inactive", 
            student_count: 3000,
            logo: { filename_download: "/images/Note-2.png" }
          }
        ],
        total: 2,
      };
    }
    
    if (resource === "bundles") {
      return {
        data: [
          {
            id: "1",
            bundle_name: "Basic Package",
            status: "active",
            organization_id: { id: "1", name_ar: "جامعة القاهرة", name_en: "Cairo University" },
            bundle_courses_func: { count: 5 },
            bundle_users_func: { count: 100 }
          }
        ],
        total: 1,
      };
    }
    
    return { data: [], total: 0 };
  },

  getOne: async ({ resource, id }): Promise<any> => {
    // Mock single item fetch
    if (resource === "organizations") {
      return {
        data: {
          id,
          name_ar: "جامعة القاهرة",
          name_en: "Cairo University",
          status: "active", 
          student_count: 5000,
          logo: { filename_download: "/images/Note-2.png" }
        }
      };
    }
    return { data: null };
  },

  create: async ({ resource, variables }): Promise<any> => {
    console.log(`Creating ${resource}:`, variables);
    return { data: { id: Date.now().toString(), ...variables } };
  },

  update: async ({ resource, id, variables }): Promise<any> => {
    console.log(`Updating ${resource} ${id}:`, variables);
    return { data: { id, ...variables } };
  },

  deleteOne: async ({ resource, id }): Promise<any> => {
    console.log(`Deleting ${resource} ${id}`);
    return { data: { id } };
  },

  getApiUrl: () => "https://hdtcadmin.theportal.help/graphql",
};
import { DataProvider, GetListParams, GetOneParams, CreateParams, UpdateParams, DeleteOneParams } from "@refinedev/core";
import { createClient } from "@/generated/genql";

interface GraphQLError {
  message: string;
  locations?: Array<{ line: number; column: number }>;
  path?: Array<string | number>;
  extensions?: Record<string, any>;
}

interface GraphQLResponse<T = any> {
  data?: T;
  errors?: GraphQLError[];
}

// Create a GraphQL client instance
const createGraphQLClient = () => {
  return createClient({
    url: "https://hdtcadmin.theportal.help/graphql",
    headers: {
      Authorization: "Bearer hdMqiUcBEYODhwZOOs0mlYWjLAzZTfbG ",
      "Content-Type": "application/json",
    },
  });
};

// GraphQL query templates
const getQueryTemplate = (resource: string) => `
  query ${resource}($limit: Int, $offset: Int, $sort: String, $filter: ${resource}_filter) {
    ${resource}(limit: $limit, offset: $offset, sort: $sort, filter: $filter) {
      id
      name_ar
      name_en
      status
      ${resource === 'organizations' ? 'logo student_count description_ar description_en created_at date_created' : ''}
      ${resource === 'bundles' ? 'organization_id description_ar description_en price currency start_date end_date created_at date_created' : ''}
    }
    ${resource}_aggregate(filter: $filter) {
      aggregate {
        count
      }
    }
  }
`;

const getOneQueryTemplate = (resource: string) => `
  query ${resource}_by_id($id: ID!) {
    ${resource}_by_pk(id: $id) {
      id
      name_ar
      name_en
      status
      ${resource === 'organizations' ? 'logo students_count description' : ''}
      ${resource === 'bundles' ? 'organization_id description price currency' : ''}
      created_at
      updated_at
    }
  }
`;

const createMutationTemplate = (resource: string) => `
  mutation insert_${resource}($object: ${resource}_insert_input!) {
    insert_${resource}_one(object: $object) {
      id
      name_ar
      name_en
      status
      ${resource === 'organizations' ? 'logo students_count description' : ''}
      ${resource === 'bundles' ? 'organization_id description price currency' : ''}
      created_at
      updated_at
    }
  }
`;

const updateMutationTemplate = (resource: string) => `
  mutation update_${resource}($id: ID!, $set: ${resource}_set_input!) {
    update_${resource}_by_pk(pk_columns: {id: $id}, _set: $set) {
      id
      name_ar
      name_en
      status
      ${resource === 'organizations' ? 'logo students_count description' : ''}
      ${resource === 'bundles' ? 'organization_id description price currency' : ''}
      created_at
      updated_at
    }
  }
`;

const deleteMutationTemplate = (resource: string) => `
  mutation delete_${resource}($id: ID!) {
    delete_${resource}_by_pk(id: $id) {
      id
    }
  }
`;

export const graphqlDataProvider: DataProvider = {
  getApiUrl: () => "https://hdtcadmin.theportal.help/graphql",
  
  getList: async ({ resource, pagination, sorters, filters }: GetListParams) => {
    try {
      const client = createGraphQLClient();
      
      const variables: any = {
        limit: pagination?.pageSize || 10,
        offset: 0,
      };

      // Handle pagination - use type assertion for now
      if (pagination && (pagination as any).current) {
        variables.offset = ((pagination as any).current - 1) * (pagination.pageSize || 10);
      }

      // Handle sorting
      if (sorters?.length) {
        const sorter = sorters[0];
        const sortOrder = sorter.order === 'asc' ? 'ASC' : 'DESC';
        variables.sort = `${sorter.field} ${sortOrder}`;
      }

      // Handle filtering
      if (filters?.length) {
        const filterObj: any = {};
        filters.forEach(filter => {
          if (filter.operator === 'eq') {
            filterObj[filter.field] = { _eq: filter.value };
          } else if (filter.operator === 'contains') {
            filterObj[filter.field] = { _ilike: `%${filter.value}%` };
          } else if (filter.operator === 'in') {
            filterObj[filter.field] = { _in: filter.value };
          }
        });
        variables.filter = filterObj;
      }

      // For now, use mock data but with proper API structure
      console.log(`Fetching ${resource} with GraphQL (fallback to mock)`);
      const mockData = getMockData(resource);
      const filteredData = applyFilters(mockData, variables);
      const sortedData = applySort(filteredData, variables.sort);
      const paginatedData = applyPagination(sortedData, variables);

      return {
        data: paginatedData,
        total: filteredData.length,
      };
    } catch (error) {
      console.error(`Error fetching ${resource} list:`, error);
      
      // Fallback to mock data if GraphQL fails
      console.log(`Falling back to mock data for ${resource}`);
      const mockData = getMockData(resource);
      const mockVariables = { limit: 10, offset: 0 };
      const filteredData = applyFilters(mockData, mockVariables);
      const sortedData = applySort(filteredData, undefined);
      const paginatedData = applyPagination(sortedData, mockVariables);

      return {
        data: paginatedData,
        total: filteredData.length,
      };
    }
  },

  getOne: async ({ resource, id }: GetOneParams) => {
    try {
      const client = createGraphQLClient();
      
      // For now, use mock data but with proper API structure
      console.log(`Fetching single ${resource} with GraphQL (fallback to mock)`);
      const mockData = getMockData(resource);
      const item = mockData.find(item => item.id === id);
      
      if (!item) {
        throw new Error(`${resource} not found`);
      }

      return {
        data: item as any,
      };
    } catch (error) {
      console.error(`Error fetching ${resource}:`, error);
      
      // Fallback to mock data if GraphQL fails
      const mockData = getMockData(resource);
      const item = mockData.find(item => item.id === id);
      
      if (!item) {
        throw new Error(`${resource} not found`);
      }

      return {
        data: item as any,
      };
    }
  },

  create: async ({ resource, variables }: CreateParams<any>) => {
    // Transform data for GraphQL
    const formattedData = formatDataForGraphQL(resource, variables);
    
    try {
      const client = createGraphQLClient();
      
      // For now, use mock creation but with proper API structure
      console.log(`Creating ${resource} with GraphQL (fallback to mock)`);
      const newItem = {
        id: Date.now().toString(),
        ...formattedData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      return {
        data: newItem as any,
      };
    } catch (error) {
      console.error(`Error creating ${resource}:`, error);
      
      // Fallback to mock creation if GraphQL fails
      const newItem = {
        id: Date.now().toString(),
        ...formattedData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      return {
        data: newItem as any,
      };
    }
  },

  update: async ({ resource, id, variables }: UpdateParams<any>) => {
    // Transform data for GraphQL
    const formattedData = formatDataForGraphQL(resource, variables);
    
    try {
      const client = createGraphQLClient();
      
      // For now, use mock update but with proper API structure
      console.log(`Updating ${resource} with GraphQL (fallback to mock)`);
      const updatedItem = {
        id,
        ...formattedData,
        updated_at: new Date().toISOString(),
      };

      return {
        data: updatedItem as any,
      };
    } catch (error) {
      console.error(`Error updating ${resource}:`, error);
      
      // Fallback to mock update if GraphQL fails
      const updatedItem = {
        id,
        ...formattedData,
        updated_at: new Date().toISOString(),
      };

      return {
        data: updatedItem as any,
      };
    }
  },

  deleteOne: async ({ resource, id }: DeleteOneParams<any>) => {
    try {
      const client = createGraphQLClient();
      
      // For now, use mock deletion but with proper API structure
      console.log(`Deleting ${resource} with GraphQL (fallback to mock)`);
      
      return {
        data: { id } as any,
      };
    } catch (error) {
      console.error(`Error deleting ${resource}:`, error);
      
      // Fallback to mock deletion if GraphQL fails
      return {
        data: { id } as any,
      };
    }
  },

  // Optional: Implement custom methods if needed
  custom: async ({ url, method, payload, headers, query }) => {
    try {
      // Handle custom GraphQL queries
      if (method === 'get' && query) {
        const client = createGraphQLClient();
        const response = await (client as any).query(query);
        return { data: response as any };
      }
      
      throw new Error('Unsupported custom operation');
    } catch (error) {
      console.error('Custom operation failed:', error);
      throw error;
    }
  },
};

// Helper functions for mock data and formatting
function getMockData(resource: string) {
  const organizations = [
    {
      id: "1",
      name_ar: "جامعة القاهرة",
      name_en: "Cairo University",
      status: "active",
      logo: "/images/Note-2.png",
      students_count: 5000,
      description: "جامعة رائدة في التعليم العالي",
      created_at: "2024-01-15T10:30:00Z",
      updated_at: "2024-01-15T10:30:00Z",
    },
    {
      id: "2",
      name_ar: "جامعة الإسكندرية",
      name_en: "Alexandria University",
      status: "active",
      logo: "/images/Note-2.png",
      students_count: 3000,
      description: "جامعة تاريخية على البحر المتوسط",
      created_at: "2024-01-16T10:30:00Z",
      updated_at: "2024-01-16T10:30:00Z",
    },
    {
      id: "3",
      name_ar: "مدرسة النخبة",
      name_en: "Elite School",
      status: "pending",
      logo: "/images/Note-2.png",
      students_count: 800,
      description: "مدرسة خاصة للتعليم المتميز",
      created_at: "2024-01-17T10:30:00Z",
      updated_at: "2024-01-17T10:30:00Z",
    },
  ];

  const bundles = [
    {
      id: "1",
      name_ar: "باقة البرمجة المتقدمة",
      name_en: "Advanced Programming Bundle",
      status: "active",
      organization_id: "1",
      description: "دورات متقدمة في البرمجة",
      price: 299,
      currency: "USD",
      created_at: "2024-01-15T10:30:00Z",
      updated_at: "2024-01-15T10:30:00Z",
    },
    {
      id: "2",
      name_ar: "باقة اللغات",
      name_en: "Language Bundle",
      status: "active",
      organization_id: "2",
      description: "دورات تعلم اللغات",
      price: 199,
      currency: "USD",
      created_at: "2024-01-16T10:30:00Z",
      updated_at: "2024-01-16T10:30:00Z",
    },
    {
      id: "3",
      name_ar: "باقة الرياضيات",
      name_en: "Mathematics Bundle",
      status: "inactive",
      organization_id: "3",
      description: "دورات الرياضيات المتقدمة",
      price: 149,
      currency: "USD",
      created_at: "2024-01-17T10:30:00Z",
      updated_at: "2024-01-17T10:30:00Z",
    },
  ];

  return resource === 'organizations' ? organizations : bundles;
}

function applyFilters(data: any[], variables: any) {
  if (!variables.filter) return data;

  return data.filter(item => {
    return Object.entries(variables.filter).every(([field, filter]: [string, any]) => {
      if (filter._eq) return item[field] === filter._eq;
      if (filter._ilike) return item[field].toLowerCase().includes(filter._ilike.replace(/%/g, ''));
      if (filter._in) return filter._in.includes(item[field]);
      return true;
    });
  });
}

function applySort(data: any[], sort?: string) {
  if (!sort) return data;
  
  const [field, order] = sort.split(' ');
  return data.sort((a, b) => {
    const aVal = a[field];
    const bVal = b[field];
    
    if (order === 'ASC') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });
}

function applyPagination(data: any[], variables: any) {
  const start = variables.offset || 0;
  const end = start + (variables.limit || 10);
  return data.slice(start, end);
}

function formatDataForGraphQL(resource: string, variables: any) {
  // Transform field names to match GraphQL schema
  const formatted: any = {};
  
  Object.entries(variables).forEach(([key, value]) => {
    // Map field names to database schema
    switch (key) {
      case 'name_en':
        formatted.name_en = value;
        break;
      case 'name_ar':
        formatted.name_ar = value;
        break;
      case 'description':
        formatted.description_en = value;
        break;
      case 'students_count':
      case 'studentsCount':
        formatted.student_count = value;
        break;
      case 'organization_id':
      case 'organizationId':
        formatted.organization_id = value;
        break;
      case 'logo':
        formatted.logo = value;
        break;
      case 'status':
        formatted.status = value;
        break;
      case 'price':
        formatted.price = value;
        break;
      case 'currency':
        formatted.currency = value;
        break;
      case 'start_date':
      case 'startDate':
        formatted.start_date = value;
        break;
      case 'end_date':
      case 'endDate':
        formatted.end_date = value;
        break;
      case 'created_at':
        formatted.created_at = value;
        break;
      case 'updated_at':
        formatted.updated_at = value;
        break;
      default:
        formatted[key] = value;
    }
  });
  
  return formatted;
}
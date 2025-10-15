import { createClient, everything } from "../generated/genql";

// Custom fetch to disable cache (for Next.js or similar frameworks)
const customFetch = (
  input: RequestInfo,
  init?: RequestInit & { next?: { revalidate?: number } }
) => {
  // Always set next: { revalidate: 0 } to disable cache
  const nextOptions = { ...init, next: { revalidate: 0 } };
  return fetch(input, nextOptions);
};

const client = createClient({
  url: "https://hdtcadmin.theportal.help/graphql",
  headers: {
    Authorization: "Bearer hdMqiUcBEYODhwZOOs0mlYWjLAzZTfbG ",
    "Content-Type": "application/json",
  },
  fetch: customFetch,
});

export { client, everything };

// Export types from genql for use in your components
export type {
  Query,
  Mutation,
  Subscription,
  categories,
  home_page,
  home_page_categories,
  metrics,
  organizations,
  create_categories_input,
  update_categories_input,
  create_home_page_categories_input,
  update_home_page_categories_input,
  update_metrics_input,
} from "../generated/genql/schema";

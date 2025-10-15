import {
  createDirectus,
  rest,
  authentication,
  staticToken,
} from "@directus/sdk";

// Define the Directus schema types
interface DirectusRole {
  id: string;
  name: string;
}

interface DirectusUser {
  id: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  password?: string;
  status?: string;
  provider?: string;
  last_access?: string;
  role?: DirectusRole | string | null;
}

interface DirectusSchema {
  directus_users: DirectusUser;
  directus_roles: DirectusRole;
}

// Create Directus client
const directus = createDirectus<DirectusSchema>(
  process.env.DIRECTUS_URL || "https://hdtcadmin.theportal.help"
)
  .with(rest())
  .with(authentication());

// Create admin client for user creation (requires admin token)
const adminDirectus = createDirectus<DirectusSchema>(
  process.env.DIRECTUS_URL || "https://hdtcadmin.theportal.help"
)
  .with(rest())
  .with(staticToken(process.env.DIRECTUS_ADMIN_TOKEN || ""));

export { directus, adminDirectus };
export type { DirectusUser, DirectusSchema };

# Creating a Database Table with Image Fields

Use this guide to create new tables in HDTCon2 with Drizzle ORM, focusing on image fields in Directus.

## Schema Definition

1. **Setup**: Edit `src/lib/db/schema.ts`.
2. **Import**:
   ```typescript
   import { pgTable, serial, varchar, text, uuid, foreignKey } from "drizzle-orm/pg-core";
   import { sql } from "drizzle-orm";
   import { directusFiles, directusUsers } from "./schema";
   ```
3. **Table Example**:
   ```typescript
   export const courses = pgTable("courses", {
     id: serial().primaryKey().notNull(),
     titleAr: varchar("title_ar", { length: 255 }).notNull(),
     thumbnailImage: uuid("thumbnail_image"),
     userCreated: uuid("user_created"),
     dateCreated: timestamp("date_created", { mode: 'string' }).defaultNow(),
   }, (table) => [
     foreignKey({ columns: [table.thumbnailImage], foreignColumns: [directusFiles.id], name: "courses_thumbnail_image_fkey" }).onDelete("set null"),
     foreignKey({ columns: [table.userCreated], foreignColumns: [directusUsers.id], name: "courses_user_created_fkey" }),
   ]);
   ```

## Define Table Relations

1. **Edit**: `src/lib/db/relations.ts`.
2. **Relations Example**:
   ```typescript
   import { courses } from "./schema";
   export const coursesRelations = relations(courses, ({one}) => ({
     thumbnailImage: one(directusFiles, { fields: [courses.thumbnailImage], references: [directusFiles.id] }),
     userCreated: one(directusUsers, { fields: [courses.userCreated], references: [directusUsers.id] }),
   }));
   ```

## Common Patterns

- **Image Reference**: Use `uuid` for image fields.
- **Audit Fields**: Include `userCreated`, `dateCreated` for history tracking.

## Migration

1. **Generate**: `npm run db:generate`
2. **Apply**: `npm run db:migrate`
3. **Development**: `npm run db:push`

## Best Practices

- **Naming**: Use `snake_case` for tables and columns.
- **Foreign Keys**: Ensure correct links, use `onDelete("set null")` for optional relations.
- **Indexes**: Add as needed for performance.

## Useful Commands

- **Migration**: `npm run db:generate`, `npm run db:migrate`
- **Studio**: `npm run db:studio`
- **Seeding**: `npm run seed:NAME`

Now you're ready to implement tables with image support in Directus!

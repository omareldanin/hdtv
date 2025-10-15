# Bundle Schema Comparison: Mock Data vs Database Schema

## Overview
This document compares the mock data structure used in the `/my-bundles` page with the actual database schema for `courses_bundles` and related tables.

## Mock Data Structure (MyBundlesContent.tsx)

### Bundle Interface
```typescript
interface Bundle {
  id: string;
  title: string;
  description: string;
  instructor: string;
  category: string;
  courseCount: number;
  totalHours: number;
  purchaseDate: string;
  progress: number;
  thumbnail: string;
  originalPrice: number;
  discountedPrice: number;
  isActive?: boolean;
  deadline: string;
  courses: BundleCourse[];
}
```

### BundleCourse Interface
```typescript
interface BundleCourse {
  id: number;
  titleAr: string;
  titleEn: string;
  duration: string;
  progress: number;
  completed: boolean;
  thumbnail: string;
}
```

### Mock Data Example
```typescript
{
  id: "1",
  title: "Complete Leadership Bundle",
  description: "Comprehensive collection of leadership...",
  instructor: "Abdul Hamid Al-Ramhi",
  category: "Leadership & Management",
  courseCount: 5,
  totalHours: 20,
  purchaseDate: "August 1, 2025",
  progress: 85,
  thumbnail: "/images/course-placeholder.jpg",
  originalPrice: 299,
  discountedPrice: 199,
  isActive: true,
  deadline: "2025-12-31T23:59:59",
  courses: [...]
}
```

## Database Schema (drizzle/schema.ts)

### courses_bundles Table (Lines 949-977)
```sql
export const coursesBundles = pgTable("courses_bundles", {
  id: serial().primaryKey().notNull(),
  status: varchar({ length: 255 }).default('draft').notNull(),
  sort: integer(),
  userCreated: uuid("user_created"),
  dateCreated: timestamp("date_created", { withTimezone: true, mode: 'string' }),
  userUpdated: uuid("user_updated"),
  dateUpdated: timestamp("date_updated", { withTimezone: true, mode: 'string' }),
  organizationId: integer("organization_id"),
  startDate: timestamp("start_date", { mode: 'string' }),
  endDate: timestamp("end_date", { mode: 'string' }),
  bundleName: varchar("bundle_name", { length: 255 }),
});
```

### courses_bundles_courses Junction Table (Lines 932-947)
```sql
export const coursesBundlesCourses = pgTable("courses_bundles_courses", {
  id: serial().primaryKey().notNull(),
  coursesBundlesId: integer("courses_bundles_id"),
  coursesId: integer("courses_id"),
});
```

### courses_bundles_directus_users Junction Table (Lines 979-994)
```sql
export const coursesBundlesDirectusUsers = pgTable("courses_bundles_directus_users", {
  id: serial().primaryKey().notNull(),
  coursesBundlesId: integer("courses_bundles_id"),
  directusUsersId: uuid("directus_users_id"),
});
```

### Related Tables

#### courses Table (Lines 798-845)
- Contains course details like `titleAr`, `titleEn`, `descriptionAr`, `descriptionEn`
- Has `duration`, `level`, `price`, `rating`, `thumbnailImage`
- Links to `categoryId` and `instructorId`

#### instructors Table (Lines 772-796)
- Contains `nameAr`, `nameEn`, `titleAr`, `titleEn`
- Has `bioAr`, `bioEn`, `email`, `rating`, `profileImg`

#### categories Table (Lines 630-658)
- Contains `nameAr`, `nameEn`, `icon`

## Data Mapping Analysis

### ✅ Fields Available in Database Schema
| Mock Field | Database Equivalent | Table | Notes |
|------------|-------------------|-------|-------|
| `id` | `id` | courses_bundles | ✅ Available |
| `courses` | Junction table | courses_bundles_courses | ✅ Available via JOIN |
| `startDate` | `startDate` | courses_bundles | ✅ Available |
| `endDate` | `endDate` | courses_bundles | ✅ Available |
| `bundleName` | `bundleName` | courses_bundles | ✅ Available |
| `instructor` | `nameAr`/`nameEn` | instructors | ✅ Available via JOIN |
| `category` | `nameAr`/`nameEn` | categories | ✅ Available via JOIN |

### ❌ Missing Fields in Database Schema
| Mock Field | Status | Recommendation |
|------------|--------|----------------|
| `title` | ❌ Missing | Add `titleAr` and `titleEn` to courses_bundles |
| `description` | ❌ Missing | Add `descriptionAr` and `descriptionEn` to courses_bundles |
| `originalPrice` | ❌ Missing | Add `originalPrice` to courses_bundles |
| `discountedPrice` | ❌ Missing | Add `discountedPrice` to courses_bundles |
| `thumbnail` | ❌ Missing | Add `thumbnailImage` (uuid) to courses_bundles |
| `isActive` | Partially available | Use `status` field or add dedicated `isActive` boolean |
| `progress` | ❌ Missing | Requires user progress tracking table |
| `purchaseDate` | ❌ Missing | Requires user purchases/enrollments table |
| `courseCount` | ❌ Missing | Can be calculated via COUNT query |
| `totalHours` | ❌ Missing | Can be calculated by SUM of course durations |

### Course Progress Tracking
The mock data includes individual course progress and completion status, which requires additional tables:
- **User course progress table** to track progress per user per course
- **User bundle enrollments table** to track purchase date and bundle access

## Recommendations for Database Schema Updates

### 1. Enhance courses_bundles Table
```sql
ALTER TABLE courses_bundles ADD COLUMN title_ar VARCHAR(255);
ALTER TABLE courses_bundles ADD COLUMN title_en VARCHAR(255);
ALTER TABLE courses_bundles ADD COLUMN description_ar TEXT;
ALTER TABLE courses_bundles ADD COLUMN description_en TEXT;
ALTER TABLE courses_bundles ADD COLUMN original_price NUMERIC(10,2);
ALTER TABLE courses_bundles ADD COLUMN discounted_price NUMERIC(10,2);
ALTER TABLE courses_bundles ADD COLUMN thumbnail_image UUID REFERENCES directus_files(id);
ALTER TABLE courses_bundles ADD COLUMN is_active BOOLEAN DEFAULT true;
```

### 2. Create User Bundle Enrollments Table
```sql
CREATE TABLE user_bundle_enrollments (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES directus_users(id),
  bundle_id INTEGER REFERENCES courses_bundles(id),
  purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Create User Course Progress Table
```sql
CREATE TABLE user_course_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES directus_users(id),
  course_id INTEGER REFERENCES courses(id),
  bundle_id INTEGER REFERENCES courses_bundles(id),
  progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
  completed BOOLEAN DEFAULT false,
  last_accessed TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Query Examples

### Get User Bundles with Progress
```sql
SELECT 
  cb.id,
  cb.bundle_name,
  cb.title_ar,
  cb.title_en,
  cb.description_ar,
  cb.description_en,
  cb.original_price,
  cb.discounted_price,
  cb.start_date,
  cb.end_date,
  ube.purchase_date,
  ube.expires_at as deadline,
  COUNT(cbc.courses_id) as course_count,
  AVG(ucp.progress_percentage) as overall_progress
FROM courses_bundles cb
JOIN user_bundle_enrollments ube ON cb.id = ube.bundle_id
JOIN courses_bundles_courses cbc ON cb.id = cbc.courses_bundles_id
LEFT JOIN user_course_progress ucp ON cbc.courses_id = ucp.course_id 
  AND ucp.user_id = ube.user_id
WHERE ube.user_id = $1
GROUP BY cb.id, ube.purchase_date, ube.expires_at;
```

### Get Bundle Courses with Progress
```sql
SELECT 
  c.id,
  c.title_ar,
  c.title_en,
  c.duration,
  c.thumbnail_image,
  COALESCE(ucp.progress_percentage, 0) as progress,
  COALESCE(ucp.completed, false) as completed
FROM courses_bundles_courses cbc
JOIN courses c ON cbc.courses_id = c.id
LEFT JOIN user_course_progress ucp ON c.id = ucp.course_id 
  AND ucp.user_id = $1
WHERE cbc.courses_bundles_id = $2
ORDER BY cbc.id;
```

## Implementation Priority

1. **High Priority**: Add missing bundle metadata fields (title, description, prices, thumbnail)
2. **High Priority**: Create user bundle enrollments table for purchase tracking
3. **Medium Priority**: Create user course progress table for detailed progress tracking
4. **Low Priority**: Add calculated fields or views for course count and total hours

## Notes

- The current database schema is minimal and missing key fields needed for the UI
- User progress tracking is completely missing and needs to be implemented
- Bundle metadata (titles, descriptions, pricing) should be stored in the database
- Consider adding multilingual support (Arabic/English) for all text fields
- The relationship between users and bundles needs to be properly established through enrollments
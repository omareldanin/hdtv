CREATE TABLE "courses" (
	"id" serial PRIMARY KEY NOT NULL,
	"status" varchar(255) DEFAULT 'draft' NOT NULL,
	"sort" integer,
	"user_created" uuid,
	"date_created" timestamp DEFAULT CURRENT_TIMESTAMP,
	"user_updated" uuid,
	"date_updated" timestamp DEFAULT CURRENT_TIMESTAMP,
	"title_ar" varchar(255) NOT NULL,
	"title_en" varchar(255) NOT NULL,
	"description_ar" text,
	"description_en" text,
	"duration" varchar(50),
	"level" varchar(50) DEFAULT 'beginner',
	"price" numeric(10, 2) DEFAULT '0.00',
	"is_free" boolean DEFAULT false,
	"rating" numeric(3, 2) DEFAULT '0.00',
	"total_students" integer DEFAULT 0,
	"category_id" integer,
	"instructor_id" integer,
	"thumbnail_image" uuid
);
--> statement-breakpoint
CREATE TABLE "instructors" (
	"id" serial PRIMARY KEY NOT NULL,
	"name_ar" varchar(255) NOT NULL,
	"name_en" varchar(255) NOT NULL,
	"title_ar" varchar(255),
	"title_en" varchar(255),
	"bio_ar" text,
	"bio_en" text,
	"email" varchar(255) NOT NULL,
	"phone" varchar(20),
	"is_active" boolean DEFAULT true,
	"rating" numeric(3, 2) DEFAULT '0.00',
	"total_students" integer DEFAULT 0,
	"total_courses" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"profile_img" uuid,
	CONSTRAINT "instructors_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "courses" ADD CONSTRAINT "courses_user_created_fkey" FOREIGN KEY ("user_created") REFERENCES "public"."directus_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "courses" ADD CONSTRAINT "courses_user_updated_fkey" FOREIGN KEY ("user_updated") REFERENCES "public"."directus_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "courses" ADD CONSTRAINT "courses_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "courses" ADD CONSTRAINT "courses_instructor_id_fkey" FOREIGN KEY ("instructor_id") REFERENCES "public"."instructors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "courses" ADD CONSTRAINT "courses_thumbnail_image_fkey" FOREIGN KEY ("thumbnail_image") REFERENCES "public"."directus_files"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "instructors" ADD CONSTRAINT "instructors_profile_img_foreign" FOREIGN KEY ("profile_img") REFERENCES "public"."directus_files"("id") ON DELETE set null ON UPDATE no action;
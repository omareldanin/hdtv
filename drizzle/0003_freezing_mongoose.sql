CREATE TABLE "banners" (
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
	"banner_image" uuid,
	"is_active" boolean DEFAULT true NOT NULL,
	"display_order" integer DEFAULT 0,
	"link_url" varchar(500),
	"target_blank" boolean DEFAULT false NOT NULL,
	"start_date" timestamp,
	"end_date" timestamp,
	"position" varchar(50) DEFAULT 'home' NOT NULL,
	"size" varchar(50) DEFAULT 'full' NOT NULL
);
--> statement-breakpoint
ALTER TABLE "banners" ADD CONSTRAINT "banners_user_created_fkey" FOREIGN KEY ("user_created") REFERENCES "public"."directus_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "banners" ADD CONSTRAINT "banners_user_updated_fkey" FOREIGN KEY ("user_updated") REFERENCES "public"."directus_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "banners" ADD CONSTRAINT "banners_banner_image_fkey" FOREIGN KEY ("banner_image") REFERENCES "public"."directus_files"("id") ON DELETE set null ON UPDATE no action;
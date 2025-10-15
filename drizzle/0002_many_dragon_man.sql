CREATE TABLE "organizations" (
	"id" serial PRIMARY KEY NOT NULL,
	"status" varchar(255) DEFAULT 'draft' NOT NULL,
	"sort" integer,
	"user_created" uuid,
	"date_created" timestamp DEFAULT CURRENT_TIMESTAMP,
	"user_updated" uuid,
	"date_updated" timestamp DEFAULT CURRENT_TIMESTAMP,
	"name_ar" varchar(255) NOT NULL,
	"name_en" varchar(255) NOT NULL,
	"subscription_type" varchar(100) DEFAULT 'مؤسسة',
	"title_ar" varchar(255),
	"title_en" varchar(255),
	"description_ar" text,
	"description_en" text,
	"arabic_days_count" integer DEFAULT 0,
	"currency" varchar(10) DEFAULT 'USD' NOT NULL,
	"price" numeric(10, 2) DEFAULT '0.00',
	"start_date" timestamp,
	"end_date" timestamp,
	"supported_countries" json,
	"virtual_subscription" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"student_count" integer DEFAULT 0,
	"verified_status" varchar(50) DEFAULT 'pending',
	"contact_email" varchar(255),
	"contact_phone" varchar(50),
	"logo" uuid
);
--> statement-breakpoint
ALTER TABLE "organizations" ADD CONSTRAINT "organizations_user_created_fkey" FOREIGN KEY ("user_created") REFERENCES "public"."directus_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organizations" ADD CONSTRAINT "organizations_user_updated_fkey" FOREIGN KEY ("user_updated") REFERENCES "public"."directus_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organizations" ADD CONSTRAINT "organizations_logo_fkey" FOREIGN KEY ("logo") REFERENCES "public"."directus_files"("id") ON DELETE set null ON UPDATE no action;
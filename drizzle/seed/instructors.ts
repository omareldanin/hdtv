import { config } from 'dotenv';
import { db } from "@/lib/db";
import { instructors } from "@/lib/db/schema";

// Load environment variables
config();

const instructorsSeedData = [
  {
    nameAr: 'طارق البيطار',
    nameEn: 'Tarek Al-Bitar',
    titleAr: 'مدرس برمجة',
    titleEn: 'Programming Instructor',
    bioAr: 'مدرس خبير في البرمجة وتطوير البرمجيات',
    bioEn: 'Expert instructor in programming and software development',
    email: 'tarek.albitar@example.com',
    phone: '+1234567890',
    isActive: true,
    rating: '4.75',
    totalStudents: 150,
    totalCourses: 8,
    profileImg: null
  },
  {
    nameAr: 'محمد السيريني',
    nameEn: 'Mohannad Al-Sireini',
    titleAr: 'مدرس تطوير الويب',
    titleEn: 'Web Development Instructor',
    bioAr: 'متخصص في تطوير المواقع الإلكترونية والتطبيقات الحديثة',
    bioEn: 'Specialist in web development and modern applications',
    email: 'mohannad.alsireini@example.com',
    phone: '+1234567891',
    isActive: true,
    rating: '4.50',
    totalStudents: 120,
    totalCourses: 6,
    profileImg: null
  },
  {
    nameAr: 'عامر عاشور',
    nameEn: 'Amer Ashour',
    titleAr: 'مدرس إدارة الأعمال',
    titleEn: 'Business Management Instructor',
    bioAr: 'خبير في إدارة الأعمال والتسويق الرقمي',
    bioEn: 'Expert in business management and digital marketing',
    email: 'amer.ashour@example.com',
    phone: '+1234567892',
    isActive: true,
    rating: '4.50',
    totalStudents: 200,
    totalCourses: 10,
    profileImg: null
  },
  {
    nameAr: 'أحمد محمد',
    nameEn: 'Ahmed Mohamed',
    titleAr: 'مدرس تحليل البيانات',
    titleEn: 'Data Analysis Instructor',
    bioAr: 'متخصص في تحليل البيانات والذكاء الاصطناعي',
    bioEn: 'Specialist in data analysis and artificial intelligence',
    email: 'ahmed.mohamed@example.com',
    phone: '+1234567893',
    isActive: true,
    rating: '4.25',
    totalStudents: 95,
    totalCourses: 5,
    profileImg: null
  },
  {
    nameAr: 'رفيدة الحباش',
    nameEn: 'Rufaidah Al-Habash',
    titleAr: 'مدرسة التصميم الجرافيكي',
    titleEn: 'Graphic Design Instructor',
    bioAr: 'مصممة جرافيك محترفة ومدربة في التصميم الرقمي',
    bioEn: 'Professional graphic designer and digital design trainer',
    email: 'rufaidah.alhabash@example.com',
    phone: '+1234567894',
    isActive: true,
    rating: '4.63',
    totalStudents: 180,
    totalCourses: 12,
    profileImg: null
  },
  {
    nameAr: 'داني شخطورة',
    nameEn: 'Dani Shakhtoura',
    titleAr: 'مدرس التمويل والاستثمار',
    titleEn: 'Finance and Investment Instructor',
    bioAr: 'خبير في التمويل والاستثمار والأسواق المالية',
    bioEn: 'Expert in finance, investment, and financial markets',
    email: 'dani.shakhtoura@example.com',
    phone: '+1234567895',
    isActive: true,
    rating: '4.40',
    totalStudents: 85,
    totalCourses: 4,
    profileImg: null
  }
];

// Seed function
export async function seedInstructors() {
  try {
    console.log('Seeding instructors...');
    
    // Insert instructors
    await db.insert(instructors).values(instructorsSeedData);
    
    console.log('Instructors seeded successfully!');
  } catch (error) {
    console.error('Error seeding instructors:', error);
    throw error;
  }
}

// Run the seed if this file is executed directly
if (require.main === module) {
  seedInstructors()
    .then(() => {
      console.log('Seed completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seed failed:', error);
      process.exit(1);
    });
}
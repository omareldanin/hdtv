import { config } from 'dotenv';
import { db } from "@/lib/db";
import { courses, categories, instructors } from "@/lib/db/schema";

// Load environment variables
config();

const coursesSeedData = [
  {
    status: 'published',
    titleAr: 'تحليل البيانات المتقدم',
    titleEn: 'Advanced Data Analysis',
    descriptionAr: 'دورة شاملة في تحليل البيانات باستخدام Python وأدوات التحليل الحديثة',
    descriptionEn: 'Comprehensive course in data analysis using Python and modern analysis tools',
    duration: '12 ساعة',
    level: 'intermediate',
    price: '299.00',
    isFree: false,
    rating: '4.8',
    totalStudents: 245,
    categoryId: 6, // Information Technology
    instructorId: 11, // Data Analysis Instructor
    thumbnailImage: null
  },
  {
    status: 'published',
    titleAr: 'جودة الحياة بالعربي',
    titleEn: 'Quality of Life in Arabic',
    descriptionAr: 'دورة تركز على تحسين جودة الحياة والتوازن بين العمل والحياة الشخصية',
    descriptionEn: 'Course focusing on improving quality of life and work-life balance',
    duration: '8 ساعات',
    level: 'beginner',
    price: '0.00',
    isFree: true,
    rating: '4.5',
    totalStudents: 156,
    categoryId: 4, // Leadership & Management
    instructorId: 10, // Business Management Instructor
    thumbnailImage: null
  },
  {
    status: 'published',
    titleAr: 'الإعلام المعاصر',
    titleEn: 'Contemporary Media',
    descriptionAr: 'استكشاف وسائل الإعلام الحديثة وتأثيرها على المجتمع والثقافة',
    descriptionEn: 'Exploring modern media and its impact on society and culture',
    duration: '15 ساعة',
    level: 'intermediate',
    price: '199.00',
    isFree: false,
    rating: '4.3',
    totalStudents: 89,
    categoryId: 3, // Media
    instructorId: 10, // Business Management Instructor
    thumbnailImage: null
  },
  {
    status: 'published',
    titleAr: 'إدارة الأبحاث والتطوير',
    titleEn: 'Research and Development Management',
    descriptionAr: 'دورة متخصصة في إدارة مشاريع البحث والتطوير في الشركات',
    descriptionEn: 'Specialized course in managing research and development projects in companies',
    duration: '20 ساعة',
    level: 'advanced',
    price: '399.00',
    isFree: false,
    rating: '4.7',
    totalStudents: 67,
    categoryId: 4, // Leadership & Management
    instructorId: 10, // Business Management Instructor
    thumbnailImage: null
  },
  {
    status: 'published',
    titleAr: 'الإبداع والابتكار في العمل الاتصالي',
    titleEn: 'Creativity and Innovation in Communication Work',
    descriptionAr: 'تطوير المهارات الإبداعية في مجال الاتصالات والتسويق الرقمي',
    descriptionEn: 'Developing creative skills in communications and digital marketing',
    duration: '10 ساعات',
    level: 'intermediate',
    price: '149.00',
    isFree: false,
    rating: '4.6',
    totalStudents: 123,
    categoryId: 3, // Media
    instructorId: 12, // Graphic Design Instructor
    thumbnailImage: null
  },
  {
    status: 'published',
    titleAr: 'إدارة المشاريع الاحترافية',
    titleEn: 'Professional Project Management',
    descriptionAr: 'تعلم أساسيات وتقنيات إدارة المشاريع باستخدام أحدث المنهجيات',
    descriptionEn: 'Learn project management fundamentals and techniques using latest methodologies',
    duration: '18 ساعة',
    level: 'intermediate',
    price: '249.00',
    isFree: false,
    rating: '4.9',
    totalStudents: 189,
    categoryId: 4, // Leadership & Management
    instructorId: 10, // Business Management Instructor
    thumbnailImage: null
  },
  {
    status: 'published',
    titleAr: 'تطوير الويب الحديث',
    titleEn: 'Modern Web Development',
    descriptionAr: 'دورة شاملة في تطوير المواقع الإلكترونية باستخدام التقنيات الحديثة',
    descriptionEn: 'Comprehensive course in web development using modern technologies',
    duration: '25 ساعة',
    level: 'intermediate',
    price: '349.00',
    isFree: false,
    rating: '4.8',
    totalStudents: 312,
    categoryId: 6, // Information Technology
    instructorId: 9, // Web Development Instructor
    thumbnailImage: null
  },
  {
    status: 'published',
    titleAr: 'أساسيات البرمجة',
    titleEn: 'Programming Fundamentals',
    descriptionAr: 'تعلم أساسيات البرمجة من الصفر باستخدام لغات برمجة متعددة',
    descriptionEn: 'Learn programming fundamentals from scratch using multiple programming languages',
    duration: '16 ساعة',
    level: 'beginner',
    price: '0.00',
    isFree: true,
    rating: '4.4',
    totalStudents: 425,
    categoryId: 6, // Information Technology
    instructorId: 8, // Programming Instructor
    thumbnailImage: null
  },
  {
    status: 'published',
    titleAr: 'التصميم الجرافيكي المتقدم',
    titleEn: 'Advanced Graphic Design',
    descriptionAr: 'تطوير مهارات التصميم الجرافيكي المتقدمة واستخدام الأدوات المهنية',
    descriptionEn: 'Develop advanced graphic design skills and use professional tools',
    duration: '22 ساعة',
    level: 'advanced',
    price: '279.00',
    isFree: false,
    rating: '4.7',
    totalStudents: 156,
    categoryId: 7, // Design & Arts
    instructorId: 12, // Graphic Design Instructor
    thumbnailImage: null
  },
  {
    status: 'published',
    titleAr: 'التمويل والاستثمار الذكي',
    titleEn: 'Smart Finance and Investment',
    descriptionAr: 'استراتيجيات التمويل والاستثمار في الأسواق المالية الحديثة',
    descriptionEn: 'Finance and investment strategies in modern financial markets',
    duration: '14 ساعة',
    level: 'intermediate',
    price: '199.00',
    isFree: false,
    rating: '4.5',
    totalStudents: 98,
    categoryId: 2, // Finance & Markets
    instructorId: 13, // Finance & Investment Instructor
    thumbnailImage: null
  },
  {
    status: 'published',
    titleAr: 'ريادة الأعمال الرقمية',
    titleEn: 'Digital Entrepreneurship',
    descriptionAr: 'دليل شامل لبناء وإدارة الأعمال الرقمية في العصر الحديث',
    descriptionEn: 'Comprehensive guide to building and managing digital businesses in the modern era',
    duration: '19 ساعة',
    level: 'intermediate',
    price: '0.00',
    isFree: true,
    rating: '4.6',
    totalStudents: 234,
    categoryId: 1, // Entrepreneurship
    instructorId: 10, // Business Management Instructor
    thumbnailImage: null
  },
  {
    status: 'published',
    titleAr: 'الذكاء الاصطناعي للمبتدئين',
    titleEn: 'AI for Beginners',
    descriptionAr: 'مقدمة شاملة في مجال الذكاء الاصطناعي وتطبيقاته العملية',
    descriptionEn: 'Comprehensive introduction to artificial intelligence and its practical applications',
    duration: '13 ساعة',
    level: 'beginner',
    price: '179.00',
    isFree: false,
    rating: '4.3',
    totalStudents: 167,
    categoryId: 6, // Information Technology
    instructorId: 11, // Data Analysis Instructor
    thumbnailImage: null
  }
];

// Seed function
export async function seedCourses() {
  try {
    console.log('Seeding courses...');
    
    // Insert courses
    await db.insert(courses).values(coursesSeedData);
    
    console.log('Courses seeded successfully!');
  } catch (error) {
    console.error('Error seeding courses:', error);
    throw error;
  }
}

// Run the seed if this file is executed directly
if (require.main === module) {
  seedCourses()
    .then(() => {
      console.log('Seed completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seed failed:', error);
      process.exit(1);
    });
}
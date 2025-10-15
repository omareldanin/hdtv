import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { courses } from '@/lib/db/schema';
import { ilike, or, and, eq } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const locale = searchParams.get('locale') || 'ar';
    
    if (!query || query.length < 2) {
      return NextResponse.json([]);
    }

    const searchConditions = locale === 'ar' 
      ? [
          ilike(courses.titleAr, `%${query}%`),
          ilike(courses.descriptionAr, `%${query}%`)
        ]
      : [
          ilike(courses.titleEn, `%${query}%`),
          ilike(courses.descriptionEn, `%${query}%`)
        ];

    const results = await db
      .select({
        id: courses.id,
        titleAr: courses.titleAr,
        titleEn: courses.titleEn,
        descriptionAr: courses.descriptionAr,
        descriptionEn: courses.descriptionEn,
        duration: courses.duration,
        level: courses.level,
        price: courses.price,
        isFree: courses.isFree,
        rating: courses.rating,
        thumbnailImage: courses.thumbnailImage,
      })
      .from(courses)
      .where(
        and(
          eq(courses.status, 'published'),
          or(...searchConditions)
        )
      )
      .limit(10);

    return NextResponse.json(results);
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    );
  }
}
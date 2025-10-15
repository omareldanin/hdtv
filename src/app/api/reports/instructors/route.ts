import { NextRequest, NextResponse } from 'next/server';
import { XLSXReportGenerator } from '@/lib/reports/xlsx-generator';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const locale = (searchParams.get('locale') as 'ar' | 'en') || 'ar';
    
    const generator = new XLSXReportGenerator();
    const buffer = await generator.generateOrgEmployeesReport(locale);
    
    const filename = locale === 'ar' 
      ? `org_employees_report_ar_${new Date().toISOString().split('T')[0]}.xlsx`
      : `org_employees_report_${new Date().toISOString().split('T')[0]}.xlsx`;

    const encodedFilename = locale === 'ar' 
      ? `تقرير_موظفين_الجهة_${new Date().toISOString().split('T')[0]}.xlsx`
      : filename;

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(encodedFilename)}`,
        'Content-Length': buffer.length.toString(),
      },
    });
  } catch (error) {
    console.error('Error generating employees report:', error);
    return NextResponse.json(
      { error: 'Failed to generate report' },
      { status: 500 }
    );
  }
}
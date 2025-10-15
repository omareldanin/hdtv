import ExcelJS from 'exceljs';
import { db } from '../db';
import { instructors, courses } from '../db/schema';
import { eq } from 'drizzle-orm';

export class XLSXReportGenerator {
  constructor() {}

  // 1. General Report (التقرير الشامل)
  async generateGeneralReport(locale: 'ar' | 'en' = 'ar'): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(locale === 'ar' ? 'التقرير الشامل' : 'General Report');
    
    if (locale === 'ar') {
      worksheet.views = [{ rightToLeft: true }];
    }

    // Add title with date range
    worksheet.mergeCells('A1:G1');
    const titleCell = worksheet.getCell('A1');
    const currentDate = new Date().toISOString().split('T')[0];
    titleCell.value = locale === 'ar' 
      ? `التقرير الشامل من تاريخ: 2021-01-01 حتى تاريخ: ${currentDate}`
      : `General Report from: 2021-01-01 to: ${currentDate}`;
    titleCell.font = { bold: true, size: 14 };
    titleCell.alignment = { horizontal: 'center' };

    // Headers
    const headers = locale === 'ar' 
      ? ['الرقم', 'اسم الجهه', 'عدد الموظفين', 'عدد الموظفين الفعالين', 'عدد الموظفين الغير فعالين', 'عدد الساعات التدريبيه للجهه', 'عدد الشهادات للجهه']
      : ['No.', 'Organization Name', 'Total Employees', 'Active Employees', 'Inactive Employees', 'Training Hours', 'Certificates'];

    const headerRow = worksheet.addRow(headers);
    headerRow.font = { bold: true };
    headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE7E6E6' } };

    // Sample data
    const sampleData = [
      [1, locale === 'ar' ? 'دائرة الموارد البشرية - عجمان' : 'HR Department - Ajman', 26, 25, 1, 150, 20],
      [2, locale === 'ar' ? 'وزارة التعليم' : 'Ministry of Education', 45, 42, 3, 280, 35],
      [3, locale === 'ar' ? 'هيئة الصحة' : 'Health Authority', 32, 30, 2, 200, 25]
    ];

    sampleData.forEach((data, index) => {
      const row = worksheet.addRow(data);
      if (index % 2 === 1) {
        row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF2F2F2' } };
      }
    });

    this.formatWorksheet(worksheet);
    return await workbook.xlsx.writeBuffer() as Buffer;
  }

  // 2. Organization Employees Report (تقرير موظفين الجهة)
  async generateOrgEmployeesReport(locale: 'ar' | 'en' = 'ar'): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(locale === 'ar' ? 'تقرير الموظفين' : 'Employees Report');
    
    if (locale === 'ar') {
      worksheet.views = [{ rightToLeft: true }];
    }

    // Date range header
    worksheet.mergeCells('A1:H1');
    const dateCell = worksheet.getCell('A1');
    const currentDate = new Date().toISOString().split('T')[0];
    dateCell.value = locale === 'ar' 
      ? `من تاريخ: 2021-01-01 حتى تاريخ: ${currentDate}`
      : `From: 2021-01-01 to: ${currentDate}`;
    dateCell.alignment = { horizontal: 'center' };

    // Headers
    const headers = locale === 'ar' 
      ? ['رقم', 'اسم الموظف', 'المسمى الوظيفي', 'حالة الحساب', 'الساعات المعتمدة', 'عدد الدورات', 'عدد الدورات المنجزة', 'عدد الشهادات']
      : ['No.', 'Employee Name', 'Job Title', 'Account Status', 'Approved Hours', 'Total Courses', 'Completed Courses', 'Certificates'];

    const headerRow = worksheet.addRow(headers);
    headerRow.font = { bold: true };
    headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE7E6E6' } };

    // Fetch instructor data as employees
    const instructorData = await this.getInstructorData();
    
    instructorData.forEach((instructor, index) => {
      const row = worksheet.addRow([
        instructor.id,
        locale === 'ar' ? instructor.nameAr : instructor.nameEn,
        locale === 'ar' ? (instructor.titleAr || 'مدرب') : (instructor.titleEn || 'Instructor'),
        (instructor.isActive ?? true) ? (locale === 'ar' ? 'نشط' : 'Active') : (locale === 'ar' ? 'غير نشط' : 'Inactive'),
        Math.floor(Math.random() * 100) + 20, // Sample training hours
        instructor.totalCourses ?? 0,
        Math.floor((instructor.totalCourses ?? 0) * 0.8), // 80% completion rate
        Math.floor((instructor.totalCourses ?? 0) * 0.6) // 60% certification rate
      ]);
      
      if (index % 2 === 1) {
        row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF2F2F2' } };
      }
    });

    this.formatWorksheet(worksheet);
    return await workbook.xlsx.writeBuffer() as Buffer;
  }

  // 3. Organization Programs Report (تقرير برامج الجهة)
  async generateOrgProgramsReport(locale: 'ar' | 'en' = 'ar'): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(locale === 'ar' ? 'تقرير البرامج' : 'Programs Report');
    
    if (locale === 'ar') {
      worksheet.views = [{ rightToLeft: true }];
    }

    // Date range header
    worksheet.mergeCells('A1:F1');
    const dateCell = worksheet.getCell('A1');
    const currentDate = new Date().toISOString().split('T')[0];
    dateCell.value = locale === 'ar' 
      ? `من تاريخ: 2021-01-01 حتى تاريخ: ${currentDate}`
      : `From: 2021-01-01 to: ${currentDate}`;
    dateCell.alignment = { horizontal: 'center' };

    // Headers
    const headers = locale === 'ar' 
      ? ['رقم', 'عنوان البرنامج التدريبي', 'اسم المدرب', 'الساعات المعتمدة', 'عدد المشاركين', 'عدد الشهادات']
      : ['No.', 'Training Program Title', 'Instructor Name', 'Approved Hours', 'Participants', 'Certificates'];

    const headerRow = worksheet.addRow(headers);
    headerRow.font = { bold: true };
    headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE7E6E6' } };

    // Sample training programs
    const programs = [
      {
        id: 1,
        title: locale === 'ar' ? 'فن قوة الشخصية والتأثير في الآخرين' : 'Art of Personality Power and Influence',
        instructor: locale === 'ar' ? 'أحمد محمد علي' : 'Ahmed Mohamed Ali',
        hours: 25,
        participants: 45,
        certificates: 38
      },
      {
        id: 2,
        title: locale === 'ar' ? 'إدارة المشاريع الاحترافية' : 'Professional Project Management',
        instructor: locale === 'ar' ? 'سارة أحمد حسن' : 'Sara Ahmed Hassan',
        hours: 40,
        participants: 32,
        certificates: 28
      },
      {
        id: 3,
        title: locale === 'ar' ? 'التسويق الرقمي المتقدم' : 'Advanced Digital Marketing',
        instructor: locale === 'ar' ? 'محمد عبدالله' : 'Mohamed Abdullah',
        hours: 30,
        participants: 28,
        certificates: 25
      }
    ];

    programs.forEach((program, index) => {
      const row = worksheet.addRow([
        program.id,
        program.title,
        program.instructor,
        program.hours,
        program.participants,
        program.certificates
      ]);
      
      if (index % 2 === 1) {
        row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF2F2F2' } };
      }
    });

    this.formatWorksheet(worksheet);
    return await workbook.xlsx.writeBuffer() as Buffer;
  }

  // 4. Detailed Organization Report (التقرير التفصيلي للجهة)
  async generateDetailedReport(locale: 'ar' | 'en' = 'ar'): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(locale === 'ar' ? 'تقرير تفصيلي' : 'Detailed Report');
    
    if (locale === 'ar') {
      worksheet.views = [{ rightToLeft: true }];
    }

    // Title
    worksheet.mergeCells('A1:J1');
    const titleCell = worksheet.getCell('A1');
    titleCell.value = locale === 'ar' ? 'التقرير التفصيلي للجهة' : 'Detailed Organization Report';
    titleCell.font = { bold: true, size: 16 };
    titleCell.alignment = { horizontal: 'center' };

    // Date range
    worksheet.mergeCells('A2:J2');
    const dateCell = worksheet.getCell('A2');
    const currentDate = new Date().toISOString().split('T')[0];
    dateCell.value = locale === 'ar' 
      ? `من تاريخ: 2021-01-01 حتى تاريخ: ${currentDate}`
      : `From: 2021-01-01 to: ${currentDate}`;
    dateCell.alignment = { horizontal: 'center' };

    // Detailed data structure
    const detailHeaders = locale === 'ar' 
      ? ['الرقم', 'اسم الموظف', 'البرنامج', 'المدرب', 'الساعات', 'تاريخ البداية', 'تاريخ الانتهاء', 'الحالة', 'الدرجة', 'الشهادة']
      : ['No.', 'Employee Name', 'Program', 'Instructor', 'Hours', 'Start Date', 'End Date', 'Status', 'Grade', 'Certificate'];

    const headerRow = worksheet.addRow(detailHeaders);
    headerRow.font = { bold: true };
    headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE7E6E6' } };

    // Sample detailed data
    for (let i = 1; i <= 10; i++) {
      const row = worksheet.addRow([
        i,
        locale === 'ar' ? `موظف ${i}` : `Employee ${i}`,
        locale === 'ar' ? 'برنامج تدريبي' : 'Training Program',
        locale === 'ar' ? 'مدرب محترف' : 'Professional Trainer',
        25,
        '2024-01-15',
        '2024-02-15',
        locale === 'ar' ? 'مكتمل' : 'Completed',
        'A',
        locale === 'ar' ? 'نعم' : 'Yes'
      ]);
      
      if (i % 2 === 0) {
        row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF2F2F2' } };
      }
    }

    this.formatWorksheet(worksheet);
    return await workbook.xlsx.writeBuffer() as Buffer;
  }

  // 5. Employee Report (تقرير الموظف)
  async generateEmployeeReport(locale: 'ar' | 'en' = 'ar'): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(locale === 'ar' ? 'تقرير تفصيلي' : 'Employee Report');
    
    if (locale === 'ar') {
      worksheet.views = [{ rightToLeft: true }];
    }

    // Title
    worksheet.mergeCells('A1:H1');
    const titleCell = worksheet.getCell('A1');
    titleCell.value = locale === 'ar' ? 'التقرير التفصيلي للموظف' : 'Detailed Employee Report';
    titleCell.font = { bold: true, size: 16 };
    titleCell.alignment = { horizontal: 'center' };

    // Date range
    worksheet.mergeCells('A2:H2');
    const dateCell = worksheet.getCell('A2');
    const currentDate = new Date().toISOString().split('T')[0];
    dateCell.value = locale === 'ar' 
      ? `من تاريخ: 2021-01-01 حتى تاريخ: ${currentDate}`
      : `From: 2021-01-01 to: ${currentDate}`;
    dateCell.alignment = { horizontal: 'center' };

    // Employee info section
    const infoHeaders = locale === 'ar' 
      ? ['معلومات الموظف', 'اسم الموظف', 'الرقم الوظيفي', 'المسمى الوظيفي', 'القسم', 'تاريخ التعيين', 'حالة الحساب']
      : ['Employee Info', 'Employee Name', 'Employee ID', 'Job Title', 'Department', 'Hire Date', 'Status'];

    const infoRow = worksheet.addRow(infoHeaders);
    infoRow.font = { bold: true };
    infoRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE7E6E6' } };

    // Sample employee info
    worksheet.addRow([
      '',
      locale === 'ar' ? 'أحمد محمد علي' : 'Ahmed Mohamed Ali',
      '3257',
      locale === 'ar' ? 'مدرب أول' : 'Senior Trainer',
      locale === 'ar' ? 'التدريب والتطوير' : 'Training & Development',
      '2020-01-15',
      locale === 'ar' ? 'نشط' : 'Active'
    ]);

    this.formatWorksheet(worksheet);
    return await workbook.xlsx.writeBuffer() as Buffer;
  }

  // 6. Program Report (تقرير البرنامج)
  async generateProgramReport(locale: 'ar' | 'en' = 'ar'): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(locale === 'ar' ? 'تقرير الموظفين' : 'Program Report');
    
    if (locale === 'ar') {
      worksheet.views = [{ rightToLeft: true }];
    }

    // Title
    worksheet.mergeCells('A1:F1');
    const titleCell = worksheet.getCell('A1');
    titleCell.value = locale === 'ar' ? 'التقرير التفصيلي للبرنامج التدريبي' : 'Detailed Training Program Report';
    titleCell.font = { bold: true, size: 16 };
    titleCell.alignment = { horizontal: 'center' };

    // Date range
    worksheet.mergeCells('A2:F2');
    const dateCell = worksheet.getCell('A2');
    const currentDate = new Date().toISOString().split('T')[0];
    dateCell.value = locale === 'ar' 
      ? `من تاريخ: 2021-01-01 حتى تاريخ: ${currentDate}`
      : `From: 2021-01-01 to: ${currentDate}`;
    dateCell.alignment = { horizontal: 'center' };

    // Program details
    const programHeaders = locale === 'ar' 
      ? ['رقم البرنامج', 'اسم البرنامج', 'المدرب', 'المدة', 'عدد المشاركين', 'معدل النجاح']
      : ['Program No.', 'Program Name', 'Instructor', 'Duration', 'Participants', 'Success Rate'];

    const headerRow = worksheet.addRow(programHeaders);
    headerRow.font = { bold: true };
    headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE7E6E6' } };

    // Sample program data
    const programData = [
      [113, locale === 'ar' ? 'فن قوة الشخصية والتأثير في الآخرين' : 'Art of Personality Power and Influence', locale === 'ar' ? 'د. أحمد محمد' : 'Dr. Ahmed Mohamed', '25 ' + (locale === 'ar' ? 'ساعة' : 'hours'), 45, '85%'],
      [114, locale === 'ar' ? 'إدارة المشاريع الاحترافية' : 'Professional Project Management', locale === 'ar' ? 'م. سارة أحمد' : 'Eng. Sara Ahmed', '40 ' + (locale === 'ar' ? 'ساعة' : 'hours'), 32, '90%']
    ];

    programData.forEach((data, index) => {
      const row = worksheet.addRow(data);
      if (index % 2 === 1) {
        row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF2F2F2' } };
      }
    });

    this.formatWorksheet(worksheet);
    return await workbook.xlsx.writeBuffer() as Buffer;
  }

  // Helper methods
  private async getInstructorData() {
    try {
      const result = await db
        .select({
          id: instructors.id,
          nameAr: instructors.nameAr,
          nameEn: instructors.nameEn,
          titleAr: instructors.titleAr,
          titleEn: instructors.titleEn,
          email: instructors.email,
          phone: instructors.phone,
          isActive: instructors.isActive,
          rating: instructors.rating,
          totalStudents: instructors.totalStudents,
          totalCourses: instructors.totalCourses,
          createdAt: instructors.createdAt,
        })
        .from(instructors);

      return result.map(instructor => ({
        ...instructor,
        isActive: instructor.isActive ?? true,
        totalStudents: instructor.totalStudents ?? 0,
        totalCourses: instructor.totalCourses ?? 0,
        rating: instructor.rating || '0.00',
        createdAt: instructor.createdAt || new Date().toISOString()
      }));
    } catch (error) {
      console.error('Error fetching instructor data:', error);
      return [];
    }
  }

  private formatWorksheet(worksheet: ExcelJS.Worksheet) {
    // Auto-size columns
    worksheet.columns.forEach(column => {
      let maxLength = 0;
      if (column && column.eachCell) {
        column.eachCell({ includeEmpty: true }, (cell) => {
          const columnLength = cell.value ? cell.value.toString().length : 10;
          if (columnLength > maxLength) {
            maxLength = columnLength;
          }
        });
      }
      if (column) {
        column.width = maxLength < 10 ? 10 : Math.min(maxLength, 50);
      }
    });

    // Add borders
    worksheet.eachRow((row, rowNumber) => {
      row.eachCell((cell, colNumber) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' }
        };
      });
    });
  }
}
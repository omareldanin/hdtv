import { EntityConfig, Organization } from '@/types/entities';

export const organizationsConfig: EntityConfig<Organization> = {
  name: 'organizations',
  titles: {
    singular: { ar: 'مؤسسة', en: 'Organization' },
    plural: { ar: 'المؤسسات', en: 'Organizations' }
  },
  formFields: [
    {
      name: 'name_en',
      type: 'text',
      required: true,
      label: { ar: 'الاسم بالإنجليزية', en: 'English Name' },
      placeholder: { ar: 'أدخل الاسم بالإنجليزية', en: 'Enter English name' },
      validation: {
        min: 2,
        max: 100,
        custom: (value: string) => 
          value && /^[a-zA-Z0-9\s\-_.]+$/.test(value) ? true : 'Only English characters, numbers, and basic symbols allowed'
      }
    },
    {
      name: 'name_ar',
      type: 'text',
      required: true,
      label: { ar: 'الاسم بالعربية', en: 'Arabic Name' },
      placeholder: { ar: 'أدخل الاسم بالعربية', en: 'Enter Arabic name' },
      validation: {
        min: 2,
        max: 100,
        custom: (value: string) => 
          value && /^[\u0600-\u06FF0-9\s\-_.]+$/.test(value) ? true : 'Only Arabic characters, numbers, and basic symbols allowed'
      }
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      label: { ar: 'الحالة', en: 'Status' },
      placeholder: { ar: 'اختر الحالة', en: 'Select status' },
      options: [
        { value: 'draft', label: { ar: 'مسودة', en: 'Draft' } },
        { value: 'active', label: { ar: 'نشط', en: 'Active' } },
        { value: 'inactive', label: { ar: 'غير نشط', en: 'Inactive' } },
        { value: 'pending', label: { ar: 'قيد المراجعة', en: 'Pending' } }
      ]
    },
    {
      name: 'logo',
      type: 'url',
      label: { ar: 'رابط الشعار', en: 'Logo URL' },
      placeholder: { ar: 'أدخل رابط الشعار', en: 'Enter logo URL' },
      validation: {
        pattern: /^https?:\/\/.+\.(jpg|jpeg|png|gif|svg|webp)$/i,
        custom: (value: string) => 
          !value || /^https?:\/\/.+\.(jpg|jpeg|png|gif|svg|webp)$/i.test(value) ? true : 'Please enter a valid image URL'
      }
    },
    {
      name: 'description',
      type: 'textarea',
      label: { ar: 'الوصف بالإنجليزية', en: 'English Description' },
      placeholder: { ar: 'أدخل وصف المؤسسة بالإنجليزية (اختياري)', en: 'Enter organization description in English (optional)' },
      validation: { max: 500 }
    },
    {
      name: 'description_ar',
      type: 'textarea',
      label: { ar: 'الوصف بالعربية', en: 'Arabic Description' },
      placeholder: { ar: 'أدخل وصف المؤسسة بالعربية (اختياري)', en: 'Enter organization description in Arabic (optional)' },
      validation: { max: 500 }
    },
    {
      name: 'students_count',
      type: 'number',
      label: { ar: 'عدد الطلاب', en: 'Student Count' },
      placeholder: { ar: 'أدخل عدد الطلاب', en: 'Enter student count' },
      validation: {
        min: 0,
        custom: (value: number) => value >= 0 ? true : 'Student count must be non-negative'
      }
    },
    {
      name: 'currency',
      type: 'text',
      required: true,
      label: { ar: 'العملة', en: 'Currency' },
      placeholder: { ar: 'أدخل العملة', en: 'Enter currency' },
      validation: {
        min: 3,
        max: 3,
        custom: (value: string) => /^[A-Z]{3}$/.test(value) ? true : 'Currency must be 3 uppercase letters'
      }
    },
    {
      name: 'price',
      type: 'number',
      label: { ar: 'السعر', en: 'Price' },
      placeholder: { ar: 'أدخل السعر', en: 'Enter price' },
      validation: {
        min: 0,
        custom: (value: number) => value >= 0 ? true : 'Price must be non-negative'
      }
    },
    {
      name: 'contact_email',
      type: 'email',
      label: { ar: 'البريد الإلكتروني', en: 'Contact Email' },
      placeholder: { ar: 'أدخل البريد الإلكتروني', en: 'Enter contact email' },
      validation: {
        custom: (value: string) => 
          !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? true : 'Please enter a valid email address'
      }
    },
    {
      name: 'contact_phone',
      type: 'text',
      label: { ar: 'رقم الهاتف', en: 'Contact Phone' },
      placeholder: { ar: 'أدخل رقم الهاتف', en: 'Enter contact phone' },
      validation: {
        custom: (value: string) => 
          !value || /^[\+]?[\d\s\-()]+$/.test(value) ? true : 'Please enter a valid phone number'
      }
    }
  ],
  tableColumns: [
    {
      key: 'name_en',
      title: { ar: 'الاسم بالإنجليزية', en: 'English Name' },
      sortable: true,
      width: '200px'
    },
    {
      key: 'name_ar',
      title: { ar: 'الاسم بالعربية', en: 'Arabic Name' },
      sortable: true,
      width: '200px'
    },
    {
      key: 'status',
      title: { ar: 'الحالة', en: 'Status' },
      sortable: true,
      filterable: true,
      width: '120px',
      render: (status: string) => status
    },
    {
      key: 'students_count',
      title: { ar: 'عدد الطلاب', en: 'Students Count' },
      sortable: true,
      width: '120px',
      render: (count: number) => count ? count.toLocaleString() : '0'
    },
    {
      key: 'currency',
      title: { ar: 'العملة', en: 'Currency' },
      sortable: true,
      width: '80px'
    },
    {
      key: 'price',
      title: { ar: 'السعر', en: 'Price' },
      sortable: true,
      width: '100px',
      render: (price: number) => {
        if (!price) return '-';
        return price.toFixed(2);
      }
    },
    {
      key: 'date_created',
      title: { ar: 'تاريخ الإنشاء', en: 'Created Date' },
      sortable: true,
      width: '150px',
      render: (date: string) => new Date(date).toLocaleDateString()
    }
  ],
  searchableFields: ['name_en', 'name_ar', 'description_en', 'description_ar'],
  defaultSort: { field: 'date_created', direction: 'desc' },
  actions: {
    create: true,
    read: true,
    update: true,
    delete: true,
    bulkDelete: true,
    export: true
  }
};
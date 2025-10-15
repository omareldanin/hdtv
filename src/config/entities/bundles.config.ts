import { EntityConfig, Bundle } from '@/types/entities';

export const bundlesConfig: EntityConfig<Bundle> = {
  name: 'bundles',
  titles: {
    singular: { ar: 'باقة', en: 'Bundle' },
    plural: { ar: 'الباقات', en: 'Bundles' }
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
      name: 'organization_id',
      type: 'select',
      required: true,
      label: { ar: 'المؤسسة', en: 'Organization' },
      placeholder: { ar: 'اختر المؤسسة', en: 'Select organization' },
      dependsOn: 'organizations'
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      label: { ar: 'الحالة', en: 'Status' },
      placeholder: { ar: 'اختر الحالة', en: 'Select status' },
      options: [
        { value: 'active', label: { ar: 'نشط', en: 'Active' } },
        { value: 'inactive', label: { ar: 'غير نشط', en: 'Inactive' } },
        { value: 'pending', label: { ar: 'قيد المراجعة', en: 'Pending' } }
      ]
    },
    {
      name: 'price',
      type: 'number',
      label: { ar: 'السعر', en: 'Price' },
      placeholder: { ar: 'أدخل السعر', en: 'Enter price' },
      validation: {
        min: 0,
        custom: (value: number) => 
          !value || (value >= 0 && value <= 999999) ? true : 'Price must be between 0 and 999,999'
      }
    },
    {
      name: 'currency',
      type: 'select',
      label: { ar: 'العملة', en: 'Currency' },
      placeholder: { ar: 'اختر العملة', en: 'Select currency' },
      options: [
        { value: 'USD', label: { ar: 'دولار أمريكي', en: 'US Dollar' } },
        { value: 'EUR', label: { ar: 'يورو', en: 'Euro' } },
        { value: 'EGP', label: { ar: 'جنيه مصري', en: 'Egyptian Pound' } },
        { value: 'SAR', label: { ar: 'ريال سعودي', en: 'Saudi Riyal' } }
      ]
    },
    {
      name: 'description',
      type: 'textarea',
      label: { ar: 'الوصف', en: 'Description' },
      placeholder: { ar: 'أدخل وصف الباقة (اختياري)', en: 'Enter bundle description (optional)' },
      validation: { max: 500 }
    }
  ],
  tableColumns: [
    {
      key: 'name_en',
      title: { ar: 'الاسم بالإنجليزية', en: 'English Name' },
      sortable: true,
      width: '180px'
    },
    {
      key: 'name_ar',
      title: { ar: 'الاسم بالعربية', en: 'Arabic Name' },
      sortable: true,
      width: '180px'
    },
    {
      key: 'organization_id',
      title: { ar: 'المؤسسة', en: 'Organization' },
      sortable: true,
      filterable: true,
      width: '160px'
    },
    {
      key: 'status',
      title: { ar: 'الحالة', en: 'Status' },
      sortable: true,
      filterable: true,
      width: '110px',
      render: (status: string) => status
    },
    {
      key: 'price',
      title: { ar: 'السعر', en: 'Price' },
      sortable: true,
      width: '100px',
      render: (price: number, record: Bundle) => 
        price ? `${price.toLocaleString()} ${record.currency || 'USD'}` : 'Free'
    },
    {
      key: 'created_at',
      title: { ar: 'تاريخ الإنشاء', en: 'Created Date' },
      sortable: true,
      width: '140px',
      render: (date: string) => new Date(date).toLocaleDateString()
    }
  ],
  searchableFields: ['name_en', 'name_ar', 'description'],
  defaultSort: { field: 'created_at', direction: 'desc' },
  actions: {
    create: true,
    read: true,
    update: true,
    delete: true,
    bulkDelete: true,
    export: true
  }
};
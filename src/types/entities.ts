export interface BaseEntity {
  id: string;
  created_at?: string;
  updated_at?: string;
}

export interface TranslatableEntity {
  name_ar: string;
  name_en: string;
}

export interface StatusEntity {
  status: 'active' | 'inactive' | 'pending';
}

export interface Organization extends BaseEntity, TranslatableEntity, StatusEntity {
  logo?: string;
  students_count?: number;
  description?: string;
  description_ar?: string;
  description_en?: string;
  currency?: string;
  price?: number;
  contact_email?: string;
  contact_phone?: string;
  date_created?: string;
}

export interface Bundle extends BaseEntity, TranslatableEntity, StatusEntity {
  organization_id: string;
  description?: string;
  price?: number;
  currency?: string;
}

export interface FormFieldConfig {
  name: string;
  type: 'text' | 'textarea' | 'select' | 'number' | 'email' | 'url';
  required?: boolean;
  placeholder?: {
    ar: string;
    en: string;
  };
  label: {
    ar: string;
    en: string;
  };
  validation?: {
    min?: number;
    max?: number;
    pattern?: RegExp;
    custom?: (value: any) => string | true;
  };
  options?: Array<{
    value: string;
    label: {
      ar: string;
      en: string;
    };
  }>;
  dependsOn?: string;
}

export interface TableColumnConfig<T = any> {
  key: keyof T;
  title: {
    ar: string;
    en: string;
  };
  sortable?: boolean;
  filterable?: boolean;
  render?: (value: any, record: T) => React.ReactNode;
  width?: string | number;
}

export interface EntityConfig<T = any> {
  name: string;
  titles: {
    singular: { ar: string; en: string };
    plural: { ar: string; en: string };
  };
  formFields: FormFieldConfig[];
  tableColumns: TableColumnConfig<T>[];
  searchableFields: string[];
  defaultSort?: {
    field: keyof T;
    direction: 'asc' | 'desc';
  };
  actions?: {
    create?: boolean;
    read?: boolean;
    update?: boolean;
    delete?: boolean;
    bulkDelete?: boolean;
    export?: boolean;
  };
}

export type EntityFormMode = 'create' | 'edit';

export interface EntityFormProps<T = any> {
  resource: string;
  mode: EntityFormMode;
  id?: string;
  config: EntityConfig<T>;
  onSuccess?: (data: T) => void;
  onError?: (error: any) => void;
}

export interface EntityTableProps<T = any> {
  resource: string;
  config: EntityConfig<T>;
  searchQuery?: string;
  onSearch?: (query: string) => void;
}
import { useLocale } from 'next-intl';
import { EntityConfig } from '@/types/entities';

export function useEntityTranslations<T = any>(config: EntityConfig<T>) {
  const locale = useLocale();
  const isRTL = locale === 'ar';

  const t = (text: { ar: string; en: string }) => {
    return locale === 'ar' ? text.ar : text.en;
  };

  const getFieldLabel = (fieldName: string) => {
    const field = config.formFields.find(f => f.name === fieldName);
    return field ? t(field.label) : fieldName;
  };

  const getFieldPlaceholder = (fieldName: string) => {
    const field = config.formFields.find(f => f.name === fieldName);
    return field?.placeholder ? t(field.placeholder) : '';
  };

  const getColumnTitle = (key: string) => {
    const column = config.tableColumns.find(c => c.key === key);
    return column ? t(column.title) : key;
  };

  const getStatusLabel = (status: string) => {
    const statusField = config.formFields.find(f => f.name === 'status');
    const statusOption = statusField?.options?.find(opt => opt.value === status);
    return statusOption ? t(statusOption.label) : status;
  };

  const getEntityTitle = (singular: boolean = false) => {
    return singular ? t(config.titles.singular) : t(config.titles.plural);
  };

  const getFormTitle = (mode: 'create' | 'edit', singular: boolean = true) => {
    const entityName = getEntityTitle(singular);
    if (mode === 'create') {
      return isRTL ? `إضافة ${entityName} جديدة` : `Add New ${entityName}`;
    } else {
      return isRTL ? `تعديل ${entityName}` : `Edit ${entityName}`;
    }
  };

  return {
    locale,
    isRTL,
    t,
    getFieldLabel,
    getFieldPlaceholder,
    getColumnTitle,
    getStatusLabel,
    getEntityTitle,
    getFormTitle
  };
}
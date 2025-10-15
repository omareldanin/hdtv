export function getLocalizedField<T extends Record<string, any>>(
  obj: T | null | undefined,
  fieldName: string,
  locale: string
): string {
  if (!obj) return '';
  
  const localizedFieldName = `${fieldName}_${locale}`;
  const fallbackFieldName = locale === 'en' ? `${fieldName}_ar` : `${fieldName}_en`;
  
  return obj[localizedFieldName] || obj[fallbackFieldName] || '';
}

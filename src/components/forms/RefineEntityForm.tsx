"use client";

import { useForm } from "@refinedev/react-hook-form";
import { useSelect, BaseRecord } from "@refinedev/core";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";
import { EntityFormProps, FormFieldConfig } from "@/types/entities";
import { useEntityTranslations } from "@/hooks/useEntityTranslations";
import { useMemo } from "react";

export default function RefineEntityForm<T extends BaseRecord = BaseRecord>({
  resource,
  mode,
  id,
  config,
  onSuccess,
  onError
}: EntityFormProps<T>) {
  const router = useRouter();
  const { locale, isRTL, getFieldLabel, getFieldPlaceholder, getFormTitle } = useEntityTranslations(config);

  const {
    refineCore: { formLoading, onFinish },
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch
  } = useForm<T>({
    refineCoreProps: {
      resource,
      action: mode,
      id: mode === "edit" ? id : undefined,
      redirect: "list",
      onMutationSuccess: (data) => {
        if (onSuccess && data?.data) {
          onSuccess(data.data as T);
        }
      },
      onMutationError: (error) => {
        if (onError) {
          onError(error);
        }
      }
    },
  });

  const formValues = watch();
  
  const isLoading = formLoading;

  const onSubmit = (data: any) => {
    onFinish(data as T);
  };

  const handleCancel = () => {
    router.push(`/${locale}/dashboard/${resource}`);
  };

  const renderField = (field: FormFieldConfig) => {
    const fieldValue = (formValues as any)?.[field.name];
    const fieldError = (errors as any)[field.name];

    const fieldProps = {
      ...register(field.name, {
        required: field.required ? `${getFieldLabel(field.name)} is required` : false,
        min: field.validation?.min ? {
          value: field.validation.min,
          message: `Minimum length is ${field.validation.min} characters`
        } : undefined,
        max: field.validation?.max ? {
          value: field.validation.max,
          message: `Maximum length is ${field.validation.max} characters`
        } : undefined,
        pattern: field.validation?.pattern ? {
          value: field.validation.pattern,
          message: "Invalid format"
        } : undefined,
        validate: field.validation?.custom
      }),
      placeholder: getFieldPlaceholder(field.name),
      className: `${isRTL ? "text-right" : "text-left"} mt-2`
    };

    switch (field.type) {
      case 'textarea':
        return (
          <Textarea
            {...fieldProps}
            rows={3}
          />
        );

      case 'select':
        if (field.dependsOn) {
          return <DependentSelect field={field} fieldProps={fieldProps} setValue={setValue} />;
        }
        
        return (
          <Select
            onValueChange={(value) => setValue(field.name as any, value as any)}
            defaultValue={fieldValue as string}
          >
            <SelectTrigger className="mt-2">
              <SelectValue placeholder={getFieldPlaceholder(field.name)} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {locale === 'ar' ? option.label.ar : option.label.en}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case 'number':
        return (
          <Input
            {...fieldProps}
            type="number"
            min={field.validation?.min}
            max={field.validation?.max}
          />
        );

      case 'email':
        return (
          <Input
            {...fieldProps}
            type="email"
          />
        );

      case 'url':
        return (
          <Input
            {...fieldProps}
            type="url"
          />
        );

      default:
        return (
          <Input
            {...fieldProps}
            type="text"
          />
        );
    }
  };

  const groupedFields = useMemo(() => {
    const groups: FormFieldConfig[][] = [];
    const fieldsPerRow = 2;
    
    for (let i = 0; i < config.formFields.length; i += fieldsPerRow) {
      groups.push(config.formFields.slice(i, i + fieldsPerRow));
    }
    
    return groups;
  }, [config.formFields]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">{isRTL ? 'جار التحميل...' : 'Loading...'}</span>
      </div>
    );
  }

  return (
    <div className="p-5">
      <Card>
        <CardHeader>
          <CardTitle className={isRTL ? "text-right" : "text-left"}>
            {getFormTitle(mode)}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {groupedFields.map((group, groupIndex) => (
              <div key={groupIndex} className={`grid grid-cols-1 ${group.length > 1 ? 'md:grid-cols-2' : ''} gap-6`}>
                {group.map((field) => {
                  const fieldError = (errors as any)[field.name];
                  
                  return (
                    <div key={field.name}>
                      <Label className={isRTL ? "text-right" : "text-left"}>
                        {getFieldLabel(field.name)}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </Label>
                      {renderField(field)}
                      {fieldError && (
                        <p className="text-red-500 text-sm mt-1">
                          {String(fieldError.message)}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}

            <div className={`flex gap-4 ${isRTL ? "flex-row-reverse" : ""} justify-end pt-4 border-t`}>
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                {isRTL ? "إلغاء" : "Cancel"}
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#066B87] hover:bg-[#055a73]"
              >
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting
                  ? isRTL ? "جار الحفظ..." : "Saving..."
                  : mode === "create"
                  ? isRTL ? "إنشاء" : "Create"
                  : isRTL ? "تحديث" : "Update"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// Helper component for dependent selects (like organization selector)
function DependentSelect({ 
  field, 
  fieldProps, 
  setValue 
}: { 
  field: FormFieldConfig; 
  fieldProps: any;
  setValue: any;
}) {
  const { locale } = useEntityTranslations({ formFields: [], tableColumns: [], name: '', titles: { singular: { ar: '', en: '' }, plural: { ar: '', en: '' } }, searchableFields: [] });
  
  const { options } = useSelect({
    resource: field.dependsOn!,
    optionLabel: locale === 'ar' ? 'name_ar' : 'name_en',
    optionValue: 'id',
  });

  return (
    <Select
      onValueChange={(value) => setValue(field.name, value)}
      defaultValue={fieldProps.value}
    >
      <SelectTrigger className="mt-2">
        <SelectValue placeholder={fieldProps.placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options?.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
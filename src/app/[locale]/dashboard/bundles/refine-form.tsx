"use client";

import { useForm } from "@refinedev/react-hook-form";
import { useSelect } from "@refinedev/core";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BundleFormData {
  name_en: string;
  name_ar: string;
  status: string;
  organization_id: string;
  description?: string;
}

interface RefineBundleFormProps {
  mode: "create" | "edit";
  id?: string;
}

export default function RefineBundleForm({ mode, id }: RefineBundleFormProps) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const router = useRouter();

  const {
    refineCore: { formLoading, onFinish, redirect },
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<BundleFormData>({
    refineCoreProps: {
      resource: "bundles",
      action: mode,
      id: mode === "edit" ? id : undefined,
      redirect: "list",
    },
  });

  // Get organizations for the select dropdown
  const { options: organizationOptions } = useSelect({
    resource: "organizations",
    optionLabel: isRTL ? "name_ar" : "name_en",
    optionValue: "id",
  });

  const statusValue = watch("status");
  const organizationValue = watch("organization_id");

  const onSubmit = (data: any) => {
    onFinish(data as BundleFormData);
  };

  const handleCancel = () => {
    router.push(`/${locale}/dashboard/bundles`);
  };

  return (
    <div className="p-5">
      <Card>
        <CardHeader>
          <CardTitle className={isRTL ? "text-right" : "text-left"}>
            {mode === "create"
              ? isRTL
                ? "إضافة باقة جديدة"
                : "Add New Bundle"
              : isRTL
              ? "تعديل الباقة"
              : "Edit Bundle"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className={isRTL ? "text-right" : "text-left"}>
                    {isRTL ? "الاسم بالإنجليزية" : "English Name"}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    {...register("name_en", {
                      required: "English name is required",
                    })}
                    placeholder={
                      isRTL
                        ? "أدخل الاسم بالإنجليزية"
                        : "Enter English name"
                    }
                    className={`${isRTL ? "text-right" : "text-left"} mt-2`}
                  />
                  {errors.name_en && (
                    <p className="text-red-500 text-sm mt-1">{String(errors.name_en.message)}</p>
                  )}
                </div>

                <div>
                  <Label className={isRTL ? "text-right" : "text-left"}>
                    {isRTL ? "الاسم بالعربية" : "Arabic Name"}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    {...register("name_ar", {
                      required: "Arabic name is required",
                    })}
                    placeholder={
                      isRTL ? "أدخل الاسم بالعربية" : "Enter Arabic name"
                    }
                    className={`${isRTL ? "text-right" : "text-left"} mt-2`}
                  />
                  {errors.name_ar && (
                    <p className="text-red-500 text-sm mt-1">{String(errors.name_ar.message)}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className={isRTL ? "text-right" : "text-left"}>
                    {isRTL ? "المؤسسة" : "Organization"}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    onValueChange={(value) => setValue("organization_id", value)}
                    defaultValue={organizationValue}
                    {...register("organization_id", { required: "Organization is required" })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue
                        placeholder={
                          isRTL ? "اختر المؤسسة" : "Select organization"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {organizationOptions?.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.organization_id && (
                    <p className="text-red-500 text-sm mt-1">{String(errors.organization_id.message)}</p>
                  )}
                </div>

                <div>
                  <Label className={isRTL ? "text-right" : "text-left"}>
                    {isRTL ? "الحالة" : "Status"}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    onValueChange={(value) => setValue("status", value)}
                    defaultValue={statusValue}
                    {...register("status", { required: "Status is required" })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue
                        placeholder={
                          isRTL ? "اختر الحالة" : "Select status"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">
                        {isRTL ? "نشط" : "Active"}
                      </SelectItem>
                      <SelectItem value="inactive">
                        {isRTL ? "غير نشط" : "Inactive"}
                      </SelectItem>
                      <SelectItem value="pending">
                        {isRTL ? "قيد المراجعة" : "Pending"}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.status && (
                    <p className="text-red-500 text-sm mt-1">{String(errors.status.message)}</p>
                  )}
                </div>
              </div>

              <div>
                <Label className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "الوصف" : "Description"}
                </Label>
                <Input
                  {...register("description")}
                  placeholder={
                    isRTL
                      ? "أدخل وصف الباقة (اختياري)"
                      : "Enter bundle description (optional)"
                  }
                  className={`${isRTL ? "text-right" : "text-left"} mt-2`}
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">{String(errors.description.message)}</p>
                )}
              </div>

              <div
                className={`flex gap-4 ${
                  isRTL ? "flex-row-reverse" : ""
                } justify-end`}
              >
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  disabled={formLoading}
                >
                  {isRTL ? "إلغاء" : "Cancel"}
                </Button>
                <Button
                  type="submit"
                  disabled={formLoading}
                  className="bg-[#066B87] hover:bg-[#055a73]"
                >
                  {formLoading
                    ? isRTL
                      ? "جار الحفظ..."
                      : "Saving..."
                    : mode === "create"
                    ? isRTL
                      ? "إنشاء"
                      : "Create"
                    : isRTL
                    ? "تحديث"
                    : "Update"}
                </Button>
              </div>
            </form>
        </CardContent>
      </Card>
    </div>
  );
}
"use client";

import { useForm } from "@refinedev/react-hook-form";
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

interface OrganizationFormData {
  name_en: string;
  name_ar: string;
  status: string;
  logo?: string;
}

interface RefineOrganizationFormProps {
  mode: "create" | "edit";
  id?: string;
}

export default function RefineOrganizationForm({ mode, id }: RefineOrganizationFormProps) {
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
  } = useForm<OrganizationFormData>({
    refineCoreProps: {
      resource: "organizations",
      action: mode,
      id: mode === "edit" ? id : undefined,
      redirect: "list",
    },
  });

  const statusValue = watch("status");

  const onSubmit = (data: any) => {
    onFinish(data as OrganizationFormData);
  };

  const handleCancel = () => {
    router.push(`/${locale}/dashboard/organizations`);
  };

  return (
    <div className="p-5">
      <Card>
        <CardHeader>
          <CardTitle className={isRTL ? "text-right" : "text-left"}>
            {mode === "create"
              ? isRTL
                ? "إضافة مؤسسة جديدة"
                : "Add New Organization"
              : isRTL
              ? "تعديل المؤسسة"
              : "Edit Organization"}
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

              <div>
                <Label className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "رابط الشعار" : "Logo URL"}
                </Label>
                <Input
                  {...register("logo")}
                  placeholder={
                    isRTL
                      ? "أدخل رابط الشعار"
                      : "Enter logo URL"
                  }
                  className={`${isRTL ? "text-right" : "text-left"} mt-2`}
                />
                {errors.logo && (
                  <p className="text-red-500 text-sm mt-1">{String(errors.logo.message)}</p>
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
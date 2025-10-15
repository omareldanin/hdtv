"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { useList, useDelete } from "@refinedev/core";
import Link from "next/link";
import { Pencil, Trash2, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Bundle {
  id: string;
  name_ar: string;
  name_en: string;
  status: string;
  organization?: {
    id: string;
    name_ar: string;
    name_en: string;
  };
  courses_count?: number;
  users_count?: number;
}

export default function RefineBundlesPage() {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  
  const { query: { data, isLoading, isError } } = useList<Bundle>({
    resource: "bundles",
  });

  const { mutate: deleteBundle } = useDelete();

  // Get bundles data
  const bundles = data?.data || [];

  // Filter bundles based on search query
  const filteredData = bundles.filter((bundle) =>
    searchQuery === "" ||
    bundle.name_en?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bundle.name_ar?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bundle.organization?.name_en?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bundle.organization?.name_ar?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = () => {
    if (deleteId) {
      deleteBundle({
        resource: "bundles",
        id: deleteId,
      });
      setDeleteId(null);
    }
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    // TODO: Implement status update using Refine's useUpdate hook
    console.log(`Update bundle ${id} status to ${newStatus}`);
  };

  return (
    <div className="p-5 bg-white rounded-lg min-h-[80vh]">
      <h1
        className={`text-xl font-bold mb-7 ${
          isRTL ? "text-right" : "text-left"
        }`}>
        {isRTL ? "الباقات" : "Bundles"}
      </h1>

      <div
        className={`flex items-center justify-between mb-4 ${
          isRTL ? "flex-row-reverse" : ""
        }`}>
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={isRTL ? "ابحث عن باقة..." : "Search bundles..."}
          className={`w-1/3 ${isRTL ? "text-right" : "text-left"}`}
        />

        <Button asChild className="bg-[#066B87] hover:bg-[#055a73]">
          <Link href={`/${locale}/dashboard/bundles/add`}>
            <Plus className="w-4 h-4 mr-2" />
            {isRTL ? "إضافة باقة" : "Add Bundle"}
          </Link>
        </Button>
      </div>

      {filteredData.length === 0 ? (
        <div className="flex flex-col items-center justify-center">
          <p className="mt-4 text-lg font-medium text-gray-500">
            {isRTL ? "لا يوجد باقات" : "No bundles found"}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-100">
                <TableHead className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "الاسم EN" : "English Name"}
                </TableHead>
                <TableHead className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "الاسم AR" : "Arabic Name"}
                </TableHead>
                <TableHead className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "المؤسسة" : "Organization"}
                </TableHead>
                <TableHead className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "الحالة" : "Status"}
                </TableHead>
                <TableHead className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "الدورات" : "Courses"}
                </TableHead>
                <TableHead className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "المستخدمون" : "Users"}
                </TableHead>
                <TableHead className="text-center">
                  {isRTL ? "الإجراءات" : "Actions"}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((bundle) => (
                <TableRow key={bundle.id} className="hover:bg-gray-50">
                  <TableCell>{bundle.name_en}</TableCell>
                  <TableCell>{bundle.name_ar}</TableCell>
                  <TableCell>
                    {bundle.organization ? (
                      isRTL
                        ? bundle.organization.name_ar
                        : bundle.organization.name_en
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={bundle.status}
                      onValueChange={(value) =>
                        handleStatusChange(bundle.id, value)
                      }>
                      <SelectTrigger className="w-32">
                        <SelectValue />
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
                  </TableCell>
                  <TableCell>{bundle.courses_count || 0}</TableCell>
                  <TableCell>{bundle.users_count || 0}</TableCell>
                  <TableCell>
                    <div
                      className={`flex items-center justify-center gap-2 ${
                        isRTL ? "flex-row-reverse" : ""
                      }`}>
                      <Button
                        variant="ghost"
                        size="sm"
                        asChild
                        className="hover:bg-blue-100">
                        <Link href={`/${locale}/dashboard/bundles/${bundle.id}/edit`}>
                          <Pencil className="w-4 h-4 text-blue-600" />
                        </Link>
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="hover:bg-red-100"
                        onClick={() => setDeleteId(bundle.id)}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {isRTL ? "تأكيد الحذف" : "Confirm Deletion"}
            </DialogTitle>
            <DialogDescription>
              {isRTL
                ? "هل أنت متأكد من أنك تريد حذف هذه الباقة؟ هذا الإجراء لا يمكن التراجع عنه."
                : "Are you sure you want to delete this bundle? This action cannot be undone."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              {isRTL ? "إلغاء" : "Cancel"}
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              {isRTL ? "حذف" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { useList, useDelete } from "@refinedev/core";
import Link from "next/link";
import { Pencil, Trash2, Plus } from "lucide-react";
import Image from "next/image";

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

interface Organization {
  id: string;
  name_ar: string;
  name_en: string;
  status: string;
  logo?: string;
  students_count?: number;
}

export default function RefineOrganizationsPage() {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  
  const { query: { data, isLoading, isError } } = useList<Organization>({
    resource: "organizations",
  });

  const { mutate: deleteOrganization } = useDelete();

  // Get organizations data
  const organizations = data?.data || [];

  // Filter organizations based on search query
  const filteredData = organizations.filter((org) =>
    searchQuery === "" ||
    org.name_en?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    org.name_ar?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = () => {
    if (deleteId) {
      deleteOrganization({
        resource: "organizations",
        id: deleteId,
      });
      setDeleteId(null);
    }
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    // TODO: Implement status update using Refine's useUpdate hook
    console.log(`Update organization ${id} status to ${newStatus}`);
  };

  return (
    <div className="p-5 bg-white rounded-lg min-h-[80vh]">
      <h1
        className={`text-xl font-bold mb-7 ${
          isRTL ? "text-right" : "text-left"
        }`}>
        {isRTL ? "المؤسسات" : "Organizations"}
      </h1>

      <div
        className={`flex items-center justify-between mb-4 ${
          isRTL ? "flex-row-reverse" : ""
        }`}>
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={isRTL ? "ابحث عن مؤسسة..." : "Search organizations..."}
          className={`w-1/3 ${isRTL ? "text-right" : "text-left"}`}
        />

        <Button asChild className="bg-[#066B87] hover:bg-[#055a73]">
          <Link href={`/${locale}/dashboard/organizations/add`}>
            <Plus className="w-4 h-4 mr-2" />
            {isRTL ? "إضافة مؤسسة" : "Add Organization"}
          </Link>
        </Button>
      </div>

      {filteredData.length === 0 ? (
        <div className="flex flex-col items-center justify-center">
          <p className="mt-4 text-lg font-medium text-gray-500">
            {isRTL ? "لا يوجد مؤسسات لديك" : "No organizations found"}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-100">
                <TableHead className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "الشعار" : "Logo"}
                </TableHead>
                <TableHead className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "الاسم EN" : "English Name"}
                </TableHead>
                <TableHead className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "الاسم AR" : "Arabic Name"}
                </TableHead>
                <TableHead className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "الحالة" : "Status"}
                </TableHead>
                <TableHead className={isRTL ? "text-right" : "text-left"}>
                  {isRTL ? "عدد الطلبة" : "Student Count"}
                </TableHead>
                <TableHead className="text-center">
                  {isRTL ? "الإجراءات" : "Actions"}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((organization) => (
                <TableRow key={organization.id} className="hover:bg-gray-50">
                  <TableCell>
                    {organization.logo && (
                      <Image
                        src={organization.logo}
                        alt={organization.name_en || "Organization"}
                        width={50}
                        height={50}
                        className="rounded-md"
                      />
                    )}
                  </TableCell>
                  <TableCell>{organization.name_en}</TableCell>
                  <TableCell>{organization.name_ar}</TableCell>
                  <TableCell>
                    <Select
                      value={organization.status}
                      onValueChange={(value) =>
                        handleStatusChange(organization.id, value)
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
                  <TableCell>{organization.students_count || 0}</TableCell>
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
                        <Link
                          href={`/${locale}/dashboard/organizations/${organization.id}/edit`}>
                          <Pencil className="w-4 h-4 text-blue-600" />
                        </Link>
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="hover:bg-red-100"
                        onClick={() => setDeleteId(organization.id)}>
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
                ? "هل أنت متأكد من أنك تريد حذف هذه المؤسسة؟ هذا الإجراء لا يمكن التراجع عنه."
                : "Are you sure you want to delete this organization? This action cannot be undone."}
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
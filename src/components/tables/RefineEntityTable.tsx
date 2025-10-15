"use client";

import { useList, useDelete, useCustom, BaseRecord } from "@refinedev/core";
import { useLocale } from "next-intl";
import { useMemo, useState, useCallback } from "react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Search, Plus, Edit, Trash2, MoreHorizontal, Download, Eye } from "lucide-react";
import { EntityTableProps, EntityConfig } from "@/types/entities";
import { useEntityTranslations } from "@/hooks/useEntityTranslations";

export default function RefineEntityTable<T extends BaseRecord = BaseRecord>({
  resource,
  config,
  searchQuery: initialSearchQuery = "",
  onSearch
}: EntityTableProps<T>) {
  const { locale, isRTL, getColumnTitle, getEntityTitle } = useEntityTranslations(config);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [sortField, setSortField] = useState<keyof T>(config.defaultSort?.field || 'id' as keyof T);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>(config.defaultSort?.direction || 'desc');
  const [selectedFilter, setSelectedFilter] = useState<string>('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const {
    query: { data, isLoading, isError, error },
  } = useList<T>({
    resource,
    sorters: [{ field: sortField as string, order: sortDirection }],
    filters: selectedFilter && selectedFilter !== 'all' ? [{ field: 'status', operator: 'eq', value: selectedFilter }] : undefined,
  });

  const { mutate: deleteMutate } = useDelete();
  const [isDeleting, setIsDeleting] = useState(false);

  const debouncedSearch = useMemo(
    () => {
      const timeoutId = setTimeout(() => {
        if (onSearch) {
          onSearch(searchQuery);
        }
      }, 300);
      return () => clearTimeout(timeoutId);
    },
    [searchQuery, onSearch]
  );

  const filteredData = useMemo(() => {
    if (!data?.data) return [];
    
    return data.data.filter((item) => {
      if (!searchQuery) return true;
      
      return config.searchableFields.some((field) => {
        const value = item[field as keyof T];
        if (typeof value === 'string') {
          return value.toLowerCase().includes(searchQuery.toLowerCase());
        }
        return false;
      });
    });
  }, [data?.data, searchQuery, config.searchableFields]);

  const handleSort = useCallback((field: keyof T) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  }, [sortField]);

  const handleDelete = useCallback(() => {
    if (deleteTarget) {
      setIsDeleting(true);
      deleteMutate(
        { resource, id: deleteTarget },
        {
          onSuccess: () => {
            setDeleteDialogOpen(false);
            setDeleteTarget(null);
            setIsDeleting(false);
          },
          onError: () => {
            setIsDeleting(false);
          },
        }
      );
    }
  }, [deleteTarget, deleteMutate, resource]);

  const getSortIcon = (field: keyof T) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  const handleStatusChange = useCallback((id: string, newStatus: string) => {
    // TODO: Implement status update using Refine's useUpdate hook
    console.log(`Update ${resource} ${id} status to ${newStatus}`);
  }, [resource]);

  const renderCell = (item: T, column: EntityConfig<T>['tableColumns'][0]) => {
    const value = item[column.key];
    
    if (column.render) {
      return column.render(value, item);
    }
    
    // Handle status display with badges
    if (column.key === 'status') {
      const statusColors = {
        active: 'bg-green-100 text-green-800',
        inactive: 'bg-red-100 text-red-800',
        pending: 'bg-yellow-100 text-yellow-800'
      };
      
      return (
        <Badge className={statusColors[value as keyof typeof statusColors] || 'bg-gray-100 text-gray-800'}>
          {typeof value === 'object' && value !== null ? 
            (locale === 'ar' ? value.config?.ar : value.config?.en) : value
          }
        </Badge>
      );
    }
    
    return value?.toString() || '-';
  };

  const renderActions = (item: T) => {
    if (!config.actions || (!config.actions.update && !config.actions.delete)) {
      return null;
    }

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {config.actions.read && (
            <DropdownMenuItem
              onClick={() => window.open(`/${locale}/dashboard/${resource}/${(item as any).id}`, '_blank')}
            >
              <Eye className="mr-2 h-4 w-4" />
              {isRTL ? 'عرض' : 'View'}
            </DropdownMenuItem>
          )}
          {config.actions.update && (
            <DropdownMenuItem
              onClick={() => window.location.href = `/${locale}/dashboard/${resource}/${(item as any).id}/edit`}
            >
              <Edit className="mr-2 h-4 w-4" />
              {isRTL ? 'تعديل' : 'Edit'}
            </DropdownMenuItem>
          )}
          {config.actions.delete && (
            <DropdownMenuItem
              onClick={() => {
                setDeleteTarget((item as any).id as string);
                setDeleteDialogOpen(true);
              }}
              className="text-red-600"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              {isRTL ? 'حذف' : 'Delete'}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="ml-2">{isRTL ? 'جار التحميل...' : 'Loading...'}</span>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="p-6">
          <Alert className="border-red-200 bg-red-50">
            <AlertDescription className="text-red-800">
              {isRTL ? 'حدث خطأ أثناء تحميل البيانات' : 'An error occurred while loading data'}
              {error?.message && `: ${error.message}`}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">{getEntityTitle()}</h2>
          <p className="text-gray-600 mt-1">
            {isRTL ? 'إدارة وإضافة' : 'Manage and add'} {getEntityTitle().toLowerCase()}
          </p>
        </div>
        
        {config.actions?.create && (
          <Button
            onClick={() => window.location.href = `/${locale}/dashboard/${resource}/add`}
            className="bg-[#066B87] hover:bg-[#055a73]"
          >
            <Plus className="mr-2 h-4 w-4" />
            {isRTL ? 'إضافة جديد' : 'Add New'}
          </Button>
        )}
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder={isRTL ? 'ابحث...' : 'Search...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {config.tableColumns.some(col => col.key === 'status') && (
              <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder={isRTL ? 'تصفية بالحالة' : 'Filter by status'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{isRTL ? 'الكل' : 'All'}</SelectItem>
                  <SelectItem value="active">{isRTL ? 'نشط' : 'Active'}</SelectItem>
                  <SelectItem value="inactive">{isRTL ? 'غير نشط' : 'Inactive'}</SelectItem>
                  <SelectItem value="pending">{isRTL ? 'قيد المراجعة' : 'Pending'}</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                {config.tableColumns.map((column) => (
                  <TableHead 
                    key={column.key as string}
                    className="cursor-pointer hover:bg-gray-50"
                    onClick={() => column.sortable && handleSort(column.key)}
                    style={{ width: column.width }}
                  >
                    <div className="flex items-center">
                      {getColumnTitle(column.key as string)}
                      {column.sortable && getSortIcon(column.key)}
                    </div>
                  </TableHead>
                ))}
                {(config.actions?.update || config.actions?.delete) && (
                  <TableHead className="w-20">
                    {isRTL ? 'الإجراءات' : 'Actions'}
                  </TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((item) => (
                <TableRow key={item.id}>
                  {config.tableColumns.map((column) => (
                    <TableCell key={column.key as string}>
                      {renderCell(item, column)}
                    </TableCell>
                  ))}
                  {(config.actions?.update || config.actions?.delete) && (
                    <TableCell>
                      {renderActions(item)}
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {filteredData.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              {isRTL ? 'لا توجد بيانات للعرض' : 'No data to display'}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {isRTL ? 'تأكيد الحذف' : 'Confirm Delete'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {isRTL 
                ? 'هل أنت متأكد من أنك تريد حذف هذا العنصر؟ لا يمكن التراجع عن هذا الإجراء.'
                : 'Are you sure you want to delete this item? This action cannot be undone.'
              }
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {isRTL ? 'إلغاء' : 'Cancel'}
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
              disabled={isDeleting}
            >
              {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isRTL ? 'حذف' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
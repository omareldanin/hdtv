"use client";

import { useLocale } from "next-intl";

interface DeleteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteDialog({
  isOpen,
  onClose,
  onConfirm,
}: DeleteDialogProps) {
  const locale = useLocale();
  const isRTL = locale === "ar";

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-lg font-bold mb-4">
          {isRTL ? "تأكيد الحذف" : "Confirm Delete"}
        </h2>
        <p className="mb-6 text-gray-600">
          {isRTL
            ? "هل أنت متأكد أنك تريد حذف هذه المؤسسه؟"
            : "Are you sure you want to delete this organization?"}
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
            {isRTL ? "إلغاء" : "Cancel"}
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
            {isRTL ? "حذف" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

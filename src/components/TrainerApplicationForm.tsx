"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface TrainerApplicationFormProps {
  triggerText: string;
  triggerClassName?: string;
}

export default function TrainerApplicationForm({
  triggerText,
  triggerClassName,
}: TrainerApplicationFormProps) {
  const t = useTranslations("trainerForm");
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    specialization: "",
    experience: "",
    education: "",
    motivation: "",
    portfolio: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Implement form submission logic
    // This could be an API call to save the trainer application
    try {
      console.log("Trainer application submitted:", formData);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Reset form and close modal on success
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        specialization: "",
        experience: "",
        education: "",
        motivation: "",
        portfolio: "",
      });
      setOpen(false);

      // TODO: Show success message
      alert(t("submitSuccess"));
    } catch (error) {
      console.error("Error submitting trainer application:", error);
      // TODO: Show error message
      alert(t("submitError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className={triggerClassName}>{triggerText}</button>
      </DialogTrigger>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 bg-white rounded-2xl shadow-2xl">
        <DialogHeader className="text-center border-b border-gray-100 pb-6 mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-[#066B87] to-[#0891b2] rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
          <DialogTitle className="text-2xl sm:text-3xl font-bold text-[#066B87] mb-4">
            {t("title")}
          </DialogTitle>
          <DialogDescription className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
            {t("description")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-3">
              <Label
                htmlFor="fullName"
                className="text-sm sm:text-base font-semibold text-gray-700 flex items-center gap-1"
              >
                <svg
                  className="w-4 h-4 text-[#066B87]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                {t("fields.fullName")} <span className="text-red-500">*</span>
              </Label>
              <Input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder={t("placeholders.fullName")}
                className="w-full h-11 sm:h-12 px-4 border-2 border-gray-200 rounded-lg focus:border-[#066B87] focus:ring-2 focus:ring-[#066B87]/20 transition-all duration-200 text-sm sm:text-base"
              />
            </div>

            <div className="space-y-3">
              <Label
                htmlFor="email"
                className="text-sm sm:text-base font-semibold text-gray-700 flex items-center gap-1"
              >
                <svg
                  className="w-4 h-4 text-[#066B87]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                {t("fields.email")} <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder={t("placeholders.email")}
                className="w-full h-11 sm:h-12 px-4 border-2 border-gray-200 rounded-lg focus:border-[#066B87] focus:ring-2 focus:ring-[#066B87]/20 transition-all duration-200 text-sm sm:text-base"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-3">
              <Label
                htmlFor="phone"
                className="text-sm sm:text-base font-semibold text-gray-700 flex items-center gap-1"
              >
                <svg
                  className="w-4 h-4 text-[#066B87]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                {t("fields.phone")} <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleInputChange}
                placeholder={t("placeholders.phone")}
                className="w-full h-11 sm:h-12 px-4 border-2 border-gray-200 rounded-lg focus:border-[#066B87] focus:ring-2 focus:ring-[#066B87]/20 transition-all duration-200 text-sm sm:text-base"
              />
            </div>

            <div className="space-y-3">
              <Label
                htmlFor="specialization"
                className="text-sm sm:text-base font-semibold text-gray-700 flex items-center gap-1"
              >
                <svg
                  className="w-4 h-4 text-[#066B87]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
                {t("fields.specialization")}{" "}
                <span className="text-red-500">*</span>
              </Label>
              <Input
                id="specialization"
                name="specialization"
                type="text"
                required
                value={formData.specialization}
                onChange={handleInputChange}
                placeholder={t("placeholders.specialization")}
                className="w-full h-11 sm:h-12 px-4 border-2 border-gray-200 rounded-lg focus:border-[#066B87] focus:ring-2 focus:ring-[#066B87]/20 transition-all duration-200 text-sm sm:text-base"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label
              htmlFor="experience"
              className="text-sm sm:text-base font-semibold text-gray-700 flex items-center gap-1"
            >
              <svg
                className="w-4 h-4 text-[#066B87]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6z"
                />
              </svg>
              {t("fields.experience")} <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="experience"
              name="experience"
              required
              value={formData.experience}
              onChange={handleInputChange}
              placeholder={t("placeholders.experience")}
              className="w-full min-h-[100px] sm:min-h-[120px] p-3 sm:p-4 border-2 border-gray-200 rounded-lg focus:border-[#066B87] focus:ring-2 focus:ring-[#066B87]/20 transition-all duration-200 resize-none text-sm sm:text-base"
            />
          </div>

          <div className="space-y-3">
            <Label
              htmlFor="education"
              className="text-sm sm:text-base font-semibold text-gray-700 flex items-center gap-1"
            >
              <svg
                className="w-4 h-4 text-[#066B87]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 14l9-5-9-5-9 5 9 5z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                />
              </svg>
              {t("fields.education")} <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="education"
              name="education"
              required
              value={formData.education}
              onChange={handleInputChange}
              placeholder={t("placeholders.education")}
              className="w-full min-h-[80px] sm:min-h-[100px] p-3 sm:p-4 border-2 border-gray-200 rounded-lg focus:border-[#066B87] focus:ring-2 focus:ring-[#066B87]/20 transition-all duration-200 resize-none text-sm sm:text-base"
            />
          </div>

          <div className="space-y-3">
            <Label
              htmlFor="motivation"
              className="text-sm sm:text-base font-semibold text-gray-700 flex items-center gap-1"
            >
              <svg
                className="w-4 h-4 text-[#066B87]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              {t("fields.motivation")} <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="motivation"
              name="motivation"
              required
              value={formData.motivation}
              onChange={handleInputChange}
              placeholder={t("placeholders.motivation")}
              className="w-full min-h-[100px] sm:min-h-[120px] p-3 sm:p-4 border-2 border-gray-200 rounded-lg focus:border-[#066B87] focus:ring-2 focus:ring-[#066B87]/20 transition-all duration-200 resize-none text-sm sm:text-base"
            />
          </div>

          <div className="space-y-3">
            <Label
              htmlFor="portfolio"
              className="text-sm sm:text-base font-semibold text-gray-700 flex items-center gap-1"
            >
              <svg
                className="w-4 h-4 text-[#066B87]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                />
              </svg>
              {t("fields.portfolio")}
              <span className="text-xs text-gray-500 font-normal">
                (اختياري)
              </span>
            </Label>
            <Input
              id="portfolio"
              name="portfolio"
              type="url"
              value={formData.portfolio}
              onChange={handleInputChange}
              placeholder={t("placeholders.portfolio")}
              className="w-full h-11 sm:h-12 px-4 border-2 border-gray-200 rounded-lg focus:border-[#066B87] focus:ring-2 focus:ring-[#066B87]/20 transition-all duration-200 text-sm sm:text-base"
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-8 border-t border-gray-100">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isSubmitting}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 h-11 sm:h-12 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold rounded-lg transition-all duration-200 order-2 sm:order-1"
            >
              {t("buttons.cancel")}
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 h-11 sm:h-12 bg-gradient-to-r from-[#066B87] to-[#0891b2] hover:from-[#055a73] hover:to-[#0891b2] text-white font-semibold rounded-lg transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 order-1 sm:order-2"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>{t("buttons.submitting")}</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <span>{t("buttons.submit")}</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                </div>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

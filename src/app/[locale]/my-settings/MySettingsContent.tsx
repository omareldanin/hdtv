"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";

type TabType = "personal" | "skills" | "knowmore";

export default function MySettingsContent() {
  const [activeTab, setActiveTab] = useState<TabType>("personal");
  const t = useTranslations("settings");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: "personal", label: t("tabs.personalInfo"), icon: "fa-user" },
    { id: "skills", label: t("tabs.skills"), icon: "fa-certificate" },
    { id: "knowmore", label: t("tabs.knowMore"), icon: "fa-graduation-cap" },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? "rtl" : "ltr"}>
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md">
          {/* Header */}
          <div className="border-b border-gray-200 px-6 py-4">
            <h1 className="text-2xl font-bold text-[#066B87]">
              {t("title")}
            </h1>
            <p className="text-gray-600 mt-1">{t("subtitle")}</p>
          </div>

          {/* Tabs Navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-6 py-4 font-medium text-sm transition-colors duration-200 flex items-center gap-2 ${
                    activeTab === tab.id
                      ? "text-[#066B87] border-b-2 border-[#066B87] bg-blue-50"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <i className={`fas ${tab.icon}`}></i>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "personal" && <PersonalInfoTab />}
            {activeTab === "skills" && <SkillsTab />}
            {activeTab === "knowmore" && <KnowMoreTab />}
          </div>
        </div>
      </div>
    </div>
  );
}

function KnowMoreTab() {
  const t = useTranslations("settings.knowMore");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const [educationEntries, setEducationEntries] = useState([
    { id: 1, degree: "", institution: "", year: "", description: "" }
  ]);

  const [experienceEntries, setExperienceEntries] = useState([
    { id: 1, position: "", company: "", startYear: "", endYear: "", description: "" }
  ]);

  const addEducationEntry = () => {
    const newId = Math.max(...educationEntries.map(e => e.id)) + 1;
    setEducationEntries([...educationEntries, { id: newId, degree: "", institution: "", year: "", description: "" }]);
  };

  const removeEducationEntry = (id: number) => {
    if (educationEntries.length > 1) {
      setEducationEntries(educationEntries.filter(e => e.id !== id));
    }
  };

  const updateEducationEntry = (id: number, field: string, value: string) => {
    setEducationEntries(educationEntries.map(e => 
      e.id === id ? { ...e, [field]: value } : e
    ));
  };

  const addExperienceEntry = () => {
    const newId = Math.max(...experienceEntries.map(e => e.id)) + 1;
    setExperienceEntries([...experienceEntries, { id: newId, position: "", company: "", startYear: "", endYear: "", description: "" }]);
  };

  const removeExperienceEntry = (id: number) => {
    if (experienceEntries.length > 1) {
      setExperienceEntries(experienceEntries.filter(e => e.id !== id));
    }
  };

  const updateExperienceEntry = (id: number, field: string, value: string) => {
    setExperienceEntries(experienceEntries.map(e => 
      e.id === id ? { ...e, [field]: value } : e
    ));
  };

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          {t("title")}
        </h2>
        <p className="text-gray-600">{t("description")}</p>
      </div>

      {/* Education Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <i className="fas fa-graduation-cap text-[#066B87]"></i>
            {t("education.title")}
          </h3>
          <button
            onClick={addEducationEntry}
            className="bg-[#066B87] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#055770] transition-colors flex items-center gap-2"
          >
            <i className="fas fa-plus"></i>
            {t("education.addNew")}
          </button>
        </div>

        <div className="space-y-6">
          {educationEntries.map((entry) => (
            <div key={entry.id} className="bg-gray-50 rounded-lg p-6 relative">
              {educationEntries.length > 1 && (
                <button
                  onClick={() => removeEducationEntry(entry.id)}
                  className="absolute top-4 right-4 text-red-500 hover:text-red-700 transition-colors"
                >
                  <i className="fas fa-trash"></i>
                </button>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("education.degree")}
                  </label>
                  <input
                    type="text"
                    value={entry.degree}
                    onChange={(e) => updateEducationEntry(entry.id, "degree", e.target.value)}
                    placeholder={t("education.degreePlaceholder")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
                    dir={isRTL ? "rtl" : "ltr"}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("education.institution")}
                  </label>
                  <input
                    type="text"
                    value={entry.institution}
                    onChange={(e) => updateEducationEntry(entry.id, "institution", e.target.value)}
                    placeholder={t("education.institutionPlaceholder")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
                    dir={isRTL ? "rtl" : "ltr"}
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t("education.year")}
                </label>
                <input
                  type="text"
                  value={entry.year}
                  onChange={(e) => updateEducationEntry(entry.id, "year", e.target.value)}
                  placeholder={t("education.yearPlaceholder")}
                  className="w-full md:w-1/3 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
                  dir="ltr"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t("education.description")}
                </label>
                <textarea
                  value={entry.description}
                  onChange={(e) => updateEducationEntry(entry.id, "description", e.target.value)}
                  placeholder={t("education.descriptionPlaceholder")}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
                  dir={isRTL ? "rtl" : "ltr"}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <i className="fas fa-briefcase text-[#066B87]"></i>
            {t("experience.title")}
          </h3>
          <button
            onClick={addExperienceEntry}
            className="bg-[#066B87] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#055770] transition-colors flex items-center gap-2"
          >
            <i className="fas fa-plus"></i>
            {t("experience.addNew")}
          </button>
        </div>

        <div className="space-y-6">
          {experienceEntries.map((entry) => (
            <div key={entry.id} className="bg-gray-50 rounded-lg p-6 relative">
              {experienceEntries.length > 1 && (
                <button
                  onClick={() => removeExperienceEntry(entry.id)}
                  className="absolute top-4 right-4 text-red-500 hover:text-red-700 transition-colors"
                >
                  <i className="fas fa-trash"></i>
                </button>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("experience.position")}
                  </label>
                  <input
                    type="text"
                    value={entry.position}
                    onChange={(e) => updateExperienceEntry(entry.id, "position", e.target.value)}
                    placeholder={t("experience.positionPlaceholder")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
                    dir={isRTL ? "rtl" : "ltr"}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("experience.company")}
                  </label>
                  <input
                    type="text"
                    value={entry.company}
                    onChange={(e) => updateExperienceEntry(entry.id, "company", e.target.value)}
                    placeholder={t("experience.companyPlaceholder")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
                    dir={isRTL ? "rtl" : "ltr"}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("experience.startYear")}
                  </label>
                  <input
                    type="text"
                    value={entry.startYear}
                    onChange={(e) => updateExperienceEntry(entry.id, "startYear", e.target.value)}
                    placeholder={t("experience.startYearPlaceholder")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("experience.endYear")}
                  </label>
                  <input
                    type="text"
                    value={entry.endYear}
                    onChange={(e) => updateExperienceEntry(entry.id, "endYear", e.target.value)}
                    placeholder={t("experience.endYearPlaceholder")}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
                    dir="ltr"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t("experience.description")}
                </label>
                <textarea
                  value={entry.description}
                  onChange={(e) => updateExperienceEntry(entry.id, "description", e.target.value)}
                  placeholder={t("experience.descriptionPlaceholder")}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
                  dir={isRTL ? "rtl" : "ltr"}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-6">
        <button
          type="button"
          className="bg-[#D7B13A] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#c19e31] transition-colors"
        >
          {t("saveInfo")}
        </button>
        <button
          type="button"
          className="bg-red-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-600 transition-colors"
        >
          {t("cancel")}
        </button>
      </div>
    </div>
  );
}

function PersonalInfoTab() {
  const t = useTranslations("settings.personal");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const [formData, setFormData] = useState({
    name: "Muayed Mulh Qassam Barakat",
    email: "Muayed.Barakat@assar.com",
    password: "OI5323k6Sl",
    birthDate: "",
    phone: "",
    timezone: "Asia/Dubai",
    country: "United Arab Emirates",
    notificationSettings: {
      emailNotifications: true,
      browserNotifications: true,
      personalFileDownload: true,
    },
  });

  const handleChange = (field: string, value: string | boolean) => {
    if (field.startsWith("notificationSettings.")) {
      const subField = field.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        notificationSettings: {
          ...prev.notificationSettings,
          [subField]: value,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
  };

  return (
    <div className="max-w-2xl">
      <form className="space-y-6">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("name")}
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87] bg-gray-100"
            dir={isRTL ? "rtl" : "ltr"}
          />
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("email")}
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87] bg-gray-100"
            dir="ltr"
          />
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("password")}
          </label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87] bg-gray-100"
            dir="ltr"
          />
        </div>

        {/* Birth Date Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("birthDate")}
          </label>
          <input
            type="date"
            value={formData.birthDate}
            onChange={(e) => handleChange("birthDate", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
          />
        </div>

        {/* Phone Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("phone")}
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="015323k6Sl"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
            dir="ltr"
          />
        </div>

        {/* Language Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("language")}
          </label>
          <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]">
            <option value="ar">{t("languageOptions.arabic")}</option>
            <option value="en">{t("languageOptions.english")}</option>
          </select>
        </div>

        {/* Timezone Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("timezone")}
          </label>
          <select
            value={formData.timezone}
            onChange={(e) => handleChange("timezone", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
          >
            <option value="Asia/Dubai">Asia/Dubai</option>
            <option value="Asia/Riyadh">Asia/Riyadh</option>
            <option value="Africa/Cairo">Africa/Cairo</option>
          </select>
        </div>

        {/* Country Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("country")}
          </label>
          <select
            value={formData.country}
            onChange={(e) => handleChange("country", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#066B87] focus:border-[#066B87]"
          >
            <option value="United Arab Emirates">{t("countryOptions.uae")}</option>
            <option value="Saudi Arabia">{t("countryOptions.saudi")}</option>
            <option value="Egypt">{t("countryOptions.egypt")}</option>
          </select>
        </div>

        {/* Notification Settings */}
        <div className="border-t pt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t("notificationSettings.title")}
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">
                {t("notificationSettings.emailNotifications")}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.notificationSettings.emailNotifications}
                  onChange={(e) =>
                    handleChange("notificationSettings.emailNotifications", e.target.checked)
                  }
                  className="sr-only"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">
                {t("notificationSettings.browserNotifications")}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.notificationSettings.browserNotifications}
                  onChange={(e) =>
                    handleChange("notificationSettings.browserNotifications", e.target.checked)
                  }
                  className="sr-only"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">
                {t("notificationSettings.personalFileDownload")}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.notificationSettings.personalFileDownload}
                  onChange={(e) =>
                    handleChange("notificationSettings.personalFileDownload", e.target.checked)
                  }
                  className="sr-only"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-6">
          <button
            type="submit"
            className="bg-[#D7B13A] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#c19e31] transition-colors"
          >
            {t("save")}
          </button>
          <button
            type="button"
            className="bg-red-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-600 transition-colors"
          >
            {t("cancel")}
          </button>
        </div>
      </form>
    </div>
  );
}

function SkillsTab() {
  const t = useTranslations("settings.skills");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const skillCategories = [
    {
      id: "media",
      name: t("categories.media"),
      skills: [
        t("skills.media.design"),
        t("skills.media.photography"),
        t("skills.media.videoEditing"),
        t("skills.media.journalism"),
      ],
    },
    {
      id: "marketing",
      name: t("categories.marketing"),
      skills: [
        t("skills.marketing.digitalMarketing"),
        t("skills.marketing.socialMedia"),
        t("skills.marketing.contentMarketing"),
        t("skills.marketing.seo"),
      ],
    },
    {
      id: "education",
      name: t("categories.education"),
      skills: [
        t("skills.education.teaching"),
        t("skills.education.training"),
        t("skills.education.curriculum"),
        t("skills.education.assessment"),
      ],
    },
    {
      id: "technology",
      name: t("categories.technology"),
      skills: [
        t("skills.technology.programming"),
        t("skills.technology.webDevelopment"),
        t("skills.technology.dataAnalysis"),
        t("skills.technology.cybersecurity"),
      ],
    },
    {
      id: "law",
      name: t("categories.law"),
      skills: [
        t("skills.law.corporateLaw"),
        t("skills.law.contracts"),
        t("skills.law.litigation"),
        t("skills.law.compliance"),
      ],
    },
    {
      id: "leadership",
      name: t("categories.leadership"),
      skills: [
        t("skills.leadership.teamManagement"),
        t("skills.leadership.projectManagement"),
        t("skills.leadership.strategicPlanning"),
        t("skills.leadership.changeManagement"),
      ],
    },
  ];

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          {t("title")}
        </h2>
        <p className="text-gray-600">{t("description")}</p>
      </div>

      <div className="space-y-8">
        {skillCategories.map((category) => (
          <div key={category.id} className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
              <i className="fas fa-tag text-[#066B87]"></i>
              {category.name}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {category.skills.map((skill) => (
                <button
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className={`text-sm px-4 py-3 rounded-lg border-2 transition-all duration-200 text-center ${
                    selectedSkills.includes(skill)
                      ? "bg-[#066B87] text-white border-[#066B87]"
                      : "bg-white text-gray-700 border-gray-200 hover:border-[#066B87] hover:bg-blue-50"
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Skills Summary */}
      {selectedSkills.length > 0 && (
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t("selectedSkills")} ({selectedSkills.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {selectedSkills.map((skill) => (
              <span
                key={skill}
                className="bg-[#066B87] text-white px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {skill}
                <button
                  onClick={() => toggleSkill(skill)}
                  className="text-white hover:text-gray-200"
                >
                  <i className="fas fa-times"></i>
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4 pt-6">
        <button
          type="button"
          className="bg-[#D7B13A] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#c19e31] transition-colors"
        >
          {t("saveSkills")}
        </button>
        <button
          type="button"
          className="bg-red-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-600 transition-colors"
        >
          {t("cancel")}
        </button>
      </div>
    </div>
  );
}
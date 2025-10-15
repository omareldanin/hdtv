import { Metadata } from "next";
import MySettingsContent from "./MySettingsContent";

export const metadata: Metadata = {
  title: "إعداداتي | My Settings - HDTCON",
  description: "إدارة الإعدادات الشخصية وتحديث معلومات الملف الشخصي",
};

export default function MySettingsPage() {
  return <MySettingsContent />;
}
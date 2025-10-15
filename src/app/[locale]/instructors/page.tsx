import HeroSection from "@/components/HeroSection";
import InstructorsListClient from "./InstructorsListClient";
import Footer from "@/components/Footer";

export default async function InstructorsPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const isRTL = locale === "ar";

  return (
    <div className="min-h-screen overflow-x-hidden">
      <HeroSection
        title={isRTL ? "أفضل المحاضرين" : "Best Instructors"}
        imageSrc="/images/home.png"
        imageAlt="Instructors"
      />

      {/* The interactive part */}
      <InstructorsListClient locale={locale} isRTL={isRTL} />

      <Footer />
    </div>
  );
}

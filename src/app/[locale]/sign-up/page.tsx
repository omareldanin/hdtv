import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import SignUpForm from "@/components/SignUpForm";

type Props = {
  params: { locale: string };
};

export async function generateMetadata({
  params: { locale },
}: Omit<Props, "children">) {
  const t = await getTranslations({ locale, namespace: "signup" });

  return {
    title: t("title"),
  };
}

export default async function SignUp({ params: { locale } }: Props) {
  setRequestLocale(locale);
  
  return <SignUpForm locale={locale} />;
}
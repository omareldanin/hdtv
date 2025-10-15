import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import SignInForm from "@/components/SignInForm";

type Props = {
  params: { locale: string };
};

export async function generateMetadata({
  params: { locale },
}: Omit<Props, "children">) {
  const t = await getTranslations({ locale, namespace: "signin" });

  return {
    title: t("title"),
  };
}

export default async function SignIn({ params: { locale } }: Props) {
  setRequestLocale(locale);
  
  return <SignInForm locale={locale} />;
}
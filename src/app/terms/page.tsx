import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { getLocale } from "@/i18n/server";
import { TERMS_OF_SERVICE } from "@/lib/legal-content";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: TERMS_OF_SERVICE[locale].title,
    description:
      locale === "fr"
        ? "Conditions d'utilisation de la plateforme de récompenses Referrago."
        : "Terms governing the use of the Referrago rewards platform.",
  };
}

export default async function TermsPage() {
  const locale = await getLocale();
  return <LegalPage doc={TERMS_OF_SERVICE[locale]} locale={locale} />;
}

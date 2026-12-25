import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { getLocale } from "@/i18n/server";
import { PRIVACY_POLICY } from "@/lib/legal-content";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: PRIVACY_POLICY[locale].title,
    description:
      locale === "fr"
        ? "Comment Referrago collecte, utilise et protège vos données personnelles."
        : "How Referrago collects, uses, and protects your personal data.",
  };
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  return <LegalPage doc={PRIVACY_POLICY[locale]} locale={locale} />;
}

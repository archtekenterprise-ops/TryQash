import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import type { Locale } from "@/i18n/config";
import type { LegalDocument } from "@/lib/legal-content";

const UI_STRINGS: Record<
  Locale,
  {
    lastUpdated: string;
    privacy: string;
    terms: string;
    backHome: string;
    contactPrefix: string;
  }
> = {
  en: {
    lastUpdated: "Last updated",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    backHome: "Back to home",
    contactPrefix: "Questions? Contact us at",
  },
  fr: {
    lastUpdated: "Dernière mise à jour",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    backHome: "Retour à l'accueil",
    contactPrefix: "Des questions ? Contactez-nous à",
  },
};

export function LegalPage({
  doc,
  locale,
}: {
  doc: LegalDocument;
  locale: Locale;
}) {
  const ui = UI_STRINGS[locale];

  return (
    <div className="min-h-dvh bg-surface-page">
      <Container maxWidth="sm" className="py-10 sm:py-16">
        <nav className="flex items-center justify-between text-sm">
          <Link href="/" className="font-semibold text-heading">
            Referrago
          </Link>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-muted hover:text-heading">
              {ui.privacy}
            </Link>
            <Link href="/terms" className="text-muted hover:text-heading">
              {ui.terms}
            </Link>
          </div>
        </nav>

        <Card className="mt-8">
          <h1 className="text-2xl font-semibold tracking-tight text-heading">
            {doc.title}
          </h1>
          <p className="mt-2 text-sm text-subtle">
            {ui.lastUpdated}: {doc.effectiveDate}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-body">{doc.intro}</p>

          <div className="mt-8 space-y-6">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-base font-semibold text-heading">
                  {section.heading}
                </h2>
                <div className="mt-2 space-y-2">
                  {section.paragraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-sm leading-relaxed text-body"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-8 border-t border-surface pt-4 text-sm text-muted">
            {ui.contactPrefix}{" "}
            <a
              href="mailto:support@referrago.com"
              className="text-heading underline"
            >
              support@referrago.com
            </a>
          </p>
        </Card>

        <p className="mt-6 text-center text-sm">
          <Link href="/" className="text-muted hover:text-heading">
            {ui.backHome}
          </Link>
        </p>
      </Container>
    </div>
  );
}

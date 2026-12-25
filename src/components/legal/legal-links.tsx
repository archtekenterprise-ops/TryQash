"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n/context";

/** Footer links to the public legal pages. Rendered on auth and landing pages. */
export function LegalLinks() {
  const t = useTranslation();

  return (
    <nav
      aria-label="Legal"
      className="flex items-center justify-center gap-1 text-xs text-subtle"
    >
      <Link href="/privacy" className="hover:text-heading hover:underline">
        {t("legal.privacyLink")}
      </Link>
      <span aria-hidden="true">·</span>
      <Link href="/terms" className="hover:text-heading hover:underline">
        {t("legal.termsLink")}
      </Link>
    </nav>
  );
}

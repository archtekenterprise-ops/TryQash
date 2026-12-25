import type { Locale } from "@/i18n/config";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  title: string;
  effectiveDate: string;
  intro: string;
  sections: LegalSection[];
}

export const PRIVACY_POLICY: Record<Locale, LegalDocument> = {
  en: {
    title: "Privacy Policy",
    effectiveDate: "December 25, 2026",
    intro:
      "Referrago (\"we\", \"us\", \"our\") operates the Referrago website and mobile services (the \"Service\"). This Privacy Policy explains what information we collect, how we use it, and the choices you have.",
    sections: [
      {
        heading: "1. Information we collect",
        paragraphs: [
          "Account data: email address, username, country, and password (stored only as a secure hash).",
          "Payment data: activation payment amount, currency, provider reference, and transaction status processed through our payment provider SasPay. We never see or store your mobile money PIN or full payment credentials.",
          "Activity data: referrals, survey and offerwall participation, earnings, and reward redemptions.",
          "Technical data: IP address, browser type, device information, and cookies needed to keep you signed in and remember your language preference.",
        ],
      },
      {
        heading: "2. How we use your information",
        paragraphs: [
          "To create and secure your account, verify your email, and activate paid accounts.",
          "To calculate and credit rewards from referrals, surveys, and offerwalls, and to process reward redemptions.",
          "To prevent fraud, abuse, and duplicate accounts.",
          "To comply with legal, tax, and accounting obligations.",
        ],
      },
      {
        heading: "3. Third-party services",
        paragraphs: [
          "We share data only with providers required to operate the Service: SasPay (payment processing), offerwall and survey partners (reward tracking), Supabase (authentication and database hosting), and Vercel (web hosting). Each provider processes data under its own privacy policy.",
          "We do not sell your personal data to third parties.",
        ],
      },
      {
        heading: "4. Cookies",
        paragraphs: [
          "We use essential cookies for authentication sessions and a preference cookie for your chosen language. We do not use advertising trackers.",
        ],
      },
      {
        heading: "5. Data retention and security",
        paragraphs: [
          "We keep your data for as long as your account is active and as required by law. Payment records are retained for accounting and dispute purposes. We apply reasonable technical and organizational measures to protect your data, though no system is 100% secure.",
        ],
      },
      {
        heading: "6. Your rights",
        paragraphs: [
          "You may request access to, correction of, or deletion of your personal data by contacting us at support@referrago.com. Deleting your account removes your profile and personal data, except records we must keep for legal or accounting reasons.",
        ],
      },
      {
        heading: "7. Children's privacy",
        paragraphs: [
          "The Service is not directed at children under 18. We do not knowingly collect data from minors.",
        ],
      },
      {
        heading: "8. Changes to this policy",
        paragraphs: [
          "We may update this policy from time to time. Material changes will be announced on the Service or by email. The effective date above reflects the latest revision.",
        ],
      },
      {
        heading: "9. Contact",
        paragraphs: [
          "Questions about this policy or your data: support@referrago.com.",
        ],
      },
    ],
  },
  fr: {
    title: "Politique de confidentialité",
    effectiveDate: "25 décembre 2026",
    intro:
      "Referrago (« nous », « notre ») exploite le site web et les services mobiles Referrago (le « Service »). Cette politique de confidentialité explique quelles informations nous collectons, comment nous les utilisons et les choix dont vous disposez.",
    sections: [
      {
        heading: "1. Informations que nous collectons",
        paragraphs: [
          "Données de compte : adresse e-mail, nom d'utilisateur, pays et mot de passe (conservé uniquement sous forme de hachage sécurisé).",
          "Données de paiement : montant, devise, référence fournisseur et statut de la transaction d'activation, traités via notre prestataire de paiement SasPay. Nous ne voyons ni ne stockons votre code PIN Mobile Money ni vos identifiants de paiement complets.",
          "Données d'activité : parrainages, participation aux sondages et offerwalls, gains et échanges de récompenses.",
          "Données techniques : adresse IP, type de navigateur, informations sur l'appareil et cookies nécessaires au maintien de votre session et à votre préférence de langue.",
        ],
      },
      {
        heading: "2. Comment nous utilisons vos informations",
        paragraphs: [
          "Pour créer et sécuriser votre compte, vérifier votre e-mail et activer les comptes payants.",
          "Pour calculer et créditer les récompenses issues des parrainages, sondages et offerwalls, et traiter les échanges de récompenses.",
          "Pour prévenir la fraude, les abus et les comptes en double.",
          "Pour respecter nos obligations légales, fiscales et comptables.",
        ],
      },
      {
        heading: "3. Services tiers",
        paragraphs: [
          "Nous ne partageons des données qu'avec les prestataires nécessaires au fonctionnement du Service : SasPay (paiement), partenaires d'offerwalls et de sondages (suivi des récompenses), Supabase (authentification et hébergement de la base de données) et Vercel (hébergement web). Chaque prestataire traite les données selon sa propre politique de confidentialité.",
          "Nous ne vendons pas vos données personnelles à des tiers.",
        ],
      },
      {
        heading: "4. Cookies",
        paragraphs: [
          "Nous utilisons des cookies essentiels pour les sessions d'authentification et un cookie de préférence pour la langue choisie. Nous n'utilisons pas de traceurs publicitaires.",
        ],
      },
      {
        heading: "5. Conservation et sécurité des données",
        paragraphs: [
          "Nous conservons vos données tant que votre compte est actif et pendant la durée requise par la loi. Les enregistrements de paiement sont conservés à des fins comptables et de litige. Nous appliquons des mesures techniques et organisationnelles raisonnables pour protéger vos données, sans qu'aucun système ne soit infaillible.",
        ],
      },
      {
        heading: "6. Vos droits",
        paragraphs: [
          "Vous pouvez demander l'accès, la rectification ou la suppression de vos données personnelles en nous contactant à support@referrago.com. La suppression de votre compte retire votre profil et vos données personnelles, sauf les enregistrements que nous devons conserver pour des raisons légales ou comptables.",
        ],
      },
      {
        heading: "7. Vie privée des enfants",
        paragraphs: [
          "Le Service ne s'adresse pas aux moins de 18 ans. Nous ne collectons pas sciemment de données de mineurs.",
        ],
      },
      {
        heading: "8. Modifications de cette politique",
        paragraphs: [
          "Nous pouvons mettre à jour cette politique de temps à autre. Les changements importants seront annoncés sur le Service ou par e-mail. La date d'entrée en vigueur ci-dessus correspond à la dernière révision.",
        ],
      },
      {
        heading: "9. Contact",
        paragraphs: ["Questions sur cette politique ou vos données : support@referrago.com."],
      },
    ],
  },
};

export const TERMS_OF_SERVICE: Record<Locale, LegalDocument> = {
  en: {
    title: "Terms of Service",
    effectiveDate: "December 25, 2026",
    intro:
      "These Terms of Service govern your access to and use of Referrago. By creating an account or using the Service, you agree to these terms. If you do not agree, do not use the Service.",
    sections: [
      {
        heading: "1. The Service",
        paragraphs: [
          "Referrago is a rewards platform. Users earn rewards through referrals, surveys, offerwalls, and other activities offered on the platform, and can redeem those rewards according to the options shown in the Service.",
          "Access to the platform requires an activated account. Activation is a one-time paid step processed securely through our payment partner SasPay (mobile money or card).",
        ],
      },
      {
        heading: "2. Accounts",
        paragraphs: [
          "You must provide accurate registration information and keep your credentials confidential. You are responsible for all activity under your account.",
          "One person may hold only one account. We may suspend or ban accounts involved in fraud, abuse, or violation of these terms.",
        ],
      },
      {
        heading: "3. Earning and redeeming rewards",
        paragraphs: [
          "Rewards are credited only after the corresponding activity is confirmed by the relevant partner or by our systems. We may delay, reverse, or refuse credits that appear fraudulent or that violate partner rules.",
          "Reward values, availability, and redemption options can change at any time. Redemption requests are processed manually or automatically depending on the method and may require identity verification.",
        ],
      },
      {
        heading: "4. Payments and activation fees",
        paragraphs: [
          "Activation fees are displayed before payment and are processed by SasPay in the local currency. Fees are generally non-refundable once the activation is completed, except where required by law.",
          "We are not responsible for delays caused by mobile money operators or payment networks.",
        ],
      },
      {
        heading: "5. Acceptable use",
        paragraphs: [
          "You agree not to: create multiple accounts to farm rewards; use bots or automated tools; falsify referrals or activity; attempt to exploit the reward system; or use the Service for any unlawful purpose.",
        ],
      },
      {
        heading: "6. Intellectual property",
        paragraphs: [
          "The Service, its design, logo, and content are owned by Referrago or its licensors. You may not copy or reuse them without written permission.",
        ],
      },
      {
        heading: "7. Third-party services",
        paragraphs: [
          "Surveys, offerwalls, and payment flows are provided by third parties. Their own terms apply to those interactions, and we are not responsible for their content or availability.",
        ],
      },
      {
        heading: "8. Disclaimers and limitation of liability",
        paragraphs: [
          "The Service is provided \"as is\" without warranties of any kind. To the maximum extent permitted by law, Referrago is not liable for indirect or consequential damages, lost rewards, or service interruptions.",
        ],
      },
      {
        heading: "9. Termination",
        paragraphs: [
          "We may suspend or terminate your access at any time for violation of these terms. You may stop using the Service at any time; accrued but unredeemed rewards may be forfeited on account closure.",
        ],
      },
      {
        heading: "10. Changes and contact",
        paragraphs: [
          "We may update these terms; continued use of the Service after changes constitutes acceptance. Questions: support@referrago.com.",
        ],
      },
    ],
  },
  fr: {
    title: "Conditions d'utilisation",
    effectiveDate: "25 décembre 2026",
    intro:
      "Les présentes conditions d'utilisation régissent votre accès à Referrago et votre utilisation du Service. En créant un compte ou en utilisant le Service, vous acceptez ces conditions. Si vous n'êtes pas d'accord, n'utilisez pas le Service.",
    sections: [
      {
        heading: "1. Le Service",
        paragraphs: [
          "Referrago est une plateforme de récompenses. Les utilisateurs gagnent des récompenses via les parrainages, sondages, offerwalls et autres activités proposées sur la plateforme, et peuvent les échanger selon les options affichées dans le Service.",
          "L'accès à la plateforme nécessite un compte activé. L'activation est une étape payante unique, traitée de manière sécurisée via notre partenaire de paiement SasPay (Mobile Money ou carte).",
        ],
      },
      {
        heading: "2. Comptes",
        paragraphs: [
          "Vous devez fournir des informations d'inscription exactes et garder vos identifiants confidentiels. Vous êtes responsable de toute activité effectuée depuis votre compte.",
          "Une même personne ne peut détenir qu'un seul compte. Nous pouvons suspendre ou bannir les comptes impliqués dans la fraude, les abus ou la violation de ces conditions.",
        ],
      },
      {
        heading: "3. Gains et échanges de récompenses",
        paragraphs: [
          "Les récompenses ne sont créditées qu'après confirmation de l'activité correspondante par le partenaire concerné ou par nos systèmes. Nous pouvons retarder, annuler ou refuser des crédits frauduleux ou contraires aux règles des partenaires.",
          "Les valeurs, disponibilités et options d'échange des récompenses peuvent changer à tout moment. Les demandes d'échange sont traitées manuellement ou automatiquement selon la méthode et peuvent nécessiter une vérification d'identité.",
        ],
      },
      {
        heading: "4. Paiements et frais d'activation",
        paragraphs: [
          "Les frais d'activation sont affichés avant le paiement et traités par SasPay dans la devise locale. Les frais sont généralement non remboursables une fois l'activation effectuée, sauf lorsque la loi l'exige.",
          "Nous ne sommes pas responsables des retards causés par les opérateurs Mobile Money ou les réseaux de paiement.",
        ],
      },
      {
        heading: "5. Utilisation acceptable",
        paragraphs: [
          "Vous vous engagez à ne pas : créer plusieurs comptes pour accumuler des récompenses ; utiliser des bots ou outils automatisés ; falsifier des parrainages ou activités ; tenter d'exploiter le système de récompenses ; ou utiliser le Service à des fins illégales.",
        ],
      },
      {
        heading: "6. Propriété intellectuelle",
        paragraphs: [
          "Le Service, son design, son logo et son contenu appartiennent à Referrago ou à ses concédants. Vous ne pouvez pas les copier ou les réutiliser sans autorisation écrite.",
        ],
      },
      {
        heading: "7. Services tiers",
        paragraphs: [
          "Les sondages, offerwalls et flux de paiement sont fournis par des tiers. Leurs propres conditions s'appliquent à ces interactions et nous ne sommes pas responsables de leur contenu ou de leur disponibilité.",
        ],
      },
      {
        heading: "8. Exclusions et limitation de responsabilité",
        paragraphs: [
          "Le Service est fourni « en l'état » sans garantie d'aucune sorte. Dans toute la mesure permise par la loi, Referrago n'est pas responsable des dommages indirects, des pertes de récompenses ou des interruptions de service.",
        ],
      },
      {
        heading: "9. Résiliation",
        paragraphs: [
          "Nous pouvons suspendre ou résilier votre accès à tout moment en cas de violation de ces conditions. Vous pouvez cesser d'utiliser le Service à tout moment ; les récompenses acquises mais non échangées peuvent être perdues à la fermeture du compte.",
        ],
      },
      {
        heading: "10. Modifications et contact",
        paragraphs: [
          "Nous pouvons mettre à jour ces conditions ; la poursuite de l'utilisation du Service après modification vaut acceptation. Questions : support@referrago.com.",
        ],
      },
    ],
  },
};

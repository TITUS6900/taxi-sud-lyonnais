import type { Metadata } from "next";
import { Phone, Mail, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales de NKAR PRESTIGE, taxi Sud Lyonnais. SIREN, coordonnées et informations réglementaires du site.",
  alternates: { canonical: `${SITE.url}/mentions-legales` },
};

type Item = { label: string; value: string };

function InfoBlock({ title, items }: { title: string; items: Item[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      <dl className="mt-4 space-y-3">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
            <dt className="min-w-48 shrink-0 text-sm font-semibold text-slate-500">
              {item.label}
            </dt>
            <dd className="text-sm text-slate-800">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function MentionsLegalesPage() {
  const { legal, address } = SITE;

  return (
    <div className="bg-slate-50">
      <div className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            Informations réglementaires
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Mentions légales
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Conformément aux dispositions des articles 6-III et 19 de la Loi
            n°2004-575 du 21 juin 2004 pour la Confiance dans l&apos;Économie
            Numérique (LCEN), il est porté à la connaissance des utilisateurs
            et visiteurs du site {SITE.domain} les présentes mentions
            légales.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
        <InfoBlock
          title="Éditeur du site"
          items={[
            { label: "Raison sociale", value: legal.raisonSociale },
            { label: "SIREN", value: legal.siren },
            {
              label: "Adresse du siège social",
              value: `${address.street}, ${address.postalCode} ${address.city}`,
            },
            { label: "Directeur de la publication", value: legal.directeurPublication },
            { label: "Téléphone", value: SITE.phoneDisplay },
            { label: "E-mail", value: SITE.email },
          ]}
        />

        <InfoBlock
          title="Activité réglementée"
          items={[
            { label: "Activité", value: legal.activite },
            { label: "Zone d'intervention", value: `Sud Lyonnais, département du ${legal.departement}` },
          ]}
        />

        <InfoBlock
          title="Tarification"
          items={[{ label: "Modalités", value: legal.tarification }]}
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Hébergement du site
          </h2>
          <p className="mt-3 text-sm text-slate-700">
            Le site {SITE.domain} est hébergé par un prestataire
            d&apos;hébergement web professionnel garantissant la
            disponibilité et la sécurité des données. Les coordonnées
            complètes de l&apos;hébergeur sont disponibles sur simple demande
            auprès de l&apos;éditeur du site.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Propriété intellectuelle
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            L&apos;ensemble du contenu du site {SITE.domain} (textes, logo,
            pictogrammes, structure, mise en page) est la propriété exclusive
            de {legal.raisonSociale}, sauf mention contraire. Toute
            reproduction, représentation, modification ou adaptation totale
            ou partielle est interdite sans autorisation écrite préalable.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Données personnelles
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Les informations transmises via le formulaire d&apos;estimation
            ou les échanges téléphoniques / WhatsApp sont utilisées
            exclusivement pour le traitement des demandes de réservation.
            Conformément au Règlement Général sur la Protection des Données
            (RGPD) et à la loi Informatique et Libertés, vous disposez
            d&apos;un droit d&apos;accès, de rectification et de suppression
            de vos données en écrivant à {SITE.email}.
          </p>
        </div>

        <div className="grid gap-4 rounded-2xl bg-brand-600 p-6 text-white sm:grid-cols-2">
          <a href={SITE.telUrl} className="flex items-center gap-3">
            <Phone className="h-5 w-5" />
            <span className="font-semibold">{SITE.phoneDisplay}</span>
          </a>
          <a href={SITE.mailtoUrl} className="flex items-center gap-3">
            <Mail className="h-5 w-5" />
            <span className="font-semibold">{SITE.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

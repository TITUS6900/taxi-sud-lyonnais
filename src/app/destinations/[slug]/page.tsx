import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Clock,
  Milestone,
  Phone,
  MessageCircle,
  Car,
  Users,
  ChevronRight,
} from "lucide-react";
import { SITE } from "@/lib/constants";
import { HUB_LABELS, destinations, getDestinationBySlug } from "@/lib/destinations";
import { buildDestinationTitle, buildDestinationDescription } from "@/lib/seo";
import QuickBooking from "@/components/QuickBooking";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) return {};

  const title = buildDestinationTitle(destination.commune, destination.hub);
  const description = buildDestinationDescription(
    destination.hub,
    destination.commune,
    destination.distanceKm,
    destination.autoroute
  );

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `${SITE.url}/destinations/${destination.slug}` },
    openGraph: {
      title,
      description,
      images: [{ url: `${SITE.url}${SITE.ogImage}`, width: 1200, height: 630 }],
    },
  };
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  const autresCommunes = destinations
    .filter((d) => d.hub === destination.hub && d.slug !== destination.slug)
    .slice(0, 6);

  const autreHub = destinations.find(
    (d) => d.commune === destination.commune && d.hub !== destination.hub
  );

  const faq = [
    {
      question: `Où se situe le point de rendez-vous à ${destination.hubNom} ?`,
      answer:
        destination.hub === "aeroport"
          ? `Votre chauffeur vous attend en zone Arrivées, au terminal correspondant à votre vol, avec une pancarte à votre nom. Le vol est suivi en temps réel : en cas de retard, l'heure de prise en charge est automatiquement ajustée sans frais supplémentaire, pour votre trajet vers ${destination.commune}.`
          : `Votre chauffeur vous attend au dépose-minute de la Gare de Lyon-Part-Dieu, ou vient vous chercher directement à ${destination.commune} pour rejoindre la gare avant l'heure de votre train, sans stress de stationnement.`,
    },
    {
      question: "Quel véhicule choisir pour un groupe ou des bagages ?",
      answer: `Pour 1 à 3 passagers avec des bagages standards, la berline premium suffit. Pour une famille ou un petit groupe avec plus de bagages entre ${destination.commune} et ${destination.hubNom}, le van 8 places offre l'espace nécessaire en une seule réservation.`,
    },
    {
      question: "Quels sont les moyens de paiement acceptés à bord ?",
      answer:
        "Le paiement par carte bancaire est accepté à bord, ainsi que les espèces. Une facturation professionnelle (entreprise, comité d'entreprise) est disponible sur demande, avec devis préalable, sans frais cachés et sans engagement de votre part avant confirmation.",
    },
  ];

  const canonicalUrl = `${SITE.url}/destinations/${destination.slug}`;

  const jsonLdTaxiService = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "@id": `${canonicalUrl}#taxiservice`,
    url: canonicalUrl,
    name: `${SITE.name} - ${destination.commune} vers ${destination.hubNom}`,
    description: destination.intro,
    provider: {
      "@type": "LocalBusiness",
      name: SITE.name,
      url: SITE.url,
      telephone: SITE.phoneE164,
      email: SITE.email,
    },
    areaServed: destination.commune,
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const alternativeLabel =
    destination.hub === "aeroport" ? "conduire vous-même" : "prendre votre véhicule";

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdTaxiService) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      <div className="bg-slate-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <Link href="/" className="hover:text-white">Accueil</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/destinations" className="hover:text-white">Destinations</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-slate-300">{destination.commune}</span>
          </nav>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-200">
            {HUB_LABELS[destination.hub]}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Taxi {destination.commune} vers {destination.hubNom}
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">{destination.intro}</p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:max-w-lg">
            <div>
              <Milestone className="h-4 w-4 text-brand-400" />
              <p className="mt-2 text-xl font-extrabold">{destination.distanceKm} km</p>
              <p className="text-xs text-slate-400">Distance</p>
            </div>
            <div>
              <Clock className="h-4 w-4 text-brand-400" />
              <p className="mt-2 text-xl font-extrabold">{destination.dureeTrajet}</p>
              <p className="text-xs text-slate-400">Durée estimée</p>
            </div>
            <div>
              <MapPin className="h-4 w-4 text-brand-400" />
              <p className="mt-2 text-xl font-extrabold">{destination.autoroute}</p>
              <p className="text-xs text-slate-400">Itinéraire</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-2">
          <section>
            <h2 className="text-2xl font-bold text-slate-900">
              Transfert en taxi de {destination.commune} à {destination.hubNom}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              NKAR PRESTIGE assure votre trajet entre {destination.commune} et{" "}
              {destination.hubNom} en environ {destination.dureeTrajet}, sur un
              parcours d&apos;environ {destination.distanceKm} km via{" "}
              {destination.autoroute}. Ce trajet, régulièrement effectué par
              nos chauffeurs, permet un déplacement direct sans détour, avec
              une bonne connaissance des conditions de circulation locales et
              des accès spécifiques à {destination.commune}.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Prise en charge directement à votre domicile, votre bureau ou
              toute autre adresse à {destination.commune}
              {destination.hub === "aeroport"
                ? ", avec suivi de votre vol en temps réel pour adapter l'heure de départ en cas de retard, sans surcoût"
                : ", avec une marge suffisante pour rejoindre le quai avant le départ de votre train"}
              . Le trajet s&apos;effectue sans correspondance ni changement de
              véhicule, pour une arrivée ponctuelle à {destination.hubNom}.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              {destination.hub === "aeroport"
                ? `Cette liaison entre ${destination.commune} et l'aéroport est particulièrement demandée tôt le matin ou en soirée, lorsque les transports en commun sont moins fréquents. Que vous partiez en voyage d'affaires ou en congés, réserver votre taxi à l'avance vous garantit une prise en charge fiable, sans dépendre des disponibilités de dernière minute.`
                : `Cette liaison entre ${destination.commune} et la Gare de Lyon-Part-Dieu convient aussi bien à un aller ponctuel qu'à un trajet régulier pour vos déplacements professionnels. Nos chauffeurs, habitués aux communes du Sud Lyonnais, anticipent les conditions de circulation aux heures de pointe pour vous garantir un temps de trajet fiable.`}
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold text-slate-900">
              Tarifs et réservation
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Notre tarification s&apos;appuie exclusivement sur le taximètre
              homologué, conformément à l&apos;arrêté préfectoral fixé
              annuellement par le département du Rhône, pour votre trajet
              entre {destination.commune} et {destination.hubNom}. Le tarif
              affiché en fin de course correspond au trajet réellement
              parcouru, que vous réserviez plusieurs jours à l&apos;avance ou
              le jour même.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Aucun supplément n&apos;est appliqué pour les bagages standards,
              quel que soit le véhicule choisi. La réservation se fait par
              téléphone ou WhatsApp, 24h/24 et 7j/7, avec un devis gratuit et
              sans engagement. Le paiement s&apos;effectue par carte bancaire
              ou en espèces à bord, et une facturation professionnelle est
              disponible sur demande pour les entreprises.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold text-slate-900">
              Flotte disponible : Berline ou Van 8 places
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Deux véhicules premium sont disponibles pour votre trajet entre{" "}
              {destination.commune} et {destination.hubNom}, adaptés au
              nombre de passagers et au volume de bagages. Le choix se fait
              au moment de la réservation, selon que vous voyagiez seul,
              en couple ou à plusieurs.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <Car className="h-5 w-5 text-brand-600" />
                <h3 className="mt-3 font-bold text-slate-900">Berline Premium</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {destination.confortBerline}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <Users className="h-5 w-5 text-brand-600" />
                <h3 className="mt-3 font-bold text-slate-900">Van (8 places)</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {destination.confortVan}
                </p>
              </div>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold text-slate-900">
              Pourquoi réserver un taxi plutôt que {alternativeLabel} vers{" "}
              {destination.hubNom} ?
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              <li>
                • <strong>Aucun stationnement à gérer</strong> : pas de
                recherche de place ni de forfait parking à {destination.hubNom},
                notre chauffeur vous dépose directement à l&apos;entrée.
              </li>
              <li>
                • <strong>Trajet direct</strong> : prise en charge à{" "}
                {destination.commune}, dépose jusqu&apos;à destination finale,
                sans correspondance.
              </li>
              <li>
                • <strong>Tarif clair</strong> : taximètre homologué, selon
                l&apos;arrêté préfectoral du Rhône, sans frais cachés ni
                supplément de dernière minute.
              </li>
              <li>
                • <strong>Flexibilité horaire</strong> : départ à
                l&apos;heure qui vous convient, y compris tôt le matin ou
                tard le soir.
              </li>
              <li>
                • <strong>Trajet en groupe</strong> : jusqu&apos;à 8 personnes
                en van, plus pratique qu&apos;un aller-retour en véhicule
                personnel avec dépose et retour.
              </li>
              <li>
                • <strong>Moins de fatigue</strong> : profitez du trajet pour
                vous reposer, relire un dossier ou passer un appel, plutôt
                que de conduire jusqu&apos;à {destination.hubNom}.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold text-slate-900">
              Questions fréquentes sur le trajet {destination.commune} -{" "}
              {destination.hubNom}
            </h2>
            <div className="mt-4 space-y-5">
              {faq.map((item) => (
                <div key={item.question}>
                  <h3 className="font-bold text-slate-900">{item.question}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold text-slate-900">
              Destinations et communes proches de {destination.commune}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              NKAR PRESTIGE dessert également ces autres communes vers{" "}
              {destination.hubNom} :
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {autresCommunes.map((d) => (
                <Link
                  key={d.slug}
                  href={`/destinations/${d.slug}`}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-brand-300 hover:text-brand-700"
                >
                  Taxi {d.commune}
                </Link>
              ))}
              {autreHub && (
                <Link
                  href={`/destinations/${autreHub.slug}`}
                  className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700 hover:border-brand-300"
                >
                  Taxi {autreHub.commune} vers {autreHub.hubNom}
                </Link>
              )}
            </div>
          </section>
        </div>

        <aside className="mt-12 lg:mt-0">
          <div className="lg:sticky lg:top-24">
            <QuickBooking defaultDestination={destination.hubNom} />

            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-bold text-slate-900">Besoin d&apos;une réponse immédiate ?</p>
              <div className="mt-3 flex flex-col gap-2.5">
                <a
                  href={SITE.telUrl}
                  className="flex items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4" />
                  {SITE.phoneDisplay}
                </a>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

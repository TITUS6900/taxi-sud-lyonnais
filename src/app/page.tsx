import Link from "next/link";
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  Clock,
  CreditCard,
  Users,
  Car,
  Star,
  ChevronRight,
  MapPin,
  PlaneTakeoff,
  TrainFront,
} from "lucide-react";
import { SITE } from "@/lib/constants";
import QuickBooking from "@/components/QuickBooking";
import { destinations, HUB_LABELS } from "@/lib/destinations";

const AVANTAGES = [
  {
    icon: ShieldCheck,
    title: "Taxi officiel",
    description: "Transport de personnes réglementé, chauffeur professionnel.",
  },
  {
    icon: Clock,
    title: "Disponible 24h/24, 7j/7",
    description: "Vols de nuit, urgences, départs matinaux : toujours à l'heure.",
  },
  {
    icon: PlaneTakeoff,
    title: "Suivi des vols",
    description: "Horaire d'arrivée surveillé, prise en charge adaptée aux retards.",
  },
  {
    icon: CreditCard,
    title: "Devis clair, sans surprise",
    description: "Tarif au taximètre, selon l'arrêté préfectoral du Rhône.",
  },
];

const FAQ = [
  {
    question: "Comment réserver un taxi dans le Sud Lyonnais ?",
    answer:
      "Par téléphone ou WhatsApp, 24h/24. Indiquez votre commune de départ, votre destination et le nombre de passagers : un devis clair vous est communiqué avant le départ.",
  },
  {
    question: "Quel véhicule choisir pour un groupe ou des bagages ?",
    answer:
      "La berline premium convient à 1 à 3 passagers avec des bagages standards. Pour une famille ou un groupe avec plus de bagages, le van 8 places offre l'espace nécessaire.",
  },
  {
    question: "Le tarif est-il fixe ou calculé au taximètre ?",
    answer:
      "Le tarif est calculé au taximètre homologué, conformément à l'arrêté préfectoral du département du Rhône. Le prix affiché en fin de course correspond au trajet réellement parcouru, sans frais cachés.",
  },
];

function cityHref(slug: string) {
  return `/destinations/${slug}`;
}

function DestLink({ slug, label }: { slug: string; label: string }) {
  return (
    <Link href={cityHref(slug)} className="font-semibold text-brand-700 hover:underline">
      {label}
    </Link>
  );
}

export default function HomePage() {
  const versGare = destinations.filter((d) => d.hub === "gare");
  const versAeroport = destinations.filter((d) => d.hub === "aeroport");

  const find = (commune: string, hub: "gare" | "aeroport") =>
    destinations.find((d) => d.commune === commune && d.hub === hub)!;

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 bg-mesh pb-28 pt-14 sm:pb-36 sm:pt-20">
        <MapBackdrop />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-200">
                <Star className="h-3.5 w-3.5 fill-brand-300 text-brand-300" />
                NKAR PRESTIGE — Taxi Sud Lyonnais
              </div>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Taxi Sud Lyonnais, <span className="text-gradient">confort</span> berline et van
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
                Depuis Corbas, Mions, Communay et les communes voisines,
                rejoignez la Gare de Lyon-Part-Dieu et l&apos;aéroport
                Lyon-Saint-Exupéry avec un taxi ponctuel et discret, pour vos
                trajets particuliers et professionnels.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={SITE.telUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-base font-bold text-white shadow-xl shadow-brand-600/30 transition-transform hover:bg-brand-500 active:scale-95"
                >
                  <Phone className="h-5 w-5" />
                  {SITE.phoneDisplay}
                </a>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-base font-bold text-white backdrop-blur transition-colors hover:bg-white/10 active:scale-95"
                >
                  <MessageCircle className="h-5 w-5 text-emerald-400" />
                  WhatsApp
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                {[
                  ["9", "communes desservies"],
                  ["24/7", "disponibilité"],
                  ["2", "véhicules premium"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="text-2xl font-extrabold text-white">{value}</dt>
                    <dd className="text-xs text-slate-400">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:pl-6">
              <QuickBooking />
            </div>
          </div>
        </div>
      </section>

      {/* ATOUTS (sans titre Hn : rattachés visuellement au hero) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AVANTAGES.map((a) => (
            <div
              key={a.title}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-100 transition-shadow hover:shadow-md"
            >
              <div className="inline-flex rounded-xl bg-brand-50 p-3 text-brand-600">
                <a.icon className="h-5 w-5" />
              </div>
              <p className="mt-4 font-bold text-slate-900">{a.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                {a.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* H2 — FLOTTE */}
      <section id="flotte" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Berline et Van 8 places pour vos déplacements dans le Sud Lyonnais
            </h2>
            <p className="mt-3 text-slate-500">
              Deux véhicules pour vos trajets dans le Sud Lyonnais, du
              déplacement individuel au transport en famille.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:mx-auto sm:max-w-3xl">
            <div className="rounded-3xl bg-slate-950 p-8 text-white">
              <div className="inline-flex rounded-xl bg-white/10 p-3">
                <Car className="h-6 w-6 text-brand-300" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">Berline (1 à 3 passagers)</h3>
              <p className="mt-2 text-slate-300">
                Sièges cuir, climatisation, silence de roulement — idéale pour
                un trajet d&apos;affaires ou un transfert rapide vers la gare
                ou l&apos;aéroport.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                {["Wi-Fi & chargeurs à bord", "Eau minérale offerte", "Suivi de vol en temps réel"].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-brand-400" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <div className="inline-flex rounded-xl bg-brand-50 p-3">
                <Users className="h-6 w-6 text-brand-600" />
              </div>
              <h3 className="mt-5 text-2xl font-bold text-slate-900">Van (jusqu&apos;à 8 passagers)</h3>
              <p className="mt-2 text-slate-600">
                Grand volume de coffre pour les familles et les groupes,
                pratique pour un départ en vacances ou un déplacement
                professionnel à plusieurs.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-600">
                {["Large espace bagages", "Sièges enfants sur demande", "Un seul chauffeur, un seul devis"].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-brand-600" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* H2 — DESTINATIONS */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Taxis au départ du Sud Lyonnais vers la Gare Part-Dieu et l&apos;Aéroport LYS
              </h2>
              <p className="mt-3 max-w-xl text-slate-500">
                Nos trajets les plus demandés, vers les deux hubs de transport
                du Sud Lyonnais.
              </p>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              Toutes les destinations
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <Link
              href="/destinations?hub=aeroport"
              className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <PlaneTakeoff className="h-6 w-6 text-brand-600" />
              <p className="mt-4 font-bold text-slate-900">{HUB_LABELS.aeroport}</p>
              <p className="mt-1.5 text-sm text-slate-500">Transferts vers le terminal, suivi de vol inclus</p>
              <p className="mt-4 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-brand-600">
                {versAeroport.length} trajets
                <ChevronRight className="h-3 w-3" />
              </p>
            </Link>
            <Link
              href="/destinations?hub=gare"
              className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <TrainFront className="h-6 w-6 text-brand-600" />
              <p className="mt-4 font-bold text-slate-900">{HUB_LABELS.gare}</p>
              <p className="mt-1.5 text-sm text-slate-500">Dépose directe en centre-ville, sans correspondance</p>
              <p className="mt-4 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-brand-600">
                {versGare.length} trajets
                <ChevronRight className="h-3 w-3" />
              </p>
            </Link>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Vers l&apos;Aéroport Lyon-Saint-Exupéry
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                Pour un vol tôt le matin ou une arrivée tardive, notre taxi
                vous prend en charge à votre domicile pour rejoindre le
                terminal en toute sérénité. Nous assurons régulièrement ce
                trajet depuis{" "}
                <DestLink slug={find("Corbas", "aeroport").slug} label="Corbas" />,{" "}
                <DestLink slug={find("Simandres", "aeroport").slug} label="Simandres" />,{" "}
                <DestLink slug={find("Toussieu", "aeroport").slug} label="Toussieu" /> et{" "}
                <DestLink slug={find("Saint-Pierre-de-Chandieu", "aeroport").slug} label="Saint-Pierre-de-Chandieu" />
                . Le vol est suivi en temps réel pour ajuster l&apos;horaire
                de prise en charge sans frais supplémentaire.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Vers la Gare de Lyon-Part-Dieu
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                Pour un train à ne pas manquer ou un rendez-vous en
                centre-ville, notre taxi vous dépose directement devant la
                gare, sans recherche de stationnement. Ce trajet est
                fréquemment assuré depuis <DestLink slug={find("Mions", "gare").slug} label="Mions" />,{" "}
                <DestLink slug={find("Chaponnay", "gare").slug} label="Chaponnay" />,{" "}
                <DestLink slug={find("Communay", "gare").slug} label="Communay" /> et{" "}
                <DestLink slug={find("Ternay", "gare").slug} label="Ternay" />. Le
                tarif est calculé au taximètre, selon l&apos;arrêté préfectoral du Rhône.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {destinations.slice(0, 6).map((d) => (
              <Link
                key={d.slug}
                href={`/destinations/${d.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-700"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-500" />
                {d.commune} - {d.hubNom}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* H2 — POURQUOI TAXI */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Pourquoi réserver un taxi plutôt que prendre votre véhicule ?
          </h2>
          <p className="mt-4 leading-relaxed text-slate-300">
            Se rendre soi-même à l&apos;aéroport Lyon-Saint-Exupéry ou à la
            Gare de Lyon-Part-Dieu implique souvent de chercher une place de
            stationnement, de régler un forfait parking coûteux, ou de
            confier son véhicule à un proche pour un aller-retour. Avec un
            taxi, la prise en charge se fait directement à votre domicile ou
            à votre bureau, sans détour ni recherche de stationnement à
            l&apos;arrivée. Le trajet est direct : vous montez à bord une
            seule fois, et votre chauffeur vous dépose exactement à
            l&apos;adresse souhaitée, qu&apos;il s&apos;agisse du terminal de
            l&apos;aéroport ou du parvis de la gare. Pour un départ en
            vacances avec des bagages volumineux ou un déplacement
            professionnel avec plusieurs collègues, notre van 8 places évite
            de multiplier les trajets ou de réserver plusieurs véhicules. Le
            tarif est annoncé avant le départ, sans supplément lié aux
            horaires matinaux, tardifs ou aux jours fériés.
          </p>
        </div>
      </section>

      {/* H2 — GARANTIE TAXI OFFICIEL */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Service réglementé
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Ce que garantit un taxi officiel
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            NKAR PRESTIGE exerce une activité de transport de personnes
            réglementée dans le département du Rhône. Notre tarification
            s&apos;appuie exclusivement sur le taximètre homologué,
            conformément à l&apos;arrêté préfectoral fixé annuellement par le
            département du Rhône, pour tout trajet vers la gare ou
            l&apos;aéroport. Cette transparence tarifaire signifie
            l&apos;absence de frais cachés : le tarif affiché en fin de
            course correspond au trajet réellement parcouru, bagages inclus,
            quel que soit le véhicule choisi. Nos chauffeurs connaissent
            parfaitement les communes du Sud Lyonnais et les meilleurs
            itinéraires vers les deux hubs de transport, pour un trajet
            ponctuel même aux heures de pointe.
          </p>
        </div>
      </section>

      {/* H2 — FAQ */}
      <section id="faq" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Questions fréquentes
          </h2>
          <div className="mt-10 space-y-3">
            {FAQ.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <h3 className="font-semibold text-slate-900">{item.question}</h3>
                  <ChevronRight className="h-4 w-4 shrink-0 text-brand-600 transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* H2 — CTA FINAL */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-slate-950 px-6 py-14 text-white sm:px-12">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Réservez votre taxi
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-100">
              Disponible 24h/24 et 7j/7 pour vos trajets dans le Sud
              Lyonnais.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={SITE.telUrl}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-bold text-brand-700 shadow-xl transition-transform active:scale-95"
              >
                <Phone className="h-5 w-5" />
                {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-base font-bold text-white backdrop-blur transition-colors hover:bg-white/20 active:scale-95"
              >
                <MessageCircle className="h-5 w-5" />
                Discuter sur WhatsApp
              </a>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-2xl rounded-3xl glass p-8">
            <h3 className="text-xl font-bold">Votre trajet en 3 étapes</h3>
            <ol className="mt-6 space-y-5">
              {[
                ["Contactez-nous", "Téléphone ou WhatsApp, 24h/24."],
                ["Recevez votre devis", "Tarif au taximètre, selon l'arrêté préfectoral du Rhône."],
                ["Voyagez sereinement", "Chauffeur ponctuel, prise en charge à l'adresse voulue."],
              ].map(([title, desc], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-bold">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{title}</p>
                    <p className="text-sm text-brand-100">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}

function MapBackdrop() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.15]"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="white" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="800" height="600" fill="url(#grid)" />
      <path
        d="M40 500 C 200 420, 260 380, 340 300 S 520 160, 760 80"
        fill="none"
        stroke="#a78bfa"
        strokeWidth="2.5"
        strokeDasharray="2 10"
        strokeLinecap="round"
      />
      <circle cx="40" cy="500" r="6" fill="#c4b5fd" />
      <circle cx="760" cy="80" r="6" fill="#c4b5fd" />
    </svg>
  );
}

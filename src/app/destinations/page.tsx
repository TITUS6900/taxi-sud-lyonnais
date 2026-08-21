import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, ChevronRight } from "lucide-react";
import { SITE } from "@/lib/constants";
import { HUB_LABELS, HUB_ORDER, destinations, type Hub } from "@/lib/destinations";

export const metadata: Metadata = {
  title: { absolute: "Toutes nos destinations taxi Sud Lyonnais" },
  description:
    "Toutes nos liaisons taxi dans le Sud Lyonnais : Corbas, Mions, Communay, Chaponnay, Ternay, Simandres et communes voisines, vers la gare et l'aéroport.",
  alternates: { canonical: `${SITE.url}/destinations` },
};

export default async function DestinationsPage({
  searchParams,
}: {
  searchParams: Promise<{ hub?: string }>;
}) {
  const params = await searchParams;
  const activeHub = (params.hub as Hub | undefined) ?? null;

  const hubs = activeHub ? HUB_ORDER.filter((h) => h === activeHub) : HUB_ORDER;

  return (
    <div>
      <div className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Nos destinations taxi dans le Sud Lyonnais
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            {destinations.length} trajets desservis entre les communes du Sud
            Lyonnais, la Gare de Lyon-Part-Dieu et l&apos;Aéroport
            Lyon-Saint-Exupéry.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/destinations"
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                !activeHub
                  ? "bg-brand-600 text-white"
                  : "border border-white/15 text-slate-300 hover:bg-white/10"
              }`}
            >
              Toutes ({destinations.length})
            </Link>
            {HUB_ORDER.map((hub) => {
              const count = destinations.filter((d) => d.hub === hub).length;
              return (
                <Link
                  key={hub}
                  href={`/destinations?hub=${hub}`}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    activeHub === hub
                      ? "bg-brand-600 text-white"
                      : "border border-white/15 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {HUB_LABELS[hub]} ({count})
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {hubs.map((hub) => {
          const items = destinations
            .filter((d) => d.hub === hub)
            .sort((a, b) => a.distanceKm - b.distanceKm);

          return (
            <section key={hub}>
              <h2 className="text-2xl font-bold text-slate-900">{HUB_LABELS[hub]}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/destinations/${d.slug}`}
                    className="group flex flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <h3 className="font-bold text-slate-900 group-hover:text-brand-700">
                      Taxi {d.commune}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">vers {d.hubNom}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs font-medium text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-brand-500" />
                        {d.distanceKm} km
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-brand-500" />
                        {d.dureeTrajet}
                      </span>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-brand-600">
                      Voir le trajet
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

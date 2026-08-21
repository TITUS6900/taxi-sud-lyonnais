"use client";

import { useState } from "react";
import { MapPin, ArrowRight, Users, Car } from "lucide-react";
import { SITE } from "@/lib/constants";

const VEHICULES = [
  { label: "Berline", detail: "1-3 pax", icon: Car },
  { label: "Van", detail: "8 pax", icon: Users },
] as const;

export default function QuickBooking({
  defaultDestination = "",
}: {
  defaultDestination?: string;
}) {
  const [depart, setDepart] = useState("");
  const [destination, setDestination] = useState(defaultDestination);
  const [vehicule, setVehicule] = useState<(typeof VEHICULES)[number]["label"]>("Berline");

  const message = encodeURIComponent(
    `Bonjour, je souhaite un devis pour un trajet en taxi.\nDépart : ${depart || "à préciser"}\nDestination : ${destination || "à préciser"}\nVéhicule souhaité : ${vehicule}`
  );

  return (
    <div className="glass-light w-full rounded-3xl p-5 shadow-2xl shadow-slate-950/20 sm:p-6">
      <p className="text-sm font-bold uppercase tracking-wider text-brand-700">
        Estimation express
      </p>
      <div className="mt-4 space-y-3">
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <MapPin className="h-5 w-5 shrink-0 text-brand-600" />
          <input
            value={depart}
            onChange={(e) => setDepart(e.target.value)}
            placeholder="Lieu de départ (ex : Corbas, Mions...)"
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </label>
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <ArrowRight className="h-5 w-5 shrink-0 text-brand-600" />
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Destination (ex : Gare Part-Dieu, Aéroport LYS...)"
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </label>

        <div className="grid grid-cols-2 gap-2">
          {VEHICULES.map(({ label, detail, icon: Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => setVehicule(label)}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl border px-2 py-3 text-xs font-semibold transition-colors ${
                vehicule === label
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-slate-200 bg-white text-slate-600"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
              <span className={vehicule === label ? "text-brand-100" : "text-slate-400"}>
                {detail}
              </span>
            </button>
          ))}
        </div>

        <a
          href={`${SITE.whatsappUrl}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3.5 text-sm font-bold text-white shadow-lg transition-transform active:scale-[0.98]"
        >
          Obtenir un devis sur WhatsApp
        </a>
        <p className="text-center text-xs text-slate-500">
          Réponse rapide · Devis personnalisé · Taximètre conforme
        </p>
      </div>
    </div>
  );
}

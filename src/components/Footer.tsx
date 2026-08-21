import Link from "next/link";
import { Phone, Mail, MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import { SITE } from "@/lib/constants";
import { destinations } from "@/lib/destinations";

const SLUGS_POPULAIRES = [
  "taxi-corbas-vers-aeroport-lyon-saint-exupery",
  "taxi-mions-vers-gare-de-lyon-part-dieu",
  "taxi-communay-vers-aeroport-lyon-saint-exupery",
  "taxi-chaponnay-vers-gare-de-lyon-part-dieu",
  "taxi-simandres-vers-aeroport-lyon-saint-exupery",
  "taxi-toussieu-vers-gare-de-lyon-part-dieu",
];
const DESTINATIONS_POPULAIRES = SLUGS_POPULAIRES.map(
  (slug) => destinations.find((d) => d.slug === slug)!
).filter(Boolean);

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo theme="dark" />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Taxi pour particuliers et professionnels dans le Sud Lyonnais :
              gares, aéroport, rendez-vous d&apos;affaires. Berline et Van 8
              places, disponibles 24h/24 et 7j/7.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-brand-300 transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-brand-300 transition-colors">
                  Toutes les destinations
                </Link>
              </li>
              <li>
                <Link href="/#flotte" className="hover:text-brand-300 transition-colors">
                  Notre flotte
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="hover:text-brand-300 transition-colors">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white">
              Trajets populaires
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DESTINATIONS_POPULAIRES.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/destinations/${d.slug}`}
                    className="hover:text-brand-300 transition-colors"
                  >
                    Taxi {d.commune} - {d.hubNom}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={SITE.telUrl} className="flex items-center gap-2.5 hover:text-brand-300 transition-colors">
                  <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-brand-300 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={SITE.mailtoUrl}
                  className="flex items-center gap-2.5 hover:text-brand-300 transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name} — SIREN {SITE.legal.siren}
            . Transport de personnes (Taxi).
          </p>
          <Link href="/mentions-legales" className="hover:text-brand-300 transition-colors">
            Mentions légales
          </Link>
        </div>
      </div>
    </footer>
  );
}

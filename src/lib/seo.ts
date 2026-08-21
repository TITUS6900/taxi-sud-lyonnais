import type { Hub } from "@/lib/destinations";

const TITLE_MAX = 60;
const DESC_MIN = 138;
const DESC_MAX = 155;

type TitlePart = { prefix: string; suffix: string };

// Plusieurs variantes par hub (uniquement "vers" ou "-", jamais de flèche)
// pour éviter de répéter le même suffixe sur toutes les pages d'une commune.
const TITLE_VARIANTS: Record<Hub, TitlePart[]> = {
  gare: [
    { prefix: "Taxi ", suffix: " vers Gare Part-Dieu | Réservation" },
    { prefix: "Taxi ", suffix: " - Gare de Lyon-Part-Dieu | Devis" },
  ],
  aeroport: [
    { prefix: "Taxi ", suffix: " vers Aéroport LYS | Réservation" },
    { prefix: "Taxi ", suffix: " - Aéroport Lyon-Saint-Exupéry | Devis" },
  ],
};

function shortAutoroute(autoroute: string): string {
  return autoroute.split(" (")[0].split("/")[0];
}

function variantIndex(commune: string, count: number): number {
  let hash = 0;
  for (let i = 0; i < commune.length; i++) {
    hash = (hash * 31 + commune.charCodeAt(i)) >>> 0;
  }
  return hash % count;
}

/**
 * Titre meta destination, variante choisie par hub, toujours ≤ 60 caractères.
 * Tronque le nom de la commune (avec ellipse) si trop long pour tenir.
 */
export function buildDestinationTitle(commune: string, hub: Hub): string {
  const variants = TITLE_VARIANTS[hub];
  const { prefix, suffix } = variants[variantIndex(commune, variants.length)];
  const fixedLength = prefix.length + suffix.length;
  const available = TITLE_MAX - fixedLength;

  let nom = commune;
  if (fixedLength + nom.length > TITLE_MAX) {
    nom = `${nom.slice(0, Math.max(1, available - 1)).trimEnd()}…`;
  }

  const title = `${prefix}${nom}${suffix}`;
  return title.length > TITLE_MAX ? title.slice(0, TITLE_MAX) : title;
}

function descriptionRaw(hub: Hub, commune: string, distanceKm: number, autoroute: string): string {
  if (hub === "gare") {
    return `Taxi officiel entre ${commune} et la Gare de Lyon-Part-Dieu, à ${distanceKm} km via ${autoroute}. Réservation directe, Berline ou Van 8 passagers, sans frais cachés.`;
  }
  return `Taxi officiel entre ${commune} et l'Aéroport Lyon-Saint-Exupéry, ${distanceKm} km via ${autoroute}. Prise en charge au terminal, Berline ou Van 8 pax, sans frais cachés.`;
}

/**
 * Description meta destination, toujours comprise entre 138 et 155 caractères.
 * Raccourcit d'abord l'autoroute, puis tronque le nom de commune si besoin.
 */
export function buildDestinationDescription(
  hub: Hub,
  commune: string,
  distanceKm: number,
  autoroute: string
): string {
  let description = descriptionRaw(hub, commune, distanceKm, autoroute);

  if (description.length > DESC_MAX) {
    description = descriptionRaw(hub, commune, distanceKm, shortAutoroute(autoroute));
  }

  if (description.length > DESC_MAX) {
    const overflow = description.length - DESC_MAX;
    const communeTrunc = `${commune.slice(0, Math.max(1, commune.length - overflow - 1)).trimEnd()}…`;
    description = descriptionRaw(hub, communeTrunc, distanceKm, shortAutoroute(autoroute));
  }

  if (description.length > DESC_MAX) {
    description = `${description.slice(0, DESC_MAX - 1).trimEnd()}…`;
  }

  return description;
}

export const SEO_LIMITS = { TITLE_MAX, DESC_MIN, DESC_MAX };

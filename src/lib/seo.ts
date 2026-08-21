import type { Hub } from "@/lib/destinations";

const TITLE_MAX = 60;
const DESC_MIN = 138;
const DESC_MAX = 155;

/**
 * Nom abrégé ("Saint-" -> "St-"), utilisé uniquement en repli quand la
 * version longue ne tient pas dans la limite de caractères.
 */
function abbreviate(commune: string): string {
  return commune.startsWith("Saint-") ? `St-${commune.slice(6)}` : commune;
}

function titleRaw(commune: string, hub: Hub): string {
  return hub === "gare"
    ? `Taxi ${commune} vers Gare de Lyon-Part-Dieu`
    : `Taxi ${commune} vers Aéroport Lyon-Saint-Exupéry`;
}

/**
 * Titre meta destination, format fixe par hub (gare / aéroport), toujours
 * ≤ 60 caractères. Aucune troncature avec ellipse : si le nom complet de la
 * commune ne tient pas, on bascule sur son abréviation ("Saint-" -> "St-").
 */
export function buildDestinationTitle(commune: string, hub: Hub): string {
  let title = titleRaw(commune, hub);
  if (title.length > TITLE_MAX) {
    title = titleRaw(abbreviate(commune), hub);
  }
  return title;
}

function descriptionRaw(hub: Hub, commune: string, distanceKm: number, hubLabel: string): string {
  const destination = hub === "gare" ? "la Gare de Lyon-Part-Dieu" : `l'Aéroport ${hubLabel}`;
  return `Taxi officiel entre ${commune} et ${destination} (${distanceKm} km). Réservation directe, Berline et Van. Tarif au taximètre, sans frais cachés.`;
}

/**
 * Description meta destination, toujours comprise entre 138 et 155
 * caractères, sans troncature ni points de suspension : se termine toujours
 * par une phrase complète. Replis successifs si le nom de commune est long :
 * 1) libellé aéroport raccourci en "LYS", 2) commune abrégée ("Saint-" -> "St-").
 */
export function buildDestinationDescription(hub: Hub, commune: string, distanceKm: number): string {
  let hubLabel = "Lyon-Saint-Exupéry";
  let description = descriptionRaw(hub, commune, distanceKm, hubLabel);

  if (description.length > DESC_MAX && hub === "aeroport") {
    hubLabel = "LYS";
    description = descriptionRaw(hub, commune, distanceKm, hubLabel);
  }

  if (description.length > DESC_MAX) {
    description = descriptionRaw(hub, abbreviate(commune), distanceKm, hubLabel);
  }

  return description;
}

export const SEO_LIMITS = { TITLE_MAX, DESC_MIN, DESC_MAX };

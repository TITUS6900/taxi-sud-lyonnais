import data from "@/data/destinations.json";

export type Hub = "gare" | "aeroport";

export type Destination = {
  slug: string;
  commune: string;
  hub: Hub;
  hubNom: string;
  distanceKm: number;
  dureeTrajet: string;
  autoroute: string;
  pointsInteret: string[];
  confortBerline: string;
  confortVan: string;
  intro: string;
};

export const destinations = data.destinations as Destination[];

export const HUB_LABELS: Record<Hub, string> = {
  gare: "Gare de Lyon-Part-Dieu",
  aeroport: "Aéroport Lyon-Saint-Exupéry",
};

export const HUB_ORDER: Hub[] = ["aeroport", "gare"];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getDestinationsByHub(hub: Hub): Destination[] {
  return destinations.filter((d) => d.hub === hub);
}

export const COMMUNES = Array.from(new Set(destinations.map((d) => d.commune)));

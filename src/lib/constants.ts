export const SITE = {
  name: "NKAR PRESTIGE",
  fullName: "NKAR PRESTIGE - Taxi Sud Lyonnais",
  tagline: "Taxi Sud Lyonnais",
  domain: "taxi-sud-lyonnais.fr",
  url: "https://www.taxi-sud-lyonnais.fr",
  ogImage: "/og-image.jpg",
  phoneDisplay: "06 01 36 20 91",
  phoneE164: "+33601362091",
  email: "Nkar.prestige@outlook.com",
  whatsappUrl: "https://wa.me/33601362091",
  telUrl: "tel:+33601362091",
  mailtoUrl: "mailto:Nkar.prestige@outlook.com",
  legal: {
    raisonSociale: "NKAR PRESTIGE",
    siren: "829 158 575",
    activite: "Transport de personnes (Taxi) — Particuliers & Professionnels",
    departement: "Rhône",
    tarification:
      "Tarifs déterminés au taximètre homologué ou au forfait convenu à l'avance, conformément à la réglementation applicable dans le département du Rhône.",
  },
  flotte: {
    berline: { nom: "Berline Premium", capacite: "1 à 3 passagers" },
    van: { nom: "Van", capacite: "8 passagers" },
  },
} as const;

/**
 * Source unique de vérité pour le NAP (Nom, Adresse, Téléphone).
 * Ne JAMAIS écrire ces valeurs en dur ailleurs dans le projet.
 * L'ancien site avait trois numéros différents : c'est ce fichier qui empêche
 * que cela se reproduise.
 */
export const site = {
  name: "Lazar Couverture 27",
  legalName: "Lazar Couverture 27",
  tagline: "Couvreur aux Andelys et dans l'Eure",
  url: "https://lazarcouverture27.com",

  // Numéro principal de l'entreprise. Vérifié sur la fiche Google le
  // 1er septembre 2026 : la fiche porte bien ce numéro, la cohérence NAP
  // site / fiche est donc acquise. Reste à l'aligner sur les annuaires.
  phone: "+33 6 41 17 27 88",
  phoneHref: "tel:+33641172788",
  phoneSchema: "+33641172788",

  email: "contact@lazarcouverture27.com",

  address: {
    street: "Rue Guynemer",
    postalCode: "27700",
    city: "Les Andelys",
    region: "Eure",
    country: "FR",
  },

  geo: { lat: 49.2462834, lng: 1.4043573 },

  hours: {
    label: "Lundi au samedi, 7h30 – 19h30",
    schema: [
      { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "07:30", closes: "19:30" },
    ],
  },

  rating: { value: "5.0", count: 48 },

  /**
   * Identite legale, relevee sur le registre national des entreprises
   * (INSEE / annuaire-entreprises.data.gouv.fr) le 5 septembre 2026.
   * Sert aux mentions legales et au balisage Organization : un SIRET verifiable
   * est l'un des rares signaux d'entite qu'un concurrent ne peut pas copier.
   */
  legal: {
    denomination: "Kenzo Lazar",
    enseigne: "Lazar Couverture",
    forme: "Entrepreneur individuel",
    siren: "920293412",
    siret: "92029341200044",
    ape: "43.91B",
    apeLibelle: "Travaux de couverture par elements",
    creation: "2022-09-29",
    dirigeant: "Kenzo Lazar",
    rue: "29 rue Guynemer",
  },

  social: {
    google: "https://maps.app.goo.gl/bWSMBmM5kD6fdLCWA",
  },
} as const;

/**
 * Formulaire de devis = widget du Leads CRM (mdnishath.com, source n° 6
 * « lazarcouverture27.com »). Chaque demande arrive dans le CRM avec la page,
 * le service choisi et la provenance de la visite. `version` = LEADS_JS_VERSION
 * du CRM (le cache Cloudflare de leads.js dure 4 h : la monter avec lui).
 */
export const leads = {
  api: "https://mdnishath.com",
  key: "ls_l9fxg6zt5x998s",
  version: 20,
  services: [
    "Réparation de toiture",
    "Fuite de toiture",
    "Rénovation de toiture",
    "Démoussage / nettoyage de toiture",
    "Traitement hydrofuge",
    "Zinguerie et gouttières",
    "Fenêtre de toit (Velux)",
    "Isolation de toiture ou des combles",
    "Charpente",
    "Faîtage",
    "Étanchéité toit terrasse",
    "Diagnostic de toiture",
    "Autre demande",
  ],
} as const;

export const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/guides", label: "Guides" },
  { href: "/zone-intervention", label: "Zone d'intervention" },
  { href: "/avis", label: "Avis" },
  { href: "/contact", label: "Contact" },
] as const;

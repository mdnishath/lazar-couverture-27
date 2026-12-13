import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Aucune photo du site ne dépasse 1200 px de large : les largeurs 1920,
    // 2048 et 3840 par défaut renvoyaient la même image et alourdissaient
    // chaque srcset (24 images sur l'accueil).
    deviceSizes: [640, 750, 828, 1080, 1200],
  },

  /**
   * Migration depuis l'ancien site WordPress.
   * /zinguerie/ est 1er sur "zinguerie les andelys" et
   * /renovation-de-toitures/ 4e : ces redirections préservent ces positions.
   */
  /**
   * En-tetes de securite. Aucun effet direct sur le classement, mais ce sont
   * les points que releve un audit et que voit un client qui fait verifier son
   * site. `Strict-Transport-Security` n'est pose que par l'hebergeur en HTTPS.
   */
  async headers() {
    return [
      {
        source: "/:chemin*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            // Politique volontairement minimale : rien sur script-src/style-src,
            // pour ne casser ni l'hydratation Next (scripts en ligne), ni le
            // widget du CRM (mdnishath.com), ni les polices. Elle ferme
            // l'intégration en iframe, les plugins et la balise <base>.
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; upgrade-insecure-requests",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        // Les photos sont immuables : leur nom change quand leur contenu change.
        source: "/photos/:chemin*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Images de partage (recadrages regenerables sous le meme nom avec
        // scripts/og-images.mjs) et logo : 30 jours, pas `immutable`.
        source: "/og/:chemin*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/:fichier(og\\.jpg|logo\\.png)",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
    ];
  },

  async redirects() {
    /**
     * Les URL indexees par Google se terminent par un slash (`/zinguerie/`).
     * Next retire d'abord le slash, puis applique la regle : la chaine fait
     * donc deux 308 (`/zinguerie/` -> `/zinguerie` -> `/services/zinguerie`).
     * On la laisse telle quelle : un 308 transmet le classement, et Google
     * suit les chaines courtes sans perte. La seule facon de la reduire a un
     * saut serait `skipTrailingSlashRedirect`, qui priverait les 81 autres
     * pages de leur normalisation — bien pire.
     */
    return [
      // L'adresse technique de Vercel montrait une copie indexable du site, et
      // le formulaire y serait refusé (domaine non autorisé dans le CRM).
      {
        source: "/:chemin*",
        has: [{ type: "host", value: "lazar-couverture-27.vercel.app" }],
        destination: "https://lazarcouverture27.com/:chemin*",
        permanent: true,
      },
      { source: "/zinguerie", destination: "/services/zinguerie", permanent: true },
      { source: "/renovation-de-toitures", destination: "/services/renovation-toiture", permanent: true },
      { source: "/reparation-deau-en-urgence", destination: "/services/fuite-toiture", permanent: true },
      { source: "/galerie", destination: "/realisations", permanent: true },
      { source: "/gallery", destination: "/realisations", permanent: true },
    ];
  },
};

export default nextConfig;

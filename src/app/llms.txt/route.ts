import { site } from "@/lib/site";
import { services } from "@/content/services";
import { villes } from "@/content/villes";
import { guides } from "@/content/guides";

/**
 * /llms.txt : résumé en texte brut pour les assistants IA (convention
 * llmstxt.org, optionnelle). Construit depuis les mêmes données que les pages,
 * pour ne jamais diverger du site. Aucune information qui n'y figure pas déjà.
 */
export const dynamic = "force-static";

export function GET() {
  const u = (chemin: string) => `${site.url}${chemin}`;
  const lignes = [
    `# ${site.name}`,
    "",
    `> Couvreur zingueur installé ${site.address.street.replace(/^Rue /, "rue ")}, ${site.address.postalCode} ${site.address.city} (${site.address.region}). Rénovation et réparation de toiture, recherche de fuite, démoussage, zinguerie, gouttières, fenêtres de toit, charpente et isolation, aux Andelys et dans l'Eure.`,
    "",
    `- Téléphone : ${site.phone}`,
    `- E-mail : ${site.email}`,
    `- Horaires : ${site.hours.label}`,
    `- Entreprise : ${site.legal.denomination} (${site.legal.forme}), SIRET ${site.legal.siret}`,
    "- Déplacement, diagnostic et devis gratuits dans la zone d'intervention",
    "",
    "## Pages principales",
    "",
    `- [Accueil](${u("/")})`,
    `- [Toutes les prestations](${u("/services")})`,
    `- [Devis gratuit](${u("/devis-gratuit")})`,
    `- [Réalisations](${u("/realisations")})`,
    `- [Zone d'intervention](${u("/zone-intervention")})`,
    `- [À propos](${u("/a-propos")})`,
    `- [Contact](${u("/contact")})`,
    "",
    "## Prestations",
    "",
    ...services.map((s) => `- [${s.name}](${u(`/services/${s.slug}`)})`),
    "",
    "## Communes",
    "",
    ...villes.map((v) => `- [Couvreur ${v.nomAvec} (${v.cp})](${u(`/couvreur/${v.slug}`)})`),
    "",
    "## Guides",
    "",
    ...guides.map((g) => `- [${g.title}](${u(`/guides/${g.slug}`)})`),
    "",
  ];
  return new Response(lignes.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

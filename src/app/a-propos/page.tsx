import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { site } from "@/lib/site";
import { photoPrincipale, photoHero } from "@/content/images";
import { BreadcrumbSchema, ListeSchema } from "@/components/schema/LocalBusiness";
import Link from "next/link";
import { Section, SectionTitle, Eyebrow, Lead, Breadcrumb, CtaPair, RatingBadge, PhotoBlock, CheckIcon } from "@/components/ui";
import { atouts } from "@/content/accueil";
import { villes } from "@/content/villes";

/** « 2022-09-29 » → « septembre 2022 ». */
const moisAnnee = (iso: string) =>
  new Date(iso).toLocaleDateString("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });

export const metadata: Metadata = pageMeta({
  title: "À propos — Couvreur aux Andelys | Lazar Couverture 27",
  description: "Lazar Couverture 27, entreprise de couverture installée aux Andelys (27700). Rénovation, réparation, démoussage et zinguerie dans toute l'Eure.",
  path: "/a-propos",
  image: photoHero,
});

export default function AProposPage() {
  const trail = [
    { name: "Accueil", href: "/" },
    { name: "À propos", href: "/a-propos" },
  ];

  return (
    <>
      <BreadcrumbSchema trail={trail} />
      <ListeSchema
        nom="A propos de Lazar Couverture 27"
        description="Entreprise de couverture installee aux Andelys (27700), dirigee par Kenzo Lazar."
        url={`${site.url}/a-propos`}
        type="AboutPage"
        elements={[]}
      />
      <Breadcrumb trail={trail} />

      <Section className="pt-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <Eyebrow>L&apos;entreprise</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] sm:text-6xl">
              Un couvreur des Andelys
            </h1>
            <Lead>
              Lazar Couverture 27 est une entreprise de couverture installée aux Andelys, dans l&apos;Eure.
              Nous intervenons sur le bâti ancien comme sur les constructions récentes, en ardoise comme en
              tuile.
            </Lead>

            <div className="mt-8 space-y-5 leading-relaxed text-ink-300">
              <p>
                Notre travail couvre l&apos;ensemble des travaux de toiture : rénovation et réfection,
                recherche et réparation de fuite, démoussage et traitement hydrofuge, zinguerie, gouttières,
                fenêtres de toit, charpente et isolation.
              </p>
              <p>
                Nous travaillons principalement sur le secteur des Andelys, de Vernon, de Gaillon et du Vexin
                normand — un bâti que nous connaissons bien, avec ses fortes pentes en ardoise, ses lucarnes
                et ses souches de cheminée qui font la difficulté du métier ici.
              </p>
              <p>
                Notre façon de travailler tient en une phrase : nous montons sur le toit avant de chiffrer,
                nous montrons les photos, et nous disons franchement ce qui est urgent et ce qui peut
                attendre.
              </p>
            </div>

            <RatingBadge className="mt-9" />
            <CtaPair className="mt-9" />
          </div>

          <div className="space-y-px bg-ink-800">
            {/* Une photo de chantier plutôt qu'un bloc vide : la photo
                d'équipe la remplacera sans rien changer d'autre. */}
            <PhotoBlock
              label={photoPrincipale("renovation-toiture").titre}
              photo={photoPrincipale("renovation-toiture")}
              ratio="aspect-[4/3]"
              sizes="(min-width: 1024px) 34vw, 100vw"
              priority
            />
            <div className="bg-ink-900 p-6">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                Coordonnées
              </h2>
              <address className="mt-4 space-y-2 not-italic text-ink-200">
                <p>{site.name}</p>
                <p>
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.city}
                </p>
                <p>
                  <a href={site.phoneHref}
 data-call-where="call_about" className="font-mono text-brand-300 hover:text-brand-200">
                    {site.phone}
                  </a>
                </p>
                <p className="text-sm text-ink-400">{site.hours.label}</p>
              </address>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- Identité ---------- */}
      <Section className="border-t border-ink-800 bg-ink-900">
        <Eyebrow>Identité</Eyebrow>
        <SectionTitle>L&apos;entreprise en bref</SectionTitle>
        <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-ink-300">
          {site.legal.enseigne} est l&apos;enseigne de {site.legal.dirigeant}, couvreur installé{" "}
          {site.address.street.replace(/^Rue /, "rue ")}, aux Andelys. Ces informations figurent au registre national des
          entreprises : vous pouvez les vérifier avec le numéro SIRET.
        </p>
        <dl className="mt-8 grid gap-px border border-ink-800 bg-ink-800 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { k: "Dirigeant", v: site.legal.dirigeant },
            { k: "Forme", v: site.legal.forme },
            { k: "Création", v: moisAnnee(site.legal.creation) },
            { k: "SIRET", v: site.legal.siret },
            { k: "Activité (APE)", v: `${site.legal.ape} — ${site.legal.apeLibelle}` },
            { k: "Note Google", v: `${site.rating.value.replace(".", ",")} sur 5 · ${site.rating.count} avis` },
          ].map((f) => (
            <div key={f.k} className="bg-ink-950 p-5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-400">{f.k}</dt>
              <dd className="mt-2 font-display text-lg font-bold uppercase leading-tight">{f.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[15px] text-ink-400">
          Le détail (hébergeur, données personnelles) est dans les{" "}
          <Link href="/mentions-legales" className="text-brand-400 hover:text-brand-300">
            mentions légales
          </Link>
          .
        </p>
      </Section>

      {/* ---------- Engagements ---------- */}
      <Section>
        <Eyebrow>Notre façon de travailler</Eyebrow>
        <SectionTitle>Ce à quoi vous pouvez vous attendre</SectionTitle>
        <div className="mt-10 grid gap-x-10 gap-y-7 md:grid-cols-2">
          {atouts.map((b) => (
            <div key={b.titre} className="flex gap-4">
              <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-brand-400" />
              <div>
                <h3 className="font-display text-xl font-bold uppercase">{b.titre}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-300">{b.texte}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- Zone ---------- */}
      <Section className="border-t border-ink-800">
        <Eyebrow>Zone d&apos;intervention</Eyebrow>
        <SectionTitle>Où nous intervenons</SectionTitle>
        <ul className="mt-7 flex flex-wrap gap-2">
          {villes.map((v) => (
            <li key={v.slug}>
              <Link
                href={`/couvreur/${v.slug}`}
                className="inline-block border border-ink-700 px-3.5 py-2 font-mono text-xs text-ink-300 transition-colors hover:border-brand-400 hover:text-brand-300"
              >
                Couvreur {v.nomAvec}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

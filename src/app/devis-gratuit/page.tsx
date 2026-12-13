import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { site } from "@/lib/site";
import { BreadcrumbSchema, ListeSchema } from "@/components/schema/LocalBusiness";
import Link from "next/link";
import { Section, SectionTitle, Eyebrow, Lead, Breadcrumb, CheckIcon, PhoneIcon, RatingBadge, Faq } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { demarche, faq as faqAccueil } from "@/content/accueil";
import { villes } from "@/content/villes";

/** Ce qu'on demande avant de lancer un devis : gratuité, délai, réparer ou refaire, autorisations. */
const QUESTIONS = [
  "Le devis est-il vraiment gratuit ?",
  "Sous quel délai répondez-vous à une demande de devis ?",
  "Faut-il refaire toute la toiture ou une réparation suffit-elle ?",
  "Faut-il une autorisation pour des travaux de toiture ?",
];

export const metadata: Metadata = pageMeta({
  title: "Devis couvreur gratuit aux Andelys et dans l'Eure",
  description: "Devis couvreur gratuit aux Andelys, à Vernon, Gisors et dans l'Eure : déplacement et diagnostic offerts, réponse sous 24 h ouvrées.",
  path: "/devis-gratuit",
});

export default function DevisPage() {
  const trail = [
    { name: "Accueil", href: "/" },
    { name: "Devis gratuit", href: "/devis-gratuit" },
  ];

  return (
    <>
      <BreadcrumbSchema trail={trail} />
      <ListeSchema
        nom="Devis couvreur gratuit"
        description="Demande de devis gratuit pour des travaux de toiture aux Andelys et dans l'Eure."
        url={`${site.url}/devis-gratuit`}
        type="ContactPage"
        elements={[]}
      />
      <Breadcrumb trail={trail} />

      <Section className="pt-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-x-12 lg:gap-y-0">
          <div>
            <Eyebrow>Sans engagement</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] sm:text-6xl">
              Demandez votre devis gratuit
            </h1>
            <Lead>
              Quatre champs, pas davantage. Nous vous rappelons sous 24 heures ouvrées pour convenir d&apos;un
              passage.
            </Lead>
          </div>

          <div className="border border-ink-700 bg-ink-900 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <h2 className="sr-only">Formulaire de demande de devis</h2>
            <LeadForm title="Votre demande de devis" />
          </div>

          <div>
            <ul className="mt-0 space-y-3 lg:mt-8">
              {[
                "Déplacement et diagnostic gratuits",
                "Devis détaillé poste par poste",
                "Aucun engagement de votre part",
                "Réponse sous 24 h ouvrées",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-ink-300">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand-400" />
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-10 border border-ink-700 bg-ink-900 p-6">
              <p className="font-display text-xl font-bold uppercase">Vous préférez appeler ?</p>
              <a
                href={site.phoneHref}
                data-call-where="call_devis_page"
                className="mt-3 inline-flex items-center gap-2 font-mono text-2xl font-semibold text-brand-300 hover:text-brand-200"
              >
                <PhoneIcon className="h-6 w-6" />
                {site.phone}
              </a>
              <p className="mt-2 font-mono text-xs text-ink-400">{site.hours.label}</p>
            </div>

            <RatingBadge className="mt-8" />
          </div>
        </div>
      </Section>

      {/* ---------- Déroulé ---------- */}
      <Section className="border-t border-ink-800 bg-ink-900">
        <Eyebrow>Après votre demande</Eyebrow>
        <SectionTitle>Comment se passe votre devis</SectionTitle>
        <ol className="mt-10 grid border-l border-t border-ink-800 sm:grid-cols-2 lg:grid-cols-4">
          {demarche.map((e) => (
            <li key={e.n} className="border-b border-r border-ink-800 bg-ink-950 p-7">
              <span className="font-display text-4xl font-extrabold leading-none text-brand-400/70">{e.n}</span>
              <h3 className="mt-4 font-display text-xl font-bold uppercase">{e.titre}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-400">{e.texte}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-ink-400">
          Le déplacement et le diagnostic sont gratuits partout dans notre{" "}
          <Link href="/zone-intervention" className="text-brand-400 hover:text-brand-300">
            zone d&apos;intervention
          </Link>
          {" "}: Les Andelys et {villes.length - 1} communes autour, jusqu&apos;à Rouen et Évreux.
        </p>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section>
        <Eyebrow>Questions fréquentes</Eyebrow>
        <SectionTitle>Avant de demander un devis</SectionTitle>
        <Faq items={faqAccueil.filter((f) => QUESTIONS.includes(f.q))} />
      </Section>
    </>
  );
}

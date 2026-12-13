import Link from "next/link";
import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { site } from "@/lib/site";
import { BreadcrumbSchema, ListeSchema } from "@/components/schema/LocalBusiness";
import { Section, SectionTitle, Eyebrow, Lead, Breadcrumb, PhoneIcon, FileIcon, RatingBadge, CheckIcon, Faq } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { villes } from "@/content/villes";
import { faq as faqAccueil } from "@/content/accueil";

/** Les questions qu'on pose avant d'appeler : zone, urgence, délai, prix du devis. */
const QUESTIONS = [
  "Dans quelles communes intervenez-vous ?",
  "Intervenez-vous en urgence en cas de fuite ?",
  "Sous quel délai répondez-vous à une demande de devis ?",
  "Le devis est-il vraiment gratuit ?",
];

export const metadata: Metadata = pageMeta({
  title: "Contact — Couvreur aux Andelys (27700) | Lazar Couverture 27",
  description: "Contactez Lazar Couverture 27, couvreur aux Andelys et dans l'Eure : téléphone, e-mail, formulaire. Réponse sous 24 heures ouvrées.",
  path: "/contact",
});

export default function ContactPage() {
  const trail = [
    { name: "Accueil", href: "/" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <BreadcrumbSchema trail={trail} />
      <ListeSchema
        nom="Contact"
        description="Telephone, e-mail et formulaire pour joindre Lazar Couverture 27."
        url={`${site.url}/contact`}
        type="ContactPage"
        elements={[]}
      />
      <Breadcrumb trail={trail} />

      <Section className="pt-8">
        <Eyebrow>Nous joindre</Eyebrow>
        <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] sm:text-6xl">
          Contact
        </h1>
        <Lead>
          Le plus simple reste le téléphone : nous répondons pendant les heures de chantier et rappelons dans
          la journée si nous sommes sur un toit. Pour une demande écrite, le formulaire ci-dessous nous la
          transmet avec votre numéro, pour que nous puissions vous rappeler.
        </Lead>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* ---------- Coordonnées ---------- */}
          <div>
            <div className="border border-ink-700 bg-ink-900 p-7">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                Par téléphone
              </h2>
              <a
                href={site.phoneHref}
                data-call-where="call_contact_page"
                className="mt-3 inline-flex items-center gap-3 font-mono text-2xl font-semibold text-brand-300 transition-colors hover:text-brand-200"
              >
                <PhoneIcon className="h-6 w-6" />
                {site.phone}
              </a>
              <p className="mt-3 text-sm text-ink-400">{site.hours.label}</p>
            </div>

            <dl className="mt-px grid gap-px bg-ink-800 sm:grid-cols-2 lg:grid-cols-1">
              <div className="bg-ink-950 p-6">
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                  E-mail
                </dt>
                <dd className="mt-2">
                  <a href={`mailto:${site.email}`} className="text-lg text-ink-100 hover:text-brand-300">
                    {site.email}
                  </a>
                </dd>
              </div>

              <div className="bg-ink-950 p-6">
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                  Adresse
                </dt>
                <dd className="mt-2">
                  <address className="not-italic text-lg leading-relaxed text-ink-100">
                    {site.address.street}
                    <br />
                    {site.address.postalCode} {site.address.city}
                  </address>
                  <a
                    href={site.social.google}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm text-brand-400 underline decoration-ink-700 underline-offset-2 hover:text-brand-300"
                  >
                    Itinéraire et fiche Google Maps
                  </a>
                </dd>
              </div>
            </dl>

            {/* Un devis n'est pas une question : on l'envoie sur le bon formulaire
                plutôt que de mélanger les deux demandes dans la même boîte. */}
            <div className="mt-8 border-l-4 border-brand-500 bg-ink-900 p-6">
              <h2 className="font-display text-xl font-bold uppercase">Vous voulez un devis ?</h2>
              <p className="mt-2 leading-relaxed text-ink-300">
                La page devis détaille ce qui se passe après votre demande : passage sur place, diagnostic,
                puis devis écrit poste par poste.
              </p>
              <Link
                href="/devis-gratuit"
                className="mt-4 inline-flex items-center gap-2 border-2 border-brand-300 px-5 py-3 font-display text-lg font-bold uppercase text-brand-300 transition-colors hover:bg-brand-300 hover:text-ink-950"
              >
                <FileIcon className="h-5 w-5" />
                Demander un devis gratuit
              </Link>
            </div>

            <ul className="mt-8 space-y-3">
              {[
                "Réponse sous 24 heures ouvrées",
                "Déplacement et devis gratuits dans notre zone",
                "Aucune information revendue",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-ink-300">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand-400" />
                  {t}
                </li>
              ))}
            </ul>

            <RatingBadge className="mt-8" />
          </div>

          {/* ---------- Formulaire ---------- */}
          <div className="order-first border border-ink-700 bg-ink-900 lg:order-none lg:self-start">
            <h2 className="sr-only">Formulaire de contact</h2>
            <LeadForm title="Écrivez-nous" />
          </div>
        </div>
      </Section>

      {/* ---------- Après le message ---------- */}
      <Section className="border-t border-ink-800 bg-ink-900">
        <Eyebrow>Et ensuite ?</Eyebrow>
        <SectionTitle>Ce qui se passe après votre message</SectionTitle>
        <ol className="mt-10 grid border-l border-t border-ink-800 sm:grid-cols-3">
          {[
            {
              n: "01",
              titre: "Nous vous rappelons",
              texte:
                "Sous 24 heures ouvrées, au numéro indiqué. Si nous sommes sur un toit au moment de votre appel, nous rappelons dans la journée.",
            },
            {
              n: "02",
              titre: "Nous passons voir",
              texte:
                "Un créneau de visite convenu ensemble. Le déplacement et le diagnostic sont gratuits dans notre zone d'intervention.",
            },
            {
              n: "03",
              titre: "Vous recevez un devis écrit",
              texte:
                "Poste par poste, avec les matériaux nommés, sous 24 heures ouvrées après la visite. Rien ne démarre sans votre accord.",
            },
          ].map((e) => (
            <li key={e.n} className="border-b border-r border-ink-800 bg-ink-950 p-7">
              <span className="font-display text-4xl font-extrabold leading-none text-brand-400/70">{e.n}</span>
              <h3 className="mt-4 font-display text-xl font-bold uppercase">{e.titre}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-400">{e.texte}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------- Zone ---------- */}
      <Section>
        <Eyebrow>Zone d&apos;intervention</Eyebrow>
        <SectionTitle>Où nous intervenons</SectionTitle>
        <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-ink-300">
          Depuis {site.address.city}, nous couvrons la vallée de la Seine, la vallée de l&apos;Andelle et le
          Vexin normand. Chaque commune a sa page, avec le bâti que nous y rencontrons.
        </p>
        <ul className="mt-7 flex flex-wrap gap-2">
          {villes.map((v) => (
            <li key={v.slug}>
              <Link
                href={`/couvreur/${v.slug}`}
                className="inline-block border border-ink-700 px-3.5 py-2 font-mono text-xs text-ink-300 transition-colors hover:border-brand-400 hover:text-brand-300"
              >
                Couvreur {v.nomAvec} ({v.cp})
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section className="border-t border-ink-800">
        <Eyebrow>Avant d&apos;appeler</Eyebrow>
        <SectionTitle>Les questions qu&apos;on nous pose</SectionTitle>
        <Faq items={faqAccueil.filter((f) => QUESTIONS.includes(f.q))} />
      </Section>
    </>
  );
}

import { site } from "@/lib/site";
import { LeadForm } from "./LeadForm";
import { PhoneIcon } from "./ui";

/** Service du site → libellé du formulaire (présélection sur les pages de prestation). */
const SERVICE_FORM: Record<string, string> = {
  "reparation-toiture": "Réparation de toiture",
  "fuite-toiture": "Fuite de toiture",
  "renovation-toiture": "Rénovation de toiture",
  "demoussage-toiture": "Démoussage / nettoyage de toiture",
  "nettoyage-toiture": "Démoussage / nettoyage de toiture",
  "traitement-hydrofuge": "Traitement hydrofuge",
  zinguerie: "Zinguerie et gouttières",
  gouttieres: "Zinguerie et gouttières",
  "pose-velux": "Fenêtre de toit (Velux)",
  "isolation-toiture": "Isolation de toiture ou des combles",
  "isolation-combles": "Isolation de toiture ou des combles",
  charpente: "Charpente",
  faitage: "Faîtage",
  "etancheite-toit-terrasse": "Étanchéité toit terrasse",
  "diagnostic-toiture": "Diagnostic de toiture",
};

/**
 * Dernier bloc des pages commune, prestation et intervention : le texte
 * d'appel à gauche, le formulaire de devis à droite (dessous sur mobile).
 * La commune et la prestation de la page partent avec la demande.
 */
export function CtaForm({
  title,
  text,
  service,
  city,
  zip,
  where,
}: {
  title: React.ReactNode;
  text: React.ReactNode;
  service?: string;
  city?: string;
  zip?: string;
  where: string;
}) {
  return (
    <section className="border-t border-ink-800 bg-ink-900 px-5 py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1440px] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-16">
        <div>
          <h2 className="font-display text-4xl font-bold uppercase sm:text-5xl">{title}</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-300">{text}</p>
          <a
            href={site.phoneHref}
            data-call-where={where}
            className="mt-8 inline-flex items-center gap-2 bg-brand-500 px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-600"
          >
            <PhoneIcon />
            {site.phone}
          </a>
          <p className="mt-3 font-mono text-xs text-ink-400">{site.hours.label}</p>
        </div>
        <div className="border border-ink-700 bg-ink-900">
          <LeadForm
            id="devis"
            title="Votre devis gratuit"
            service={service ? SERVICE_FORM[service] : undefined}
            city={city}
            zip={zip}
          />
        </div>
      </div>
    </section>
  );
}

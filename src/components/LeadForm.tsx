"use client";

import Script from "next/script";
import { useEffect } from "react";
import { site, leads } from "@/lib/site";

/**
 * Formulaire de devis du site = widget du Leads CRM (mdnishath.com).
 *
 * Le widget se dessine dans un shadow DOM à l'intérieur de `[data-leadform]`.
 * Il est chargé après l'hydratation (next/script `afterInteractive`) : React ne
 * voit donc jamais les nœuds qu'il ajoute. Si le script ne charge pas, le bloc
 * de secours (numéro de téléphone) apparaît au bout de 6 s : aucune demande ne
 * se perd.
 */

declare global {
  interface Window {
    LeadForm?: { scan: () => void };
  }
}

/** Habillage du widget aux couleurs du site (feuille ajoutée à son shadow DOM). */
const SKIN = [
  ".card{box-shadow:none;border-radius:0}",
  ".top{padding:26px 26px 0}",
  ".title{font-family:var(--lf-display);font-weight:800;font-size:28px;line-height:1;text-transform:uppercase;letter-spacing:0}",
  // Formulaire en une étape : ni sous-titre ni intitulé d'étape.
  ".sub{display:none}",
  ".prog:not(:has(.bars)){display:none}",
  "form{padding:18px 26px 24px}",
  ".lbl{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.14em;color:#bab0a6}",
  "input,textarea,select{border-width:1px;border-radius:0;min-height:48px;background-color:#12100e}",
  // Chevron du menu déroulant en orange clair (celui du widget est gris-bleu, invisible sur fond sombre).
  "select{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23f9a66c' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")}",
  "input:focus,textarea:focus,select:focus{border-color:#ee7a2b;box-shadow:none}",
  ".btn{border-radius:0;box-shadow:none;font-family:var(--lf-display);font-weight:700;font-size:20px;text-transform:uppercase;letter-spacing:.02em;padding:15px 20px}",
  ".btn:hover{filter:none;background:#b34209}",
  ".locked,.back,.chip{border-radius:0;border-width:1px}",
  ".foot{font-size:12px}",
].join("");

export function LeadScript() {
  useEffect(() => {
    let sheet: CSSStyleSheet | null = null;
    try {
      sheet = new CSSStyleSheet();
      sheet.replaceSync(SKIN);
    } catch {}
    const skin = () => {
      document.querySelectorAll<HTMLElement>("[data-leadform] > div:not(.lf-fallback)").forEach((h) => {
        const r = h.shadowRoot as (ShadowRoot & { __lz?: number }) | null;
        if (!r || r.__lz) return;
        r.__lz = 1;
        if (sheet && "adoptedStyleSheets" in r) r.adoptedStyleSheets = [...r.adoptedStyleSheets, sheet];
        else {
          const s = document.createElement("style");
          s.textContent = SKIN;
          r.appendChild(s);
        }
      });
    };
    const mo = new MutationObserver(skin);
    mo.observe(document.documentElement, { childList: true, subtree: true });
    // Le shadow DOM n'existe qu'une fois la configuration chargée : on repasse.
    let n = 0;
    const t = setInterval(() => {
      skin();
      if (++n > 50) clearInterval(t);
    }, 200);
    const onLead = (e: Event) => {
      const w = window as unknown as { dataLayer?: unknown[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "generate_lead",
        form_page: location.pathname,
        service: (e as CustomEvent<{ service?: string }>).detail?.service || "",
      });
    };
    window.addEventListener("leadform:submitted", onLead);
    return () => {
      mo.disconnect();
      clearInterval(t);
      window.removeEventListener("leadform:submitted", onLead);
    };
  }, []);

  return (
    <Script
      src={`${leads.api}/embed/leads.js?v=${leads.version}`}
      strategy="afterInteractive"
      data-api={leads.api}
      data-key={leads.key}
      onReady={() => window.LeadForm?.scan()}
    />
  );
}

export function LeadForm({
  title = "Demander un devis gratuit",
  service,
  city,
  zip,
  id = "devis",
  className = "",
}: {
  title?: string;
  service?: string;
  city?: string;
  zip?: string;
  id?: string;
  className?: string;
}) {
  useEffect(() => {
    // Navigation côté client : le script est déjà là, on monte ce formulaire.
    window.LeadForm?.scan();
  }, []);

  return (
    <div id={id} className={`lf-slot scroll-mt-28 ${className}`}
      data-leadform=""
      data-key={leads.key}
      data-lang="fr"
      data-trade="couvreur"
      data-business={site.name}
      data-title={title}
      data-services={leads.services.join("|")}
      data-service={service || undefined}
      data-city={city || undefined}
      data-zip={zip || undefined}
      data-phone={site.phoneSchema}
      data-privacy={`${site.url}/mentions-legales#donnees`}
      data-accent="#c74a08"
      data-on-accent="#ffffff"
      data-ink="#f5f1ec"
      data-details-placeholder="Exemple : ardoises glissées côté rue, tache au plafond après la pluie"
    >
      <div className="lf-fallback">
        <p className="font-display text-2xl font-extrabold uppercase">{title}</p>
        <p className="text-ink-300">
          Le formulaire ne s&apos;affiche pas ? Appelez-nous, nous prenons votre demande au téléphone.
        </p>
        <a
          href={site.phoneHref}
          data-call-where="call_form_fallback"
          className="inline-flex items-center gap-2 bg-brand-500 px-5 py-3 font-mono text-base font-semibold text-white hover:bg-brand-600"
        >
          {site.phone}
        </a>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Ressources pour freelances & indépendants | JSA Expertise",
  description:
    "Simulateurs, guides et actualités comptables pour les freelances, consultants et SASU. Outils gratuits mis à disposition par JSA Expertise.",
  alternates: {
    canonical: "https://www.jsaexpertise.com/ressources",
  },
};

const TOOLS = [
  {
    href: "/simulateur-impot-revenu",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m-6 4h6m-6 4h4m4 6H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Simulateur Impôt sur le Revenu 2027",
    description:
      "Estimez votre impôt 2027 sur les revenus 2026 avec le barème de la loi de finances pour 2027 : parts, décote, crédits d&apos;impôt.",
    badge: "Nouveau",
  },
  {
    href: "/ressources/simulateur-indemnites-kilometriques",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    title: "Simulateur Indemnités Kilométriques",
    description:
      "Calculez vos IK 2026 selon le barème officiel. Voiture, moto, cyclomoteur, avec majoration électrique.",
    badge: null,
  },
  {
    href: "/ressources/simulateur-sasu-eurl",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "Simulateur SASU ou EURL 2026",
    description:
      "Comparez cotisations, impôt et revenu net en SASU et en EURL, avec le moteur officiel de l&apos;URSSAF.",
    badge: null,
  },
  {
    href: "/ressources/simulateur-tjm-salaire-net",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Simulateur TJM en salaire net 2026",
    description:
      "Votre revenu net avant et après impôt en micro-entreprise, EURL et SASU, ou le TJM à facturer pour un net visé.",
    badge: "Nouveau",
  },
  {
    href: "/ressources/simulateur-salaire-dividendes-sasu",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
    title: "Simulateur salaire ou dividendes SASU 2026",
    description:
      "Répartissez le bénéfice de votre SASU entre salaire et dividendes : IS, flat tax de 31,4 %, cotisations et net qui vous reste.",
    badge: "Nouveau",
  },
  {
    href: "/ressources/simulateur-are-arce",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    title: "Simulateur ARE ou ARCE 2027",
    description:
      "Garder son chômage ou le prendre en capital : ARCE, cumul de l'ARE avec vos revenus et plafond de 60 %, comparés sur 24 mois.",
    badge: "Nouveau",
  },
];

export default function PageRessources() {
  return (
    <>
      <main className="min-h-screen bg-[#F1F8EA]">
        {/* Hero */}
        <section className="pt-32 pb-12 md:pt-40 md:pb-16 px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-4">
              Ressources pour<br />
              <span className="text-turquoise-500">freelances & indépendants</span>
            </h1>
            <p className="text-gray-600 text-base md:text-xl leading-relaxed max-w-2xl mx-auto">
              Simulateurs, guides et actualités comptables mis à disposition gratuitement
              par JSA Expertise.
            </p>
          </div>
        </section>

        {/* Simulateurs */}
        <section className="pb-8 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-5">
              Simulateurs
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {TOOLS.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-turquoise-200 transition-all flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 bg-turquoise-50 rounded-xl flex items-center justify-center text-turquoise-500 flex-shrink-0 group-hover:bg-turquoise-500 group-hover:text-white transition-colors">
                      {tool.icon}
                    </div>
                    {tool.badge && (
                      <span className="text-xs font-bold bg-[#F1F8EA] text-turquoise-700 px-2.5 py-1 rounded-full border border-turquoise-200">
                        {tool.badge}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-gray-900 mb-1 group-hover:text-turquoise-700 transition-colors">
                      {tool.title}
                    </h3>
                    <p
                      className="text-sm text-gray-500 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: tool.description }}
                    />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-turquoise-500 mt-auto">
                    Accéder
                    <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Blog */}
        <section className="py-8 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-5">
              Actualités
            </h2>
            <Link
              href="/blog"
              className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-turquoise-200 transition-all flex items-center gap-5"
            >
              <div className="w-12 h-12 bg-turquoise-50 rounded-xl flex items-center justify-center text-turquoise-500 flex-shrink-0 group-hover:bg-turquoise-500 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-extrabold text-gray-900 mb-1 group-hover:text-turquoise-700 transition-colors">
                  Blog · Actualités comptables
                </h3>
                <p className="text-sm text-gray-500">
                  Conseils fiscalité, comptabilité et gestion pour les freelances et indépendants.
                </p>
              </div>
              <svg className="w-5 h-5 text-gray-300 group-hover:text-turquoise-500 group-hover:translate-x-0.5 transition-all flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl border-2 border-turquoise-500 p-8 md:p-10 text-center">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-3">
                Un outil ne remplace pas un conseil personnalisé
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6 max-w-xl mx-auto">
                JSA Expertise accompagne les freelances, consultants et indépendants en SASU
                pour optimiser leur situation fiscale.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 bg-turquoise-500 hover:bg-turquoise-700 text-white font-bold px-8 py-3.5 rounded-full transition-colors"
              >
                Prendre rendez-vous gratuitement
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

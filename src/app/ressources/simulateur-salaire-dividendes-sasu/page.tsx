import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import SimulateurSalaireDividendes, { type LigneResultat } from "./SimulateurSalaireDividendes";
import { SAISIE_DEFAUT, repartitions } from "./repartitions";
import { IS_PLAFOND_TAUX_REDUIT, scenarioSASU } from "@/lib/devenir-freelance/calculs";

const URL_PAGE = "https://www.jsaexpertise.com/ressources/simulateur-salaire-dividendes-sasu";

export const metadata: Metadata = {
  title: "Salaire ou dividendes SASU : simulateur 2026 | JSA Expertise",
  description:
    "Simulateur salaire ou dividendes en SASU : impôt sur les sociétés, flat tax 31,4 %, cotisations et net qui vous reste selon la répartition choisie. Gratuit.",
  alternates: { canonical: URL_PAGE },
  openGraph: {
    title: "Salaire ou dividendes en SASU : le simulateur 2026",
    description:
      "Comparez ce qui vous reste selon la part de salaire et de dividendes, avec le moteur officiel de l'Urssaf pour les cotisations.",
    url: URL_PAGE,
    siteName: "JSA Expertise",
    locale: "fr_FR",
    type: "website",
  },
};

/* ── Calculs faits au build, avec les mêmes fonctions que le simulateur et le guide ── */

function calculerAuBuild(): LigneResultat[] {
  try {
    return repartitions(SAISIE_DEFAUT, IS_PLAFOND_TAUX_REDUIT).map((r) => ({
      ...r,
      resultat: scenarioSASU(SAISIE_DEFAUT.benefice, r.remuneration, SAISIE_DEFAUT.capital, r.libelle),
    }));
  } catch {
    return [];
  }
}

const fmt = (n: number) => `${Math.round(n).toLocaleString("fr-FR")} €`;

/* ── FAQ ── */

const FAQS = [
  {
    q: "Salaire ou dividendes en SASU : qu'est-ce qui rapporte le plus ?",
    a: "Cela dépend du bénéfice. Les dividendes ne supportent pas de cotisations sociales en SASU, mais ils sont prélevés sur le bénéfice après impôt sur les sociétés et supportent la flat tax de 31,4 %. Le salaire coûte plus cher en cotisations, mais il est déductible du résultat. Dans nos simulations, un salaire de base complété par des dividendes laisse souvent plus qu'une rémunération 100 % salaire ou 100 % dividendes, surtout quand le salaire ramène le bénéfice imposé sous 42 500 €, le plafond du taux réduit d'IS à 15 %.",
  },
  {
    q: "Quel est le taux de la flat tax sur les dividendes en 2027 ?",
    a: "31,4 % : 12,8 % d'impôt sur le revenu et 18,6 % de prélèvements sociaux. La hausse de 1,4 point de la CSG sur les revenus du capital s'applique depuis le 1er janvier 2026 et le taux est inchangé en 2027. Vous pouvez opter pour le barème progressif, avec un abattement de 40 %, ce qui peut être intéressant si votre taux marginal d'imposition est faible. Le simulateur retient la flat tax.",
  },
  {
    q: "Les dividendes valident-ils des trimestres de retraite ?",
    a: "Non. En SASU, seuls les salaires ouvrent des droits à la retraite et aux indemnités journalières. Le simulateur indique pour chaque répartition le nombre de trimestres de retraite de base validés grâce au salaire.",
  },
  {
    q: "Quand faut-il décider de la répartition entre salaire et dividendes ?",
    a: "Le salaire se décide pendant l'exercice : il doit être versé avant la clôture pour être déduit du résultat. Les dividendes se décident après la clôture, lors de l'approbation des comptes, dans les 6 mois, sur le bénéfice après impôt et après dotation de la réserve légale. Pour une clôture au 31 décembre, décembre est donc le dernier moment pour ajuster le salaire.",
  },
  {
    q: "Le simulateur tient-il compte du PER ?",
    a: "Non. Les versements sur un plan d'épargne retraite réduisent votre revenu imposable dans la limite d'un plafond, mais leur effet dépend de votre foyer fiscal et de vos plafonds non utilisés. Nous expliquons le principe plus bas sur cette page ; le calcul se fait au cas par cas.",
  },
  {
    q: "Le simulateur prend-il en compte ma situation familiale ?",
    a: "Non. L'impôt sur le salaire est calculé pour une personne célibataire sans enfant et sans autre revenu, avec les mêmes fonctions que notre guide Devenir freelance. Pour un couple ou avec des enfants, l'impôt sur le salaire est en général plus faible : utilisez aussi notre simulateur d'impôt sur le revenu.",
  },
];

const lien = "text-turquoise-700 font-semibold underline underline-offset-2 hover:text-turquoise-500";

export default function PageSimulateurSalaireDividendes() {
  const lignes = calculerAuBuild();
  const ligne = (cle: string) => lignes.find((l) => l.cle === cle);
  const toutSalaire = ligne("sal");
  const toutDividendes = ligne("div");
  const is15 = ligne("is15");
  const b = SAISIE_DEFAUT.benefice;

  return (
    <>
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-[#F1F8EA] pt-32 pb-10 md:pt-40 md:pb-14 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <Link
              href="/ressources"
              className="inline-flex items-center gap-1.5 text-sm text-turquoise-700 hover:text-turquoise-500 font-medium mb-8 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Retour aux ressources
            </Link>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0081A5] leading-[1.1] tracking-tight mb-4">
              Salaire ou dividendes en SASU :<br />le simulateur 2026
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mb-3">
              Salaire ou dividendes en SASU, que vous reste-t-il vraiment ? Saisissez le bénéfice de votre société et la
              rémunération envisagée : le simulateur calcule l&apos;impôt sur les sociétés, les dividendes, les
              cotisations, l&apos;impôt sur le revenu et le net final, et compare votre choix à d&apos;autres
              répartitions.
            </p>
            <p className="text-xs text-gray-500">
              Cotisations calculées avec le moteur officiel de l&apos;Urssaf (
              <a
                href="https://mon-entreprise.urssaf.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-turquoise-700"
              >
                mon-entreprise.urssaf.fr
              </a>
              ) · règles Urssaf au 1er juillet 2026 (modèles 2027 en attente de publication) · flat tax de 31,4 % en 2027
            </p>
          </div>
        </section>

        {/* Simulateur */}
        <section className="bg-[#F1F8EA] pb-16 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <SimulateurSalaireDividendes lignesInitiales={lignes} />
          </div>
        </section>

        {/* Mode d'emploi */}
        <section className="py-14 px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Mode d&apos;emploi</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                <strong>Bénéfice avant rémunération</strong>{" "}: votre chiffre d&apos;affaires hors taxes moins les
                charges de la société (logiciels, matériel, déplacements, honoraires), sans compter votre propre salaire.
                C&apos;est l&apos;enveloppe à partager entre vous et l&apos;État.
              </p>
              <p>
                <strong>Rémunération envisagée</strong>{" "}: le coût total de votre salaire pour la société, cotisations
                patronales comprises. Ce montant est déductible du résultat. Le solde supporte l&apos;impôt sur les
                sociétés (15 % jusqu&apos;à 42 500 €, 25 % au-delà), puis la réserve légale est dotée, et le reste est
                distribué en dividendes au prélèvement forfaitaire unique de 31,4 %.
              </p>
              <p>
                <strong>Reste net</strong>{" "}: ce qui arrive sur votre compte personnel une fois payés les cotisations,
                l&apos;impôt sur les sociétés, l&apos;impôt sur le revenu du salaire et la flat tax sur les dividendes. La
                colonne « Trim. » indique les trimestres de retraite de base validés par le salaire.
              </p>
              <p>
                Les calculs reprennent exactement les fonctions de notre guide, chapitre{" "}
                <Link href="/devenir-freelance/dividendes-sasu-eurl" className={lien}>
                  dividendes en SASU et en EURL
                </Link>
                . Pour comparer d&apos;abord les statuts, utilisez le{" "}
                <Link href="/ressources/simulateur-sasu-eurl" className={lien}>
                  simulateur SASU ou EURL
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Cas concret */}
        {toutSalaire && toutDividendes && (
          <section className="bg-[#F1F8EA] py-14 px-4 md:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">
                Cas concret : une consultante à {fmt(b)} de bénéfice
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Une consultante en stratégie, seule dans sa SASU au capital de {fmt(SAISIE_DEFAUT.capital)}, dégage{" "}
                  {fmt(b)} de bénéfice avant rémunération. Elle est célibataire, sans autre revenu.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Tout en salaire</strong>{" "}: il lui reste {fmt(toutSalaire.resultat.totalNet)} après
                    cotisations et impôt, avec {toutSalaire.resultat.trimestres} trimestres de retraite.
                  </li>
                  <li>
                    <strong>Tout en dividendes</strong>{" "}: la société paie {fmt(toutDividendes.resultat.impotSocietes)}{" "}
                    d&apos;impôt sur les sociétés, distribue {fmt(toutDividendes.resultat.dividendesBruts)}, et il lui
                    reste {fmt(toutDividendes.resultat.totalNet)}, sans aucun trimestre validé.
                  </li>
                  {is15 && (
                    <li>
                      <strong>{fmt(is15.remuneration)} de salaire, le reste en dividendes</strong>{" "}: le bénéfice
                      imposé tombe à 42 500 €, entièrement au taux réduit de 15 %. Il lui reste{" "}
                      {fmt(is15.resultat.totalNet)}, avec {is15.resultat.trimestres} trimestres validés.
                    </li>
                  )}
                </ul>
                <p>
                  L&apos;écart entre la pire et la meilleure de ces trois options dépasse{" "}
                  {fmt(
                    Math.floor(
                      (Math.max(toutSalaire.resultat.totalNet, toutDividendes.resultat.totalNet, is15?.resultat.totalNet ?? 0) -
                        Math.min(toutSalaire.resultat.totalNet, toutDividendes.resultat.totalNet, is15?.resultat.totalNet ?? Infinity)) /
                        500,
                    ) * 500,
                  )}{" "}
                  par an, pour le même chiffre d&apos;affaires. Ces montants sont calculés au moment de la publication de
                  la page, avec les règles 2026.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Avis */}
        <section className="py-14 px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">L&apos;avis de Joël Sayag, expert-comptable</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                « Je déconseille presque toujours le 100 % dividendes, même quand il sort en tête au centime près. Un
                président sans salaire ne valide aucun trimestre, n&apos;a pas d&apos;indemnités journalières en cas
                d&apos;arrêt, et peine à justifier ses revenus auprès d&apos;une banque. À l&apos;inverse, le 100 %
                salaire coûte cher dès que le bénéfice devient confortable, parce que chaque euro supporte les cotisations patronales et salariales.
              </p>
              <p>
                Avec mes clients, je pars d&apos;un salaire qui couvre leurs besoins réguliers et valide leurs trimestres,
                puis je regarde si le bénéfice restant passe au-dessus de 42 500 € : c&apos;est souvent là que se joue
                l&apos;arbitrage. Les dividendes viennent ensuite, au rythme de la trésorerie. Et on revoit tout chaque
                année, en décembre, avant de figer le dernier salaire de l&apos;exercice. »
              </p>
            </div>
          </div>
        </section>

        {/* PER */}
        <section className="bg-[#F1F8EA] py-14 px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Et le PER du dirigeant de SASU ?</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Le plan d&apos;épargne retraite (PER) individuel est souvent proposé comme troisième levier de fin
                d&apos;année. Les versements sont déductibles de votre revenu imposable, dans la limite d&apos;un plafond
                propre à chaque foyer. Pour un président de SASU, qui relève fiscalement des salariés, ce plafond est en
                principe égal à 10 % des revenus professionnels de l&apos;année précédente, dans une limite haute fixée à
                8 fois le plafond annuel de la Sécurité sociale, avec un minimum égal à 10 % de ce plafond. Le montant
                exact figure sur votre avis d&apos;impôt, rubrique « plafond épargne retraite », avec les plafonds non
                utilisés des années précédentes.
              </p>
              <p>Trois points à garder en tête :</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Les dividendes n&apos;augmentent pas ce plafond</strong>{" "}: ce ne sont pas des revenus
                  professionnels. Un président rémunéré uniquement en dividendes n&apos;a droit qu&apos;au plafond minimal.
                </li>
                <li>
                  <strong>L&apos;économie d&apos;impôt dépend de votre taux marginal</strong>{" "}: elle est réelle si votre
                  salaire vous place dans la tranche à 30 % ou plus, plus modeste à 11 %. Notre{" "}
                  <Link href="/simulateur-impot-revenu" className={lien}>
                    simulateur d&apos;impôt sur le revenu
                  </Link>{" "}
                  vous donne votre tranche.
                </li>
                <li>
                  <strong>L&apos;argent est bloqué jusqu&apos;à la retraite</strong>, sauf cas de déblocage anticipé
                  (achat de la résidence principale notamment), et la sortie est imposée.
                </li>
              </ul>
              <p>
                Le simulateur ne calcule pas l&apos;effet du PER : il dépend de votre foyer fiscal et de vos plafonds
                reportés. Vérifiez votre plafond sur votre espace impots.gouv.fr avant tout versement de fin
                d&apos;année.
              </p>
            </div>
          </div>
        </section>

        {/* Limites */}
        <section className="py-14 px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Les limites du simulateur</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
              <li>Il s&apos;agit d&apos;une estimation, qui ne remplace pas un conseil personnalisé.</li>
              <li>
                Il simule une année pleine, en SASU à l&apos;impôt sur les sociétés, pour une activité libérale, sans ACRE.
              </li>
              <li>
                L&apos;impôt sur le salaire est calculé pour une personne seule sans autre revenu ; les dividendes sont
                imposés à la flat tax, sans option pour le barème.
              </li>
              <li>
                Tout le bénéfice disponible est distribué la même année. En pratique, vous pouvez en laisser une partie en
                réserve dans la société.
              </li>
              <li>
                L&apos;EURL n&apos;est pas couverte : ses dividendes au-delà de 10 % du capital supportent les cotisations.
                Voir le chapitre{" "}
                <Link href="/devenir-freelance/dividendes-sasu-eurl" className={lien}>
                  dividendes en SASU et en EURL
                </Link>
                .
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-5">
              Pour préparer la fin d&apos;exercice, consultez aussi notre article sur l&apos;
              <Link href="/blog/optimiser-remuneration-sasu-salaire-dividendes" className={lien}>
                optimisation de la rémunération en SASU
              </Link>{" "}
              et notre{" "}
              <Link href="/blog/cloture-31-12-sasu-eurl-checklist-freelance" className={lien}>
                checklist de clôture au 31/12
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Données structurées : outil en ligne et fil d'Ariane */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebApplication",
                name: "Simulateur salaire ou dividendes en SASU 2026",
                url: URL_PAGE,
                description:
                  "Simulateur gratuit de la répartition entre salaire et dividendes d'un président de SASU : impôt sur les sociétés, cotisations, flat tax et revenu net.",
                applicationCategory: "FinanceApplication",
                operatingSystem: "Web",
                inLanguage: "fr-FR",
                isAccessibleForFree: true,
                offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
                provider: {
                  "@type": "AccountingService",
                  name: "JSA Expertise",
                  url: "https://www.jsaexpertise.com",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.jsaexpertise.com" },
                  { "@type": "ListItem", position: 2, name: "Ressources", item: "https://www.jsaexpertise.com/ressources" },
                  { "@type": "ListItem", position: 3, name: "Simulateur salaire ou dividendes SASU", item: URL_PAGE },
                ],
              },
            ]),
          }}
        />

        {/* FAQ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }}
        />
        <section className="bg-[#F1F8EA] py-14 px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6">Questions fréquentes</h2>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <div key={f.q} className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6">
                  <h3 className="font-extrabold text-gray-900 mb-2">{f.q}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#00B6DE] py-16 px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-extrabold text-white mb-4">Salaire, dividendes, PER : chiffrons votre fin d&apos;année</h2>
            <p className="text-white/85 text-lg mb-8">
              JSA Expertise, cabinet d&apos;expertise comptable à Charenton-le-Pont, aux portes de Paris 12, compare avec
              vous les répartitions possibles à partir de vos vrais chiffres, avant la clôture. Premier rendez-vous
              gratuit.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/#contact"
                className="bg-white text-[#0081A5] hover:bg-gray-50 font-bold text-lg px-8 py-4 rounded-full transition-colors shadow-lg"
              >
                Prendre RDV gratuitement
              </Link>
              <a
                href="tel:+33660735546"
                className="border-2 border-white text-white hover:bg-white/10 font-bold text-lg px-8 py-4 rounded-full transition-colors"
              >
                06 60 73 55 46
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

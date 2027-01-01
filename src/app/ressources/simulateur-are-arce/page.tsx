import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import SimulateurAreArce from "./SimulateurAreArce";
import { HORIZON, SAISIE_DEFAUT, comparer, type Resultat } from "./scenario";
import * as calculs from "@/lib/devenir-freelance/calculs";

const URL_PAGE = "https://www.jsaexpertise.com/ressources/simulateur-are-arce";

export const metadata: Metadata = {
  title: "ARE ou ARCE : simulateur 2027 pour créateur d'entreprise",
  description:
    "Simulateur ARE ou ARCE : capital ARCE, cumul de l'ARE avec vos revenus de micro, SASU ou EURL et plafond de 60 %. Comparez sur 24 mois. Gratuit.",
  alternates: { canonical: URL_PAGE },
  openGraph: {
    title: "ARE ou ARCE : le simulateur 2027",
    description:
      "Garder son chômage ou le prendre en capital ? Comparez l'ARE maintenue et l'ARCE avec vos droits et vos revenus prévus.",
    url: URL_PAGE,
    siteName: "JSA Expertise",
    locale: "fr_FR",
    type: "website",
  },
};

/* ── Calculs faits au build, avec les mêmes fonctions que le simulateur et le guide ── */

function calculer(saisie: Parameters<typeof comparer>[0]): Resultat | null {
  try {
    return comparer(saisie, calculs);
  } catch {
    return null;
  }
}

const fmt = (n: number) => `${Math.round(n).toLocaleString("fr-FR")} €`;

/* ── FAQ ── */

const FAQS = [
  {
    q: "ARE ou ARCE : laquelle rapporte le plus ?",
    a: "Pour une fin de contrat depuis le 1er avril 2025, le maintien de l'ARE pendant l'activité est plafonné à 60 % des droits restants à la date de création, soit le même montant brut que l'ARCE. L'ARE maintenue ne peut donc pas rapporter plus, sauf dérogation accordée quand l'activité ne procure aucun revenu. Elle rapporte moins dès que vos revenus réduisent l'allocation mensuelle : c'est le cas avec une mission signée dès le départ.",
  },
  {
    q: "Comment se calcule l'ARCE ?",
    a: "L'ARCE est égale à 60 % des droits restants (allocation journalière multipliée par le nombre de jours restants), diminués de 3 % au titre de la retraite complémentaire. Elle est versée en deux fois : la moitié au démarrage, l'autre moitié six mois plus tard si l'activité continue et, pour les fins de contrat depuis le 1er avril 2025, si vous n'occupez pas un CDI à temps plein.",
  },
  {
    q: "Comment l'ARE est-elle réduite quand je gagne de l'argent ?",
    a: "Chaque mois, France Travail retire de l'allocation mensuelle 70 % des revenus pris en compte, puis divise le résultat par l'allocation journalière pour obtenir le nombre de jours payés. En micro-entreprise, le revenu retenu est le chiffre d'affaires après abattement forfaitaire (34 % en BNC, 50 % en BIC de services, 71 % en vente). En SASU, c'est le salaire brut ; en EURL, la rémunération déclarée du gérant. Les jours non payés sont reportés.",
  },
  {
    q: "Faut-il l'ACRE pour obtenir l'ARCE ?",
    a: "Oui. L'ARCE est réservée aux créateurs qui ont obtenu l'ACRE. Depuis le 1er janvier 2026, l'ACRE n'est plus automatique : elle se demande à l'Urssaf dans les 60 jours qui suivent le début d'activité. Passé ce délai, seule l'ARE maintenue reste possible.",
  },
  {
    q: "Le simulateur prend-il en compte les dividendes de SASU ?",
    a: "Non. La formule de cumul vise les rémunérations ; les dividendes ne sont pas retenus en tant que tels, mais France Travail en tient compte pour la dérogation au plafond de 60 % (aucun revenu, dividendes compris). Si vous comptez vous verser des dividendes pendant la période indemnisée, faites confirmer votre situation par votre conseiller.",
  },
  {
    q: "Ma fin de contrat est antérieure au 1er avril 2025 : le simulateur s'applique-t-il ?",
    a: "Pas entièrement. Le plafond de 60 % ne vise que les fins de contrat depuis le 1er avril 2025. Avant, le maintien de l'ARE n'est pas plafonné de cette façon et l'arbitrage est différent : seul le montant de l'ARCE affiché reste valable. Faites le calcul avec un conseiller France Travail ou avec nous.",
  },
];

const lien = "text-turquoise-700 font-semibold underline underline-offset-2 hover:text-turquoise-500";

export default function PageSimulateurAreArce() {
  const resultat = calculer(SAISIE_DEFAUT);
  const mission = calculer({ ...SAISIE_DEFAUT, mois1a3: 6000, mois4a6: 6000, mois7etPlus: 6000 });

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
              ARE ou ARCE :<br />le simulateur 2027
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mb-3">
              ARE ou ARCE, que choisir quand on crée son entreprise en étant indemnisé ? Saisissez votre allocation
              journalière, vos jours de droits restants et les revenus que vous prévoyez : le simulateur calcule le
              capital ARCE, le cumul de l&apos;ARE mois par mois avec le plafond de 60 %, et compare les deux sur{" "}
              {HORIZON} mois.
            </p>
            <p className="text-xs text-gray-500">
              Formules publiées par l&apos;Unédic et France Travail · règles en vigueur au 1er janvier 2027 · fins de
              contrat depuis le 1er avril 2025
            </p>
          </div>
        </section>

        {/* Simulateur */}
        <section className="bg-[#F1F8EA] pb-16 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <SimulateurAreArce resultatInitial={resultat} />
          </div>
        </section>

        {/* Mode d'emploi */}
        <section className="py-14 px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Mode d&apos;emploi</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                <strong>Allocation journalière et jours restants</strong>{" "}: ces deux chiffres figurent dans votre
                espace France Travail. Prenez les jours qui vous resteront à la date de début d&apos;activité, pas ceux de
                l&apos;ouverture de vos droits.
              </p>
              <p>
                <strong>Statut et revenus prévus</strong>{" "}: en micro-entreprise, saisissez votre chiffre
                d&apos;affaires mensuel ; le simulateur applique l&apos;abattement retenu par France Travail. En SASU ou en
                EURL, saisissez la rémunération que vous comptez vous verser chaque mois (salaire brut du président,
                rémunération du gérant). Trois périodes suffisent pour décrire un démarrage : les trois premiers mois,
                les trois suivants, puis le rythme de croisière.
              </p>
              <p>
                <strong>Lecture du résultat</strong>{" "}: à gauche, le capital ARCE et ses deux versements ; à droite,
                l&apos;ARE versée si vous la gardez, avec le mois où le plafond de 60 % est atteint. Le tableau détaille
                les jours indemnisés chaque mois.
              </p>
              <p>
                Les calculs reprennent exactement les fonctions de notre guide, chapitre{" "}
                <Link href="/devenir-freelance/are-ou-arce" className={lien}>
                  ARE ou ARCE
                </Link>
                . Pour savoir ce qui se cumule selon votre statut, voyez aussi le{" "}
                <Link href="/devenir-freelance/cumul-are-arce-acre" className={lien}>
                  tableau ARE, ARCE et ACRE
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Cas concret */}
        {mission && resultat && (
          <section className="bg-[#F1F8EA] py-14 px-4 md:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">
                Cas concret : un développeur avec une mission signée
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Un développeur quitte son CDI par rupture conventionnelle. Il touche {fmt(SAISIE_DEFAUT.allocationJournaliere)}{" "}
                  d&apos;ARE par jour et il lui reste {SAISIE_DEFAUT.joursRestants} jours de droits quand il crée sa
                  micro-entreprise en activité libérale. Une mission à 6 000 € par mois démarre tout de suite.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>S&apos;il garde l&apos;ARE</strong>{" "}: France Travail retient{" "}
                    {fmt(mission.periodes[0].revenuRetenu)} de revenu par mois après l&apos;abattement de 34 %, et en
                    déduit 70 %, ce qui dépasse son allocation mensuelle.{" "}
                    {mission.are24 > 0
                      ? `Il ne touche que ${fmt(mission.are24)} sur ${HORIZON} mois.`
                      : `Il ne touche aucune allocation pendant ${HORIZON} mois ; ses jours sont seulement reportés.`}
                  </li>
                  <li>
                    <strong>S&apos;il demande l&apos;ARCE</strong>{" "}: {fmt(mission.arceBrut)} de capital, soit{" "}
                    {fmt(mission.arceNet)} après la retenue de 3 %, en deux versements de {fmt(mission.arceVersement)}.
                  </li>
                </ul>
                <p>
                  Avec un démarrage plus lent (rien les trois premiers mois, 2 000 € par mois ensuite, puis 5 000 €), le
                  même profil toucherait {fmt(resultat.are12)} d&apos;ARE la première année : c&apos;est le résultat
                  affiché par défaut dans le simulateur. Ces montants sont calculés au moment de la publication de la
                  page, avec les règles en vigueur au 1er janvier 2027.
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
                « Depuis le plafond de 60 %, je vois beaucoup moins de cas où garder l&apos;ARE est le bon calcul. Pour un
                consultant ou un développeur qui a déjà une mission, l&apos;ARCE s&apos;impose presque toujours, et elle
                donne de la trésorerie au moment où l&apos;on en a le plus besoin. Je garde l&apos;ARE pour deux
                situations : un projet qui mettra longtemps à rapporter, et une personne qui n&apos;est pas sûre de
                rester indépendante et pourrait reprendre un CDI dans les six mois.
              </p>
              <p>
                Le vrai piège n&apos;est pas le calcul, c&apos;est le calendrier. Sans demande d&apos;ACRE dans les 60
                jours, l&apos;ARCE n&apos;est plus possible. Je conseille de déposer cette demande dès
                l&apos;immatriculation, quitte à choisir l&apos;ARE ensuite. »
              </p>
            </div>
          </div>
        </section>

        {/* Limites */}
        <section className="bg-[#F1F8EA] py-14 px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Les limites du simulateur</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
              <li>Il s&apos;agit d&apos;une estimation, qui ne remplace pas un conseil personnalisé ni le calcul de France Travail.</li>
              <li>
                Il vise les fins de contrat depuis le 1er avril 2025, soumises au plafond de cumul de 60 %, et suppose
                que l&apos;ACRE a été obtenue.
              </li>
              <li>
                Il ne tient pas compte de la dégressivité (allocations supérieures à 92,57 € par jour, avant 55 ans), ni
                d&apos;une éventuelle revalorisation, ni des différés d&apos;indemnisation, ni de la durée maximale des
                droits.
              </li>
              <li>
                Les montants sont bruts, avant CSG-CRDS ; la retenue de 3 % pour la retraite complémentaire n&apos;est
                appliquée qu&apos;à l&apos;ARCE, comme dans l&apos;exemple officiel de France Travail.
              </li>
              <li>
                Les dividendes et la dérogation au-delà de 60 % ne sont pas simulés. Pour un président de SASU sans
                salaire, voyez le{" "}
                <Link href="/devenir-freelance/cumul-are-arce-acre" className={lien}>
                  chapitre sur le cumul
                </Link>
                .
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-5">
              Une fois l&apos;aide choisie, comparez les statuts avec le{" "}
              <Link href="/ressources/simulateur-sasu-eurl" className={lien}>
                simulateur SASU ou EURL
              </Link>{" "}
              et consultez le chapitre sur l&apos;
              <Link href="/devenir-freelance/acre" className={lien}>
                ACRE en 2027
              </Link>
              . Pour justifier vos revenus de dirigeant auprès de France Travail, nous établissons des{" "}
              <Link href="/attestation-expert-comptable/france-travail" className={lien}>
                attestations d&apos;expert-comptable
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
                name: "Simulateur ARE ou ARCE 2027",
                url: URL_PAGE,
                description:
                  "Simulateur gratuit pour comparer le maintien de l'ARE et le capital ARCE lors d'une création d'entreprise : cumul avec les revenus, plafond de 60 %, versements.",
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
                  { "@type": "ListItem", position: 3, name: "Simulateur ARE ou ARCE", item: URL_PAGE },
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
        <section className="py-14 px-4 md:px-8">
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
            <h2 className="text-3xl font-extrabold text-white mb-4">ARE ou ARCE : on fait le calcul avec vos droits</h2>
            <p className="text-white/85 text-lg mb-8">
              JSA Expertise, cabinet d&apos;expertise comptable à Charenton-le-Pont, aux portes de Paris 12, compare avec
              vous les deux options à partir de vos vrais droits et de votre statut, avant la création. Premier
              rendez-vous gratuit.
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

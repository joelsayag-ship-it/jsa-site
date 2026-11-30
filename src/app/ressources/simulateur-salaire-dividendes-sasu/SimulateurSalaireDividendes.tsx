"use client";

import { useEffect, useState } from "react";
import type { ScenarioDividendes } from "@/lib/devenir-freelance/calculs";
import { SAISIE_DEFAUT, repartitions, type Repartition, type SaisieSalaireDividendes } from "./repartitions";

export type LigneResultat = Repartition & { resultat: ScenarioDividendes };

type Calculs = typeof import("@/lib/devenir-freelance/calculs");

const fmt = (n: number) => `${Math.round(n).toLocaleString("fr-FR")} €`;

/** Laisse le navigateur respirer entre deux calculs (chaque calcul initialise le moteur de l'Urssaf). */
const pause = () => new Promise((r) => setTimeout(r, 0));

function ChampMontant({
  id,
  label,
  aide,
  value,
  onChange,
}: {
  id: string;
  label: string;
  aide?: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-gray-800 mb-1">
        {label}
      </label>
      {aide && <p className="text-xs text-gray-500 mb-2">{aide}</p>}
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={0}
          step={1000}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-16 text-lg font-bold text-gray-900 focus:border-[#00B6DE] focus:outline-none focus:ring-2 focus:ring-[#00B6DE]/30"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500">€ / an</span>
      </div>
    </div>
  );
}

/**
 * lignesInitiales : résultats de la saisie par défaut, calculés au build côté serveur
 * avec les mêmes fonctions. Ils sont affichés immédiatement (et lus par Google)
 * en attendant le chargement du moteur dans le navigateur.
 */
export default function SimulateurSalaireDividendes({ lignesInitiales }: { lignesInitiales: LigneResultat[] }) {
  const [saisie, setSaisie] = useState<SaisieSalaireDividendes>(SAISIE_DEFAUT);
  const [lignes, setLignes] = useState<LigneResultat[]>(lignesInitiales);
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState(false);

  const maj = <K extends keyof SaisieSalaireDividendes>(cle: K, valeur: SaisieSalaireDividendes[K]) =>
    setSaisie((s) => ({ ...s, [cle]: valeur }));

  const remuneration = Math.min(saisie.remuneration, saisie.benefice);

  useEffect(() => {
    if (saisie === SAISIE_DEFAUT) return;
    let annule = false;
    const t = setTimeout(async () => {
      setEnCours(true);
      try {
        const calculs: Calculs = await import("@/lib/devenir-freelance/calculs");
        const resultats: LigneResultat[] = [];
        for (const r of repartitions(saisie, calculs.IS_PLAFOND_TAUX_REDUIT)) {
          await pause();
          if (annule) return;
          resultats.push({ ...r, resultat: calculs.scenarioSASU(saisie.benefice, r.remuneration, saisie.capital, r.libelle) });
        }
        if (annule) return;
        setLignes(resultats);
        setErreur(false);
      } catch {
        if (!annule) setErreur(true);
      } finally {
        if (!annule) setEnCours(false);
      }
    }, 400);
    return () => {
      annule = true;
      clearTimeout(t);
    };
  }, [saisie]);

  const meilleur = lignes.reduce<LigneResultat | null>(
    (m, l) => (!m || l.resultat.totalNet > m.resultat.totalNet + 1 ? l : m),
    null,
  );
  const choix = lignes.find((l) => l.choix);

  return (
    <div className="rounded-3xl bg-white shadow-xl border border-gray-100 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        {/* ── Saisie ───────────────────────────────── */}
        <div className="bg-[#F1F8EA] p-6 md:p-8 space-y-6">
          <ChampMontant
            id="benefice"
            label="Bénéfice de la SASU avant votre rémunération"
            aide="Chiffre d'affaires HT moins les charges de la société (hors votre salaire)."
            value={saisie.benefice}
            onChange={(v) => maj("benefice", v)}
          />
          <div>
            <ChampMontant
              id="remuneration"
              label="Rémunération envisagée (coût total)"
              aide="Ce que la société dépense pour votre salaire : brut et cotisations patronales."
              value={saisie.remuneration}
              onChange={(v) => maj("remuneration", v)}
            />
            <input
              type="range"
              aria-label="Part du bénéfice versée en rémunération"
              min={0}
              max={Math.max(0, saisie.benefice)}
              step={1000}
              value={remuneration}
              onChange={(e) => maj("remuneration", Number(e.target.value))}
              className="w-full mt-3 accent-[#0081A5]"
            />
            <p className="text-xs text-gray-600 mt-1">
              {saisie.benefice > 0
                ? `${Math.round((remuneration / saisie.benefice) * 100)} % du bénéfice en rémunération`
                : "Saisissez un bénéfice"}
              {saisie.remuneration > saisie.benefice && " (plafonnée au bénéfice)"}
            </p>
          </div>
          <ChampMontant
            id="capital"
            label="Capital social"
            aide="Sert au calcul de la réserve légale (5 % du bénéfice tant qu'elle n'atteint pas 10 % du capital)."
            value={saisie.capital}
            onChange={(v) => maj("capital", v)}
          />
          <p className="text-xs text-gray-500">
            Hypothèses : activité libérale, célibataire sans enfant, sans autre revenu, hors ACRE, année complète,
            dividendes au prélèvement forfaitaire unique de 31,4 %, règles 2026.
          </p>
        </div>

        {/* ── Résultats ────────────────────────────── */}
        <div className="p-6 md:p-8 min-w-0" aria-live="polite">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-xl font-extrabold text-gray-900">Ce qui vous reste en 2026</h2>
            {enCours && <span className="text-xs text-gray-500">Calcul en cours…</span>}
          </div>

          {erreur && (
            <p className="rounded-xl bg-red-50 text-red-700 text-sm p-4 mb-4">
              Le calcul n&apos;a pas pu être effectué. Rechargez la page ou vérifiez les montants saisis.
            </p>
          )}

          {saisie.benefice <= 0 ? (
            <p className="rounded-xl bg-amber-50 text-amber-800 text-sm p-4">
              Sans bénéfice, il n&apos;y a ni salaire ni dividendes à répartir.
            </p>
          ) : (
            <>
              {choix && (
                <div className="rounded-2xl bg-[#F1F8EA] p-5 mb-6">
                  <p className="text-sm text-gray-700 mb-1">Avec votre répartition</p>
                  <p className="text-3xl font-extrabold text-[#0081A5] tabular-nums">
                    {fmt(choix.resultat.totalNet)} <span className="text-base font-semibold text-gray-600">par an</span>
                  </p>
                  <p className="text-sm text-gray-700 mt-1">
                    soit {fmt(choix.resultat.totalNet / 12)} par mois, après cotisations, impôt sur les sociétés et impôt
                    sur le revenu · {choix.resultat.trimestres} trimestre{choix.resultat.trimestres > 1 ? "s" : ""} de
                    retraite validé{choix.resultat.trimestres > 1 ? "s" : ""}
                  </p>
                  {meilleur && !meilleur.choix && meilleur.resultat.totalNet - choix.resultat.totalNet >= 100 && (
                    <p className="text-sm text-gray-900 mt-3">
                      Parmi les répartitions testées, « {meilleur.libelle.toLowerCase()} » laisse{" "}
                      <strong>{fmt(meilleur.resultat.totalNet - choix.resultat.totalNet)} de plus par an</strong>, avec{" "}
                      {meilleur.resultat.trimestres} trimestre{meilleur.resultat.trimestres > 1 ? "s" : ""} validé
                      {meilleur.resultat.trimestres > 1 ? "s" : ""}.
                    </p>
                  )}
                </div>
              )}

              <div className="overflow-x-auto -mx-2">
                <table className="w-full text-sm min-w-[620px]">
                  <thead>
                    <tr className="text-left text-xs text-gray-500">
                      <th className="font-semibold py-2 px-2">Répartition</th>
                      <th className="font-semibold py-2 px-2 text-right">Rémunération</th>
                      <th className="font-semibold py-2 px-2 text-right">IS</th>
                      <th className="font-semibold py-2 px-2 text-right">Dividendes bruts</th>
                      <th className="font-semibold py-2 px-2 text-right">Cotisations et prélèvements</th>
                      <th className="font-semibold py-2 px-2 text-right">Impôt sur le revenu</th>
                      <th className="font-semibold py-2 px-2 text-right">Reste net</th>
                      <th className="font-semibold py-2 px-2 text-right">Trim.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lignes.map((l) => (
                      <tr
                        key={l.cle}
                        className={`border-t border-gray-100 ${l.choix ? "bg-[#00B6DE]/10 font-semibold" : ""}`}
                      >
                        <td className="py-2.5 px-2 text-gray-800">
                          {l.libelle}
                          {meilleur?.cle === l.cle && (
                            <span className="ml-2 text-[10px] font-bold uppercase tracking-wide text-[#0081A5]">
                              meilleur net
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-2 text-right tabular-nums whitespace-nowrap">{fmt(l.remuneration)}</td>
                        <td className="py-2.5 px-2 text-right tabular-nums whitespace-nowrap">{fmt(l.resultat.impotSocietes)}</td>
                        <td className="py-2.5 px-2 text-right tabular-nums whitespace-nowrap">{fmt(l.resultat.dividendesBruts)}</td>
                        <td className="py-2.5 px-2 text-right tabular-nums whitespace-nowrap">
                          {fmt(l.resultat.cotisationsEtPrelevements)}
                        </td>
                        <td className="py-2.5 px-2 text-right tabular-nums whitespace-nowrap">{fmt(l.resultat.impotRevenu)}</td>
                        <td className="py-2.5 px-2 text-right tabular-nums whitespace-nowrap font-extrabold text-gray-900">
                          {fmt(l.resultat.totalNet)}
                        </td>
                        <td className="py-2.5 px-2 text-right">{l.resultat.trimestres}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-500 mt-4">
                Rémunération : coût total du salaire pour la société. Cotisations sociales et impôt sur le salaire
                calculés avec le moteur et les modèles officiels de l&apos;Urssaf (règles au 1er juillet 2026). IS à 15 %
                jusqu&apos;à 42 500 € puis 25 %. Réserve légale déduite avant distribution. Dividendes au PFU de 31,4 %
                (12,8 % d&apos;impôt et 18,6 % de prélèvements sociaux). Estimation, qui ne remplace pas un conseil
                personnalisé.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

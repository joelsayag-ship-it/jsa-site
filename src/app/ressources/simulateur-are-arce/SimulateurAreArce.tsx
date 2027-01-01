"use client";

import { useEffect, useState } from "react";
import { HORIZON, SAISIE_DEFAUT, STATUTS, comparer, type Resultat, type Saisie, type Statut } from "./scenario";

type Calculs = typeof import("@/lib/devenir-freelance/calculs");

const fmt = (n: number) => `${Math.round(n).toLocaleString("fr-FR")} €`;

function Champ({
  id,
  label,
  aide,
  unite,
  step,
  value,
  onChange,
}: {
  id: string;
  label: string;
  aide?: string;
  unite: string;
  step: number;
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
          inputMode="decimal"
          min={0}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-24 text-lg font-bold text-gray-900 focus:border-[#00B6DE] focus:outline-none focus:ring-2 focus:ring-[#00B6DE]/30"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500">{unite}</span>
      </div>
    </div>
  );
}

/**
 * resultatInitial : résultat de la saisie par défaut, calculé au build côté serveur avec les mêmes
 * fonctions. Il est affiché immédiatement (et lu par Google) en attendant le chargement des calculs
 * dans le navigateur.
 */
export default function SimulateurAreArce({ resultatInitial }: { resultatInitial: Resultat | null }) {
  const [saisie, setSaisie] = useState<Saisie>(SAISIE_DEFAUT);
  const [resultat, setResultat] = useState<Resultat | null>(resultatInitial);
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState(false);

  const maj = <K extends keyof Saisie>(cle: K, valeur: Saisie[K]) => setSaisie((s) => ({ ...s, [cle]: valeur }));

  useEffect(() => {
    if (saisie === SAISIE_DEFAUT) return;
    let annule = false;
    const t = setTimeout(async () => {
      setEnCours(true);
      try {
        const calculs: Calculs = await import("@/lib/devenir-freelance/calculs");
        if (annule) return;
        setResultat(comparer(saisie, calculs));
        setErreur(false);
      } catch {
        if (!annule) setErreur(true);
      } finally {
        if (!annule) setEnCours(false);
      }
    }, 300);
    return () => {
      annule = true;
      clearTimeout(t);
    };
  }, [saisie]);

  const societe = saisie.statut === "remuneration";
  const libelleMontant = societe ? "Rémunération brute mensuelle" : "Chiffre d'affaires mensuel";

  let verdict: { titre: string; texte: string } | null = null;
  if (resultat && resultat.arceBrut > 0) {
    const ecart = resultat.arceBrut - resultat.are24;
    if (ecart > 1) {
      verdict = {
        titre: "L'ARCE vous verse davantage",
        texte: `Avec ces revenus, l'ARE maintenue ne verserait que ${fmt(resultat.are24)} sur ${HORIZON} mois, soit ${fmt(
          ecart,
        )} de moins que l'ARCE avant retenue. L'ARCE ne dépend pas de ce que vous gagnez.`,
      };
    } else {
      verdict = {
        titre: "Montants équivalents : la différence se joue ailleurs",
        texte: `L'ARE maintenue atteint le plafond de 60 %${
          resultat.moisPlafond ? ` au mois ${resultat.moisPlafond}` : ""
        }, soit le même montant que l'ARCE. L'ARCE est versée plus tôt ; l'ARE garde l'avantage de suivre vos revenus mois par mois et de pouvoir aller au-delà de 60 % avec une dérogation si l'activité ne vous rapporte rien.`,
      };
    }
  }

  return (
    <div className="rounded-3xl bg-white shadow-xl border border-gray-100 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        {/* ── Saisie ───────────────────────────────── */}
        <div className="bg-[#F1F8EA] p-6 md:p-8 space-y-6">
          <Champ
            id="aj"
            label="Allocation journalière brute (ARE)"
            aide="Indiquée dans votre espace France Travail ou sur votre notification de droits."
            unite="€ / jour"
            step={1}
            value={saisie.allocationJournaliere}
            onChange={(v) => maj("allocationJournaliere", v)}
          />
          <Champ
            id="jours"
            label="Jours de droits restants à la création"
            aide="Nombre de jours d'ARE qu'il vous reste à la date de début d'activité."
            unite="jours"
            step={10}
            value={saisie.joursRestants}
            onChange={(v) => maj("joursRestants", v)}
          />
          <div>
            <label htmlFor="statut" className="block text-sm font-semibold text-gray-800 mb-1">
              Votre statut
            </label>
            <select
              id="statut"
              value={saisie.statut}
              onChange={(e) => maj("statut", e.target.value as Statut)}
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base font-semibold text-gray-900 focus:border-[#00B6DE] focus:outline-none focus:ring-2 focus:ring-[#00B6DE]/30"
            >
              {STATUTS.map((s) => (
                <option key={s.valeur} value={s.valeur}>
                  {s.libelle}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-2">{STATUTS.find((s) => s.valeur === saisie.statut)?.aide}</p>
          </div>
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-gray-800 mb-1">{libelleMontant}</legend>
            <Champ id="m1" label="Mois 1 à 3" unite="€ / mois" step={500} value={saisie.mois1a3} onChange={(v) => maj("mois1a3", v)} />
            <Champ id="m2" label="Mois 4 à 6" unite="€ / mois" step={500} value={saisie.mois4a6} onChange={(v) => maj("mois4a6", v)} />
            <Champ
              id="m3"
              label="Mois 7 et suivants"
              unite="€ / mois"
              step={500}
              value={saisie.mois7etPlus}
              onChange={(v) => maj("mois7etPlus", v)}
            />
          </fieldset>
          <p className="text-xs text-gray-500">
            Hypothèses : fin de contrat depuis le 1er avril 2025 (plafond de cumul de 60 %), ACRE obtenue, mois de 30
            jours, sans dégressivité ni revalorisation, règles en vigueur au 1er janvier 2027.
          </p>
        </div>

        {/* ── Résultats ────────────────────────────── */}
        <div className="p-6 md:p-8 min-w-0" aria-live="polite">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-xl font-extrabold text-gray-900">ARE maintenue ou ARCE : vos montants</h2>
            {enCours && <span className="text-xs text-gray-500">Calcul en cours…</span>}
          </div>

          {erreur && (
            <p className="rounded-xl bg-red-50 text-red-700 text-sm p-4 mb-4">
              Le calcul n&apos;a pas pu être effectué. Rechargez la page ou vérifiez les montants saisis.
            </p>
          )}

          {!resultat || resultat.droitsRestants <= 0 ? (
            <p className="rounded-xl bg-amber-50 text-amber-800 text-sm p-4">
              Saisissez votre allocation journalière et vos jours de droits restants.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="rounded-2xl bg-[#F1F8EA] p-5">
                  <p className="text-sm text-gray-700 mb-1">ARCE (capital)</p>
                  <p className="text-3xl font-extrabold text-[#0081A5] tabular-nums">{fmt(resultat.arceBrut)}</p>
                  <p className="text-sm text-gray-700 mt-1">
                    {fmt(resultat.arceNet)} après la retenue de 3 % pour la retraite complémentaire, versés en deux fois{" "}
                    {fmt(resultat.arceVersement)} (au démarrage, puis 6 mois plus tard).
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F1F8EA] p-5">
                  <p className="text-sm text-gray-700 mb-1">ARE maintenue sur {HORIZON} mois</p>
                  <p className="text-3xl font-extrabold text-[#0081A5] tabular-nums">{fmt(resultat.are24)}</p>
                  <p className="text-sm text-gray-700 mt-1">
                    dont {fmt(resultat.are12)} la première année. Plafond de cumul : {fmt(resultat.plafondCumul)}
                    {resultat.moisPlafond ? `, atteint au mois ${resultat.moisPlafond}` : `, non atteint en ${HORIZON} mois`}.
                  </p>
                </div>
              </div>

              {verdict && (
                <div className="rounded-2xl border border-[#00B6DE]/40 bg-[#00B6DE]/5 p-5 mb-6">
                  <p className="font-extrabold text-gray-900 mb-1">{verdict.titre}</p>
                  <p className="text-sm text-gray-700">{verdict.texte}</p>
                </div>
              )}

              <div className="overflow-x-auto -mx-2">
                <table className="w-full text-sm min-w-[520px]">
                  <thead>
                    <tr className="text-left text-xs text-gray-500">
                      <th className="font-semibold py-2 px-2">Période</th>
                      <th className="font-semibold py-2 px-2 text-right">{societe ? "Rémunération" : "Chiffre d'affaires"}</th>
                      <th className="font-semibold py-2 px-2 text-right">Revenu retenu</th>
                      <th className="font-semibold py-2 px-2 text-right">Jours indemnisés</th>
                      <th className="font-semibold py-2 px-2 text-right">ARE du mois</th>
                    </tr>
                  </thead>
                  <tbody>
                    {resultat.periodes.map((p) => (
                      <tr key={p.libelle} className="border-t border-gray-100">
                        <td className="py-2.5 px-2 text-gray-800">{p.libelle}</td>
                        <td className="py-2.5 px-2 text-right tabular-nums whitespace-nowrap">{fmt(p.montantMensuel)}</td>
                        <td className="py-2.5 px-2 text-right tabular-nums whitespace-nowrap">{fmt(p.revenuRetenu)}</td>
                        <td className="py-2.5 px-2 text-right tabular-nums">{p.joursIndemnises} / 30</td>
                        <td className="py-2.5 px-2 text-right tabular-nums whitespace-nowrap font-extrabold text-gray-900">
                          {fmt(p.allocationVerseeParMois)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-500 mt-4">
                Montants bruts, avant CSG-CRDS. Cumul : jours indemnisés = (allocation mensuelle − 70 % du revenu
                retenu) ÷ allocation journalière, dans la limite de 60 % des droits restants à la création. Les jours non
                payés sont reportés. Formules publiées par l&apos;Unédic et France Travail. Estimation, qui ne remplace
                pas un conseil personnalisé ni le calcul de France Travail.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

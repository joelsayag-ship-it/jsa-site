/**
 * Comparaison ARE maintenue / ARCE du simulateur.
 * Ce fichier n'invente aucun taux : toutes les règles viennent des fonctions et constantes de
 * src/lib/devenir-freelance/calculs.ts (arce, cumulMois, revenuMicro, ABATTEMENT_MICRO,
 * CUMUL_PLAFOND_RELIQUAT), passées en paramètre. Il reprend la boucle sur les mois du chapitre
 * /devenir-freelance/are-ou-arce (mois de 30 jours, plafond de 60 % du reliquat).
 * Il n'importe pas calculs.ts, pour que le moteur de l'Urssaf ne soit chargé dans le navigateur
 * qu'au premier calcul.
 */
import type * as Calculs from "@/lib/devenir-freelance/calculs";

export type FonctionsCalcul = Pick<
  typeof Calculs,
  "arce" | "cumulMois" | "revenuMicro" | "ABATTEMENT_MICRO" | "CUMUL_PLAFOND_RELIQUAT"
>;

export type Statut = "bnc" | "bicServices" | "bicVente" | "remuneration";

export const STATUTS: { valeur: Statut; libelle: string; aide: string }[] = [
  { valeur: "bnc", libelle: "Micro-entreprise, activité libérale (BNC)", aide: "Abattement de 34 % sur le chiffre d'affaires" },
  { valeur: "bicServices", libelle: "Micro-entreprise, prestations de services (BIC)", aide: "Abattement de 50 %" },
  { valeur: "bicVente", libelle: "Micro-entreprise, vente de marchandises", aide: "Abattement de 71 %" },
  {
    valeur: "remuneration",
    libelle: "SASU ou EURL : rémunération du dirigeant",
    aide: "SASU : salaire brut. EURL : rémunération déclarée du gérant. Les dividendes ne sont pas saisis ici.",
  },
];

export type Saisie = {
  /** Allocation journalière brute d'ARE, en euros */
  allocationJournaliere: number;
  /** Jours de droits restants à la date de création */
  joursRestants: number;
  statut: Statut;
  /** Montant mensuel saisi : chiffre d'affaires (micro) ou rémunération (société), pour les mois 1 à 3, 4 à 6, 7 et suivants */
  mois1a3: number;
  mois4a6: number;
  mois7etPlus: number;
};

export const SAISIE_DEFAUT: Saisie = {
  allocationJournaliere: 75,
  joursRestants: 450,
  statut: "bnc",
  mois1a3: 0,
  mois4a6: 2000,
  mois7etPlus: 5000,
};

/** Convention du guide : mois de 30 jours. */
export const JOURS_MOIS = 30;
/** Horizon de la comparaison, en mois. */
export const HORIZON = 24;

export type Periode = {
  libelle: string;
  montantMensuel: number;
  revenuRetenu: number;
  joursIndemnises: number;
  allocationVerseeParMois: number;
};

export type Resultat = {
  arceBrut: number;
  arceNet: number;
  arceVersement: number;
  droitsRestants: number;
  plafondCumul: number;
  periodes: Periode[];
  /** ARE versée au titre du cumul, plafond compris */
  are12: number;
  are24: number;
  /** Mois au cours duquel le plafond de 60 % est atteint, ou null s'il ne l'est pas dans l'horizon */
  moisPlafond: number | null;
};

function revenuRetenu(s: Saisie, montant: number, f: FonctionsCalcul) {
  return s.statut === "remuneration" ? montant : f.revenuMicro(montant, f.ABATTEMENT_MICRO[s.statut]);
}

export function comparer(s: Saisie, f: FonctionsCalcul): Resultat {
  const aj = Math.max(0, s.allocationJournaliere);
  const jours = Math.max(0, Math.round(s.joursRestants));
  const a = f.arce(aj, jours);
  const plafondCumul = a.droitsRestants * f.CUMUL_PLAFOND_RELIQUAT;

  const definitions = [
    { libelle: "Mois 1 à 3", montant: s.mois1a3 },
    { libelle: "Mois 4 à 6", montant: s.mois4a6 },
    { libelle: "Mois 7 et suivants", montant: s.mois7etPlus },
  ];
  const periodes: Periode[] = definitions.map((d) => {
    const montant = Math.max(0, d.montant);
    const retenu = revenuRetenu(s, montant, f);
    const c = aj > 0 ? f.cumulMois(aj, JOURS_MOIS, retenu) : { jours: 0, verse: 0 };
    return {
      libelle: d.libelle,
      montantMensuel: montant,
      revenuRetenu: retenu,
      joursIndemnises: c.jours,
      allocationVerseeParMois: c.verse,
    };
  });

  let total = 0;
  let are12 = 0;
  let moisPlafond: number | null = null;
  for (let m = 1; m <= HORIZON; m++) {
    const p = m <= 3 ? periodes[0] : m <= 6 ? periodes[1] : periodes[2];
    const v = Math.min(p.allocationVerseeParMois, Math.max(0, plafondCumul - total));
    total += v;
    if (m === 12) are12 = total;
    if (moisPlafond === null && plafondCumul > 0 && total >= plafondCumul - 0.005) moisPlafond = m;
  }

  return {
    arceBrut: a.brut,
    arceNet: a.net,
    arceVersement: a.versement,
    droitsRestants: a.droitsRestants,
    plafondCumul,
    periodes,
    are12,
    are24: total,
    moisPlafond,
  };
}

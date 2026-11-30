/**
 * Répartitions salaire / dividendes comparées par le simulateur.
 * Ce fichier ne fait aucun calcul : il choisit seulement les niveaux de rémunération
 * à passer à scenarioSASU (src/lib/devenir-freelance/calculs.ts), côté serveur comme côté client.
 * Il n'importe pas calculs.ts, pour que le moteur de l'Urssaf ne soit chargé dans le navigateur
 * qu'au premier calcul : le plafond du taux réduit d'IS (IS_PLAFOND_TAUX_REDUIT) est passé en paramètre.
 */
export type SaisieSalaireDividendes = {
  /** Bénéfice de la société avant rémunération du président, en euros par an */
  benefice: number;
  /** Rémunération choisie : coût total pour la société (salaire brut et cotisations patronales), en euros par an */
  remuneration: number;
  /** Capital social, en euros (sert au calcul de la réserve légale) */
  capital: number;
};

export const SAISIE_DEFAUT: SaisieSalaireDividendes = { benefice: 80_000, remuneration: 30_000, capital: 1_000 };

export type Repartition = { cle: string; libelle: string; remuneration: number; choix?: boolean };

const arrondi = (n: number) => Math.round(n / 100) * 100;

export function repartitions(s: SaisieSalaireDividendes, plafondTauxReduitIS: number): Repartition[] {
  const b = Math.max(0, s.benefice);
  const choix = Math.min(Math.max(0, s.remuneration), b);
  const liste: Repartition[] = [
    { cle: "div", libelle: "Aucun salaire, tout en dividendes", remuneration: 0 },
    { cle: "q1", libelle: "25 % en salaire", remuneration: arrondi(b * 0.25) },
    { cle: "q2", libelle: "50 % en salaire", remuneration: arrondi(b * 0.5) },
    { cle: "q3", libelle: "75 % en salaire", remuneration: arrondi(b * 0.75) },
    { cle: "sal", libelle: "Tout en salaire", remuneration: b },
  ];
  if (b > plafondTauxReduitIS) {
    liste.push({
      cle: "is15",
      libelle: `Salaire qui ramène le bénéfice imposé à ${plafondTauxReduitIS.toLocaleString("fr-FR")} €`,
      remuneration: b - plafondTauxReduitIS,
    });
  }
  liste.push({ cle: "choix", libelle: "Votre répartition", remuneration: choix, choix: true });
  return liste.sort((x, y) => x.remuneration - y.remuneration || (x.choix ? 1 : -1));
}

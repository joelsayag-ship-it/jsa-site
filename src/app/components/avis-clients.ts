/** Avis Google réels de clients JSA Expertise (repris tels quels de la fiche Google). */
export const AVIS_CLIENTS = [
  { name: "Mickael F.", text: "Excellent expert-comptable de qualité ! Réactif, disponible et de bons conseils ! Je recommande !" },
  { name: "Remi B.", text: "Je recommande JSA Expertise. J'ai été accompagné de façon très professionnelle et nos échanges sont toujours très fluides. Valeur ajoutée remarquable sur les sujets fiscaux." },
  { name: "Michael L.", text: "Excellent cabinet comptable ! JSA Expertise m'accompagne depuis 2025 et j'en suis ravi. La gestion est moderne et fluide, et ils sont toujours disponibles." },
  { name: "Charlotte M.", text: "Cliente du cabinet, je recommande vivement l'accompagnement, l'expertise et la réactivité de Joël Sayag. Nous avons beaucoup de chance de pouvoir compter sur lui." },
  { name: "Lucie S.", text: "Joël est un expert-comptable réactif, à l'écoute. Je suis très satisfaite de son accompagnement ainsi que des outils qu'il propose (Tiime, super application)." },
  { name: "Benjamin T.", text: "Merci beaucoup pour l'accompagnement dans la gestion de ma première déclaration LMNP. Et pour les précieux conseils." },
  { name: "Julien B.", text: "Cabinet très réactif et efficace qui m'a aidé dans la création de mon entreprise. Merci à Joël." },
  { name: "Thomas D.", text: "Compétence, réactivité et disponibilité, je recommande vivement JSA Expertise." },
  { name: "Hannah-léa F.", text: "JSA Expertise est d'excellent conseil, humain et fiable." },
  { name: "Julien G.", text: "Je suis accompagné par Joël Sayag en tant qu'expert-comptable depuis quelques mois et je suis très satisfait de notre collaboration." },
];

/** Lien public vers les avis Google du cabinet. */
export const LIEN_AVIS_GOOGLE = "https://g.page/r/CTc5TfiZ6UlwEBM/review";

/**
 * Avis Google réels laissés par des clients venus pour une attestation ou un prévisionnel
 * (repris tels quels de la fiche Google, relevés le 27/12/2026).
 */
export const AVIS_ATTESTATIONS = [
  { name: "Yannick H.", text: "Super réactif et à l'écoute. Mon besoin a été bien compris et l'attestation réalisée très rapidement, conforme à ce qui était demandé. Je recommande." },
  { name: "Hugo P.", text: "Très bonne expérience avec Joël. Il a été réactif, professionnel et à l'écoute de mes besoins. Le travail a été réalisé rapidement et avec beaucoup de sérieux. Je recommande !" },
  { name: "Manon B.", text: "Un grand merci à Monsieur Sayag pour son accompagnement. Un expert-comptable à l'écoute, très réactif et de très bon conseil. Mon prévisionnel financier m'a été transmis en moins de 48 heures. Je recommande vivement ses services !" },
  { name: "Gaëlle C.", text: "Un très bon contact, à l'écoute de mon besoin et demande des documents pour commencer à traiter le dossier pour faire un devis précis, une grande rapidité dans l'échange ainsi que pour me fournir le document nécessaire. Je recommande" },
  { name: "Elsa L.", text: "Réactif, efficace, consciencieux, professionnel et humain une perle rare ! merci encore ! Je recommande" },
  { name: "Amine A.", text: "Très satisfait de la prestation ! Tout s'est déroulé comme convenu, avec sérieux et professionnalisme. Merci pour votre travail et bonne continuation. Je recommande sans hésitation !" },
  { name: "Fabrice D.", text: "Professionnel et efficace. Excellent expert-comptable." },
] as const;

export type AvisClient = { name: string; text: string };

/** Choisit des avis par prénom, dans l'ordre donné. */
export function avisParNoms(noms: string[]): AvisClient[] {
  return noms
    .map((n) => AVIS_ATTESTATIONS.find((a) => a.name === n))
    .filter((a): a is (typeof AVIS_ATTESTATIONS)[number] => Boolean(a));
}

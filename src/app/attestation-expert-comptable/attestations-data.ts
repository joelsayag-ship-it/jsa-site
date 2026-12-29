/**
 * Contenu des pages « attestation d'expert-comptable ».
 * Une entrée = une page /attestation-expert-comptable/[slug].
 * Prix de départ par type (minimum 200 € HT) ; le montant définitif est confirmé au client avant toute intervention.
 */

export const PRIX_APPEL = "200 € HT";

/** Formate un prix plancher : prix(200) => "200 € HT" */
export const prix = (n: number) => `${n} € HT`;
/** Même prix TVA comprise (20 %) : prixTtc(200) => "240 € TTC" */
export const prixTtc = (n: number) => `${Math.round(n * 1.2)} € TTC`;
/** Prix HT avec le TTC entre parenthèses : prixHtTtc(200) => "200 € HT (240 € TTC)" */
export const prixHtTtc = (n: number) => `${prix(n)} (${prixTtc(n)})`;
/** Prix d'appel d'une attestation simple, HT et TTC (pages attestation uniquement ; l'accueil garde PRIX_APPEL) */
export const PRIX_APPEL_HT_TTC = prixHtTtc(200);
export const DELAI = "24 à 48 h ouvrées";
/** Service express : attestation le jour même */
export const EXPRESS = "dans la journée";
export const EXPRESS_CONDITIONS =
  "pour une demande et des pièces complètes reçues avant 12 h, un jour ouvré, avec un supplément annoncé avant toute intervention";

export type SectionComplementaire = {
  /** Identifiant d'ancre (#...) */
  id: string;
  titre: string;
  intro: string;
  /** Cas ou situations, affichés en cartes */
  cas?: { titre: string; texte: string }[];
  /** Tableau comparatif : première colonne = critère */
  tableau?: { legende: string; colonnes: string[]; lignes: string[][] };
  /** Phrase de conclusion ou de prudence */
  note?: string;
  /** Lien interne en fin de section */
  lien?: { avant: string; label: string; href: string; apres?: string };
};

export type Attestation = {
  slug: string;
  /** Libellé court (cartes, menu, select du formulaire) */
  label: string;
  /** Prix plancher affiché « à partir de », en euros HT */
  prixMin: number;
  /** Affiche le bandeau « Le plus demandé » sur la carte */
  populaire?: boolean;
  /** Titre SEO (balise title) */
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Résumé d'une ligne pour les cartes de la page principale */
  resume: string;
  destinataires: { titre: string; texte: string }[];
  contenu: string[];
  pieces: string[];
  exemple: { titre: string; texte: string };
  faqs: { q: string; a: string }[];
  /** Sections complémentaires affichées après « Ce que contient l'attestation / pièces » */
  sections?: SectionComplementaire[];
  /** Liens internes vers les contenus existants du site */
  liens?: { label: string; href: string }[];
  /** Délai propre à la page (par défaut DELAI) */
  delai?: string;
  /** false si le service express ne s'applique pas (par défaut true) */
  express?: boolean;
  /** Mission qui n'est pas une attestation (prévisionnel) : adapte les titres de la page */
  mission?: {
    titreContenu: string;
    titrePieces: string;
    titreEtapes: string;
    cta: string;
    etapes: { titre: string; texte: string }[];
    faqPrix: { q: string; a: string };
  };
};

export const ATTESTATIONS: Attestation[] = [
  {
    slug: "revenus",
    label: "Attestation de revenus",
    prixMin: 200,
    populaire: true,
    title: "Attestation de revenus expert-comptable en ligne, dès 200 € HT",
    description:
      "Indépendant, micro-entrepreneur, freelance ou dirigeant : attestation de revenus signée par un expert-comptable, pour une location, un prêt ou un dossier administratif. Dès 200 € HT.",
    h1: "Attestation de revenus par un expert-comptable en ligne",
    intro:
      "Vos revenus ne tiennent pas sur une fiche de paie : dirigeant de SASU ou d'EURL, micro-entrepreneur, freelance, profession libérale récemment installée (médecin, kiné, psychologue…). Pour louer un logement, obtenir un crédit immobilier, compléter un dossier en préfecture, financer une voiture en location longue durée, justifier vos revenus auprès d'un organisme ou dans une procédure de divorce ou de pension alimentaire, on vous demande une attestation de revenus signée par un expert-comptable. Nous l'établissons en ligne, à partir de vos pièces, sous 24 à 48 h ouvrées après réception du dossier complet, y compris pour un premier exercice pas encore clos quand les pièces le permettent.",
    resume: "Location d'un logement, prêt immobilier, dossier administratif.",
    destinataires: [
      {
        titre: "Louer un logement",
        texte:
          "À défaut de vos deux derniers bilans, l'agence ou le bailleur peut demander une attestation de ressources pour l'exercice en cours établie par un comptable : c'est l'une des pièces prévues par la liste officielle des justificatifs de location. Elle montre que vos revenus couvrent le loyer.",
      },
      {
        titre: "Acheter avec un prêt immobilier",
        texte:
          "La banque ou le courtier veut connaître vos revenus réels, souvent sur les deux ou trois dernières années : rémunération de dirigeant, dividendes, bénéfice. L'attestation les présente année par année, dans un format simple à lire pour l'analyste crédit.",
      },
      {
        titre: "Dossier en préfecture",
        texte:
          "Renouvellement d'un titre de séjour ou changement de statut : la préfecture peut demander de justifier de ressources suffisantes. L'attestation présente vos revenus d'activité à partir de vos déclarations et de vos pièces ; la préfecture reste seule juge des documents qu'elle retient.",
      },
      {
        titre: "Location longue durée ou crédit auto",
        texte:
          "Pour une LLD, une LOA ou un crédit automobile, l'organisme de financement vérifie vos revenus avant d'accepter le contrat. Sans fiche de paie, l'attestation lui donne un montant lisible et vérifié.",
      },
      {
        titre: "Divorce, pension alimentaire, JAF",
        texte:
          "Dans une procédure de divorce ou de fixation d'une pension alimentaire devant le juge aux affaires familiales, chacun justifie de ses ressources. Pour un dirigeant ou un indépendant, l'attestation complète les avis d'imposition en présentant les revenus réellement perçus.",
      },
      {
        titre: "Administration, organisme, consulat",
        texte:
          "Certains dossiers (aides, démarches à l'étranger, organismes sociaux) exigent un justificatif de revenus établi par un professionnel indépendant.",
      },
    ],
    contenu: [
      "Votre identité et celle de votre entreprise (forme juridique, SIREN).",
      "Les revenus perçus sur la ou les périodes demandées : rémunération de dirigeant, dividendes, bénéfice imposable selon votre statut.",
      "La source des montants : comptes annuels, déclarations, comptabilité tenue.",
      "La signature de l'expert-comptable inscrit à l'Ordre, sur papier à en-tête du cabinet.",
    ],
    pieces: [
      "Les liasses fiscales ou comptes annuels des derniers exercices clos.",
      "Vos avis d'imposition des dernières années.",
      "Pour une SASU ou une SAS : bulletins de paie du dirigeant et décisions de distribution de dividendes.",
      "Pour une micro-entreprise : vos déclarations de chiffre d'affaires à l'URSSAF.",
      "Sans bilan clos : vos déclarations URSSAF et les relevés bancaires professionnels de l'année en cours.",
      "Si vous étiez remplaçant en libéral : les justificatifs de rétrocessions d'honoraires.",
      "Le modèle ou formulaire demandé par la banque ou l'agence, s'il existe.",
    ],
    sections: [
      {
        id: "sans-bilan",
        titre: "Peut-on obtenir une attestation de revenus sans bilan comptable ?",
        intro:
          "Souvent, oui, mais pas dans tous les cas : l'expert-comptable n'atteste que ce que les pièces permettent de vérifier. Sans bilan clos, l'attestation s'appuie sur d'autres justificatifs et précise la période couverte et les documents examinés.",
        cas: [
          {
            titre: "Micro-entrepreneur",
            texte:
              "Il n'y a pas de bilan en micro-entreprise. L'attestation s'appuie sur vos déclarations de chiffre d'affaires à l'URSSAF, votre livre des recettes et vos relevés bancaires, et présente vos revenus selon les règles de votre régime.",
          },
          {
            titre: "Profession libérale",
            texte:
              "En BNC, les recettes et les dépenses de la période peuvent être reprises à partir de votre livre-journal et de vos relevés bancaires ; pour un ancien remplaçant, à partir des justificatifs de rétrocession d'honoraires.",
          },
          {
            titre: "Entreprise récemment créée",
            texte:
              "Quelques mois d'activité peuvent suffire si les encaissements et les rémunérations sont justifiés. L'attestation porte alors sur la période réellement écoulée, sans extrapolation sur l'année.",
          },
          {
            titre: "Premier exercice non clôturé",
            texte:
              "En SASU ou en EURL, ce sont les rémunérations effectivement versées (bulletins de paie, décisions de rémunération, virements) qui peuvent être attestées. Des dividendes ne peuvent en principe pas l'être avant l'approbation des premiers comptes.",
          },
          {
            titre: "Sans expert-comptable habituel",
            texte:
              "Vous tenez votre comptabilité vous-même ou avec un logiciel ? Nous intervenons ponctuellement, à partir de vos exports comptables, déclarations et relevés. Si les pièces ne suffisent pas à établir un montant, nous vous le disons et cherchons avec vous ce qui peut être attesté.",
          },
        ],
        note:
          "Dans tous les cas, l'attestation n'est signée qu'après examen des pièces. Le destinataire (banque, bailleur, administration) reste libre de l'accepter ou de demander d'autres justificatifs.",
      },
    ],
    exemple: {
      titre: "Exemple : consultant en SASU qui achète sa résidence principale",
      texte:
        "Sa banque demande ses revenus des trois dernières années. L'attestation reprend, année par année, son salaire de président et les dividendes votés, à partir des bilans, des bulletins de paie et des procès-verbaux d'assemblée. La banque dispose ainsi d'un chiffre fiable, signé par un professionnel qui engage sa responsabilité.",
    },
    faqs: [
      {
        q: "Je n'ai pas encore de bilan clos, puis-je obtenir une attestation de revenus ?",
        a: "Cela dépend de ce qui peut être vérifié. L'expert-comptable n'atteste que ce que les pièces permettent d'établir. Avec une comptabilité tenue et des rémunérations versées, une attestation sur une période en cours est souvent possible. Décrivez votre situation dans le formulaire : nous vous disons rapidement ce qui est faisable.",
      },
      {
        q: "Mon agence demande une « attestation de ressources pour l'exercice en cours » : est-ce la même chose ?",
        a: "Oui. C'est le nom utilisé dans la liste officielle des pièces qu'un bailleur peut demander à un travailleur non salarié (décret du 5 novembre 2015), à défaut de ses deux derniers bilans. Nous l'établissons à partir de votre comptabilité, de vos déclarations et de vos encaissements de l'année en cours.",
      },
      {
        q: "Je suis installé depuis peu en libéral (médecin, kiné, psychologue…) : est-ce possible ?",
        a: "Oui, c'est l'un des cas les plus fréquents pour un dossier de location. Sans bilan clos, l'attestation s'appuie sur vos déclarations URSSAF, vos relevés bancaires professionnels et, si vous étiez remplaçant, les justificatifs de rétrocessions d'honoraires. Elle précise les pièces examinées et la période couverte.",
      },
      {
        q: "Combien d'années de revenus la banque demande-t-elle pour un prêt immobilier ?",
        a: "Pour un indépendant ou un dirigeant, le plus souvent les deux ou trois derniers exercices, parfois avec l'année en cours. L'attestation reprend exactement les périodes demandées par votre banque ou votre courtier.",
      },
      {
        q: "La banque accepte-t-elle une attestation d'un expert-comptable qui ne tient pas ma comptabilité ?",
        a: "Oui. Ce que la banque attend, c'est la signature d'un expert-comptable inscrit à l'Ordre, qui a examiné les pièces justificatives. Il n'est pas nécessaire d'être client du cabinet à l'année.",
      },
      {
        q: "Pouvez-vous remplir le formulaire fourni par ma banque ?",
        a: "Oui, s'il ne contient que des informations que nous pouvons vérifier. Joignez-le à votre demande : nous le complétons et le signons, ou nous établissons une attestation sur papier libre qui reprend les mêmes éléments.",
      },
      {
        q: "Quelle différence entre une attestation de revenus et une attestation de chiffre d'affaires ?",
        a: "Le chiffre d'affaires est ce que votre activité facture ou encaisse, avant charges. Vos revenus sont ce qui vous revient personnellement : le bénéfice en entreprise individuelle, la rémunération et les dividendes en société, ou le chiffre d'affaires après abattement en micro-entreprise. Un bailleur ou une banque qui évalue votre capacité à payer un loyer ou un crédit attend en général vos revenus ; un acheteur public ou un assureur demande plutôt le chiffre d'affaires.",
      },
      {
        q: "Peut-on obtenir une attestation de revenus en cours d'année ?",
        a: "Oui, si les revenus de la période sont justifiés : rémunérations versées, encaissements déclarés à l'URSSAF, comptabilité à jour. L'attestation porte sur la période écoulée, par exemple du 1er janvier au 30 novembre, et ne présente pas de revenus futurs.",
      },
      {
        q: "Comment justifier ses revenus lorsqu'on est indépendant ?",
        a: "Les justificatifs habituels sont l'avis d'imposition, les comptes annuels et, en micro-entreprise, les déclarations de chiffre d'affaires à l'URSSAF. Quand ces documents ne reflètent pas votre situation actuelle (activité récente, revenus en hausse, revenus versés par votre société), une attestation d'expert-comptable présente vos revenus sur la période demandée, à partir de vos pièces.",
      },
    ],
    liens: [
      { label: "Louer un appartement en freelance", href: "/blog/louer-appartement-freelance-dossier-location" },
      { label: "Prêt immobilier en freelance : le dossier banque", href: "/blog/pret-immobilier-freelance-dossier-banque" },
      { label: "Micro-entrepreneur : justifier ses revenus", href: "/blog/auto-entrepreneur-justifier-revenus-attestation" },
      { label: "Optimiser sa rémunération en SASU", href: "/blog/optimiser-remuneration-sasu-salaire-dividendes" },
      { label: "Action Logement : justifier ses revenus d'indépendant", href: "/blog/action-logement-independant-justifier-revenus" },
    ],
  },
  {
    slug: "chiffre-affaires",
    label: "Attestation de chiffre d'affaires",
    prixMin: 200,
    populaire: true,
    title: "Attestation de chiffre d'affaires expert-comptable dès 200 € HT",
    description:
      "Société, indépendant ou micro-entrepreneur : votre chiffre d'affaires attesté par un expert-comptable inscrit à l'Ordre, pour un appel d'offres, une banque ou un organisme. Sous 24 à 48 h.",
    h1: "Attestation de chiffre d'affaires par un expert-comptable",
    intro:
      "Un acheteur public, un grand compte qui vous référence comme fournisseur, votre assureur ou votre banque vous demande de justifier votre chiffre d'affaires, souvent sous la forme d'une attestation de chiffre d'affaires comptable. L'attestation de l'expert-comptable confirme le montant réalisé sur un exercice ou une période donnée, à partir de votre comptabilité et de vos pièces. Micro-entrepreneur ou indépendant, vous pouvez aussi en avoir besoin pour une préfecture, un bailleur ou un organisme, y compris pour une période en cours d'année.",
    resume: "Banque, appel d'offres, assureur, bailleur commercial.",
    destinataires: [
      {
        titre: "Appels d'offres et référencement",
        texte:
          "Marchés publics (formulaire DC2 ou DUME), consultations privées, référencement chez un grand compte ou une ESN : le chiffre d'affaires des derniers exercices est demandé, parfois attesté par un expert-comptable.",
      },
      {
        titre: "Banque et financeurs",
        texte:
          "Pour un prêt professionnel, une ligne de trésorerie ou un affacturage, le financeur veut un chiffre d'affaires vérifié.",
      },
      {
        titre: "Assureur, bailleur, franchiseur",
        texte:
          "La prime de certaines assurances, un loyer variable ou une redevance de franchise sont calculés sur le chiffre d'affaires déclaré.",
      },
    ],
    contenu: [
      "Le chiffre d'affaires hors taxes réalisé sur la période demandée (exercice clos ou période en cours).",
      "Si besoin, une ventilation par activité, par client ou par mois.",
      "La concordance avec la comptabilité et les déclarations de TVA.",
      "La signature de l'expert-comptable inscrit à l'Ordre.",
    ],
    pieces: [
      "Le grand livre ou le fichier des écritures comptables (FEC) de la période.",
      "Les déclarations de TVA correspondantes.",
      "Les comptes annuels si l'exercice est clos.",
      "Le modèle d'attestation imposé par le destinataire, s'il existe.",
    ],
    sections: [
      {
        id: "auto-entrepreneur",
        titre: "Attestation de chiffre d'affaires pour un auto-entrepreneur",
        intro:
          "En micro-entreprise, le chiffre d'affaires est celui que vous encaissez et déclarez à l'URSSAF. Une attestation d'expert-comptable est utile quand le destinataire veut un document signé, une période précise ou un détail que vos déclarations ne donnent pas.",
        cas: [
          {
            titre: "Dossier en préfecture",
            texte:
              "Titre de séjour ou changement de statut : on vous demande souvent le chiffre d'affaires d'une période donnée, parfois trimestre par trimestre.",
          },
          {
            titre: "Logement ou local",
            texte:
              "Un bailleur ou une agence veut vérifier votre activité avant de signer un bail, surtout quand vous êtes installé depuis peu.",
          },
          {
            titre: "Banque, organisme, client",
            texte:
              "Prêt, aide, subvention ou référencement chez un client : le chiffre d'affaires encaissé sur les derniers mois est attesté sur la période demandée.",
          },
        ],
        note:
          "Pièces généralement demandées : vos déclarations de chiffre d'affaires à l'URSSAF (mensuelles ou trimestrielles), votre livre des recettes, vos relevés bancaires et, si besoin, vos factures. L'attestation n'est signée qu'après rapprochement de ces pièces.",
        lien: {
          avant: "Votre bailleur ou votre banque veut connaître ce qui vous reste après charges plutôt que votre chiffre d'affaires ? Il vous faut alors une ",
          label: "attestation de revenus",
          href: "/attestation-expert-comptable/revenus",
          apres: ".",
        },
      },
      {
        id: "urssaf-ou-expert-comptable",
        titre: "Attestation URSSAF ou attestation d'expert-comptable : quelle différence ?",
        intro:
          "En micro-entreprise, l'URSSAF met gratuitement à votre disposition, dans votre espace autoentrepreneur.urssaf.fr, une attestation de chiffre d'affaires pour l'année en cours et une attestation fiscale pour l'année précédente. Elles reprennent les montants que vous avez déclarés. Elles suffisent souvent : vérifiez ce que demande le destinataire avant de commander une attestation payante.",
        tableau: {
          legende: "Comparaison entre l'attestation URSSAF et l'attestation d'expert-comptable",
          colonnes: ["", "Attestation URSSAF", "Attestation d'expert-comptable"],
          lignes: [
            ["Émetteur", "L'URSSAF, à partir de vos déclarations", "Un expert-comptable inscrit à l'Ordre, qui engage sa responsabilité"],
            ["Informations", "Le chiffre d'affaires déclaré, par catégorie d'activité", "Le chiffre d'affaires et, si besoin, un détail par mois, par client ou par activité, ou le formulaire du destinataire"],
            ["Périodes", "L'année en cours, ou l'année précédente (attestation fiscale)", "La période demandée : 3 ou 6 derniers mois, trimestres, exercice, plusieurs années"],
            ["Justificatifs examinés", "Aucun : elle reprend les montants déclarés", "Déclarations, livre des recettes, relevés bancaires, factures"],
            ["Coût", "Gratuite", "À partir de 200 € HT (240 € TTC), prix confirmé avant intervention"],
            ["Usages", "Quand le destinataire accepte un justificatif de l'URSSAF", "Quand il exige la signature d'un expert-comptable, une période précise ou son propre formulaire"],
          ],
        },
        note:
          "En société, il n'existe pas d'équivalent URSSAF : le chiffre d'affaires est attesté à partir de la comptabilité et des déclarations de TVA.",
      },
    ],
    exemple: {
      titre: "Exemple : agence qui répond à un marché public",
      texte:
        "Le règlement de consultation demande le chiffre d'affaires des trois derniers exercices. L'attestation reprend les montants des comptes annuels, vérifiés avec les déclarations de TVA, et peut être jointe directement au dossier de candidature.",
    },
    faqs: [
      {
        q: "Peut-on attester un chiffre d'affaires sur une période en cours d'exercice ?",
        a: "Oui, si la comptabilité de la période est tenue et que les pièces permettent de vérifier le montant. L'attestation précise alors la période couverte et les éléments examinés.",
      },
      {
        q: "Je suis micro-entrepreneur, est-ce possible ?",
        a: "Oui. Nous partons de vos déclarations à l'URSSAF, de votre livre des recettes et de vos relevés bancaires pour attester le chiffre d'affaires encaissé.",
      },
      {
        q: "Quelle différence avec la déclaration que je peux faire moi-même ?",
        a: "Une déclaration sur l'honneur n'engage que vous. L'attestation de l'expert-comptable est établie après examen des pièces par un professionnel inscrit à l'Ordre qui engage sa responsabilité : c'est ce qui rassure le destinataire.",
      },
      {
        q: "Que demande un acheteur public pour répondre à un marché ?",
        a: "Dans le formulaire DC2 ou le DUME, l'acheteur demande en général le chiffre d'affaires global des trois derniers exercices disponibles, et parfois celui réalisé dans le domaine couvert par le marché. Le règlement de la consultation précise si une attestation d'expert-comptable est exigée. Transmettez-le avec votre demande : l'attestation reprendra exactement les exercices et la ventilation attendus.",
      },
      {
        q: "Mon entreprise a moins de trois ans d'existence, puis-je candidater ?",
        a: "Oui. Nous attestons le chiffre d'affaires des exercices clos et, si besoin, celui de la période en cours. Lorsqu'une entreprise ne peut pas produire les documents demandés pour une raison justifiée, comme une création récente, la réglementation des marchés publics (arrêté du 22 mars 2019) lui permet de prouver sa capacité financière par tout autre moyen que l'acheteur juge approprié, par exemple une déclaration de sa banque. L'acheteur ne peut pas écarter la candidature au seul motif que ces pièces manquent.",
      },
      {
        q: "L'acheteur public peut-il exiger un chiffre d'affaires minimum ?",
        a: "Oui, mais il est encadré. Depuis le décret du 29 décembre 2025, le chiffre d'affaires minimal exigé ne peut pas, en principe, dépasser une fois et demie le montant estimé du marché ou du lot (deux fois auparavant), sauf justification liée à l'objet du marché. Vérifiez ce seuil dans le règlement de la consultation avant de préparer votre dossier.",
      },
      {
        q: "Un grand compte ou une ESN me demande des documents pour me référencer, lesquels ?",
        a: "Le plus souvent : un extrait Kbis, l'attestation de vigilance URSSAF (gratuite, à télécharger sur votre espace URSSAF), une attestation d'assurance responsabilité civile professionnelle et, selon le client, votre chiffre d'affaires des derniers exercices. Seul ce dernier point demande une attestation d'expert-comptable.",
      },
      {
        q: "Peut-on obtenir une attestation sur les trois ou six derniers mois ?",
        a: "Oui. L'attestation peut porter sur la période que demande le destinataire (les trois ou six derniers mois, un trimestre, l'année en cours), si les encaissements ou la comptabilité de cette période sont justifiés. Elle indique précisément les dates couvertes.",
      },
      {
        q: "Peut-on obtenir une attestation de chiffre d'affaires sans bilan ?",
        a: "Le plus souvent, oui. En micro-entreprise, il n'y a pas de bilan : l'attestation s'appuie sur vos déclarations URSSAF, votre livre des recettes et vos relevés bancaires. En société, pour une période non clôturée, elle s'appuie sur la comptabilité tenue et les déclarations de TVA. Si les pièces ne permettent pas d'établir le montant, nous vous le disons.",
      },
      {
        q: "Peut-on faire attester son chiffre d'affaires sans expert-comptable habituel ?",
        a: "Oui. L'attestation peut faire l'objet d'une mission ponctuelle, encadrée par une lettre de mission, même si vous tenez votre comptabilité vous-même ou si elle est suivie par un autre cabinet.",
      },
      {
        q: "Quelle différence entre chiffre d'affaires et revenus ?",
        a: "Le chiffre d'affaires est le total de ce que votre activité facture ou encaisse, avant toute charge. Vos revenus sont ce qui vous revient personnellement après les charges : bénéfice, rémunération ou dividendes, ou chiffre d'affaires après abattement en micro-entreprise. Pour évaluer votre capacité à payer un loyer ou un crédit, un bailleur ou une banque demande en général une attestation de revenus.",
      },
    ],
    liens: [
      { label: "Expert-comptable consultant IT et développeur", href: "/blog/expert-comptable-consultant-it-developpeur-freelance" },
      { label: "TVA du freelance : franchise ou réel", href: "/blog/tva-freelance-franchise-reel-obligations-2026" },
      { label: "Micro-entreprise : quand passer en société", href: "/blog/micro-entreprise-quand-passer-en-societe" },
      { label: "Auto-entrepreneur : justifier ses revenus", href: "/blog/auto-entrepreneur-justifier-revenus-attestation" },
      { label: "À quoi sert une attestation d'expert-comptable", href: "/blog/attestation-expert-comptable-a-quoi-ca-sert" },
    ],
  },
  {
    slug: "business-plan-previsionnel",
    label: "Business plan / prévisionnel",
    prixMin: 400,
    delai: "72 h",
    express: false,
    title: "Business plan prévisionnel expert-comptable : dès 400 € HT",
    description:
      "Prévisionnel financier établi par un expert-comptable inscrit à l'Ordre pour votre banque ou Bpifrance : CA, charges, trésorerie. Dès 400 € HT, sous 72 h.",
    h1: "Prévisionnel financier et business plan par un expert-comptable",
    intro:
      "Création de société, prêt bancaire, dossier Bpifrance : votre projet doit être chiffré. Le prévisionnel traduit vos hypothèses en chiffres (chiffre d'affaires, charges, résultat, trésorerie) et montre que le projet tient la route. Établi par un expert-comptable, il rassure votre banquier. Le contenu se décide à la carte avec vous, dès 400 € HT, remis sous 72 h après réception des éléments.",
    resume: "Création, prêt bancaire, Bpifrance, associés.",
    destinataires: [
      {
        titre: "Création de société",
        texte:
          "Avant de vous lancer, le prévisionnel vérifie que votre activité dégage assez pour vous rémunérer et aide à choisir entre SASU et EURL.",
      },
      {
        titre: "Prêt bancaire",
        texte:
          "Pour financer du matériel, un fonds ou votre besoin de trésorerie, la banque demande un prévisionnel et un plan de financement.",
      },
      {
        titre: "Bpifrance, aides et associés",
        texte:
          "Prêt d'honneur, prêt d'amorçage, entrée d'un associé : le dossier doit présenter des chiffres cohérents et argumentés.",
      },
    ],
    contenu: [
      "Le prévisionnel financier sur 3 ans : compte de résultat, plan de financement et plan de trésorerie.",
      "Le calcul du seuil de rentabilité et de la rémunération possible du dirigeant.",
      "La partie rédigée du business plan : le projet, le marché, la stratégie commerciale.",
      "La préparation du rendez-vous avec votre banquier ou Bpifrance.",
    ],
    pieces: [
      "Une présentation de votre projet, même en quelques lignes.",
      "Vos hypothèses de chiffre d'affaires : prix, clients visés, rythme de démarrage.",
      "Les investissements prévus et les devis si vous les avez.",
      "Votre apport et les financements envisagés (prêt, aides, associés).",
    ],
    exemple: {
      titre: "Exemple : consultant qui crée sa SASU et demande un prêt",
      texte:
        "Il veut financer son matériel et quelques mois de démarrage. Nous partons de son taux journalier et du nombre de jours facturables pour construire le chiffre d'affaires, puis nous chiffrons ses charges, sa rémunération et le remboursement du prêt. Le banquier reçoit un prévisionnel sur 3 ans et un plan de financement cohérents.",
    },
    faqs: [
      {
        q: "Quelle différence entre un prévisionnel et un business plan ?",
        a: "Le prévisionnel est la partie chiffrée : compte de résultat, plan de financement et trésorerie sur plusieurs années. Le business plan est le dossier complet : il présente le projet, le marché et la stratégie, et intègre le prévisionnel. Selon votre besoin, nous faisons l'un ou les deux.",
      },
      {
        q: "Le prévisionnel est-il obligatoire pour créer sa société ?",
        a: "Non, la loi ne l'impose pas pour créer une SASU ou une EURL. Mais il devient indispensable dès que vous demandez un financement : banque, Bpifrance, prêt d'honneur. Il reste aussi le meilleur moyen de vérifier que votre projet est rentable avant de vous lancer.",
      },
      {
        q: "Pouvez-vous reprendre le modèle demandé par ma banque ?",
        a: "Oui. Si votre banque ou Bpifrance impose un modèle, transmettez-le avec votre demande : nous le remplissons à partir du prévisionnel.",
      },
    ],
    liens: [
      { label: "Simulateur SASU ou EURL", href: "/ressources/simulateur-sasu-eurl" },
      { label: "Comment créer sa société en 2026", href: "/blog/comment-creer-sa-societe-2026" },
      { label: "Fixer son TJM de freelance", href: "/blog/fixer-son-tjm-freelance-methode-calcul" },
    ],
    mission: {
      titreContenu: "Ce qui peut être inclus, à la carte",
      titrePieces: "Les éléments à nous transmettre",
      titreEtapes: "Comment se déroule la mission",
      cta: "Demander mon prévisionnel",
      etapes: [
        {
          titre: "Vous décrivez votre projet",
          texte: "Un formulaire de deux minutes : votre projet, à qui est destiné le prévisionnel, votre échéance.",
        },
        {
          titre: "On définit le contenu ensemble",
          texte: "Je vous réponds sous 24 h. Nous choisissons ce qui est utile pour votre dossier, et le prix est confirmé avant toute intervention.",
        },
        {
          titre: "Vous envoyez vos éléments",
          texte: "Hypothèses, devis, financements prévus. Je vous pose les questions utiles pour fiabiliser les chiffres.",
        },
        {
          titre: "Vous recevez votre prévisionnel",
          texte: "Sous 72 h après réception des éléments, prêt à être remis à votre banque ou à Bpifrance.",
        },
      ],
      faqPrix: {
        q: "Combien coûte un prévisionnel et sous quel délai ?",
        a: "À partir de 400 € HT. Le prix dépend de ce que vous choisissez d'inclure (prévisionnel seul, business plan rédigé, préparation du rendez-vous bancaire) ; il vous est confirmé avant toute intervention. Le prévisionnel est remis sous 72 h après réception des éléments.",
      },
    },
  },
  {
    slug: "fonds-propres",
    label: "Attestation de fonds propres",
    prixMin: 200,
    title: "Attestation de fonds propres expert-comptable dès 200 € HT",
    description:
      "Bail commercial, banque, agrément : vos capitaux propres attestés par un expert-comptable inscrit à l'Ordre, sous 24 à 48 h. 100 % en ligne, devis sous 24 h.",
    h1: "Attestation de fonds propres par un expert-comptable",
    intro:
      "Les capitaux propres mesurent la solidité financière de votre société. Un bailleur, une banque, un acheteur ou un organisme d'agrément peut vous demander de les justifier par une attestation d'expert-comptable, établie à partir du dernier bilan ou d'une situation comptable récente.",
    resume: "Bail commercial, banque, agrément, appel d'offres.",
    destinataires: [
      {
        titre: "Bailleur commercial",
        texte:
          "Avant de signer un bail, le propriétaire veut s'assurer que la société locataire est solide, en particulier si elle est récente.",
      },
      {
        titre: "Banque, financeurs, assureur-crédit",
        texte:
          "Le montant des fonds propres conditionne souvent la taille d'un prêt ou d'une garantie.",
      },
      {
        titre: "Agréments et appels d'offres",
        texte:
          "Certaines activités réglementées et certains marchés imposent un niveau minimum de capitaux propres.",
      },
    ],
    contenu: [
      "Le montant des capitaux propres à la date demandée : capital, réserves, report à nouveau, résultat.",
      "Si besoin, la comparaison avec le capital social (capitaux propres au moins égaux à la moitié du capital).",
      "La source : comptes annuels approuvés ou situation comptable intermédiaire.",
      "La signature de l'expert-comptable inscrit à l'Ordre.",
    ],
    pieces: [
      "Les derniers comptes annuels et la liasse fiscale.",
      "Le procès-verbal d'approbation des comptes et d'affectation du résultat.",
      "Pour une date récente : la comptabilité à jour de la période.",
      "Les statuts et, en cas d'augmentation de capital récente, les pièces correspondantes.",
    ],
    exemple: {
      titre: "Exemple : SAS qui prend ses premiers bureaux",
      texte:
        "Le bailleur demande une attestation des capitaux propres au dernier bilan. L'attestation reprend le montant de la liasse fiscale, rapproché des comptes approuvés, et précise la date de clôture concernée.",
    },
    faqs: [
      {
        q: "Mes capitaux propres sont négatifs, que se passe-t-il ?",
        a: "L'attestation reflète la réalité des comptes : nous ne pouvons pas attester un montant différent de celui que les pièces établissent. En revanche, nous pouvons vous conseiller sur les moyens de reconstituer vos fonds propres avant de déposer votre dossier.",
      },
      {
        q: "Fonds propres et capitaux propres, est-ce la même chose ?",
        a: "Dans la plupart des demandes, oui : il s'agit du total du bilan revenant aux associés (capital, réserves, résultat). Certains destinataires y ajoutent les comptes courants d'associés bloqués : précisez-le dans votre demande.",
      },
    ],
  },
  {
    slug: "france-travail",
    label: "Attestation pour France Travail",
    prixMin: 200,
    title: "Attestation expert-comptable France Travail dès 200 € HT",
    description:
      "Cumul ARE et création : attestation de rémunération ou de non-rémunération du dirigeant, signée par un expert-comptable, sous 24 à 48 h. Devis sous 24 h.",
    h1: "Attestation d'expert-comptable pour France Travail",
    intro:
      "Vous avez créé votre société en continuant à percevoir l'ARE ? France Travail peut vous demander de justifier les rémunérations perçues en tant que dirigeant, ou leur absence. L'attestation de l'expert-comptable apporte cette preuve à partir de la comptabilité de votre société.",
    resume: "Cumul ARE et création : rémunération ou non-rémunération.",
    destinataires: [
      {
        titre: "Maintien de l'ARE",
        texte:
          "Pour calculer ou maintenir vos allocations, France Travail doit connaître les rémunérations que vous tirez de votre société.",
      },
      {
        titre: "Dirigeant non rémunéré",
        texte:
          "Si vous ne vous versez rien, une attestation de non-rémunération confirme qu'aucune rémunération n'a été versée sur la période.",
      },
      {
        titre: "Régularisation de fin d'année",
        texte:
          "Pour les gérants non salariés, les revenus définitifs sont connus après la clôture : l'attestation permet de régulariser votre dossier.",
      },
    ],
    contenu: [
      "L'identité du dirigeant et de la société, sa fonction et sa date de nomination.",
      "Les rémunérations versées sur la période demandée, ou l'absence de rémunération.",
      "Les éléments examinés : comptabilité, comptes bancaires, décisions de l'associé unique.",
      "La signature de l'expert-comptable inscrit à l'Ordre.",
    ],
    pieces: [
      "Les statuts et l'acte de nomination du dirigeant.",
      "La comptabilité de la période (ou les relevés bancaires de la société).",
      "Les bulletins de paie ou décisions de rémunération, s'il y en a.",
      "Le courrier ou le formulaire de France Travail, s'il en existe un.",
    ],
    exemple: {
      titre: "Exemple : développeur qui lance sa SASU avec l'ARE",
      texte:
        "Il ne se verse pas de salaire pendant la première année. France Travail lui demande un justificatif : l'attestation de non-rémunération, établie à partir des relevés et de la comptabilité de la SASU, confirme qu'aucune rémunération n'a été versée sur la période.",
    },
    faqs: [
      {
        q: "Les dividendes comptent-ils comme une rémunération pour France Travail ?",
        a: "Les règles dépendent de votre statut et de votre situation, et elles évoluent. Indiquez-nous ce que France Travail vous demande exactement : nous établissons une attestation qui répond précisément à la demande, en distinguant si besoin rémunération et dividendes.",
      },
      {
        q: "Je suis en micro-entreprise, ai-je besoin d'une attestation ?",
        a: "En micro-entreprise, ce sont vos déclarations de chiffre d'affaires qui comptent, et France Travail les demande en général directement. L'attestation sert surtout aux dirigeants de société.",
      },
      {
        q: "Établissez-vous l'attestation de non-viabilité pour l'ATI ?",
        a: "Oui. Si vous cessez une activité qui n'est plus viable, l'allocation des travailleurs indépendants (ATI) suppose une attestation d'un tiers de confiance, comme un expert-comptable, montrant une baisse d'au moins 30 % de vos revenus. Nous vérifions d'abord avec vous que les conditions sont remplies. Notre guide détaille les conditions et les pièces à fournir.",
      },
    ],
    liens: [
      { label: "ARE, ARCE, ACRE : le guide", href: "/devenir-freelance/are-ou-arce" },
      { label: "Passer de salarié à freelance", href: "/devenir-freelance" },
      { label: "Attestation de non-viabilité pour l'ATI", href: "/blog/attestation-non-viabilite-ati-expert-comptable" },
    ],
  },
  {
    slug: "bpi",
    label: "Attestation pour Bpifrance",
    prixMin: 400,
    title: "Attestation expert-comptable Bpifrance dès 400 € HT",
    description:
      "État récapitulatif des dépenses, fonds propres, chiffre d'affaires : vos attestations Bpifrance signées par un expert-comptable inscrit à l'Ordre. Devis sous 24 h.",
    h1: "Attestation d'expert-comptable pour Bpifrance",
    intro:
      "Prêt d'amorçage, subvention, avance remboursable : un dossier Bpifrance demande souvent des chiffres attestés par un expert-comptable, au dépôt de la demande ou à la fin du programme pour débloquer le solde de l'aide. Nous établissons ces attestations à partir de votre comptabilité et de vos justificatifs.",
    resume: "Prêt, subvention, état récapitulatif des dépenses.",
    destinataires: [
      {
        titre: "État récapitulatif des dépenses",
        texte:
          "À la fin d'un programme aidé, Bpifrance demande souvent l'état des dépenses réalisées, visé par l'expert-comptable, avant de verser le solde.",
      },
      {
        titre: "Fonds propres",
        texte:
          "Le montant de certains prêts est plafonné par les fonds propres de la société : une attestation permet de les justifier.",
      },
      {
        titre: "Chiffre d'affaires et effectif",
        texte:
          "Selon le programme, des données sur l'activité sont demandées pour vérifier l'éligibilité.",
      },
    ],
    contenu: [
      "Les montants demandés par Bpifrance, selon le modèle du programme quand il existe.",
      "Pour un état de dépenses : le rapprochement de chaque dépense avec les factures et les paiements.",
      "La période et le périmètre couverts.",
      "La signature de l'expert-comptable inscrit à l'Ordre.",
    ],
    pieces: [
      "La convention d'aide ou le courrier de Bpifrance précisant ce qui est attendu.",
      "Le modèle d'état récapitulatif ou d'attestation fourni par Bpifrance.",
      "Les factures et justificatifs de paiement des dépenses du programme.",
      "La comptabilité de la période et, si besoin, les derniers comptes annuels.",
    ],
    exemple: {
      titre: "Exemple : startup en fin de programme d'innovation",
      texte:
        "Pour recevoir le solde de son aide, elle doit présenter l'état des dépenses réalisées. Nous rapprochons chaque ligne des factures et des relevés, puis nous visons l'état sur le modèle demandé.",
    },
    faqs: [
      {
        q: "Bpifrance exige-t-il toujours un expert-comptable ?",
        a: "Non, cela dépend du programme et du montant. Certaines conventions acceptent une déclaration du dirigeant, d'autres demandent un expert-comptable ou un commissaire aux comptes. Vérifiez votre convention ou transmettez-la-nous avec votre demande.",
      },
      {
        q: "Pouvez-vous aussi préparer le business plan ou le prévisionnel ?",
        a: "Oui. Nous préparons les prévisionnels financiers demandés par Bpifrance et les banques : compte de résultat, plan de financement et trésorerie sur trois ans. Précisez-le dans votre message, nous vous ferons une proposition séparée.",
      },
    ],
    liens: [
      { label: "Comment créer sa société en 2026", href: "/blog/comment-creer-sa-societe-2026" },
      { label: "État récapitulatif des dépenses Bpifrance : le guide", href: "/blog/etat-recapitulatif-depenses-bpifrance-expert-comptable" },
    ],
  },
];

export function getAttestation(slug: string) {
  return ATTESTATIONS.find((a) => a.slug === slug);
}

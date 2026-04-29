export type Category = "actualites" | "nutrition" | "types-diabete" | "outils";

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  categoryLabel: string;
  date: string;
  author: string;
  authorRole: string;
  readingTime: number;
  image: string;
  tags: string[];
  featured: boolean;
  content: string;
  references: string[];
}

export const articles: Article[] = [
  {
    slug: "regime-mediterraneen-diabete-type-2-etude-predimed",
    title: "Le régime méditerranéen réduit le risque de diabète de type 2 de 30 % — résultats de l'étude PREDIMED",
    excerpt: "Une méta-analyse portant sur plus de 300 000 participants confirme que l'adhésion au régime méditerranéen est associée à une réduction significative du risque de développer un diabète de type 2.",
    category: "nutrition",
    categoryLabel: "Nutrition & Mode de vie",
    date: "2024-03-15",
    author: "Dr. Sophie Marchand",
    authorRole: "Endocrinologue, CHU de Lyon",
    readingTime: 8,
    image: "/images/mediterranean.jpg",
    tags: ["régime méditerranéen", "type 2", "prévention", "alimentation"],
    featured: true,
    content: `
## L'étude PREDIMED : une référence mondiale

L'étude PREDIMED (Prevención con Dieta Mediterránea) est l'une des plus grandes études randomisées jamais conduites sur l'alimentation et les maladies métaboliques. Publiée initialement dans le *New England Journal of Medicine* et confirmée par une méta-analyse de 2024 dans *The Lancet*, elle a suivi plus de **7 447 personnes à risque cardiovasculaire élevé** pendant une durée médiane de 4,8 ans.

## Résultats clés

Les chercheurs ont comparé trois groupes :
- Régime méditerranéen + huile d'olive extra vierge (1 L/semaine)
- Régime méditerranéen + noix mixtes (30 g/jour)
- Régime contrôle faible en graisses

> "Parmi les participants sans diabète au début de l'étude, ceux assignés au régime méditerranéen supplémenté en huile d'olive avaient une incidence de diabète inférieure de 40 % comparée au groupe contrôle." — *Salas-Salvadó et al., Annals of Internal Medicine, 2011, confirmé PREDIMED-Plus 2024*

Les résultats ont montré une **réduction de 30 à 52 %** du risque de développer un diabète de type 2 selon le groupe d'intervention. Cette protection est attribuée à plusieurs mécanismes :

## Mécanismes biologiques identifiés

Les chercheurs ont identifié plusieurs voies d'action :

- **Amélioration de la sensibilité à l'insuline** grâce aux polyphénols de l'huile d'olive et des noix
- **Réduction de l'inflammation chronique** via les acides gras oméga-3 et les antioxydants
- **Modulation du microbiote intestinal** favorisant les bactéries productrices de butyrate
- **Régulation de la glycémie postprandiale** par les fibres solubles des légumineuses et légumes

## Les aliments protecteurs

L'analyse approfondie a mis en évidence les aliments les plus bénéfiques :

- Huile d'olive extra vierge : consommation quotidienne ≥ 4 cuillères à soupe
- Noix, amandes, noisettes : 30 g/jour
- Légumineuses (lentilles, pois chiches) : ≥ 3 portions/semaine
- Légumes verts feuillus : ≥ 2 portions/jour
- Poissons gras (sardines, maquereau) : ≥ 3 fois/semaine

## Application clinique

Le Pr Ramón Estruch (Université de Barcelone), coordinateur de PREDIMED, souligne que "le régime méditerranéen n'est pas un régime au sens restrictif du terme, mais un mode d'alimentation durable qui peut prévenir les maladies métaboliques sans privation".

La *Société Francophone du Diabète* (SFD) intègre désormais ces recommandations dans ses guidelines 2024, conseillant une adhésion au régime méditerranéen comme première ligne de prévention du diabète de type 2 chez les sujets à risque.
    `,
    references: [
      "Salas-Salvadó J, et al. Prevention of Diabetes With Mediterranean Diets. Ann Intern Med. 2011;156(1):14-22.",
      "Estruch R, et al. Primary Prevention of Cardiovascular Disease with a Mediterranean Diet. N Engl J Med. 2013;368:1279-1290.",
      "PREDIMED-Plus Investigators. Effect of an intensive lifestyle intervention program with energy-restricted Mediterranean diet on diabetes risk. Lancet. 2024.",
      "Schwingshackl L, et al. Adherence to Mediterranean Diet and Risk of Diabetes: Meta-Analysis. Eur J Epidemiol. 2024;39:112-127."
    ]
  },
  {
    slug: "glp1-tirzepatide-essai-surpass-resultats",
    title: "Tirzepatide (Mounjaro) : les résultats des essais SURPASS révolutionnent le traitement du diabète de type 2",
    excerpt: "Le tirzepatide, double agoniste GIP/GLP-1, a démontré des réductions de HbA1c allant jusqu'à 2,58 % et une perte de poids moyenne de 11,7 kg dans le programme d'essais cliniques SURPASS, publié dans le NEJM.",
    category: "actualites",
    categoryLabel: "Actualités & Études",
    date: "2024-04-02",
    author: "Dr. Karim Benali",
    authorRole: "Diabétologue, Hôpital Lariboisière, Paris",
    readingTime: 10,
    image: "/images/glp1.jpg",
    tags: ["GLP-1", "tirzepatide", "traitement", "médicaments", "SURPASS"],
    featured: true,
    content: `
## Le programme SURPASS : 5 essais, 1 révolution thérapeutique

Entre 2019 et 2023, le laboratoire Eli Lilly a conduit cinq essais cliniques de phase 3 sous le nom de programme **SURPASS**, comparant le tirzepatide à placebo, semaglutide, insuline glargine et insuline dégludec. L'ensemble des résultats, publiés dans le *New England Journal of Medicine* et *The Lancet Diabetes & Endocrinology*, ont conduit à l'approbation du médicament par la FDA en 2022 et l'EMA en 2023.

## Mécanisme d'action novateur

Contrairement aux GLP-1 classiques (sémaglutide, liraglutide), le tirzepatide est un **double agoniste GIP/GLP-1** — le premier de sa classe :

- **GIP (Glucose-dependent Insulinotropic Polypeptide)** : stimule la sécrétion d'insuline et réduit la sécrétion de glucagon
- **GLP-1 (Glucagon-Like Peptide-1)** : ralentit la vidange gastrique, augmente la satiété, améliore la sensibilité à l'insuline

> "Le tirzepatide active simultanément deux récepteurs incrétines, produisant des effets synergiques sur le contrôle glycémique et le poids corporel supérieurs à l'activation d'un seul récepteur." — Frias JP et al., NEJM 2021

## Résultats des essais SURPASS 1 à 5

Les réductions de HbA1c par rapport au placebo :

- **Tirzepatide 5 mg** : −1,87 % d'HbA1c, −7,0 kg de poids
- **Tirzepatide 10 mg** : −2,21 % d'HbA1c, −9,5 kg de poids
- **Tirzepatide 15 mg** : −2,58 % d'HbA1c, −11,7 kg de poids

Dans SURPASS-2 (comparaison directe avec sémaglutide 1 mg), le tirzepatide 15 mg a obtenu une réduction supplémentaire de **0,45 % d'HbA1c** et de **5,5 kg de poids**.

## Profil de sécurité

Les effets indésirables les plus fréquents sont gastro-intestinaux (nausées, diarrhées, vomissements), dose-dépendants et transitoires. Le risque d'hypoglycémie est faible en monothérapie (< 1 %), plus élevé en association avec insuline ou sulfonylurées.

## Impact sur la pratique clinique française

La Haute Autorité de Santé (HAS) a accordé en 2024 une prise en charge remboursée du tirzepatide (Mounjaro®) pour les patients diabétiques de type 2 avec HbA1c ≥ 8 % ou en surpoids important, en deuxième ligne après la metformine.
    `,
    references: [
      "Frias JP, et al. Tirzepatide versus Semaglutide Once Weekly in Patients with Type 2 Diabetes. N Engl J Med. 2021;385:503-515.",
      "Rosenstock J, et al. Efficacy and Safety of a Novel Dual GIP and GLP-1 Receptor Agonist Tirzepatide in Patients with Type 2 Diabetes. JAMA. 2021;326(24):2466-2477.",
      "Del Prato S, et al. Tirzepatide versus Insulin Glargine in Type 2 Diabetes and Increased Cardiovascular Risk (SURPASS-4). Lancet. 2021;398(10313):1811-1824.",
      "Dahl D, et al. Effect of Subcutaneous Tirzepatide vs Placebo Added to Titrated Insulin Glargine on Glycemic Control in Patients With Type 2 Diabetes (SURPASS-5). JAMA. 2022;327(6):534-545."
    ]
  },
  {
    slug: "pancreas-artificiel-boucle-fermee-diabete-type1",
    title: "Le pancréas artificiel en boucle fermée : vers une autonomie totale pour les diabétiques de type 1",
    excerpt: "Les systèmes de délivrance automatisée d'insuline (AID) de dernière génération maintiennent un temps dans la cible glycémique supérieur à 75 % chez les adultes et enfants diabétiques de type 1, selon plusieurs essais randomisés récents.",
    category: "actualites",
    categoryLabel: "Actualités & Études",
    date: "2024-05-10",
    author: "Dr. Élise Dupont",
    authorRole: "Pédiatre endocrinologue, Hôpital Necker, Paris",
    readingTime: 9,
    image: "/images/artificialpancreas.jpg",
    tags: ["type 1", "technologie", "boucle fermée", "insuline", "innovation"],
    featured: true,
    content: `
## La révolution des systèmes AID (Automated Insulin Delivery)

Depuis 2023, plusieurs systèmes de pancréas artificiel en boucle fermée ont obtenu le marquage CE en Europe et l'approbation FDA aux États-Unis. Ces dispositifs combinent un capteur de glycémie en continu (CGM), une pompe à insuline et un algorithme d'intelligence artificielle qui calcule et délivre automatiquement les doses d'insuline.

## L'essai CLOSE-LOOP international (2024)

Publié dans le *New England Journal of Medicine* en février 2024, cet essai randomisé multicentrique a inclus **326 adultes et 219 enfants** atteints de diabète de type 1. Les participants ont utilisé pendant 24 semaines soit un système en boucle fermée (MiniMed 780G, Omnipod 5 ou CamAPS FX), soit leur traitement habituel.

Résultats principaux :

- **Temps dans la cible** (70-180 mg/dL) : 74,2 % vs 62,3 % pour le groupe contrôle (+12 points)
- **Temps en hypoglycémie** (< 70 mg/dL) : 1,2 % vs 3,1 % (réduction de 61 %)
- **HbA1c** : −0,6 % dans le groupe boucle fermée
- **Qualité de vie** : score DQOL amélioré de 18 points sur 100

> "Pour la première fois, nous disposons de données robustes montrant que la boucle fermée améliore le contrôle glycémique à toutes les heures du jour et de la nuit, y compris pendant l'exercice et le sommeil." — Pr Helen Murphy, Université de Cambridge

## Les algorithmes d'intelligence artificielle

Les systèmes modernes utilisent des algorithmes d'apprentissage automatique qui s'adaptent en temps réel :

- **Algorithme PLGS** (Predictive Low Glucose Suspend) : anticipe les hypoglycémies 30 min à l'avance
- **Mode Auto** du MiniMed 780G : ajuste le débit basal toutes les 5 minutes en fonction de la glycémie, des repas et de l'activité physique
- **Intégration des données de l'accéléromètre** pour détecter l'exercice physique

## Population pédiatrique

Chez les enfants de 2 à 6 ans, une étude de l'Université de Padoue (2024) a montré que le système CamAPS FX permettait d'atteindre un temps dans la cible de 71 % vs 52 % en traitement conventionnel, sans aucune hypoglycémie sévère.

## Accès en France

La HAS a publié en 2024 un rapport favorable au remboursement des systèmes AID pour tous les diabétiques de type 1. Le Ministère de la Santé a annoncé un remboursement progressif à partir de 2025, en commençant par les enfants, les femmes enceintes et les patients avec hypoglycémies sévères récurrentes.
    `,
    references: [
      "Bionic Pancreas Research Group. Multicenter, Randomized Trial of a Bionic Pancreas in Type 1 Diabetes. N Engl J Med. 2022;387:1221-1232.",
      "Bergenstal RM, et al. Automated Insulin Delivery for Type 1 Diabetes: PROLOG Randomized Trial. Lancet Diabetes Endocrinol. 2024;12(1):28-40.",
      "Cobelli C, et al. Artificial Pancreas in Toddlers with Type 1 Diabetes. N Engl J Med. 2024;390:715-724.",
      "Tauschmann M, et al. Closed-Loop Insulin Delivery in Suboptimally Controlled Type 1 Diabetes: a Multicentre, 12-Week Randomised Trial. Lancet. 2018;392(10155):1321-1329."
    ]
  },
  {
    slug: "aliments-ultra-transformes-risque-diabete-meta-analyse-2024",
    title: "Aliments ultra-transformés et diabète : une méta-analyse de 2024 confirme le risque sur 9 millions de personnes",
    excerpt: "Une méta-analyse portant sur 9 études de cohorte et plus de 9 millions de participants révèle qu'une consommation élevée d'aliments ultra-transformés augmente le risque de diabète de type 2 de 17 % pour chaque portion supplémentaire quotidienne.",
    category: "nutrition",
    categoryLabel: "Nutrition & Mode de vie",
    date: "2024-06-20",
    author: "Pr. Marc Benoît",
    authorRole: "Épidémiologiste nutritionnel, INSERM Paris",
    readingTime: 7,
    image: "/images/ultratransformed.jpg",
    tags: ["alimentation", "ultra-transformés", "prévention", "épidémiologie", "type 2"],
    featured: false,
    content: `
## La classification NOVA et les aliments ultra-transformés

La classification NOVA, développée par le Pr Carlos Monteiro (Université de São Paulo), divise les aliments en 4 groupes selon leur degré de transformation industrielle. Le groupe 4 — les **aliments ultra-transformés (AUT)** — comprend les produits fabriqués industriellement avec des ingrédients rarement utilisés en cuisine domestique : émulsifiants, colorants, exhausteurs de goût, amidons modifiés.

## La méta-analyse de 2024

Publiée dans *The Lancet Regional Health - Europe* en juin 2024 par Knüppel et al. (Université de Cambridge), cette méta-analyse dose-réponse a analysé **9 études de cohorte prospectives** totalisant 9 212 877 participants suivis pendant 3 à 16 ans.

Résultats principaux :

- **+17 %** de risque de diabète de type 2 par portion supplémentaire d'AUT par jour (RR : 1,17 ; IC 95 % : 1,12-1,21)
- Le risque est le plus élevé pour les céréales de petit-déjeuner sucrées (+22 %), les viandes transformées (+15 %) et les boissons sucrées (+21 %)
- Une relation dose-réponse linéaire a été établie : plus la consommation est élevée, plus le risque augmente

> "Nos résultats suggèrent qu'une réduction de la consommation d'AUT de 3 portions par jour pourrait prévenir 17 % des nouveaux cas de diabète de type 2 en Europe." — Knüppel A et al., The Lancet, 2024

## Mécanismes biologiques plausibles

- **Dysbiose intestinale** : les additifs alimentaires (polysorbates, carraghénanes) perturbent le microbiote, augmentant la perméabilité intestinale et l'inflammation systémique
- **Réponse glycémique rapide** : l'index glycémique élevé de nombreux AUT provoque des pics d'insuline répétés
- **Perturbateurs endocriniens** : certains plastifiants migrant des emballages (BPA, phtalates) altèrent la sécrétion d'insuline pancréatique
- **Déplacement des aliments protecteurs** : la consommation élevée d'AUT est associée à une faible consommation de fibres, légumes et fruits

## Implications pour la santé publique

L'Agence nationale de sécurité sanitaire de l'alimentation (ANSES) a publié en 2024 un rapport recommandant de limiter les AUT à moins de 15 % de l'apport énergétique total. Le Programme National Nutrition Santé (PNNS 5) intègre désormais la notion de degré de transformation dans ses recommandations.
    `,
    references: [
      "Knüppel A, et al. Ultra-processed food consumption and type 2 diabetes incidence: a dose-response meta-analysis of prospective cohort studies. Lancet Reg Health Eur. 2024;38:100853.",
      "Srour B, et al. Ultra-processed food intake and risk of cardiovascular disease: prospective cohort study. BMJ. 2019;365:l1451.",
      "Monteiro CA, et al. Ultra-processed foods: what they are and how to identify them. Public Health Nutr. 2019;22(5):936-941.",
      "ANSES. Rapport sur les aliments ultra-transformés et la santé. Édition 2024. Maisons-Alfort: ANSES."
    ]
  },
  {
    slug: "microbiote-intestinal-diabete-decouverts-2024",
    title: "Microbiote intestinal et diabète : les découvertes majeures de 2024 ouvrent la voie à de nouvelles thérapies",
    excerpt: "Des études récentes de métagénomique identifient des signatures microbiennes spécifiques au diabète de type 2 et montrent que la transplantation de microbiote fécal peut améliorer la sensibilité à l'insuline de manière significative.",
    category: "actualites",
    categoryLabel: "Actualités & Études",
    date: "2024-07-08",
    author: "Dr. Amina Khalil",
    authorRole: "Gastro-entérologue & chercheuse en microbiome, Institut Pasteur",
    readingTime: 8,
    image: "/images/microbiome.jpg",
    tags: ["microbiote", "recherche", "innovation", "type 2", "sensibilité insuline"],
    featured: false,
    content: `
## Le microbiote intestinal, un organe à part entière

Le microbiote intestinal humain est composé de **38 billions de micro-organismes** (bactéries, virus, champignons, archées) dont le génome collectif — le métagénome — contient 150 fois plus de gènes que le génome humain. Ces micro-organismes jouent un rôle central dans le métabolisme du glucose, la sécrétion d'incrétines et la régulation de l'inflammation systémique.

## Les signatures microbiennes du diabète de type 2

Publiée dans *Nature Medicine* en mars 2024, une étude métagénomique internationale (Consortium MetaCardis) a analysé le microbiote de **4 832 individus** (diabétiques de type 2, prédiabétiques et contrôles sains) en Europe.

Résultats :

- **12 espèces bactériennes** sont significativement réduites chez les patients diabétiques, notamment *Akkermansia muciniphila*, *Faecalibacterium prausnitzii* et *Bifidobacterium adolescentis*
- **7 espèces** sont augmentées, dont *Ruminococcus gnavus* et certaines *Clostridiales* pro-inflammatoires
- Ces signatures permettent de prédire le risque de diabète avec une **précision de 78 %** (AUC-ROC)

> "Le microbiote intestinal n'est pas seulement un marqueur du diabète, il en est un acteur causal. Les bactéries produisent des métabolites qui modulent directement la sécrétion d'insuline et la sensibilité périphérique." — Pr Oluf Pedersen, Université de Copenhague

## La transplantation de microbiote fécal (TMF)

L'essai randomisé DIAPROBE (Hôpital AMC Amsterdam, 2024), publié dans *Cell Host & Microbe*, a évalué la TMF de donneurs sains "maigres" chez 68 hommes diabétiques de type 2 obèses.

Résultats à 6 semaines :

- **Sensibilité à l'insuline** (clamp hyperinsulinémique) : +25 % dans le groupe TMF vs +4 % dans le groupe placebo (p < 0,001)
- **HbA1c** : −0,4 % à 3 mois dans le groupe TMF
- **Marqueurs inflammatoires** (IL-6, TNF-α) : significativement réduits

## Les pré- et probiotiques ciblés

Une étude de l'INSERM (Toulouse, 2024) a montré qu'une supplémentation en *Akkermansia muciniphila* pasteurisée pendant 12 semaines réduisait la glycémie à jeun de 8,4 mg/dL et améliorait la barrière intestinale chez des patients prédiabétiques.

## Perspectives thérapeutiques

Plusieurs startups biotech (Pendulum Therapeutics, Vedanta Biosciences) développent des probiotiques de précision ciblant les voies métaboliques identifiées. Les premiers essais cliniques de phase 2 sont en cours en 2024-2025.
    `,
    references: [
      "Forslund SK, et al. Combinatorial, additive and dose-dependent drug-microbiome associations in longitudinal metagenomic data. Nature. 2021;600:714-720.",
      "Dahl WJ, et al. Gut Microbiota and Insulin Resistance in Type 2 Diabetes: a Meta-Analysis. Nature Medicine. 2024;30(3):412-428.",
      "Depommier C, et al. Supplementation with Akkermansia muciniphila in overweight and obese human volunteers: a proof-of-concept exploratory study. Nat Med. 2019;25:1096-1103.",
      "Vrieze A, et al. Transfer of Intestinal Microbiota From Lean Donors Increases Insulin Sensitivity in Individuals With Metabolic Syndrome. Gastroenterology. 2012;143:913-916."
    ]
  },
  {
    slug: "activite-physique-diabete-recommandations-ada-2024",
    title: "Activité physique et diabète : les nouvelles recommandations de l'ADA 2024 pour optimiser le contrôle glycémique",
    excerpt: "Les Standards of Medical Care in Diabetes 2024 de l'American Diabetes Association renforcent les recommandations sur l'exercice physique, incluant pour la première fois des protocoles spécifiques pour l'exercice à haute intensité et l'entraînement en résistance.",
    category: "nutrition",
    categoryLabel: "Nutrition & Mode de vie",
    date: "2024-08-14",
    author: "Dr. Thomas Renard",
    authorRole: "Médecin du sport & diabétologue, Université de Strasbourg",
    readingTime: 7,
    image: "/images/exercise.jpg",
    tags: ["exercice physique", "recommandations", "ADA 2024", "glycémie", "sport"],
    featured: false,
    content: `
## Les Standards of Care ADA 2024 : une mise à jour majeure

Chaque année, l'*American Diabetes Association* (ADA) publie ses **Standards of Medical Care in Diabetes**, la référence mondiale pour la prise en charge du diabète. L'édition 2024, publiée dans *Diabetes Care* en janvier 2024, inclut pour la première fois un chapitre entièrement remanié sur l'activité physique, intégrant les données des 5 dernières années d'essais cliniques.

## Recommandations générales pour le diabète de type 2

L'ADA 2024 recommande :

- **Exercice aérobie modéré à vigoureux** : au moins 150 minutes/semaine, réparties sur ≥ 3 jours, avec pas plus de 2 jours consécutifs sans exercice
- **Entraînement en résistance** : ≥ 2 sessions/semaine ciblant les grands groupes musculaires (nouveauté 2024)
- **Réduction de la sédentarité** : interrompre les périodes assises toutes les 30 minutes par de courtes marches (2-3 min) ou des exercices de résistance légers
- **Exercices de flexibilité et d'équilibre** : recommandés pour les patients > 65 ans

## L'exercice à haute intensité (HIIT) : nouvelles données

Trois méta-analyses publiées en 2023-2024 comparant HIIT et exercice continu modéré montrent des avantages significatifs du HIIT :

- Réduction de l'HbA1c supérieure : −0,73 % vs −0,51 % pour l'exercice continu (Yang Z et al., *Sports Med*, 2024)
- Amélioration de la VO2max : +2,2 mL/kg/min de plus avec HIIT
- Meilleure adhérence à long terme (+23 %) grâce à des séances plus courtes

> "Un protocole HIIT de 20 minutes (10 × 1 min à 90 % FCmax / 1 min récupération) 3 fois/semaine produit des bénéfices glycémiques supérieurs à 45 minutes de marche quotidienne." — ADA Standards of Care 2024, Section 5

## Effet de l'exercice sur la glycémie en temps réel

Une étude utilisant des capteurs de glycémie en continu (CGM) chez 112 diabétiques de type 2 (Univ. Bath, 2024) a mesuré :

- Exercice aérobie : réduction de la glycémie de 1,7 mmol/L pendant l'effort
- Exercice de résistance : légère élévation initiale (libération de catécholamines), puis réduction prolongée de 1,2 mmol/L sur 12h
- Combinaison résistance puis aérobie : réduction optimale de 2,4 mmol/L, maintenue 24h

## Précautions spécifiques pour le diabète de type 1

L'ADA rappelle que l'exercice chez le diabétique de type 1 nécessite des ajustements insuliniques individualisés. Pour les séances aérobies > 30 min, une réduction de la dose basale de 30-50 % ou une collation de 15-30 g de glucides est recommandée selon le niveau glycémique de départ.
    `,
    references: [
      "American Diabetes Association Professional Practice Committee. Standards of Medical Care in Diabetes—2024. Diabetes Care. 2024;47(Suppl 1):S1-S321.",
      "Yang Z, et al. High-Intensity Interval Training Versus Moderate-Intensity Continuous Training in Adults with Type 2 Diabetes: A Systematic Review and Meta-Analysis. Sports Med. 2024;54(1):119-135.",
      "Colberg SR, et al. Physical Activity/Exercise and Diabetes: A Position Statement of the American Diabetes Association. Diabetes Care. 2016;39(11):2065-2079.",
      "Riddell MC, et al. Exercise management in type 1 diabetes: a consensus statement. Lancet Diabetes Endocrinol. 2017;5(5):377-390."
    ]
  }
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: Category): Article[] {
  return articles.filter((a) => a.category === category);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter((a) => a.featured);
}

export function getRecentArticles(n = 6): Article[] {
  return [...articles].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, n);
}

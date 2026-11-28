/* =====================================================================
   ÉCONOMIE DU SPORT — fichier de contenus
   ---------------------------------------------------------------------
   Basé sur le CM de Th. Pijulet (L3 STAPS Management du sport),
   complété avec des notions de niveau L3.

   COMMENT MODIFIER CE FICHIER
   - Chaque élément a un "id" unique : ne le change pas après avoir
     commencé à réviser (la progression est rattachée à cet id).
   - Pour AJOUTER une flashcard : copie un bloc { ... }, colle-le dans
     la liste "flashcards", change l'id (ex. "eco-fc-050") et le texte.
   - Pour SUPPRIMER : efface le bloc { ... } entier et la virgule qui suit.
   - "theme" doit correspondre à un id de la liste "themes".
   - Mise en forme possible dans les textes :
       **gras**            -> texte en gras
       ligne "- texte"     -> puce de liste
       ligne vide          -> nouveau paragraphe
   - Les apostrophes à l'intérieur d'un texte entre ' ' doivent être
     écrites \' . Ici on utilise des guillemets " " pour éviter ça.
   ===================================================================== */

window.REVISION_DATA = window.REVISION_DATA || {};

window.REVISION_DATA.economie = {
  id: "economie",
  ordre: 1,
  nom: "Économie du sport",
  court: "Éco",
  description: "Droits TV, modèles économiques des clubs et des ligues, marché du travail sportif, grands événements, financement public.",
  formats: ["flashcards", "questions"],
  labelNotions: "Notions clés à mobiliser",

  /* ---------- Thèmes (chapitres du cours) ---------- */
  themes: [
    { id: "principes",      nom: "Principes économiques" },
    { id: "medias",         nom: "Médias et droits TV" },
    { id: "clubs",          nom: "Statuts et financement des clubs" },
    { id: "travail",        nom: "Marché du travail sportif" },
    { id: "mondialisation", nom: "Mondialisation et économie informelle" },
    { id: "modeles",        nom: "Modèles US et européen" },
    { id: "evenements",     nom: "Grands événements et équipements" },
    { id: "amateur",        nom: "Sport amateur et financement public" }
  ],

  /* ---------- Flashcards : recto = question, verso = réponse ---------- */
  flashcards: [
    { id: "eco-fc-001", theme: "principes",
      recto: "Qu'est-ce qu'un bien économique ?",
      verso: "Un produit **rare** apte à satisfaire un besoin humain. L'économie étudie la gestion de cette rareté face à des besoins illimités." },
    { id: "eco-fc-002", theme: "principes",
      recto: "Quels sont les 3 types de besoins vus en cours ?",
      verso: "- Physiologiques (manger, dormir, se loger)\n- Matériels (vêtements, équipements)\n- Culturels (cinéma, spectacle sportif)" },
    { id: "eco-fc-003", theme: "principes",
      recto: "Micro, macro et mésoéconomie : quelle différence ?",
      verso: "- **Micro** : comportements individuels\n- **Macro** : comportements collectifs (chômage, croissance)\n- **Méso** : un secteur d'activité particulier, par exemple **le sport**" },
    { id: "eco-fc-004", theme: "principes",
      recto: "Les 4 grands courants de pensée économique et leurs auteurs",
      verso: "- **Classique** (fin XVIIIe) : Smith, Ricardo, Say. Main invisible, libre-échange\n- **Néoclassique** (1870) : Walras, Pareto. Utilité marginale, équilibre\n- **Marxiste** (XIXe) : Marx, Engels. Propriété collective\n- **Keynésien** (1930) : Keynes. Intervention de l'État, État-providence" },
    { id: "eco-fc-005", theme: "principes",
      recto: "Les 6 catégories d'agents économiques",
      verso: "Ménages, sociétés non financières, sociétés financières, administrations publiques, institutions sans but lucratif (associations), reste du monde." },
    { id: "eco-fc-006", theme: "principes",
      recto: "Le « carré magique » de Kaldor",
      verso: "Quatre indicateurs de santé d'une économie : **croissance (PIB)**, **chômage**, **inflation**, **solde commercial**." },
    { id: "eco-fc-007", theme: "principes",
      recto: "Solde commercial et taux de couverture : formules",
      verso: "- Solde commercial = Exportations − Importations\n- Taux de couverture = (Exportations / Importations) × 100" },
    { id: "eco-fc-008", theme: "principes",
      recto: "Poids du monde associatif en France (2024, chiffres du cours)",
      verso: "1,5 million d'associations, 20,5 millions d'adhérents, 12,5 millions de bénévoles, 1,9 million de salariés, budget de 113 Md€ soit environ 3,3 % du PIB." },
    { id: "eco-fc-009", theme: "medias",
      recto: "Pourquoi les JO de Los Angeles 1984 sont-ils un tournant ?",
      verso: "Premiers Jeux **financés par le privé** (l'État américain ne met pas un centime) et bénéficiaires. Début de l'exploitation commerciale des anneaux et du programme marketing mondial du CIO." },
    { id: "eco-fc-010", theme: "medias",
      recto: "Première retransmission télévisée d'un événement sportif",
      verso: "Les **JO de Berlin, 1936**." },
    { id: "eco-fc-011", theme: "medias",
      recto: "Qu'est-ce que le Sports Broadcasting Act (1961) ?",
      verso: "Loi américaine autorisant les ligues à **vendre collectivement** les droits TV de tous leurs matchs (exemption au droit de la concurrence)." },
    { id: "eco-fc-012", theme: "medias",
      recto: "Monopsone, monopole bilatéral, monopole contrarié : définitions",
      verso: "- **Monopsone** : nombreux vendeurs face à un acheteur unique (organisateurs vs ORTF)\n- **Monopole bilatéral** : un vendeur face à un acheteur (UEFA vs UER)\n- **Monopole contrarié** : un vendeur unique (ligue) face à quelques acheteurs (forme nationale actuelle)\n- **Monopole** : un vendeur (CIO) face à de nombreux acheteurs (forme mondiale)" },
    { id: "eco-fc-013", theme: "medias",
      recto: "Que finance la « taxe Buffet » ?",
      verso: "Depuis 2000, **5 %** du montant des droits TV des manifestations sportives est prélevé pour financer le sport pour tous, aujourd'hui via l'**Agence nationale du sport** (ex-CNDS)." },
    { id: "eco-fc-014", theme: "medias",
      recto: "Hypothèse d'incertitude du résultat (Rottenberg, 1956)",
      verso: "Plus un championnat est **serré**, plus il attire le public. Un champion à 55 % de victoires rapporte plus qu'un champion à 80 %. C'est le fondement de la recherche d'**équilibre compétitif**." },
    { id: "eco-fc-015", theme: "medias",
      recto: "Critères de répartition des droits TV en L1 (loi 2015, chiffres du cours)",
      verso: "- Part fixe : 48 %\n- Classement de la dernière saison : 24 %\n- Classement des 5 dernières saisons : 5 %\n- Notoriété : 23 %" },
    { id: "eco-fc-016", theme: "medias",
      recto: "Citez 4 influences de la télévision sur le sport",
      verso: "Horaires et dates (Clasico à 13 h, finales le dimanche), règles et comptage des points (volley, tennis de table, quarts-temps), couleurs (kimono bleu, balle jaune), recherche du sensationnel (Alpe d'Huez)." },
    { id: "eco-fc-017", theme: "medias",
      recto: "Qu'illustre l'épisode Mediapro (2020-2024) ?",
      verso: "L'**inflation puis l'éclatement de la bulle** des droits TV de la L1 : contrat record d'environ 1,15 Md€/an non honoré, puis droits revus fortement à la baisse et pertes massives des clubs." },
    { id: "eco-fc-018", theme: "clubs",
      recto: "Modèle SSSL vs MMMMG (W. Andreff)",
      verso: "- **SSSL** (avant 1980) : Spectators, Subsidies, Sponsors, Local\n- **MMMMG** (après 1980) : Media, Magnats, Merchandising, Markets, Global\nLe financement passe du local au global, porté par la télévision." },
    { id: "eco-fc-019", theme: "clubs",
      recto: "Évolution du financement du foot pro français (1970 à 2010)",
      verso: "Le **public** passe de 81 % à 13 % des recettes, la **TV** de 0 % à 58 %. Les subventions des collectivités chutent (18 % à 2 %)." },
    { id: "eco-fc-020", theme: "clubs",
      recto: "Les grandes lois sur les statuts des clubs",
      verso: "- 1901 : association à but non lucratif\n- 1975 : SEMS (société d'économie mixte sportive)\n- 1984 : SAOS et EUSRL\n- 1999 : SASP\nObligation de créer une société au-delà de **0,8 M€** de recettes (selon le cours)." },
    { id: "eco-fc-021", theme: "clubs",
      recto: "SAOS, EUSRL, SASP : différences clés",
      verso: "- **SAOS** : association garde 1/3 du capital, ni dividendes ni rémunération des dirigeants\n- **EUSRL** : association associé unique, pas de dividendes, dirigeants rémunérables\n- **SASP** : dividendes et rémunération autorisés, une personne ne peut détenir plusieurs SASP d'un même sport" },
    { id: "eco-fc-022", theme: "clubs",
      recto: "Intégration verticale vs horizontale",
      verso: "- **Verticale** : prise de contrôle d'une activité complémentaire (Canal+ et le PSG en 1991, M6 et Bordeaux)\n- **Horizontale** : prise de contrôle d'un concurrent ayant la même activité" },
    { id: "eco-fc-023", theme: "clubs",
      recto: "TPO et TPI : définitions",
      verso: "- **TPO** (Third Party Ownership) : un fonds détient une partie des droits économiques d'un joueur et attend une plus-value à la revente. **Interdit par la FIFA depuis 2015**\n- **TPI** (Third Party Investment) : simple prêt remboursé, autorisé" },
    { id: "eco-fc-024", theme: "clubs",
      recto: "Fair-play financier UEFA : principe",
      verso: "Réduire l'endettement des clubs : **dépenses ≤ recettes**. Déficit toléré limité (5 M€, jusqu'à 45 M€ si un actionnaire le couvre, chiffres du cours)." },
    { id: "eco-fc-025", theme: "travail",
      recto: "Les 4 caractéristiques des rémunérations sportives",
      verso: "Niveau très élevé, forte croissance depuis les années 1980, part variable en hausse, **forte disparité**." },
    { id: "eco-fc-026", theme: "travail",
      recto: "Théorie des superstars (Rosen, 1981)",
      verso: "Le meilleur sportif touche un nombre **illimité** de consommateurs (médias), contrairement au meilleur plombier. De petites différences de talent créent d'énormes écarts de revenus : **notoriété > talent**." },
    { id: "eco-fc-027", theme: "travail",
      recto: "Arrêt Bosman (CJCE, 15 décembre 1995) : apports",
      verso: "- Liberté de signer ailleurs en fin de contrat, sans indemnité de transfert\n- Application de la libre circulation des travailleurs de l'UE\n- Fin des quotas de joueurs communautaires (limite de 3 étrangers)" },
    { id: "eco-fc-028", theme: "travail",
      recto: "Théorie du dualisme du marché du travail sportif",
      verso: "Le marché est **segmenté** : d'un côté des joueurs vedettes (revenus élevés, mobilité voulue, emploi sûr) dans de grands clubs ; de l'autre des joueurs anonymes (revenus faibles, mobilité subie, précarité)." },
    { id: "eco-fc-029", theme: "travail",
      recto: "Définition du sportif professionnel (Code du sport)",
      verso: "Toute personne ayant pour activité rémunérée l'exercice d'une activité sportive dans un **lien de subordination juridique** avec une association sportive ou une société." },
    { id: "eco-fc-030", theme: "mondialisation",
      recto: "Les 3 périodes de mondialisation du sport",
      verso: "- **1850-1914** : diffusion des sports anglais, codification\n- **1914-1980** : compétitions internationales, professionnalisation, radio et TV\n- **Depuis 1980** : le chiffre d'affaires et le profit deviennent prioritaires" },
    { id: "eco-fc-031", theme: "mondialisation",
      recto: "Pourquoi parle-t-on d'oligopole sur le marché des articles de sport ?",
      verso: "Quelques firmes (Nike, Adidas, Puma) se partagent le marché ; **le prix n'est pas la variable stratégique**, la concurrence se fait par l'**image** (sponsoring d'athlètes, Bolt et Puma)." },
    { id: "eco-fc-032", theme: "mondialisation",
      recto: "Division internationale du travail du dopage",
      verso: "Pays producteurs (Europe de l'Est), transformateurs (Suisse, Pays-Bas, Mexique), de stockage (Belgique), de consommation (Amérique du Nord, Europe)." },
    { id: "eco-fc-033", theme: "mondialisation",
      recto: "Paris sportifs illégaux : ordres de grandeur du cours",
      verso: "Environ 25 000 sites dont 80 % illégaux, une économie estimée à 100 Md€. Régulation en France par l'**ANJ** (ex-ARJEL depuis 2020)." },
    { id: "eco-fc-034", theme: "modeles",
      recto: "Caractéristiques du modèle des ligues fermées américaines",
      verso: "**Pas de promotion ni relégation**, franchises avec droit d'entrée, objectif de **maximisation du profit**, équilibre compétitif organisé (draft, salary cap), mutualisation des droits TV nationaux." },
    { id: "eco-fc-035", theme: "modeles",
      recto: "Draft, salary cap, luxury tax",
      verso: "- **Draft** : les moins bien classés choisissent en premier les meilleurs jeunes\n- **Salary cap** : plafond de masse salariale\n- **Luxury tax** : taxe en cas de dépassement (1 $ pour 1 $ en NBA)" },
    { id: "eco-fc-036", theme: "modeles",
      recto: "Caractéristiques du modèle pyramidal européen",
      verso: "**Système ouvert** avec promotion et relégation, maximisation des victoires plutôt que du profit, gouvernance fédérale, risque de déséquilibre compétitif. Rejet du projet de **Super League** en 2021." },
    { id: "eco-fc-037", theme: "evenements",
      recto: "Qu'est-ce que la « malédiction du vainqueur » (winner's curse) ?",
      verso: "Dans une enchère, le gagnant est celui qui a **surestimé** la valeur de l'objet et minimisé les coûts : la ville hôte subit souvent des **dépassements de coûts** et un déficit (Montréal 1976, Athènes 2004)." },
    { id: "eco-fc-038", theme: "evenements",
      recto: "Effets de substitution, d'éviction et de fuite",
      verso: "- **Substitution** : les locaux dépensent dans l'événement au lieu d'autres commerces\n- **Éviction** : des touristes habituels renoncent à venir\n- **Fuite** : une partie des retombées sort du territoire" },
    { id: "eco-fc-039", theme: "evenements",
      recto: "Qu'est-ce qu'un « éléphant blanc » ?",
      verso: "Un équipement coûteux construit pour un événement et **sous-utilisé** ensuite, dont l'entretien pèse sur les finances publiques." },
    { id: "eco-fc-040", theme: "evenements",
      recto: "Qu'est-ce que le naming ? Exemple français",
      verso: "Vente du nom d'un équipement à une marque, source de financement supplémentaire. Ex. **Orange Vélodrome** (environ 1,2 M€/an selon le cours)." },
    { id: "eco-fc-041", theme: "evenements",
      recto: "Qu'est-ce qu'un partenariat public-privé (PPP) pour un stade ?",
      verso: "Contrat de long terme où un groupement privé conçoit, finance, construit et exploite l'équipement contre un loyer versé par la collectivité. Ex. **stade Pierre-Mauroy à Lille** (État, Région, privé)." },
    { id: "eco-fc-042", theme: "amateur",
      recto: "Qu'est-ce qu'une externalité ?",
      verso: "L'effet de l'activité d'un agent sur le bien-être d'un autre **sans compensation par le prix**. Positive (santé, lien social) ou négative (violences, pollution)." },
    { id: "eco-fc-043", theme: "amateur",
      recto: "Pourquoi la valeur du sport amateur est-elle difficile à mesurer ?",
      verso: "Les services réels sont simples à mesurer, mais le **bénévolat** et les **externalités** (santé, baisse de la délinquance, régulation sociale) n'ont pas de prix de marché." },
    { id: "eco-fc-044", theme: "amateur",
      recto: "Qu'est-ce que la péréquation dans le sport ?",
      verso: "Un mécanisme de **redistribution** des ressources du sport professionnel vers le sport amateur, qui forme les futurs joueurs et consommateurs. Ex. taxe Buffet." }
  ],

  /* ---------- Questions de cours (rédaction) ----------
     question    : l'énoncé
     correction  : correction détaillée (paragraphes, puces, gras)
     pointsCles  : ce que le correcteur attend (sert de grille d'auto-évaluation)
     notions     : mots-clés, auteurs, dates à citer
  */
  questions: [
    { id: "eco-q-001", theme: "medias",
      question: "Expliquez comment la télévision a transformé l'économie du sport professionnel depuis les années 1980.",
      correction: "**Introduction.** Le sport et l'argent entretiennent des rapports anciens, mais les années 1980 marquent une rupture : le sport de compétition entre dans l'ère du marché (JO de Los Angeles 1984).\n\n**1. Une offre télévisée qui explose.** En France, la fin du monopole public, le déplafonnement de la publicité et l'arrivée des chaînes privées (Canal+, TF1) multiplient l'offre : de 2 chaînes en 1968 à 30 en 2010, et près de 99 % du volume horaire sur les chaînes payantes.\n\n**2. Les droits TV deviennent la première ressource.** Dans le football professionnel français, la TV passe de 0 % à 58 % des recettes entre 1970 et 2010 (modèle MMMMG d'Andreff). Le marché est organisé en monopole contrarié : une ligue vend face à quelques diffuseurs.\n\n**3. Le spectacle s'adapte à la télévision.** Horaires, règles, couleurs, formats sont modifiés pour l'audience et les annonceurs.\n\n**4. Des effets pervers.** Concentration sur quelques sports (le football capte plus de la moitié des droits), sous-médiatisation du sport féminin, creusement des inégalités entre clubs et entre championnats, fragilité du modèle quand la bulle éclate (Mediapro).\n\n**Conclusion.** La TV a fait du sport un bien de consommation intermédiaire vendu aux diffuseurs : elle l'a enrichi mais l'a rendu dépendant.",
      pointsCles: [
        "Date-repère : années 1980 et JO de LA 1984",
        "Multiplication des chaînes et passage au payant",
        "Part croissante des droits TV dans les recettes (chiffres)",
        "Structure de marché : monopole contrarié",
        "Adaptation du spectacle (horaires, règles)",
        "Effets pervers : concentration, inégalités, dépendance"
      ],
      notions: ["MMMMG (Andreff)", "Monopole contrarié", "Taxe Buffet", "Équilibre compétitif", "Mediapro"] },
    { id: "eco-q-002", theme: "medias",
      question: "En quoi la répartition des droits TV influence-t-elle l'équilibre compétitif d'un championnat ?",
      correction: "**Principe.** Selon Rottenberg (1956), l'incertitude du résultat conditionne l'intérêt du public. Un championnat déséquilibré perd de sa valeur.\n\n**1. Répartition égalitaire.** Elle limite les écarts de budget, donc la capacité des grands clubs à acheter les meilleurs joueurs. Exemple : la Premier League, où l'écart de droits TV entre le premier et le dernier reste limité, ou les ligues US.\n\n**2. Répartition inégalitaire.** Elle récompense le classement et la notoriété : les plus riches gagnent plus, ce qui renforce leur domination (cercle vertueux pour eux, vicieux pour le championnat). Exemple historique : l'Espagne avant 2015, où le Real et le Barça négociaient seuls leurs droits et creusaient l'écart avec les autres clubs.\n\n**3. Le cas français.** Depuis 2015, une part fixe (48 %), une part au classement (24 % + 5 %) et une part notoriété (23 %).\n\n**4. Limite.** L'équilibre national ne suffit pas : l'écart entre championnats (un relégable anglais touche plus que le champion de France) crée un déséquilibre européen.\n\n**Conclusion.** La répartition est un outil de régulation, à arbitrer entre récompense de la performance et intérêt du spectacle.",
      pointsCles: [
        "Hypothèse d'incertitude du résultat (Rottenberg)",
        "Distinction répartition égalitaire / inégalitaire",
        "Lien budget, recrutement et résultats",
        "Exemple chiffré (France 2015, Angleterre, Espagne)",
        "Déséquilibre entre championnats européens"
      ],
      notions: ["Rottenberg 1956", "Équilibre compétitif", "Mutualisation", "Premier League"] },
    { id: "eco-q-003", theme: "clubs",
      question: "Présentez l'évolution des statuts juridiques des clubs professionnels en France et ses conséquences économiques.",
      correction: "**Introduction.** Les clubs sont nés associations loi 1901, sans but lucratif. Leur croissance financière a imposé des statuts commerciaux.\n\n**1. Les étapes.**\n- 1975 : SEMS, qui associe les collectivités au capital\n- 1984 : SAOS (l'association garde 1/3 du capital, pas de dividendes ni de rémunération des dirigeants) et EUSRL\n- 1999 : SASP, qui autorise dividendes et rémunération des dirigeants\nAu-delà d'un seuil de recettes, la création d'une société est obligatoire.\n\n**2. Les conséquences.**\n- Ouverture à toutes les formes de financement et à des investisseurs privés (Canal+/PSG, QSI, fonds américains : environ 60 % des clubs de L1 détenus par des étrangers en 2025 selon le cours)\n- Recherche du retour sur investissement : achat-revente de joueurs, dividendes\n- Distorsion entre clubs riches et pauvres, inflation des salaires et des transferts\n- Risques : endettement, d'où le fair-play financier et la DNCG\n\n**Conclusion.** Le club devient une entreprise de spectacle, avec l'association support comme garant du lien avec le sport amateur.",
      pointsCles: [
        "Point de départ : association loi 1901",
        "Chronologie 1975, 1984, 1999",
        "Différences SAOS / EUSRL / SASP",
        "Arrivée d'investisseurs privés avec des stratégies différentes",
        "Conséquences : inégalités, endettement, régulation"
      ],
      notions: ["SASP", "SAOS", "Intégration verticale", "Fair-play financier", "DNCG"] },
    { id: "eco-q-004", theme: "clubs",
      question: "Distinguez les différentes stratégies des investisseurs privés qui entrent au capital des clubs.",
      correction: "**1. Les groupes de communication (intégration verticale).** Ils contrôlent un contenu (le spectacle) complémentaire de leur activité : Berlusconi et l'AC Milan (1985), Canal+ et le PSG (1991), Pathé et l'OL, M6 et Bordeaux (1998).\n\n**2. Les investisseurs financiers.** Ils recherchent rentabilité et plus-value : fonds américains (Glazer à Manchester United, Oaktree, RedBird), multipropriété (City Football Group).\n\n**3. Les stratégies d'image et de puissance.** États ou fonds souverains (Qatar et le PSG en 2011) : soft power, notoriété, diplomatie sportive.\n\n**4. Les dérives.** Blanchiment de capitaux, tierce propriété des joueurs (TPO, interdite par la FIFA en 2015).\n\n**Conclusion.** La diversité des motivations explique que la rentabilité financière ne soit pas toujours l'objectif premier.",
      pointsCles: [
        "Intégration verticale avec exemples",
        "Investisseurs financiers et recherche de plus-value",
        "Soft power et notoriété",
        "Dérives : blanchiment, TPO"
      ],
      notions: ["Intégration verticale", "Multipropriété", "TPO / TPI", "Soft power"] },
    { id: "eco-q-005", theme: "travail",
      question: "Comment la théorie des superstars explique-t-elle les écarts de rémunération dans le sport ?",
      correction: "**1. Le constat.** Les salaires sportifs sont très élevés, en forte croissance depuis 1980 (+1 125 % pour le mieux payé du monde entre 1999 et 2019) et très inégaux.\n\n**2. La théorie (Rosen, 1981).** Le meilleur plombier ne sert qu'un nombre limité de clients. Le meilleur sportif, grâce aux médias, atteint un public **illimité**. De petites différences de talent produisent d'énormes écarts de revenu : la notoriété compte plus que le talent.\n\n**3. L'avantage marginal de la superstar.** Un attaquant à 20 M€ qui marque 20 buts coûte 1 M€ par but, contre 0,3 M€ pour deux bons attaquants. Mais il rapporte en maillots, sponsoring et audience (Ronaldo à la Juventus : 520 000 maillots le premier jour ; Zidane au Real rentable de 6 à 18,5 M€/an).\n\n**4. La celebrity economy.** La gloire se valorise au-delà des compétences sportives et s'auto-renforce, aidée par la mondialisation et le numérique.\n\n**Conclusion.** Les rémunérations reflètent la valeur médiatique plus que la productivité ou la pénibilité.",
      pointsCles: [
        "Caractéristiques des rémunérations (niveau, croissance, disparité)",
        "Rosen 1981 : plombier vs sportif",
        "Notoriété > talent",
        "Exemple chiffré de rentabilité d'une star",
        "Limites des critères classiques du salaire (productivité, pénibilité)"
      ],
      notions: ["Rosen 1981", "Celebrity economy", "Avantage marginal", "Dualisme"] },
    { id: "eco-q-006", theme: "travail",
      question: "Quelles ont été les conséquences de l'arrêt Bosman sur le marché du travail des footballeurs ?",
      correction: "**Contexte.** Jusqu'aux années 1990, les joueurs étaient liés à leur club (en France jusqu'à 35 ans) et les quotas limitaient les étrangers.\n\n**L'arrêt (CJCE, 15 décembre 1995).** Le joueur belge Jean-Marc Bosman, en fin de contrat à Liège, est empêché de rejoindre Dunkerque. La Cour juge que le sportif professionnel est un travailleur soumis à la **libre circulation**.\n\n**Conséquences.**\n- Fin des indemnités de transfert en fin de contrat\n- Fin des quotas de joueurs ressortissants de l'UE\n- Explosion de la mobilité (un transfert tous les 34 mois en moyenne)\n- Hausse du pouvoir de négociation des joueurs et des salaires\n- Concentration des talents dans les championnats les plus riches\n- Montée en puissance des agents\n\n**Conclusion.** Bosman applique le droit commun du travail au sport et accélère sa marchandisation.",
      pointsCles: [
        "Date et juridiction : CJCE 1995",
        "Faits : Liège / Dunkerque",
        "Libre circulation des travailleurs",
        "Fin de l'indemnité en fin de contrat et des quotas UE",
        "Effets : mobilité, salaires, concentration des talents"
      ],
      notions: ["CJCE", "Libre circulation", "Mercato", "Agents de joueurs"] },
    { id: "eco-q-007", theme: "modeles",
      question: "Comparez le modèle des ligues fermées nord-américaines et le modèle pyramidal européen.",
      correction: "**1. Les objectifs.** Le modèle US vise la **maximisation du profit** : le sport est d'abord un spectacle. Le modèle européen vise la **maximisation des victoires** et du classement.\n\n**2. L'organisation.**\n- US : ligue fermée, franchises avec droit d'entrée, pas de relégation, mobilité géographique des franchises\n- Europe : système ouvert, promotion et relégation, gouvernance fédérale pyramidale (fédérations, ligues, UEFA)\n\n**3. La régulation.**\n- US : draft, salary cap, luxury tax, mutualisation des droits TV et du merchandising, ce qui favorise l'équilibre compétitif\n- Europe : régulation faible et tardive (fair-play financier, DNCG), d'où un déséquilibre croissant\n\n**4. Les débats.** Le projet de Super League (2021) voulait importer une ligue fermée en Europe ; il a été rejeté par les supporters et les instances.\n\n**Conclusion.** Paradoxalement, le modèle le plus libéral (US) est le plus régulé et le plus égalitaire.",
      pointsCles: [
        "Objectif profit vs victoires",
        "Ligue fermée vs promotion / relégation",
        "Outils de régulation US (draft, salary cap, luxury tax)",
        "Régulation européenne (FPF, DNCG)",
        "Exemple Super League 2021",
        "Paradoxe : modèle libéral mais régulé"
      ],
      notions: ["Franchise", "Draft", "Salary cap", "Luxury tax", "Super League"] },
    { id: "eco-q-008", theme: "evenements",
      question: "Pourquoi l'impact économique des grands événements sportifs est-il souvent surestimé ?",
      correction: "**1. Les retombées annoncées.** Dans les dossiers de candidature : activité locale, tourisme, aménagement, image, cohésion sociale.\n\n**2. Les biais de mesure.**\n- **Effet de substitution** : les dépenses locales sont seulement déplacées\n- **Effet d'éviction** : des touristes habituels évitent la ville\n- **Effet de fuite** : une partie des gains profite à des entreprises extérieures\n- Les études sont faites 7 à 8 ans avant l'événement et souvent commandées par les promoteurs\n\n**3. Les coûts minimisés.** Dépassements budgétaires (winner's curse : Montréal 1976 a mis 30 ans à rembourser), inflation, spéculation immobilière, éléphants blancs, coûts environnementaux.\n\n**4. Les conséquences.** Baisse du nombre de candidatures (Boston, Hambourg, Oslo renoncent), attribution à une ville unique (Paris 2024, LA 2028, Brisbane 2032), co-organisation (Mondial 2030 sur 6 pays).\n\n**Conclusion.** Les bénéfices réels se situent surtout dans des effets non monétaires difficiles à mesurer ; Paris 2024 (excédent du COJOP de 76 M€) montre qu'un modèle sobre est possible.",
      pointsCles: [
        "Liste des retombées annoncées",
        "Effets de substitution, d'éviction et de fuite",
        "Malédiction du vainqueur et dépassements de coûts",
        "Exemple chiffré ou historique",
        "Conséquence : désaffection des villes candidates"
      ],
      notions: ["Winner's curse", "Étude d'impact", "Externalités", "Éléphant blanc"] },
    { id: "eco-q-009", theme: "evenements",
      question: "Faut-il que les collectivités publiques financent les grands stades ?",
      correction: "**Arguments pour.**\n- Externalités positives : image, attractivité, accueil d'événements internationaux\n- Les clubs n'ont souvent pas la capacité d'investir seuls\n- Un stade multifonction peut générer des recettes (concerts, séminaires, hôtellerie)\n\n**Arguments contre.**\n- Coût d'opportunité : l'argent public n'est pas investi ailleurs (écoles, sport pour tous)\n- Sous-utilisation : un stade de football accueille environ 20 matchs par an\n- Dépassements de coûts, risques des PPP (loyers élevés, Lille ou Le Mans)\n- En France, environ 65 % des clubs de L1 sont locataires de la ville, contre 17 % de propriétaires en Europe : la collectivité porte le risque\n\n**Pistes.** Stades multifonctions, naming, PPP mieux encadrés, propriété privée avec redevance.\n\n**Conclusion.** Le financement public se justifie s'il est adossé à une étude d'impact indépendante et à un usage diversifié.",
      pointsCles: [
        "Argumentation équilibrée pour / contre",
        "Coût d'opportunité",
        "Sous-utilisation des équipements",
        "PPP et naming comme alternatives",
        "Prise de position argumentée en conclusion"
      ],
      notions: ["PPP", "Naming", "Coût d'opportunité", "Externalités"] },
    { id: "eco-q-010", theme: "mondialisation",
      question: "Quels sont les effets de la mondialisation sur la gouvernance du sport ?",
      correction: "**1. Un pouvoir partagé.** En 1980, le pouvoir appartient au CIO et aux fédérations internationales (gendarme, développement, éthique). Aujourd'hui, environ 25 firmes multinationales (sponsors, équipementiers, diffuseurs, agences comme IMG ou Infront) assurent 50 à 80 % du financement des grands événements.\n\n**2. Des stratégies convergentes.** CIO et fédérations cherchent de nouveaux territoires, les multinationales de nouveaux marchés (Coupe du monde aux USA, Qatar, Arabie saoudite).\n\n**3. Les tensions éthiques.** Le sport bien public (santé, valeurs coubertiniennes) devient un bien privé commercialisé ; corruption dans l'attribution, dopage, paris truqués, marketing d'embuscade.\n\n**Conclusion.** La mondialisation fait du sport de haut niveau un instrument de l'économie de marché, ce qui pose la question de la régulation (AMA, TAS, ANJ).",
      pointsCles: [
        "Pouvoir initial du CIO et des FI",
        "Rôle des multinationales et des agences",
        "Logique de conquête de marchés",
        "Tensions éthiques avec exemples",
        "Enjeu de régulation"
      ],
      notions: ["CIO", "Multinationales", "Bien public / bien privé", "Marketing d'embuscade"] },
    { id: "eco-q-011", theme: "amateur",
      question: "Montrez que le sport amateur produit des externalités, et expliquez pourquoi cela justifie une intervention publique.",
      correction: "**1. Définition.** Une externalité est l'effet de l'activité d'un agent sur le bien-être d'un autre sans compensation par le marché.\n\n**2. Des externalités positives.** Santé publique (moins de dépenses de soins), lien social, éducation, régulation sociale dans les quartiers, baisse de la délinquance.\n\n**3. Des externalités négatives.** Violences, hooliganisme, discriminations, pollution liée aux déplacements.\n\n**4. La justification de l'intervention publique.** Le marché sous-produit les biens à externalités positives : l'État et les collectivités subventionnent (équipements, clubs, ANS) et taxent les activités à externalités négatives. Le sport professionnel peut contribuer par péréquation (taxe Buffet, taxes sur les paris).\n\n**5. La difficulté.** La valeur du bénévolat et des externalités est difficile à chiffrer, ce qui complique l'évaluation des politiques.\n\n**Conclusion.** L'utilité sociale du sport amateur justifie une politique sportive globale qui intègre aussi les pratiques non officielles (sport dans la rue).",
      pointsCles: [
        "Définition rigoureuse d'une externalité",
        "Exemples positifs et négatifs",
        "Défaillance de marché et rôle de l'État",
        "Mécanismes de péréquation",
        "Difficulté de mesure (bénévolat)"
      ],
      notions: ["Externalité", "Défaillance de marché", "Péréquation", "Bénévolat", "ANS"] },
    { id: "eco-q-012", theme: "principes",
      question: "Peut-on parler d'une « économie du sport » ? Justifiez à l'aide des principes économiques.",
      correction: "**1. Le sport est un bien économique.** Il est rare (places en tribune, talents, droits de diffusion) et satisfait des besoins (culturels, de santé).\n\n**2. Il mobilise des agents économiques.** Fabricants (Nike, Adidas), distributeurs (Decathlon), organisateurs, clubs, pratiquants et spectateurs, diffuseurs, administrations publiques, associations.\n\n**3. Il suit des logiques de marché.** Offre et demande de spectacles, de droits TV, de joueurs ; formation de prix ; production, répartition, consommation de richesses.\n\n**4. Il pèse dans l'économie.** Environ 403 Md$ de revenus mondiaux en 2022 selon le cours, environ 3 % du commerce mondial, croissance de 4 à 5 % par an.\n\n**5. C'est un objet de mésoéconomie.** Avec ses spécificités : incertitude du résultat, coopération entre concurrents, poids du bénévolat et des fonds publics.\n\n**Conclusion.** Oui, à condition de tenir compte de ces spécificités qui distinguent le sport des autres secteurs.",
      pointsCles: [
        "Rareté et besoin appliqués au sport",
        "Liste des agents économiques du sport",
        "Mécanismes de marché",
        "Poids économique chiffré",
        "Spécificités du secteur (mésoéconomie)"
      ],
      notions: ["Bien économique", "Mésoéconomie", "Agents économiques", "Offre et demande"] }
  ]
};

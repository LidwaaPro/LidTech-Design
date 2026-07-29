# Product

## Register

brand

## Users

Trois profils, sans dominante assumée. Ce qui les réunit : ce sont des décideurs techniques, pas des acheteurs de site web.

- **PME industrielles** (sous-traitance mécanique, machines spéciales, ateliers). Contexte : un besoin de conception ponctuel, pas de bureau d'études interne. Vocabulaire : coût pièce, fabricabilité, délai, série.
- **Startups hardware et scale-ups.** Contexte : un POC à faire passer en produit fabricable. Vocabulaire : itération, prototypage, industrialisation, sourcing.
- **Bureaux d'études et sociétés d'ingénierie.** Contexte : un renfort ponctuel sur un projet chargé. Vocabulaire : maîtrise CAO, normes, capacité à s'intégrer à une équipe existante.

**Contexte d'arrivée réel :** un lien reçu sur LinkedIn, dans un mail, ou par recommandation. Rarement une recherche Google. Le visiteur consulte le plus souvent sur mobile, entre deux réunions.

**Le job à accomplir :** juger en moins de deux minutes si cette personne sait concevoir une pièce réellement fabricable, et décider s'il vaut la peine d'engager un échange. Ce n'est pas une décision d'achat, c'est une décision de mise en relation.

## Product Purpose

Transformer la preuve technique existante (deux dossiers de conception de 12 pages) en crédibilité immédiatement lisible en ligne, puis en prise de contact qualifiée.

Le site actuel enterre la seule vraie preuve derrière un bouton de téléchargement de 1 Mo, et compense par des affirmations invérifiables (« 100% satisfaction », « 95% CATIA », « projets internationaux »). L'inversion est le cœur du projet : **la preuve remonte en surface, les affirmations disparaissent.**

Succès mesurable : les demandes de contact proviennent de personnes ayant déjà lu une étude de cas. Une demande qualifiée vaut mieux que dix visites.

## Brand Personality

Trois mots-objets, pas trois adjectifs de plaquette :

- **Mesuré** — au sens métrologique. Rien n'est arrondi vers le haut. Deux projets sont présentés comme deux projets.
- **Factuel** — une contrainte, une solution, un résultat. Le ton d'un compte rendu d'essai, pas d'un argumentaire commercial.
- **Atelier** — l'univers physique de la fiche technique : papier machine, encre, cotation, cartouche de plan. Ça sent l'établi, pas le pitch deck.

Voix : première personne, phrases courtes, verbes d'action technique (concevoir, dimensionner, valider, industrialiser). Jamais de superlatif. Jamais de « solutions innovantes à forte valeur ajoutée ».

## Anti-references

Les quatre sont explicitement rejetées par le client.

- **Le site actuel** : dégradés violet/rose, blobs floutés, cartes arrondies uniformes, barres de compétences en pourcentage, empilement centré. Le template SaaS générique.
- **Portfolio de développeur ou de designer web** : dark mode, glassmorphisme, animations gadget. Le vocabulaire visuel du web appliqué à un métier de mécanique crée un décalage de crédibilité immédiat.
- **Agence corporate / BTP institutionnel** : bleu marine, photos de poignées de main, « l'excellence au service de vos projets ». Impersonnel, interchangeable.
- **Brutalisme illisible / expérimental** : typographie géante, navigation cachée, contrastes agressifs. Impressionne les designers, fait fuir un responsable méthodes.

Corollaire typographique : **Outfit est proscrite** (police actuelle, et réflexe de génération). Corollaire de lane : **l'esthétique éditorial-magazine est proscrite** (serif display italique + labels mono + filets) — ce brief n'est pas un magazine.

## Design Principles

1. **La preuve avant la promesse.** Chaque affirmation est adossée à un livrable consultable sur la page. Un chiffre qu'on ne peut pas vérifier est supprimé, pas reformulé.
2. **Le vocabulaire du métier, pas celui du web.** Normes, matériaux, procédés, tolérances, contraintes réelles. Un responsable méthodes doit reconnaître son propre langage dès le premier écran.
3. **Deux projets assumés comme deux études de cas.** La profondeur remplace le volume. On ne masque pas le nombre, on rend chaque projet indiscutable.
4. **Le visage avant le logo.** On engage un freelance, pas une marque. La personne passe devant l'identité graphique, qui redevient une signature.
5. **Crédible sur mobile sans télécharger un PDF.** La démonstration technique doit tenir dans la page, sur un téléphone, entre deux réunions. Le PDF devient l'approfondissement, plus la seule preuve.

## Accessibility & Inclusion

**Cible : RGAA 4.1** (adaptation française de WCAG 2.1 niveau AA), choisie par le client en vue d'éventuels donneurs d'ordre publics.

Engagements de conception :
- Contraste minimum 4,5:1 pour le texte courant, 3:1 pour les textes larges et les composants d'interface. Chaque couleur validée par calcul, pas à l'œil.
- Navigation clavier complète, ordre de tabulation logique, indicateurs de focus visibles et non supprimés.
- Structure de titres cohérente et sans saut de niveau, un seul H1, points de repère ARIA.
- Contenus non textuels avec alternatives pertinentes ; icônes décoratives masquées aux technologies d'assistance.
- `prefers-reduced-motion` respecté : toute animation doit être désactivable.
- Aucune information portée par la seule couleur.
- Cibles tactiles d'au moins 44×44 px.
- Langue déclarée, titre de page explicite, liens explicites hors contexte.

**Limite honnête :** ces engagements couvrent les critères RGAA applicables à un site statique d'une page. Une *déclaration de conformité* RGAA nécessite un audit formel des 106 critères par un tiers, ainsi qu'une page « Accessibilité » et un schéma pluriannuel. Hors périmètre de cette refonte, à signaler au client.

## Constraints

- **Logo conservé** (marque LidTech Design), tout le reste est refait. Le logo actuel est un ruban infini en dégradé violet/rose, d'un univers visuel opposé à la lane retenue : il sera traité en signature discrète (nav, pied de page), jamais en visuel principal.
- **Assets disponibles** : photo de Walid (`walid.jpg`, 4281×5329), rendus 3D extractibles des deux dossiers PDF, deux rendus existants (`velo.jpg`, `conteneur.png`).
- **Contact** : l'adresse Gmail actuelle est un point faible de crédibilité, à remplacer par une adresse au nom de domaine.
- **Site statique**, sans build ni framework. La refonte reste en HTML/CSS/JS natif pour rester maintenable et déployable partout.

# Design

Système visuel du site LidTech Design. Lane retenue : **fiche technique d'atelier**.
Objet physique de référence : une fiche de contrôle agrafée à une pièce usinée, un plan coté avec son cartouche.

## Visual Theme

Clair, imprimé, dense. Le fond est un papier machine crème légèrement tramé (grille de 2,5 rem, purement décorative),
l'encre est un quasi-noir chaud, et un rouge oxyde unique porte les repères et les actions.

Phrase de scène qui a imposé le thème clair : *un responsable méthodes debout dans un atelier éclairé au néon à 9 h du
matin, qui parcourt une fiche imprimée posée sur un établi.* Un plan d'atelier n'est pas rétroéclairé, il est imprimé.
Le mode sombre est explicitement écarté : c'est le réflexe « portfolio de développeur » listé en anti-référence.

## Color

Stratégie **Committed** : le papier porte environ 65 % de la surface, l'oxyde n'est jamais décoratif.
Espace OKLCH. Aucun `#000`, aucun `#fff` : tous les neutres sont teintés vers le jaune-papier (hue 60–85).

| Jeton | Valeur | Rôle | Contraste vérifié |
|---|---|---|---|
| `--paper` | `oklch(0.962 0.012 85)` | Fond dominant | — |
| `--paper-tint` | `oklch(0.935 0.015 84)` | Bandes, en-têtes de tableau | — |
| `--plate` | `oklch(0.985 0.005 85)` | Plaques d'illustration, tableaux | — |
| `--ink` | `oklch(0.245 0.014 62)` | Texte principal | 14,58:1 sur papier |
| `--ink-soft` | `oklch(0.455 0.014 62)` | Texte secondaire | 6,54:1 sur papier |
| `--oxide` | `oklch(0.495 0.152 34)` | Repères, liens, focus | 5,94:1 sur papier |
| `--oxide-deep` | `oklch(0.395 0.130 33)` | Survol | 8,97:1 sur papier |
| `--oxide-light` | `oklch(0.720 0.145 42)` | Accent sur surface encre | 6,25:1 sur encre |
| `--paper-soft` | `oklch(0.800 0.012 80)` | Texte secondaire sur encre | 8,72:1 sur encre |
| `--rule-ui` | `oklch(0.585 0.018 70)` | Bordures de composants | 3,77:1 sur papier |
| `--rule` / `--rule-strong` | `oklch(0.845 / 0.700 …)` | Filets décoratifs uniquement | non porteurs d'information |

Règle : `--oxide` ne passe jamais sur `--ink` (2,46:1). Sur surface sombre, utiliser `--oxide-light`.

## Typography

Deux familles, auto-hébergées en variable (59 Ko au total, aucun appel tiers).

- **Archivo** (`--sans`) — grotesque utilitaire issu des formulaires et de la presse. Titres et corps, graisses 400 à 900.
- **Azeret Mono** (`--mono`) — annotation de plan. Labels, numéros de repère, valeurs cotées, en-têtes de tableau.

Le monospace est justifié par le registre lui-même (annotation technique), pas employé comme costume « développeur ».
Polices écartées par principe : Outfit (ancienne police du site), Inter, Space Grotesk, IBM Plex — réflexes de génération.

Échelle : quarte juste, fluide via `clamp()`, rapport max/min borné à 1,9×.

| Jeton | Valeur | Usage |
|---|---|---|
| `--t-hero` | `clamp(2.6rem, 1.55rem + 4.4vw, 5rem)` | H1 |
| `--t-h2` | `clamp(1.8rem, 1.35rem + 1.9vw, 2.75rem)` | Titres de zone |
| `--t-h3` | `clamp(1.25rem, 1.1rem + 0.7vw, 1.55rem)` | Sous-ensembles |
| `--t-lead` | `clamp(1.1rem, 1.03rem + 0.35vw, 1.35rem)` | Chapeau |
| `--t-body` | `1.0625rem` (17 px, fixe) | Corps |
| `--t-label` | `0.75rem` + `letter-spacing: 0.14em` | Labels capitales monospace |

Mesure plafonnée : 62ch pour la prose, 54ch pour les chapeaux. Sur surface encre, interligne +0,08 et
interlettrage +0,008em pour compenser la perte de graisse perçue.

## Spacing & Layout

Base 4 pt. Jetons `--s-1` à `--s-24`, plus `--s-section: clamp(4rem, 2.5rem + 6vw, 7.5rem)`.

Trame : `.sheet` de 76 rem maximum. Au-delà de 62 rem de viewport, chaque zone adopte une colonne de reperage de
8,5 rem (`--marge`) qui porte le numéro de zone et son intitulé, en position collante — la référence de zone d'un plan.

La grille est visible et c'est la voix : filets capillaires, zones numérotées, cartouche. Les cartes sont écartées au
profit de lignes réglées (`.rows`) et de tableaux de spécifications.

## Components

- **`.plate`** — plaque d'illustration : fond `--plate`, filet, légende avec numéro de repère en oxyde. Le portrait ajoute deux équerres de cadrage.
- **`.specs`** — liste de définitions réglée, libellé monospace en capitales.
- **`.rows` / `.row`** — lignes de prestation numérotées, sans icône ni carte.
- **`.cartouche`** — pied de plan : grille de cellules bordées, libellé monospace, valeur en gras.
- **`.table-wrap` + `table`** — nomenclatures et tableaux techniques, chiffres tabulaires, défilement horizontal encapsulé.
- **`.callout`** — encadré de synthèse, filet supérieur oxyde (jamais de bordure latérale colorée).
- **`.contact`** — unique surface encre de la page, texte compensé.

## Motion

Sobre, jamais gadget. `IntersectionObserver` uniquement, désabonnement après déclenchement.

- Révélation : translation de 14 px + opacité, 620 ms, `cubic-bezier(0.25, 1, 0.5, 1)`, échelonnée par `--i` (70 ms).
- Trait de zone : filet oxyde de 2 px qui se trace de gauche à droite en 900 ms.
- Aucune propriété de mise en page animée.
- `prefers-reduced-motion: reduce` neutralise tout, y compris `scroll-behavior`.
- L'état masqué n'existe que si la classe `js` est posée : sans JavaScript, tout est visible.

## Print

Feuille d'impression dédiée : la page redevient une fiche. Navigation et actions masquées, fonds supprimés,
URL des liens externes et des PDF exposées, évitement de coupure sur les blocs techniques.

## Anti-patterns exclus

Bordures latérales colorées, texte en dégradé, glassmorphisme décoratif, grilles de cartes identiques,
gros chiffres de vanité, barres de compétences en pourcentage, icônes arrondies au-dessus de chaque titre.

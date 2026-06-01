# Urgence Fibre — Design System

> **Urgence Fibre** est un service de dépannage d'urgence pour les problèmes de
> connexion internet et fibre optique. Le site est une **vitrine** (site vitrine)
> qui référence et met en avant un prestataire capable d'intervenir rapidement
> chez les particuliers et les professionnels : diagnostic, dépannage box/ONT,
> raccordement fibre, soudure, remplacement de matériel, etc.

**Promesse de marque :** *« Votre connexion rétablie, vite et bien. »*
Le ton mêle **urgence** (intervention rapide, disponibilité) et **réassurance**
(techniciens certifiés, transparence des prix, suivi clair).

---

## ⚠️ Sources & provenance

Aucun asset n'a été fourni (pas de codebase, pas de Figma, pas de logo, pas de
maquette). **Cette identité a été créée de zéro** à partir de la seule description :
*« Site vitrine pour référencer un prestataire qui dépanne les problèmes de
connexion internet. »*

En conséquence, les choix suivants sont des **propositions** à valider / ajuster :

| Élément | Statut | À fournir pour finaliser |
|---|---|---|
| Logo | Créé (mark typographique + symbole éclair/signal) | Logo officiel si existant |
| Polices | **Substitution Google Fonts** (Archivo, IBM Plex Sans/Mono) | Fichiers de police sous licence si la marque en a |
| Couleurs | Palette proposée (rouge urgence + bleu nuit + vert « résolu ») | Codes couleurs officiels |
| Photographie | **Placeholders** uniquement | Vraies photos d'interventions / techniciens |
| Icônes | **Lucide** (CDN) — substitution | OK de garder Lucide, sinon préciser |

---

## CONTENT FUNDAMENTALS — comment on écrit

La voix d'Urgence Fibre est celle d'un **pro rassurant qui ne perd pas de temps** :
clair, direct, jamais alarmiste malgré le mot « urgence ».

- **Vouvoiement systématique.** On s'adresse au client avec respect : *« Décrivez
  votre panne »*, *« Nous vous rappelons »*. Jamais de tutoiement.
- **« Nous » côté marque, « vous » côté client.** *« Nous intervenons sous 24 h.
  Vous suivez l'avancement en temps réel. »*
- **Phrases courtes, verbes d'action.** *« Diagnostiquer. Réparer. Reconnecter. »*
  On privilégie l'efficacité à la fioriture.
- **Casse :** titres en **Sentence case** ou capitales pour les éléments d'UI courts
  (badges, boutons : `APPELER`, `URGENCE`). Les eyebrows/labels sont en
  CAPITALES espacées (`DÉPANNAGE 24/7`). Jamais de Title Case anglophone.
- **Chiffres concrets et rassurants** plutôt que superlatifs vagues :
  *« 92 % des pannes résolues en moins de 2 h »*, *« Intervention dès 49 € »*,
  *« Disponible 7j/7 »*. On chiffre, on ne survend pas.
- **Pas d'emoji** dans les contenus officiels. Les pictogrammes passent par les
  icônes (Lucide), jamais par des emoji.
- **Vocabulaire métier maîtrisé mais accessible :** on peut dire « box »,
  « ONT », « jarretière », « affaiblissement », mais on explique en une ligne.
- **Urgence sans panique.** On évite « catastrophe », « problème grave ». On
  préfère *« On s'en occupe »*, *« Pas de panique, on vous rappelle »*.

**Exemples canoniques**

- Hero : *« Plus de connexion ? On rétablit la vôtre, souvent dans la journée. »*
- CTA primaire : `Être rappelé en 5 min` · CTA secondaire : `Décrire ma panne`
- Réassurance : *« Techniciens certifiés · Devis clair avant intervention · Sans
  abonnement »*
- État résolu : *« Connexion rétablie ✓ »* (le ✓ est une icône, pas un emoji)
- Erreur de formulaire : *« Indiquez un numéro où nous pouvons vous joindre. »*

---

## VISUAL FOUNDATIONS — les fondations visuelles

### Idée maîtresse
Un **service d'urgence technique**. Le langage visuel emprunte à la signalétique
(panneaux nets, contrastes forts, rouge d'alerte maîtrisé) et au **télécom**
(bleu nuit profond, lignes précises, mono pour les données). Net, dense en haut
de page, généreux en respiration ensuite. Zéro décoration gratuite.

### Couleur
- **Rouge signal `#E1322C`** = la marque, l'urgence, l'action. Réservé aux CTA,
  au logo, aux accents ponctuels et aux états « urgent ». Utilisé avec
  parcimonie — c'est un signal, pas un fond.
- **Bleu nuit `#0C1E33`** = l'ancrage, la confiance, le télécom. Fonds sombres
  (header sombre optionnel, footer, sections « expertise »), titres.
- **Vert `#12894C`** = états « résolu / connecté / en ligne ». Jamais décoratif.
- **Ambre `#F4A300`** = états « en cours / diagnostic ».
- **Neutres** froids (bleutés) : surfaces `#F4F7FA`, lignes `#E3E8EF`, texte
  `#33445A`. La palette des images est plutôt **froide et nette** (lumière du
  jour, intérieurs, matériel télécom) ; éviter les filtres chauds/sépia.
- Couleurs définies pour rester **harmonieuses en OKLCH** (teintes proches sur
  l'axe bleu-rouge, neutres légèrement bleutés).

### Typographie
- **Archivo** (display) : grotesque industriel, poids 800/900 pour les titres.
  Lettres serrées (`letter-spacing: -0.02em`) sur les gros titres.
- **IBM Plex Sans** (corps) : lisible, technique, sérieux sans froideur.
- **IBM Plex Mono** (mono) : eyebrows en CAPITALES espacées, codes, données de
  diagnostic, numéros, statuts. C'est la signature « technique » de la marque.
- Échelle modulaire (~1.25). Titres en `text-wrap: balance`, paragraphes en
  `text-wrap: pretty`.

### Espacement & mise en page
- Base **4px**, échelle 4 → 128. Container max **1200px**, gouttières larges.
- Grilles nettes ; alignement strict à gauche pour le texte. Beaucoup d'air
  entre sections (`--space-9` ~96px).
- **Éléments fixes :** header sticky (fond translucide + blur au scroll) ; sur
  mobile, **barre d'action fixe en bas** avec `Appeler` + `Être rappelé`.

### Fonds, textures, images
- Fonds majoritairement **blancs / neutres clairs**, ponctués de **sections bleu
  nuit** pleine largeur pour le rythme.
- **Pas de gradients décoratifs** bleu-violet. Un léger dégradé d'assombrissement
  (« protection gradient ») est admis **uniquement** au-dessus des photos pour
  garantir la lisibilité du texte.
- **Pas d'illustrations dessinées.** Imagerie = vraies photos (interventions,
  techniciens, matériel) en placeholder pour l'instant.
- Motif subtil admis : fine **grille de points / lignes** évoquant un réseau, en
  très faible opacité sur les sections sombres.

### Bordures, rayons, cartes
- **Rayons :** 8/12/16px ; pills (999px) pour badges et boutons compacts.
- **Cartes :** fond blanc, **bordure hairline `#E3E8EF`**, rayon 16px, ombre
  douce `--shadow-sm`. Au survol : ombre `--shadow-md` + translation -2px.
  Pas de carte « bordure colorée à gauche uniquement ».
- **Ombres** froides et basses (teinte bleu nuit, faible opacité). Pas
  d'ombres internes sauf champs « sunken ». CTA rouge a une ombre teintée rouge
  `--shadow-accent` pour le faire ressortir.

### Mouvement
- Discret et **efficace**. `--ease-out` (cubic-bezier(.22,1,.36,1)),
  durées 120–360 ms.
- Apparitions = fondu + translation verticale courte (8–16px). **Pas de bounce**,
  pas de rebond ludique — c'est un service sérieux.
- Le seul mouvement « vivant » autorisé : un **pulse** lent sur le point de
  statut « disponible maintenant » (vert) et sur le badge `URGENCE`.

### États interactifs
- **Hover :** boutons → couleur plus foncée (`--accent-hover`) ; cartes/liens →
  ombre + légère montée. Pas de simple changement d'opacité sur les boutons.
- **Press/active :** `scale(0.98)` + couleur plus foncée.
- **Focus :** anneau `--focus-ring` (rouge translucide) de 3px, toujours visible
  (accessibilité).
- **Disabled :** opacité 0.45, curseur `not-allowed`.

### Transparence & blur
- Utilisés avec retenue : header sticky (fond blanc 85 % + `backdrop-filter: blur`),
  overlays de modale (bleu nuit 60 % + blur léger). Pas de « glassmorphism »
  généralisé.

---

## ICONOGRAPHY — approche des icônes

- **Set principal : [Lucide](https://lucide.dev)** (substitution — aucun set
  n'était fourni). Trait régulier **1.75–2px**, style linéaire, coins arrondis.
  Cohérent avec le côté technique/net de la marque. Chargé via CDN
  (`https://unpkg.com/lucide@latest`) ou en SVG inline.
- **Icônes récurrentes :** `zap` (urgence/rapidité — écho au logo), `wifi` /
  `wifi-off`, `router`, `phone-call`, `wrench`, `map-pin`, `clock`,
  `shield-check`, `check-circle`, `signal`, `cable`.
- **Taille :** 20px (inline texte / boutons), 24px (nav), 28–32px (cartes
  services). Toujours alignées optiquement au texte.
- **Couleur :** héritent de `currentColor`. Accent rouge réservé aux icônes
  d'action/urgence ; le reste en `--fg2`/`--fg3`.
- **Pas d'emoji, pas de caractères unicode** détournés en icônes. Le ✓ des états
  « résolu » est l'icône `check`/`check-circle`, pas le caractère emoji.
- **Logo :** voir `assets/logo-mark.svg` (badge rouge, éclair blanc + arc de
  signal) et `assets/logo-mark-mono.svg` (`currentColor`, pour footer/contextes
  monochromes). Le lockup complet (symbole + « URGENCE FIBRE » en Archivo) est
  monté en HTML/CSS dans le UI kit (`ui_kits/website/SiteHeader.jsx`).

---

## INDEX — manifeste du dossier

| Fichier / dossier | Contenu |
|---|---|
| `README.md` | Ce document — contexte, contenu, fondations visuelles, iconographie |
| `SKILL.md` | Mode d'emploi pour agents (compatible Agent Skills / Claude Code) |
| `colors_and_type.css` | Tokens : couleurs, type, espacement, rayons, ombres, motion |
| `assets/logo-mark.svg` | Symbole couleur (badge rouge) |
| `assets/logo-mark-mono.svg` | Symbole monochrome (`currentColor`) |
| `assets/` | Logos + placeholders d'imagerie |
| `preview/` | Cartes du Design System (type, couleurs, espacement, composants, marque) |
| `ui_kits/website/` | UI kit du site vitrine : composants JSX + `index.html` interactif |

**Pour démarrer :** ouvrez `ui_kits/website/index.html` (vitrine interactive) et
parcourez les cartes de l'onglet Design System.

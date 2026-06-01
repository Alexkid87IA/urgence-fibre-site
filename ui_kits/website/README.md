# UI Kit — Site vitrine Urgence Fibre

Recréation haute-fidélité du site vitrine **Urgence Fibre** (service de dépannage
internet/fibre). Vitrine d'une seule page, interactive, en React (Babel inline).

> ⚠️ Marque créée de zéro — aucun site d'origine n'existait. Ces composants
> définissent la direction visuelle proposée plutôt qu'ils ne copient un design
> existant. L'imagerie est en **placeholder** (voir `<Photo>`).

## Lancer
Ouvrez `index.html`. Tout est chargé via CDN (React 18, Babel, Lucide) + les
tokens du design system (`../../colors_and_type.css`).

## Parcours interactif
- **Être rappelé** (header, hero, tarifs, CTA final, barre mobile) ouvre la
  **modale de rappel** → choix du type de panne, saisie téléphone/CP → écran de
  confirmation avec n° de demande.
- **Zone couverte** : saisie d'un code postal → message « zone couverte ».
- **Cartes services / tarifs** : états de survol (élévation, accent).
- **Responsive** : sous 880px, la nav se masque et une **barre d'action fixe**
  (Appeler / Être rappelé) apparaît en bas.

## Composants (`window.*`)
| Fichier | Exporte | Rôle |
|---|---|---|
| `ui.jsx` | `Icon, Container, Section, Eyebrow, Button, Badge, Logo, Photo` | Primitives partagées |
| `SiteHeader.jsx` | `SiteHeader, MobileActionBar` | En-tête sticky + barre mobile |
| `Hero.jsx` | `Hero` | Hero + carte « diagnostic en direct » |
| `Services.jsx` | `Services, HowItWorks` | Grille services + étapes |
| `Reassurance.jsx` | `TrustBand, Coverage, Testimonials` | Stats sombres, zone, avis |
| `Pricing.jsx` | `Pricing` | 3 forfaits, offre « le plus demandé » |
| `CallbackForm.jsx` | `CallbackModal` | Modale de rappel (interactive) |
| `Footer.jsx` | `FinalCTA, Footer` | Bandeau CTA rouge + pied de page |

## Notes d'implémentation
- Les scripts Babel partagent **un seul scope global** dans ce transformer — ne
  pas redéclarer `useState`/`useEffect` au niveau racine dans plusieurs fichiers.
  Chaque composant est exposé via `Object.assign(window, {...})`.
- `Icon` instancie une icône **Lucide** dans un `<span>` géré par React puis
  appelle `lucide.createIcons()` (supporte `fill` pour les étoiles pleines).
- Couleurs/typo/espacements proviennent **exclusivement** des tokens du DS.
- `Photo` est un placeholder (fond bleu nuit + grille de points). Remplacer par
  de vraies photos d'interventions quand disponibles.

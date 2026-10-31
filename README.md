# THE DIGITAL EDITION

Portfolio de Roxanne Kouadio sous la forme d'un magazine numérique interactif (Next.js 16, React 19, TypeScript, Tailwind CSS 4, three.js).

## Lancer le projet

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # version de production
```

## Modifier les contenus

Les textes et les données sont séparés des animations. On les modifie sans toucher au reste.

| Contenu | Fichier |
|---|---|
| Nom, métier, texte d'introduction, photos | `src/content/profile.ts` |
| Coordonnées et CV | `src/content/contact.ts` |
| Parcours (formations, diplômes) | `src/content/timeline.ts` |
| Compétences | `src/content/skills.ts` |
| Méthode de travail | `src/content/method.ts` |
| Projets (un fichier par projet) | `src/content/projects/*.ts` |
| Textes de l'interface (boutons, navigation) | `src/i18n/fr.ts`, `src/i18n/en.ts` |
| Ordre des pages (chemin de fer) | `src/magazine/pages.tsx` |

- Chaque texte existe en français (`fr`) et en anglais (`en`).
- Les mots entourés d'astérisques (`*mot*`) s'affichent en rouge.
- Une valeur `null` signifie qu'une information manque encore. L'élément correspondant ne s'affiche pas (par exemple, pas de bouton « Voir le projet » sans URL).

## Fichiers à remplacer

- `public/photos/cover-cutout.webp`, photo de couverture détourée : provisoire, extraite de la maquette (532 px de large).
- `public/photos/introduction.webp`, photo d'introduction : provisoire, recadrée depuis la maquette (400 px de large).
- `public/cv/CV-Roxanne-Kouadio.pdf` : le CV téléchargeable.

Après un remplacement de photo, mettre à jour ses dimensions dans `src/content/profile.ts`.

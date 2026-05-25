---
description: Télécharge une image depuis une URL, la redimensionne pour le web et la convertit en WebP dans public/images/. Utiliser quand l'utilisateur fournit une URL d'image (Pexels, Unsplash, etc.) et veut l'optimiser pour l'application.
argument-hint: <url> [width] [height] [filename]
---

Lorsque cette commande est invoquée avec des arguments :

**Paramètres :**
- `url` — URL de l'image source (obligatoire)
- `width` — largeur cible en pixels (optionnel, défaut : 1920)
- `height` — hauteur cible en pixels (optionnel, défaut : auto, ratio préservé)
- `filename` — nom du fichier de sortie sans extension `.webp` (optionnel, défaut : généré depuis l'URL)

**Étapes à suivre :**

1. Vérifier que `sharp` est installé :
   ```
   npm list sharp --depth=0
   ```
   Si absent, l'installer : `npm install --save-dev sharp`

2. Exécuter le script de traitement :
   ```
   node scripts/optimize-image.mjs <url> [width] [height] [filename]
   ```

3. Une fois terminé, indiquer à l'utilisateur :
   - Le chemin de sortie : `public/images/<filename>.webp`
   - L'attribut `src` à utiliser dans les composants : `/images/<filename>.webp`
   - Les dimensions et le poids du fichier produit

**Exemples d'utilisation :**

```
/image-webp https://images.pexels.com/photos/1234/photo.jpg
/image-webp https://images.pexels.com/photos/1234/photo.jpg 1280
/image-webp https://images.pexels.com/photos/1234/photo.jpg 800 600 hero-banner
```

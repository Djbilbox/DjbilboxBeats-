DJBILBOX BEATS - Simple Web App (PWA-ready)
-------------------------------------------

Contenu:
- index.html
- styles.css
- script.js
- manifest.json
- sw.js
- README.txt
- logo.jpg (copied from provided image if available)

Instructions:
1) Dézippez le fichier et hébergez le contenu sur un serveur (Netlify, Vercel, GitHub Pages, ou n'importe quel hébergement static).
2) Pour activer le service worker, servez via HTTPS (les hôtes ci-dessus s'en chargent).
3) Personnalisez les liens Spotify/BeatStars si vous avez les URLs directs.
4) Si vous voulez une version Android (APK) ou une app iOS, je peux fournir un wrapper React Native / Capacitor ou un manifeste plus complet.

Notes techniques:
- La playlist YouTube est intégrée via iframe. Pour contrôle précis (récupérer le dernier titre, métadonnées), il faut utiliser l'API YouTube Data (clé API).
- J'ai inclus le fichier logo.jpg s'il est présent dans le contexte (copié depuis l'image fournie).

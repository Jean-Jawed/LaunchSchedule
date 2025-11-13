# 🚀 Launch Schedule - Global Rocket Launches Tracker

Un site web moderne et audacieux référençant tous les lancements de fusées dans le monde, avec un design brutaliste maximaliste.

## 🎨 Design

- **Style** : Brutalisme web maximaliste
- **Palette** : Gris béton, orange vif, noir profond, blanc pur
- **Typographie** : Space Grotesk (titres), Inter (corps)
- **Responsive** : Mobile-first, optimisé pour tous les écrans

## 📋 Fonctionnalités

### Page d'Accueil
- ✅ Vidéo hero en fullscreen avec contrôles audio
- ✅ Section statistiques avec compteurs animés
- ✅ CTA vers la page schedule
- ✅ Easter egg : Triple-clic sur le logo pour lancer une fusée 🚀

### Page Schedule
- ✅ Intégration API Launch Library 2.0
- ✅ 100 prochains lancements affichés
- ✅ Filtres par pays et période
- ✅ Drapeaux des pays sur chaque carte
- ✅ Comptes à rebours en temps réel
- ✅ Statuts de lancement (GO, TBD, HOLD, SUCCESS, FAILURE)
- ✅ Animation scroll reveal

## 🛠️ Technologies

- **HTML5** : Structure sémantique
- **CSS3** : Animations, Grid, Flexbox
- **JavaScript ES6+** : Vanilla JS, Fetch API
- **API** : [Launch Library 2](https://thespacedevs.com/llapi)

## 📁 Structure

```
rocket-launch-site/
├── index.html          # Page d'accueil
├── schedule.html       # Page des lancements
├── assets/
│   ├── launch.mp4      # Vidéo hero
│   └── logo.png        # Logo
├── css/
│   └── style.css       # Styles complets
└── js/
    ├── main.js         # Navigation, animations
    ├── api.js          # Intégration API
    └── countdown.js    # Comptes à rebours
```

## 🚀 Installation

1. Placez vos fichiers `launch.mp4` et `logo.png` dans le dossier `assets/`
2. Ouvrez `index.html` dans un navigateur moderne
3. C'est tout ! Pas de build nécessaire.

## 🌐 API

Le site utilise l'API publique de Launch Library 2 :
- **Endpoint** : `https://ll.thespacedevs.com/2.2.0/launch/upcoming/`
- **Limite** : 100 lancements
- **Mode** : Détaillé
- **Aucune clé API requise**

## 🎯 Fonctionnalités Techniques

### Animations
- Compteurs animés sur les statistiques
- Scroll reveal pour les cartes
- Parallax subtil sur la vidéo hero
- Effet glitch sur le titre au hover
- Progress bar de scroll

### Performance
- Lazy loading des images
- Debounce sur les filtres
- Intersection Observer pour les animations
- Optimisation mobile

### Accessibilité
- Alt texts sur les images
- Focus states visibles
- Contrastes élevés
- Navigation au clavier

## 🎨 Personnalisation

### Couleurs principales
```css
--concrete: #BDBDBD;
--orange: #FF6B35;
--black: #1A1A1A;
--white: #FFFFFF;
--blue-electric: #00D9FF;
```

### Breakpoints responsive
- Mobile : < 640px
- Tablet : 640px - 1024px
- Desktop : > 1024px
- Large Desktop : > 1440px

## 🌍 Drapeaux des Pays

Les drapeaux sont automatiquement affichés en fonction du code pays du lieu de lancement :
- 🇺🇸 États-Unis
- 🇷🇺 Russie
- 🇨🇳 Chine
- 🇮🇳 Inde
- 🇯🇵 Japon
- 🇪🇺 Europe (ESA)
- 🇳🇿 Nouvelle-Zélande
- Et plus encore...

## 📱 Responsive

Le site est entièrement responsive :
- **Desktop** : 4 colonnes de cartes
- **Tablette** : 2 colonnes
- **Mobile** : 2 colonnes (petites) ou 1 colonne (très petit)

## 🎭 Easter Eggs

- Triple-clic sur le logo = Animation de décollage de fusée
- Effet glitch sur le titre principal au hover
- Grain texture animé sur les backgrounds

## 📊 Statuts de Lancement

- **GO** : Vert - Lancement confirmé
- **TBD** : Gris - À déterminer
- **HOLD** : Orange - En attente
- **SUCCESS** : Bleu - Succès
- **FAILURE** : Rouge - Échec

## 🔄 Comptes à Rebours

- Format : `T-3d 12h 45m 23s` (avant lancement)
- Format : `T+2h 15m` (après lancement)
- Animation pulse si < 1 heure avant décollage
- Mise à jour en temps réel (1 seconde)

## 👨‍💻 Auteur

**Jawed** - [javed.fr](https://javed.fr)

## 📄 Licence

Projet personnel - 2025

## 🙏 Crédits

- API : [The Space Devs](https://thespacedevs.com)
- Fonts : Google Fonts (Space Grotesk, Inter)
- Design : Inspiration brutalisme web

---

**Note** : Ce site nécessite une connexion internet pour récupérer les données de lancements via l'API. Les images de fusées et missions sont fournies par l'API Launch Library 2.

🚀 **Ready for liftoff!**
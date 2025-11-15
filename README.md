# Pâte Graphique - Une Fondation pour un Navigateur Web Personnalisable

Bienvenue dans le projet Pâte Graphique ! Ce dépôt contient les fondations d'un navigateur web moderne, construit avec **Electron, React et TypeScript**. L'objectif est de fournir une base de code propre et solide pour quiconque souhaite créer sa propre expérience de navigation hautement personnalisable.

L'architecture actuelle est basée sur l'utilisation des **`BrowserView` d'Electron**, garantissant une intégration performante et sécurisée du contenu web, contrairement aux approches basées sur des `<iframe>`.

## 🚀 État Actuel du Projet

Ce projet est une **base de départ**. Voici ce qui est actuellement fonctionnel :

-   **Architecture Electron + React :** Une structure de projet saine avec un processus principal et un processus de rendu qui communiquent de manière sécurisée.
-   **Gestion des Onglets Basée sur `BrowserView` :** Le système d'onglets est construit sur une architecture robuste où chaque onglet correspond à une `BrowserView` indépendante.
-   **Interface de Base :** Une interface utilisateur simple en React qui permet d'ajouter, de sélectionner et de fermer des onglets.
-   **Thème par Défaut "Pâte Graphique" :** Un style visuel unique (violet/bleu néon, effet verre dépoli) prêt à être personnalisé.
-   **Environnement de Développement Complet :** Le projet est prêt à être lancé en mode développement (`npm run dev`) et à être compilé en un exécutable (`npm run build`).

## 🛠️ Installation et Compilation

Pour commencer à développer sur Pâte Graphique :

### Prérequis

-   [Node.js](https://nodejs.org/) (version 18 ou supérieure)
-   `npm` ou `yarn`

### Étapes d'installation

1.  **Clonez le dépôt :**
    ```bash
    git clone https://github.com/votre-nom/pate-graphique.git
    cd pate-graphique
    ```

2.  **Installez les dépendances :**
    ```bash
    npm install
    ```

### Lancement en mode développement

Pour lancer le navigateur avec les outils de développement et le rechargement à chaud :

```bash
npm run dev
```

### Compiler l'exécutable

Pour générer un exécutable pour votre plateforme (Windows, macOS, Linux) :

```bash
npm run build
```

L'exécutable se trouvera dans le dossier `release/`.

---

## 🎨 Personnalisation et Évolution

La véritable force de Pâte Graphique est sa capacité à être étendue.

### 1. Personnaliser le Thème

Toute l'apparence du navigateur est contrôlée par le fichier `src/index.css`. Vous pouvez modifier les variables CSS en haut de ce fichier pour changer facilement le thème :

```css
:root {
  --primary-color: #9f78ff;
  --secondary-color: #5d55fa;
  --background-color: #1a1b26;
  /* ... etc. */
}
```

### 2. Étendre les Fonctionnalités

La communication entre l'interface (React) et le back-end (Electron) se fait via le système d'IPC (Inter-Process Communication) d'Electron.

-   **Pour ajouter une fonctionnalité depuis l'interface :** Utilisez l'API `window.electronAPI.send(...)` définie dans `src/App.tsx` ou `src/components/TabBar.tsx`.
-   **Pour écouter ces événements dans le processus principal :** Ajoutez un nouveau `ipcMain.on('nom-de-votre-evenement', ...)` dans `electron/main.ts`.

C'est sur cette base que des fonctionnalités comme la barre d'adresse, les bloqueurs de publicité ou la gestion des favoris peuvent être construites.

---

Merci d'explorer Pâte Graphique !

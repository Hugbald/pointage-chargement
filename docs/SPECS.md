# Spécifications - Application de pointage de chargement

## Choix technologique : PWA React

La PWA est le meilleur choix pour ce MVP car :

- **Pas d'installation** via un store, accessible depuis un navigateur mobile
- **Installable** sur l'écran d'accueil (se comporte comme une app native)
- **Fonctionne hors-ligne** grâce au service worker
- **Facile à faire évoluer** vers un backend partagé plus tard (API REST)
- **Un seul code source** pour iOS, Android et desktop

### Stack technique

- **Vite** : build tool rapide
- **React 18 + TypeScript** : framework UI
- **Tailwind CSS** : styling responsive mobile-first
- **Dexie.js** : wrapper IndexedDB pour le stockage local
- **Papa Parse** : parsing de fichiers CSV
- **vite-plugin-pwa** : génération du service worker et manifest

## Modèle de données

```mermaid
erDiagram
    Material {
        number id PK
        string reference
        string designation
        string category
    }
    Loading {
        number id PK
        string name
        date createdAt
        string status
    }
    LoadingItem {
        number id PK
        number loadingId FK
        number materialId FK
        number expectedQty
        number checkedQty
        boolean checked
    }
    Material ||--o{ LoadingItem : "est dans"
    Loading ||--o{ LoadingItem : "contient"
```

- **Material** : le catalogue de matériel (référence, désignation, catégorie)
- **Loading** : une session de chargement (nom, date, statut en-cours/complet)
- **LoadingItem** : une ligne de chargement reliant un matériel à un chargement avec quantités attendues/pointées

## Architecture de l'application

```mermaid
flowchart TD
    subgraph pages [Pages]
        Home[Accueil - Liste chargements]
        NewLoading[Nouveau chargement]
        CheckLoading[Pointage chargement]
        MaterialAdmin[Administration matériel]
        ImportCSV[Import CSV]
    end
    subgraph data [Couche données]
        DB["Dexie.js (IndexedDB)"]
    end
    Home --> NewLoading
    Home --> CheckLoading
    Home --> MaterialAdmin
    MaterialAdmin --> ImportCSV
    NewLoading --> DB
    CheckLoading --> DB
    MaterialAdmin --> DB
    ImportCSV --> DB
```

## Structure des fichiers

```
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── public/
│   └── icons/              # Icônes PWA (192x192, 512x512)
└── src/
    ├── main.tsx
    ├── App.tsx             # Routeur principal
    ├── db.ts               # Configuration Dexie (schéma IndexedDB)
    ├── models/
    │   └── types.ts        # Interfaces TypeScript
    ├── pages/
    │   ├── HomePage.tsx          # Liste des chargements + statut
    │   ├── NewLoadingPage.tsx    # Créer un chargement (sélection matériel)
    │   ├── CheckLoadingPage.tsx  # Écran de pointage (cocher le matériel)
    │   └── MaterialsPage.tsx     # CRUD matériel + import CSV
    ├── components/
    │   ├── BottomNav.tsx         # Navigation mobile bas d'écran
    │   ├── MaterialForm.tsx      # Formulaire ajout/édition matériel
    │   ├── CheckItem.tsx         # Ligne de pointage (checkbox + quantité)
    │   ├── ProgressBar.tsx       # Barre de progression chargement
    │   └── CSVImport.tsx         # Composant import fichier CSV
    └── hooks/
        ├── useMaterials.ts      # Hook CRUD matériel
        └── useLoadings.ts       # Hook CRUD chargements
```

## Écrans principaux

### 1. Accueil (HomePage)

- Liste des chargements en cours et terminés
- Badge indiquant la progression (ex: "5/12 matériels pointés")
- Bouton "Nouveau chargement"
- Accès à l'administration du matériel

### 2. Administration matériel (MaterialsPage)

- Liste du matériel avec recherche
- Ajout / modification / suppression
- Bouton "Importer CSV" qui ouvre un sélecteur de fichier
- Format CSV attendu : `reference;designation;category`

### 3. Nouveau chargement (NewLoadingPage)

- Nom du chargement
- Sélection du matériel à charger depuis le catalogue (avec quantités)
- Validation pour créer le chargement

### 4. Pointage (CheckLoadingPage)

- Liste du matériel attendu avec cases à cocher
- Champ quantité pointée vs quantité attendue
- Barre de progression globale
- Bouton "Valider le chargement" quand tout est pointé
- Indicateur visuel clair : vert = pointé, rouge = manquant

# Pointage Chargement

Application mobile (PWA) de pointage de matériel lors des chargements.

## Fonctionnalités

- **Gestion du matériel** : ajouter, modifier, supprimer du matériel
- **Import CSV** : importer un catalogue depuis un fichier CSV (format `reference;designation;category`)
- **Création de chargements** : sélectionner le matériel à charger avec les quantités attendues
- **Pointage** : cocher le matériel au fur et à mesure du chargement
- **Suivi de progression** : barre de progression et indicateurs visuels
- **Mode hors-ligne** : fonctionne sans connexion internet (PWA)
- **Installable** : peut être ajouté à l'écran d'accueil du téléphone

## Stack technique

- React + TypeScript
- Vite
- Tailwind CSS v4
- Dexie.js (IndexedDB)
- Papa Parse (CSV)
- vite-plugin-pwa

## Démarrage

```bash
npm install
npm run dev
```

L'application est accessible sur `http://localhost:5173`.

## Build production

```bash
npm run build
npm run preview
```

## Format CSV attendu

Le séparateur est le point-virgule `;`. La première ligne doit contenir les en-têtes :

```csv
reference;designation;category
REF-001;Câble HDMI 2m;Câbles
REF-002;Écran 24 pouces;Moniteurs
```

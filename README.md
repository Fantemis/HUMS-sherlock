# Sherlock HUMS · Observatory

[**Ouvrir la démonstration**](https://fantemis.github.io/HUMS-sherlock/)

Application web indépendante de démonstration de suivi d'état et d'utilisation d'équipements **industriels civils fictifs**. Cet exemple a été conçu de zéro : il ne contient ni code, ni données, ni documents de l'ancien projet professionnel, et ne lui est pas affilié.

## Fonctionnalités

- Vue d'ensemble du parc de huit équipements fictifs, avec indicateurs agrégés et graphiques sur trois périodes.
- Inventaire filtrable par état, recherche textuelle et fiches détaillées avec un historique synthétique.
- Journal des événements simulés, acquittement local et réinitialisation du scénario.
- Rapport CSV à télécharger, interface responsive et navigation au clavier.

Les données sont entièrement synthétiques, déterministes et utilisées exclusivement pour illustrer l'interface. Les indices ne résultent pas d'un modèle de diagnostic, ne constituent pas une recommandation de maintenance et ne doivent pas servir à surveiller ou piloter des équipements réels. Aucune télémétrie, authentification, intégration industrielle ou donnée utilisateur n'est collectée. Les acquittements sont réinitialisés à chaque rechargement.

## Architecture

HTML sémantique, CSS responsive et modules JavaScript natifs, sans dépendance d'exécution. La couche de données synthétiques est isolée de l'interface et testable. La démonstration statique s'exécute dans le navigateur sans serveur backend ni base de données.

## Lancer localement

```bash
python3 -m http.server 8000
# ouvrir http://localhost:8000
```

Tests de la couche de données (Node.js 22+):

```bash
node --test data.test.js
```

Tests de parcours navigateur (Python avec Playwright, Chromium disponible):

```bash
pip install playwright
python -m playwright install chromium
python e2e.py
```

## Déploiement

GitHub Pages depuis la branche `main` (racine).

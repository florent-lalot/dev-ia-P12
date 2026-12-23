# Service de ML

Service Python qui classe une réclamation client dans l'une des 10 catégories de produits (TF-IDF + régression logistique). Il est appelé par l'application Next.js du dossier `../javascript`.

## Fichiers

- `exporter_modele.py` : télécharge le jeu de données, le nettoie, entraîne le modèle et écrit `modele.pkl` et `metriques.json`.
- `api.py` : service FastAPI qui expose `POST /tags`.
- `metriques.py` : fonction d'évaluation (accuracy, F1 macro, F1 pondéré, temps de réponse).
- `requirements.txt` : dépendances Python.

## Obtenir le modèle

`modele.pkl` n'est pas versionné. Il est attaché à chaque release GitHub par le workflow `.github/workflows/export-modele.yml`, qui se lance à la création d'une release (ou à la main depuis l'onglet Actions).

Pour le fabriquer en local (environ 2 minutes, télécharge le jeu de données) :

```
python exporter_modele.py --sortie .
```

## Lancer l'API

```
pip install -r requirements.txt
uvicorn api:app
```

Documentation interactive : http://127.0.0.1:8000/docs

## Route

`POST /tags`

Requête : `{"user_claim": "I was denied a mortgage..."}`

Réponse : `{"tag": "Mortgage"}`

Un `user_claim` vide renvoie une erreur 422. L'application Next.js lit l'adresse de l'API dans `ML_API_URL` (par défaut `http://127.0.0.1:8000`).

Ne charge que des fichiers `modele.pkl` de confiance : un fichier pickle peut exécuter du code.
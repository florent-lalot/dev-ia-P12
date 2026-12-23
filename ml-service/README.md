# ML service

Python service that classifies a customer claim into one of the 10 product categories (TF-IDF + logistic regression). It is called by the Next.js app in `../javascript`.

## Files

- `exporter_modele.py`: downloads the dataset, cleans it, trains the model and writes `modele.pkl` and `metriques.json`.
- `api.py`: FastAPI service exposing `POST /tags`.
- `metriques.py`: evaluation function (accuracy, macro F1, weighted F1, latency).
- `requirements.txt`: Python dependencies.

## Get the model

`modele.pkl` is not versioned. It is attached to each GitHub release by the workflow `.github/workflows/export-modele.yml`, which runs when a release is created (or manually from the Actions tab).

To build it locally instead (about 2 minutes, downloads the dataset):

```
python exporter_modele.py --sortie .
```

## Run the API

```
pip install -r requirements.txt
uvicorn api:app
```

Interactive docs: http://127.0.0.1:8000/docs

## Endpoint

`POST /tags`

Request: `{"user_claim": "I was denied a mortgage..."}`

Response: `{"tag": "Mortgage"}`

An empty `user_claim` returns a 422 error. The Next.js app reads the API address from `ML_API_URL` (default `http://127.0.0.1:8000`).

Only load `modele.pkl` files you trust: pickle can execute code.
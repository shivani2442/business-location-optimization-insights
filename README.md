# Business Location Optimization Insights

A personal project for exploring restaurant business locations in Mumbai using nearby venue data, competition information, Google Maps, and customer review sentiment.

The React interface collects a restaurant category, budget, and candidate areas. It requests location results from a configured API and displays recommended neighborhoods, nearby venues, and map embeds. Each location can be expanded to view review sentiment and frequently used review terms.

## Implementation

- **Location selection:** restaurant categories and multiple candidate areas including Juhu, Vile Parle, Andheri, Goregaon, Malad, and Borivali.
- **Location results:** cards for recommended and lower-competition areas returned by the backend, with Google Maps embeds and links to nearby venues.
- **Review dashboard:** Recharts radar charts for aspect sentiment, common review terms, and hourly popularity charts when supplied by the backend. Sentiment scores are mapped from `[-1, 1]` to `[0, 10]` for display.
- **Python review analysis:** Google Places nearby search and place details; NLTK tokenization, stop-word filtering, lemmatization, and VADER polarity scoring for aspects such as food, service, ambiance, and cleanliness. Sentiment is scored on the original sentence to preserve negation. Common review terms are counted separately.
- **Supporting analysis:** Matplotlib helpers for price, rating, and review keyword distributions, and a spaCy similarity helper.
- **Authentication:** Firebase email/password registration, login, password reset, and Google sign-in when configured.

## Technology

React 18, React Router, Redux Toolkit, Tailwind CSS, Material UI, Recharts, Firebase, Python, NLTK, spaCy, Matplotlib, and Google Maps/Places APIs.

## Run the frontend

Use Node.js 22 and npm.

```bash
npm ci
cp .env.example .env.local
npm start
```

Open `http://localhost:3000`. Set `REACT_APP_API_BASE_URL` to a compatible backend (default: `http://127.0.0.1:8000`). Set `REACT_APP_GOOGLE_MAPS_API_KEY` for map embeds and Maps/Places access. Fill the Firebase values to use authentication and enable the corresponding sign-in providers in your Firebase project. Without Firebase configuration, the public interface remains available and authentication reports a configuration message.

Frontend environment values are included in the browser bundle. Use API restrictions and appropriate allowed origins for browser keys. Keep local configuration out of version control.

```bash
npm run build
CI=true npm test -- --watchAll=false
```

## Run the Python analysis

Use Python 3.11 or newer with an isolated environment:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r analysis/requirements.txt
python -m nltk.downloader punkt punkt_tab stopwords wordnet vader_lexicon
export GOOGLE_MAPS_API_KEY='your-key'
python analysis/maps_api.py
```

The script uses the location and radius in `analysis/maps_api.py`; adjust those values for the area being explored. Google Places requires an enabled API, appropriate key restrictions, and any required billing configuration. API errors are reported instead of silently returning empty data. Do not commit API keys.

The optional `word_similarity` helper requires `python -m spacy download en_core_web_lg`. The regular sentiment and common-term analysis do not load this model.

```bash
python -m unittest discover -s analysis/tests -v
```

## Backend integration and current scope

The web interface expects these existing API contracts:

| Endpoint | Request body | Expected response data |
| --- | --- | --- |
| `POST /api/v1/get-locations/` | `target_restaurant_type`, `locations` (list) | `data.littleCompetitiveAreas`, `data.leastCompetitiveAreas`; entries contain `Neighborhood`, `Latitude`, `Longitude`, and optional `venues` |
| `POST /api/v1/get-analysis/` | `venues` | `data` list containing `name`, `overall_scores`, optional `top_words` and `populartimes` |

Responses use a `message` field alongside `data`. The backend must allow requests from the frontend origin. The Python scripts run independently; they do not implement these HTTP endpoints.

This repository contains the frontend and standalone review-analysis scripts. The location-ranking backend and its datasets are not included, so the complete recommendation workflow requires that separate service. Budget is collected by the interface but is not sent to the current location endpoint; budget-based filtering is not implemented here. Only restaurants have a working selection flow; other business labels are placeholders.

No K-means/composite ranking implementation, Foursquare integration, Redis cache, land-price feature pipeline, or Plotly heatmap dashboard is included in this repository. The interface displays backend results; it does not calculate location rankings itself. The map-search components are retained in the source but are not connected to an application route.

Aspect sentiment uses normalized keyword matching and VADER sentence polarity. An aspect with no matches receives zero, and the dashboard omits zero scores. These values are exploratory signals, not a validated measure of business suitability.

## Verification and dependency status

The production build and regression checks cover public-page rendering, restaurant selection/query encoding, registration password forwarding, review sentiment, common terms, and Places response handling. Live Google Maps/Places requests, Firebase sign-in, and the missing backend require service configuration and are not verified end to end.

Compatible dependency updates are included in the lockfile. The retained Create React App toolchain and Firebase dependency tree still produce npm audit advisories, including high and critical severity findings. This project has not completed a production security review. Use `npm audit` to inspect the current report; resolving all remaining findings requires a separately tested dependency migration.

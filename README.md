# Nexa AI

> Une interface de conversation avec une IA, construite avec React et Django REST Framework.

Nexa AI permet de créer un compte, de se connecter et d’échanger avec un assistant IA. Les conversations sont enregistrées par utilisateur et peuvent être reprises depuis une liste latérale. L’application propose une interface responsive avec thème sombre, indicateur d’activité de l’assistant et chargement pendant la génération d’une réponse.

## Aperçu

| Page d’accueil | Conversation |
|:---:|:---:|
| ![Page d’accueil de Nexa AI](docs/images/accueil.png) | ![Page de conversation de Nexa AI](docs/images/conversation.png) |

> Place les deux captures dans `docs/images/` sous les noms `accueil.png` et `conversation.png` pour afficher les aperçus ci-dessus.

## Technologies

- **Frontend :** React, Vite, React Router, Tailwind CSS et DaisyUI
- **Backend :** Django, Django REST Framework et Simple JWT
- **Base de données :** MySQL
- **Réponses IA :** Google Gemini, configuré avec une clé API

## Prérequis

- Python compatible avec la version de Django indiquée dans `backend/requirements.txt`
- Node.js et npm
- Un serveur MySQL accessible localement
- Une clé API Google Gemini pour obtenir les réponses de l’assistant

## Installation

### 1. Récupérer le projet

Depuis la racine du dépôt :

```bash
git clone <url-du-depot>
cd django-ai-chatbot
```

### 2. Préparer MySQL

Démarre MySQL, puis crée la base de données. Par exemple, avec le client MySQL :

```bash
mysql -u root -h 127.0.0.1 -e "CREATE DATABASE dj_ai_chatbot CHARACTER SET utf8mb4;"
```

Si ton compte MySQL nécessite un mot de passe, le client le demandera selon sa configuration. Ne l’ajoute pas directement à cette commande.

### 3. Installer et configurer Django

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

Crée `backend/.env` à partir de `backend/.env.example` uniquement si le fichier n’existe pas déjà :

```bash
cp .env.example .env
```

Dans `backend/.env`, configure les paramètres de connexion à MySQL et renseigne `GEMINI_API_KEY` avec ta clé. Les valeurs MySQL par défaut du projet sont :

```dotenv
MYSQL_DATABASE=dj_ai_chatbot
MYSQL_USER=root
MYSQL_PASSWORD=
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
GEMINI_API_KEY=ta_cle_api_gemini
```

Garde ce fichier local et ne publie pas son contenu. Si tu as déjà un `.env`, conserve-le et vérifie simplement ses paramètres.

Applique ensuite les migrations et démarre Django :

```bash
python manage.py migrate
python manage.py runserver
```

Le backend est alors disponible sur `http://127.0.0.1:8000`.

### 4. Installer et démarrer React

Dans un autre terminal, depuis la racine du projet :

```bash
cd frontend
npm install
npm run dev
```

Ouvre l’adresse locale affichée par Vite, généralement `http://localhost:5173`. En développement, Vite transmet les requêtes `/api` au backend Django sur `http://127.0.0.1:8000`.

## Utilisation

1. Crée un compte ou connecte-toi avec un nom d’utilisateur et un mot de passe.
2. Ouvre la page de conversation.
3. Envoie un premier message : une conversation est créée automatiquement et son titre est dérivé du message.
4. Reprends une conversation existante depuis la liste latérale ou démarre-en une nouvelle.

La page de conversation est réservée aux utilisateurs authentifiés. En développement, l’authentification utilise des jetons JWT.

## Principales routes API

| Méthode | Route | Description |
|---|---|---|
| `POST` | `/api/auth/register/` | Créer un compte |
| `GET` | `/api/auth/me/` | Obtenir le profil connecté |
| `POST` | `/api/token/` | Obtenir les jetons JWT |
| `POST` | `/api/token/refresh/` | Renouveler un jeton |
| `GET`, `POST` | `/api/chat/conversations/` | Lister ou créer une conversation |
| `GET` | `/api/health/` | Vérifier l’état de l’API |

## Dépannage

- **Connexion MySQL refusée :** vérifie que MySQL fonctionne et que `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER` et `MYSQL_PASSWORD` dans `backend/.env` correspondent à ta configuration.
- **Tables absentes :** relance `python manage.py migrate` dans `backend/` avec l’environnement virtuel activé.
- **Aucune réponse de l’IA :** vérifie que `GEMINI_API_KEY` est renseignée et valide.
- **Le frontend ne joint pas l’API :** démarre Django sur le port `8000` et garde les deux serveurs lancés dans des terminaux distincts.

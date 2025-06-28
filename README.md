SwingIt! is a web application inspired by classic mini golf. It allows friends and strangers to play mini golf together through public or private lobbies. The game is a 2D-mini-golf experience presented in a top-down view.

# Repository structure

```
├── sys-doc
│   └── konzeptpapier  # has all relevant information for the concept paper
│   └── techrep  # has all relevant information for the technical report
│
├── sys-src
│   └── svelteswing-backend  # has the source code of the backend
│   └── svelteswing-frontend  # has  the source code of the frontend
│
├── markers, etc.
│
└── README.md
```

# Usage via docker compose

Copy the `.env.example` file to `.env` and set the environment variables.

```
cd sys-src
docker-compose up --build
```

# Usage without docker compose

Copy the `.env.example` file to `.env` and set the environment variables.

## Backend
```
cd sys-src/svelteswing-backend
npm install
npm run db:migrate
npm run dev
```

## Frontend
```
cd sys-src/svelteswing-fronted
npm install
npm run dev
```

# Running unit tests

## Backend
```
cd sys-src/svelteswing-backend
npm install
npm run test
```

## Frontend
```
cd sys-src/svelteswing-fronted
npm install
npm run test
```
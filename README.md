# Autókölcsönző

Vue 3, Vue Router és Pinia alapú autókölcsönző felület Bootstrap stílusokkal. Az alkalmazás a `json-server` REST API-ján keresztül olvassa a mintaautókat.

## Követelmények

- Node.js 20 vagy újabb
- npm

## Indítás

Telepítsd a függőségeket:

```sh
npm install
```

Indítsd el az API-t egy terminálban:

```sh
npm run api
```

Az API a `http://localhost:3000/cars` címen érhető el.

Indítsd el a fejlesztői szervert egy másik terminálban:

```sh
npm run dev
```

Az alkalmazás alapértelmezés szerint a `http://localhost:5173` címen fut.

## Oldalak

- `/` – üdvözlőoldal és navigáció
- `/cars` – autólista
- `/cars/:id` – autóadatlap, elérhetőség és futásteljesítmény

A forrásadatok a gyökérben lévő `8-autok.json` fájlban találhatók. A Pinia store kezeli a REST API kéréseket, a betöltési állapotot és a hibákat.

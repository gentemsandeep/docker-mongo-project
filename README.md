# Dockerized Node.js + MongoDB Application

A simple full-stack Docker project demonstrating:

- Docker
- Docker Compose
- Node.js
- MongoDB
- Mongo Express

## Architecture

```
Browser
   │
   ▼
Node.js (3000)
   │
   ▼
MongoDB (27017)
   ▲
   │
Mongo Express (8081)
```

## Tech Stack

- Node.js
- Express
- MongoDB
- Docker
- Docker Compose

## Clone Repository

```bash
git clone <repo-url>
cd docker-mongo-project
```

## Configure Environment

Copy:

```bash
cp .env.example .env
```

Update the values inside `.env`.

## Run

```bash
docker compose up -d --build
```

## Services

Node App

```
http://localhost:3000
```

Mongo Express

```
http://localhost:8081
```

## Stop

```bash
docker compose down
```

## Remove Everything

```bash
docker compose down -v
```

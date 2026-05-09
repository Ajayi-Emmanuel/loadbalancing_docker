# Load-balancing API (example)

Simple Node.js Express CRUD API organized with models, services, and controllers. Dockerized with two app instances and an Nginx reverse-proxy load balancer.

The item data is now stored in MongoDB, shared by both app containers.

Quick start:

1. Build and run with Docker Compose:

```bash
docker-compose up --build
```

2. API endpoints (via nginx on host port 80):

- `GET /health` — health + instance name
- `GET /items` — list items
- `POST /items` — create item `{ "name": "...", "description": "..." }`
- `GET /items/:id` — get item
- `PUT /items/:id` — update item
- `DELETE /items/:id` — delete item


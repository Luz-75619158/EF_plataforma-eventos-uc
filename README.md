# Plataforma de Gestión de Eventos Universitarios

Proyecto para la Evaluación Final (EF) de **Desarrollo de aplicaciones web — Universidad Continental**.

## Backend

- `backend/`: API REST simulada con **json-server** (`0.17.4`) y persistencia en `backend/data/db.json`.
- `docker-compose.yml`: Orquestación de contenedores con Docker.

## Requisitos previos

- `Docker` Desktop instalado y en ejecución.
- `Git` para el control de versiones.

## Cómo levantar el backend con Docker

```bash
docker compose up --build
```

La API quedará disponible en `http://localhost:3001`.

Para detener los contenedores:

```bash
docker compose down
```

## Endpoints disponibles

### Gestión de Eventos (`/events`)
- `GET /events` — Listar todos los eventos
- `GET /events/:id` — Obtener detalle de un evento
- `GET /events?q=texto` — Buscar eventos por texto
- `GET /events?category=Taller` — Filtrar eventos por categoría
- `POST /events` — Registrar un nuevo evento
- `PUT /events/:id` / `PATCH /events/:id` — Actualizar un evento
- `DELETE /events/:id` — Eliminar un evento

### Gestión de Participantes (`/participants`)
- `GET /participants` — Listar participantes
- `GET /participants?q=texto` — Buscar participantes
- `POST /participants` — Registrar un participante

### Inscripciones (`/registrations`)
- `GET /registrations` — Listar todas las inscripciones
- `GET /registrations?eventId=1&_expand=participant` — Consultar inscritos de un evento (incluye datos del participante)
- `GET /registrations?participantId=1&_expand=event` — Consultar eventos en los que está inscrito un participante
- `POST /registrations` — Inscribir un participante en un evento (`{ "eventId": 1, "participantId": 2, "registeredAt": "2026-12-09" }`)
- `DELETE /registrations/:id` — Anular inscripción

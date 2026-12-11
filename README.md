# Plataforma de Gestión de Eventos Universitarios

Proyecto para la Evaluación Final (EF) de **Desarrollo de aplicaciones web — Universidad Continental**.

## Arquitectura del proyecto

```text
plataforma-eventos-uc/
├── docker-compose.yml            # Orquestación de backend + frontend
├── backend/                      # API REST simulada con json-server (puerto 3001)
│   ├── Dockerfile
│   ├── package.json
│   └── data/db.json              # Persistencia JSON (events, participants, registrations)
└── frontend/                     # Aplicación SPA en React + Vite + Material UI (puerto 5173)
    ├── Dockerfile
    ├── jest.config.cjs
    ├── babel.config.cjs
    └── src/
        ├── services/             # Cliente Axios y servicios REST
        ├── components/           # Componentes reutilizables (common, events, participants)
        ├── pages/                # Vistas conectadas con React Router
        └── tests/                # Pruebas unitarias y de integración (Jest + RTL)
```

## Tecnologías utilizadas

- **Frontend:** React 18, Vite, React Router DOM, Axios, Material UI (`@mui/material`).
- **Backend simulado:** `json-server` (`0.17.4`) con `db.json`.
- **Testing:** Jest + React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`).
- **Contenedores:** Docker y Docker Compose.

## Requisitos previos

- `Docker` Desktop instalado y en ejecución.
- `Git` para el control de versiones.

## Cómo levantar el proyecto completo con Docker

```bash
docker compose up --build
```

- **Frontend (React + Material UI):** `http://localhost:5173`
- **Backend (API REST `json-server`):** `http://localhost:3001`

Para detener los contenedores:

```bash
docker compose down
```

## Rutas principales del Frontend

- `/` — Listado, búsqueda, filtro por categoría y eliminación de eventos.
- `/events/new` — Registro de un nuevo evento académico.
- `/events/:id/edit` — Actualización de un evento existente.
- `/events/:id` — Detalle del evento, inscripción de participantes y consulta de inscritos.
- `/participants` — Registro, búsqueda y listado de participantes (estudiantes y docentes).

## Cómo ejecutar las pruebas automatizadas (Jest + RTL)

Con los contenedores levantados, ejecuta las pruebas dentro del contenedor `frontend`:

```bash
docker compose exec frontend npm test
```

Para generar el reporte de cobertura de código:

```bash
docker compose exec frontend npm run test:coverage
```

## Endpoints disponibles en el Backend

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
- `DELETE /participants/:id` — Eliminar un participante

### Inscripciones (`/registrations`)
- `GET /registrations` — Listar todas las inscripciones
- `GET /registrations?eventId=1&_expand=participant` — Consultar inscritos de un evento (incluye datos del participante)
- `GET /registrations?participantId=1&_expand=event` — Consultar eventos en los que está inscrito un participante
- `POST /registrations` — Inscribir un participante en un evento (`{ "eventId": 1, "participantId": 2, "registeredAt": "2026-12-09" }`)
- `DELETE /registrations/:id` — Anular inscripción

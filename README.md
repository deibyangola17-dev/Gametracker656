# GameTracker - Frontend

Frontend en React + TailwindCSS + Framer Motion.

## Requisitos
- Node >= 18
- npm o yarn

## Instalación
1. Clona el repositorio
2. Copia `.env.example` a `.env` y actualiza `VITE_API_BASE_URL` con la URL de tu backend (por ejemplo: `https://mi-backend.example.com/api`)

Instala dependencias y corre en modo desarrollo:

```bash
npm install
npm run dev
```

Scripts disponibles:
- npm run dev (inicia Vite)
- npm run build (crea build de producción)
- npm run preview (sirve la build)
- npm run lint (eslint)

## Endpoints esperados por defecto
Este frontend asume que la API expone endpoints REST:
- GET /games
- POST /games
- PUT /games/:id
- DELETE /games/:id
- GET /games/:id/reviews
- POST /games/:id/reviews
- PUT /reviews/:id
- DELETE /reviews/:id

Ajusta `src/services/api.js` si tu backend usa rutas diferentes o requiere autenticación distinta.

## Deploy
Construye con `npm run build` y sirve la carpeta `dist`.

## Notas
- Si tu backend requiere CORS, habilítalo para la URL de donde desplegarás el frontend.
- Si quieres, puedo generar el backend completo (Node.js + Express + MongoDB/Mongoose) con los endpoints esperados, junto con datos de ejemplo y scripts de seed.
# Project: GameTracker - Frontend

This // ...existing code...
import React from 'react'

export default function ProjectPlaceholder() {
  return <div>Project</div>
}
// ...existing code... file contains a ready-to-run React frontend for **GameTracker**, built with Tailwind CSS and Framer Motion animations. The repository structure and all primary files are included below. Copy the files into a new Git repository and follow the README to run locally and connect to your backend.

---

## ── package.json

```json
{
  "name": "gametracker-frontend",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "start": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint --ext .js,.jsx src"
  },
  "dependencies": {
    "axios": "^1.4.0",
    "framer-motion": "^10.12.16",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-icons": "^4.10.1",
    "react-router-dom": "^6.17.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^5.2.0",
    "autoprefixer": "^10.4.14",
    "eslint": "^8.48.0",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.6.5",
    "vite": "^5.3.0"
  }
}
```

---

## ── vite.config.js

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

---

## ── tailwind.config.js

```js
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

---

## ── postcss.config.js

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

---

## ── .gitignore

```
node_modules
.env
/dist
.DS_Store
```

---

## ── public/index.html

```html
<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>GameTracker</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## ── .env.example

```
VITE_API_BASE_URL=https://tu-backend.example.com/api
VITE_APP_NAME=GameTracker
```

---

## ── README.md

```
# GameTracker - Frontend

Frontend en React + TailwindCSS + Framer Motion.

## Requisitos
- Node >= 18
- npm o yarn

## Instalación
1. Clona el repositorio
2. Copia `.env.example` a `.env` y actualiza `VITE_API_BASE_URL=file:///C:/Users/Windows%2010/Documents/GAME%20TRACKKER/GAM.HTML` con la URL de tu backend (Express/MongoDB)

```bash
npm install
npm run dev
```

## Deploy
Construye con `npm run build` y sirve la carpeta `dist`.

## Notas
- Este frontend asume que la API expone endpoints REST:
  - GET /games
  - POST /games
  - PUT /games/:id
  - DELETE /games/:id
  - GET /games/:id/reviews
  - POST /games/:id/reviews
  - PUT /reviews/:id
  - DELETE /reviews/:id

Ajusta `src/services/api.js` si tu backend usa rutas diferentes.
```

---

## ── src/main.jsx

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/main.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
```

---

## ── src/App.jsx

```jsx
import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './views/Home'
import GameDetail from './views/GameDetail'
import AddGame from './views/AddGame'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-gray-100">
      <header className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">GameTracker</h1>
        <nav className="flex gap-4">
          <Link to="/" className="hover:underline">Biblioteca</Link>
          <Link to="/add" className="bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded">Agregar juego</Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games/:id" element={<GameDetail />} />
          <Route path="/add" element={<AddGame />} />
        </Routes>
      </main>
    </div>
  )
}
```

---

## ── src/styles/main.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body, #root { height: 100%; }
```

---

## ── src/services/api.js

```js
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api',
  timeout: 10000,
})

export const getGames = () => api.get('/games')
export const createGame = (payload) => api.post('/games', payload)
export const updateGame = (id, payload) => api.put(`/games/${id}`, payload)
export const deleteGame = (id) => api.delete(`/games/${id}`)

export const getReviews = (gameId) => api.get(`/games/${gameId}/reviews`)
export const createReview = (gameId, payload) => api.post(`/games/${gameId}/reviews`, payload)
export const updateReview = (id, payload) => api.put(`/reviews/${id}`, payload)
export const deleteReview = (id) => api.delete(`/reviews/${id}`)

export default api
```

---

## ── src/views/Home.jsx

```jsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getGames } from '../services/api'
import GameList from '../components/GameList'

export default function Home() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getGames().then(res => setGames(res.data)).catch(() => setGames([])).finally(() => setLoading(false))
  }, [])

  return (
    <section>
      <motion.h2 className="text-3xl font-semibold mb-4" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        Tu Biblioteca
      </motion.h2>

      {loading ? (
        <div className="text-center py-20">Cargando...</div>
      ) : (
        <GameList games={games} />
      )}
    </section>
  )
}
```

---

## ── src/components/GameList.jsx

```jsx
import React from 'react'
import GameCard from './GameCard'

export default function GameList({ games = [] }) {
  if (!games.length) return <p className="text-center py-8">No hay juegos aún. Agrega uno.</p>

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {games.map(game => (
        <GameCard key={game._id || game.id} game={game} />
      ))}
    </div>
  )
}
```

---

## ── src/components/GameCard.jsx

```jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa'

export default function GameCard({ game }) {
  const rating = game.rating || 0
  return (
    <motion.article whileHover={{ scale: 1.02 }} className="bg-gray-800 rounded-2xl p-4 shadow-lg">
      <div className="h-48 rounded-lg overflow-hidden mb-3 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
        {game.cover ? (
          <img src={game.cover} alt={game.title} className="object-cover h-full w-full" />
        ) : (
          <div className="text-center text-gray-400">No hay portada</div>
        )}
      </div>

      <h3 className="text-lg font-semibold">{game.title}</h3>
      <p className="text-sm text-gray-300 mb-2">{game.platform || 'Sin plataforma'}</p>

      <div className="flex items-center gap-2 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar key={i} className={`text-sm ${i < rating ? 'text-yellow-400' : 'text-gray-600'}`} />
        ))}
        <span className="text-xs text-gray-400">{rating}/5</span>
      </div>

      <div className="flex justify-between items-center">
        <Link to={`/games/${game._id || game.id}`} className="text-sm underline">Ver</Link>
        <span className="text-xs text-gray-400">{game.hours || 0} hrs</span>
      </div>
    </motion.article>
  )
}
```

---

## ── src/views/AddGame.jsx

```jsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createGame } from '../services/api'

export default function AddGame() {
  const [title, setTitle] = useState('')
  const [platform, setPlatform] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      await createGame({ title, platform })
      navigate('/')
    } catch (err) {
      console.error(err)
      alert('Error al crear')
    }
  }

  return (
    <form onSubmit={submit} className="max-w-xl mx-auto bg-gray-800 p-6 rounded-2xl">
      <h2 className="text-xl font-semibold mb-4">Agregar Juego</h2>
      <label className="block mb-2">
        <span className="text-sm text-gray-400">Título</span>
        <input value={title} onChange={e => setTitle(e.target.value)} required className="w-full mt-1 p-2 rounded bg-gray-900" />
      </label>
      <label className="block mb-4">
        <span className="text-sm text-gray-400">Plataforma</span>
        <input value={platform} onChange={e => setPlatform(e.target.value)} className="w-full mt-1 p-2 rounded bg-gray-900" />
      </label>
      <button className="bg-indigo-600 px-4 py-2 rounded">Crear</button>
    </form>
  )
}
```

---

## ── src/views/GameDetail.jsx

```jsx
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import api, { getReviews } from '../services/api'
import ReviewList from '../components/ReviewList'
import ReviewForm from '../components/ReviewForm'

export default function GameDetail() {
  const { id } = useParams()
  const [game, setGame] = useState(null)
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    api.get(`/games/${id}`).then(res => setGame(res.data)).catch(() => setGame(null))
    getReviews(id).then(res => setReviews(res.data)).catch(() => setReviews([]))
  }, [id])

  if (!game) return <div className="text-center py-20">Cargando juego...</div>

  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex gap-6 mb-6">
        <div className="w-48 h-64 bg-gray-700 rounded-lg overflow-hidden">
          {game.cover && <img src={game.cover} alt={game.title} className="w-full h-full object-cover" />}
        </div>
        <div>
          <h2 className="text-2xl font-bold">{game.title}</h2>
          <p className="text-sm text-gray-300">{game.description}</p>
          <p className="mt-2 text-sm text-gray-400">{game.hours || 0} hrs jugadas</p>
        </div>
      </div>

      <ReviewForm gameId={id} onAdded={(r) => setReviews(prev => [r, ...prev])} />
      <ReviewList reviews={reviews} />
    </motion.section>
  )
}
```

---

## ── src/components/ReviewList.jsx

```jsx
import React from 'react'
import { motion } from 'framer-motion'

export default function ReviewList({ reviews = [] }) {
  if (!reviews.length) return <p className="mt-6 text-gray-400">No hay reseñas todavía.</p>

  return (
    <div className="mt-6 grid gap-4">
      {reviews.map(r => (
        <motion.article key={r._id || r.id} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-gray-800 p-4 rounded-lg">
          <div className="flex justify-between">
            <strong>{r.author}</strong>
            <span className="text-sm text-gray-400">{r.rating}/5</span>
          </div>
          <p className="text-sm text-gray-300 mt-2">{r.content}</p>
        </motion.article>
      ))}
    </div>
  )
}
```

---

## ── src/components/ReviewForm.jsx

```jsx
import React, { useState } from 'react'
import { createReview } from '../services/api'

export default function ReviewForm({ gameId, onAdded }) {
  const [author, setAuthor] = useState('')
  const [content, setContent] = useState('')
  const [rating, setRating] = useState(5)

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await createReview(gameId, { author, content, rating })
      onAdded && onAdded(res.data)
      setAuthor(''); setContent(''); setRating(5)
    } catch (err) {
      console.error(err)
      alert('Error al enviar reseña')
    }
  }

  return (
    <form onSubmit={submit} className="bg-gray-800 p-4 rounded-lg">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2">
        <input value={author} onChange={e => setAuthor(e.target.value)} placeholder="Tu nombre" className="p-2 rounded bg-gray-900" required />
        <select value={rating} onChange={e => setRating(Number(e.target.value))} className="p-2 rounded bg-gray-900">
          {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} estrellas</option>)}
        </select>
        <button className="bg-indigo-600 rounded p-2">Enviar reseña</button>
      </div>
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Cuenta tu experiencia..." className="w-full p-2 rounded bg-gray-900" rows={4} required />
    </form>
  )
}
```

---

## ── src/views/Stats.jsx

```jsx
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import api from '../services/api'

export default function Stats() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    api.get('/stats').then(res => setStats(res.data)).catch(() => setStats(null))
  }, [])

  if (!stats) return <div className="text-center py-12">Sin estadísticas</div>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-gray-800 p-4 rounded-lg">
        <h4 className="text-sm text-gray-400">Juegos totales</h4>
        <div className="text-2xl font-bold">{stats.totalGames}</div>
      </div>

      <div className="bg-gray-800 p-4 rounded-lg">
        <h4 className="text-sm text-gray-400">Horas totales</h4>
        <div className="text-2xl font-bold">{stats.totalHours}</div>
      </div>

      <div className="bg-gray-800 p-4 rounded-lg">
        <h4 className="text-sm text-gray-400">Reseñas</h4>
        <div className="text-2xl font-bold">{stats.totalReviews}</div>
      </div>
    </motion.div>
  )
}
```

---

## Tips y notas finales

- Este frontend está preparado para conectarse a un backend real. Configura `VITE_API_BASE_URL` en `.env` con la URL de tu backend Express + MongoDB Atlas.
- Si quieres que también genere el backend completo (con modelos Mongoose y endpoints listos), dímelo y lo hago.
- Asegúrate de poner la política CORS en tu backend para aceptar peticiones desde el origen donde desplegues el frontend.

---

¡Listo! Si quieres, ahora puedo:

- Generar el backend completo (Node.js + Express + MongoDB/Mongoose) para que funcionen los endpoints mencionados.
- Crear un set de datos de ejemplo para poblar la API.
- Preparar instrucciones de despliegue (Vercel / Netlify) para el frontend.


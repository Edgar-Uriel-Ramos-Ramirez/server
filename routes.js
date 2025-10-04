// route.js

// TODO: Importa Router desde 'express'
// TODO: Importa USERS desde './data.js'
// TODO: Importa z desde 'zod'
// TODO: Importa etagFor desde './utils/cache.js' (o la ruta correspondiente)

// TODO: Crea y exporta el router de Express
// export const router = Router();

/**
 * GET /api/users?search=&page=1&limit=20
 * Requisitos:
 * - Leer query params: search (string), page (number), limit (number)
 * - Aplicar filtro por nombre/email/ciudad usando 'search' (case-insensitive)
 * - Paginación con 'page' y 'limit' (limit máx 100)
 * - Construir payload: { page, limit, total, items }
 * - Generar ETag débil con etagFor(payload)
 *   - Si 'If-None-Match' coincide con el ETag → responder 304 sin cuerpo
 *   - Si no coincide → poner 'ETag' en headers y responder 200 con payload
 */
// router.get('/users', (req, res) => {
//   // TODO: implementar
// });

/**
 * Esquema de validación para crear usuario
 * Requisitos:
 * - name: string con mínimo 2 chars
 * - email: email válido
 * - city: string con mínimo 2 chars
 */
// const CreateUser = z.object({
//   // TODO: implementar
// });

/**
 * POST /api/users
 * Requisitos:
 * - Validar body con CreateUser; si falla → 400 con detalle del error
 * - Verificar que el email no exista (case-insensitive); si existe → 409
 * - Generar id incremental (máx actual + 1)
 * - Crear usuario con 'active: true' y devolver 201 con el usuario creado
 */
// router.post('/users', (req, res) => {
//   // TODO: implementar
// });

/**
 * PATCH /api/users/:id
 * Requisitos:
 * - Buscar usuario por id (numérico); si no existe → 404
 * - Alternar (toggle) el campo booleano 'active'
 * - Responder 200 con el usuario actualizado
 */
// router.patch('/users/:id', (req, res) => {
//   // TODO: implementar
// });

// routes.js
import { Router } from 'express';
import { USERS } from './data.js';
import { z } from 'zod';
import { etagFor } from './utils/cache.js';

export const router = Router();

/**
 * GET /api/users?search=&page=1&limit=20
 */
router.get('/users', (req, res) => {
  const search = (req.query.search || '').toLowerCase();
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 20, 1), 120);

  // filtro
  let filtered = USERS;
  if (search) {
    filtered = USERS.filter(u =>
      u.name.toLowerCase().includes(search) ||
      u.email.toLowerCase().includes(search) ||
      u.city.toLowerCase().includes(search)
    );
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const end = start + limit;
  const items = filtered.slice(start, end);

  const payload = { page, limit, total, items };
  const etag = etagFor(payload);

  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end();
  }

  res.set('ETag', etag).json(payload);
});

/**
 * Esquema de validación para crear usuario
 */
const CreateUser = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  city: z.string().min(2)
});

/**
 * POST /api/users
 */
router.post('/users', (req, res) => {
  const result = CreateUser.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ message: 'Validation error', issues: result.error.errors });
  }
  const { name, email, city } = result.data;

  // email duplicado
  const exists = USERS.some(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(409).json({ message: 'Email already exists' });
  }

  const id = Math.max(...USERS.map(u => u.id)) + 1;
  const newUser = { id, name, email, city, active: true };
  USERS.push(newUser);

  res.status(201).json(newUser);
});

/**
 * PATCH /api/users/:id
 */
router.patch('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = USERS.find(u => u.id === id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  user.active = !user.active;
  res.json(user);
});


// index.js

// TODO: Importa express, morgan, cors y el router desde routes.js

// TODO: Crea la aplicación con express()

// TODO: Configura middlewares:
// - cors (permitir origen http://localhost:5173 con credenciales)
// - express.json() para parsear JSON
// - morgan en modo 'dev' para logs

// TODO: Usa el router bajo la ruta '/api'

// TODO: Define el puerto (usar process.env.PORT o 4000)

// TODO: Inicia el servidor y muestra un mensaje en consola con la URL


// index.js
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import { router } from './routes.js';

const app = express();

// middlewares
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// rutas
app.use('/api', router);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
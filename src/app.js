import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import alunoRoutes from './routes/alunoRoutes.js';
import totemRoutes from './routes/totemRoutes.js';
import bibliotecarioRoutes from './routes/bibliotecarioRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/aluno', alunoRoutes);
app.use('/totem', totemRoutes);
app.use('/bibliotecario', bibliotecarioRoutes);

app.use(errorHandler);

export default app;

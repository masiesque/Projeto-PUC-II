import { Router } from 'express';
import { alunoController } from '../controllers/alunoController.js';

const router = Router();

router.post('/cadastro', alunoController.cadastrar);
router.get('/livros/disponiveis', alunoController.livrosDisponiveis);
router.get('/pontuacao', alunoController.pontuacao);

export default router;

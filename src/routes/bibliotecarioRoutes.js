import { Router } from 'express';
import { bibliotecarioController } from '../controllers/bibliotecarioController.js';

const router = Router();

router.post('/livros', bibliotecarioController.cadastrarLivro);
router.get('/livros', bibliotecarioController.listarLivros); 
router.get('/emprestimos', bibliotecarioController.listarEmprestimos);
router.get('/ranking', bibliotecarioController.rankingLeitores); 
router.get('/livros/indisponiveis', bibliotecarioController.listarLivrosIndisponiveis);


export default router;

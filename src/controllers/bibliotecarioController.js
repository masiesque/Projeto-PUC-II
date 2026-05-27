import { asyncHandler } from '../middlewares/asyncHandler.js';
import { bibliotecarioService } from '../services/bibliotecarioService.js';

export const bibliotecarioController = {
  cadastrarLivro: asyncHandler(async (req, res) => {
    const livro = await bibliotecarioService.cadastrarLivro(req.body);
    res.status(201).json(livro);
  }),

  listarLivros: asyncHandler(async (req, res) => {
    const somenteDisponiveis = req.query.somenteDisponiveis === 'true';
    const livros = await bibliotecarioService.listarLivros({ somenteDisponiveis });
    res.json(livros);
  }),

  listarEmprestimos: asyncHandler(async (_req, res) => {
    const emprestimos = await bibliotecarioService.listarEmprestimos();
    res.json(emprestimos);
  }),

  rankingLeitores: asyncHandler(async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : 50;
    const ranking = await bibliotecarioService.rankingLeitores({ limit });
    res.json(ranking);
  }),

  listarLivrosIndisponiveis: asyncHandler(async (_req, res) => {
    const livros = await bibliotecarioService.listarLivrosIndisponiveis();
    res.json(livros);
  })
  
};

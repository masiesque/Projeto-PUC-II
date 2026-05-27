import { asyncHandler } from '../middlewares/asyncHandler.js';
import { alunoService } from '../services/alunoService.js';

export const alunoController = {
  cadastrar: asyncHandler(async (req, res) => {
    const aluno = await alunoService.cadastrarAluno(req.body);
    res.status(201).json(aluno);
  }),

  livrosDisponiveis: asyncHandler(async (_req, res) => {
    const livros = await alunoService.livrosDisponiveis();
    res.json(livros);
  }),

  pontuacao: asyncHandler(async (req, res) => {
    const { alunoId, ra, nome, q } = req.query;
    const result = await alunoService.pontuacaoUltimos6Meses({
      alunoId: alunoId ? Number(alunoId) : null,
      ra: ra ?? null,
      nome: nome ?? null,
      q: q ?? null,
    });
    res.json(result);
  }),
};
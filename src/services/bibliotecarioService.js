import { livroRepository } from '../repositories/livroRepository.js';
import { emprestimoRepository } from '../repositories/emprestimoRepository.js';

export const bibliotecarioService = {
  async cadastrarLivro({ titulo, autor, ano_publicacao, editora, genero, isbn }) {
    if (!titulo || !autor || !isbn) {
      const err = new Error('Título e autor são obrigatórios');
      err.status = 400;
      throw err;
    }
    return livroRepository.create({ titulo, autor, ano_publicacao, editora, genero, isbn });
  },

  async listarLivros({ somenteDisponiveis = false }) {
    return somenteDisponiveis ? livroRepository.listAvailable() : livroRepository.listAll();
  },

  async listarEmprestimos() {
    return emprestimoRepository.listAll();
  },

  async rankingLeitores({ limit = 50 }) {
    return emprestimoRepository.rankingUltimos6Meses(limit);
  },

  async listarLivrosIndisponiveis() {
    return livroRepository.listUnavailable();
  }
  
};

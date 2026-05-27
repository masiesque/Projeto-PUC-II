import { alunoRepository } from '../repositories/alunoRepository.js';
import { livroRepository } from '../repositories/livroRepository.js';
import { emprestimoRepository } from '../repositories/emprestimoRepository.js';

export const totemService = {
  async retirarLivro({ ra, livro_id }) {
    
    const aluno = await alunoRepository.findByRA(ra);
    if (!aluno) {
      const err = new Error('Aluno não encontrado pelo RA');
      err.status = 404;
      throw err;
    }
    const livro = await livroRepository.findById(livro_id);
    if (!livro) {
      const err = new Error('Livro não encontrado');
      err.status = 404;
      throw err;
    }
    if (!livro.disponivel) {
      const err = new Error('Livro não está disponível para empréstimo');
      err.status = 409;
      throw err;
    }
    const aberto = await emprestimoRepository.findOpenByLivro(livro_id);
    if (aberto) {
      const err = new Error('Já existe um empréstimo em aberto para este livro');
      err.status = 409;
      throw err;
    }
    const emprestimo = await emprestimoRepository.createRetirada({ aluno_id: aluno.id, livro_id });
    await livroRepository.setDisponibilidade(livro_id, false);
    return { mensagem: 'Retirada registrada com sucesso', emprestimo };
  },

  async devolverLivro({ ra, livro_id, emprestimo_id = null }) {
    const aluno = await alunoRepository.findByRA(ra);
    if (!aluno) {
      const err = new Error('Aluno não encontrado pelo RA');
      err.status = 404;
      throw err;
    }
    let emprestimo;
    if (emprestimo_id) {
      emprestimo = await emprestimoRepository.registrarDevolucaoById({ emprestimo_id });
    } else {
      const aberto = await emprestimoRepository.findOpenByAlunoLivro({ aluno_id: aluno.id, livro_id });
      if (!aberto) {
        const err = new Error('Não há empréstimo em aberto para este aluno e livro');
        err.status = 404;
        throw err;
      }
      emprestimo = await emprestimoRepository.registrarDevolucaoById({ emprestimo_id: aberto.id });
    }
    if (!emprestimo) {
      const err = new Error('Empréstimo não encontrado ou já devolvido');
      err.status = 404;
      throw err;
    }
    await livroRepository.setDisponibilidade(emprestimo.livro_id, true);
    return { mensagem: 'Devolução registrada com sucesso', emprestimo };
  }
};

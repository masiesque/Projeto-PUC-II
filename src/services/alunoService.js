import { alunoRepository } from '../repositories/alunoRepository.js';
import { livroRepository } from '../repositories/livroRepository.js';
import { emprestimoRepository } from '../repositories/emprestimoRepository.js';
import { classifyReader } from './classification.js';

export const alunoService = {
  async cadastrarAluno({ nome, ra, email, telefone }) {
    
    if (!nome || !ra) {
      const err = new Error('Nome e RA são obrigatórios');
      err.status = 400;
      throw err;
    }
    
    const exists = await alunoRepository.findByRA(ra);
    if (exists) {
      const err = new Error('RA já cadastrado');
      err.status = 409;
      throw err;
    }
    return alunoRepository.create({ nome, ra, email, telefone });
  },

  async livrosDisponiveis() {
    return livroRepository.listAvailable();
  },

  async pontuacaoUltimos6Meses({ alunoId = null, ra = null, nome = null, q = null }) {
    let aluno;

    if (alunoId) aluno = await alunoRepository.findById(alunoId);
    if (!aluno && ra) aluno = await alunoRepository.findByRA(ra);

    if (!aluno && q) {
      aluno = await alunoRepository.findByRA(q);
      if (!aluno) {
        aluno = await alunoRepository.findByNomeExato(q);
        if (!aluno) {
          const matches = await alunoRepository.searchByNomeLike(q, 2);
          if (matches.length === 1) {
            aluno = matches[0];
          } else if (matches.length > 1) {
            const err = new Error('Foram encontrados vários alunos com esse nome. Informe também o RA.');
            err.status = 409;
            throw err;
          }
        }
      }
    }

    if (!aluno && nome) {
      aluno = await alunoRepository.findByNomeExato(nome);
      if (!aluno) {
        const matches = await alunoRepository.searchByNomeLike(nome, 2);
        if (matches.length === 1) {
          aluno = matches[0];
        } else if (matches.length > 1) {
          const err = new Error('Foram encontrados vários alunos com esse nome. Informe também o RA.');
          err.status = 409;
          throw err;
        }
      }
    }

    if (!aluno) {
      const err = new Error('Aluno não encontrado');
      err.status = 404;
      throw err;
    }

    const total = await emprestimoRepository.countDevolvidosUltimos6MesesByAluno(aluno.id);
    const classificacao = classifyReader(total);
    return { aluno: { id: aluno.id, nome: aluno.nome, ra: aluno.ra }, livros_lidos_6m: total, classificacao };
  },
};
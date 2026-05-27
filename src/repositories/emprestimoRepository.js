import { db } from '../config/db.js';

export const emprestimoRepository = {
  async createRetirada({ aluno_id, livro_id }) {
    const { rows } = await db.query(
      `INSERT INTO emprestimos (aluno_id, livro_id, data_retirada, status)
       VALUES ($1, $2, NOW(), 'EMPRESTADO')
       RETURNING *`,
      [aluno_id, livro_id]
    );
    return rows[0];
  },

  async registrarDevolucaoById({ emprestimo_id }) {
    const { rows } = await db.query(
      `UPDATE emprestimos
       SET data_devolucao = NOW(), status = 'DEVOLVIDO'
       WHERE id = $1 AND status = 'EMPRESTADO' AND data_devolucao IS NULL
       RETURNING *`,
      [emprestimo_id]
    );
    return rows[0] || null;
  },

  async findOpenByLivro(livro_id) {
    const { rows } = await db.query(
      `SELECT * FROM emprestimos
       WHERE livro_id = $1 AND status = 'EMPRESTADO' AND data_devolucao IS NULL
       ORDER BY id DESC LIMIT 1`,
      [livro_id]
    );
    return rows[0] || null;
  },

  async findOpenByAlunoLivro({ aluno_id, livro_id }) {
    const { rows } = await db.query(
      `SELECT * FROM emprestimos
       WHERE aluno_id = $1 AND livro_id = $2 AND status = 'EMPRESTADO' AND data_devolucao IS NULL
       ORDER BY id DESC LIMIT 1`,
      [aluno_id, livro_id]
    );
    return rows[0] || null;
  },

  async listAll() {
    const { rows } = await db.query(
      `SELECT e.*, a.nome AS aluno_nome, a.ra AS aluno_ra, l.titulo AS livro_titulo
       FROM emprestimos e
       JOIN alunos a ON a.id = e.aluno_id
       JOIN livros l ON l.id = e.livro_id
       ORDER BY e.id DESC`
    );
    return rows;
  },

  async countDevolvidosUltimos6MesesByAluno(aluno_id) {
    const { rows } = await db.query(
      `SELECT COUNT(*)::int AS total
       FROM emprestimos
       WHERE aluno_id = $1
         AND data_devolucao IS NOT NULL
         AND data_devolucao >= NOW() - INTERVAL '6 months'`,
      [aluno_id]
    );
    return rows[0].total;
  },

  async rankingUltimos6Meses(limit = 50) {
    const { rows } = await db.query(
      `SELECT a.id AS aluno_id, a.nome, a.ra,
              COUNT(e.id)::int AS livros_lidos_6m
       FROM alunos a
       LEFT JOIN emprestimos e
         ON e.aluno_id = a.id
         AND e.data_devolucao IS NOT NULL
         AND e.data_devolucao >= NOW() - INTERVAL '6 months'
       GROUP BY a.id, a.nome, a.ra
       ORDER BY livros_lidos_6m DESC, a.nome ASC
       LIMIT $1`,
      [limit]
    );
    return rows;
  }
};

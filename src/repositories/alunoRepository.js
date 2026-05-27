import { db } from '../config/db.js';

export const alunoRepository = {
  async create({ nome, ra, email, telefone }) {
    const { rows } = await db.query(
      `INSERT INTO alunos (nome, ra, email, telefone)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [nome, ra, email, telefone]
    );
    return rows[0];
  },

  async findById(id) {
    const { rows } = await db.query('SELECT * FROM alunos WHERE id = $1', [id]);
    return rows[0] || null;
  },

  async findByRA(ra) {
    const { rows } = await db.query('SELECT * FROM alunos WHERE ra = $1', [ra]);
    return rows[0] || null;
  },

  async listAll() {
    const { rows } = await db.query('SELECT * FROM alunos ORDER BY id DESC');
    return rows;
  },
  
  async findByNomeExato(nome) {
    const { rows } = await db.query(
      'SELECT * FROM alunos WHERE LOWER(nome) = LOWER($1) LIMIT 1',
      [nome]
    );
    return rows[0] || null;
  },

  async searchByNomeLike(nome, limit = 10) {
    const { rows } = await db.query(
      'SELECT * FROM alunos WHERE nome ILIKE $1 ORDER BY nome ASC LIMIT $2',
      [`%${nome}%`, limit]
    );
    return rows; 
  },
};
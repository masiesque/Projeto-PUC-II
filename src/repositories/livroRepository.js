import { db } from '../config/db.js';

export const livroRepository = {
  async create({ titulo, autor, ano_publicacao, editora, genero, isbn }) {
    const { rows } = await db.query(
      `INSERT INTO livros (titulo, autor, ano_publicacao, editora, genero, isbn)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        titulo,
        autor,
        ano_publicacao ?? null,
        editora ?? null,
        genero,                
        isbn ?? null
      ]
    );
    return rows[0];
  },

  async listAll() {
    const { rows } = await db.query('SELECT * FROM livros ORDER BY id DESC');
    return rows;
  },

  async listAvailable() {
    const { rows } = await db.query(
      'SELECT * FROM livros WHERE disponivel = TRUE ORDER BY titulo ASC'
    );
    return rows;
  },

  async findById(id) {
    const { rows } = await db.query('SELECT * FROM livros WHERE id = $1', [id]);
    return rows[0] || null;
  },

  async setDisponibilidade(id, disponivel) {
    const { rows } = await db.query(
      'UPDATE livros SET disponivel = $2 WHERE id = $1 RETURNING *',
      [id, disponivel]
    );
    return rows[0];
  },

  async listUnavailable() {
    const { rows } = await db.query(
      'SELECT * FROM livros WHERE disponivel = FALSE ORDER BY titulo ASC'
    );
    return rows;
  }
};

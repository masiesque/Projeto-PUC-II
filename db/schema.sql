-- Schema do MVP da Biblioteca

CREATE TABLE IF NOT EXISTS alunos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  ra VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(150) UNIQUE,
  telefone VARCHAR(20),
  data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS livros (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  autor VARCHAR(150) NOT NULL,
  ano_publicacao INT,
  editora VARCHAR(100),
  disponivel BOOLEAN DEFAULT TRUE,
  data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS emprestimos (
  id SERIAL PRIMARY KEY,
  aluno_id INT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  livro_id INT NOT NULL REFERENCES livros(id) ON DELETE CASCADE,
  data_retirada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  data_devolucao TIMESTAMP,
  status VARCHAR(20) DEFAULT 'EMPRESTADO' -- EMPRESTADO | DEVOLVIDO
);

-- Índices úteis
CREATE INDEX IF NOT EXISTS idx_emprestimos_aluno ON emprestimos(aluno_id);
CREATE INDEX IF NOT EXISTS idx_emprestimos_livro ON emprestimos(livro_id);
CREATE INDEX IF NOT EXISTS idx_emprestimos_devolucao ON emprestimos(data_devolucao);

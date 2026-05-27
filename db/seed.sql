-- Dados de exemplo

INSERT INTO alunos (nome, ra, email, telefone) VALUES
('Ana Souza', 'RA1001', 'ana@example.com', '11999990001'),
('Bruno Lima', 'RA1002', 'bruno@example.com', '11999990002'),
('Carla Dias', 'RA1003', 'carla@example.com', '11999990003')
ON CONFLICT DO NOTHING;

INSERT INTO livros (titulo, autor, ano_publicacao, editora) VALUES
('Estruturas de Dados', 'N. Wirth', 2010, 'TechBooks'),
('Banco de Dados', 'H. Korth', 2015, 'Academic Press'),
('Algoritmos', 'C. Cormen', 2009, 'MIT Press'),
('Programação em C', 'B. Kernighan', 1988, 'Prentice Hall')
ON CONFLICT DO NOTHING;

-- Um empréstimo devolvido há 3 meses (conta no 6m)
INSERT INTO emprestimos (aluno_id, livro_id, data_retirada, data_devolucao, status)
SELECT a.id, l.id, NOW() - INTERVAL '3 months', NOW() - INTERVAL '3 months' + INTERVAL '3 days', 'DEVOLVIDO'
FROM alunos a, livros l
WHERE a.ra = 'RA1001' AND l.titulo = 'Estruturas de Dados'
LIMIT 1;

-- Um empréstimo devolvido há 7 meses (não conta no 6m)
INSERT INTO emprestimos (aluno_id, livro_id, data_retirada, data_devolucao, status)
SELECT a.id, l.id, NOW() - INTERVAL '7 months', NOW() - INTERVAL '7 months' + INTERVAL '2 days', 'DEVOLVIDO'
FROM alunos a, livros l
WHERE a.ra = 'RA1001' AND l.titulo = 'Banco de Dados'
LIMIT 1;

-- Empréstimo em aberto (livro indisponível)
DO $$
DECLARE v_aluno INT; v_livro INT;
BEGIN
  SELECT id INTO v_aluno FROM alunos WHERE ra = 'RA1002';
  SELECT id INTO v_livro FROM livros WHERE titulo = 'Algoritmos';
  IF v_aluno IS NOT NULL AND v_livro IS NOT NULL THEN
    INSERT INTO emprestimos (aluno_id, livro_id, data_retirada, status) VALUES (v_aluno, v_livro, NOW(), 'EMPRESTADO');
    UPDATE livros SET disponivel = FALSE WHERE id = v_livro;
  END IF;
END $$;

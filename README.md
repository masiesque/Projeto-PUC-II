# Library API MVP — API única com módulos separados

MVP do **Sistema de Gestão de Biblioteca Universitária** com **Express + PostgreSQL**.  
Estrutura em camadas (controllers, services, repositories) e rotas separadas por módulo: **aluno**, **totem** e **bibliotecario**.

## ⚙️ Requisitos
- Node.js 18+
- PostgreSQL 13+

## 🚀 Para rodar
```bash
# 1) Configure variáveis de ambiente
cp .env.example .env

# 2) Crie o banco e as tabelas
# Ajuste a conexão no .env e rode:
psql -h $PGHOST -U $PGUSER -p $PGPORT -d $PGDATABASE -f db/schema.sql

# (Opcional) Popular dados iniciais
psql -h $PGHOST -U $PGUSER -p $PGPORT -d $PGDATABASE -f db/seed.sql

# 3) Instale dependências
npm install

# 4) Rode em dev
npm run dev

# ou em produção
npm start
```

A API sobe por padrão em `http://localhost:3000`.

## 📁 Estrutura
```
src/
  app.js
  server.js
  config/
    db.js
    env.js
  controllers/
    alunoController.js
    totemController.js
    bibliotecarioController.js
  services/
    alunoService.js
    totemService.js
    bibliotecarioService.js
    classification.js
  repositories/
    alunoRepository.js
    livroRepository.js
    emprestimoRepository.js
  routes/
    alunoRoutes.js
    totemRoutes.js
    bibliotecarioRoutes.js
  middlewares/
    asyncHandler.js
    errorHandler.js
  dtos/
    alunoDTO.js
    livroDTO.js
    emprestimoDTO.js
  utils/
    date.js
db/
  schema.sql
  seed.sql
postman/
  Library.postman_collection.json
```

## 🔐 Autenticação
Este MVP não inclui autenticação. Em produção, adicione JWT/Session e controle de papéis (aluno/bibliotecario/totem).

## 🧪 Postman
Importe `postman/Library.postman_collection.json` e teste os endpoints.

## 📚 Regras de Negócio (resumo)
- **Aluno** cadastra-se, consulta livros disponíveis e vê sua **pontuação dos últimos 6 meses**.
- **Totem** registra **retirada** (marca livro como indisponível) e **devolução** (marca como disponível).
- **Bibliotecário** cadastra livros, lista todos, vê **empréstimos** e **ranking (últimos 6 meses)**.

## 🧠 Observação
A classificação é calculada **dinamicamente** com base no número de livros devolvidos nos **últimos 6 meses**:
- 0–5: Leitor Iniciante
- 6–10: Leitor Regular
- 11–20: Leitor Ativo
- >20: Leitor Extremo

import pkg from 'pg';
import { env } from './env.js';

const { Pool } = pkg;

let pool;
if (env.databaseUrl) {
  pool = new Pool({ connectionString: env.databaseUrl });
} else {
  pool = new Pool(env.pg);
}

pool.on('error', (err) => {
  console.error('Erro inesperado no pool PG:', err);
  process.exit(-1);
});

export const db = {
  query: (text, params) => pool.query(text, params),
  pool
};

import pg from 'pg'
import 'dotenv/config'

export const db = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
})

db.on('error', (erro) => {
  console.error('Erro no banco:', erro)
})

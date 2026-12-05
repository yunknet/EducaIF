import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { db } from './db.mjs'

// se o banco estiver vazio (primeira vez no servidor), cria as tabelas e os cursos
export async function iniciarBanco() {
  try {
    const { rows } = await db.query("SELECT to_regclass('public.cursos') AS tabela")
    if (rows[0].tabela) return

    const pasta = path.dirname(fileURLToPath(import.meta.url))
    const sql = fs.readFileSync(path.join(pasta, 'banco.sql'), 'utf8')
    await db.query(sql)
    console.log('Banco criado com as tabelas e os cursos')
  } catch (erro) {
    console.error('Não consegui preparar o banco:', erro.message)
  }
}

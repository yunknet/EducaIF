import { randomBytes, scrypt, timingSafeEqual, createHash } from 'node:crypto'
import { promisify } from 'node:util'

const scryptAsync = promisify(scrypt)

export async function gerarHash(senha) {
  const sal = randomBytes(16).toString('hex')
  const hash = await scryptAsync(senha, sal, 64)
  return sal + ':' + hash.toString('hex')
}

export async function conferirSenha(senha, salvo) {
  const [sal, hashSalvo] = salvo.split(':')
  const hash = await scryptAsync(senha, sal, 64)
  return timingSafeEqual(hash, Buffer.from(hashSalvo, 'hex'))
}

// o token vai no cookie, no banco fica só o hash dele
export function hashToken(token) {
  return createHash('sha256').update(token).digest('hex')
}

export function novoToken() {
  return randomBytes(32).toString('hex')
}

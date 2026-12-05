import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { api } from '../api'
import type { Usuario } from '../api'

type Contexto = {
  usuario: Usuario | null
  carregando: boolean
  atualizar: () => Promise<void>
  sair: () => Promise<void>
}

const UsuarioContexto = createContext<Contexto>({} as Contexto)

export function UsuarioProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [carregando, setCarregando] = useState(true)

  async function atualizar() {
    try {
      const dados = await api<Usuario>('/eu')
      setUsuario(dados)
    } catch {
      setUsuario(null)
    }
    setCarregando(false)
  }

  async function sair() {
    await api('/logout', 'POST')
    setUsuario(null)
  }

  useEffect(() => {
    atualizar()
  }, [])

  return (
    <UsuarioContexto.Provider value={{ usuario, carregando, atualizar, sair }}>
      {children}
    </UsuarioContexto.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUsuario() {
  return useContext(UsuarioContexto)
}

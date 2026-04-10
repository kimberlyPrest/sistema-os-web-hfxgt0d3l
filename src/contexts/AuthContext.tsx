import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, mockUsers } from '@/lib/mock'
import { toast } from '@/hooks/use-toast'

interface AuthContextType {
  user: User | null
  login: (email: string, pass: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate restoring session
    const storedUser = localStorage.getItem('os_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, pass: string) => {
    // Simulate Supabase API call
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (pass !== '123456') {
          reject(new Error('Credenciais inválidas'))
          return
        }
        const foundUser = mockUsers.find((u) => u.email === email)
        if (foundUser) {
          setUser(foundUser)
          localStorage.setItem('os_user', JSON.stringify(foundUser))
          toast({
            title: 'Login realizado com sucesso',
            description: `Bem-vindo, ${foundUser.name}!`,
          })
          resolve()
        } else {
          reject(new Error('Usuário não encontrado'))
        }
      }, 800)
    })
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('os_user')
    toast({ title: 'Sessão encerrada' })
  }

  return React.createElement(
    AuthContext.Provider,
    { value: { user, login, logout, isLoading } },
    children,
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

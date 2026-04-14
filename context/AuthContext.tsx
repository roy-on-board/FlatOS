'use client'
import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'resident' | 'committee'
  avatarInitials: string
  societyId?: { _id: string; name: string; inviteCode: string } | string
  flatId?: { _id: string; flatNumber: string } | string
  phone?: string
  notificationPrefs?: { assetReminders: boolean; notices: boolean; complaints: boolean }
}

interface AuthContextType {
  user: User | null
  token: string | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
  setToken: (t: string) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setTokenState] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const setToken = (t: string) => {
    setTokenState(t)
    localStorage.setItem('flatos_token', t)
  }

  const apiFetch = useCallback(async (url: string, opts: RequestInit = {}) => {
    const t = token || localStorage.getItem('flatos_token')
    const headers: Record<string, string> = { 'Content-Type': 'application/json', ...(opts.headers as Record<string, string> || {}) }
    if (t) headers['Authorization'] = `Bearer ${t}`
    const res = await fetch(url, { ...opts, headers })
    return res.json()
  }, [token])

  const refreshUser = useCallback(async () => {
    const t = localStorage.getItem('flatos_token')
    if (!t) { setLoading(false); return }
    setTokenState(t)
    try {
      const data = await apiFetch('/api/auth/me')
      if (data.success) setUser(data.data)
      else { localStorage.removeItem('flatos_token'); setUser(null) }
    } catch { setUser(null) }
    setLoading(false)
  }, [apiFetch])

  useEffect(() => { refreshUser() }, [refreshUser])

  const login = async (email: string, password: string) => {
    const data = await apiFetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
    if (!data.success) throw new Error(data.error)
    setToken(data.data.token)
    setUser(data.data.user)
  }

  const signup = async (name: string, email: string, password: string) => {
    const data = await apiFetch('/api/auth/signup', { method: 'POST', body: JSON.stringify({ name, email, password }) })
    if (!data.success) throw new Error(data.error)
    setToken(data.data.token)
    setUser(data.data.user)
  }

  const logout = async () => {
    await apiFetch('/api/auth/me', { method: 'DELETE' })
    localStorage.removeItem('flatos_token')
    setUser(null)
    setTokenState(null)
    window.location.href = '/login'
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout, refreshUser, setToken }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

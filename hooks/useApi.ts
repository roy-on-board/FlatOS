'use client'
import { useCallback } from 'react'
import { useAuth } from '@/context/AuthContext'

export function useApi() {
  const { token, setToken } = useAuth()

  const apiFetch = useCallback(async (url: string, opts: RequestInit = {}) => {
    const t = token || localStorage.getItem('flatos_token')
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((opts.headers as Record<string, string>) || {}),
    }
    if (t) headers['Authorization'] = `Bearer ${t}`
    const res = await fetch(url, { ...opts, headers })
    const data = await res.json()
    if (data.data?.token) setToken(data.data.token)
    return data
  }, [token, setToken])

  return apiFetch
}

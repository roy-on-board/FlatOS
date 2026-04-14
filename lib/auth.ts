import jwt from 'jsonwebtoken'
import { NextRequest } from 'next/server'

const SECRET = process.env.JWT_SECRET!

export interface TokenPayload {
  userId: string
  email: string
  role: 'admin' | 'resident' | 'committee'
  societyId?: string
  flatId?: string
}

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, SECRET) as TokenPayload
  } catch {
    return null
  }
}

export function getTokenFromRequest(req: NextRequest): TokenPayload | null {
  const authHeader = req.headers.get('authorization')
  if (authHeader?.startsWith('Bearer ')) {
    return verifyToken(authHeader.slice(7))
  }
  const cookie = req.cookies.get('flatos_token')?.value
  if (cookie) return verifyToken(cookie)
  return null
}

export function requireAuth(req: NextRequest, requiredRole?: string) {
  const payload = getTokenFromRequest(req)
  if (!payload) throw new Error('UNAUTHORIZED')
  if (requiredRole && payload.role !== requiredRole && payload.role !== 'admin') {
    throw new Error('FORBIDDEN')
  }
  return payload
}

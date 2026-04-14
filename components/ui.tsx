'use client'
import { ReactNode, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react'
import { X } from 'lucide-react'
import type { Toast } from '@/hooks/useToast'

export function Button({ variant = 'primary', size = 'md', loading, children, className = '', ...props }: {
  variant?: 'primary' | 'ghost' | 'danger' | 'glass'; size?: 'sm' | 'md' | 'lg'; loading?: boolean
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl'
  const v = {
    primary: 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-0.5 active:translate-y-0',
    ghost: 'bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-violet-200',
    glass: 'backdrop-blur-xl bg-white/6 border border-white/10 hover:bg-white/10 text-white hover:border-violet-500/40',
    danger: 'bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400',
  }
  const s = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3 text-base' }
  return (
    <button className={`${base} ${v[variant]} ${s[size]} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading && <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />}
      {children}
    </button>
  )
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }>(
  ({ label, error, className = '', ...props }, ref) => (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-[11px] text-violet-300/60 uppercase tracking-widest font-medium">{label}</label>}
      <input ref={ref}
        className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 transition-all duration-200 ${error ? 'border-red-500/50' : ''} ${className}`}
        {...props} />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  ))
Input.displayName = 'Input'

export function Select({ label, children, className = '', ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-[11px] text-violet-300/60 uppercase tracking-widest font-medium">{label}</label>}
      <select className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white transition-all duration-200 ${className}`} style={{ colorScheme: 'dark' }} {...props}>
        {children}
      </select>
    </div>
  )
}

export function Textarea({ label, className = '', ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-[11px] text-violet-300/60 uppercase tracking-widest font-medium">{label}</label>}
      <textarea className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 transition-all duration-200 resize-none ${className}`} {...props} />
    </div>
  )
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(6,4,15,0.85)', backdropFilter: 'blur(12px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="w-full max-w-md p-6 rounded-2xl animate-fade-up"
        style={{ background: 'rgba(15,10,30,0.95)', border: '1px solid rgba(139,92,246,0.25)', backdropFilter: 'blur(40px)', boxShadow: '0 30px 80px rgba(139,92,246,0.2), 0 0 0 1px rgba(139,92,246,0.08)' }}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base font-semibold text-white">{title}</h3>
          <button onClick={onClose} className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all">
            <X size={14} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Badge({ children, variant = 'info' }: { children: ReactNode; variant?: 'success' | 'warning' | 'danger' | 'info' | 'muted' }) {
  const v = {
    success: 'bg-emerald-500/12 text-emerald-300 border border-emerald-500/20',
    warning: 'bg-amber-500/12 text-amber-300 border border-amber-500/20',
    danger: 'bg-red-500/12 text-red-300 border border-red-500/20',
    info: 'bg-violet-500/15 text-violet-300 border border-violet-500/25',
    muted: 'bg-white/5 text-white/35 border border-white/8',
  }
  return <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide ${v[variant]}`}>{children}</span>
}

export function Avatar({ initials, size = 'md' }: { initials: string; size?: 'sm' | 'md' | 'lg' }) {
  const s = { sm: 'w-8 h-8 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-11 h-11 text-base' }
  return (
    <div className={`${s[size]} rounded-xl flex items-center justify-center font-semibold flex-shrink-0`}
      style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.35), rgba(109,40,217,0.55))', border: '1px solid rgba(139,92,246,0.3)', color: '#c4b5fd' }}>
      {initials}
    </div>
  )
}

export function Card({ children, className = '', onClick, glow }: { children: ReactNode; className?: string; onClick?: () => void; glow?: boolean }) {
  return (
    <div onClick={onClick}
      className={`rounded-2xl p-5 transition-all duration-300 ${onClick ? 'cursor-pointer hover:border-violet-500/25' : ''} ${className}`}
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
        boxShadow: glow
          ? '0 0 30px rgba(139,92,246,0.12), inset 0 1px 0 rgba(255,255,255,0.05)'
          : 'inset 0 1px 0 rgba(255,255,255,0.04)',
      }}>
      {children}
    </div>
  )
}

export function StatCard({ label, value, sub, icon, accent }: { label: string; value: string | number; sub?: ReactNode; icon?: ReactNode; accent?: boolean }) {
  return (
    <div className="rounded-2xl p-5 relative overflow-hidden transition-all duration-300 hover:-translate-y-0.5"
      style={{
        background: accent ? 'linear-gradient(135deg, rgba(139,92,246,0.12), rgba(109,40,217,0.06))' : 'rgba(255,255,255,0.03)',
        border: accent ? '1px solid rgba(139,92,246,0.25)' : '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
        boxShadow: accent ? '0 0 30px rgba(139,92,246,0.1), inset 0 1px 0 rgba(255,255,255,0.06)' : 'inset 0 1px 0 rgba(255,255,255,0.04)',
      }}>
      {accent && <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-30" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.6), transparent)' }} />}
      <div className="flex items-start justify-between mb-3 relative">
        <p className="text-[11px] text-white/35 uppercase tracking-widest font-medium">{label}</p>
        {icon && <div className="opacity-50">{icon}</div>}
      </div>
      <p className="text-3xl font-semibold text-white leading-none">{value}</p>
      {sub && <div className="mt-2.5">{sub}</div>}
    </div>
  )
}

export function ProgressBar({ pct, status }: { pct: number; status: 'healthy' | 'due-soon' | 'overdue' }) {
  const colors = { healthy: 'from-emerald-500 to-teal-400', 'due-soon': 'from-amber-500 to-orange-400', overdue: 'from-red-500 to-rose-400' }
  return (
    <div className="h-1 w-full rounded-full overflow-hidden mt-2" style={{ background: 'rgba(255,255,255,0.06)' }}>
      <div className={`h-full rounded-full bg-gradient-to-r ${colors[status]} transition-all duration-700`} style={{ width: `${Math.min(pct, 100)}%` }} />
    </div>
  )
}

export function EmptyState({ icon, title, description, action }: { icon: string; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
      <div className="text-5xl mb-2" style={{ animation: 'float 4s ease-in-out infinite' }}>{icon}</div>
      <p className="font-semibold text-white/70 text-base">{title}</p>
      <p className="text-sm text-white/25 max-w-xs leading-relaxed">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function ToastContainer({ toasts, dismiss }: { toasts: Toast[]; dismiss: (id: string) => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5">
      {toasts.map(t => (
        <div key={t.id} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm animate-fade-up"
          style={{
            background: 'rgba(15,10,30,0.95)', backdropFilter: 'blur(20px)',
            border: t.type === 'success' ? '1px solid rgba(52,211,153,0.3)' : t.type === 'error' ? '1px solid rgba(239,68,68,0.3)' : '1px solid rgba(139,92,246,0.3)',
            boxShadow: t.type === 'success' ? '0 8px 32px rgba(52,211,153,0.15)' : t.type === 'error' ? '0 8px 32px rgba(239,68,68,0.15)' : '0 8px 32px rgba(139,92,246,0.2)',
          }}>
          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${t.type === 'success' ? 'bg-emerald-400' : t.type === 'error' ? 'bg-red-400' : 'bg-violet-400'}`} />
          <span className="text-white/90">{t.message}</span>
          <button onClick={() => dismiss(t.id)} className="ml-1 text-white/30 hover:text-white transition-colors"><X size={13} /></button>
        </div>
      ))}
    </div>
  )
}

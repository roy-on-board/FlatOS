'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { Avatar } from '@/components/ui'
import { LayoutDashboard, Wrench, Receipt, FileText, Megaphone, AlertCircle, Users, Settings, LogOut, Building2 } from 'lucide-react'

const flatNav = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/assets', icon: Wrench, label: 'Assets' },
  { href: '/expenses', icon: Receipt, label: 'Expenses' },
  { href: '/documents', icon: FileText, label: 'Documents' },
]
const societyNav = [
  { href: '/notices', icon: Megaphone, label: 'Notices' },
  { href: '/complaints', icon: AlertCircle, label: 'Complaints' },
  { href: '/community', icon: Users, label: 'Community' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const societyName = typeof user?.societyId === 'object' ? (user.societyId as { name: string }).name : ''
  const inviteCode = typeof user?.societyId === 'object' ? (user.societyId as { inviteCode: string }).inviteCode : ''
  const flatNumber = typeof user?.flatId === 'object' ? (user.flatId as { flatNumber: string }).flatNumber : null

  const NavItem = ({ href, icon: Icon, label }: { href: string; icon: typeof LayoutDashboard; label: string }) => {
    const active = pathname === href
    return (
      <Link href={href} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group relative ${
        active
          ? 'text-white font-medium'
          : 'text-white/35 hover:text-white/70'
      }`}
        style={active ? {
          background: 'linear-gradient(90deg, rgba(139,92,246,0.2), rgba(139,92,246,0.05))',
          border: '1px solid rgba(139,92,246,0.2)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
        } : {}}>
        {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-full bg-violet-400" />}
        <Icon size={15} className={active ? 'text-violet-400' : 'text-white/25 group-hover:text-white/50'} />
        {label}
      </Link>
    )
  }

  return (
    <aside className="w-56 min-w-56 flex flex-col h-screen sticky top-0 z-10"
      style={{ background: 'rgba(8,5,18,0.8)', borderRight: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)' }}>

      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-bold text-sm"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #5b21b6)', boxShadow: '0 4px 16px rgba(139,92,246,0.4)' }}>F</div>
        <div>
          <div className="text-white font-semibold text-sm leading-none" style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: '-0.3px' }}>FlatOS</div>
          <div className="text-white/25 text-[10px] mt-0.5">Residential OS</div>
        </div>
      </div>

      {/* Society */}
      {societyName && (
        <div className="mx-3 mt-4 p-3 rounded-xl"
          style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.12), rgba(109,40,217,0.06))', border: '1px solid rgba(139,92,246,0.2)' }}>
          <div className="flex items-center gap-2">
            <Building2 size={11} className="text-violet-400" />
            <span className="text-xs font-medium text-violet-300 truncate">{societyName}</span>
          </div>
          {inviteCode && <div className="mt-1.5 text-[10px] text-violet-500/70 font-mono tracking-[0.15em]">{inviteCode}</div>}
        </div>
      )}

      {/* Nav */}
      <div className="px-3 mt-5">
        <p className="text-[9px] text-white/20 uppercase tracking-[0.15em] px-3 mb-2 font-medium">Your flat</p>
        <nav className="flex flex-col gap-0.5">{flatNav.map(i => <NavItem key={i.href} {...i} />)}</nav>
      </div>

      <div className="px-3 mt-5">
        <p className="text-[9px] text-white/20 uppercase tracking-[0.15em] px-3 mb-2 font-medium">Society</p>
        <nav className="flex flex-col gap-0.5">{societyNav.map(i => <NavItem key={i.href} {...i} />)}</nav>
      </div>

      <div className="flex-1" />

      {/* Bottom */}
      <div className="px-3 pb-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
        <NavItem href="/settings" icon={Settings} label="Settings" />
        <div className="flex items-center gap-3 px-3 py-2.5 mt-1">
          <Avatar initials={user?.avatarInitials || 'U'} size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-white/70 truncate">{user?.name}</p>
            <p className="text-[10px] text-white/25">{flatNumber ? `Flat ${flatNumber}` : 'No flat'}</p>
          </div>
          <button onClick={logout} className="text-white/20 hover:text-red-400 transition-colors p-1">
            <LogOut size={13} />
          </button>
        </div>
      </div>
    </aside>
  )
}

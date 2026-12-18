import { CheckSquare, LogOut, Menu } from 'lucide-react'
import { useAuth } from '../context/useAuth'

function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth()
  const initials = user?.name
    ?.split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <button className="icon-button mobile-menu-button" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={20} />
        </button>
        <span className="brand-mark"><CheckSquare size={20} strokeWidth={2.5} /></span>
        <span className="brand-name">TaskFlow</span>
      </div>
      <div className="topbar-actions">
        <div className="user-chip">
          <span className="avatar">{initials || 'U'}</span>
          <span className="user-name">{user?.name || 'Your account'}</span>
        </div>
        <button className="logout-button" onClick={logout}>
          <LogOut size={17} />
          <span>Sign out</span>
        </button>
      </div>
    </header>
  )
}

export default Navbar

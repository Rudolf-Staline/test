import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Search, Bookmark, History, Settings, CheckSquare } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useTranslation } from 'react-i18next';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg-primary)]">
      <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--bg-primary)] px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Omed</h1>
      </header>

      <main className="flex-1 overflow-y-auto pb-20 md:pb-4">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-[var(--border)] bg-[var(--bg-primary)] pb-safe pt-1">
        <ul className="flex items-center justify-around h-14">
          <NavItem to="/" icon={<BookOpen size={20} />} label={t('nav.read')} />
          <NavItem to="/search" icon={<Search size={20} />} label={t('nav.search')} />
          <NavItem to="/plans" icon={<CheckSquare size={20} />} label={t('nav.plans')} />
          <NavItem to="/saved" icon={<Bookmark size={20} />} label={t('nav.saved')} />
          <NavItem to="/settings" icon={<Settings size={20} />} label={t('nav.settings')} />
        </ul>
      </nav>

      {/* Desktop Sidebar (Optional enhancement for later, hidden on mobile) */}
      <nav className="hidden md:block fixed left-0 top-14 bottom-0 w-64 border-r border-[var(--border)] bg-[var(--bg-primary)] p-4">
        <ul className="space-y-2">
          <DesktopNavItem to="/" icon={<BookOpen size={20} />} label="Lecture" />
          <DesktopNavItem to="/search" icon={<Search size={20} />} label="Recherche" />
          <DesktopNavItem to="/plans" icon={<CheckSquare size={20} />} label="Plans de lecture" />
          <DesktopNavItem to="/saved" icon={<Bookmark size={20} />} label="Notes & Favoris" />
          <DesktopNavItem to="/history" icon={<History size={20} />} label="Historique" />
          <DesktopNavItem to="/settings" icon={<Settings size={20} />} label="Paramètres" />
        </ul>
      </nav>
    </div>
  );
};

const NavItem = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
  <li>
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex flex-col items-center justify-center w-16 text-xs transition-colors",
          isActive ? "text-[var(--accent)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        )
      }
    >
      <span className="mb-1">{icon}</span>
      <span>{label}</span>
    </NavLink>
  </li>
);

const DesktopNavItem = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
  <li>
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
          isActive ? "bg-[var(--bg-secondary)] text-[var(--accent)] font-medium" : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
        )
      }
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  </li>
);

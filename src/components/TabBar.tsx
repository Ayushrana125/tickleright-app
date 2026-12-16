import { Bell, House, UserRound, UsersRound, type LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router';

import mascot from '../assets/mascot.png';
import { useToday } from '../lib/today';

import { TAB_PATHS } from './tabs';

const TABS: { to: (typeof TAB_PATHS)[number]; label: string; icon: LucideIcon }[] = [
  { to: '/', label: 'Home', icon: House },
  { to: '/community', label: 'Community', icon: UsersRound },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/account', label: 'Account', icon: UserRound },
];

export function TabBar() {
  const { unread } = useToday();
  return (
    <nav
      aria-label="Main"
      className="relative z-10 grid grid-cols-4 border-t border-line bg-white/95 px-2 pt-2 pb-5 backdrop-blur"
    >
      <span className="mascot-walker" aria-hidden="true">
        <img src={mascot} alt="" />
      </span>
      {TABS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className="flex flex-col items-center gap-1 rounded-xl py-1 text-[11px] font-medium"
        >
          {({ isActive }) => (
            <>
              <span
                className={`relative flex h-8 w-14 items-center justify-center rounded-full ${
                  isActive ? 'bg-brand-soft text-brand-ink' : 'text-muted'
                }`}
              >
                <Icon size={19} strokeWidth={isActive ? 2.4 : 1.9} aria-hidden="true" />
                {to === '/notifications' && unread > 0 ? (
                  <span className="absolute -top-0.5 right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[9px] font-bold text-white">
                    {unread}
                  </span>
                ) : null}
              </span>
              <span className={isActive ? 'font-semibold text-brand-ink' : 'text-muted'}>
                {label}
                {to === '/notifications' && unread > 0 ? <span className="sr-only">, {unread} unread</span> : null}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

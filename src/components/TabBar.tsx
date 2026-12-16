import { Bell, House, UserRound, UsersRound, type LucideIcon } from 'lucide-react';

import mascot from '../assets/mascot.png';

export type TabId = 'home' | 'community' | 'notifications' | 'account';

const TABS: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'community', label: 'Community', icon: UsersRound },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'account', label: 'Account', icon: UserRound },
];

export function TabBar({ active, onChange }: { active: TabId; onChange: (id: TabId) => void }) {
  return (
    <nav
      aria-label="Main"
      className="relative z-10 grid grid-cols-4 border-t border-line bg-white/95 px-2 pt-2 pb-5 backdrop-blur"
    >
      <span className="mascot-walker" aria-hidden="true">
        <img src={mascot} alt="" />
      </span>
      {TABS.map(({ id, label, icon: Icon }) => {
        const selected = id === active;
        return (
          <button
            key={id}
            type="button"
            aria-current={selected ? 'page' : undefined}
            onClick={() => onChange(id)}
            className="flex flex-col items-center gap-1 rounded-xl py-1 text-[11px] font-medium"
          >
            <span
              className={`flex h-8 w-14 items-center justify-center rounded-full ${
                selected ? 'bg-brand-soft text-brand-ink' : 'text-muted'
              }`}
            >
              <Icon size={19} strokeWidth={selected ? 2.4 : 1.9} />
            </span>
            <span className={selected ? 'font-semibold text-brand-ink' : 'text-muted'}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

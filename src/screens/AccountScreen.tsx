import { Link } from 'react-router';
import { Bell, ChevronRight, FlaskConical, Lock, LogOut, Trophy, UserRound, type LucideIcon } from 'lucide-react';

import { Page, ScreenHeader } from '../components/ui';
import { STAGES, member } from '../data/sample';
import { useStore } from '../lib/store';

export function AccountScreen() {
  const { state, actions } = useStore();
  const rows: { to: string; icon: LucideIcon; label: string }[] = [
    { to: '/profile', icon: UserRound, label: 'Profile' },
    { to: '/timeline', icon: Trophy, label: `${member.firstName}’s journey` },
    { to: '/change-password', icon: Lock, label: 'Change password' },
    { to: '/notification-settings', icon: Bell, label: 'Notification settings' },
    { to: '/testing', icon: FlaskConical, label: 'Testing tools' },
  ];
  return (
    <div>
      <ScreenHeader title="Account" back={false} />
      <Page>
        <section className="card flex items-center gap-3 p-4" aria-label="You">
          <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft font-display text-xl font-black text-brand-ink">
            {member.firstName[0]}
          </span>
          <div>
            <p className="text-[15px] font-semibold text-ink">{member.fullName}</p>
            <p className="text-[11px] text-muted">
              Member code {member.memberCode} · {STAGES[state.stage].label}
            </p>
          </div>
        </section>
        <nav aria-label="Account" className="card divide-y divide-line overflow-hidden">
          {rows.map((r) => (
            <Link key={r.to} to={r.to} className="flex items-center gap-3 px-4 py-3.5">
              <r.icon size={18} className="text-slate" aria-hidden="true" />
              <span className="flex-1 text-[13px] font-medium text-ink">{r.label}</span>
              <ChevronRight size={16} className="text-faint" aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <button type="button" onClick={actions.signOut} className="card flex items-center gap-3 px-4 py-3.5 text-left">
          <LogOut size={18} className="text-brand-ink" aria-hidden="true" />
          <span className="text-[13px] font-semibold text-brand-ink">Sign out</span>
        </button>
        <p className="text-center text-[10px] text-faint">Tickle Right app · prototype</p>
      </Page>
    </div>
  );
}

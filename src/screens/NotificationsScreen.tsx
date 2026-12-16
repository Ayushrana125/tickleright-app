import { useNavigate } from 'react-router';
import { Settings2 } from 'lucide-react';

import { EmptyState, Page, ScreenHeader, SectionLabel } from '../components/ui';
import { formatDate } from '../lib/dates';
import { useStore } from '../lib/store';
import { useToday } from '../lib/today';

export function NotificationsScreen() {
  const { state, actions, track, today } = useStore();
  const { notifications, unread } = useToday();
  const navigate = useNavigate();
  const groups = [
    { label: 'Today', items: notifications.filter((n) => n.day === today) },
    { label: 'Earlier', items: notifications.filter((n) => n.day !== today) },
  ].filter((g) => g.items.length);

  return (
    <div>
      <ScreenHeader
        title="Notifications"
        back={false}
        right={
          <button
            type="button"
            onClick={() => navigate('/notification-settings')}
            aria-label="Notification settings"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate"
          >
            <Settings2 size={20} />
          </button>
        }
      />
      <Page>
        {unread > 0 ? (
          <button
            type="button"
            onClick={() => actions.markRead(notifications.map((n) => n.id))}
            className="self-end text-xs font-semibold text-slate"
          >
            Mark all as read
          </button>
        ) : null}
        {groups.length === 0 ? (
          <EmptyState emoji="🔕" title="All quiet" text="Turn notifications on in settings to get daily play and story reminders." />
        ) : (
          groups.map((g) => (
            <section key={g.label} aria-label={g.label} className="space-y-2">
              <SectionLabel>{g.label}</SectionLabel>
              <ul className="space-y-2">
                {g.items.map((n) => {
                  const isUnread = !state.readNotifications.includes(n.id);
                  return (
                    <li key={n.id}>
                      <button
                        type="button"
                        onClick={() => {
                          actions.markRead([n.id]);
                          track('notification_opened', { notification: n.id.slice(11), journey: n.journey });
                          navigate(n.to);
                        }}
                        className={`card flex w-full items-start gap-3 p-3.5 text-left ${isUnread ? '' : 'opacity-75'}`}
                      >
                        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cream text-2xl">
                          {n.emoji}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2">
                            <span className="min-w-0 flex-1 text-[13px] font-semibold text-ink">{n.title}</span>
                            {isUnread ? (
                              <span className="h-2 w-2 shrink-0 rounded-full bg-brand">
                                <span className="sr-only">Unread</span>
                              </span>
                            ) : null}
                          </span>
                          <span className="block text-xs text-muted">{n.body}</span>
                          <span className="mt-1 block text-[10px] text-faint">
                            {n.day === today ? n.time : `${formatDate(n.day)} · ${n.time}`}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))
        )}
      </Page>
    </div>
  );
}

import { Page, ScreenHeader, SectionLabel, Toggle } from '../components/ui';
import { useStore, type NotificationSettings } from '../lib/store';

const ROWS: { key: keyof NotificationSettings; label: string; hint: string }[] = [
  { key: 'dailyPlay', label: 'Daily play', hint: 'A reminder for today’s activity at 10:00 AM' },
  { key: 'bedtimeStory', label: 'Bedtime story', hint: 'Tonight’s story at 7:30 PM' },
  { key: 'classReminders', label: 'Class reminders', hint: 'The day before class, and cover-up updates' },
  { key: 'community', label: 'Community & trainer', hint: 'Replies to you and your batch group’s news' },
];

const CALM: { key: keyof NotificationSettings; label: string; hint: string }[] = [
  { key: 'quietSundays', label: 'Quiet Sundays', hint: 'Hold play reminders to Monday morning' },
  { key: 'onePerDay', label: 'One nudge a day', hint: 'Never more than one app reminder per day' },
];

export function NotificationSettingsScreen() {
  const { state, actions, track } = useStore();
  const set = (key: keyof NotificationSettings, v: boolean) => {
    actions.setSetting(key, v);
    track('notification_setting_changed', { setting: key, on: v ? 1 : 0 });
  };
  return (
    <div>
      <ScreenHeader title="Notifications" />
      <Page>
        <SectionLabel>What you get</SectionLabel>
        <div className="card divide-y divide-line px-4">
          {ROWS.map((r) => (
            <Toggle key={r.key} label={r.label} hint={r.hint} checked={state.settings[r.key]} onChange={(v) => set(r.key, v)} />
          ))}
        </div>
        <SectionLabel>Keep it calm</SectionLabel>
        <div className="card divide-y divide-line px-4">
          {CALM.map((r) => (
            <Toggle key={r.key} label={r.label} hint={r.hint} checked={state.settings[r.key]} onChange={(v) => set(r.key, v)} />
          ))}
        </div>
        <p className="px-1 text-[11px] leading-relaxed text-muted">
          We never send reminders late at night, and festival days stay quiet too.
        </p>
      </Page>
    </div>
  );
}

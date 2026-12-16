import { Page, ScreenHeader, SectionLabel } from '../components/ui';
import { ACTIVITIES } from '../data/activities';
import { STORIES } from '../data/stories';
import { attendance, member } from '../data/sample';
import { formatDate, type DayKey } from '../lib/dates';
import { CLASSES_ATTENDED } from '../lib/milestones';
import { badges, bestStreak } from '../lib/progress';
import { useStore } from '../lib/store';

type Moment = { day: DayKey; emoji: string; text: string };

export function TimelineScreen() {
  const { state } = useStore();
  const done = state.completions;
  const plays = done.filter((c) => c.kind === 'activity');
  const stories = done.filter((c) => c.kind === 'story');
  const all = badges(done, CLASSES_ATTENDED);

  const moments: Moment[] = [{ day: member.activeSince, emoji: '🎒', text: 'Joined Tickle Right' }];
  const firstClass = attendance.filter((a) => a.status === 'present').map((a) => a.day).sort()[0];
  if (firstClass) moments.push({ day: firstClass, emoji: '🏫', text: 'First class attended' });
  const firstPlay = plays.map((c) => c.day).sort()[0];
  if (firstPlay) moments.push({ day: firstPlay, emoji: '🧩', text: 'First play at home' });
  const firstStory = stories.map((c) => c.day).sort()[0];
  if (firstStory) {
    const s = STORIES.find((x) => x.id === stories.find((c) => c.day === firstStory)?.id);
    moments.push({ day: firstStory, emoji: '🌙', text: `First bedtime story${s ? `: ${s.title}` : ''}` });
  }
  for (const c of plays.filter((x) => x.feeling === 'Loved it')) {
    const a = ACTIVITIES.find((x) => x.id === c.id);
    if (a) moments.push({ day: c.day, emoji: a.emoji, text: `Loved ${a.title}` });
  }
  for (const m of state.memories) moments.push({ day: m.day, emoji: '📸', text: `Photo from ${m.title}` });
  if (state.stage === 'graduated') moments.push({ day: '2026-12-12', emoji: '🎓', text: 'Graduated from the programme!' });
  moments.sort((a, b) => b.day.localeCompare(a.day));

  return (
    <div>
      <ScreenHeader title={`${member.firstName}’s journey`} />
      <Page>
        {state.stage === 'graduated' ? (
          <section className="rounded-[22px] border-2 border-sun bg-gradient-to-br from-[#fff6e0] to-white p-5 text-center" aria-label="Certificate">
            <p aria-hidden="true" className="text-4xl">
              🎓
            </p>
            <p className="mt-1 font-display text-xl font-black text-title">Certificate of Completion</p>
            <p className="mt-1 text-xs text-ink">{member.fullName} completed the Tickle Right programme.</p>
            <p className="mt-2 text-[11px] text-muted">We’re so proud. You’re always part of our family.</p>
          </section>
        ) : null}

        <dl className="grid grid-cols-4 gap-2">
          <Stat value={plays.length} label="Plays" />
          <Stat value={stories.length} label="Stories" />
          <Stat value={bestStreak(done)} label="Best streak" />
          <Stat value={CLASSES_ATTENDED} label="Classes" />
        </dl>

        <SectionLabel>Badges</SectionLabel>
        <ul className="grid grid-cols-4 gap-2" aria-label="Badges">
          {all.map((b) => (
            <li
              key={b.id}
              aria-label={`${b.label}${b.earned ? ', earned' : ', not yet'}`}
              className={`flex flex-col items-center gap-1 rounded-2xl px-1 py-3 ${b.earned ? 'bg-[#fff6e0]' : 'bg-white/60'}`}
            >
              <span aria-hidden="true" className={`text-2xl ${b.earned ? '' : 'opacity-30 grayscale'}`}>
                {b.emoji}
              </span>
              <span aria-hidden="true" className={`text-center text-[10px] leading-tight font-medium ${b.earned ? 'text-ink' : 'text-faint'}`}>
                {b.label}
              </span>
            </li>
          ))}
        </ul>

        <SectionLabel>Memories</SectionLabel>
        {state.memories.length ? (
          <ul className="grid grid-cols-3 gap-2">
            {state.memories.map((m) => (
              <li key={m.id} className="overflow-hidden rounded-2xl bg-white">
                <img src={m.photo} alt={`${m.title} on ${formatDate(m.day)}`} className="aspect-square w-full object-cover" />
                <p className="truncate px-2 py-1 text-[10px] text-muted">{m.title}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="card px-4 py-4 text-center text-xs text-muted">
            📸 After an at-home activity, tap “Add photo” to keep the moment here.
          </p>
        )}

        <SectionLabel>Timeline</SectionLabel>
        <ol className="relative ml-4 border-l-2 border-dashed border-sun/70 pl-5">
          {moments.map((m, i) => (
            <li key={i} className="relative pb-4">
              <span
                aria-hidden="true"
                className="absolute top-0 -left-[37px] flex h-8 w-8 items-center justify-center rounded-full border-2 border-sun bg-white text-base"
              >
                {m.emoji}
              </span>
              <p className="text-[13px] font-semibold text-ink">{m.text}</p>
              <p className="text-[11px] text-muted">{formatDate(m.day)}</p>
            </li>
          ))}
        </ol>
      </Page>
    </div>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="card flex flex-col-reverse items-center px-1 py-3 text-center">
      <dt className="text-[10px] text-muted">{label}</dt>
      <dd className="font-display text-xl font-black text-title">{value}</dd>
    </div>
  );
}

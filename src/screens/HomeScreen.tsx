import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  ClipboardList,
  FlaskConical,
  Flame,
  Lightbulb,
  MessageCircleQuestion,
  Moon,
  Play,
  Receipt,
  Sparkles,
  Trophy,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';

import brain from '../assets/mascot.png';
import { MascotTip } from '../components/MascotTip';
import { WeekDots } from '../components/WeekDots';
import { WHERE_LABEL } from '../data/activities';
import { missYouLine, randomMascot } from '../data/mascots';
import { STAGES, member, weeklyPrompt } from '../data/sample';
import { formatLongDay } from '../lib/dates';
import { CLASSES_ATTENDED, nextMilestone } from '../lib/milestones';
import { markWelcomedBack, shouldWelcomeBack } from '../lib/missYou';
import { badges, streak, weekDots } from '../lib/progress';
import { useStore } from '../lib/store';
import { useToday } from '../lib/today';

function greeting(now: Date) {
  const h = now.getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export function HomeScreen() {
  const [hello] = useState(() => greeting(new Date()));
  const navigate = useNavigate();
  const { state } = useStore();
  return (
    <div className="space-y-4 px-4 pt-6 pb-6">
      <header className="flex items-center justify-between px-1">
        <div>
          <p className="text-xs text-muted">{hello}</p>
          <h1 className="font-display text-[28px] leading-tight font-black text-title">Hi, {member.firstName}</h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('/account')}
          aria-label="Open your account"
          className="card flex h-11 w-11 items-center justify-center !rounded-full text-base font-semibold text-brand-ink"
        >
          {member.firstName[0]}
        </button>
      </header>

      <TestingStrip />
      <MemberCard />
      {state.stage !== 'enrolled' ? <StageNote /> : null}
      <TodayCard />
      <StoryCard />
      <Shortcuts />
      <JourneyCard />
      <CommunityCard />
      {state.stage === 'alumni' ? <WelcomeBack /> : null}
    </div>
  );
}

/** A family who left opens the app: a random friend says how much we missed them. */
function WelcomeBack() {
  const { track } = useStore();
  const navigate = useNavigate();
  const [greeting] = useState(() => {
    if (!shouldWelcomeBack()) return null;
    const friend = randomMascot();
    return { friend, line: missYouLine(friend, member.firstName) };
  });
  const [open, setOpen] = useState(greeting !== null);
  if (!open || !greeting) return null;
  return (
    <MascotTip
      mascot={greeting.friend}
      line={greeting.line}
      button="Play with me!"
      later="Maybe later"
      onDone={(choice) => {
        markWelcomedBack();
        setOpen(false);
        track('we_miss_you_answered', { friend: greeting.friend.id, choice });
        if (choice === 'button') navigate('/activity');
      }}
    />
  );
}

/** Testing only: move the app to tomorrow to see the next activity and story. */
function TestingStrip() {
  const { state, actions, track } = useStore();
  const { today, activity } = useToday();
  return (
    <section
      aria-label="Testing tools"
      className="flex items-center gap-2 rounded-2xl border border-dashed border-slate/50 bg-white/70 px-3 py-2"
    >
      <FlaskConical size={15} className="shrink-0 text-slate" aria-hidden="true" />
      <p className="min-w-0 flex-1 text-[11px] leading-tight text-ink">
        <span className="font-semibold text-slate">Testing</span> · {formatLongDay(today)}
        {state.dayOffset > 0 ? ` (+${state.dayOffset})` : ''}
      </p>
      <button
        type="button"
        onClick={() => {
          actions.nextDay();
          track('testing_next_day', { from: activity.id });
        }}
        className="rounded-full bg-slate px-3 py-1.5 text-[11px] font-semibold text-white"
      >
        Try Next ▶
      </button>
      <Link to="/testing" className="text-[11px] font-semibold text-slate underline">
        More
      </Link>
    </section>
  );
}

function MemberCard() {
  const { state } = useStore();
  const stage = STAGES[state.stage];
  const inClasses = state.stage === 'enrolled' || state.stage === 'on_break';
  return (
    <section
      aria-label="Member card"
      className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#e3405f] via-brand to-brand-dark p-4 text-white shadow-[0_10px_24px_rgb(217_53_86/0.32)]"
    >
      <div aria-hidden="true" className="absolute -top-10 -right-8 h-32 w-32 rounded-full bg-white/10" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl leading-tight font-extrabold">{member.fullName}</h2>
          <p className="text-[11px] text-white/80">Member code {member.memberCode}</p>
        </div>
        <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium">
          <span aria-hidden="true">{stage.emoji}</span> {stage.label}
        </span>
      </div>
      <img
        src={brain}
        alt=""
        aria-hidden="true"
        className="brain-dance crab-sticker absolute right-3 bottom-1.5 h-[64px] w-auto"
      />
      <p className="relative mt-3 flex gap-2 pr-20 text-xs text-white/90">
        <UsersRound size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
        {inClasses ? member.batch : `Part of the Tickle Right family since ${member.activeSince.slice(0, 4)}`}
      </p>
      <p className="relative mt-3 text-[11px] text-white/80">{CLASSES_ATTENDED} classes attended</p>
    </section>
  );
}

function StageNote() {
  const { state } = useStore();
  const stage = STAGES[state.stage];
  return (
    <section aria-label="Your membership" className="flex gap-3 rounded-[20px] bg-slate-soft p-4">
      <span aria-hidden="true" className="text-2xl">
        {stage.emoji}
      </span>
      <div>
        <p className="font-display text-base font-extrabold text-slate">
          {state.stage === 'on_break'
            ? 'Enjoy your break!'
            : state.stage === 'alumni'
              ? `We miss you, ${member.firstName}!`
              : 'Welcome to the alumni family'}
        </p>
        <p className="mt-0.5 text-xs leading-relaxed text-ink">{stage.note}</p>
      </div>
    </section>
  );
}

function TodayCard() {
  const { state } = useStore();
  const { today, activity, activityDone } = useToday();
  const navigate = useNavigate();
  const days = streak(state.completions, today);
  return (
    <section aria-labelledby="today-title" className="card p-4">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">Today’s play</p>
        {days > 0 ? (
          <p className="flex items-center gap-1 text-xs font-semibold text-brand-ink">
            <Flame size={14} aria-hidden="true" />
            {days}-day streak
          </p>
        ) : null}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <div aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-soft text-2xl">
          {activity.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <h2 id="today-title" className="font-display text-lg leading-tight font-extrabold text-ink">
            {activity.title}
          </h2>
          <p className="text-xs text-muted">
            {activity.minutes} min · {WHERE_LABEL[activity.where]}
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/activity')}
          className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold ${
            activityDone ? 'border border-brand text-brand-ink' : 'bg-brand text-white'
          }`}
        >
          {activityDone ? (
            <>
              <Check size={13} aria-hidden="true" /> Done
            </>
          ) : (
            <>
              <Play size={13} fill="currentColor" aria-hidden="true" /> Play
            </>
          )}
        </button>
      </div>
      <p className="mt-2 text-xs text-ink">{activity.tagline}</p>
      <div className="mt-4">
        <WeekDots days={weekDots(state.completions, today)} />
      </div>
    </section>
  );
}

function StoryCard() {
  const { story, storyDone } = useToday();
  const navigate = useNavigate();
  const [evening] = useState(() => new Date().getHours() >= 17);
  return (
    <button
      type="button"
      onClick={() => navigate('/story')}
      className="relative flex w-full items-center gap-3 overflow-hidden rounded-[20px] p-4 text-left text-white shadow-[0_8px_20px_rgb(45_58_107/0.25)]"
      style={{ background: `linear-gradient(135deg, ${story.sky}, #4a5a9a)` }}
    >
      <span aria-hidden="true" className="absolute top-2 right-16 text-xs opacity-70">
        ✦
      </span>
      <span aria-hidden="true" className="absolute right-24 bottom-3 text-[10px] opacity-50">
        ✦
      </span>
      <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl">
        {story.emoji}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1 text-[11px] font-semibold tracking-wide text-white/75 uppercase">
          <Moon size={12} aria-hidden="true" /> {evening ? 'Tonight’s story' : 'Bedtime story'}
        </span>
        <span className="block font-display text-base leading-tight font-extrabold">{story.title}</span>
        <span className="text-[11px] text-white/80">
          {story.minutes} min · Read or listen{storyDone ? ' · Read tonight ✓' : ''}
        </span>
      </span>
      <ArrowRight size={18} className="shrink-0 text-white/80" aria-hidden="true" />
    </button>
  );
}

const TONES = {
  teal: 'bg-[#e0f6f5] text-[#0e8c87]',
  tangerine: 'bg-[#fff1e0] text-[#c97412]',
  slate: 'bg-slate-soft text-slate',
  coral: 'bg-brand-soft text-coral',
  sky: 'bg-[#e6f1f8] text-[#3f7fa8]',
} as const;

type Tile = { to: string; icon: LucideIcon; tone: keyof typeof TONES; title: string; sub: string; badge?: string };

function Shortcuts() {
  const { state } = useStore();
  const common: Tile[] = [
    { to: '/brain-teasers', icon: Lightbulb, tone: 'slate', title: 'Brain Teasers', sub: 'Puzzles to solve', badge: 'New' },
    { to: '/fun-facts', icon: Sparkles, tone: 'coral', title: 'Fun Facts', sub: 'Learn something new', badge: 'New' },
    { to: '/ask-trainer', icon: MessageCircleQuestion, tone: 'teal', title: 'Ask a Trainer', sub: 'Reply within a day', badge: 'New' },
  ];
  // While testing, every shortcut shows whatever the member's stage, so no
  // screen is ever out of reach. Only the group tile's name follows the stage.
  const alumni = state.stage === 'graduated' || state.stage === 'alumni';
  const tiles: Tile[] = [
    { to: '/cover-up', icon: CalendarCheck, tone: 'teal', title: 'Cover-Up Session', sub: 'Select a Batch' },
    { to: '/attendance', icon: ClipboardList, tone: 'sky', title: 'Attendance', sub: 'Class records' },
    { to: '/invoices', icon: Receipt, tone: 'tangerine', title: 'Invoices', sub: 'Payment details' },
    { to: '/timeline', icon: Trophy, tone: 'tangerine', title: `${member.firstName}’s Journey`, sub: 'Milestones & memories' },
    alumni
      ? { to: '/community', icon: UsersRound, tone: 'sky', title: 'Alumni Circle', sub: 'Events & friends' }
      : { to: '/community', icon: UsersRound, tone: 'sky', title: 'Parent Group', sub: 'Your batch’s parents' },
    ...common,
  ];
  return (
    <section aria-label="Shortcuts" className="grid grid-cols-2 gap-3">
      {tiles.map((t) => (
        <Link key={t.to + t.title} to={t.to} className="card flex flex-col p-3.5 text-left">
          <span className="flex w-full items-start justify-between">
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${TONES[t.tone]}`}>
              <t.icon size={19} aria-hidden="true" />
            </span>
            {t.badge ? (
              <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand-ink">{t.badge}</span>
            ) : (
              <ArrowUpRight size={16} className="text-coral" aria-hidden="true" />
            )}
          </span>
          <span className="mt-4 text-[13px] font-semibold text-ink">{t.title}</span>
          <span className="text-[11px] text-muted">{t.sub}</span>
        </Link>
      ))}
    </section>
  );
}

function JourneyCard() {
  const { state } = useStore();
  const earned = badges(state.completions, CLASSES_ATTENDED).filter((b) => b.earned);
  const next = nextMilestone(state.completions);
  const left = next.target - next.done;
  return (
    <section aria-labelledby="journey-title" className="card p-4">
      <div className="flex items-center justify-between">
        <h2 id="journey-title" className="font-display text-lg leading-tight font-extrabold text-title">
          {member.firstName}’s journey
        </h2>
        <Link to="/timeline" className="flex items-center gap-1 text-xs font-semibold text-slate">
          Timeline <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
      <p className="mt-1 text-xs text-muted">
        Next milestone: <span className="font-semibold text-ink">{next.label}</span> · {left} to go
      </p>
      <div
        role="progressbar"
        aria-label="Progress to next milestone"
        aria-valuemin={0}
        aria-valuemax={next.target}
        aria-valuenow={next.done}
        className="mt-3 h-2 overflow-hidden rounded-full bg-cream"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-sun to-tangerine"
          style={{ width: `${(next.done / next.target) * 100}%` }}
        />
      </div>
      <ul aria-label="Latest badges" className="mt-4 grid grid-cols-3 gap-2">
        {earned.slice(-3).map((b) => (
          <li key={b.id} className="flex flex-col items-center gap-1 rounded-2xl bg-[#fff6e0] px-2 py-2.5">
            <span aria-hidden="true" className="text-xl">
              {b.emoji}
            </span>
            <span className="text-center text-[10px] leading-tight font-medium text-ink">{b.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CommunityCard() {
  const { state } = useStore();
  const alumni = state.stage === 'graduated' || state.stage === 'alumni';
  return (
    <section aria-labelledby="community-title" className="card overflow-hidden">
      <div className="flex items-center gap-2 bg-slate-soft px-4 py-2.5">
        <UsersRound size={15} className="text-slate" aria-hidden="true" />
        <h2 id="community-title" className="text-xs font-semibold text-slate">
          {alumni ? 'Tickle Right Alumni Circle' : `${member.centre} · Saturday batch`}
        </h2>
      </div>
      <div className="p-4">
        <p className="text-[11px] text-muted">This week’s question from {weeklyPrompt.from}</p>
        <p className="mt-1 text-[15px] leading-snug font-semibold text-ink">{weeklyPrompt.question}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="flex -space-x-2">
              {state.posts.slice(0, 3).map((p) => (
                <span
                  key={p.id}
                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-sky text-[11px] font-semibold text-ink"
                >
                  {p.initials}
                </span>
              ))}
            </span>
            <span className="text-xs text-muted">{state.posts.length} parents shared</span>
          </div>
          <Link to="/community" className="rounded-full border border-brand px-3.5 py-1.5 text-xs font-semibold text-brand-ink">
            Share yours
          </Link>
        </div>
      </div>
    </section>
  );
}

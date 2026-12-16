import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ChevronDown,
  ClipboardList,
  Flame,
  Lightbulb,
  MessageCircleQuestion,
  Play,
  Receipt,
  Sparkles,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';

import { useState } from 'react';

import crab from '../assets/crab.png';

import {
  communityPrompt,
  member,
  milestone,
  todayActivity,
  type DayState,
  type MemberStage,
} from '../data/mock';

type Open = (what: string) => void;

const STAGE_LABEL: Record<MemberStage, string> = {
  enrolled: 'Enrolled',
  on_break: 'On a break',
  graduated: 'Graduate',
  discontinued: 'Alumni',
};

function greeting(now: Date) {
  const h = now.getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export function HomeScreen({ onOpen }: { onOpen: Open }) {
  // Worked out once when the screen opens, so it does not change between renders.
  const [hello] = useState(() => greeting(new Date()));
  return (
    <div className="space-y-4 px-4 pt-6 pb-6">
      <header className="flex items-center justify-between px-1">
        <div>
          <p className="text-xs text-muted">{hello}</p>
          <h1 className="font-display text-[28px] leading-tight font-black text-title">
            Hi, {member.firstName}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onOpen('Account')}
          aria-label="Open your account"
          className="card flex h-11 w-11 items-center justify-center !rounded-full text-base font-semibold text-brand-ink"
        >
          {member.firstName[0]}
        </button>
      </header>

      <MemberCard />
      <TodayCard onOpen={onOpen} />

      <section aria-label="Shortcuts" className="grid grid-cols-2 gap-3">
        <Tile icon={CalendarCheck} tone="teal" title="Cover-Up Session" sub="Select a Batch" onOpen={onOpen} />
        <Tile icon={ClipboardList} tone="sky" title="Attendance" sub="Class records" onOpen={onOpen} />
        <Tile icon={Receipt} tone="tangerine" title="Invoices" sub="Payment details" onOpen={onOpen} />
        <Tile icon={Lightbulb} tone="slate" title="Brain Teasers" sub="Puzzles to solve" badge="New" onOpen={onOpen} />
        <Tile icon={Sparkles} tone="coral" title="Fun Facts" sub="Learn something new" badge="New" onOpen={onOpen} />
        <Tile icon={MessageCircleQuestion} tone="teal" title="Ask a Trainer" sub="Reply within a day" badge="New" onOpen={onOpen} />
      </section>

      <JourneyCard onOpen={onOpen} />
      <CommunityCard onOpen={onOpen} />
    </div>
  );
}

function MemberCard() {
  return (
    <section
      aria-label="Member card"
      className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#e3405f] via-brand to-brand-dark p-4 text-white shadow-[0_10px_24px_rgb(217_53_86/0.32)]"
    >
      <div aria-hidden="true" className="absolute -top-10 -right-8 h-32 w-32 rounded-full bg-white/10" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl leading-tight font-extrabold">{member.fullName}</h2>
          <p className="text-[11px] text-white/70">Member code {member.memberCode}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium">
            {STAGE_LABEL[member.stage]}
          </span>
          <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
            <ChevronDown size={14} />
          </span>
        </div>
      </div>
      <img src={crab} alt="" aria-hidden="true" className="crab-sway crab-sticker absolute right-3 bottom-1.5 h-[58px] w-auto" />
      <p className="relative mt-3 flex gap-2 pr-20 text-xs text-white/90">
        <UsersRound size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
        {member.batch}
      </p>
      <p className="relative mt-3 text-[11px] text-white/75">
        {member.classesAttended} classes attended
      </p>
    </section>
  );
}

const DAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function DayDot({ state, letter }: { state: DayState; letter: string }) {
  const look =
    state === 'done'
      ? 'bg-sun text-ink'
      : state === 'today'
        ? 'border-2 border-dashed border-sun text-ink'
        : 'bg-cream text-faint';
  return (
    <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold ${look}`}>
      {letter}
    </span>
  );
}

function TodayCard({ onOpen }: { onOpen: Open }) {
  const a = todayActivity;
  return (
    <section aria-labelledby="today-title" className="card p-4">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">Today’s play</p>
        <p className="flex items-center gap-1 text-xs font-semibold text-brand-ink">
          <Flame size={14} aria-hidden="true" />
          {a.streak}-day streak
        </p>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <div aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-soft text-2xl">
          🧩
        </div>
        <div className="min-w-0 flex-1">
          <h2 id="today-title" className="font-display text-lg leading-tight font-extrabold text-ink">
            {a.title}
          </h2>
          <p className="text-xs text-muted">
            {a.minutes} min · {a.skill} · play together
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpen(a.title)}
          className="flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 text-xs font-semibold text-white"
        >
          <Play size={13} fill="currentColor" aria-hidden="true" />
          Play
        </button>
      </div>
      <ol aria-label="This week" className="mt-4 flex justify-between">
        {a.week.map((state, i) => (
          <li key={i} aria-label={`${DAY_LETTERS[i]}: ${state === 'done' ? 'played' : state}`}>
            <DayDot state={state} letter={DAY_LETTERS[i]} />
          </li>
        ))}
      </ol>
    </section>
  );
}

const TONES = {
  teal: 'bg-[#e0f6f5] text-[#0e8c87]',
  tangerine: 'bg-[#fff1e0] text-[#c97412]',
  slate: 'bg-slate-soft text-slate',
  coral: 'bg-brand-soft text-coral',
  sky: 'bg-[#e6f1f8] text-[#3f7fa8]',
} as const;

function Tile({
  icon: Icon,
  tone,
  title,
  sub,
  badge,
  onOpen,
}: {
  icon: LucideIcon;
  tone: keyof typeof TONES;
  title: string;
  sub: string;
  badge?: string;
  onOpen: Open;
}) {
  return (
    <button type="button" onClick={() => onOpen(title)} className="card flex flex-col p-3.5 text-left">
      <span className="flex w-full items-start justify-between">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${TONES[tone]}`}>
          <Icon size={19} aria-hidden="true" />
        </span>
        {badge ? (
          <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand-ink">{badge}</span>
        ) : (
          <ArrowUpRight size={16} className="text-coral" aria-hidden="true" />
        )}
      </span>
      <span className="mt-4 text-[13px] font-semibold">{title}</span>
      <span className="text-[11px] text-muted">{sub}</span>
    </button>
  );
}

function JourneyCard({ onOpen }: { onOpen: Open }) {
  const pct = Math.round((milestone.done / milestone.target) * 100);
  const left = milestone.target - milestone.done;
  return (
    <section aria-labelledby="journey-title" className="card p-4">
      <div className="flex items-center justify-between">
        <h2 id="journey-title" className="font-display text-lg leading-tight font-extrabold text-title">
          {member.firstName}’s journey
        </h2>
        <button
          type="button"
          onClick={() => onOpen('Timeline')}
          className="flex items-center gap-1 text-xs font-semibold text-slate"
        >
          Timeline <ArrowRight size={13} aria-hidden="true" />
        </button>
      </div>
      <p className="mt-1 text-xs text-muted">
        Next milestone: <span className="font-semibold text-ink">{milestone.next}</span> · {left} to go
      </p>
      <div
        role="progressbar"
        aria-label="Progress to next milestone"
        aria-valuemin={0}
        aria-valuemax={milestone.target}
        aria-valuenow={milestone.done}
        className="mt-3 h-2 overflow-hidden rounded-full bg-cream"
      >
        <div className="h-full rounded-full bg-gradient-to-r from-sun to-tangerine" style={{ width: `${pct}%` }} />
      </div>
      <ul aria-label="Badges earned" className="mt-4 flex gap-2">
        {milestone.badges.map((b) => (
          <li key={b.id} className="flex flex-1 flex-col items-center gap-1 rounded-2xl bg-[#fff6e0] px-2 py-2.5">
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

function CommunityCard({ onOpen }: { onOpen: Open }) {
  const c = communityPrompt;
  return (
    <section aria-labelledby="community-title" className="card overflow-hidden">
      <div className="flex items-center gap-2 bg-slate-soft px-4 py-2.5">
        <UsersRound size={15} className="text-slate" aria-hidden="true" />
        <h2 id="community-title" className="text-xs font-semibold text-slate">
          {c.group}
        </h2>
      </div>
      <div className="p-4">
        <p className="text-[11px] text-muted">This week’s question from {c.from}</p>
        <p className="mt-1 text-[15px] leading-snug font-semibold">{c.question}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="flex -space-x-2">
              {c.initials.map((i, n) => (
                <span
                  key={n}
                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-sky text-[11px] font-semibold text-ink"
                >
                  {i}
                </span>
              ))}
            </span>
            <span className="text-xs text-muted">{c.answers} parents shared</span>
          </div>
          <button
            type="button"
            onClick={() => onOpen('Community')}
            className="rounded-full border border-brand px-3.5 py-1.5 text-xs font-semibold text-brand-ink"
          >
            Share yours
          </button>
        </div>
      </div>
    </section>
  );
}

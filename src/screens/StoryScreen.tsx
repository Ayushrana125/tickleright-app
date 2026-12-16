import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { BookOpen, ChevronLeft, ChevronRight, Headphones, Pause, Play } from 'lucide-react';

import { MascotCheer, ParentCheer } from '../components/Cheers';
import { PrimaryButton } from '../components/ui';
import { member } from '../data/sample';
import type { Story } from '../data/stories';
import { addDays } from '../lib/dates';
import { parentWeek, storyFor } from '../lib/progress';
import { canSpeak, sentences, speak, stopSpeaking } from '../lib/speech';
import { useStore } from '../lib/store';
import { useToday } from '../lib/today';

type Mode = 'read' | 'listen';
type Phase = 'cover' | 'story' | 'goodnight';

export function StoryScreen() {
  const { story } = useToday();
  const { actions, track, today } = useStore();
  const [phase, setPhase] = useState<Phase>('cover');
  const [mode, setMode] = useState<Mode>('read');

  const begin = (m: Mode) => {
    setMode(m);
    setPhase('story');
    track('story_started', { story: story.id, mode: m });
  };

  const finish = useCallback(() => {
    stopSpeaking();
    actions.complete({ day: today, kind: 'story', id: story.id, minutes: story.minutes });
    track('story_completed', { story: story.id, mode });
    setPhase('goodnight');
  }, [actions, mode, story.id, story.minutes, today, track]);

  return (
    <div
      className="relative flex min-h-full flex-col text-white"
      style={{ background: `linear-gradient(180deg, ${story.sky} 0%, #1b2140 100%)` }}
    >
      <Stars />
      {phase === 'cover' ? <Cover story={story} onBegin={begin} /> : null}
      {phase === 'story' ? <Reader story={story} mode={mode} onFinish={finish} onMode={setMode} /> : null}
      {phase === 'goodnight' ? <Goodnight /> : null}
    </div>
  );
}

function Stars() {
  const dots = [
    [12, 8], [30, 14], [78, 6], [88, 22], [60, 12], [8, 30], [92, 40], [20, 52], [70, 34], [45, 4],
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map(([x, y], i) => (
        <span
          key={i}
          className="sparkle absolute text-[10px] text-white/60"
          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(i % 5) * 0.4}s` }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

function BackBar({ title }: { title: string }) {
  const navigate = useNavigate();
  return (
    <header className="relative flex items-center gap-1 px-3 pt-6 pb-2">
      <button
        type="button"
        onClick={() => {
          stopSpeaking();
          navigate('/');
        }}
        aria-label="Back"
        className="flex h-10 w-10 items-center justify-center rounded-full text-white"
      >
        <ChevronLeft size={24} />
      </button>
      <h1 className="min-w-0 flex-1 truncate font-display text-xl font-black">{title}</h1>
    </header>
  );
}

function Cover({ story, onBegin }: { story: Story; onBegin: (m: Mode) => void }) {
  const speech = canSpeak();
  return (
    <>
      <BackBar title="Bedtime story" />
      <div className="relative flex flex-1 flex-col items-center px-6 pb-8 text-center">
        <div className="mt-6 flex h-36 w-36 items-center justify-center rounded-full bg-white/10 text-7xl shadow-[0_0_60px_rgb(255_204_92/0.25)]">
          <span aria-hidden="true">{story.emoji}</span>
        </div>
        <h2 className="mt-6 font-display text-[26px] leading-tight font-black">{story.title}</h2>
        <p className="mt-1 text-xs text-white/70">
          {story.pages.length} pages · about {story.minutes} minutes
        </p>
        <p className="mt-6 rounded-2xl bg-white/10 px-4 py-3 text-xs leading-relaxed text-white/90">
          🌙 Dim the lights, snuggle up, and read slowly. A calm voice helps little ones wind down.
        </p>
        <div className="mt-auto grid w-full gap-3 pt-8">
          <PrimaryButton onClick={() => onBegin('read')}>
            <BookOpen size={17} aria-hidden="true" /> Read together
          </PrimaryButton>
          <button
            type="button"
            disabled={!speech}
            onClick={() => onBegin('listen')}
            className="flex items-center justify-center gap-2 rounded-full border border-white/50 py-3.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            <Headphones size={17} aria-hidden="true" /> Listen to the story
          </button>
          {!speech ? <p className="text-[11px] text-white/70">Listening isn’t available on this device. Read together instead.</p> : null}
        </div>
      </div>
    </>
  );
}

function Reader({
  story,
  mode,
  onFinish,
  onMode,
}: {
  story: Story;
  mode: Mode;
  onFinish: () => void;
  onMode: (m: Mode) => void;
}) {
  const [page, setPage] = useState(0);
  const [line, setLine] = useState(-1);
  const [playing, setPlaying] = useState(mode === 'listen');
  const playingRef = useRef(playing);
  const lines = sentences(story.pages[page].text);
  const last = page === story.pages.length - 1;

  // The latest finish handler, so the reading effect need not restart when it changes.
  const finishRef = useRef(onFinish);
  useEffect(() => {
    finishRef.current = onFinish;
  }, [onFinish]);

  // Read the page aloud, one sentence at a time, then turn the page.
  useEffect(() => {
    playingRef.current = playing;
    if (!playing) {
      stopSpeaking();
      return;
    }
    const pageLines = sentences(story.pages[page].text);
    const isLast = page === story.pages.length - 1;
    let cancelled = false;
    let timer: number | undefined;
    const say = (i: number) => {
      if (cancelled || !playingRef.current) return;
      if (i >= pageLines.length) {
        setLine(-1);
        timer = window.setTimeout(() => {
          if (cancelled) return;
          if (isLast) finishRef.current();
          else setPage((p) => p + 1);
        }, 900);
        return;
      }
      setLine(i);
      speak(pageLines[i], () => say(i + 1), { slow: true });
    };
    stopSpeaking();
    say(0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      stopSpeaking();
    };
  }, [page, playing, story]);

  const go = (to: number) => {
    stopSpeaking();
    setLine(-1);
    setPage(to);
  };

  return (
    <>
      <BackBar title={story.title} />
      <div className="relative flex flex-1 flex-col px-5 pb-6">
        <div className="flex items-center justify-center gap-1.5 py-2" aria-label={`Page ${page + 1} of ${story.pages.length}`}>
          {story.pages.map((_, i) => (
            <span key={i} aria-hidden="true" className={`h-1.5 rounded-full transition-all ${i === page ? 'w-6 bg-sun' : 'w-1.5 bg-white/35'}`} />
          ))}
        </div>

        <div key={page} className="pop mt-4 flex flex-1 flex-col items-center">
          <span aria-hidden="true" className="text-[88px] leading-none drop-shadow-[0_0_24px_rgb(255_204_92/0.35)]">
            {story.pages[page].emoji}
          </span>
          <p className="mt-8 text-center font-display text-[21px] leading-relaxed font-bold" aria-live={playing ? 'polite' : 'off'}>
            {lines.map((s, i) => (
              <span key={i} className={i === line ? 'reading text-white' : playing ? 'text-white/70' : 'text-white'}>
                {s}{' '}
              </span>
            ))}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => go(page - 1)}
            disabled={page === 0}
            aria-label="Previous page"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 disabled:opacity-30"
          >
            <ChevronLeft size={22} />
          </button>
          {canSpeak() ? (
            <button
              type="button"
              onClick={() => {
                if (!playing) onMode('listen');
                setPlaying((p) => !p);
              }}
              className="flex items-center gap-2 rounded-full bg-sun px-5 py-3 text-sm font-bold text-ink"
            >
              {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} fill="currentColor" aria-hidden="true" />}
              {playing ? 'Pause' : 'Listen'}
            </button>
          ) : (
            <span className="text-xs text-white/70">
              Page {page + 1} of {story.pages.length}
            </span>
          )}
          {last ? (
            <button
              type="button"
              onClick={onFinish}
              className="flex h-12 items-center justify-center rounded-full bg-white px-4 text-sm font-bold text-ink"
            >
              The end
            </button>
          ) : (
            <button
              type="button"
              onClick={() => go(page + 1)}
              aria-label="Next page"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>
      </div>
    </>
  );
}

function Goodnight() {
  const { state, today } = useStore();
  const navigate = useNavigate();
  const week = parentWeek(state.completions, today);
  const tomorrow = storyFor(state.anchor, addDays(today, 1));
  return (
    <>
      <BackBar title="Goodnight" />
      <div className="relative flex flex-1 flex-col gap-4 px-4 pb-6">
        <section className="flex flex-col items-center rounded-[22px] bg-white/10 px-5 pt-5 pb-5 text-center" aria-live="polite">
          <MascotCheer message={`Goodnight, ${member.firstName}. Sweet dreams! 🌙`} sleepy />
          <p className="mt-3 font-display text-2xl font-black">Sleep tight!</p>
          <p className="mt-1 text-xs text-white/75">Tomorrow’s story: {tomorrow.title} {tomorrow.emoji}</p>
        </section>
        <div className="text-ink">
          <ParentCheer minutes={week.minutes} days={week.days} />
        </div>
        <PrimaryButton className="mt-auto" onClick={() => navigate('/')}>
          Done
        </PrimaryButton>
      </div>
    </>
  );
}

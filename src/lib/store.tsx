/**
 * The app's state, kept on the device (localStorage) so the prototype
 * remembers progress between visits. A real app would load this from the
 * backend and send the tracked events to TickleTrail.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  SESSIONS_LEFT,
  seedBookings,
  seedPosts,
  seedQuestions,
  seedTrainerChat,
  type Booking,
  type ChatMessage,
  type MemberStage,
  type Post,
  type Question,
  type Slot,
} from '../data/sample';
import { addDays, dayKey, type DayKey } from './dates';
import type { Completion } from './progress';

export type NotificationSettings = {
  dailyPlay: boolean;
  bedtimeStory: boolean;
  classReminders: boolean;
  community: boolean;
  quietSundays: boolean;
  onePerDay: boolean;
};

export type Memory = { id: string; day: DayKey; title: string; photo: string };

/** What the app would send to TickleTrail, so journeys can react. */
export type TrackedEvent = { id: string; name: string; day: DayKey; at: number; props?: Record<string, string | number> };

export type AppState = {
  signedIn: boolean;
  /** The first day the app was opened: day 1 of the activity rotation. */
  anchor: DayKey;
  /** Testing: how many days ahead of the real date the app pretends to be. */
  dayOffset: number;
  stage: MemberStage;
  completions: Completion[];
  bookings: Booking[];
  sessionsLeft: number;
  posts: Post[];
  questions: Question[];
  trainerChat: ChatMessage[];
  readNotifications: string[];
  settings: NotificationSettings;
  savedFacts: string[];
  solvedTeasers: string[];
  memories: Memory[];
  rsvps: string[];
  heartedPosts: string[];
  events: TrackedEvent[];
};

const KEY = 'tickleright-app-v1';

function initialState(): AppState {
  const today = dayKey(new Date());
  return {
    signedIn: false,
    anchor: today,
    dayOffset: 0,
    stage: 'enrolled',
    // Three days of play before today, so the streak has something to show.
    completions: [-3, -2, -1].map((n) => ({
      day: addDays(today, n),
      kind: 'activity' as const,
      id: 'seed',
      minutes: 3,
    })),
    bookings: seedBookings,
    sessionsLeft: SESSIONS_LEFT,
    posts: seedPosts,
    questions: seedQuestions,
    trainerChat: seedTrainerChat,
    readNotifications: [],
    settings: {
      dailyPlay: true,
      bedtimeStory: true,
      classReminders: true,
      community: true,
      quietSundays: true,
      onePerDay: true,
    },
    savedFacts: [],
    solvedTeasers: [],
    memories: [],
    rsvps: [],
    heartedPosts: [],
    events: [],
  };
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...initialState(), ...(JSON.parse(raw) as Partial<AppState>) };
  } catch {
    // Unreadable saved state: start fresh.
  }
  return initialState();
}

let nextId = Date.now();
const newId = (prefix: string) => `${prefix}-${(nextId += 1).toString(36)}`;

function useAppStore() {
  const [state, setState] = useState<AppState>(load);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // Storage full (photos): keep working in memory.
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const today = addDays(dayKey(new Date()), state.dayOffset);

  const update = useCallback((fn: (s: AppState) => AppState) => setState(fn), []);

  const track = useCallback(
    (name: string, props?: TrackedEvent['props']) =>
      setState((s) => ({
        ...s,
        events: [
          { id: newId('ev'), name, props, at: Date.now(), day: addDays(dayKey(new Date()), s.dayOffset) },
          ...s.events,
        ].slice(0, 60),
      })),
    [],
  );

  const actions = useMemo(
    () => ({
      signIn: () => update((s) => ({ ...s, signedIn: true })),
      signOut: () => update((s) => ({ ...s, signedIn: false })),
      complete: (c: Completion) =>
        update((s) => ({
          ...s,
          // One record per thing per day; playing again updates it.
          completions: [
            ...s.completions.filter((x) => !(x.day === c.day && x.kind === c.kind && x.id === c.id)),
            c,
          ],
        })),
      setFeeling: (day: DayKey, id: string, feeling: string) =>
        update((s) => ({
          ...s,
          completions: s.completions.map((c) => (c.day === day && c.id === id ? { ...c, feeling } : c)),
        })),
      nextDay: () => update((s) => ({ ...s, dayOffset: s.dayOffset + 1 })),
      resetDay: () => update((s) => ({ ...s, dayOffset: 0 })),
      resetAll: () => setState({ ...initialState(), signedIn: true }),
      setStage: (stage: MemberStage) => update((s) => ({ ...s, stage })),
      book: (slot: Slot) =>
        update((s) => ({
          ...s,
          sessionsLeft: Math.max(0, s.sessionsLeft - 1),
          bookings: [
            { id: newId('b'), day: slot.day, batch: slot.batch, time: slot.time, status: 'upcoming' },
            ...s.bookings,
          ],
        })),
      cancelBooking: (id: string) =>
        update((s) => ({
          ...s,
          sessionsLeft: s.sessionsLeft + 1,
          bookings: s.bookings.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)),
        })),
      addPost: (text: string) =>
        update((s) => ({
          ...s,
          posts: [
            { id: newId('p'), author: 'You', initials: 'V', text, when: 'now', hearts: 0, mine: true },
            ...s.posts,
          ],
        })),
      toggleHeart: (id: string) =>
        update((s) => {
          const on = s.heartedPosts.includes(id);
          return {
            ...s,
            heartedPosts: on ? s.heartedPosts.filter((x) => x !== id) : [...s.heartedPosts, id],
            posts: s.posts.map((p) => (p.id === id ? { ...p, hearts: p.hearts + (on ? -1 : 1) } : p)),
          };
        }),
      askQuestion: (text: string) =>
        update((s) => ({
          ...s,
          questions: [{ id: newId('q'), author: 'You', text, replies: [], mine: true }, ...s.questions],
        })),
      reply: (questionId: string, text: string) =>
        update((s) => ({
          ...s,
          questions: s.questions.map((q) =>
            q.id === questionId ? { ...q, replies: [...q.replies, { author: 'You', text }] } : q,
          ),
        })),
      askTrainer: (text: string) =>
        update((s) => ({
          ...s,
          trainerChat: [...s.trainerChat, { id: newId('m'), from: 'parent', text, when: 'now' }],
        })),
      markRead: (ids: string[]) =>
        update((s) => ({ ...s, readNotifications: [...new Set([...s.readNotifications, ...ids])] })),
      setSetting: (key: keyof NotificationSettings, value: boolean) =>
        update((s) => ({ ...s, settings: { ...s.settings, [key]: value } })),
      toggleFact: (id: string) =>
        update((s) => ({
          ...s,
          savedFacts: s.savedFacts.includes(id) ? s.savedFacts.filter((x) => x !== id) : [...s.savedFacts, id],
        })),
      solveTeaser: (id: string) =>
        update((s) => ({ ...s, solvedTeasers: [...new Set([...s.solvedTeasers, id])] })),
      addMemory: (m: Omit<Memory, 'id'>) =>
        update((s) => ({ ...s, memories: [{ ...m, id: newId('mem') }, ...s.memories].slice(0, 12) })),
      toggleRsvp: (id: string) =>
        update((s) => ({
          ...s,
          rsvps: s.rsvps.includes(id) ? s.rsvps.filter((x) => x !== id) : [...s.rsvps, id],
        })),
    }),
    [update],
  );

  return { state, today, actions, track, toast, notify: setToast };
}

type Store = ReturnType<typeof useAppStore>;
const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const store = useAppStore();
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside <StoreProvider>');
  return store;
}

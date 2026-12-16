import { useState } from 'react';
import { CalendarDays, Flag, Heart, MapPin, MessageCircle, Send, ShieldCheck, UsersRound } from 'lucide-react';

import { Page, PrimaryButton, ScreenHeader, SectionLabel, Segmented, TextArea } from '../components/ui';
import { events, member, weeklyPrompt, type Post, type Question } from '../data/sample';
import { useStore } from '../lib/store';

type Tab = 'week' | 'ask' | 'events';

export function CommunityScreen() {
  const { state } = useStore();
  const [tab, setTab] = useState<Tab>('week');
  const alumni = state.stage === 'graduated' || state.stage === 'alumni';
  return (
    <div>
      <ScreenHeader title="Community" back={false} />
      <Page>
        <section className="flex items-center gap-3 rounded-[20px] bg-slate-soft p-4" aria-label="Your group">
          <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate">
            <UsersRound size={20} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-base font-extrabold text-slate">
              {alumni ? 'Tickle Right Alumni Circle' : `${member.centre} · Saturday batch`}
            </p>
            <p className="text-[11px] text-muted">
              {alumni ? '120 families who grew with us' : '14 families · Trainer Aamin'}
            </p>
          </div>
        </section>
        <p className="flex items-start gap-2 px-1 text-[11px] leading-relaxed text-muted">
          <ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#0e8c87]" aria-hidden="true" />
          A private space for parents. Be kind, use first names, and ask before sharing any child’s photo.
        </p>
        <Segmented
          label="Community"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'week', label: 'This week' },
            { value: 'ask', label: 'Ask parents' },
            { value: 'events', label: 'Events' },
          ]}
        />
        {tab === 'week' ? <ThisWeek /> : null}
        {tab === 'ask' ? <AskParents /> : null}
        {tab === 'events' ? <Events alumni={alumni} /> : null}
      </Page>
    </div>
  );
}

function ThisWeek() {
  const { state, actions, track, notify } = useStore();
  const [text, setText] = useState('');
  const share = () => {
    const t = text.trim();
    if (!t) return;
    actions.addPost(t);
    track('community_post', { kind: 'weekly_answer' });
    notify('Shared with your group 💛');
    setText('');
  };
  return (
    <>
      <section className="card p-4" aria-labelledby="prompt">
        <p className="text-[11px] text-muted">This week’s question from {weeklyPrompt.from}</p>
        <p id="prompt" className="mt-1 font-display text-lg leading-snug font-extrabold text-ink">
          {weeklyPrompt.question}
        </p>
        <div className="mt-3">
          <TextArea label="Your answer" value={text} onChange={setText} placeholder="A small moment is perfect…" />
        </div>
        <PrimaryButton className="mt-3 w-full" onClick={share} disabled={!text.trim()}>
          <Send size={15} aria-hidden="true" /> Share with the group
        </PrimaryButton>
      </section>
      <SectionLabel>{state.posts.length} parents shared</SectionLabel>
      <ul className="space-y-3">
        {state.posts.map((p) => (
          <PostCard key={p.id} post={p} hearted={state.heartedPosts.includes(p.id)} />
        ))}
      </ul>
    </>
  );
}

function PostCard({ post: p, hearted }: { post: Post; hearted: boolean }) {
  const { actions, notify } = useStore();
  return (
    <li className="card p-4">
      <div className="flex items-center gap-2">
        <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-sky text-xs font-semibold text-ink">
          {p.initials}
        </span>
        <p className="min-w-0 flex-1 text-xs font-semibold text-ink">{p.author}</p>
        <span className="text-[10px] text-faint">{p.when}</span>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-ink">{p.text}</p>
      <div className="mt-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => actions.toggleHeart(p.id)}
          aria-pressed={hearted}
          aria-label={`${hearted ? 'Remove heart' : 'Send a heart'}, ${p.hearts} hearts`}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${hearted ? 'bg-brand-soft text-brand-ink' : 'bg-cream text-muted'}`}
        >
          <Heart size={14} fill={hearted ? 'currentColor' : 'none'} aria-hidden="true" /> {p.hearts}
        </button>
        {p.mine ? null : (
          <button
            type="button"
            onClick={() => notify('Thanks for telling us. A trainer will take a look.')}
            className="flex items-center gap-1 text-[11px] text-faint"
          >
            <Flag size={12} aria-hidden="true" /> Report
          </button>
        )}
      </div>
    </li>
  );
}

function AskParents() {
  const { state, actions, track, notify } = useStore();
  const [text, setText] = useState('');
  const ask = () => {
    const t = text.trim();
    if (!t) return;
    actions.askQuestion(t);
    track('community_post', { kind: 'question' });
    notify('Question posted. Parents and trainers can reply.');
    setText('');
  };
  return (
    <>
      <section className="card p-4" aria-label="Ask a question">
        <p className="text-[13px] font-semibold text-ink">Ask other parents</p>
        <p className="text-[11px] text-muted">Sleep, screen time, practice at home… someone has been there.</p>
        <div className="mt-3">
          <TextArea label="Your question" value={text} onChange={setText} placeholder="Type your question…" rows={2} />
        </div>
        <PrimaryButton className="mt-3 w-full" onClick={ask} disabled={!text.trim()}>
          Ask
        </PrimaryButton>
      </section>
      <ul className="space-y-3">
        {state.questions.map((q) => (
          <QuestionCard key={q.id} question={q} />
        ))}
      </ul>
    </>
  );
}

function QuestionCard({ question: q }: { question: Question }) {
  const { actions, track } = useStore();
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState('');
  return (
    <li className="card p-4">
      <p className="text-[11px] text-muted">{q.author}</p>
      <p className="mt-1 text-[14px] leading-snug font-semibold text-ink">{q.text}</p>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-slate"
      >
        <MessageCircle size={14} aria-hidden="true" />
        {q.replies.length ? `${q.replies.length} ${q.replies.length === 1 ? 'reply' : 'replies'}` : 'Be the first to reply'}
      </button>
      {open ? (
        <div className="mt-3 space-y-2">
          {q.replies.map((r, i) => (
            <div key={i} className={`rounded-2xl px-3 py-2.5 ${r.trainer ? 'bg-[#e0f6f5]' : 'bg-cream'}`}>
              <p className="text-[11px] font-semibold text-ink">
                {r.author} {r.trainer ? <span className="text-[#0b6b67]">· Trainer</span> : null}
              </p>
              <p className="text-xs leading-relaxed text-ink">{r.text}</p>
            </div>
          ))}
          <div className="flex gap-2">
            <label className="min-w-0 flex-1">
              <span className="sr-only">Your reply</span>
              <input
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Write a reply…"
                className="w-full rounded-full border border-line px-4 py-2 text-xs focus:border-brand focus:outline-none"
              />
            </label>
            <button
              type="button"
              disabled={!reply.trim()}
              onClick={() => {
                actions.reply(q.id, reply.trim());
                track('community_post', { kind: 'reply' });
                setReply('');
              }}
              aria-label="Send reply"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white disabled:bg-faint"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      ) : null}
    </li>
  );
}

function Events({ alumni }: { alumni: boolean }) {
  const { state, actions, track } = useStore();
  const list = events.filter((e) => alumni || !e.alumni);
  return (
    <ul className="space-y-3">
      {list.map((e) => {
        const going = state.rsvps.includes(e.id);
        return (
          <li key={e.id} className="card overflow-hidden">
            <div className="flex items-center gap-3 bg-gradient-to-r from-[#fff1e0] to-[#fde3e7] px-4 py-3">
              <span aria-hidden="true" className="text-3xl">
                {e.emoji}
              </span>
              <p className="font-display text-base leading-tight font-extrabold text-ink">{e.title}</p>
            </div>
            <div className="p-4">
              <p className="flex items-center gap-1.5 text-xs text-ink">
                <CalendarDays size={13} className="text-slate" aria-hidden="true" /> {e.when}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-ink">
                <MapPin size={13} className="text-slate" aria-hidden="true" /> {e.where}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{e.about}</p>
              <button
                type="button"
                aria-pressed={going}
                onClick={() => {
                  actions.toggleRsvp(e.id);
                  track(going ? 'event_rsvp_cancelled' : 'event_rsvp', { event: e.id });
                }}
                className={`mt-3 w-full rounded-full py-2.5 text-xs font-semibold ${going ? 'bg-[#e1f4e9] text-[#14713f]' : 'bg-brand text-white'}`}
              >
                {going ? '✓ You’re going' : 'I’ll be there'}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

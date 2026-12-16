import { useEffect, useState } from 'react';

import { Doodles } from './components/Doodles';
import { TabBar, type TabId } from './components/TabBar';
import { todayActivity } from './data/mock';
import { ActivityScreen } from './screens/ActivityScreen';
import { HomeScreen } from './screens/HomeScreen';

export default function App() {
  const [tab, setTab] = useState<TabId>('home');
  const [notice, setNotice] = useState<string | null>(null);
  const [inActivity, setInActivity] = useState(false);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 2200);
    return () => window.clearTimeout(t);
  }, [notice]);

  const open = (what: string) => {
    if (what === todayActivity.title) setInActivity(true);
    else setNotice(`${what} — coming next`);
  };

  return (
    <div className="flex min-h-full items-center justify-center sm:py-8">
      {/* Full screen on a phone; a phone-sized frame on a computer. */}
      <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-cream sm:h-[844px] sm:w-[390px] sm:rounded-[44px] sm:shadow-2xl">
        <Doodles />
        <main className="relative z-10 flex-1 overflow-y-auto">
          {inActivity ? (
            <ActivityScreen onBack={() => setInActivity(false)} />
          ) : tab === 'home' ? (
            <HomeScreen onOpen={open} />
          ) : (
            <div className="flex h-full items-center justify-center p-8 text-center text-sm text-muted">
              This screen comes next.
            </div>
          )}
        </main>
        {notice ? (
          <p
            role="status"
            className="absolute inset-x-6 bottom-24 z-20 rounded-2xl bg-ink/90 px-4 py-2.5 text-center text-xs text-white"
          >
            {notice}
          </p>
        ) : null}
        {inActivity ? null : <TabBar active={tab} onChange={setTab} />}
      </div>
    </div>
  );
}

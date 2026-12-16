import { useEffect, useRef } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router';

import { Doodles } from './components/Doodles';
import { TabBar } from './components/TabBar';
import { TAB_PATHS } from './components/tabs';
import { useStore } from './lib/store';
import { StoreProvider } from './lib/StoreProvider';
import { AccountScreen } from './screens/AccountScreen';
import { ActivityScreen } from './screens/ActivityScreen';
import { AskTrainerScreen } from './screens/AskTrainerScreen';
import { AttendanceScreen } from './screens/AttendanceScreen';
import { BrainTeasersScreen } from './screens/BrainTeasersScreen';
import { ChangePasswordScreen } from './screens/ChangePasswordScreen';
import { CommunityScreen } from './screens/CommunityScreen';
import { CoverUpScreen } from './screens/CoverUpScreen';
import { FunFactsScreen } from './screens/FunFactsScreen';
import { HomeScreen } from './screens/HomeScreen';
import { InvoiceDetailScreen, InvoicesScreen } from './screens/InvoicesScreen';
import { NotificationSettingsScreen } from './screens/NotificationSettingsScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SignInScreen } from './screens/SignInScreen';
import { StoryScreen } from './screens/StoryScreen';
import { TestingScreen } from './screens/TestingScreen';
import { TimelineScreen } from './screens/TimelineScreen';

function Shell() {
  const { state, toast } = useStore();
  const location = useLocation();
  const main = useRef<HTMLElement>(null);
  const showTabs = state.signedIn && (TAB_PATHS as readonly string[]).includes(location.pathname);

  // A new screen starts at the top, like a phone app.
  useEffect(() => {
    main.current?.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex min-h-full items-center justify-center sm:py-8">
      {/* Full screen on a phone; a phone-sized frame on a computer. */}
      <div className="app-frame relative flex h-dvh w-full flex-col overflow-hidden bg-cream sm:h-[844px] sm:w-[390px] sm:rounded-[44px] sm:shadow-2xl">
        <Doodles />
        <main ref={main} className="relative z-10 flex-1 overflow-y-auto">
          {state.signedIn ? (
            <Routes>
              <Route path="/" element={<HomeScreen />} />
              <Route path="/community" element={<CommunityScreen />} />
              <Route path="/notifications" element={<NotificationsScreen />} />
              <Route path="/account" element={<AccountScreen />} />
              <Route path="/activity" element={<ActivityScreen />} />
              <Route path="/story" element={<StoryScreen />} />
              <Route path="/cover-up" element={<CoverUpScreen />} />
              <Route path="/attendance" element={<AttendanceScreen />} />
              <Route path="/invoices" element={<InvoicesScreen />} />
              <Route path="/invoices/:id" element={<InvoiceDetailScreen />} />
              <Route path="/profile" element={<ProfileScreen />} />
              <Route path="/change-password" element={<ChangePasswordScreen />} />
              <Route path="/notification-settings" element={<NotificationSettingsScreen />} />
              <Route path="/timeline" element={<TimelineScreen />} />
              <Route path="/brain-teasers" element={<BrainTeasersScreen />} />
              <Route path="/fun-facts" element={<FunFactsScreen />} />
              <Route path="/ask-trainer" element={<AskTrainerScreen />} />
              <Route path="/testing" element={<TestingScreen />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          ) : (
            <SignInScreen />
          )}
        </main>
        {toast ? (
          <p
            role="status"
            className="pop absolute inset-x-6 bottom-24 z-30 rounded-2xl bg-ink/90 px-4 py-2.5 text-center text-xs text-white"
          >
            {toast}
          </p>
        ) : null}
        {showTabs ? <TabBar /> : null}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </StoreProvider>
  );
}

import { useMemo } from 'react';

import { member } from '../data/sample';
import { addDays } from './dates';
import { notificationsFor } from './notifications';
import { activityFor, storyFor } from './progress';
import { useStore } from './store';

/** Today's activity, story and notifications, for the (possibly simulated) day. */
export function useToday() {
  const { state, today } = useStore();
  return useMemo(() => {
    const activity = activityFor(state.anchor, today);
    const story = storyFor(state.anchor, today);
    const notifications = notificationsFor({
      today,
      activity,
      story,
      yesterdayActivity: activityFor(state.anchor, addDays(today, -1)),
      stage: state.stage,
      settings: state.settings,
      childName: member.firstName,
    });
    const unread = notifications.filter((n) => !state.readNotifications.includes(n.id)).length;
    const activityDone = state.completions.some((c) => c.day === today && c.kind === 'activity' && c.id === activity.id);
    const storyDone = state.completions.some((c) => c.day === today && c.kind === 'story' && c.id === story.id);
    return { today, activity, story, notifications, unread, activityDone, storyDone };
  }, [state.anchor, state.stage, state.settings, state.readNotifications, state.completions, today]);
}

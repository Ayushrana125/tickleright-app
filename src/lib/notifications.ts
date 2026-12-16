import type { Activity } from '../data/activities';
import type { MemberStage } from '../data/sample';
import type { Story } from '../data/stories';
import { addDays, fromKey, type DayKey } from './dates';
import type { NotificationSettings } from './store';

export type AppNotification = {
  id: string;
  day: DayKey;
  time: string;
  title: string;
  body: string;
  emoji: string;
  /** Screen it opens (a deep link, like tr://activity). */
  to: string;
  /** The TickleTrail journey that would send it (shown in Testing only). */
  journey: string;
  setting: keyof NotificationSettings;
};

/**
 * What a family would have received from TickleTrail journeys, newest first.
 * Settings switch whole kinds off; quiet Sundays hold the morning play nudge.
 */
export function notificationsFor(opts: {
  today: DayKey;
  activity: Activity;
  story: Story;
  yesterdayActivity: Activity;
  stage: MemberStage;
  settings: NotificationSettings;
  childName: string;
}): AppNotification[] {
  const { today, activity, story, yesterdayActivity, stage, settings, childName } = opts;
  const yesterday = addDays(today, -1);
  const isSunday = fromKey(today).getDay() === 0;
  const list: AppNotification[] = [
    {
      id: `${today}-story`,
      day: today,
      time: '7:30 PM',
      title: 'Tonight’s bedtime story 🌙',
      body: `${story.title}. ${story.minutes} calm minutes before sleep.`,
      emoji: story.emoji,
      to: '/story',
      journey: 'Bedtime Story (daily, 7:30 PM)',
      setting: 'bedtimeStory',
    },
    {
      id: `${today}-play`,
      day: today,
      time: isSunday && settings.quietSundays ? 'Held: quiet Sunday' : '10:00 AM',
      title: `Today’s play: ${activity.title} ${activity.emoji}`,
      body: `${activity.tagline}. ${activity.minutes} minutes together with ${childName}.`,
      emoji: activity.emoji,
      to: '/activity',
      journey: 'Daily Play (10:00 AM, avoid Sundays)',
      setting: 'dailyPlay',
    },
    {
      id: `${today}-community`,
      day: today,
      time: '9:00 AM',
      title: 'New in your batch group',
      body: '3 parents shared what made their child laugh this week.',
      emoji: '💬',
      to: '/community',
      journey: 'Community Digest (weekly)',
      setting: 'community',
    },
    {
      id: `${yesterday}-trainer`,
      day: yesterday,
      time: '6:10 PM',
      title: 'Aamin replied to you',
      body: 'Very normal at this age! Try the Green Hunt activity…',
      emoji: '🧑‍🏫',
      to: '/ask-trainer',
      journey: 'Ask a Trainer (reply alert)',
      setting: 'community',
    },
    {
      id: `${yesterday}-parent`,
      day: yesterday,
      time: '8:00 PM',
      title: 'You’re close to Super Parent ⭐',
      body: 'Play together on 5 days this week to earn it.',
      emoji: '⭐',
      to: '/timeline',
      journey: 'Parent Encouragement (weekly badge)',
      setting: 'dailyPlay',
    },
    {
      id: `${yesterday}-play`,
      day: yesterday,
      time: '10:00 AM',
      title: `Yesterday’s play: ${yesterdayActivity.title} ${yesterdayActivity.emoji}`,
      body: `${yesterdayActivity.tagline}.`,
      emoji: yesterdayActivity.emoji,
      to: '/timeline',
      journey: 'Daily Play (10:00 AM, avoid Sundays)',
      setting: 'dailyPlay',
    },
  ];
  if (stage === 'enrolled') {
    list.splice(2, 0, {
      id: `${today}-class`,
      day: today,
      time: '8:00 AM',
      title: 'Class this Saturday',
      body: 'Offline Testing Sat 04:00 Pm (Aamin). Missed one? Book a cover-up.',
      emoji: '🎒',
      to: '/cover-up',
      journey: 'Class Reminder (day before class)',
      setting: 'classReminders',
    });
  }
  if (stage === 'alumni' || stage === 'graduated') {
    list.splice(2, 0, {
      id: `${today}-alumni`,
      day: today,
      time: '11:00 AM',
      title: 'Alumni Weekend Workshop 🎨',
      body: 'Old friends, new memory games. Sat, 16 Jan.',
      emoji: '🎨',
      to: '/community',
      journey: 'Alumni Circle (monthly)',
      setting: 'community',
    });
  }
  return list.filter((n) => settings[n.setting]);
}

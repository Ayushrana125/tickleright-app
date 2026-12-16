# Tickle Right app (prototype)

A React + Vite prototype of the Tickle Right parent app. It has the screens of
today's app (sign in, cover-up sessions, attendance, invoices, account), plus
the new experience: a child stays connected to Tickle Right while enrolled,
while on a break, and after they graduate or leave.

Everything uses sample data saved in the browser. There is no backend yet.

## Run

```bash
npm install
npm run dev
```

Open the printed URL. On a computer the app shows in a phone-sized frame; on a
phone it fills the screen. Sign in with any 10-digit number and any 4-digit
password.

## What is in it

- **Today's play.** One activity a day, 50 in all, then they repeat. About
  half are played on the phone (memory match, odd one out, listen and find,
  patterns, counting). The other half happen at home or outside, and the phone
  only guides and keeps count. One example is "Find 5 green things".
- **Cheers.** When an activity is finished, the Tickle Right brain cheers the
  child. A second cheer follows for the parent ("And a big cheer for you as a
  Parent!"), with time spent together this week and a Super Parent badge for 5
  days in a week.
- **Keep this moment.** After an at-home activity, the parent can add a
  photo. It is kept on the phone and shows in the child's journey.
- **Bedtime story.** A new story each evening. Parents can read it together,
  or listen to it with the phone's voice, which highlights each sentence and
  turns the pages. It ends with a sleepy goodnight from the mascot.
- **Community.** A private group for the child's batch: a weekly question,
  questions to other parents, and events to sign up for. Graduates and alumni
  move to the Tickle Right Alumni Circle.
- **The child's journey.** Badges, memories, a timeline, and a certificate
  for graduates.
- **More.** Brain teasers, fun facts read aloud, Ask a Trainer, and
  notifications that link to the right screen. Each notification names the
  TickleTrail journey that would send it.
- **Member stages.** Enrolled, on a break, graduate and alumni. The Home page,
  member card, community group and events change with the stage.

## Testing tools (remove before release)

- **Try Next ▶** on Home moves the app to the next day, so you can see
  tomorrow's activity and story.
- **More** opens the testing panel. From there you can:
  - go back to today;
  - see the next 7 days;
  - switch the member stage;
  - see which journey sends each notification;
  - read the log of events the app would send to TickleTrail;
  - reset all sample data.

## Checks

```bash
npm run lint
npm test
npm run build
```

## Where things are

| Folder | What is there |
| --- | --- |
| `src/screens/` | One file per screen |
| `src/activities/engines.tsx` | The four kinds of activity: memory, pick, counter and checklist |
| `src/data/` | The 50 activities, the stories, and the sample member, invoices and posts |
| `src/lib/store.ts` | App state, saved in `localStorage` |
| `src/lib/notifications.ts` | Which notifications show each day, and their journeys |

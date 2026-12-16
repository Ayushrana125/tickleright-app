# Tickle Right app (prototype)

A React + Vite prototype of the Tickle Right parent app. It replicates the
current app screens and adds the community experience: a daily activity with a
streak, the child's journey and milestones, and a centre/batch group for
parents.

Sample data only (`src/data/mock.ts`); there is no backend yet.

## Run

```bash
npm install
npm run dev
```

Open the printed URL. On a computer the app shows in a phone-sized frame; on a
phone it fills the screen.

## Checks

```bash
npm run lint
npm run build
```

## Status

- Done: Home screen.
- Next: Sign in, Cover-Up Session, Attendance, Invoices, Notifications,
  Account, Profile, Change password, Community, Timeline, activities, and the
  member stages (enrolled, on a break, graduated, discontinued).

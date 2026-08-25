# Waitlist SMS Console (Twilio Mock)

 Class Waitlist SMS Notification Job (Twilio Mock)

Internal console for front-desk staff to manage a class waitlist and text
students automatically when a seat opens up. SMS sending is mocked
(`src/utils/mockTwilio.js`) — no real Twilio account is wired up.

## Running it

```bash
npm install
npm run dev
```

Then open the printed local URL (defaults to `http://localhost:5173`).

```bash
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint      # eslint, zero warnings expected
```

## What's in here

```
src/
  App.jsx                 top-level layout, wires the hook to the UI
  App.css                 all component/layout styling
  index.css               design tokens + reset
  data/seedClasses.js     mock class + waitlist data
  hooks/
    useWaitlistConsole.js reducer + async notify orchestration
  utils/
    mockTwilio.js          fake SMS send (latency + ~15% simulated failure)
    sanitize.js             strips tags/handlers from text input, phone validation
    telemetry.js             console-based analytics ping
  components/
    ClassTabs.jsx
    SeatGauge.jsx          the "seats as seats" capacity visual
    WaitlistPanel.jsx
    WaitlistRow.jsx
    JoinForm.jsx           validated add-to-waitlist form
    ActivityLog.jsx
    EmptyState.jsx
    Spinner.jsx
docs/
  SCHEMA.md                ERD + draft API contract for a future backend
```

## How this maps to the ticket

- **Happy path** — pick a class, add a student to its waitlist, simulate a
  seat opening; the console auto-texts the next person in line and the UI
  updates immediately (no full reloads, no dead-end loading screens).
- **Empty states** — a class with nobody waiting shows a "No one's waiting
  yet" message instead of a blank list. Same treatment for the activity log
  before anything has happened.
- **Bad connectivity** — every "send" goes through a mocked network delay
  (0.65–1.6s) with a spinner on that row, and roughly 1 in 7 sends fails on
  purpose so the retry path is actually exercised, not just theoretical.
- **Invalid input** — the join form blocks submission on an empty/short
  name or a malformed phone number, highlights the offending field, and
  surfaces the message via `aria-describedby` so screen readers get it too.
- **Accessibility** — real `<button>`/`<label>` elements throughout, visible
  focus rings, `aria-live`/`role="alert"` on async status changes, and the
  seat gauge exposes a text alternative via `role="img"`/`aria-label` rather
  than relying on the visual bar alone.
- **Telemetry** — `src/utils/telemetry.js` logs
  `[Analytics] User interacted with Class Waitlist SMS Notification Job (Twilio Mock)`
  to the console on join / remove / notify / retry.
- **Security** — `sanitizeText()` strips tags and inline event-handler
  attempts before anything touches state; see the note in `docs/SCHEMA.md`
  about still needing server-side sanitization once a real API exists.
- **Design handoff** — single monochromatic slate scale plus a small,
  named set of functional status colors (see the token comments at the top
  of `src/index.css`); spacing steps at 16px/32px throughout.

## Known gaps / not in scope for this pass

- No persistence — refreshing the page resets to the seed data. There's no
  backend yet (see `docs/SCHEMA.md` for the drafted contract).
- No auth/roles — anyone with the URL can act as front-desk staff.
- The "notify next in line" logic is FIFO only; no priority tiers.

# Schema & API notes — 

Draft ERD + API shape for the waitlist ticket,For now the app just runs off src/data/seedClasses.js (basically the same shape as the tables below, just as a JS array instead of real tables) since we don't have a backend yet. Figured it's easier to keep the mock data matching the schema than to design them separately and reconcile it later.

## ERD
( this is just a text version — hopefully still readable)

classes                          class_waitlist_entries
--------------------------       --------------------------------
id            PK  text           id             PK  text
name              text           class_id       FK -> classes.id
instructor        text           name               text
room              text           phone              text  (E.164)
capacity          integer        status             enum('waiting',
enrolled          integer                             'sending',
created_at        timestamptz                          'notified',
                                                          'failed')
                                  joined_at          timestamptz
                                  notified_at        timestamptz null
                                  last_error         text null
                                  twilio_sid         text null

                                  1 class has many waitlist entries
                                  classes.id (1) ──< (many) class_waitlist_entries.class_id

 ## Notes:

A couple of decisions made here, writing them down mostly so I remember why later:
- ` status ` directly lives on the waitlist entry instead of making a separate table for notifications. First draft had a notification_attempts table so we could log every single SMS try (including retries) as its own row, but that felt like overkill for what this ticket actually needs — one entry basically only ever has one attempt "in flight" at a time. If a later ticket needs a full send history then that's a pretty easy migration, it is skipped on purpose.

- `enrolled` lives right on classes as just a number, instead of counting rows in some enrollments table. Same reasoning — this ticket is only about the waitlist, not the actual class roster.

## API contract (rough draft, not built yet)
Nothing below is actually implemented — right now everything happens in the browser in src/hooks/useWaitlistConsole.js and the fake Twilio call in src/utils/mockTwilio.js. This is just what the frontend would need to call once there's a real backend behind it. Treating it as a starting point for a conversation, not a spec anyone's committed to yet.

GET    /api/classes
  -> 200 [{ id, name, instructor, room, capacity, enrolled }]

GET    /api/classes/:classId/waitlist
  -> 200 [{ id, name, phone, status, joinedAt, notifiedAt, lastError }]

POST   /api/classes/:classId/waitlist
  body: { name, phone }
  -> 201 { id, name, phone, status: 'waiting', joinedAt }
  -> 422 { errors: { name?, phone? } }

DELETE /api/classes/:classId/waitlist/:entryId
  -> 204

POST   /api/classes/:classId/vacate-seat
  -> 202 { entryNotified: string | null }
  (this is the "simulate a seat opening" button — decrements enrolled,
  and if someone's waiting it should kick off the SMS send. I think this
  needs to happen server-side for real, since obviously the actual Twilio
  auth token can't sit in frontend code. Client never sees real credentials,
  it just gets told whether someone got notified.)

POST   /api/classes/:classId/waitlist/:entryId/retry-notification
  -> 202
  (for when a send fails and the front desk person hits retry)


Still need to figure out: what status code to send back if two people are trying to vacate a seat on the same class at basically the same time — race condition I haven't thought through yet. Flagging it here so it doesn't get lost.
Everything under `/waitlist` should sanitize `name` server-side too —
the client-side pass in `src/utils/sanitize.js` is a UX nicety, not a
security boundary.
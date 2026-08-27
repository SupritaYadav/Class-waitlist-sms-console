# Class Waitlist SMS Notification

A React-based web application designed to manage students waiting for a class seat and notify the next student when a seat becomes available.

The project demonstrates a simulated SMS notification workflow using a Twilio Mock, along with waitlist management, input validation, loading states, empty states, accessibility, basic security, and responsive design.

## 🚀 Live Demo
You can view the live deployment of this project here:
👉 **[ Live Website](https://waitlist-sms-cp.vercel.app/)**

## 📸 Project Screenshot

### Desktop Preview
![ Desktop Preview](public/images/desktop-preview.png)

## ✨ Features

- Add students to the class waitlist
- Validate student name and phone number
- Validate 10-digit phone numbers
- Prevent duplicate phone numbers
- Display waitlist position
- Notify the next student in the queue
- Simulate SMS delivery using Twilio Mock
- Display loading state while sending notification
- Display success and error messages
- Handle empty waitlist state
- Track available seats
- Simulate analytics/telemetry events
- Basic input sanitization
- Keyboard-accessible form controls
- Responsive design for smaller screens

## Tech Stack

- React
- JavaScript
- HTML
- CSS
- Vite
- Twilio Mock
- Browser Console for telemetry simulation

## 📁 Project Structure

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


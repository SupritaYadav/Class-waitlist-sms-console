const EVENT_LABEL = '[Analytics] User interacted with Class Waitlist SMS Notification Job (Twilio Mock)';

export function logInteraction(action, meta) {
  // eslint-disable-next-line no-console
  console.log(EVENT_LABEL, { action, ...meta, at: new Date().toISOString() });
}

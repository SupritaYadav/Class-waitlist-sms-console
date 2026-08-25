
const FAILURE_RATE = 0.15;
const MIN_LATENCY_MS = 650;
const MAX_LATENCY_MS = 1600;

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function fakeMessageSid() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let out = 'SM';
  for (let i = 0; i < 32; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

/**
 * @param {{ to: string, body: string }} message
 * @returns {Promise<{ sid: string, to: string, body: string, status: 'delivered', sentAt: string }>}
 */
export function sendMockSms({ to, body }) {
  return new Promise((resolve, reject) => {
    const latency = randomBetween(MIN_LATENCY_MS, MAX_LATENCY_MS);

    setTimeout(() => {
      if (Math.random() < FAILURE_RATE) {
        reject(
          new Error(
            'Twilio mock: message could not be delivered (simulated carrier timeout). Try again.',
          ),
        );
        return;
      }

      resolve({
        sid: fakeMessageSid(),
        to,
        body,
        status: 'delivered',
        sentAt: new Date().toISOString(),
      });
    }, latency);
  });
}

export function buildSeatOpenedMessage({ studentName, className, studioName = 'Crestline Coding Academy' }) {
  return `Hi ${studentName}, a spot just opened in ${className} at ${studioName}. Reply YES within 2 hours to claim it, or it goes to the next person on the list.`;
}

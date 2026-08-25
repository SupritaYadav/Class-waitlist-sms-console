import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Standard Vite setup — nothing fancy here, we don't need SSR or a proxy
// since the "Twilio" calls are mocked entirely client-side for this ticket.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});

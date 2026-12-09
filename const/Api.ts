// Set NEXT_PUBLIC_API_URL in .env.local (e.g. http://127.0.0.1:5000) to use a local backend
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'https://grato-backend.fly.dev'

const RAW_API_BASE = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

export function getApiUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return RAW_API_BASE ? `${RAW_API_BASE}${normalized}` : normalized;
}

export function isNativeOfflineApi(): boolean {
  if (typeof window === 'undefined') return false;
  if (RAW_API_BASE) return false;
  const host = window.location.hostname;
  const win = window as Window & { Capacitor?: unknown; AndroidPrint?: unknown };
  const isCapacitorHost = host === 'localhost' || host === '127.0.0.1';
  return Boolean(win.Capacitor || win.AndroidPrint) && isCapacitorHost;
}

export const NATIVE_API_MISSING_MESSAGE =
  'এই APK ফাইলে এখনো লাইভ AI সার্ভার ঠিকানা যুক্ত করা হয়নি। অ্যাপটি Publish করে সেই URL দিয়ে নতুন APK বিল্ড করলে ফোনেও সব AI ফিচার (নতুন উদাহরণ, MCQ, প্রশ্ন ও টপিক যাচাই) কাজ করবে।';

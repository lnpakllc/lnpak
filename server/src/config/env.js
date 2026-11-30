import dotenv from 'dotenv';

dotenv.config();

const required = ['MONGODB_URI', 'JWT_SECRET'];
for (const key of required) {
  if (!process.env[key]) {
    // Throw (not process.exit) so the error shows up in Vercel's function logs as well.
    throw new Error(`Missing required environment variable: ${key}. Copy .env.example to .env (or add it in Vercel → Settings → Environment Variables).`);
  }
}

if (process.env.NODE_ENV === 'production' && process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET must be at least 32 characters in production.');
}

// Accepts the value however it was pasted: with a leading "CLOUDINARY_URL=", spaces or quotes.
function normalizeCloudinaryUrl(raw) {
  if (!raw) return undefined;
  let v = String(raw).trim().replace(/^CLOUDINARY_URL\s*=\s*/i, '').trim().replace(/^["']|["']$/g, '').trim();
  if (!v) return undefined;
  process.env.CLOUDINARY_URL = v; // the Cloudinary SDK reads this variable directly
  return v;
}

// Easier alternative: three separate variables copied straight from Cloudinary → Settings → API Keys.
function cloudinaryFromParts(requireAll) {
  const clean = (v) => String(v || '').trim().replace(/^["']|["']$/g, '').trim();
  const name = clean(process.env.CLOUDINARY_CLOUD_NAME);
  const key = clean(process.env.CLOUDINARY_API_KEY);
  const secret = clean(process.env.CLOUDINARY_API_SECRET);
  if (requireAll ? !(name && key && secret) : !(name || key || secret)) return undefined;
  const v = `cloudinary://${key}:${encodeURIComponent(secret)}@${name}`;
  process.env.CLOUDINARY_URL = v;
  return v;
}

const list = (v, fallback = '') => (v || fallback).split(',').map((s) => s.trim()).filter(Boolean);

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrls: list(process.env.CLIENT_URL, 'http://localhost:5173'),
  cookieSameSite: process.env.COOKIE_SAMESITE || 'lax',
  cookieSecure: process.env.COOKIE_SECURE ? process.env.COOKIE_SECURE === 'true' : process.env.NODE_ENV === 'production',
  isVercel: !!process.env.VERCEL,
  // Number of proxies in front of the API (Vercel edge = 1). Used for correct visitor IPs in rate limits.
  trustProxy: Number(process.env.TRUST_PROXY || 1),
  uploadDir: process.env.UPLOAD_DIR || 'uploads',
  // Vercel functions accept request bodies up to 4.5 MB, so keep single uploads under that.
  maxUploadMb: Math.min(Number(process.env.MAX_UPLOAD_MB || 4), process.env.VERCEL ? 4 : 50),
  // When set, website images go to Vercel Blob instead of the local disk (required on Vercel).
  blobToken: process.env.BLOB_READ_WRITE_TOKEN,
  // Cloudinary (preferred for images when set): the "API environment variable" from the Cloudinary dashboard,
  // e.g. cloudinary://API_KEY:API_SECRET@CLOUD_NAME
  // The three separate values win when all are filled in; otherwise CLOUDINARY_URL is used.
  cloudinaryUrl: cloudinaryFromParts(true) || normalizeCloudinaryUrl(process.env.CLOUDINARY_URL) || cloudinaryFromParts(false),
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    // Gmail only sends as the account that signs in, so default to that address when SMTP_USER is set.
    from: process.env.MAIL_FROM || (process.env.SMTP_USER ? `LN PAK LLC <${process.env.SMTP_USER}>` : 'LN PAK LLC <no-reply@lnpak.com>'),
  },
  // Automatic translation of the website content (Admin → Translations). DeepL is used when its key is set,
  // otherwise Claude (Anthropic API). Without either key the admin writes the translations by hand.
  translate: {
    deeplKey: process.env.DEEPL_API_KEY,
    anthropicKey: process.env.ANTHROPIC_API_KEY,
    model: process.env.TRANSLATE_MODEL || 'claude-haiku-5-5',
  },
  adminNotifyEmail: process.env.ADMIN_NOTIFY_EMAIL,
  // Secret needed once on /admin/setup to create the first Super Admin from the browser.
  setupKey: process.env.SETUP_KEY,
};

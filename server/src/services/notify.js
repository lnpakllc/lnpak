// In-app notifications now; email is sent too when SMTP is configured.
// WhatsApp / SMS can be added here later behind their own env variables.
import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { Notification } from '../models/system.js';

let transporter;
function mailer() {
  if (!env.smtp.host) return null;
  transporter ||= nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: env.smtp.user ? { user: env.smtp.user, pass: env.smtp.pass } : undefined,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });
  return transporter;
}

// Returns { sent, reason }. `reason` is a short, safe explanation for staff when sending did not work.
export async function sendEmailDetailed({ to, subject, text, html, replyTo, cc }) {
  const t = mailer();
  if (!t) {
    if (!env.isProd) console.log(`[email not configured] to=${to} subject="${subject}"\n${text}`);
    return { sent: false, reason: 'Email sending is not set up yet. Add the SMTP_* settings (see README) and redeploy.' };
  }
  try {
    await t.sendMail({ from: env.smtp.from, to, subject, text, html, replyTo, cc });
    return { sent: true };
  } catch (e) {
    console.error('Email failed:', e.message);
    const auth = /auth|535|invalid login|username and password/i.test(e.message);
    return { sent: false, reason: auth ? 'The email server rejected the login. For Gmail use an App Password (not the normal password) in SMTP_PASS.' : `The email could not be sent (${e.message.slice(0, 120)}).` };
  }
}

// Read-only check for Admin: can the server log in to the mail account? Never returns the password.
export async function emailStatus() {
  const t = mailer();
  if (!t) return { configured: false, ok: false, message: 'SMTP is not set up. Add SMTP_HOST, SMTP_USER, SMTP_PASS (and MAIL_FROM) to the API project and redeploy.' };
  const out = { configured: true, host: env.smtp.host, port: env.smtp.port, user: env.smtp.user, from: env.smtp.from };
  try {
    await t.verify();
    return { ...out, ok: true, message: 'Connected. Staff and lead emails will be sent from this mailbox.' };
  } catch (e) {
    const auth = /auth|535|invalid login|username and password/i.test(e.message);
    return { ...out, ok: false, message: auth ? 'Login rejected. For Gmail turn on 2-Step Verification and use a 16-character App Password in SMTP_PASS.' : `Could not connect: ${e.message.slice(0, 160)}` };
  }
}

export async function sendEmail(message) {
  return (await sendEmailDetailed(message)).sent;
}

export const escapeHtml = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function notifyUser(userId, { type, title, body, link }) {
  if (!userId) return;
  await Notification.create({ user: userId, type, title, body, link });
}

// Notify every staff member who holds the given permission (resolved at read time).
export async function notifyAudience(audience, { type, title, body, link }) {
  await Notification.create({ audience, type, title, body, link });
}

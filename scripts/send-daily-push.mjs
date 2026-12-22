import fs from 'node:fs';
import crypto from 'node:crypto';

const saRaw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!saRaw) {
  console.error('Missing FIREBASE_SERVICE_ACCOUNT secret.');
  process.exit(1);
}

const sa = JSON.parse(saRaw);
const projectId = sa.project_id;
if (!projectId || !sa.client_email || !sa.private_key) {
  console.error('Invalid FIREBASE_SERVICE_ACCOUNT JSON.');
  process.exit(1);
}

function base64url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64url(JSON.stringify({
    iss: sa.client_email,
    scope: [
      'https://www.googleapis.com/auth/datastore',
      'https://www.googleapis.com/auth/firebase.messaging'
    ].join(' '),
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  }));
  const unsigned = `${header}.${claim}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsigned);
  const sig = signer.sign(sa.private_key).toString('base64')
    .replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${sig}`
    })
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`OAuth token failed: ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

function getDailyVerse(localDate) {
  const verses = JSON.parse(fs.readFileSync('daily-verses.json', 'utf8'));
  const [y, m, d] = localDate.split('-').map(Number);
  const start = Date.UTC(y, 0, 1);
  const curr = Date.UTC(y, m - 1, d);
  const dayOfYear = Math.floor((curr - start) / 86400000);
  return verses[Math.abs(dayOfYear) % verses.length];
}

function getLocalTimeInfo(tzOffsetMinutes) {
  // JS getTimezoneOffset() returns UTC - local in minutes (e.g., IST UTC+5:30 = -330)
  const localMs = Date.now() - (Number(tzOffsetMinutes) || 0) * 60000;
  const local = new Date(localMs);
  const y = local.getUTCFullYear();
  const m = String(local.getUTCMonth() + 1).padStart(2, '0');
  const d = String(local.getUTCDate()).padStart(2, '0');
  const mins = local.getUTCHours() * 60 + local.getUTCMinutes();
  return { localDate: `${y}-${m}-${d}`, nowMins: mins };
}

function parseField(f) {
  if (!f) return undefined;
  if ('stringValue' in f) return f.stringValue;
  if ('booleanValue' in f) return f.booleanValue;
  if ('integerValue' in f) return Number(f.integerValue);
  if ('doubleValue' in f) return Number(f.doubleValue);
  return undefined;
}

async function main() {
  const accessToken = await getAccessToken();
  const baseFs = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;
  const listRes = await fetch(`${baseFs}/push_subscribers?pageSize=500`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  if (!listRes.ok) {
    throw new Error(`Firestore list failed: ${listRes.status} ${await listRes.text()}`);
  }
  const listData = await listRes.json();
  const docs = listData.documents || [];
  let sent = 0, skipped = 0, cleaned = 0;

  for (const docItem of docs) {
    const f = docItem.fields || {};
    const enabled = parseField(f.enabled);
    const token = parseField(f.token);
    const timeStr = parseField(f.time) || '07:00';
    const lang = parseField(f.lang) === 'en' ? 'en' : 'te';
    const tzOffset = parseField(f.tzOffsetMinutes) ?? -330;
    const lastPushDate = parseField(f.lastPushDate) || '';

    if (!enabled || !token) { skipped++; continue; }

    const { localDate, nowMins } = getLocalTimeInfo(tzOffset);
    if (lastPushDate === localDate) { skipped++; continue; }

    const [hh, mm] = String(timeStr).split(':').map((n) => parseInt(n, 10) || 0);
    const targetMins = hh * 60 + mm;
    if (nowMins < targetMins || nowMins > targetMins + 29) { skipped++; continue; }

    const verse = getDailyVerse(localDate);
    const title = lang === 'en' ? '✨ Verse of the Day' : '✨ నేటి వాక్యము';
    const body = lang === 'en'
      ? `${verse.en} — ${verse.refEn}`
      : `${verse.text} — ${verse.ref}`;

    const fcmRes = await fetch(`https://fcm.googleapis.com/v1/projects/${projectId}/messages:send`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: {
          token,
          notification: { title, body },
          data: { title, body, url: './', tag: 'telugu-bible-daily-verse' }
        }
      })
    });

    if (fcmRes.ok) {
      sent++;
      await fetch(`https://firestore.googleapis.com/v1/${docItem.name}?updateMask.fieldPaths=lastPushDate`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ fields: { lastPushDate: { stringValue: localDate } } })
      });
    } else {
      const errText = await fcmRes.text();
      console.warn('FCM send failed:', fcmRes.status, errText);
      if (fcmRes.status === 404 || errText.includes('UNREGISTERED')) {
        await fetch(`https://firestore.googleapis.com/v1/${docItem.name}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        cleaned++;
      }
    }
  }

  console.log(`Done. subscribers=${docs.length}, sent=${sent}, skipped=${skipped}, cleaned=${cleaned}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

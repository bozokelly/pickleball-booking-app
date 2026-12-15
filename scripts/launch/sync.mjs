// Run as one scheduled server process. Never import this module into Next.js.
import { createHash, sign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const project = 'vdhwptzngjguluxcbzsi';
const summary = 0;
const registrations = 2125924750;
const sheet = '1gduaBqI5GwhIUR9uBWMFFW0Wib58cAhw-6dIGJRD7r8';
const tokenUrl = 'https://oauth2.googleapis.com/token';
const base = 'https://sheets.googleapis.com/v4/spreadsheets/' + sheet;
const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');

async function request(url, options) {
  const response = await fetch(url, { ...options, redirect: 'error', signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw Error('HTTP ' + response.status);
  return response;
}

async function authorize(key) {
  const iat = Math.floor(Date.now() / 1000);
  const scope = 'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.metadata.readonly';
  const body = encode({ alg: 'RS256', typ: 'JWT' }) + '.' +
    encode({ iss: key.client_email, scope, aud: tokenUrl, iat, exp: iat + 900 });
  const assertion = body + '.' + sign('RSA-SHA256', Buffer.from(body), key.private_key).toString('base64url');
  const response = await request(tokenUrl, { method: 'POST', body: new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion,
  }) });
  const { access_token } = await response.json();
  if (!access_token) throw Error('Authorization unavailable');
  return { Authorization: 'Bearer ' + access_token };
}

// Pin the intended personal owner without publishing a personal address.
const ownerDigest = '327e84f2e78c7748b59e11556aeab0c91669ebea583782c5193bef76974abaf2';
export function checkAccess(permissions, service, expectedOwner = ownerDigest) {
  if (!Array.isArray(permissions) || permissions.length !== 2 ||
      !permissions.some(p => p.type === 'user' && p.role === 'owner' &&
        typeof p.emailAddress === 'string' &&
        createHash('sha256').update(p.emailAddress.toLowerCase()).digest('hex') === expectedOwner) ||
      !permissions.some(p => p.type === 'user' && p.role === 'writer' && p.emailAddress === service))
    throw Error('Unexpected sharing');
}

export async function collect(load) {
  let total;
  const rows = [];
  const seen = new Set();
  do {
    const page = await load(rows.length);
    total ??= page.count;
    if (!Number.isInteger(total) || total < 0 || total > 10000 || page.count !== total ||
        !Array.isArray(page.data) || (!page.data.length && total !== 0)) throw Error('Incomplete snapshot');
    for (const row of page.data) {
      if (row.source !== 'website' || !row.email || seen.has(row.email) ||
          !['pending','unsubscribed','notified'].includes(row.status)) throw Error('Unexpected row');
      seen.add(row.email);
      rows.push(row);
    }
  } while (rows.length < total);
  if (rows.length !== total) throw Error('Row count changed');
  return rows;
}

const cell = v => ({ userEnteredValue: typeof v === 'number' ? { numberValue: v } : { stringValue: v } });

export function snapshot(rows, at) {
  const data = rows.map(row => {
    const device = { iphone:'iPhone', android:'Android', both:'Both' }[row.device_preference] ?? 'Unknown';
    const withdrawn = row.status === 'unsubscribed';
    const granted = !withdrawn && !!row.launch_consent_at && row.consent_version === 'launch-v1' && device !== 'Unknown';
    const status = withdrawn ? 'Unsubscribed' : row.status === 'notified' ? 'Notified' : granted ? 'Pending' : 'Held';
    const date = Date.parse(row.created_at) / 86400000 + 25569;
    if (!Number.isFinite(date)) throw Error('Invalid date');
    // Explicit stringValue prevents a name or email from executing as a formula.
    return { values: [granted ? row.name : '', granted ? row.email : '', device, date, row.source,
      withdrawn ? 'Withdrawn' : granted ? 'Granted' : 'Unconfirmed', status].map(cell) };
  });
  // A single atomic replacement clears stale rows after withdrawals or removals.
  return {requests:[
    {updateCells:{range:{sheetId:registrations,startRowIndex:5,endRowIndex:10005,startColumnIndex:1,endColumnIndex:8},
      rows:data,fields:'userEnteredValue'}},
    {repeatCell:{range:{sheetId:registrations,startRowIndex:5,endRowIndex:10005,startColumnIndex:4,endColumnIndex:5},
      cell:{userEnteredFormat:{numberFormat:{type:'DATE_TIME',pattern:'dd mmm yyyy hh:mm'}}},
      fields:'userEnteredFormat.numberFormat'}},
    {updateCells:{start:{sheetId:summary,rowIndex:12,columnIndex:2},rows:[{values:[cell(at)]}],fields:'userEnteredValue'}}
  ]};
}

export function prepareGrid(sheets) {
  const matches = (id, name) => sheets.find(s =>
    s.properties.sheetId === id && s.properties.title === name)?.properties.gridProperties;
  const dashboard = matches(summary, 'Summary');
  const grid = matches(registrations, 'Registrations');
  if (!(dashboard?.columnCount >= 3 && dashboard.rowCount >= 13 &&
        grid?.columnCount >= 8 && Number.isInteger(grid.rowCount) && grid.rowCount > 5))
    throw Error('Unexpected dashboard layout');
  // A new native Sheet starts smaller than the bounded replacement range.
  return grid.rowCount >= 10005 ? [] : [
    {appendDimension:{sheetId:registrations,dimension:'ROWS',length:10005-grid.rowCount}}
  ];
}

async function sync() {
  const env = process.env;
  if (env.WAITLIST_REPORT_ENV !== 'production' || !env.WAITLIST_REPORT_SERVICE_ROLE_KEY)
    throw Error('Missing dedicated Production environment');
  const key = JSON.parse(readFileSync(env.GOOGLE_APPLICATION_CREDENTIALS,'utf8'));
  const headers = await authorize(key);
  const permissions = await request('https://www.googleapis.com/drive/v3/files/' + sheet +
    '?fields=permissions(type,role,emailAddress)', {headers});
  checkAccess((await permissions.json()).permissions,key.client_email);
  const metadata = await request(base + '?fields=sheets(properties(sheetId,title,gridProperties(rowCount,columnCount)))', {headers});
  const setup = prepareGrid((await metadata.json()).sheets);
  const at = new Date().toISOString();
  const rows = await collect(async offset => {
    const url = 'https://' + project + '.supabase.co/rest/v1/website_waitlist_signups' +
      '?select=name,email,device_preference,created_at,source,launch_consent_at,consent_version,status' +
      '&source=eq.website&order=created_at.asc,id.asc&limit=500&offset=' + offset;
    const secret = env.WAITLIST_REPORT_SERVICE_ROLE_KEY;
    const response = await request(url,{headers:{apikey:secret,Authorization:'Bearer '+secret,Prefer:'count=exact'}});
    const count = response.headers.get('content-range')?.split('/')[1];
    if (!count || !/^\d+$/.test(count)) throw Error('Missing count');
    return {count:Number(count),data:await response.json()};
  });
  const batch = snapshot(rows,at);
  batch.requests.unshift(...setup);
  await request(base+':batchUpdate',{method:'POST',headers:{...headers,'Content-Type':'application/json'},
    body:JSON.stringify(batch)});
  console.log('Refreshed registrations',rows.length);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  sync().catch(() => { console.error('Launch report failed. Check credentials, access, source and row limit before retry.');process.exitCode=1; });
}

// Kiểm tra public/chess/feed.json trước khi deploy: đúng cấu trúc, link https, ngày hợp lệ.
import { readFileSync } from 'node:fs';

const feed = JSON.parse(readFileSync(new URL('../public/chess/feed.json', import.meta.url), 'utf8'));
const errors = [];
const isDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const isUrl = s => { try { return new URL(s).protocol === 'https:'; } catch { return false; } };
const text = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
const need = (ok, msg) => { if (!ok) errors.push(msg); };

need(isDate(feed.updated), 'updated phải có dạng YYYY-MM-DD');
for (const key of ['news', 'videos', 'sources']) need(Array.isArray(feed[key]), `${key} phải là mảng`);
(feed.news || []).forEach((n, i) => {
  need(text(n.title, 160), `news[${i}].title`);
  need(text(n.summary, 400), `news[${i}].summary`);
  need(text(n.source, 40), `news[${i}].source`);
  need(isDate(n.date), `news[${i}].date`);
  need(isUrl(n.url), `news[${i}].url`);
  need(n.image === undefined || isUrl(n.image), `news[${i}].image phải là link https`);
  need(n.body === undefined || (Array.isArray(n.body) && n.body.length <= 6 && n.body.every(t => text(t, 700))), `news[${i}].body phải là mảng tối đa 6 đoạn`);
});
(feed.videos || []).forEach((v, i) => {
  need(text(v.title, 160), `videos[${i}].title`);
  need(v.note === undefined || text(v.note, 240), `videos[${i}].note`);
  need(v.classic === undefined || /^c\d+$/.test(v.classic), `videos[${i}].classic`);
  need(isUrl(v.url) && /(^|\.)youtube\.com$|^youtu\.be$/.test(new URL(v.url).hostname), `videos[${i}].url phải là link YouTube`);
});
(feed.sources || []).forEach((s, i) => { need(text(s.name, 40), `sources[${i}].name`); need(isUrl(s.url), `sources[${i}].url`); });
need((feed.news || []).length <= 12 && (feed.videos || []).length <= 12, 'tối đa 12 tin và 12 video');

if (errors.length) { console.error('feed.json lỗi:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`feed.json ok: ${feed.news.length} tin, ${feed.videos.length} video, cập nhật ${feed.updated}`);

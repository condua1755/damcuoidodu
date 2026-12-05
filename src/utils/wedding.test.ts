import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCountdown, padTwo } from './countdown';
import { buildIcsContent } from './calendar';
import { buildMonthGrid } from './calendarGrid';
import { buildGoogleMapsEmbedUrl } from './maps';
import { validateRsvp, validateGuestbook } from './validation';

test('calculateCountdown returns exact days, hours, minutes, seconds before wedding', () => {
  const target = '2026-12-19T10:30:00+07:00';
  const targetMs = new Date(target).getTime();
  const nowMs = targetMs - (3 * 86400 + 4 * 3600 + 25 * 60 + 12) * 1000;

  const result = calculateCountdown(target, nowMs);
  assert.equal(result.isPast, false);
  assert.equal(result.days, 3);
  assert.equal(result.hours, 4);
  assert.equal(result.minutes, 25);
  assert.equal(result.seconds, 12);
});

test('calculateCountdown clamps to zero when target date has passed', () => {
  const target = '2025-01-01T10:00:00Z';
  const nowMs = new Date('2026-06-01T10:00:00Z').getTime();
  const result = calculateCountdown(target, nowMs);

  assert.equal(result.isPast, true);
  assert.equal(result.days, 0);
  assert.equal(result.hours, 0);
  assert.equal(result.minutes, 0);
  assert.equal(result.seconds, 0);
  assert.equal(padTwo(5), '05');
});

test('buildMonthGrid builds December 2026 Monday-first grid with 19 and 20 on Sat and Sun', () => {
  const grid = buildMonthGrid(2026, 12);
  // Dec 1, 2026 is Tuesday -> 1 leading empty cell (Mon)
  assert.equal(grid[0].day, null);
  assert.equal(grid[1].day, 1);

  const day19 = grid.find((c) => c.day === 19);
  const day20 = grid.find((c) => c.day === 20);
  assert.ok(day19);
  assert.ok(day20);
  assert.equal(day19.isoDate, '2026-12-19');
  assert.equal(day19.isWeekend, true);
  assert.equal(day20.isoDate, '2026-12-20');
  assert.equal(day20.isWeekend, true);
  assert.equal(grid.length % 7, 0);
});

test('buildIcsContent produces valid VCALENDAR with escaped metadata', () => {
  const ics = buildIcsContent({
    title: 'Lễ Cưới Võ Nguyễn Kim Thư & Đặng Đờ Dư',
    description: 'Lễ Vu Quy 19/12/2026 & Lễ Tân Hôn 20/12/2026.',
    location: 'Tư gia Nhà Gái & Tư gia Nhà Trai',
    startIso: '2026-12-19T10:30:00+07:00',
    endIso: '2026-12-19T14:30:00+07:00',
  });

  assert.match(ics, /^BEGIN:VCALENDAR/);
  assert.match(ics, /BEGIN:VEVENT/);
  assert.match(ics, /SUMMARY:Lễ Cưới Võ Nguyễn Kim Thư & Đặng Đờ Dư/);
  assert.match(ics, /END:VCALENDAR$/);
});

test('validateRsvp rejects missing or invalid fields and accepts valid submissions', () => {
  const invalid = validateRsvp({
    fullName: 'A',
    contact: 'abc',
    attending: 'yes',
    guestCount: 0,
    side: 'groom',
    dietaryNote: '',
    message: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.contact);
  assert.ok(invalid.errors.guestCount);

  const valid = validateRsvp({
    fullName: 'Nguyễn Thảo Vy',
    contact: '0901234567',
    attending: 'yes',
    guestCount: 2,
    side: 'bride',
    dietaryNote: 'Không ăn hải sản',
    message: 'Chúc hai bạn trăm năm hạnh phúc!',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateGuestbook checks required author and message length', () => {
  const invalid = validateGuestbook({ author: '', relation: 'Bạn đại học', message: 'Ok' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.author);
  assert.ok(invalid.errors.message);

  const valid = validateGuestbook({
    author: 'Trần Quốc Bảo',
    relation: 'Đồng nghiệp',
    message: 'Chúc Kim Thư và Đặng Đờ Dư luôn rạng rỡ và viên mãn!',
  });
  assert.equal(valid.valid, true);
});

test('buildGoogleMapsEmbedUrl builds a valid keyless Google Maps embed URL with Vietnamese locale', () => {
  const url = buildGoogleMapsEmbedUrl('Số 48 Đường Lê Lợi, Quận 1, TP. Hồ Chí Minh', 16);
  const parsed = new URL(url);
  assert.equal(parsed.hostname, 'maps.google.com');
  assert.equal(parsed.searchParams.get('output'), 'embed');
  assert.equal(parsed.searchParams.get('hl'), 'vi');
  assert.equal(parsed.searchParams.get('z'), '16');
  assert.equal(parsed.searchParams.get('q'), 'Số 48 Đường Lê Lợi, Quận 1, TP. Hồ Chí Minh');
});

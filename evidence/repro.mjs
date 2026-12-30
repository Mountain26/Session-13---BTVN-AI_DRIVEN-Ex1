import {startServer} from '../tests/server-helper.js';
const s = await startServer();
const post = (b) => s.api('/api/bookings', {method: 'POST', body: JSON.stringify(b)});
const base = {roomId: 1, owner: 'Nam', title: 'T', date: '2031-01-10', startTime: '09:00', endTime: '10:00'};
const cases = [
  ['Ngày quá khứ 2020-01-01', {...base, date: '2020-01-01'}],
  ['Tiêu đề 10000 ký tự', {...base, title: 'x'.repeat(10000), date: '2031-01-11'}],
  ['Owner để trống', {...base, owner: '   '}],
  ['Ngày không tồn tại 2031-02-30', {...base, date: '2031-02-30'}],
  ['Sai dạng ngày 10/01/2031', {...base, date: '10/01/2031'}],
  ['Giờ sai dạng 9:00', {...base, startTime: '9:00'}],
  ['roomId chuỗi "1"', {...base, roomId: '1', date: '2031-01-12'}],
  ['Body null', null],
];
for (const [name, body] of cases) {
  const r = await post(body);
  console.log(`${name} -> ${r.status} ${JSON.stringify(r.body).slice(0, 80)}`);
}
const owners = await s.api('/api/bookings?owner=');
console.log(`GET /api/bookings?owner= -> ${owners.status}, trả ${owners.body.length} lịch (lộ toàn bộ)`);
const c = await s.api('/api/bookings/9999/cancel', {method: 'PATCH'});
console.log(`Huỷ id không tồn tại -> ${c.status}`);
await s.stop();

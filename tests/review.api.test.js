import {after, before, describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {startServer} from './server-helper.js';

describe('Review findings', () => {
  let server;
  before(async () => {
    server = await startServer();
  });
  after(async () => {
    await server.stop();
  });

  it('rejects title or owner longer than 100 characters', async () => {
    const base = {roomId: 1, owner: 'Nam', title: 'Họp', date: '2031-05-01', startTime: '09:00', endTime: '10:00'};
    for (const body of [{...base, title: 'x'.repeat(101)}, {...base, owner: 'y'.repeat(101)}]) {
      const res = await server.api('/api/bookings', {method: 'POST', body: JSON.stringify(body)});
      assert.equal(res.status, 400);
    }
    const ok = await server.api('/api/bookings', {method: 'POST', body: JSON.stringify({...base, title: 'x'.repeat(100)})});
    assert.equal(ok.status, 201);
  });
});

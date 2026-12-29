import test from 'node:test';
import assert from 'node:assert/strict';
import { withBootstrapLock } from './bootstrapGuard.js';

const fakeDb = (locked) => {
    const log = [];
    const client = { query: async (sql) => { log.push(sql.split(' ')[0]); return { rows: [{ locked }] }; }, release: () => log.push('release') };
    return { log, db: { connect: async () => client } };
};

test('the holder of the lock runs the work, then frees it', async () => {
    const { log, db } = fakeDb(true);
    let ran = 0;
    assert.equal(await withBootstrapLock(db, async () => { ran++; }), true);
    assert.equal(ran, 1);
    assert.deepEqual(log, ['BEGIN', 'SET', 'SELECT', 'COMMIT', 'release']);
});

test('a second instance runs nothing', async () => {
    const { db } = fakeDb(false);
    assert.equal(await withBootstrapLock(db, async () => assert.fail('must not run')), false);
});

test('a failing setup still frees the lock', async () => {
    const { log, db } = fakeDb(true);
    await assert.rejects(withBootstrapLock(db, async () => { throw new Error('boom'); }), /boom/);
    assert.deepEqual(log.slice(-2), ['COMMIT', 'release']);
});

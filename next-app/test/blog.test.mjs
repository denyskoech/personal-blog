import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { initializeBlog } from '../src/lib/initialize-blog.mjs';
import { searchPosts } from '../src/lib/search.mjs';

// Provide the same interface as the app's sqlite wrapper, with no disk access.
async function fixture(t) {
  const memory = new DatabaseSync(':memory:');
  t.after(() => memory.close());
  const db = {
    exec: sql => memory.exec(sql),
    get: sql => memory.prepare(sql).get(),
    all: (sql, params = []) => memory.prepare(sql).all(...params),
  };
  await initializeBlog(db);
  return db;
}

test('first run seeds sample notes but no personal messages or comments', async t => {
  const db = await fixture(t);
  assert.equal(db.all('SELECT * FROM posts').length, 3);
  assert.equal(db.all('SELECT * FROM comments').length, 0);
  assert.equal(db.all('SELECT * FROM messages').length, 0);
  assert.equal(db.get('SELECT url FROM social_links').url, 'https://github.com/denyskoech');
});

test('reopening leaves edited settings and a deliberately empty blog alone', async t => {
  const db = await fixture(t);
  db.exec("DELETE FROM posts; UPDATE settings SET value = 'A private draft' WHERE key = 'site_title'");
  await initializeBlog(db);
  assert.equal(db.get("SELECT value FROM settings WHERE key = 'site_title'").value, 'A private draft');
  assert.equal(db.all('SELECT * FROM posts').length, 0);
});

test('search finds a title or a word in the body and keeps newest results first', async t => {
  const db = await fixture(t);
  assert.deepEqual((await searchPosts(db, '  KEYBOARD ')).map(p => p.id), [2, 1]);
  assert.deepEqual((await searchPosts(db, ['a key plays', 'ignored'])).map(p => p.id), [1]);
  assert.deepEqual((await searchPosts(db, '   ')).map(p => p.id), [3, 2, 1]);
  assert.deepEqual(await searchPosts(db, 'absent phrase'), []);
});

test('percent, underscore, exclamation marks and apostrophes match literally', async t => {
  const db = await fixture(t);
  db.exec("INSERT INTO posts (title, content) VALUES ('It''s 50%!', 'test_id')");
  for (const q of ["It's", '%', '_', '50%!', 'test_id']) {
    assert.deepEqual((await searchPosts(db, q)).map(p => p.id), [4]);
  }
});

export function normalizeSearch(value) {
  const first = Array.isArray(value) ? value[0] : value;
  return typeof first === 'string' ? first.trim() : '';
}

export function searchPosts(db, value) {
  const query = normalizeSearch(value);
  if (!query) return db.all('SELECT * FROM posts ORDER BY id DESC');

  // A reader typing 50% is looking for a literal percent sign.
  const pattern = '%' + query.replace(/[!%_]/g, '!$&') + '%';
  return db.all(
    "SELECT * FROM posts WHERE title LIKE ? ESCAPE '!' OR content LIKE ? ESCAPE '!' ORDER BY id DESC",
    [pattern, pattern]
  );
}

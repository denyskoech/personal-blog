// Initialize a new local copy once. Leave existing posts and settings alone.
export async function initializeBlog(db) {
  await db.exec('BEGIN IMMEDIATE');
  try {
    const existing = await db.get("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'posts'");
    await db.exec(`
      CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        tag TEXT,
        date TEXT,
        imageUrl TEXT
      );

      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT
      );

      CREATE TABLE IF NOT EXISTS social_links (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        platform TEXT,
        url TEXT,
        icon TEXT
      );

      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        message TEXT,
        date TEXT
      );

      CREATE TABLE IF NOT EXISTS comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        post_id INTEGER,
        name TEXT,
        content TEXT,
        date TEXT,
        FOREIGN KEY(post_id) REFERENCES posts(id) ON DELETE CASCADE
      );
    `);

    if (!existing) {
      await db.exec(`
        INSERT INTO settings (key, value) VALUES
          ('site_title', 'Dennis | Web development notes'),
          ('hero_title', 'Notes on web development'),
          ('hero_subtitle', 'I’m Dennis, a self-taught web developer. These notes follow small JavaScript features from a user action to the code behind it.'),
          ('about_content', '<p>I’m learning JavaScript through browser exercises and an AI-generated Next.js blog. My current focus is on forms, search and keyboard interaction.</p>'),
          ('color_bg_main', '#0a0a0f'),
          ('color_bg_secondary', '#12121a'),
          ('color_accent_1', '#6366f1'),
          ('color_accent_2', '#ec4899');

        INSERT INTO social_links (platform, url, icon)
          VALUES ('GitHub', 'https://github.com/denyskoech', '');

        INSERT INTO posts (title, content, tag, date, imageUrl) VALUES
          ('What happens when a key plays a sound?',
           '<p>In the keyboard drum kit, a keydown event provides a code. The event handler uses it to find a sound and the corresponding pad.</p><p>Try pressing the same key twice in quick succession. Resetting the audio position before playback lets the second beat start immediately. When the transform transition finishes, the pad loses its highlight.</p>',
           'JavaScript', 'Sample note', ''),
          ('Following a search through the blog',
           '<p>Search for keyboard and look at the URL. The form puts your term in the q parameter. Reloading the page repeats the same search.</p><p>The server passes the term separately from the SQL statement. SQLite looks in the title and content of each post. React renders the matching articles or a way to clear the search.</p>',
           'SQLite', 'Sample note', ''),
          ('When a contact form loses its connection',
           '<p>A request can reach the server even if the response never reaches the browser. The form should explain that it cannot confirm delivery.</p><p>Keeping the draft lets the writer decide whether to try again. A test can simulate a rejected request, check the draft and then return a successful response on the next attempt.</p>',
           'Testing', 'Sample note', '');
      `);
    }
    await db.exec('COMMIT');
  } catch (error) {
    await db.exec('ROLLBACK');
    throw error;
  }
}

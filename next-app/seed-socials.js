const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

async function seed() {
  const db = await open({ filename: './blog.db', driver: sqlite3.Database });
  try {
    const { initializeBlog } = await import('./src/lib/initialize-blog.mjs');
    await initializeBlog(db);
    const url = 'https://github.com/denyskoech';
    await db.run(
      "INSERT INTO social_links (platform, url, icon) SELECT 'GitHub', ?, '' WHERE NOT EXISTS (SELECT 1 FROM social_links WHERE url = ?)",
      [url, url]
    );
  } finally {
    await db.close();
  }
}

seed().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

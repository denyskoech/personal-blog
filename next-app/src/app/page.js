import Link from 'next/link';
import { openDb } from '@/lib/db';
import ImageWithFallback from '@/components/ImageWithFallback';

export default async function Home() {
  const db = await openDb();
  const posts = await db.all('SELECT * FROM posts ORDER BY id DESC LIMIT 3');
  const settings = await db.all('SELECT key, value FROM settings WHERE key IN (?, ?)', ['hero_title', 'hero_subtitle']);
  const hero = Object.fromEntries(settings.map(({ key, value }) => [key, value]));

  return (
    <>
      <section id="home" className="section-padding portfolio">
        <p className="text-micro">Dennis · JavaScript</p>
        <h1 className="text-hero">{hero.hero_title || 'Notes on web development'}</h1>
        <p className="text-body">{hero.hero_subtitle || 'A personal blog about learning to build for the web.'}</p>
        <div className="actions">
          <Link href="/projects" className="btn btn-primary">View projects</Link>
          <Link href="/blog" className="btn btn-secondary">Search notes</Link>
        </div>
      </section>

      <section id="blog" className="portfolio">
        <h2 className="text-h2">Latest notes</h2>
        {posts.length === 0 && <p>No notes have been published yet.</p>}
        <div className="card-grid">
          {posts.map(post => (
            <article className="card" key={post.id}>
              {post.imageUrl?.trim() && (
                <ImageWithFallback src={post.imageUrl} alt="" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              )}
              <p className="text-micro">{post.tag || 'General'} · {post.date}</p>
              <h3 className="text-h3">
                <Link className="source-link" href={`/blog/${post.id}`}>{post.title}</Link>
              </h3>
              <p className="text-body">{post.content.replace(/<[^>]*>/g, ' ').trim().slice(0, 115)}…</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

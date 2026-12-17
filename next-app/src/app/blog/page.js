import Link from 'next/link';
import { openDb } from '@/lib/db';
import { normalizeSearch, searchPosts } from '@/lib/search.mjs';
import ImageWithFallback from '@/components/ImageWithFallback';

export default async function BlogPage({ searchParams }) {
  const query = normalizeSearch((await searchParams)?.q);
  const posts = await searchPosts(await openDb(), query);

  return (
    <section className="section-padding portfolio">
      <h1 className="text-h1">Blog</h1>
      <form className="note-search" action="/blog" method="get" role="search">
        <label htmlFor="note-query">Search titles and article text</label>
        <div className="actions">
          <input key={query} type="search" id="note-query" name="q" defaultValue={query} />
          <button type="submit" className="btn btn-primary">Search</button>
          {query && <Link className="source-link" href="/blog">Clear</Link>}
        </div>
      </form>
      {posts.length === 0 && (
        <p role="status">{query ? `No notes found for “${query}”. Try a different word.` : 'No notes yet.'}</p>
      )}
      <div className="note-list">
        {posts.map(post => (
          <article key={post.id} className="card">
            {post.imageUrl?.trim() && (
              <ImageWithFallback src={post.imageUrl} alt="" style={{ width: '100%', maxHeight: '240px', objectFit: 'cover' }} />
            )}
            <p className="text-micro">{post.tag || 'General'} · {post.date}</p>
            <h2 className="text-h3">
              <Link className="source-link" href={`/blog/${post.id}`}>{post.title}</Link>
            </h2>
            <p className="text-body">{post.content.replace(/<[^>]*>/g, ' ').trim().slice(0, 150)}…</p>
          </article>
        ))}
      </div>
    </section>
  );
}

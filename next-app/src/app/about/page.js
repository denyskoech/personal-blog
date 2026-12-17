import Link from 'next/link';
import { openDb } from '@/lib/db';

export default async function About() {
  const db = await openDb();
  const setting = await db.get('SELECT value FROM settings WHERE key = ?', ['about_content']);

  return (
    <section className="section-padding portfolio">
      <h1 className="text-h1">About Dennis</h1>
      {setting?.value ? (
        <div className="quill-content text-body" dangerouslySetInnerHTML={{ __html: setting.value }} />
      ) : (
        <p>I’m a self-taught web developer learning JavaScript.</p>
      )}
      <div className="actions">
        <Link className="btn btn-primary" href="/projects">Explore the projects</Link>
        <a className="btn btn-secondary" href="https://github.com/denyskoech">GitHub profile</a>
      </div>
    </section>
  );
}

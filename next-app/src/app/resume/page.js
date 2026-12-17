'use client';

import Link from 'next/link';

export default function ResumePage() {
  return (
    <section className="section-padding portfolio">
      <p className="text-micro">Developer profile</p>
      <h1 className="text-hero">Dennis</h1>
      <p>Self-taught web developer focused on JavaScript.</p>
      <a className="source-link" href="https://github.com/denyskoech">github.com/denyskoech</a>
      <h2 className="text-h2">What I’m learning</h2>
      <p className="text-body">
        I’m working on how websites handle everyday interactions. If a form submission
        fails, I want the person using it to know what happened and keep what they typed.
      </p>
      <h2 className="text-h2">Selected work</h2>
      <h3 className="text-h3">Personal blog</h3>
      <p className="text-body">
        An AI-generated learning project where I can trace a search from a React form
        through a Next.js page to SQLite and study how the app handles errors.
      </p>
      <h3 className="text-h3">JavaScript exercises</h3>
      <p className="text-body">
        Keyboard events and audio playback in a drum kit, and array operations
        for calculating totals from a set of sample transactions.
      </p>
      <div className="actions no-print">
        <Link className="btn btn-primary" href="/projects">Explore the projects</Link>
        <button type="button" className="btn btn-secondary" onClick={() => window.print()}>Print profile</button>
      </div>
    </section>
  );
}

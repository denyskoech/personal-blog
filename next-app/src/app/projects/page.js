import Link from 'next/link';

const exercises = [
  {
    title: 'Keyboard drum kit',
    url: 'https://github.com/denyskoech/30-Day-JS/blob/master/Drumkit%2001/script.js',
    detail: 'A keypress plays a sound and highlights its pad. A transition event resets the pad for the next beat.',
  },
  {
    title: 'Bankist account summary',
    url: 'https://github.com/denyskoech/My-code/blob/master/Arrays-Bankist/script.js',
    detail: 'A list of sample transactions becomes a balance, a deposit total and a withdrawal total using JavaScript array methods.',
  },
];

export default function ProjectsPage() {
  return (
    <section className="section-padding portfolio">
      <h1 className="text-h1">Projects</h1>
      <article className="card">
        <p className="text-micro">Learning project · React, Next.js and SQLite</p>
        <h2 className="text-h2">Personal blog</h2>
        <p className="text-body">
          I use this AI-generated app to study how a search moves through a website.
          The form puts the query in the URL, SQLite finds matching posts, and React
          displays the results or explains when there are no matches.
        </p>
        <div className="actions">
          <Link className="btn btn-primary" href="/blog?q=keyboard">Try article search</Link>
          <a className="btn btn-secondary" href="https://github.com/denyskoech/personal-blog/tree/main/next-app">Browse the code</a>
        </div>
      </article>
      <h2 className="text-h2">JavaScript course exercises</h2>
      <div className="card-grid">
        {exercises.map(({ title, url, detail }) => (
          <article className="card" key={url}>
            <h3 className="text-h3">{title}</h3>
            <p className="text-body">{detail}</p>
            <a className="source-link" href={url}>View {title.toLowerCase()} code ↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}

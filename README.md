# Personal blog

A small learning project about **article search and form feedback**. The full app uses Next.js, React and SQLite. The app started as AI-generated code. I use it to study how browser interactions connect to server-side code.

## Try it in a minute

Open [index.html](./index.html) from a local copy in a browser. The preview needs [style.css](./style.css) and [main.js](./main.js) alongside it. No server, login or database is needed.

1. Search for **keyboard**. Two notes should match.
2. Open the drum kit note to see how a keypress triggers audio.
3. Enter **zzzz** to see how an empty result is handled, then clear the search.

The offline preview filters three notes in the browser. The [full application](./next-app) searches the database and keeps the query in the URL.

## Follow a feature

| Question | Where to start |
| --- | --- |
| How does a query become a list of articles? | [Server page](./next-app/src/app/blog/page.js) → [SQLite search](./next-app/src/lib/search.mjs) |
| What if a form loses its connection? | [Contact form](./next-app/src/app/contact/page.js) → [Request handling](./next-app/src/lib/contact.mjs) |
| How does a new copy get sample data? | [Database initialization](./next-app/src/lib/initialize-blog.mjs) |
| How are those behaviors checked? | [Automated tests](./next-app/test) |

## Run locally

Use Node.js 24 and npm. The tests use Node’s built-in test runner, an in-memory SQLite database and simulated responses. They require no package installation.

```sh
cd next-app
npm test
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [the local blog](http://127.0.0.1:3000/blog). The first visit creates a local database with three sample notes. Use fictional details in forms. The admin features are intended for local development. See [setup and limitations](./next-app/README.md) before running the full app.

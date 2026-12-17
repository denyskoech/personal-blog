# Running the Next.js blog

The [repository overview](../README.md) includes the offline preview and a map of the code. This directory contains the full app. Use a local development environment with Node.js 24 and npm.

## Setup

From this directory, run the following commands.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [the homepage](http://127.0.0.1:3000) or [a sample search](http://127.0.0.1:3000/blog?q=keyboard). The server uses a local SQLite file and needs write access to this directory. The sqlite3 dependency uses a native binary.

A new database starts with sample notes and empty inbox and comment tables. Existing content is preserved by the initializer. If you have an older local copy, **back up your database outside the checkout before switching branches or pulling changes**. Local databases and their journal files are excluded from Git.

## Checks

- `npm test` exercises search, SQLite initialization and form responses without a running server or network.
- `npm run lint` checks the source with ESLint.
- `npm run build` checks the Next.js production build.

For a manual check, navigate to the contact form using the keyboard. Use fictional values. Simulate an offline connection after loading the page and submit. The draft should remain visible. Restore the connection and try again. A successful response should clear the fields and display a confirmation.

## Boundaries

Keep the full app on a trusted local machine with sample data. The contact form stores submissions in the local database. It does not send email. The demo admin, editing and data access features need a separate security review before a public deployment. The static preview at the repository root works independently of these features.

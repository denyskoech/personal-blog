import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import { initializeBlog } from './initialize-blog.mjs';

let connection;

async function connect() {
  const db = await open({ filename: './blog.db', driver: sqlite3.Database });
  try {
    await initializeBlog(db);
    return db;
  } catch (error) {
    await db.close();
    throw error;
  }
}

export function openDb() {
  // A page and its layout can request the database at the same time.
  connection ??= connect().catch(error => {
    connection = undefined;
    throw error;
  });
  return connection;
}

import { NextResponse } from 'next/server';
import { openDb } from '@/lib/db';
import { searchPosts } from '@/lib/search.mjs';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const posts = await searchPosts(await openDb(), searchParams.get('q'));
  return NextResponse.json(posts);
}

export async function POST(request) {
  const data = await request.json();
  const db = await openDb();
  const result = await db.run(
    'INSERT INTO posts (title, content, tag, date, imageUrl) VALUES (?, ?, ?, ?, ?)',
    [data.title, data.content, data.tag, data.date, data.imageUrl || '']
  );

  return NextResponse.json({ id: result.lastID, ...data });
}

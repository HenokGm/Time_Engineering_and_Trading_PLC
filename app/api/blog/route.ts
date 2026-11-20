import { NextResponse } from 'next/server';
import { getBlogPosts, saveBlogPost } from '@/lib/db';
import { slugify } from '@/lib/utils';

export async function GET() {
  const posts = getBlogPosts();
  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const id = body.id || `post-${Date.now()}`;
    const slug = body.slug || slugify(body.title);
    const newPost = {
      ...body,
      id,
      slug,
      publishedAt: body.publishedAt || new Date().toISOString(),
      readTime: body.readTime || '5 min read',
    };
    const saved = saveBlogPost(newPost, "Admin User");
    return NextResponse.json(saved, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}


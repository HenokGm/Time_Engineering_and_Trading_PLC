import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getBlogPostBySlug, getBlogPosts } from '@/lib/db';
import { formatDate } from '@/lib/utils';
import { ArrowLeft, Clock, User, Tag, Share2, BookOpen } from 'lucide-react';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: `${post.title} | VoltPulse Technical Resources`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const allPosts = getBlogPosts();
  const otherPosts = allPosts.filter(p => p.id !== post.id).slice(0, 2);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-800 mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Technical Resources</span>
        </Link>

        <article className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">
          {/* Cover Header */}
          <div className="aspect-[21/9] relative bg-gray-100">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-600 text-white inline-block">
                {post.category}
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                {post.title}
              </h1>
            </div>
          </div>

          <div className="p-6 sm:p-10 space-y-6">
            {/* Meta */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-b border-gray-100 text-xs text-gray-500">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 font-medium text-gray-700">
                  <User className="w-4 h-4 text-sky-600" />
                  {post.author}
                </span>
                <span>•</span>
                <span>{formatDate(post.publishedAt)}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
              </div>

              {post.tags && post.tags.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  {post.tags.map((tag, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[11px] font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Content */}
            <div
              className="prose prose-sm sm:prose max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </article>

        {/* Read Next Section */}
        {otherPosts.length > 0 && (
          <div className="mt-12 space-y-6">
            <h3 className="text-xl font-bold text-gray-900">Recommended Engineering Articles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {otherPosts.map((op) => (
                <Link
                  key={op.id}
                  href={`/blog/${op.slug}`}
                  className="bg-white p-5 rounded-2xl border border-gray-200 hover:border-sky-300 hover:shadow-md transition-all flex gap-4 items-center"
                >
                  <img src={op.coverImage} alt={op.title} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-sky-600 uppercase">{op.category}</span>
                    <h4 className="font-bold text-gray-900 text-sm line-clamp-2 mt-0.5">{op.title}</h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


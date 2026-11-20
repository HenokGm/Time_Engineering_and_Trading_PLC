import React from 'react';
import Link from 'next/link';
import { getBlogPosts } from '@/lib/db';
import { formatDate } from '@/lib/utils';
import { ArrowRight, BookOpen, Clock, Tag } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function BlogListingPage() {
  const posts = getBlogPosts();

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
            Technical Bulletins & Standards
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Electrical Engineering Technical Resources
          </h1>
          <p className="text-sm text-gray-600 mt-2">
            In-depth guides on AWG to metric conversions, Class H vs 200°C insulation chemistry, dielectric testing procedures, and transformer total cost of ownership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:border-sky-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="aspect-video relative overflow-hidden bg-gray-100">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-md text-xs font-bold bg-slate-900/80 text-white backdrop-blur-sm">
                  {post.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-2">
                    <span>{formatDate(post.publishedAt)}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="text-lg font-bold text-gray-900 hover:text-sky-600 transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-xs text-gray-600 mt-2.5 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 mt-4 flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-medium truncate max-w-[150px]">{post.author}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-extrabold text-sky-600 hover:text-sky-800 flex items-center gap-1"
                  >
                    <span>Read Whitepaper</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}


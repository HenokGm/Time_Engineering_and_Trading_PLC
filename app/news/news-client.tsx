'use client';

import React, { useState } from 'react';
import { BlogPost } from '@/lib/types';
import { 
  Newspaper, 
  Calendar, 
  Clock, 
  Pin, 
  Search, 
  ArrowRight, 
  Tag, 
  Sparkles, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import Link from 'next/link';

interface NewsClientProps {
  initialPosts: BlogPost[];
}

export function NewsClient({ initialPosts }: NewsClientProps) {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalPost, setActiveModalPost] = useState<BlogPost | null>(null);

  const categories = ['All', ...Array.from(new Set(posts.map(p => p.category)))];

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags?.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const pinnedPost = posts.find(p => p.isPinned) || posts[0];

  return (
    <div className="bg-[#FFFFFF] min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-50 text-[#FA8D00] border border-orange-200 text-xs font-bold uppercase tracking-wider mb-3">
            <Newspaper className="w-3.5 h-3.5 text-[#FA8D00]" />
            <span>Time Engineering PLC Media & Technical Press</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            News, Announcements & Technical Bulletins
          </h1>
          <p className="text-sm text-slate-600 mt-3">
            Stay updated with our latest industrial electrical innovations, factory expansions, IEC standards certifications, and project deliveries.
          </p>
        </div>

        {/* PINNED ANNOUNCEMENT BANNER */}
        {pinnedPost && (
          <div className="mb-14 rounded-3xl bg-orange-50/60 border-2 border-orange-200 p-6 sm:p-10 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#FA8D00] text-white text-[10px] font-black uppercase px-4 py-1 rounded-bl-2xl flex items-center gap-1.5 shadow-xs">
              <Pin className="w-3 h-3 fill-white" />
              <span>Featured Announcement</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="px-2.5 py-0.5 rounded-full font-bold bg-[#FA8D00] text-white text-[11px]">
                    {pinnedPost.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{new Date(pinnedPost.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{pinnedPost.readTime}</span>
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                  {pinnedPost.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {pinnedPost.excerpt}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setActiveModalPost(pinnedPost)}
                    className="px-5 py-2.5 rounded-2xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md transition flex items-center gap-2"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-bold text-xs shadow-xs transition"
                  >
                    Contact Engineering Desk
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-md border-2 border-white bg-slate-200">
                  <img
                    src={pinnedPost.coverImage}
                    alt={pinnedPost.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#FA8D00] text-white shadow-md'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search engineering news, standards..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#FA8D00]"
            />
          </div>
        </div>

        {/* News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {post.isAnnouncement && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-[#FA8D00] text-white shadow-sm">
                      Announcement
                    </span>
                  )}
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#FA8D00] transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-100 mt-4">
                <span className="text-[11px] font-semibold text-slate-400">
                  By {post.author.split(',')[0]}
                </span>
                <button
                  onClick={() => setActiveModalPost(post)}
                  className="text-xs font-bold text-[#FA8D00] hover:text-[#DD6800] flex items-center gap-1 transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-16 text-slate-500 text-xs">
            No news or announcements matching your search criteria.
          </div>
        )}

      </div>

      {/* ARTICLE FULL MODAL */}
      {activeModalPost && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-[#FA8D00]">
                {activeModalPost.category}
              </span>
              <button
                onClick={() => setActiveModalPost(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <h2 className="text-2xl font-black text-slate-900 leading-tight">
              {activeModalPost.title}
            </h2>

            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span>{new Date(activeModalPost.publishedAt).toLocaleDateString('en-US', { dateStyle: 'full' })}</span>
              <span>•</span>
              <span>{activeModalPost.author}</span>
            </div>

            <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100">
              <img
                src={activeModalPost.coverImage}
                alt={activeModalPost.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className="prose prose-sm max-w-none text-slate-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: activeModalPost.content }}
            />

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              <Link
                href="/rfq"
                className="px-5 py-2.5 rounded-2xl bg-orange-50 text-[#FA8D00] border border-orange-200 font-bold text-xs hover:bg-orange-100 transition"
              >
                Request Quotation
              </Link>
              <button
                onClick={() => setActiveModalPost(null)}
                className="px-6 py-2.5 rounded-2xl bg-[#FA8D00] text-white font-bold text-xs hover:bg-[#DD6800] transition"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default NewsClient;

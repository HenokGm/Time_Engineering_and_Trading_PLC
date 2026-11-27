'use client';

import React, { useState, useEffect } from 'react';
import { BlogPost } from '@/lib/types';
import { Newspaper, Plus, Trash2, Edit2, Pin, Bell, ExternalLink, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function AdminNewsPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Corporate Announcements');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80');
  const [author, setAuthor] = useState('Board of Directors');
  const [isAnnouncement, setIsAnnouncement] = useState(true);
  const [isPinned, setIsPinned] = useState(false);
  const [readTime, setReadTime] = useState('3 min read');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const loadPosts = () => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSlug('');
    setExcerpt('');
    setContent('');
    setCategory('Corporate Announcements');
    setIsAnnouncement(true);
    setIsPinned(false);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!editingId) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
    }
  };

  const handleEdit = (p: BlogPost) => {
    setEditingId(p.id);
    setTitle(p.title);
    setSlug(p.slug);
    setExcerpt(p.excerpt);
    setContent(p.content);
    setCategory(p.category);
    setCoverImage(p.coverImage);
    setAuthor(p.author);
    setIsAnnouncement(!!p.isAnnouncement);
    setIsPinned(!!p.isPinned);
    setReadTime(p.readTime || '3 min read');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      id: editingId || `post-${Date.now()}`,
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      excerpt,
      content,
      category,
      coverImage,
      author,
      isAnnouncement,
      isPinned,
      readTime,
      tags: [category, isAnnouncement ? 'Announcement' : 'News'],
      publishedAt: new Date().toISOString(),
    };

    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch('/api/blog', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        resetForm();
        loadPosts();
      }
    } catch (err) {
      console.error(err);
      alert('Failed to save announcement');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this news post?')) return;
    try {
      const res = await fetch(`/api/blog?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        loadPosts();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-1">
            Corporate Communications
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            News & Announcements Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Publish facility expansion announcements, technical milestones, and industrial product releases.
          </p>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          <span>News & announcement article saved successfully!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Container (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-[#FA8D00]" />
              <span>{editingId ? 'Edit Article' : 'Publish New Notice'}</span>
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-slate-500 hover:text-slate-900 underline"
              >
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={e => handleTitleChange(e.target.value)}
                placeholder="e.g. Factory Expansion: New Magnet Wire Drawing Line"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">URL Slug</label>
              <input
                type="text"
                value={slug}
                onChange={e => setSlug(e.target.value)}
                placeholder="factory-expansion-wire-drawing-line"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs"
                >
                  <option value="Corporate Announcements">Corporate Announcements</option>
                  <option value="Press Releases">Press Releases</option>
                  <option value="Product Updates">Product Updates</option>
                  <option value="Technical Standards">Technical Standards</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Author</label>
                <input
                  type="text"
                  value={author}
                  onChange={e => setAuthor(e.target.value)}
                  placeholder="Board of Directors"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Summary / Excerpt *</label>
              <textarea
                required
                rows={2}
                value={excerpt}
                onChange={e => setExcerpt(e.target.value)}
                placeholder="Brief summary displayed on cards and search results..."
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Full HTML Content *</label>
              <textarea
                required
                rows={5}
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="<p>Detailed body copy...</p>"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Cover Image URL</label>
              <input
                type="text"
                value={coverImage}
                onChange={e => setCoverImage(e.target.value)}
                placeholder="https://..."
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs"
              />
            </div>

            <div className="flex flex-col gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnnouncement}
                  onChange={e => setIsAnnouncement(e.target.checked)}
                  className="rounded border-slate-200 bg-white text-amber-500"
                />
                <span className="text-slate-700 font-semibold">Flag as Formal Announcement</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPinned}
                  onChange={e => setIsPinned(e.target.checked)}
                  className="rounded border-slate-200 bg-white text-amber-500"
                />
                <span className="text-slate-700 font-semibold">Pin to Top as Featured Banner</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{editingId ? 'Update Notice' : 'Publish Notice'}</span>
            </button>
          </form>
        </div>

        {/* Existing Articles Table (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Published Articles ({posts.length})</h2>
            <Link
              href="/news"
              target="_blank"
              className="text-xs text-[#FA8D00] hover:underline inline-flex items-center gap-1"
            >
              <span>Preview Live Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {posts.map(p => (
              <div
                key={p.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-slate-200 transition flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{p.title}</span>
                    {p.isPinned && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-100 text-[#FA8D00] border border-orange-200 flex items-center gap-1">
                        <Pin className="w-2.5 h-2.5 fill-[#FA8D00]" />
                        <span>Pinned</span>
                      </span>
                    )}
                    {p.isAnnouncement && !p.isPinned && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-[#FA8D00] border border-orange-200">
                        Notice
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-1">{p.excerpt}</p>
                  <div className="text-[11px] text-slate-500 flex items-center gap-3 pt-1">
                    <span>{p.category}</span>
                    <span>•</span>
                    <span>{new Date(p.publishedAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(p)}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                    title="Edit"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


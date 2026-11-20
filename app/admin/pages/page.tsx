'use client';

import React, { useState, useEffect } from 'react';
import { CMSPage } from '@/lib/types';
import { FileText, Plus, Trash2, Edit, Save, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function AdminCMSPages() {
  const [pages, setPages] = useState<CMSPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPage, setEditingPage] = useState<CMSPage | null>(null);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');

  const loadPages = () => {
    fetch('/api/pages')
      .then(res => res.json())
      .then(data => {
        setPages(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadPages();
  }, []);

  const startEdit = (p: CMSPage) => {
    setEditingPage(p);
    setTitle(p.title);
    setSlug(p.slug);
    setContent(p.content);
    setMetaTitle(p.metaTitle || p.title);
    setMetaDescription(p.metaDescription || '');
  };

  const resetForm = () => {
    setEditingPage(null);
    setTitle('');
    setSlug('');
    setContent('');
    setMetaTitle('');
    setMetaDescription('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      id: editingPage?.id || `page-${Date.now()}`,
      title,
      slug: slug || title.toLowerCase().replace(/\s+/g, '-'),
      content,
      metaTitle,
      metaDescription,
      status: 'published',
      publishedAt: editingPage?.publishedAt || new Date().toISOString(),
    };

    try {
      const res = await fetch('/api/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        resetForm();
        loadPages();
        alert('CMS Page saved successfully!');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-1">
          Content Management
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          CMS Pages & Static Content Blocks
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage corporate pages: About Us, Engineering Services, Case Studies, Terms of Sale, and FAQ.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor Left (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center justify-between">
            <span>{editingPage ? `Editing: ${editingPage.title}` : 'Create New CMS Page'}</span>
            {editingPage && (
              <button onClick={resetForm} className="text-xs text-slate-500 hover:text-slate-900">Cancel</button>
            )}
          </h2>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Page Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Terms of Sale"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">URL Slug *</label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="terms"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-mono focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Page Content (HTML Supported) *</label>
              <textarea
                rows={10}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-mono focus:outline-none focus:border-[#FA8D00] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{editingPage ? 'Save Changes' : 'Create Page'}</span>
            </button>
          </form>
        </div>

        {/* Existing Pages List Right (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">Published Pages ({pages.length})</h2>

          <div className="space-y-2.5">
            {pages.map((p) => (
              <div
                key={p.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 hover:border-slate-200 transition-colors"
              >
                <div>
                  <h3 className="font-bold text-slate-900 text-xs">{p.title}</h3>
                  <div className="text-[10px] text-slate-500 font-mono">/{p.slug}</div>
                </div>

                <div className="flex items-center gap-1">
                  <Link
                    href={`/pages/${p.slug}`}
                    target="_blank"
                    className="p-1.5 text-slate-500 hover:text-slate-900"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    onClick={() => startEdit(p)}
                    className="p-1.5 text-[#FA8D00] hover:text-[#DD6800]"
                  >
                    <Edit className="w-3.5 h-3.5" />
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


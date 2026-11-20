'use client';

import React, { useState, useEffect } from 'react';
import { Category } from '@/lib/types';
import { FolderTree, Plus, Trash2, Edit, Save, X, Check, Zap, Layers } from 'lucide-react';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [icon, setIcon] = useState('Zap');
  const [displayMode, setDisplayMode] = useState<'grid' | 'table' | 'detailed' | 'compact'>('grid');

  const loadCategories = () => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => {
        setCategories(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setSlug('');
    setDescription('');
    setImage('');
    setIcon('Zap');
    setDisplayMode('grid');
  };

  const startEdit = (cat: Category) => {
    setEditingId(cat.id);
    setName(cat.name);
    setSlug(cat.slug);
    setDescription(cat.description);
    setImage(cat.image);
    setIcon(cat.icon || 'Zap');
    setDisplayMode(cat.displayMode || 'grid');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      id: editingId || `cat-${Date.now()}`,
      name,
      slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
      description,
      image: image || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
      icon,
      displayMode,
      order: 1,
      featured: true,
      seo: { metaTitle: name, metaDescription: description },
    };

    try {
      const url = editingId ? `/api/categories/${editingId}` : '/api/categories';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        resetForm();
        loadCategories();
      }
    } catch (err) {
      console.error(err);
      alert('Failed to save category');
    }
  };

  const handleDelete = async (id: string, catName: string) => {
    if (!confirm(`Delete category "${catName}"?`)) return;
    try {
      const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setCategories(prev => prev.filter(c => c.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold text-sky-400 uppercase tracking-wider block mb-1">
          Catalog Architecture
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Categories & Subcategory Tree
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Define category hierarchies, default catalog display modes, and SEO parameters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Left (5 cols) */}
        <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center justify-between">
            <span>{editingId ? 'Edit Category' : 'Create New Category'}</span>
            {editingId && (
              <button onClick={resetForm} className="text-xs text-slate-400 hover:text-white">Cancel</button>
            )}
          </h2>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="text-slate-300 font-bold block mb-1">Category Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Magnet & Winding Wire"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="text-slate-300 font-bold block mb-1">Slug (URL)</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="magnet-winding-wire"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs font-mono focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="text-slate-300 font-bold block mb-1">Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="High-temperature enameled copper and aluminum wires..."
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="text-slate-300 font-bold block mb-1">Image URL</label>
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-300 font-bold block mb-1">Icon</label>
                <select
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                >
                  <option value="Zap">Zap (Wire & Coils)</option>
                  <option value="Cable">Cable (Power Lines)</option>
                  <option value="Layers">Layers (Transformers)</option>
                  <option value="Cpu">Cpu (Motors & Drives)</option>
                  <option value="ShieldAlert">Shield (Switchgear)</option>
                  <option value="Droplets">Droplets (Submersible)</option>
                  <option value="Wrench">Wrench (Testing Tools)</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-bold block mb-1">Default View</label>
                <select
                  value={displayMode}
                  onChange={(e) => setDisplayMode(e.target.value as any)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                >
                  <option value="grid">Grid (Cards)</option>
                  <option value="table">Table (Tech Specs)</option>
                  <option value="detailed">Detailed Specs</option>
                  <option value="compact">Compact List</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{editingId ? 'Update Category' : 'Create Category'}</span>
            </button>
          </form>
        </div>

        {/* Categories List Right (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white">Current Electrical Categories ({categories.length})</h2>

          <div className="space-y-3">
            {categories.map((cat) => (
              <div 
                key={cat.id}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img src={cat.image} alt={cat.name} className="w-12 h-12 rounded-lg object-cover border border-slate-800" />
                  <div>
                    <h3 className="font-bold text-white text-sm">{cat.name}</h3>
                    <div className="text-[11px] text-slate-400 font-mono">slug: /{cat.slug} • mode: {cat.displayMode || 'grid'}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => startEdit(cat)}
                    className="p-1.5 text-sky-400 hover:text-sky-300 hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(cat.id, cat.name)}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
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


'use client';

import React, { useState, useEffect } from 'react';
import { MenuItem } from '@/lib/types';
import { Menu as MenuIcon, Plus, Trash2, ArrowUp, ArrowDown, Save, Check } from 'lucide-react';

export default function AdminMenusPage() {
  const [location, setLocation] = useState<'header' | 'footer' | 'mobile'>('header');
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // New item input
  const [newLabel, setNewLabel] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newBadge, setNewBadge] = useState('');

  const loadMenu = (loc: 'header' | 'footer' | 'mobile') => {
    setLoading(true);
    fetch(`/api/menus?location=${loc}`)
      .then(res => res.json())
      .then(data => {
        setItems(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadMenu(location);
  }, [location]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel || !newUrl) return;

    const newItem: MenuItem = {
      id: `m-${Date.now()}`,
      menuLocation: location,
      label: newLabel,
      url: newUrl,
      badge: newBadge || undefined,
      order: items.length + 1,
    };

    setItems([...items, newItem]);
    setNewLabel('');
    setNewUrl('');
    setNewBadge('');
  };

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const moveItem = (index: number, dir: 'up' | 'down') => {
    const target = dir === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= items.length) return;
    const list = [...items];
    const temp = list[index];
    list[index] = list[target];
    list[target] = temp;
    list.forEach((item, idx) => { item.order = idx + 1; });
    setItems(list);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/menus', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ location, items }),
      });
      if (res.ok) {
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 2500);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to save menu');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-1">
            Site Navigation
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Multi-Level Menu Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure header navigation, footer link columns, and mobile drawer items.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
        >
          {savedSuccess ? <Check className="w-4 h-4 text-emerald-700" /> : <Save className="w-4 h-4" />}
          <span>{saving ? 'Saving...' : 'Save Navigation'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 space-x-2 text-xs font-bold">
        {(['header', 'footer', 'mobile'] as const).map((loc) => (
          <button
            key={loc}
            onClick={() => setLocation(loc)}
            className={`py-2.5 px-4 rounded-xl uppercase tracking-wider transition-colors ${
              location === loc ? 'bg-[#FA8D00] text-white' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {loc} Navigation
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Menu Items Order List (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-base font-bold text-slate-900 capitalize">{location} Menu Items ({items.length})</h2>

          <div className="space-y-2">
            {loading ? (
              <div className="p-8 text-center text-slate-500 text-xs">Loading menu items...</div>
            ) : items.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs">No menu items defined for this location.</div>
            ) : (
              items.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col gap-1 text-slate-500">
                      <button
                        onClick={() => moveItem(idx, 'up')}
                        disabled={idx === 0}
                        className="hover:text-slate-900 disabled:opacity-20"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => moveItem(idx, 'down')}
                        disabled={idx === items.length - 1}
                        className="hover:text-slate-900 disabled:opacity-20"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div>
                      <div className="font-bold text-slate-900 flex items-center gap-2">
                        <span>{item.label}</span>
                        {item.badge && (
                          <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-orange-50 text-[#FA8D00]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono">{item.url}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Add Link Form (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-base font-bold text-slate-900">Add New Link to {location}</h2>

          <form onSubmit={handleAddItem} className="space-y-4 text-xs">
            <div>
              <label className="text-slate-700 font-bold block mb-1">Navigation Label *</label>
              <input
                type="text"
                required
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder="e.g. Products or Services"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">URL Target *</label>
              <input
                type="text"
                required
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="e.g. /products or /contact"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-mono focus:outline-none focus:border-[#FA8D00] focus:bg-white"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Badge Text (Optional)</label>
              <input
                type="text"
                value={newBadge}
                onChange={(e) => setNewBadge(e.target.value)}
                placeholder="e.g. New or Catalog"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add to {location} Menu</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}


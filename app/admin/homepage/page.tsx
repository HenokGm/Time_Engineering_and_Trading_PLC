'use client';

import React, { useState, useEffect } from 'react';
import { HomePageSection } from '@/lib/types';
import { 
  Layers, 
  ArrowUp, 
  ArrowDown, 
  Eye, 
  EyeOff, 
  Save, 
  Check, 
  ExternalLink, 
  Edit3 
} from 'lucide-react';
import Link from 'next/link';

export default function AdminHomepageBuilderPage() {
  const [sections, setSections] = useState<HomePageSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/homepage/sections')
      .then(res => res.json())
      .then(data => {
        setSections(data);
        setLoading(false);
      });
  }, []);

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sections.length) return;

    const updated = [...sections];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    // update order numbers
    updated.forEach((s, idx) => {
      s.order = idx + 1;
    });

    setSections(updated);
  };

  const toggleSection = (id: string) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  const handleTitleChange = (id: string, newTitle: string) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, title: newTitle } : s));
  };

  const handleSubtitleChange = (id: string, newSubtitle: string) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, subtitle: newSubtitle } : s));
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/homepage/sections', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sections),
      });
      if (res.ok) {
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 2500);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to save homepage layout.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-1">
            Section Architecture
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Homepage Modular Block Builder
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Drag, reorder, enable/disable, and edit titles for all homepage dynamic sections.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 border border-slate-200 font-semibold text-xs flex items-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Home</span>
          </Link>
          <button
            onClick={handleSaveAll}
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md shadow-orange-500/20 transition-all flex items-center gap-2"
          >
            {savedSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" />
                <span>Layout Saved!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Save Block Layout'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>Homepage sections order and visibility updated in real-time.</span>
        </div>
      )}

      {/* Sections List */}
      <div className="space-y-3">
        {loading ? (
          <div className="p-8 text-center text-slate-500 text-xs">Loading homepage blocks...</div>
        ) : (
          sections.map((section, idx) => (
            <div
              key={section.id}
              className={`p-5 rounded-2xl border transition-all ${
                section.enabled
                  ? 'bg-white border-slate-200 hover:border-slate-200'
                  : 'bg-slate-50 border-slate-200 opacity-60'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col gap-1 text-slate-500">
                    <button
                      onClick={() => moveSection(idx, 'up')}
                      disabled={idx === 0}
                      className="p-1 hover:text-slate-900 disabled:opacity-30"
                      title="Move Up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveSection(idx, 'down')}
                      disabled={idx === sections.length - 1}
                      className="p-1 hover:text-slate-900 disabled:opacity-30"
                      title="Move Down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-200 text-slate-500 font-mono text-xs flex items-center justify-center font-bold">
                    {section.order}
                  </span>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-[#FA8D00] uppercase font-bold px-2 py-0.5 rounded bg-orange-50 border border-orange-200">
                        {section.type}
                      </span>
                      <h3 className="font-bold text-slate-900 text-sm">{section.title}</h3>
                    </div>
                    {section.subtitle && (
                      <p className="text-xs text-slate-500 mt-0.5">{section.subtitle}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center">
                  <button
                    onClick={() => setEditingSectionId(editingSectionId === section.id ? null : section.id)}
                    className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center gap-1.5"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#FA8D00]" />
                    <span>{editingSectionId === section.id ? 'Close' : 'Configure'}</span>
                  </button>

                  <button
                    onClick={() => toggleSection(section.id)}
                    className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                      section.enabled
                        ? 'bg-emerald-50 text-emerald-400 border border-emerald-200'
                        : 'bg-slate-100 text-slate-500 border border-slate-200'
                    }`}
                    title={section.enabled ? "Disable this block" : "Enable this block"}
                  >
                    {section.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Inline Editor Drawer */}
              {editingSectionId === section.id && (
                <div className="mt-4 pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-slate-500 font-bold block mb-1">Section Display Title</label>
                    <input
                      type="text"
                      value={section.title}
                      onChange={(e) => handleTitleChange(section.id, e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-500 font-bold block mb-1">Subtitle / Engineering Description</label>
                    <input
                      type="text"
                      value={section.subtitle || ''}
                      onChange={(e) => handleSubtitleChange(section.id, e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    />
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}


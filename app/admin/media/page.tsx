'use client';

import React, { useState } from 'react';
import { Image as ImageIcon, Copy, Check, ExternalLink, Plus } from 'lucide-react';

const initialMediaList = [
  { id: '1', title: 'Class H Enameled Copper Magnet Wire Spools', url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80', category: 'Winding Wire' },
  { id: '2', title: 'Submersible Pump Water-Proof Winding Wire', url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80', category: 'Submersible Wire' },
  { id: '3', title: '0.6/1kV 4-Core XLPE SWA Armored Power Cable', url: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80', category: 'Power Cables' },
  { id: '4', title: '1000kVA Cast Resin Dry-Type Distribution Transformer', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80', category: 'Transformers' },
  { id: '5', title: 'IE4 Super-Premium Three-Phase Induction Motor', url: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80', category: 'Motors' },
  { id: '6', title: '3200A Air Circuit Breaker Switchgear Unit', url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80', category: 'Switchgear' },
  { id: '7', title: '5kV Digital Insulation Resistance Megohmmeter', url: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80', category: 'Testing Tools' },
];

export default function AdminMediaPage() {
  const [media, setMedia] = useState(initialMediaList);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const copyUrl = (id: string, url: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl) return;
    setMedia([
      {
        id: `m-${Date.now()}`,
        title: newTitle || 'Industrial Electrical Media Asset',
        url: newUrl,
        category: 'General',
      },
      ...media,
    ]);
    setNewTitle('');
    setNewUrl('');
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-1">
          Asset Repository
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Media Library & Technical Imagery
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          High-resolution photography of copper magnet wires, armored cables, switchgear, and motors.
        </p>
      </div>

      {/* Upload/Add Form */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h2 className="text-sm font-bold text-slate-900 mb-3">Add External Asset / Image Link</h2>
        <form onSubmit={handleAddMedia} className="flex flex-col sm:flex-row gap-3 text-xs">
          <input
            type="text"
            placeholder="Image Title / Subject"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
          />
          <input
            type="text"
            required
            placeholder="HTTPS Image URL..."
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
          />
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Asset</span>
          </button>
        </form>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {media.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:border-slate-200 transition-all"
          >
            <div className="aspect-video relative bg-slate-50 overflow-hidden">
              <img src={item.url} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-bold bg-white/80 text-slate-900 backdrop-blur-sm">
                {item.category}
              </span>
            </div>
            <div className="p-4 space-y-2">
              <h3 className="font-bold text-slate-900 text-xs line-clamp-1">{item.title}</h3>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200">
                <button
                  onClick={() => copyUrl(item.id, item.url)}
                  className="text-xs text-[#FA8D00] hover:text-[#DD6800] font-semibold flex items-center gap-1"
                >
                  {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === item.id ? 'Copied URL!' : 'Copy URL'}</span>
                </button>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-900"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


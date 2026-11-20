'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CompanyLocation } from '@/lib/types';
import { MapPin, Plus, Trash2, Edit2, Navigation, CheckCircle, ExternalLink, Globe } from 'lucide-react';

export default function AdminLocationsPage() {
  const [locations, setLocations] = useState<CompanyLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Addis Ababa');
  const [country, setCountry] = useState('Ethiopia');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [workingHours, setWorkingHours] = useState('Monday - Friday: 8:00 AM - 5:00 PM | Saturday: 8:00 AM - 12:30 PM');
  const [isHeadquarters, setIsHeadquarters] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const loadLocations = () => {
    fetch('/api/locations')
      .then(res => res.json())
      .then(data => {
        setLocations(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadLocations();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setAddress('');
    setCity('Addis Ababa');
    setCountry('Ethiopia');
    setLatitude('');
    setLongitude('');
    setPhone('');
    setEmail('');
    setWorkingHours('Monday - Friday: 8:00 AM - 5:00 PM | Saturday: 8:00 AM - 12:30 PM');
    setIsHeadquarters(false);
  };

  const handleEdit = (loc: CompanyLocation) => {
    setEditingId(loc.id);
    setName(loc.name);
    setAddress(loc.address);
    setCity(loc.city);
    setCountry(loc.country);
    setLatitude(loc.latitude.toString());
    setLongitude(loc.longitude.toString());
    setPhone(loc.phone || '');
    setEmail(loc.email || '');
    setWorkingHours(loc.workingHours || '');
    setIsHeadquarters(loc.isHeadquarters);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !address || !latitude || !longitude) {
      alert('Please fill name, address, latitude, and longitude');
      return;
    }

    const payload = {
      id: editingId || undefined,
      name,
      address,
      city,
      country,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      phone,
      email,
      workingHours,
      isHeadquarters,
    };

    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch('/api/locations', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        resetForm();
        loadLocations();
      }
    } catch (err) {
      console.error(err);
      alert('Failed to save branch location');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this branch location?')) return;
    try {
      const res = await fetch(`/api/locations?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        loadLocations();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            Physical Presence & Geolocation
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Branch & Office Locations Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Add company headquarters and branch locations. Visitors can view exact spots on maps and get directions from their current location.
          </p>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          <span>Location saved successfully!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Container (5 cols) */}
        <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>{editingId ? 'Edit Branch Location' : 'Add New Branch / Office'}</span>
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-slate-400 hover:text-white underline"
              >
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Branch / Office Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Fana Sacco Headquarters & Central Branch"
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Physical Address *</label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="e.g. Bole Sub-City, Africa Avenue, Mega Building, 5th Floor"
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder="Addis Ababa"
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Country</label>
                <input
                  type="text"
                  value={country}
                  onChange={e => setCountry(e.target.value)}
                  placeholder="Ethiopia"
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs"
                />
              </div>
            </div>

            {/* Coordinates */}
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
                GPS Coordinates (For Maps & Directions)
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1">Latitude *</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={latitude}
                    onChange={e => setLatitude(e.target.value)}
                    placeholder="9.0084"
                    className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-white font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1">Longitude *</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={longitude}
                    onChange={e => setLongitude(e.target.value)}
                    placeholder="38.7844"
                    className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-white font-mono text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+251 11 662 5555"
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="branch@fanasacco.com"
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Working Hours</label>
              <input
                type="text"
                value={workingHours}
                onChange={e => setWorkingHours(e.target.value)}
                placeholder="Mon - Fri: 8:00 AM - 5:00 PM"
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white text-xs"
              />
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={isHeadquarters}
                onChange={e => setIsHeadquarters(e.target.checked)}
                className="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-amber-400"
              />
              <span className="text-slate-300 font-semibold">Mark as Corporate Headquarters (Primary)</span>
            </label>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#001F58] hover:bg-[#00153D] text-[#ECAA32] border border-[#ECAA32]/40 font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{editingId ? 'Update Location' : 'Save Location'}</span>
            </button>
          </form>
        </div>

        {/* Existing Locations Table (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Configured Locations ({locations.length})</h2>
            <Link
              href="/contact"
              target="_blank"
              className="text-xs text-amber-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Preview on Contact Us</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {locations.map(loc => (
              <div
                key={loc.id}
                className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{loc.name}</span>
                      {loc.isHeadquarters && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                          HQ
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{loc.address}, {loc.city}</div>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => handleEdit(loc)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                      title="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(loc.id)}
                      className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400 pt-1 border-t border-slate-800/60 font-mono">
                  <span>GPS: {loc.latitude.toFixed(4)}, {loc.longitude.toFixed(4)}</span>
                  {loc.phone && <span>Tel: {loc.phone}</span>}
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${loc.latitude},${loc.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-400 hover:underline flex items-center gap-1 font-sans font-medium"
                  >
                    <span>View Map</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

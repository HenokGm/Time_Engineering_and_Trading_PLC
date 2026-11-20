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
  const [workingHours, setWorkingHours] = useState('Monday - Friday: 08:00 AM - 05:30 PM | Saturday: 08:30 AM - 01:00 PM');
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
    setWorkingHours('Monday - Friday: 08:00 AM - 05:30 PM | Saturday: 08:30 AM - 01:00 PM');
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
    <div className="space-y-6 text-slate-900 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-1">
            Physical Presence & Interactive Map
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Branch & Office Locations Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure company branches and coordinates. Website visitors can view exact pins on maps and get directions.
          </p>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>Location saved successfully!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Container (5 cols) - Light Mode */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FA8D00]" />
              <span>{editingId ? 'Edit Branch Location' : 'Add New Branch / Office'}</span>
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
              <label className="block text-slate-700 font-bold mb-1">Branch / Office Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Time Engineering and Trading PLC - HQ"
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-[#FA8D00] focus:border-[#FA8D00]"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Physical Address *</label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="e.g. Ethio-China Friendship Road, Meskel Flower Area"
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-[#FA8D00] focus:border-[#FA8D00]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-bold mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder="Addis Ababa"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">Country</label>
                <input
                  type="text"
                  value={country}
                  onChange={e => setCountry(e.target.value)}
                  placeholder="Ethiopia"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs"
                />
              </div>
            </div>

            {/* Coordinates */}
            <div className="p-3.5 rounded-xl bg-orange-50/60 border border-orange-200 space-y-2">
              <span className="text-[11px] font-bold text-[#FA8D00] uppercase tracking-wider block">
                GPS Coordinates (For Live Map Pin & Directions)
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 text-[11px] font-semibold mb-1">Latitude *</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={latitude}
                    onChange={e => setLatitude(e.target.value)}
                    placeholder="9.0022"
                    className="w-full p-2 bg-white border border-slate-300 rounded-lg text-slate-900 font-mono text-xs focus:ring-1 focus:ring-[#FA8D00]"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 text-[11px] font-semibold mb-1">Longitude *</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={longitude}
                    onChange={e => setLongitude(e.target.value)}
                    placeholder="38.7675"
                    className="w-full p-2 bg-white border border-slate-300 rounded-lg text-slate-900 font-mono text-xs focus:ring-1 focus:ring-[#FA8D00]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+251 114 424570"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="info@timeengineeringplc.com"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Working Hours</label>
              <input
                type="text"
                value={workingHours}
                onChange={e => setWorkingHours(e.target.value)}
                placeholder="Mon - Fri: 8:00 AM - 5:30 PM"
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs"
              />
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={isHeadquarters}
                onChange={e => setIsHeadquarters(e.target.checked)}
                className="rounded border-slate-300 text-[#FA8D00] focus:ring-[#FA8D00]"
              />
              <span className="text-slate-800 font-bold text-xs">Mark as Corporate Headquarters (Primary)</span>
            </label>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{editingId ? 'Update Location' : 'Save Location'}</span>
            </button>
          </form>
        </div>

        {/* Existing Locations Table (7 cols) - Light Mode */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Configured Locations ({locations.length})</h2>
            <Link
              href="/contact"
              target="_blank"
              className="text-xs text-[#FA8D00] font-bold hover:underline inline-flex items-center gap-1"
            >
              <span>Preview on Contact Us</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {locations.map(loc => (
              <div
                key={loc.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">{loc.name}</span>
                      {loc.isHeadquarters && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-100 text-orange-800 border border-orange-200">
                          HQ
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">{loc.address}, {loc.city}</div>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => handleEdit(loc)}
                      className="p-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs"
                      title="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(loc.id)}
                      className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600 pt-1 border-t border-slate-200/80 font-mono">
                  <span>GPS: {loc.latitude.toFixed(4)}, {loc.longitude.toFixed(4)}</span>
                  {loc.phone && <span>Tel: {loc.phone}</span>}
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${loc.latitude},${loc.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FA8D00] hover:underline flex items-center gap-1 font-sans font-bold"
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

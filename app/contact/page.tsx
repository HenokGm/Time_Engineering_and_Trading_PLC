'use client';

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Navigation, 
  ExternalLink, 
  Compass, 
  Layers,
  Settings2,
  Plus,
  X,
  Crosshair,
  Copy,
  Check
} from 'lucide-react';
import { CompanyLocation } from '@/lib/types';
import Link from 'next/link';

export default function ContactPage() {
  const [locations, setLocations] = useState<CompanyLocation[]>([]);
  const [selectedLocId, setSelectedLocId] = useState<string>('');
  const [loadingLocations, setLoadingLocations] = useState(true);
  const [mapEngine, setMapEngine] = useState<'osm' | 'google'>('osm');

  // Inline Location Adding Section states
  const [showAddSection, setShowAddSection] = useState(false);
  const [newLocName, setNewLocName] = useState('');
  const [newLocAddress, setNewLocAddress] = useState('');
  const [newLocCity, setNewLocCity] = useState('Addis Ababa');
  const [newLocCountry, setNewLocCountry] = useState('Ethiopia');
  const [newLocLat, setNewLocLat] = useState('9.0022');
  const [newLocLng, setNewLocLng] = useState('38.7675');
  const [newLocPhone, setNewLocPhone] = useState('+251 114 424570');
  const [newLocEmail, setNewLocEmail] = useState('info@timeengineeringplc.com');
  const [newLocIsHq, setNewLocIsHq] = useState(false);
  const [savingLoc, setSavingLoc] = useState(false);
  const [locAddedSuccess, setLocAddedSuccess] = useState(false);

  // Directions state
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [manualStart, setManualStart] = useState('');
  const [showManualPrompt, setShowManualPrompt] = useState(false);
  const [copiedGps, setCopiedGps] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('Heavy Machinery & Equipment Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Default Time Engineering and Trading PLC coordinates
  const defaultHqLocation: CompanyLocation = {
    id: 'loc-hq',
    name: 'Time Engineering and Trading PLC - Corporate Headquarters',
    isHeadquarters: true,
    address: 'Ethio-China Friendship Road, Meskel Flower Area, Commercial Center 3rd Floor',
    city: 'Addis Ababa',
    country: 'Ethiopia',
    latitude: 9.0022,
    longitude: 38.7675,
    phone: '+251 114 424570',
    email: 'info@timeengineeringplc.com',
    workingHours: 'Monday - Friday: 08:00 AM - 05:30 PM | Saturday: 08:30 AM - 01:00 PM',
  };

  const loadLocations = () => {
    fetch('/api/locations')
      .then(res => res.json())
      .then((data: CompanyLocation[]) => {
        if (data && data.length > 0) {
          setLocations(data);
          if (!selectedLocId) {
            const hq = data.find(l => l.isHeadquarters) || data[0];
            setSelectedLocId(hq.id);
          }
        } else {
          setLocations([defaultHqLocation]);
          setSelectedLocId('loc-hq');
        }
        setLoadingLocations(false);
      })
      .catch(() => {
        setLocations([defaultHqLocation]);
        setSelectedLocId('loc-hq');
        setLoadingLocations(false);
      });
  };

  useEffect(() => {
    loadLocations();
  }, []);

  const selectedLocation = locations.find(l => l.id === selectedLocId) || locations[0] || defaultHqLocation;

  // Button 1: Simply see location on map
  const handleSeeOnMap = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${selectedLocation.latitude},${selectedLocation.longitude}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Button 2: Create direction path from visitor's location to company location
  const handleGetDirections = () => {
    if (!navigator.geolocation) {
      setShowManualPrompt(true);
      return;
    }

    setDetectingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setDetectingLocation(false);
        const { latitude: userLat, longitude: userLng } = position.coords;
        const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${selectedLocation.latitude},${selectedLocation.longitude}`;
        window.open(directionsUrl, '_blank', 'noopener,noreferrer');
      },
      (error) => {
        setDetectingLocation(false);
        console.warn('Geolocation denied or timed out:', error.message);
        setShowManualPrompt(true);
      },
      { timeout: 8000, enableHighAccuracy: true }
    );
  };

  const handleManualDirectionsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualStart.trim()) return;
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(manualStart.trim())}&destination=${selectedLocation.latitude},${selectedLocation.longitude}`;
    window.open(directionsUrl, '_blank', 'noopener,noreferrer');
    setShowManualPrompt(false);
  };

  // Detect GPS for Add Location Form
  const handleAutoFillGps = () => {
    if (!navigator.geolocation) {
      alert('Geolocation not supported by browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setNewLocLat(pos.coords.latitude.toFixed(6));
        setNewLocLng(pos.coords.longitude.toFixed(6));
      },
      () => {
        alert('Could not detect GPS coordinates. Please enter manually.');
      }
    );
  };

  // Submit New Location Section
  const handleAddLocationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLocName || !newLocAddress || !newLocLat || !newLocLng) {
      alert('Please fill out Location Name, Address, and Coordinates.');
      return;
    }

    setSavingLoc(true);
    const newLocation: CompanyLocation = {
      id: `loc-${Date.now()}`,
      name: newLocName,
      address: newLocAddress,
      city: newLocCity,
      country: newLocCountry,
      latitude: parseFloat(newLocLat),
      longitude: parseFloat(newLocLng),
      phone: newLocPhone,
      email: newLocEmail,
      workingHours: 'Monday - Friday: 08:00 AM - 05:30 PM | Saturday: 08:30 AM - 01:00 PM',
      isHeadquarters: newLocIsHq,
    };

    try {
      const res = await fetch('/api/locations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLocation),
      });

      if (res.ok) {
        setLocations(prev => [newLocation, ...prev]);
        setSelectedLocId(newLocation.id);
        setLocAddedSuccess(true);
        setTimeout(() => setLocAddedSuccess(false), 4000);
        setShowAddSection(false);
        // Reset form
        setNewLocName('');
        setNewLocAddress('');
      } else {
        alert('Failed to save location.');
      }
    } catch (err) {
      console.error(err);
      // Fallback: update state locally
      setLocations(prev => [newLocation, ...prev]);
      setSelectedLocId(newLocation.id);
      setShowAddSection(false);
    } finally {
      setSavingLoc(false);
    }
  };

  // Copy GPS
  const handleCopyGps = () => {
    navigator.clipboard.writeText(`${selectedLocation.latitude}, ${selectedLocation.longitude}`);
    setCopiedGps(true);
    setTimeout(() => setCopiedGps(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          customerName: name,
          email,
          phone,
          company,
          message: `[Branch: ${selectedLocation.name}] [Subject: ${subject}] ${message}`,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to send contact message.');
    } finally {
      setLoading(false);
    }
  };

  // Map URLs with live pins
  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${selectedLocation.longitude - 0.008}%2C${selectedLocation.latitude - 0.006}%2C${selectedLocation.longitude + 0.008}%2C${selectedLocation.latitude + 0.006}&layer=mapnik&marker=${selectedLocation.latitude}%2C${selectedLocation.longitude}`;
  const googleEmbedUrl = `https://maps.google.com/maps?q=${selectedLocation.latitude},${selectedLocation.longitude}&z=16&output=embed`;

  return (
    <div className="bg-slate-50 min-h-screen py-12 text-slate-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-[#FA8D00] text-xs font-bold uppercase tracking-wider mb-3 border border-orange-200">
            <MapPin className="w-3.5 h-3.5 text-[#FA8D00]" />
            <span>Time Engineering & Trading PLC Official Locations</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Contact & Headquarters
          </h1>
          <p className="text-sm text-slate-600 mt-3">
            Visit our corporate headquarters, heavy machinery workshops, or contact our engineering specialists directly.
          </p>
        </div>

        {/* Branch Locations Tab Selector + Location Adding Section */}
        <div className="mb-8 bg-white p-4 sm:p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                Company Facilities & Map Pins:
              </span>
              <p className="text-xs text-slate-500">
                Select a facility below to view live coordinates, open in map, or get directions from your current GPS location.
              </p>
            </div>
            
            <div className="flex items-center gap-2 self-start sm:self-auto">
              {/* Location Adding Section Trigger Button */}
              <button
                onClick={() => setShowAddSection(!showAddSection)}
                className="text-xs font-bold text-white bg-[#FA8D00] hover:bg-[#DD6800] px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 shadow-sm"
              >
                {showAddSection ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{showAddSection ? 'Close Location Form' : '+ Add / Pin Location'}</span>
              </button>

              <Link
                href="/admin/locations"
                className="text-xs font-bold text-slate-700 hover:text-slate-900 inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-xl border border-slate-200 shadow-xs"
              >
                <Settings2 className="w-3.5 h-3.5 text-[#FA8D00]" />
                <span className="hidden sm:inline">Admin Manager</span>
              </Link>
            </div>
          </div>

          {locAddedSuccess && (
            <div className="mb-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Location registered successfully and pinned to the live map!</span>
            </div>
          )}

          {/* Collapsible Location Adding Section */}
          {showAddSection && (
            <form onSubmit={handleAddLocationSubmit} className="mb-6 p-5 rounded-2xl bg-orange-50/60 border border-orange-200/80 space-y-4">
              <div className="flex items-center justify-between border-b border-orange-200/80 pb-2.5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FA8D00]" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Add New Company Location or Branch Pin
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleAutoFillGps}
                  className="px-2.5 py-1 bg-white hover:bg-orange-100 text-[#FA8D00] border border-orange-300 rounded-lg text-[11px] font-bold flex items-center gap-1 transition"
                >
                  <Crosshair className="w-3 h-3" />
                  <span>Use My Current GPS Position</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Facility Name *</label>
                  <input
                    type="text"
                    required
                    value={newLocName}
                    onChange={(e) => setNewLocName(e.target.value)}
                    placeholder="e.g. Piassa Machinery Branch"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00]"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Street Address *</label>
                  <input
                    type="text"
                    required
                    value={newLocAddress}
                    onChange={(e) => setNewLocAddress(e.target.value)}
                    placeholder="e.g. Churchill Avenue, Near Cathedral"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00]"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Latitude Coordinate *</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={newLocLat}
                    onChange={(e) => setNewLocLat(e.target.value)}
                    placeholder="9.0320"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 font-mono text-xs focus:outline-none focus:border-[#FA8D00]"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Longitude Coordinate *</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={newLocLng}
                    onChange={(e) => setNewLocLng(e.target.value)}
                    placeholder="38.7510"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 font-mono text-xs focus:outline-none focus:border-[#FA8D00]"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={newLocPhone}
                    onChange={(e) => setNewLocPhone(e.target.value)}
                    placeholder="+251 114 424570"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00]"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Email Address</label>
                  <input
                    type="email"
                    value={newLocEmail}
                    onChange={(e) => setNewLocEmail(e.target.value)}
                    placeholder="branch@timeengineeringplc.com"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00]"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">City / Region</label>
                  <input
                    type="text"
                    value={newLocCity}
                    onChange={(e) => setNewLocCity(e.target.value)}
                    placeholder="Addis Ababa"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00]"
                  />
                </div>

                <div className="flex items-end gap-2">
                  <button
                    type="submit"
                    disabled={savingLoc}
                    className="w-full py-2 px-4 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{savingLoc ? 'Saving...' : 'Pin & Save Facility'}</span>
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Facility Location Pills */}
          <div className="flex flex-wrap gap-2.5">
            {locations.map((loc) => {
              const isSelected = loc.id === selectedLocId;
              return (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocId(loc.id)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#FA8D00] text-white shadow-md scale-[1.02]'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{loc.name}</span>
                  {loc.isHeadquarters && (
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${
                      isSelected ? 'bg-white text-[#FA8D00]' : 'bg-[#FA8D00] text-white'
                    }`}>
                      HQ
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Coordinates & Map Left (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {selectedLocation.name}
                  </h2>
                  <span className="text-xs text-slate-500">
                    {selectedLocation.city}, {selectedLocation.country}
                  </span>
                </div>
                {selectedLocation.isHeadquarters && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-orange-100 text-[#FA8D00] border border-orange-200">
                    Main Headquarters
                  </span>
                )}
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-2xl bg-orange-50 text-[#FA8D00] flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Facility Address</div>
                    <div>{selectedLocation.address}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-slate-100 text-slate-700 flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#FA8D00]" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Telephone / Fax</div>
                    <a href={`tel:${selectedLocation.phone}`} className="text-[#FA8D00] font-bold hover:underline">
                      {selectedLocation.phone || '+251 114 424570'}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-orange-50 text-[#FA8D00] flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Corporate Email</div>
                    <a href={`mailto:${selectedLocation.email}`} className="text-[#FA8D00] font-bold hover:underline">
                      {selectedLocation.email || 'info@timeengineeringplc.com'}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-slate-100 text-slate-700 flex-shrink-0">
                    <Clock className="w-5 h-5 text-[#FA8D00]" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Working Hours</div>
                    <div>{selectedLocation.workingHours || 'Monday - Friday: 08:00 AM - 05:30 PM | Saturday: 08:30 AM - 01:00 PM'}</div>
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS: 1. See on Map & 2. Create Direction Path */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Interactive Navigation Actions:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Button 1: Simply see location on map */}
                  <button
                    onClick={handleSeeOnMap}
                    className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-300 hover:border-[#FA8D00] font-black text-xs shadow-sm transition flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4 text-[#FA8D00]" />
                    <span>See Location on Map</span>
                  </button>

                  {/* Button 2: Create direction path from visitor's location */}
                  <button
                    onClick={handleGetDirections}
                    disabled={detectingLocation}
                    className="w-full py-3.5 px-4 rounded-2xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-black text-xs shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {detectingLocation ? (
                      <span className="animate-pulse">Acquiring GPS...</span>
                    ) : (
                      <>
                        <Navigation className="w-4 h-4 fill-white" />
                        <span>Create Direction Path</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Fallback prompt if user location is disabled */}
                {showManualPrompt && (
                  <form onSubmit={handleManualDirectionsSubmit} className="p-3.5 rounded-2xl bg-orange-50 border border-orange-200 space-y-2 mt-2">
                    <div className="text-xs text-slate-800 font-semibold flex items-center gap-1.5">
                      <Compass className="w-4 h-4 text-[#FA8D00]" />
                      <span>Enter your starting address for turn-by-turn route:</span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={manualStart}
                        onChange={(e) => setManualStart(e.target.value)}
                        placeholder="e.g. Bole Medhanialem or Mexico Square, Addis Ababa"
                        className="flex-1 px-3 py-2 rounded-xl border border-orange-300 text-xs bg-white text-slate-900 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#FA8D00] text-white text-xs font-bold rounded-xl shadow-xs"
                      >
                        Navigate
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Embedded Live Map Display (OpenStreetMap / Google Maps) */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm relative">
              <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 font-bold text-slate-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Live Map View (Pin Active at {selectedLocation.latitude.toFixed(4)}, {selectedLocation.longitude.toFixed(4)})</span>
                </div>
                <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-200 text-[11px]">
                  <button
                    onClick={() => setMapEngine('osm')}
                    className={`px-2.5 py-1 rounded font-bold transition ${
                      mapEngine === 'osm' ? 'bg-[#FA8D00] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    OpenStreetMap
                  </button>
                  <button
                    onClick={() => setMapEngine('google')}
                    className={`px-2.5 py-1 rounded font-bold transition ${
                      mapEngine === 'google' ? 'bg-[#FA8D00] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Google Maps
                  </button>
                </div>
              </div>

              <div className="h-84 w-full relative bg-slate-100">
                <iframe
                  title={`${selectedLocation.name} Live Map`}
                  src={mapEngine === 'osm' ? osmUrl : googleEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="p-3.5 bg-white border-t border-slate-200 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <span className="font-bold text-slate-900">{selectedLocation.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 font-mono text-[11px]">
                    GPS: {selectedLocation.latitude.toFixed(6)}, {selectedLocation.longitude.toFixed(6)}
                  </span>
                  <button
                    onClick={handleCopyGps}
                    className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-bold flex items-center gap-1 transition"
                    title="Copy coordinates"
                  >
                    {copiedGps ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedGps ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Right (6 cols) */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-2">
                Send Us an Engineering Inquiry
              </h2>
              <p className="text-xs text-slate-500 mb-6">
                Our sales engineers and technical team respond to RFQs within 2 business hours.
              </p>

              {submitted ? (
                <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-3xl text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="text-lg font-bold text-emerald-950">Inquiry Received Successfully</h3>
                  <p className="text-xs text-emerald-800">
                    Thank you, {name}. Your message has been routed to the {selectedLocation.name} technical desk. Our engineer will contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-700 font-bold block mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ermias Tsigabu"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="text-slate-700 font-bold block mb-1">Company / Organization</label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Ethiopian Electric Power"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-700 font-bold block mb-1">Corporate Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organization.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="text-slate-700 font-bold block mb-1">Direct Telephone / Mobile</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+251 911 234567"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-700 font-bold block mb-1">Inquiry Subject</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    >
                      <option value="Heavy Machinery & Equipment Inquiry">Heavy Machinery & Equipment Inquiry</option>
                      <option value="Electrical Distribution & Transformer Request">Electrical Distribution & Transformer Request</option>
                      <option value="Industrial Spare Parts & Wires">Industrial Spare Parts & Wires</option>
                      <option value="Maintenance Workshop & Engineering Services">Maintenance Workshop & Engineering Services</option>
                      <option value="Official Tender & Commercial Quotation">Official Tender & Commercial Quotation</option>
                      <option value="General Management Inquiry">General Management Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-700 font-bold block mb-1">Specifications & Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please specify machinery models, voltage ratings, required quantities, or tender deadlines..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md shadow-orange-500/20 transition flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {loading ? (
                      <span>Dispatching Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Engineering Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

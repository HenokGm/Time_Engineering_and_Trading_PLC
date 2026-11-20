'use client';

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  Navigation, 
  ExternalLink, 
  Building2, 
  Compass, 
  AlertCircle,
  PlusCircle
} from 'lucide-react';
import { CompanyLocation } from '@/lib/types';
import Link from 'next/link';

export default function ContactPage() {
  const [locations, setLocations] = useState<CompanyLocation[]>([]);
  const [selectedLocId, setSelectedLocId] = useState<string>('');
  const [loadingLocations, setLoadingLocations] = useState(true);

  // Directions state
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [manualStart, setManualStart] = useState('');
  const [showManualPrompt, setShowManualPrompt] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/locations')
      .then(res => res.json())
      .then((data: CompanyLocation[]) => {
        setLocations(data);
        if (data.length > 0) {
          const hq = data.find(l => l.isHeadquarters) || data[0];
          setSelectedLocId(hq.id);
        }
        setLoadingLocations(false);
      })
      .catch(() => {
        setLoadingLocations(false);
      });
  }, []);

  const selectedLocation = locations.find(l => l.id === selectedLocId) || locations[0] || {
    id: 'loc-default',
    name: 'Fana Sacco Corporate Headquarters',
    isHeadquarters: true,
    address: 'Bole Sub-City, Africa Avenue, Mega Building, 5th Floor',
    city: 'Addis Ababa',
    country: 'Ethiopia',
    latitude: 9.0084,
    longitude: 38.7844,
    phone: '+251 11 662 5555',
    email: 'hq@fanasacco.com',
    workingHours: 'Monday - Friday: 08:00 AM - 05:00 PM | Saturday: 08:00 AM - 12:30 PM',
  };

  // Button 1: See Location on Map
  const handleSeeOnMap = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${selectedLocation.latitude},${selectedLocation.longitude}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Button 2: Get Directions from Visitor's Location
  const handleGetDirections = () => {
    setGeoError(null);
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
        console.warn('Geolocation failed or denied:', error.message);
        setShowManualPrompt(true);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleManualDirectionsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualStart.trim()) return;
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(manualStart.trim())}&destination=${selectedLocation.latitude},${selectedLocation.longitude}`;
    window.open(directionsUrl, '_blank', 'noopener,noreferrer');
    setShowManualPrompt(false);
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

  return (
    <div className="bg-[#FFFFFF] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#ECAA32] uppercase tracking-wider block mb-2">
            Member Support & Cooperative Branches
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-[#001F58] tracking-tight">
            Connect With Fana Sacco
          </h1>
          <p className="text-sm text-slate-600 mt-3">
            Visit any of our 80+ branches nationwide, schedule an in-person advisory meeting, or reach our dedicated digital member helpdesk.
          </p>
        </div>

        {/* Branch Locations Tab Selector */}
        <div className="mb-10 bg-[#FDF7EB] p-4 sm:p-6 rounded-3xl border border-amber-200/60 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <span className="text-xs font-bold text-[#001F58] uppercase tracking-wider block">
                Select Branch Location:
              </span>
              <p className="text-xs text-slate-600">
                Click a branch to view on map and calculate driving or walking directions.
              </p>
            </div>
            <Link
              href="/admin/locations"
              className="text-xs font-bold text-[#001F58] hover:text-amber-700 inline-flex items-center gap-1.5 self-start sm:self-auto bg-white px-3 py-1.5 rounded-xl border border-amber-200 shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#ECAA32]" />
              <span>Add / Manage Branches</span>
            </Link>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {locations.map((loc) => {
              const isSelected = loc.id === selectedLocId;
              return (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocId(loc.id)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#001F58] text-[#ECAA32] shadow-md border border-[#ECAA32]/40 scale-[1.02]'
                      : 'bg-white text-slate-700 hover:bg-white/80 border border-slate-200'
                  }`}
                >
                  <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-[#ECAA32]' : 'text-slate-400'}`} />
                  <span>{loc.name}</span>
                  {loc.isHeadquarters && (
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-amber-400/20 text-amber-600">
                      HQ
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Coordinates & Map Left (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#001F58]">
                    {selectedLocation.name}
                  </h2>
                  <span className="text-xs text-slate-500">
                    {selectedLocation.city}, {selectedLocation.country}
                  </span>
                </div>
                {selectedLocation.isHeadquarters && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#E7F4FC] text-[#001F58] border border-sky-200">
                    Corporate HQ
                  </span>
                )}
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-2xl bg-[#E7F4FC] text-[#001F58] flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#001F58]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#001F58]">Address</div>
                    <div>{selectedLocation.address}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-[#FDF7EB] text-[#ECAA32] flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#ECAA32]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#001F58]">Direct Line</div>
                    <a href={`tel:${selectedLocation.phone}`} className="text-[#001F58] font-semibold hover:underline">
                      {selectedLocation.phone || '+251 11 662 5555'}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-[#E7F4FC] text-[#001F58] flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#001F58]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#001F58]">Email Inquiries</div>
                    <a href={`mailto:${selectedLocation.email}`} className="text-[#001F58] font-semibold hover:underline">
                      {selectedLocation.email || 'contact@fanasacco.com'}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-[#FDF7EB] text-[#ECAA32] flex-shrink-0">
                    <Clock className="w-5 h-5 text-[#ECAA32]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#001F58]">Working Hours</div>
                    <div>{selectedLocation.workingHours || 'Monday - Friday: 08:00 AM - 05:00 PM'}</div>
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS (Requirement 3: See Location on Map + Directions from visitor's location) */}
              <div className="pt-2 border-t border-slate-100 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* Button 1: Simply see location on map */}
                  <button
                    onClick={handleSeeOnMap}
                    className="w-full py-3 px-4 rounded-2xl bg-[#001F58] hover:bg-[#00153D] text-[#ECAA32] border border-[#ECAA32]/40 font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>See on Map</span>
                  </button>

                  {/* Button 2: Create direction path from visitor's location */}
                  <button
                    onClick={handleGetDirections}
                    disabled={detectingLocation}
                    className="w-full py-3 px-4 rounded-2xl bg-[#ECAA32] hover:bg-amber-500 text-[#001F58] font-bold text-xs shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {detectingLocation ? (
                      <span className="animate-pulse">Finding GPS...</span>
                    ) : (
                      <>
                        <Navigation className="w-4 h-4 fill-[#001F58]" />
                        <span>Get Directions</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Fallback prompt if user location is disabled */}
                {showManualPrompt && (
                  <form onSubmit={handleManualDirectionsSubmit} className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-2 mt-2">
                    <div className="text-xs text-amber-900 font-semibold flex items-center gap-1.5">
                      <Compass className="w-4 h-4 text-amber-600" />
                      <span>Enter starting point for directions:</span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={manualStart}
                        onChange={(e) => setManualStart(e.target.value)}
                        placeholder="e.g. Bole Medhanialem, Addis Ababa"
                        className="flex-1 px-3 py-1.5 rounded-xl border border-amber-300 text-xs bg-white text-slate-800 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-[#001F58] text-[#ECAA32] text-xs font-bold rounded-xl"
                      >
                        Route
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Embedded Live Map Display */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm h-72 relative">
              <iframe
                title={`${selectedLocation.name} Map`}
                src={`https://maps.google.com/maps?q=${selectedLocation.latitude},${selectedLocation.longitude}&z=15&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur-sm p-2 rounded-xl border border-slate-200 text-[11px] flex items-center justify-between shadow-xs">
                <span className="font-semibold text-[#001F58] truncate">{selectedLocation.name}</span>
                <span className="text-slate-500 text-[10px] font-mono flex-shrink-0">
                  {selectedLocation.latitude.toFixed(4)}, {selectedLocation.longitude.toFixed(4)}
                </span>
              </div>
            </div>
          </div>

          {/* Contact Form Right (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
              <h2 className="text-2xl font-black text-[#001F58] tracking-tight mb-2">
                Send Us a Message
              </h2>
              <p className="text-xs text-slate-500 mb-6">
                Our cooperative advisory and member services desk responds within two business hours.
              </p>

              {submitted ? (
                <div className="p-8 bg-[#E7F4FC] border border-sky-200 rounded-3xl text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#001F58] mx-auto" />
                  <h3 className="text-lg font-bold text-[#001F58]">Message Received Successfully</h3>
                  <p className="text-xs text-slate-700">
                    Thank you, {name}. Your inquiry has been routed to the {selectedLocation.name} desk. A representative will reach out via email shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Selamawit Bekele"
                        className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#001F58]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="selam@example.com"
                        className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#001F58]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+251 91 123 4567"
                        className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#001F58]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Inquiry Topic</label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#001F58] bg-white"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Savings Accounts">Savings & High-Yield Accounts</option>
                        <option value="Loan & Equipment Financing">Machinery & Equipment Loan</option>
                        <option value="Mobile App Support">Mobile App & Digital Banking</option>
                        <option value="Branch Visit Appointment">Schedule In-Person Advisory</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Message Details *</label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please specify your inquiry or how we can assist you..."
                      className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#001F58]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 px-6 rounded-2xl bg-[#001F58] hover:bg-[#00153D] text-[#ECAA32] border border-[#ECAA32]/40 font-bold text-xs shadow-md transition flex items-center justify-center gap-2 group disabled:opacity-50"
                  >
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    <span>{loading ? 'Delivering...' : 'Submit Message'}</span>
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

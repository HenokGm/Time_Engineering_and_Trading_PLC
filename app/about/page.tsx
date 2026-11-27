import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getTeamMembers, getSettings } from '@/lib/db';
import { Mail, Phone, Globe, ShieldCheck, Award, Users, Building, ArrowRight, Zap, CheckCircle2, Clock, Wrench } from 'lucide-react';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About Us | Time Engineering PLC',
  description: 'Learn about Time Engineering PLC, Ethiopia’s leading supplier of industrial electrical systems, magnet wire, power cables, transformers, and heavy machinery trading since 1994.',
};

export default function AboutPage() {
  const settings = getSettings();
  const teamMembers = getTeamMembers();

  const ceo = teamMembers.find(m => m.isTopLeader) || teamMembers[0];
  const executives = teamMembers.filter(m => !m.isTopLeader);

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-slate-900 font-sans">
      
      {/* SECTION 1: OUR STORY WITH IMAGE, VISION, MISSION, GOAL */}
      <section className="py-12 md:py-20 bg-orange-50/40 border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Story + Vision/Mission/Goal Cards (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-[#FA8D00] text-xs font-bold uppercase tracking-wider mb-3 border border-orange-200">
                  <Wrench className="w-3.5 h-3.5 text-[#FA8D00]" />
                  <span>Industrial Electrical Systems & Machinery</span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6">
                  Our Story
                </h1>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Established in Addis Ababa, <strong>Time Engineering PLC</strong> has grown into Ethiopia&apos;s leading engineering and trading partner for industrial manufacturers, electrical utilities, and heavy infrastructure projects. We specialize in the importation, distribution, and assembly of certified electrical conductors, Class H magnet winding wire, low and medium-voltage power cables, distribution transformers, electric induction motors, and advanced switchgear systems.
                </p>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mt-4">
                  Headquartered on Ethio-China Friendship Road (Meskel Flower Area) with central maintenance workshops in the Gofa Industrial Zone, our technical team combines decades of engineering expertise with factory-direct procurement. From turnkey cable schedules to high-voltage dielectric testing and emergency motor rewinds, Time Engineering PLC ensures your industrial operations run with zero interruption.
                </p>
              </div>

              {/* 3 White Cards for Vision, Mission, Goal */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* Vision Card (spans full width on sm) */}
                <div className="sm:col-span-2 bg-white p-6 sm:p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FA8D00]" />
                    <span>Vision</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    To be East Africa&apos;s foremost industrial engineering and trading powerhouse, empowering national industrialization, infrastructure modernization, and energy reliability through certified electrical equipment and world-class technical support.
                  </p>
                </div>

                {/* Mission Card */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#FA8D00]" />
                      <span>Mission</span>
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Deliver strictly compliant IEC and NEMA certified electrical conductors, power apparatus, and heavy machinery with guaranteed 99.99% copper purity, transparent B2B pricing, and rapid technical quote turnaround within 2 hours.
                    </p>
                  </div>
                </div>

                {/* Goal Card */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#FA8D00]" />
                      <span>Core Values</span>
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Engineering Integrity, Strict Dielectric Testing, Complete Batch Traceability, and Dependable Long-Term Client Partnerships across Ethiopia and the Horn of Africa.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Corporate Headquarters Photography (5 cols) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-slate-100 aspect-[4/5] max-h-[580px] w-full">
                <img
                  src="/images/about/office.jpg"
                  alt="Time Engineering PLC Corporate Headquarters"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-md">
                  <div className="text-xs font-bold text-slate-900">Time Engineering PLC Corporate HQ</div>
                  <div className="text-[11px] text-slate-600">Ethio-China Friendship Road, Meskel Flower Area, Addis Ababa</div>
                  <div className="text-[10px] text-[#FA8D00] font-semibold mt-0.5">Central Maintenance Workshop: Gofa Industrial Zone</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: TOP MANAGEMENT (Executive Leadership Team) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-2">
              Leadership & Engineering Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Top Management
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Experienced industrial engineers and corporate executives directing Time Engineering&apos;s nationwide distribution and technical service operations.
            </p>
          </div>

          {/* Featured Top Leader: Gyteom Tesfay (CEO) */}
          {ceo && (
            <div className="space-y-6 text-center max-w-3xl mx-auto mb-16">
              <div className="relative mx-auto w-full max-w-md aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border-4 border-orange-50 bg-slate-100">
                <img
                  src={ceo.image || "/images/team/ceo.jpg"}
                  alt={ceo.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900">
                  {ceo.name} <span className="text-[#FA8D00] font-bold text-lg">({ceo.role})</span>
                </h3>
                <p className="mt-4 text-xs sm:text-sm text-slate-700 leading-relaxed max-w-2xl mx-auto italic font-medium bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  &ldquo;{ceo.quote}&rdquo;
                </p>
              </div>
            </div>
          )}

          {/* Horizontal Divider */}
          <div className="w-full border-t border-slate-200/80 my-12" />

          {/* Executive Team (3 Columns: Ermias Tsigabu, Birhane Araya, Efrem Guesh) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {executives.map((member) => (
              <div 
                key={member.id} 
                className="flex flex-col items-center text-center space-y-4 p-5 rounded-3xl bg-slate-50/60 hover:bg-orange-50/40 border border-slate-200/80 transition-all hover:shadow-md"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-sm border-2 border-white bg-slate-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="space-y-1.5 w-full">
                  <h4 className="text-lg font-black text-slate-900">
                    {member.name}
                  </h4>
                  <div className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider">
                    {member.role}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 pt-1">
                    {member.bio}
                  </p>
                </div>

                {/* Contact Social Icons */}
                <div className="flex items-center justify-center gap-3 text-slate-400 pt-1">
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="p-2 rounded-xl bg-white border border-slate-200 hover:text-[#FA8D00] hover:border-[#FA8D00] transition-colors"
                      title="Email"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                  {member.phone && (
                    <a
                      href={`tel:${member.phone}`}
                      className="p-2 rounded-xl bg-white border border-slate-200 hover:text-[#FA8D00] hover:border-[#FA8D00] transition-colors"
                      title="Direct Line"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  )}
                  {member.website && (
                    <a
                      href={member.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-white border border-slate-200 hover:text-[#FA8D00] hover:border-[#FA8D00] transition-colors"
                      title="Website Profile"
                    >
                      <Globe className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 3: KEY INDUSTRIAL STATS */}
      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <div className="text-3xl sm:text-4xl font-black text-slate-900">32+</div>
              <div className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider mt-1.5">
                Years of Engineering
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <div className="text-3xl sm:text-4xl font-black text-slate-900">4,500+</div>
              <div className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider mt-1.5">
                Standard SKUs in Stock
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <div className="text-3xl sm:text-4xl font-black text-slate-900">1,850+</div>
              <div className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider mt-1.5">
                Industrial Clients
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <div className="text-3xl sm:text-4xl font-black text-slate-900">&lt; 2 Hrs</div>
              <div className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider mt-1.5">
                Fast RFQ Response
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CALL TO ACTION */}
      <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
          <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-widest block">
            Time Engineering and Trading PLC
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Ready to Power Your Industrial Operations?
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Submit your bill of materials (BOM), transformer specifications, or wire gauge schedule to our senior electrical engineers for a firm, factory-direct quotation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/rfq"
              className="px-6 py-3.5 rounded-2xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-sm shadow-lg transition flex items-center gap-2"
            >
              <span>Submit Project RFQ</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition"
            >
              Contact Sales Engineers
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

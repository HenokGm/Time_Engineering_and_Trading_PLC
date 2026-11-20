import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getTeamMembers, getSettings } from '@/lib/db';
import { Mail, Phone, Globe, ShieldCheck, Award, Users, Building, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AboutPage() {
  const settings = getSettings();
  const teamMembers = getTeamMembers();

  const ceo = teamMembers.find(m => m.isTopLeader) || teamMembers[0];
  const executives = teamMembers.filter(m => !m.isTopLeader);

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#001F58]">
      {/* SECTION 1: OUR STORY WITH IMAGE, VISION, MISSION, GOAL (Exact match for user attached screenshot) */}
      <section className="py-12 md:py-20 bg-[#FDF7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Story + Vision/Mission/Goal Cards (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#001F58] tracking-tight mb-6">
                  Our Story
                </h1>
                <p className="text-sm sm:text-base text-[#393939] leading-relaxed">
                  At Fana Sacco, we are dedicated to fostering financial growth and empowerment for our members. 
                  Established as a leading savings and credit corporation, we offer a range of tailored financial products 
                  designed to meet the diverse needs of individuals and businesses. With over 450,000 customers and 80+ branches, 
                  our commitment to accessibility and community support drives us to expand our reach and strengthen our partnerships. 
                  We believe that everyone deserves the opportunity to achieve their financial goals, and we are here to guide you on your journey to success.
                </p>
              </div>

              {/* 3 White Cards for Vision, Mission, Goal */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* Vision Card (spans full width on sm) */}
                <div className="sm:col-span-2 bg-white p-6 sm:p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-extrabold text-[#001F58] mb-2 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ECAA32]" />
                    <span>Vision</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    With over 450,000 customers and 80+ branches, our commitment to accessibility and community support drives us to expand our reach and strengthen our partnerships.
                  </p>
                </div>

                {/* Mission Card */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-[#001F58] mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#001F58]" />
                      <span>Mission</span>
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      We believe that everyone deserves the opportunity to achieve their financial goals, and we are here to guide you on your journey to success.
                    </p>
                  </div>
                </div>

                {/* Goal Card */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-[#001F58] mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#ECAA32]" />
                      <span>Goal</span>
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      We offer a range of tailored financial products designed to meet the diverse needs of individuals and businesses.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Office Interior Photography (5 cols) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-[4/5] max-h-[580px] w-full">
                <img
                  src="/images/about/office.jpg"
                  alt="Fana Sacco Modern Corporate Headquarters"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001F58]/30 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white/40 shadow-sm">
                  <div className="text-xs font-bold text-[#001F58]">Fana Sacco Main Complex</div>
                  <div className="text-[11px] text-slate-600">Africa Avenue, Mega Building, Addis Ababa</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: TOP MANAGEMENT (Exact match for user attached screenshot) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#ECAA32] uppercase tracking-wider block mb-2">
              Leadership & Corporate Governance
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#001F58] tracking-tight">
              Top Management
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Dedicated leaders directing sustainable financial inclusion, digital banking transformation, and member empowerment.
            </p>
          </div>

          {/* Featured Top Leader: Gyteom Tesfay (CEO) */}
          {ceo && (
            <div className="space-y-6 text-center max-w-3xl mx-auto mb-16">
              <div className="relative mx-auto w-full max-w-md aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border-4 border-[#FDF7EB]">
                <img
                  src={ceo.image || "/images/team/ceo.jpg"}
                  alt={ceo.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div>
                <h3 className="text-2xl font-black text-[#001F58]">
                  {ceo.name} <span className="text-[#001F58]/70 font-bold text-lg">({ceo.role})</span>
                </h3>
                <p className="mt-4 text-xs sm:text-sm text-[#444444] leading-relaxed max-w-2xl mx-auto italic font-medium">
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
                className="flex flex-col items-center text-center space-y-4 p-4 rounded-3xl hover:bg-[#FDF7EB]/50 transition-colors"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-md border-2 border-slate-100 bg-slate-50">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="space-y-1.5 w-full">
                  <h4 className="text-lg font-black text-[#001F58]">
                    {member.name}
                  </h4>
                  <div className="text-xs font-bold text-[#ECAA32] uppercase tracking-wider">
                    {member.role}
                  </div>
                  <p className="text-xs text-[#555555] leading-relaxed line-clamp-3 pt-1">
                    {member.bio}
                  </p>
                </div>

                {/* Contact Social Icons */}
                <div className="flex items-center justify-center gap-4 text-[#8090AB] pt-1">
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="p-2 rounded-full hover:bg-[#E7F4FC] hover:text-[#001F58] transition-colors"
                      title="Email"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                  {member.phone && (
                    <a
                      href={`tel:${member.phone}`}
                      className="p-2 rounded-full hover:bg-[#E7F4FC] hover:text-[#001F58] transition-colors"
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
                      className="p-2 rounded-full hover:bg-[#E7F4FC] hover:text-[#001F58] transition-colors"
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

      {/* SECTION 3: KEY ACHIEVEMENTS STATS */}
      <section className="py-12 bg-[#E7F4FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs">
              <div className="text-3xl sm:text-4xl font-black text-[#001F58]">450,000+</div>
              <div className="text-xs font-bold text-[#475569] uppercase tracking-wider mt-1.5">
                Active Members
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs">
              <div className="text-3xl sm:text-4xl font-black text-[#ECAA32]">80+</div>
              <div className="text-xs font-bold text-[#475569] uppercase tracking-wider mt-1.5">
                Regional Branches
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs">
              <div className="text-3xl sm:text-4xl font-black text-[#001F58]">4.2B+</div>
              <div className="text-xs font-bold text-[#475569] uppercase tracking-wider mt-1.5">
                Asset Base (ETB)
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs">
              <div className="text-3xl sm:text-4xl font-black text-[#ECAA32]">18.4%</div>
              <div className="text-xs font-bold text-[#475569] uppercase tracking-wider mt-1.5">
                Annual Dividend Return
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CALL TO ACTION */}
      <section className="py-16 bg-[#001F58] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-xs font-bold text-[#ECAA32] uppercase tracking-widest block">
            Grow With Fana
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Where Savings Meet Opportunity
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto">
            Join over 450,000 members building wealth with reliable dividends, low-interest equipment loans, and smart digital mobile banking.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-2xl bg-[#ECAA32] hover:bg-amber-400 text-[#001F58] font-bold text-sm shadow-lg transition"
            >
              Open an Account Today
            </Link>
            <Link
              href="/products"
              className="px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition"
            >
              Explore Savings & Equipment Financing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

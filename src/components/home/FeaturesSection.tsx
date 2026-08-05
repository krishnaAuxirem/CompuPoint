import React from "react";
import { Link } from "react-router-dom";
import {
  School,
  Award,
  Bot,
  Wrench,
  Server,
  Shield,
  Cloud,
  Cpu,
  Database,
  ArrowRight,
  Briefcase,
} from "lucide-react";

export default function FeaturesSection() {
  return (
    <div className="w-full">
      {/* 1. FEATURES BENTO GRID SECTION */}
      <section className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#1E293B] dark:text-white">
              A Complete Ecosystem for IT Excellence
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
              From foundational learning to advanced enterprise support, CompuPoint integrates every tool you need to succeed in tech.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[260px]">
            {/* Bento 1: Computer Academy (2-col, 2-row) */}
            <div className="md:col-span-2 md:row-span-2 rounded-3xl bg-slate-900 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 shadow-xl border border-slate-800">
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
                  alt="Computer Academy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 p-8 w-full z-10 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/20 border border-[#2563EB]/40 backdrop-blur-md flex items-center justify-center text-[#06B6D4]">
                  <School className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-extrabold text-2xl text-white">Computer Academy</h3>
                <p className="text-sm text-slate-300 max-w-lg leading-relaxed">
                  Interactive, project-based learning environments designed to build real-world software and hardware engineering skills.
                </p>
              </div>
            </div>

            {/* Bento 2: Certifications (1-col) */}
            <div className="rounded-3xl bg-gradient-to-br from-[#005e6e] to-[#003ea8] relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between shadow-xl text-white">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                <Award className="w-6 h-6 text-[#acedff]" />
              </div>
              <div className="space-y-2 mt-auto">
                <h3 className="font-heading font-bold text-xl">Certifications</h3>
                <p className="text-xs text-cyan-100 leading-relaxed">
                  Industry-recognized credentials that validate your expertise to global employers.
                </p>
              </div>
            </div>

            {/* Bento 3: AI Copilot (1-col) */}
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/10 border border-[#2563EB]/20 flex items-center justify-center text-[#2563EB] dark:text-[#06B6D4]">
                <Bot className="w-6 h-6" />
              </div>
              <div className="space-y-2 mt-auto">
                <h3 className="font-heading font-bold text-xl text-[#1E293B] dark:text-white">AI Copilot</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  24/7 intelligent tutoring and code review tailored to your learning pace.
                </p>
              </div>
            </div>

            {/* Bento 4: Enterprise Services & Support (3-col, 2-row) */}
            <div className="md:col-span-3 md:row-span-2 rounded-3xl bg-[#0F172A] relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 shadow-2xl flex flex-col md:flex-row border border-slate-800">
              <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center z-10 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 w-fit">
                  <Briefcase className="w-4 h-4 text-[#06B6D4]" />
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Enterprise Services</span>
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white leading-tight">
                  Professional IT Support & Hardware Repair
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Beyond education, CompuPoint delivers enterprise-grade IT infrastructure management, rapid hardware diagnostics, and secure software support for scaling teams.
                </p>

                {/* 4 Feature Badges */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="flex items-center gap-3">
                    <Wrench className="w-5 h-5 text-[#06B6D4]" />
                    <span className="text-xs font-semibold text-slate-300">Hardware Diagnostics</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Server className="w-5 h-5 text-[#06B6D4]" />
                    <span className="text-xs font-semibold text-slate-300">Server Maintenance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-[#06B6D4]" />
                    <span className="text-xs font-semibold text-slate-300">Cybersecurity Audits</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Cloud className="w-5 h-5 text-[#06B6D4]" />
                    <span className="text-xs font-semibold text-slate-300">Cloud Migration</span>
                  </div>
                </div>
              </div>

              <div className="md:w-1/2 relative min-h-[280px]">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=600&fit=crop"
                  alt="IT Support & Repair"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/30 to-transparent hidden md:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/30 to-transparent md:hidden" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRECISION HARDWARE REPAIR DEEP DIVE SECTION */}
      <section className="py-20 lg:py-28 bg-white dark:bg-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column (Image & Overlaid Stats) */}
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] border border-slate-200 dark:border-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&h=600&fit=crop"
                  alt="Hardware Circuitry Repair"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Stats Overlay Badge */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 flex gap-8">
                <div>
                  <p className="font-heading text-3xl font-extrabold text-[#2563EB] dark:text-[#06B6D4]">24hr</p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Avg Turnaround</p>
                </div>
                <div className="w-px bg-slate-200 dark:bg-slate-700" />
                <div>
                  <p className="font-heading text-3xl font-extrabold text-[#2563EB] dark:text-[#06B6D4]">99.8%</p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Repair Success</p>
                </div>
              </div>
            </div>

            {/* Right Column (Content & Feature Bullets) */}
            <div className="order-1 lg:order-2 space-y-6">
              <span className="text-xs font-bold text-[#2563EB] dark:text-[#06B6D4] uppercase tracking-widest block">
                Precision Hardware Center
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1E293B] dark:text-white leading-tight">
                Component-Level Diagnostics & Repair
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Our state-of-the-art cleanroom facilities and certified technicians handle everything from microscopic board repairs to enterprise server recovery. We don&apos;t just replace parts; we engineer solutions.
              </p>

              <ul className="space-y-6 pt-2">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#2563EB]/10 border border-[#2563EB]/20 flex items-center justify-center text-[#2563EB] dark:text-[#06B6D4] flex-shrink-0 mt-1">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-base text-[#1E293B] dark:text-white">Micro-Soldering & Circuitry</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      Advanced repair for liquid damage, trace reconstruction, and BGA component replacement.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#2563EB]/10 border border-[#2563EB]/20 flex items-center justify-center text-[#2563EB] dark:text-[#06B6D4] flex-shrink-0 mt-1">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-base text-[#1E293B] dark:text-white">Data Recovery Services</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      Forensic-level extraction from failing drives, RAID arrays, and solid-state media.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="pt-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#2563EB] text-[#2563EB] dark:text-[#06B6D4] dark:border-[#06B6D4] hover:bg-[#2563EB]/10 font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>View Repair Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

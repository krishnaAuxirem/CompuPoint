import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Award,
  BookOpen,
  Users,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Clock,
  Brain,
  Cpu,
  ChevronDown,
} from "lucide-react";

// Import all 4 new premium images from assets
import heroBg from "@/assets/hero-bg.jpg";
import screen01 from "@/assets/screen-01.png";
import screen02 from "@/assets/screen-02.png";
import screenMain from "@/assets/screen.png";
import enterpriseEcosystem from "@/assets/compupoint_enterprise_ai_ecosystem.png";

interface SlideData {
  id: string;
  image: string;
  previewImage: string;
  badge: string;
  badgeIcon: React.ElementType;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  card1Icon: React.ElementType;
  card1Title: string;
  card1Val: string;
  card2Icon: React.ElementType;
  card2Title: string;
  card2Val: string;
}

const SLIDES: SlideData[] = [
  {
    id: "slide-1",
    image: heroBg,
    previewImage: screen01,
    badge: "ACADEMY & EDUCATION",
    badgeIcon: BookOpen,
    titlePrefix: "AI-Powered Computer",
    titleHighlight: "Education & Learning Hub",
    subtitle: "Interactive project-based learning environments, live hands-on labs, and expert mentorship designed to build real-world tech careers.",
    primaryCtaText: "Explore All Courses",
    primaryCtaLink: "/courses",
    secondaryCtaText: "Start Free Trial",
    secondaryCtaLink: "/register",
    card1Icon: TrendingUp,
    card1Title: "Course Progress",
    card1Val: "72% Completed",
    card2Icon: Users,
    card2Title: "Active Students",
    card2Val: "125K+ Enrolled",
  },
  {
    id: "slide-2",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1600&auto=format&fit=crop&q=80",
    previewImage: screen02,
    badge: "ENTERPRISE IT SERVICES",
    badgeIcon: Cpu,
    titlePrefix: "Next-Gen IT Infrastructure &",
    titleHighlight: "Hardware Diagnostics",
    subtitle: "Enterprise server maintenance, precision micro-soldering, liquid damage recovery, and 24/7 dedicated hardware support.",
    primaryCtaText: "View IT Services",
    primaryCtaLink: "/features",
    secondaryCtaText: "Book Hardware Diagnostics",
    secondaryCtaLink: "/contact",
    card1Icon: Clock,
    card1Title: "Avg Turnaround",
    card1Val: "24-Hour Express",
    card2Icon: ShieldCheck,
    card2Title: "Repair Success",
    card2Val: "99.8% Guaranteed",
  },
  {
    id: "slide-3",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&auto=format&fit=crop&q=80",
    previewImage: screenMain,
    badge: "INTELLIGENT AI TUTORING",
    badgeIcon: Sparkles,
    titlePrefix: "AI-Driven Code Intelligence &",
    titleHighlight: "Learning Copilot",
    subtitle: "Adaptive AI assistant that answers doubts 24/7, generates code feedback, and optimizes personal study paths for faster mastery.",
    primaryCtaText: "Try AI Copilot Free",
    primaryCtaLink: "/register",
    secondaryCtaText: "Watch AI Demo",
    secondaryCtaLink: "/features",
    card1Icon: Zap,
    card1Title: "Instant Doubts",
    card1Val: "24/7 AI Resolution",
    card2Icon: Brain,
    card2Title: "Smart Progress",
    card2Val: "Adaptive Learning",
  },
  {
    id: "slide-4",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&auto=format&fit=crop&q=80",
    previewImage: enterpriseEcosystem,
    badge: "COMPLETE TECH ECOSYSTEM",
    badgeIcon: Award,
    titlePrefix: "End-to-End Enterprise Tech &",
    titleHighlight: "Career Placement",
    subtitle: "Gain industry-recognized certifications, build a verified project portfolio, and connect directly with top tech hiring partners.",
    primaryCtaText: "Explore Career Hub",
    primaryCtaLink: "/features",
    secondaryCtaText: "Get Certified",
    secondaryCtaLink: "/courses",
    card1Icon: Award,
    card1Title: "Certifications",
    card1Val: "89K+ Verified",
    card2Icon: CheckCircle2,
    card2Title: "Career Success",
    card2Val: "96% Hired Rate",
  },
];

const AUTO_PLAY_INTERVAL = 6000; // 6 seconds

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Touch Swipe coordinates
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Auto-play interval timer
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, AUTO_PLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  // Mouse Parallax movement
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20; // max +/- 10px shift
    const y = (clientY / innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  // Touch Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      nextSlide();
    } else if (touchEndX.current - touchStartX.current > 50) {
      prevSlide();
    }
  };

  const currentSlide = SLIDES[currentIndex];
  const BadgeIcon = currentSlide.badgeIcon;
  const Card1Icon = currentSlide.card1Icon;
  const Card2Icon = currentSlide.card2Icon;

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-screen min-h-[680px] max-h-[1100px] bg-[#070D18] text-white overflow-hidden flex flex-col justify-between select-none"
    >
      {/* 1. CINEMATIC SLIDER BACKGROUND WITH SUBTLE KEN BURNS & PARALLAX */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Ultra-HD Image with subtle Ken Burns zoom */}
            <motion.img
              src={currentSlide.image}
              alt={currentSlide.titleHighlight}
              initial={{ scale: 1 }}
              animate={{ scale: 1.06 }}
              transition={{ duration: AUTO_PLAY_INTERVAL / 1000, ease: "linear" }}
              className="w-full h-full object-cover object-center"
              style={{
                transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
              }}
            />

            {/* Ultra-Clear HD Image Overlay (Light contrast protection for max image clarity) */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#070D18]/30 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070D18]/30 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Subtle Ambient AI Glow Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[#06B6D4]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* 2. HERO SLIDE CONTENT CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full my-auto pt-24 sm:pt-28 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Headline, Badge, CTAs */}
          <div className="lg:col-span-8 space-y-6 text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id + "-content"}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="space-y-6"
              >
                {/* Badge Tag */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-slate-900/60 border border-white/20 dark:border-slate-700/60 backdrop-blur-xl shadow-lg">
                  <BadgeIcon className="w-4 h-4 text-[#06B6D4] animate-pulse" />
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#06B6D4]">
                    {currentSlide.badge}
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
                  {currentSlide.titlePrefix}{" "}
                  <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#2563EB]">
                    {currentSlide.titleHighlight}
                  </span>
                </h1>

                {/* Subtitle Description */}
                <p className="text-base sm:text-lg text-slate-200 max-w-2xl font-normal leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                  {currentSlide.subtitle}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    to={currentSlide.primaryCtaLink}
                    className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white font-bold text-xs sm:text-sm px-7 py-3.5 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl shadow-xl shadow-[#2563EB]/30 hover:shadow-2xl hover:shadow-[#2563EB]/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 uppercase tracking-wider flex items-center justify-center gap-2.5 group"
                  >
                    <span>{currentSlide.primaryCtaText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    to={currentSlide.secondaryCtaLink}
                    className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm px-6 py-3.5 sm:px-7 sm:py-4 rounded-xl sm:rounded-2xl backdrop-blur-xl hover:border-white/30 transition-all duration-200 uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    {currentSlide.secondaryCtaText}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Floating Glassmorphic Metric Cards */}
          <div className="lg:col-span-4 hidden lg:flex flex-col gap-4 items-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id + "-cards"}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="w-full max-w-sm space-y-4"
              >
                {/* Platform UI Screenshot Card */}
                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl group hover:scale-[1.02] transition-transform">
                  <img
                    src={currentSlide.previewImage}
                    alt={currentSlide.titleHighlight}
                    className="w-full h-40 object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-bold text-slate-200">
                    <span className="truncate">{currentSlide.badge}</span>
                    <span className="text-[#06B6D4] font-extrabold uppercase">Live Interactive</span>
                  </div>
                </div>

                {/* Floating Metric Card 1 */}
                <div className="p-4 rounded-2xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-2xl flex items-center gap-4 hover:scale-[1.02] transition-transform">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white shadow-md flex-shrink-0">
                    <Card1Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-300">
                      {currentSlide.card1Title}
                    </p>
                    <p className="text-lg font-extrabold text-white mt-0.5">
                      {currentSlide.card1Val}
                    </p>
                  </div>
                </div>

                {/* Floating Metric Card 2 */}
                <div className="p-4 rounded-2xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-2xl flex items-center gap-4 hover:scale-[1.02] transition-transform">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#06B6D4] to-[#2563EB] flex items-center justify-center text-white shadow-md flex-shrink-0">
                    <Card2Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-300">
                      {currentSlide.card2Title}
                    </p>
                    <p className="text-lg font-extrabold text-white mt-0.5">
                      {currentSlide.card2Val}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 3. SLIDER BOTTOM CONTROLS & MODERN PROGRESS INDICATOR */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full pb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Interactive Slide Number Tabs */}
        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto max-w-full pb-2 md:pb-0">
          {SLIDES.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={slide.id}
                onClick={() => setCurrentIndex(idx)}
                className={`relative px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 whitespace-nowrap focus:outline-none ${
                  isActive
                    ? "text-[#06B6D4] bg-white/15 dark:bg-slate-900/80 border border-[#06B6D4]/40 shadow-lg backdrop-blur-xl"
                    : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                <span>0{idx + 1}.</span>
                <span className="hidden sm:inline">{slide.badge.split("&")[0].trim()}</span>

                {/* Animated active slide bottom bar */}
                {isActive && (
                  <motion.div
                    layoutId="slide-indicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Center: Scroll Down Mouse Indicator */}
        <div className="hidden lg:flex items-center gap-2 text-slate-400 text-xs font-medium animate-pulse">
          <div className="w-5 h-8 rounded-full border-2 border-slate-400/60 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-1 h-2 bg-[#06B6D4] rounded-full"
            />
          </div>
          <span>Scroll to explore</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </div>

        {/* Right: Manual Slide Navigation Arrows & Active Timer Progress */}
        <div className="flex items-center gap-3">
          {/* Progress Bar Container */}
          <div className="w-24 sm:w-32 h-1 bg-white/20 rounded-full overflow-hidden hidden sm:block">
            {!isPaused && (
              <motion.div
                key={currentIndex}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: AUTO_PLAY_INTERVAL / 1000, ease: "linear" }}
                className="h-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
              />
            )}
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="w-10 h-10 rounded-xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl flex items-center justify-center text-white hover:bg-white/20 transition-all focus:outline-none"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextSlide}
              aria-label="Next Slide"
              className="w-10 h-10 rounded-xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl flex items-center justify-center text-white hover:bg-white/20 transition-all focus:outline-none"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

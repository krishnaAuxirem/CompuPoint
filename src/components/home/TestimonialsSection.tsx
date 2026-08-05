import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/constants";
import { cn } from "@/lib/utils";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  const visible = [
    TESTIMONIALS[activeIndex],
    TESTIMONIALS[(activeIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(activeIndex + 2) % TESTIMONIALS.length],
  ];

  return (
    <section className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#06B6D4]/15 dark:text-[#06B6D4] text-xs font-extrabold uppercase tracking-wider">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>Student Success Stories</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#1E293B] dark:text-white">
            Trusted by Thousands of{" "}
            <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
              IT Professionals
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Join the growing community of students, professionals, and businesses who have transformed their IT journey with CompuPoint.
          </p>
        </div>

        {/* Overall Rating Badges */}
        <div className="flex flex-wrap items-center justify-center gap-8 mb-16">
          <div className="text-center">
            <div className="text-5xl font-heading font-extrabold text-[#1E293B] dark:text-white">4.9</div>
            <div className="flex items-center justify-center gap-1 my-1.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Overall Rating</p>
          </div>
          <div className="h-12 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
          <div className="text-center">
            <div className="text-5xl font-heading font-extrabold text-[#1E293B] dark:text-white">12K+</div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-2">Total Reviews</p>
          </div>
          <div className="h-12 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
          <div className="text-center">
            <div className="text-5xl font-heading font-extrabold text-[#2563EB] dark:text-[#06B6D4]">96%</div>
            <p className="text-xs font-bold text-[#2563EB] dark:text-[#06B6D4] uppercase tracking-wider mt-2">Would Recommend</p>
          </div>
        </div>

        {/* Testimonials Grid - Desktop */}
        <div className="hidden md:grid grid-cols-3 gap-6 mb-6">
          {TESTIMONIALS.slice(0, 3).map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
        <div className="hidden md:grid grid-cols-3 gap-6">
          {TESTIMONIALS.slice(3, 6).map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>

        {/* Testimonials Carousel - Mobile */}
        <div className="md:hidden">
          <div className="space-y-4">
            {visible.slice(0, 1).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === activeIndex ? "bg-[#2563EB] w-6" : "bg-slate-300 dark:bg-slate-700 w-2"
                  )}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: typeof TESTIMONIALS[0] }) {
  return (
    <div className="group relative p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col h-full hover:-translate-y-1.5 transition-all duration-300 hover:shadow-2xl hover:border-[#2563EB]/40 dark:hover:border-[#06B6D4]/40 overflow-hidden">
      {/* Top Accent Gradient Border highlight on hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Header: Rating & Quote */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              className={cn(
                "w-4 h-4 transition-all duration-300 group-hover:scale-110",
                s <= testimonial.rating
                  ? "fill-yellow-400 text-yellow-400 group-hover:drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]"
                  : "text-slate-200 dark:text-slate-700"
              )}
            />
          ))}
        </div>
        <Quote className="w-8 h-8 text-slate-300 dark:text-slate-700 group-hover:text-[#2563EB] dark:group-hover:text-[#06B6D4] transition-colors duration-300" />
      </div>

      {/* Content */}
      <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-6 flex-1 group-hover:text-slate-900 dark:group-hover:text-white transition-colors duration-300">
        &quot;{testimonial.content}&quot;
      </p>

      {/* Course Tag */}
      {testimonial.course && (
        <div className="mb-4 w-fit px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-[#2563EB]/10 group-hover:text-[#2563EB] dark:group-hover:bg-[#06B6D4]/15 dark:group-hover:text-[#06B6D4] transition-all duration-300">
          <span>{testimonial.course}</span>
        </div>
      )}

      {/* Avatar & User Info with Color-Clear Effect on Hover */}
      <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="relative overflow-hidden rounded-full w-10 h-10 flex-shrink-0 ring-2 ring-transparent group-hover:ring-[#2563EB]/40 transition-all duration-300">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
          />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#2563EB] dark:group-hover:text-[#06B6D4] transition-colors duration-300">
            {testimonial.name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {testimonial.role} · {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
}

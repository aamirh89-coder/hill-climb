import { useState, useEffect } from 'react';
import { MessageSquareQuote, Star, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const currentTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section
      id="testimonials"
      aria-label="Client & Colleague Testimonials"
      className="py-24 sm:py-32 relative overflow-hidden bg-slate-50/40 dark:bg-slate-950/40 border-t border-slate-200/80 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>07. Endorsements</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 dark:text-white tracking-tight">
            Trusted by Engineering Leaders & CTOs
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mt-4 text-base sm:text-lg">
            Direct feedback from executive engineering leaders on technical execution, reliability, and delivery.
          </p>
        </div>

        {/* Testimonials Showcase Frame */}
        <div
          className="max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="relative p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200/90 dark:border-white/10 shadow-xl backdrop-blur-md">
            {/* Top decorative quote mark */}
            <div className="absolute top-6 right-8 text-indigo-500/10 dark:text-indigo-500/20 pointer-events-none">
              <MessageSquareQuote className="w-20 h-20" />
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
              ))}
              <span className="font-mono text-xs text-slate-400 ml-2">
                5.0 Verified Review
              </span>
            </div>

            {/* Quote Body */}
            <blockquote className="text-base sm:text-xl text-slate-800 dark:text-slate-100 font-normal leading-relaxed mb-8">
              "{currentTestimonial.content}"
            </blockquote>

            {/* Author Profile and Metadata */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-4">
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/30 shadow-md"
                />
                <div>
                  <div className="font-display font-bold text-base text-slate-900 dark:text-white">
                    {currentTestimonial.name}
                  </div>
                  <div className="text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                    {currentTestimonial.role} —{' '}
                    <span className="text-slate-500 dark:text-slate-400">
                      {currentTestimonial.company}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-slate-400 mt-0.5">
                    Engagement: {currentTestimonial.projectRelation}
                  </div>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  type="button"
                  id="testimonial-prev-btn"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  id="testimonial-autoplay-toggle"
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  aria-label={isAutoPlaying ? 'Pause rotation' : 'Resume rotation'}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                  title={isAutoPlaying ? 'Pause autoplay' : 'Play autoplay'}
                >
                  {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  id="testimonial-next-btn"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Jump to testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'w-8 bg-indigo-600'
                    : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

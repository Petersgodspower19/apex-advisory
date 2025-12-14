"use client";
import React, { useState, useEffect, useRef } from 'react';

function Stats() {
  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    satisfaction: 0,
    experts: 0
  });
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { key: 'projects', end: 500, suffix: '+', label: 'Projects Completed', duration: 2000 },
    { key: 'clients', end: 250, suffix: '+', label: 'Global Clients', duration: 2000 },
    { key: 'satisfaction', end: 98, suffix: '%', label: 'Client Satisfaction', duration: 2000 },
    { key: 'experts', end: 75, suffix: '+', label: 'Expert Consultants', duration: 2000 }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    stats.forEach(stat => {
      const duration = stat.duration;
      const steps = 60;
      const stepDuration = duration / steps;
      const increment = stat.end / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.end) {
          current = stat.end;
          clearInterval(timer);
        }
        setCounters(prev => ({
          ...prev,
          [stat.key]: Math.floor(current)
        }));
      }, stepDuration);
    });
  };

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-gradient-to-b from-white to-slate-50 overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center justify-center space-x-2 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-600" />
            <span className="text-blue-600 uppercase tracking-[0.3em] text-sm font-light">
              Our Impact
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-600" />
          </div>

          <h2 className="text-4xl lg:text-5xl font-light text-slate-900 mb-6 leading-tight">
            Delivering Results That
            <span className="block mt-2 font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Speak for Themselves
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-light">
            Numbers that reflect our commitment to excellence and the trust our clients place in us.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.key}
              className="group relative bg-white rounded-2xl p-8 border border-slate-200 hover:border-cyan-400 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              {/* Counter Number */}
              <div className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                {counters[stat.key]}{stat.suffix}
              </div>

              {/* Label */}
              <div className="text-gray-600 font-light text-sm lg:text-base uppercase tracking-wider">
                {stat.label}
              </div>

              {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-cyan-100 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl" />
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div 
          className="mt-16 text-center"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          {/* <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-full border border-blue-100">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg> */}
            {/* <span className="text-sm font-medium text-slate-700">
              Trusted by Fortune 500 companies and innovative startups worldwide
            </span> */}
          {/* </div> */}
        </div>
      </div>
    </section>
  );
}

export default Stats;
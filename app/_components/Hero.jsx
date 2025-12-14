import React from 'react';
import bg from "../../public/assets/IMG_3157.jpeg";

function Hero() {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bg})` }}
        />
        {/* Gradient Overlays for depth and readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-slate-900/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/50" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 py-20">
        <div className="max-w-4xl">
          {/* Subheading */}
          <div 
            className="inline-flex items-center space-x-2 mb-6"
            data-aos="fade-down"
            data-aos-duration="800"
          >
            <div className="h-px w-12 bg-gradient-to-r from-blue-400 to-transparent" />
            <span className="text-blue-400 uppercase tracking-[0.3em] text-sm font-light">
              Strategic Excellence
            </span>
          </div>

          {/* Main Heading */}
          <h1 
            className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            Transforming Vision Into
            <span className="block mt-2 font-semibold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Measurable Results
            </span>
          </h1>

          {/* Description */}
          <p 
            className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl font-light"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400"
          >
            We partner with forward-thinking organizations to navigate complex challenges, 
            unlock strategic opportunities, and drive sustainable growth through innovative 
            consulting solutions.
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row gap-4 mb-16"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="600"
          >
            <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105">
              <span className="relative z-10">Schedule Consultation</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            
            <button className="group px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-medium rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300 hover:border-white/40">
              <span className="flex items-center justify-center gap-2">
                Our Services
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>

          {/* Stats Section */}
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/10"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="800"
          >
            <div className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                500+
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">
                Projects Delivered
              </div>
            </div>
            
            <div className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                98%
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">
                Client Satisfaction
              </div>
            </div>
            
            <div className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                15+
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">
                Years Experience
              </div>
            </div>
            
            <div className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                50+
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">
                Industry Awards
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="1200"
      >
        <div className="flex flex-col items-center gap-2 text-white/60 hover:text-white/90 transition-colors cursor-pointer">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      {/* Decorative Line Elements */}
      <div className="absolute top-1/4 right-0 w-px h-32 bg-gradient-to-b from-transparent via-blue-400/50 to-transparent" />
      <div className="absolute bottom-1/4 left-0 w-px h-32 bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent" />
    </div>
  );
}

export default Hero;
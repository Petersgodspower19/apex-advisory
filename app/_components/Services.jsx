import React from 'react';
import { TrendingUp, Users, BarChart3, Target, Briefcase, Lightbulb } from 'lucide-react';

function Services() {
  const services = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Strategic Planning",
      description: "Develop comprehensive strategies that align with your business objectives and market opportunities.",
      features: ["Market Analysis", "Growth Strategy", "Competitive Positioning"]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Organizational Development",
      description: "Transform your organizational structure and culture to drive efficiency and employee engagement.",
      features: ["Change Management", "Leadership Development", "Culture Transformation"]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Financial Advisory",
      description: "Expert financial guidance to optimize performance, manage risk, and maximize shareholder value.",
      features: ["Financial Planning", "Risk Management", "Investment Strategy"]
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Performance Optimization",
      description: "Identify inefficiencies and implement data-driven solutions to enhance operational excellence.",
      features: ["Process Improvement", "KPI Development", "Operational Efficiency"]
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Mergers & Acquisitions",
      description: "Navigate complex M&A transactions with strategic due diligence and integration planning.",
      features: ["Due Diligence", "Integration Planning", "Value Assessment"]
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation Consulting",
      description: "Foster innovation culture and develop new business models for sustainable competitive advantage.",
      features: ["Digital Transformation", "Innovation Strategy", "Product Development"]
    }
  ];

  return (
    <section className="relative py-20 lg:py-32 bg-slate-900 overflow-hidden" id='services'>
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center justify-center space-x-2 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-400" />
            <span className="text-blue-400 uppercase tracking-[0.3em] text-sm font-light">
              Our Services
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-400" />
          </div>

          <h2 className="text-4xl lg:text-5xl font-light text-white mb-6 leading-tight">
            Comprehensive Solutions for
            <span className="block mt-2 font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Every Business Challenge
            </span>
          </h2>

          <p className="text-lg text-gray-400 max-w-3xl mx-auto font-light">
            From strategic planning to operational excellence, we deliver tailored consulting 
            services that drive measurable results and sustainable growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {/* Icon */}
              <div className="mb-6 inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-600/20 to-cyan-600/20 text-cyan-400 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-6 font-light leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-500 text-sm">
                    <svg className="w-4 h-4 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Learn More Link */}
              <a 
                href="#" 
                className="inline-flex items-center gap-2 text-cyan-400 text-sm font-medium group-hover:gap-3 transition-all duration-300"
              >
                Learn More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              {/* Decorative Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cyan-400/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16" data-aos="fade-up" data-aos-delay="800">
          <p className="text-gray-400 mb-6 font-light">
            Don't see what you're looking for?
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-lg hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300">
            Request Custom Consultation
          </button>
        </div>
      </div>
    </section>
  );
}

export default Services;
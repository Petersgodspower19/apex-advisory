import React from 'react';
import { Quote, Star } from 'lucide-react';

function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "CEO, TechVenture Inc.",
      company: "Technology",
      image: "https://i.pravatar.cc/150?img=1",
      content: "Apex Advisory Group transformed our operational strategy completely. Their data-driven approach and industry expertise helped us increase efficiency by 40% within six months. Exceptional partnership.",
      rating: 5
    },
    {
      name: "James Rodriguez",
      role: "CFO, Global Finance Corp",
      company: "Finance",
      image: "https://i.pravatar.cc/150?img=3",
      content: "The financial advisory services provided were outstanding. They helped us navigate a complex M&A process with precision and professionalism. Their strategic insights were invaluable.",
      rating: 5
    },
    {
      name: "Emily Chen",
      role: "Founder, HealthTech Solutions",
      company: "Healthcare",
      image: "https://i.pravatar.cc/150?img=5",
      content: "Working with Apex was a game-changer for our startup. Their innovation consulting helped us pivot our business model and secure Series B funding. Highly recommended for any growth-stage company.",
      rating: 5
    },
    {
      name: "Michael Thompson",
      role: "VP Operations, Manufacturing Plus",
      company: "Manufacturing",
      image: "https://i.pravatar.cc/150?img=7",
      content: "The performance optimization program exceeded our expectations. We saw immediate improvements in our supply chain efficiency and cost reduction. True experts in their field.",
      rating: 5
    },
    {
      name: "Lisa Anderson",
      role: "Chief Strategy Officer, RetailCo",
      company: "Retail",
      image: "https://i.pravatar.cc/150?img=9",
      content: "Apex helped us develop a comprehensive digital transformation strategy that positioned us ahead of our competitors. Their team's dedication and expertise are unmatched.",
      rating: 5
    },
    {
      name: "David Park",
      role: "Managing Director, Investment Partners",
      company: "Investment",
      image: "https://i.pravatar.cc/150?img=12",
      content: "Their strategic planning services helped us identify new market opportunities we hadn't considered. The ROI on their consulting services has been remarkable.",
      rating: 5
    }
  ];

  return (
    <section className="relative py-20 lg:py-32 bg-slate-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center justify-center space-x-2 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-400" />
            <span className="text-blue-400 uppercase tracking-[0.3em] text-sm font-light">
              Client Testimonials
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-400" />
          </div>

          <h2 className="text-4xl lg:text-5xl font-light text-white mb-6 leading-tight">
            What Our Clients
            <span className="block mt-2 font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Say About Us
            </span>
          </h2>

          <p className="text-lg text-gray-400 max-w-3xl mx-auto font-light">
            Don't just take our word for it. Here's what industry leaders have to say about 
            their experience working with Apex Advisory Group.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-cyan-400/20 group-hover:text-cyan-400/40 transition-colors duration-500">
                <Quote className="w-12 h-12" />
              </div>

              {/* Stars Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 mb-6 font-light leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 border-t border-slate-700 pt-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-cyan-400/50"
                />
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm font-light">{testimonial.role}</p>
                  <p className="text-cyan-400 text-xs font-light">{testimonial.company}</p>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-cyan-400/10 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16" data-aos="fade-up" data-aos-delay="700">
          <p className="text-gray-400 mb-6 font-light">
            Ready to write your success story?
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-lg hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300">
            Start Your Journey
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
import React from 'react';
import img1 from "../../public/assets/IMG_3155.jpeg";
import img2 from "../../public/assets/IMG_3156.jpeg";
import img3 from "../../public/assets/IMG_3157.jpeg";
import Image from 'next/image';

function About() {
  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-b from-slate-50 to-white overflow-hidden" id='about'>
      {/* Decorative Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* TEXT SECTION */}
          <div className="order-2 lg:order-1" data-aos="fade-right" data-aos-duration="1000">
            {/* Section Label */}
            <div className="inline-flex items-center space-x-2 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-blue-600 to-transparent" />
              <span className="text-blue-600 uppercase tracking-[0.3em] text-sm font-light">
                About Us
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl font-light text-slate-900 mb-6 leading-tight">
              Empowering Businesses Through
              <span className="block mt-2 font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Strategic Innovation
              </span>
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-6 leading-relaxed font-light">
              At Apex Advisory Group, we believe that every challenge presents an opportunity 
              for transformation. With over 15 years of experience in strategic consulting, 
              we've partnered with industry leaders across multiple sectors to drive 
              sustainable growth and operational excellence.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed font-light">
              Our multidisciplinary team combines deep industry expertise with innovative 
              methodologies to deliver tailored solutions that align with your organization's 
              unique vision and objectives. We don't just provide recommendations—we partner 
              with you to ensure successful implementation and measurable results.
            </p>

            {/* Key Points */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3" data-aos="fade-up" data-aos-delay="200">
                <div className="mt-1 w-6 h-6 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Data-Driven Insights</h3>
                  <p className="text-gray-600 font-light">Leveraging advanced analytics to inform strategic decisions</p>
                </div>
              </div>

              <div className="flex items-start gap-3" data-aos="fade-up" data-aos-delay="300">
                <div className="mt-1 w-6 h-6 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Industry Expertise</h3>
                  <p className="text-gray-600 font-light">Specialized knowledge across finance, technology, and healthcare sectors</p>
                </div>
              </div>

              <div className="flex items-start gap-3" data-aos="fade-up" data-aos-delay="400">
                <div className="mt-1 w-6 h-6 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Proven Methodology</h3>
                  <p className="text-gray-600 font-light">Time-tested frameworks adapted to your unique business context</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button 
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-lg hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300"
              data-aos="fade-up" 
              data-aos-delay="500"
            >
              <span className="flex items-center gap-2">
                Learn More About Us
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>

          {/* IMAGE SECTION - Diagonal Layout */}
          <div className="order-1 lg:order-2 relative" data-aos="fade-left" data-aos-duration="1000">
            <div className="relative h-[500px] lg:h-[600px]">
              
              {/* Large Main Image - Bottom Left */}
              <div 
                className="absolute bottom-0 left-0 w-[70%] h-[65%] rounded-2xl overflow-hidden shadow-2xl z-10"
                data-aos="zoom-in" 
                data-aos-delay="200"
              >
                <Image
                  src={img1} 
                  alt="Consulting team meeting" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
              </div>

              {/* Small Image 1 - Top Right */}
              <div 
                className="absolute top-0 right-0 w-[45%] h-[40%] rounded-2xl overflow-hidden shadow-xl z-20"
                data-aos="zoom-in" 
                data-aos-delay="400"
              >
                <Image
                  src={img2} 
                  alt="Business strategy session" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
              </div>

              {/* Small Image 2 - Middle Right (Diagonal to first small image) */}
              <div 
                className="absolute bottom-[15%] right-[5%] w-[45%] h-[40%] rounded-2xl overflow-hidden shadow-xl z-20"
                data-aos="zoom-in" 
                data-aos-delay="600"
              >
                <Image
                  src={img3} 
                  alt="Professional workspace" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-blue-200 rounded-2xl -z-10" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl -z-10" />
              
              {/* Floating Accent */}
              <div className="absolute top-1/4 -left-8 w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 blur-2xl" />
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Decorative Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
    </section>
  );
}

export default About;
"use client";
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
  };

  const services = [
    "Strategic Planning",
    "Organizational Development",
    "Financial Advisory",
    "Performance Optimization",
    "Mergers & Acquisitions",
    "Innovation Consulting"
  ];

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      content: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      content: "contact@apexadvisory.com",
      link: "mailto:contact@apexadvisory.com"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Us",
      content: "123 Business Plaza, NY 10001",
      link: "#"
    }
  ];

  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-b from-white to-slate-50 overflow-hidden" id='contact'>
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Side - Info */}
          <div data-aos="fade-right">
            {/* Section Header */}
            <div className="mb-8">
              <div className="inline-flex items-center space-x-2 mb-6">
                <div className="h-px w-12 bg-gradient-to-r from-blue-600 to-transparent" />
                <span className="text-blue-600 uppercase tracking-[0.3em] text-sm font-light">
                  Get In Touch
                </span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-light text-slate-900 mb-6 leading-tight">
                Ready to Transform
                <span className="block mt-2 font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Your Business?
                </span>
              </h2>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed font-light">
                Schedule a consultation with our expert team and discover how we can help 
                you achieve your strategic objectives. Let's start a conversation about your 
                business challenges and opportunities.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  className="group flex items-start gap-4 p-6 bg-white rounded-xl border border-slate-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg hover:-translate-x-1"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="p-3 rounded-lg bg-gradient-to-br from-blue-100 to-cyan-100 text-blue-600 group-hover:scale-110 transition-transform duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">{info.title}</h3>
                    <p className="text-gray-600 font-light">{info.content}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Business Hours */}
            <div 
              className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <h3 className="font-semibold text-slate-900 mb-3">Business Hours</h3>
              <div className="space-y-2 text-sm font-light text-gray-600">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div data-aos="fade-left">
            <form 
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-8 lg:p-10 border border-slate-200 shadow-xl"
            >
              <h3 className="text-2xl font-semibold text-slate-900 mb-6">
                Request a Consultation
              </h3>

              <div className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                    placeholder="john@company.com"
                  />
                </div>

                {/* Company & Phone Row */}
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                      placeholder="Your Company"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">
                    Service Interested In *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select a service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell us about your project or challenge..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-lg hover:shadow-xl hover:shadow-blue-500/50 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>

                <p className="text-xs text-gray-500 text-center font-light">
                  We'll get back to you within 24 hours
                </p>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
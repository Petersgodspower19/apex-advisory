import React from 'react';

function TrustedClients() {
  // In a real project, you'd use actual client logos
  const clients = [
    { name: "TechCorp", logo: "TC" },
    { name: "Global Finance", logo: "GF" },
    { name: "HealthPlus", logo: "HP" },
    { name: "RetailMax", logo: "RM" },
    { name: "Innovation Labs", logo: "IL" },
    { name: "Enterprise Solutions", logo: "ES" },
    { name: "Digital Ventures", logo: "DV" },
    { name: "Strategic Partners", logo: "SP" }
  ];

  return (
    <section className="relative py-16 lg:py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,0,0,0.03) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <div className="inline-flex items-center justify-center space-x-2 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-slate-300" />
            <span className="text-slate-500 uppercase tracking-[0.3em] text-xs font-light">
              Trusted By Industry Leaders
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-slate-300" />
          </div>

          <h2 className="text-3xl lg:text-4xl font-light text-slate-900 mb-4">
            Partnering with the
            <span className="font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Best</span>
          </h2>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {clients.map((client, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-xl p-8 border border-slate-200 hover:border-cyan-400 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-1 flex items-center justify-center"
              data-aos="zoom-in"
              data-aos-delay={index * 50}
            >
              {/* Client Logo Placeholder */}
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-br from-slate-300 to-slate-400 group-hover:from-blue-600 group-hover:to-cyan-600 bg-clip-text text-transparent transition-all duration-500">
                  {client.logo}
                </div>
                <div className="text-xs text-slate-400 mt-2 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {client.name}
                </div>
              </div>

              {/* Subtle Corner Accent */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-cyan-100 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-12" data-aos="fade-up" data-aos-delay="400">
          <p className="text-slate-600 font-light text-sm">
            Join <span className="font-semibold text-slate-900">250+</span> companies that trust Apex Advisory Group
          </p>
        </div>
      </div>
    </section>
  );
}

export default TrustedClients;
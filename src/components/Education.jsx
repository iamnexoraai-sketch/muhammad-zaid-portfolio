import React from 'react';
import { education } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="bg-[#0f1419] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:80px_80px] border-b border-white/5">
      
      {/* Torn paper divider at top (from red section) */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#1a2028]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f5a623]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-20">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20 text-center">
          <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-sm text-white/60 font-bold mb-6 shadow-sm bg-white/5 backdrop-blur-sm">
            Academic Background
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 uppercase">
            Education
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            The academic foundation behind the craft.
          </p>
        </div>

        {/* Education Card */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="relative rounded-2xl p-[1px] bg-gradient-to-br from-[#f5a623]/40 via-white/5 to-[#f5a623]/20 hover:from-[#f5a623]/60 hover:to-[#f5a623]/40 transition-all duration-500 group"
        >
          <div className="rounded-2xl bg-[#0f0f0f]/95 p-8 md:p-12 backdrop-blur-md group-hover:bg-[#0f0f0f]/90 transition-all duration-500">
            
            {/* Degree Icon */}
            <div className="flex items-start gap-6">
              <div className="shrink-0 w-14 h-14 rounded-2xl bg-[#f5a623]/10 border border-[#f5a623]/20 flex items-center justify-center text-2xl">
                🎓
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-xs font-black tracking-widest uppercase text-[#f5a623] bg-[#f5a623]/10 px-3 py-1 rounded-full border border-[#f5a623]/20">
                    University
                  </span>
                </div>
                <h3 className="text-white text-2xl md:text-3xl font-black tracking-tight mb-2">
                  {education.degree}
                </h3>
                <p className="text-[#f5a623] text-base font-bold tracking-wide uppercase mb-6">
                  {education.institution}
                </p>
                <p className="text-white/50 text-sm font-medium leading-relaxed max-w-xl">
                  Built a strong foundation in technology and design principles that fuels every project — combining academic rigor with hands-on freelance execution.
                </p>
              </div>
            </div>

            {/* Stats row */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-3xl font-black text-[#f5a623] mb-1">2+</p>
                <p className="text-white/40 text-xs font-bold uppercase tracking-wider">Years Experience</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-black text-[#f5a623] mb-1">100+</p>
                <p className="text-white/40 text-xs font-bold uppercase tracking-wider">Projects Delivered</p>
              </div>
              <div className="text-center col-span-2 md:col-span-1">
                <p className="text-3xl font-black text-[#f5a623] mb-1">3</p>
                <p className="text-white/40 text-xs font-bold uppercase tracking-wider">Countries Served</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;

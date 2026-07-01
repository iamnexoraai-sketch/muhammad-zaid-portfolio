import React from 'react';
import { experienceList } from '../data/portfolioData';

const ExperienceCard = ({ exp, index }) => (
  <div 
    data-aos="fade-up"
    data-aos-delay={index * 150}
    className="bg-[#0f1419] backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:scale-[1.02] hover:border-[#f5a623]/30 hover:shadow-[0_20px_50px_rgba(245,166,35,0.1)] transition-all duration-500 flex flex-col justify-between"
  >
    <div>
      <div className="flex justify-between items-start mb-6">
        <span className="text-white/40 text-xs font-mono font-bold tracking-widest uppercase">
          {exp.duration}
        </span>
        <span className="bg-white/10 text-white text-[10px] font-black tracking-widest uppercase py-1 px-3 rounded-full border border-white/15">
          Freelance
        </span>
      </div>
      <h3 className="text-white text-2xl font-black mb-1 tracking-tight">
        {exp.role}
      </h3>
      <p className="text-[#f5a623] text-sm font-black tracking-wide mb-6 uppercase">
        {exp.organization}
      </p>

      {/* Key Highlights */}
      <div className="mb-6">
        <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-3">Key Highlights:</h4>
        <ul className="text-white/90 text-sm font-medium space-y-2 pl-4 list-disc">
          {exp.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      </div>

      {/* Skills gained */}
      <div className="mb-6">
        <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2">Skills:</h4>
        <ul className="text-white/90 text-sm font-medium space-y-1 pl-4 list-disc">
          {exp.skills.map((skill, i) => (
            <li key={i}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>

    {/* Technologies used */}
    <div className="pt-4 border-t border-white/10">
      <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-3">Technologies:</h4>
      <div className="flex flex-wrap gap-2">
        {exp.tech.map((t) => (
          <span 
            key={t}
            className="px-3 py-1 text-xs font-mono font-bold text-white bg-white/10 rounded-full border border-white/10 hover:bg-white/20 transition-all"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const Internships = () => {
  return (
    <section id="experience" className="bg-[#1a2028] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans border-b border-white/5">
      
      {/* Torn paper divider at top */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0f1419]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-[#f5a623] mb-4 tracking-tight uppercase">
            Experience
          </h2>
          <p className="text-white/60 text-base md:text-lg font-medium max-w-lg mx-auto">
            Real-world freelance work delivering premium e-commerce solutions for clients worldwide.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 gap-6 md:gap-8 max-w-3xl mx-auto">
          {experienceList.map((exp, index) => (
            <ExperienceCard key={exp.organization} exp={exp} index={index} />
          ))}
        </div>

      </div>

      {/* Decorative star */}
      <div className="absolute bottom-10 left-10 text-black opacity-20 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default Internships;

import React, { useState } from 'react';
import { projects, socialLinks } from '../data/portfolioData';

// Import local screenshots
import scenturiesImg from '../assets/projects/scenturies.png';
import picknovaImg from '../assets/projects/picknova.png';
import motherhoodImg from '../assets/projects/motherhood.png';
import urbanavenueImg from '../assets/projects/urbanavenue.png';
import gildedchoiceImg from '../assets/projects/gildedchoice.png';

const projectImages = {
  scenturies: scenturiesImg,
  picksnova: picknovaImg,
  motherhood: motherhoodImg,
  urbanavenue: urbanavenueImg,
  gildedchoice: gildedchoiceImg,
};

const ExternalLinkIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const ProjectCard = ({ project, aosDelay }) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const previewImage = projectImages[project.id];

  return (
    <a
      href={project.links.demo}
      target="_blank"
      rel="noopener noreferrer"
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className={`relative rounded-2xl p-[1px] group transition-all duration-500 block ${
        project.isFlagship 
        ? 'bg-gradient-to-br from-[#f5a623]/50 via-white/10 to-[#f5a623]/30 hover:from-[#f5a623] hover:via-amber-400/30 hover:to-[#f5a623]/60' 
        : 'bg-white/10 hover:bg-white/20'
      }`}
    >
      <div className={`rounded-2xl h-full backdrop-blur-md transition-all duration-500 overflow-hidden ${
        project.isFlagship 
          ? 'bg-[#0f0f0f]/95 group-hover:bg-[#0f0f0f]/90' 
          : 'bg-[#111111]/90 group-hover:bg-[#111111]/80'
      }`}>

        {/* Website Preview Image */}
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#1a1a1a]">
          {/* Loading skeleton */}
          {!imgLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#222] animate-pulse flex items-center justify-center">
              <svg className="w-8 h-8 text-white/10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
          <img
            src={previewImage}
            alt={`${project.title} preview`}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            className={`w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-105 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 flex items-center gap-2 px-4 py-2 bg-white text-black text-sm font-bold rounded-full shadow-xl">
              <ExternalLinkIcon /> Visit Live Site
            </span>
          </div>
        </div>

        <div className="p-6 md:p-8">
          {/* Badge */}
          {project.badge && (
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#f5a623] bg-[#f5a623]/10 px-3 py-1 rounded-full border border-[#f5a623]/20 mb-4">
              {project.badge}
            </span>
          )}

          {/* Number + Title */}
          <div className="flex items-baseline gap-4 mb-4">
            <span className="text-5xl font-black text-white/10 font-serif italic">{project.number}</span>
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">{project.title}</h3>
          </div>

          {/* Description */}
          <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6 max-w-2xl font-medium">
            {project.description}
          </p>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techTags.map((tag) => (
              <span 
                key={tag}
                className="px-3 py-1 text-xs font-bold text-white/70 bg-white/5 rounded-full border border-white/10 hover:bg-[#f5a623]/20 hover:border-[#f5a623]/30 hover:text-[#f5a623] transition-all duration-300 cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Link indicator */}
          <div className="flex items-center gap-2 text-white/40 text-xs font-mono group-hover:text-red-400 transition-colors duration-300 mt-2">
            <ExternalLinkIcon />
            <span>{project.links.demo}</span>
          </div>
        </div>
      </div>
    </a>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="bg-[#0f1419] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:80px_80px] border-b border-white/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20">
          <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-sm text-white/60 font-bold mb-8 shadow-sm bg-white/5 backdrop-blur-sm">
            Featured Projects
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight">
            Stores that <br className="hidden md:block" />convert & grow
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-lg font-medium leading-relaxed">
            A selection of real e-commerce builds — each crafted to convert visitors into customers.
          </p>
        </div>

        {/* Project Cards */}
        <div className="flex flex-col gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              aosDelay={String((index + 1) * 100)}
            />
          ))}
        </div>

        {/* LinkedIn CTA */}
        <div data-aos="fade-up" data-aos-delay="500" className="mt-16 flex justify-center">
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 rounded-full border border-[#f5a623]/40 text-white font-bold text-lg hover:bg-[#f5a623] hover:text-black hover:shadow-[0_0_30px_rgba(245,166,35,0.2)] transition-all duration-500 group"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            View Full Profile on LinkedIn
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

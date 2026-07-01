import React from 'react';
import aboutPhoto from '../assets/about/about-photo.jpg';
import { aboutContent } from '../data/portfolioData';

// === Shopify Icon ===
const ShopifyIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#95BF47" d="M110.5 24.7c-.1-.8-.8-1.2-1.4-1.3-.6-.1-12.7-.9-12.7-.9s-8.4-8.4-9.4-9.3c-1-.9-2.9-.6-3.6-.4-.1 0-1.8.6-4.6 1.4C76.7 9 73.6 5.1 68.2 5.1h-.6C66.1 3.4 64.3 2.5 62.8 2.5c-12.1 0-17.9 15.1-19.7 22.8-4.7 1.5-8 2.5-8.5 2.7-2.6.8-2.7.9-3.1 3.4-.2 1.9-7.3 56.3-7.3 56.3l57.4 9.9 31.1-6.7S110.6 25.5 110.5 24.7zM80.5 15.4c-2.2.7-4.6 1.4-7.2 2.2v-1.6c0-3.1-.4-5.6-1.1-7.6C75.5 9 78.6 11.6 80.5 15.4zM64.9 9.2c.8 1.9 1.3 4.7 1.3 8.4v.5c-3.1 1-6.5 2-9.9 3.1 1.9-7.4 5.5-11 8.6-12zM57.6 5.8c.5 0 1 .2 1.5.5-3.9 1.8-8 6.4-9.7 15.6l-7.3 2.3C44.1 17.6 49.4 5.8 57.6 5.8z"/>
      <path fill="#5E8E3E" d="M109.1 23.4c-.6-.1-12.7-.9-12.7-.9s-8.4-8.4-9.4-9.3c-.4-.4-.9-.5-1.4-.6l-7.5 152.8 31.1-6.7S110.6 25.5 110.5 24.7c-.1-.8-.8-1.2-1.4-1.3z"/>
      <path fill="#FFF" d="M68.2 43.4l-3.8 11.4s-3.4-1.8-7.5-1.8c-6 0-6.3 3.8-6.3 4.7 0 5.2 13.5 7.1 13.5 19.3 0 9.5-6 15.7-14.1 15.7-9.7 0-14.7-6.1-14.7-6.1l2.6-8.6s5.1 4.4 9.4 4.4c2.8 0 4-2.2 4-3.8 0-6.7-11.1-7-11.1-18.1 0-9.3 6.7-18.4 20.2-18.4 5.2.1 7.8 1.3 7.8 1.3z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Shopify</span>
  </div>
);

// === WordPress Icon ===
const WordPressIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#21759B" d="M64 0C28.7 0 0 28.7 0 64s28.7 64 64 64 64-28.7 64-64S99.3 0 64 0zm0 123.5C31.2 123.5 4.5 96.8 4.5 64S31.2 4.5 64 4.5 123.5 31.2 123.5 64 96.8 123.5 64 123.5z"/>
      <path fill="#21759B" d="M8.4 64c0 23.5 13.7 44 33.5 53.8L12.4 40.8C9.8 48 8.4 55.8 8.4 64zM99.7 61.2c0-7.3-2.6-12.4-4.9-16.3-3-4.9-5.8-9.1-5.8-14 0-5.5 4.2-10.6 10.1-10.6.3 0 .5 0 .8.1C90.2 11.3 77.6 6.4 64 6.4c-18.3 0-34.4 9.4-43.8 23.6.8 0 1.5.1 2.3.1 3.7 0 9.4-.4 9.4-.4 1.9-.1 2.1 2.7.2 2.9 0 0-1.9.2-4 .3L45.3 85.5l14.3-42.8-10.2-27.9c-1.9-.1-3.7-.3-3.7-.3-1.9-.1-1.7-3 .2-2.9 0 0 5.8.4 9.3.4 3.7 0 9.4-.4 9.4-.4 1.9-.1 2.1 2.7.2 2.9 0 0-1.9.2-4 .3l16.5 49.2 4.6-15.2c2-6.4 3.5-10.9 3.5-14.8zM64.6 68.8L50.8 109c4.2 1.2 8.6 1.9 13.2 1.9 5.4 0 10.6-.9 15.5-2.6-.1-.2-.2-.4-.3-.6L64.6 68.8zm36.6-24.2c.3 2.1.4 4.4.4 6.9 0 6.8-1.3 14.5-5.1 24.1L84 110.1C101.4 100.6 113.6 81.7 113.6 64c0-7.2-1.8-14.1-5-20.1.3.2.4.5.6.7z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">WordPress</span>
  </div>
);

// === JavaScript Icon ===
const JavaScriptIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <rect width="128" height="128" rx="8" fill="#F7DF1E"/>
      <path fill="#000" d="M112.3 83.4c-1.5-9.8-9.4-14.3-18.2-14.3-7.6 0-12.5 3.3-15.3 8.8h-.2V71h-13.7v57h14.2V97.4c0-7.2 2.1-12.6 8.8-12.6 6.5 0 8 5 8 11.7V128h14.2v-32.1c-.1-5.4-.4-9.7-1.8-12.5zM77.9 71H63.7c0 0 .2 7.8.2 12v45h14.2V83c0-4.3-.2-12-.2-12z"/>
      <path fill="#000" d="M39.8 124.4c-6.1 0-8.5-3.1-9.6-6.2l-11.5 6.7c2.7 5.8 8.4 10.9 21 10.9 13.2 0 20.7-6.5 20.7-17.1 0-9.5-5.5-14.1-15.5-18l-2.6-1.1c-5-2.1-7.2-3.5-7.2-7 0-2.8 2.1-5 5.5-5 3.3 0 5.5 1.5 7.5 5.1l11-6.7c-3.6-6.4-8.7-9-18.5-9-11.5 0-19 7.2-19 17.3 0 9.1 5.3 13.9 14.7 17.5l2.6 1c5.2 2.2 7.8 3.7 7.8 7.3 0 3.4-2.5 5.3-7.3 5.3z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">JavaScript</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#1a2028] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans border-b border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={aboutPhoto} 
                  alt="Muhammad Zaid — Shopify & WordPress Developer" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-[#f5a623] mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-medium mb-12 leading-relaxed max-w-3xl text-[#e8ecf1]"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Row */}
          <div className="flex items-center gap-10 mt-8">
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <ShopifyIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="450" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <WordPressIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <JavaScriptIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0f1419]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-[#f5a623] opacity-20 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-[#f5a623] opacity-20 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;

// ============================================================
// portfolioData.js — Centralized configuration for Muhammad Zaid's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Muhammad Zaid",
  firstName: "Muhammad Zaid",
  brandName: "MZ",
  title: "Shopify & WordPress Developer | E-Commerce Web Designer",
  phone: "+92 308 7931974",
  emails: {
    primary: "zaidpgs000@gmail.com",
    secondary: "zaidpgs000@gmail.com",
  },
  summary:
    "Shopify & WordPress developer and web designer with 2+ years of experience and 100+ projects delivered. Building premium, conversion-focused online stores for brands across Pakistan, Saudi Arabia, and the UAE.",
};

export const socialLinks = {
  github: "https://github.com",
  linkedin: "https://www.linkedin.com/in/muhammad-zaid-3028373b4",
  whatsapp: "https://wa.me/923087931974",
};

export const heroContent = {
  greeting: "Hi, I'm Muhammad Zaid",
  titleHighlight: "Shopify & WordPress Developer",
  subtitle:
    "We Design. We Build. We Grow Your Business.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:zaidpgs000@gmail.com?subject=Project Inquiry — Portfolio&body=Hello Muhammad Zaid,%0D%0A%0D%0AI came across your portfolio and would like to discuss a project with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-[#f5a623] text-xl font-black mx-1 tracking-wide uppercase">Muhammad Zaid</span>, a Shopify &amp; WordPress developer and web designer with 2+ years of experience and 100+ projects delivered. I build premium, conversion-focused online stores for brands across Pakistan, Saudi Arabia, and the UAE. My focus is custom, fully responsive e-commerce builds — clean design, fast load times, SEO-ready structure, and secure checkout — turning ordinary catalogs into brands that sell.`,
  techStack: ["Shopify", "WordPress", "JavaScript"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world stores",
  description:
    "A structured, creative, and performance-driven approach to building e-commerce experiences that convert.",
  cards: [
    {
      number: "01",
      title: "Discover",
      text: "I start by understanding your brand, products, target audience, and business goals to craft the perfect strategy.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting pixel-perfect, conversion-focused layouts with premium aesthetics that match your brand identity.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building fully custom Shopify or WordPress stores with clean code, fast load times, and SEO-ready structure.",
    },
    {
      number: "04",
      title: "Launch",
      text: "Thorough testing, performance optimization, and smooth go-live — followed by ongoing support and growth.",
    },
  ],
  endText: "Ready to sell!",
};

// Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "E-Commerce & CMS",
      skills: [
        { name: "Shopify", level: 95 },
        { name: "Liquid", level: 90 },
        { name: "Dawn Theme", level: 92 },
        { name: "WordPress", level: 90 },
        { name: "WooCommerce", level: 88 },
        { name: "Elementor", level: 88 },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 92 },
        { name: "JavaScript", level: 85 },
        { name: "Responsive Design", level: 95 },
        { name: "Tailwind CSS", level: 85 },
      ],
    },
    {
      title: "Design",
      skills: [
        { name: "UI/UX Design", level: 88 },
        { name: "Figma", level: 85 },
        { name: "Brand Identity", level: 85 },
        { name: "Landing Page Design", level: 90 },
        { name: "CRO", level: 82 },
      ],
    },
    {
      title: "SEO & Performance",
      skills: [
        { name: "On-Page SEO", level: 88 },
        { name: "Speed Optimization", level: 85 },
        { name: "Mobile-First", level: 95 },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git / GitHub", level: 85 },
        { name: "VS Code", level: 90 },
        { name: "Photoshop", level: 80 },
        { name: "Canva", level: 90 },
      ],
    },
  ],
};

export const projects = [
  {
    id: "scenturies",
    number: "01",
    badge: "⭐ 4.9 / 172+ Reviews",
    title: "Scenturies",
    description:
      "Premium candle brand from Pakistan. Custom Shopify store with a luxury aesthetic, immersive product presentation, and a full branded experience — earning 172+ five-star reviews.",
    techTags: ["Shopify", "Liquid", "Custom Theme"],
    links: {
      demo: "https://scenturies.com",
    },
    isFlagship: true,
  },
  {
    id: "picksnova",
    number: "02",
    badge: null,
    title: "PickNova",
    description:
      "Multi-category lifestyle store built for the Saudi Arabian market — spanning Tech, Beauty, Home, Kids, and Wellness in one cohesive Shopify experience.",
    techTags: ["Shopify", "Multi-Category", "KSA Market"],
    links: {
      demo: "https://picksnova.shop",
    },
    isFlagship: false,
  },
  {
    id: "motherhood",
    number: "03",
    badge: null,
    title: "Motherhood.pk",
    description:
      "Brand-forward community store with strong storytelling, a custom landing page, and an emotional design language built around parenthood and trust.",
    techTags: ["Shopify", "Liquid", "Brand Storytelling"],
    links: {
      demo: "https://motherhood.pk",
    },
    isFlagship: false,
  },
  {
    id: "urbanavenue",
    number: "04",
    badge: null,
    title: "Urban Avenue",
    description:
      "Premium lifestyle store for the KSA market featuring an espresso & gold aesthetic — designed to position the brand as a high-end destination.",
    techTags: ["Shopify", "Premium Design", "KSA Market"],
    links: {
      demo: "https://urbanavenue.store",
    },
    isFlagship: false,
  },
  {
    id: "gildedchoice",
    number: "05",
    badge: null,
    title: "Gilded Choice",
    description:
      "Conversion-focused e-commerce store for the UAE market, built with a sharp focus on product discovery, checkout optimization, and clean brand presentation.",
    techTags: ["Shopify", "CRO", "UAE Market"],
    links: {
      demo: "https://gildedchoice.shop",
    },
    isFlagship: false,
  },
];

export const experienceList = [
  {
    organization: "Self-Employed (Remote)",
    role: "Freelance Shopify & WordPress Developer",
    duration: "2023 — Present",
    skills: [
      "Custom Shopify Theme Development",
      "WordPress + WooCommerce Builds",
      "On-Page SEO & Speed Optimization",
      "Brand Identity & UI/UX Design",
    ],
    tech: ["Shopify", "Liquid", "WordPress", "WooCommerce", "Figma", "Elementor"],
    highlights: [
      "Designed and developed many web & e-commerce projects for clients across Pakistan, USA, KSA, and UAE",
      "Built custom Shopify themes using Liquid and the Dawn framework with brand-specific sections and animations",
      "Delivered WordPress + WooCommerce sites with custom design, on-page SEO, and speed optimization",
    ],
  },
];

export const education = {
  degree: "Bachelor's Degree (Graduate)",
  institution: "Government College University, Faisalabad (GCUF)",
  cgpa: null,
  graduation: null,
};

export const footerContent = {
  taglines: [
    "Shopify & WordPress Developer",
    "E-Commerce Web Designer",
    "100+ Projects Delivered",
  ],
  credential: "2+ Years Experience · 100+ Projects",
  copyright: `© ${new Date().getFullYear()} Muhammad Zaid | Built with React`,
};

// Web3Forms Configuration
// ⚠️  PASTE YOUR WEB3FORMS ACCESS KEY BELOW
// Get your free key at: https://web3forms.com
// File: src/data/portfolioData.js  →  web3formsConfig.accessKey
export const web3formsConfig = {
  accessKey: "35b32f7e-1274-4ab0-a299-6a085e703d73",   // ← replace this value
  recipientEmail: "zaidpgs000@gmail.com",
};

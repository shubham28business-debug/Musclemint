import React, { useState } from "react";
import axios from "axios";
import {
  Phone,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  ChevronRight,
  ShieldCheck,
  Tag,
  Users,
  Store,
  Dumbbell,
  Menu,
  X,
  Send,
  Star,
  Award,
  Sparkles,
} from "lucide-react";
import { toast, Toaster } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PHONE = "8668694153";
const PHONE_DISPLAY = "+91 86686 94153";
const WA_LINK = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi Muscle Mint, I'd like to know more about your supplements."
)}`;
const ADDRESS =
  "Shop No. 3, Gaurav Complex, Shiv Shakti Nagar, Jail Road, Nashik";
const MAP_QUERY = encodeURIComponent(
  "Muscle Mint, Gaurav Complex, Shiv Shakti Nagar, Jail Road, Nashik"
);
const MAP_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const MAP_LINK = "https://share.google/N9pbEM6cqSzO6XVou";
const INSTAGRAM = "https://www.instagram.com/musclemintsupplements";
const REEL_URL = "https://www.instagram.com/reel/DWG64oXkQyC/embed";

const LOGO =
  "https://customer-assets.emergentagent.com/job_fuel-fitness-nasik/artifacts/6w1i5h8c_Screenshot%202026-05-10%20102548.png";
const OWNER =
  "https://customer-assets.emergentagent.com/job_03620486-1396-414c-b484-4b538761698b/artifacts/hvhgcu40_Gemini_Generated_Image_f7bgqdf7bgqdf7bg.png";
const SHOP_1 =
  "https://customer-assets.emergentagent.com/job_03620486-1396-414c-b484-4b538761698b/artifacts/jm5wqzqn_WhatsApp%20Image%202026-05-08%20at%2018.10.55.jpeg";
const SHOP_2 =
  "https://customer-assets.emergentagent.com/job_03620486-1396-414c-b484-4b538761698b/artifacts/rgufwn8r_WhatsApp%20Image%202026-05-08%20at%2018.10.48.jpeg";
const SHOP_3 =
  "https://customer-assets.emergentagent.com/job_03620486-1396-414c-b484-4b538761698b/artifacts/fsaokq9d_WhatsApp%20Image%202026-05-09%20at%2015.40.37.jpeg";
const HERO_BG = "https://images.pexels.com/photos/29392546/pexels-photo-29392546.jpeg";

const CATEGORIES = [
  {
    name: "Whey Protein",
    desc: "Premium imported & domestic whey for lean muscle gains.",
    img: "https://images.unsplash.com/photo-1775199603089-e953f3716737?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2ODl8MHwxfHNlYXJjaHwxfHx3aGV5JTIwcHJvdGVpbiUyMHN1cHBsZW1lbnQlMjBkYXJrfGVufDB8fHx8MTc3ODM4ODU3OHww&ixlib=rb-4.1.0&q=85",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    name: "Mass Gainers",
    desc: "High-calorie blends to fuel serious bulking.",
    img: "https://images.unsplash.com/photo-1693996045346-d0a9b9470909?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwcG93ZGVyJTIwZGFyayUyMGJhY2tncm91bmR8ZW58MHx8fHwxNzc4Mzg4NTg3fDA&ixlib=rb-4.1.0&q=85",
    span: "",
  },
  {
    name: "Creatine",
    desc: "Micronised monohydrate for power & endurance.",
    img: "https://images.unsplash.com/photo-1618498732683-49d1025cc9af?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxjcmVhdGluZSUyMHBvd2RlciUyMHNjb29wJTIwZGFya3xlbnwwfHx8fDE3NzgzODg1ODN8MA&ixlib=rb-4.1.0&q=85",
    span: "",
  },
  {
    name: "Pre-Workout",
    desc: "Explosive energy, focus and pumps.",
    img: "https://images.unsplash.com/photo-1704650311981-419f841421cc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxwcmV3b3Jrb3V0JTIwZW5lcmd5JTIwZHJpbmslMjBkYXJrfGVufDB8fHx8MTc3ODM4ODU4M3ww&ixlib=rb-4.1.0&q=85",
    span: "lg:col-span-2",
  },
  {
    name: "Vitamins & Wellness",
    desc: "Multivitamins, omega-3, shilajit & immunity.",
    img: "https://images.unsplash.com/photo-1729949127879-2d6556e2aee8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NjV8MHwxfHNlYXJjaHwxfHx2aXRhbWluJTIwc3VwcGxlbWVudCUyMHBpbGxzJTIwZGFya3xlbnwwfHx8fDE3NzgzODg1ODN8MA&ixlib=rb-4.1.0&q=85",
    span: "",
  },
  {
    name: "Fitness Accessories",
    desc: "Shaker bottles, gym belts & lifting gear.",
    img: "https://images.unsplash.com/photo-1734630341082-0fec0e10126c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwzfHxneW0lMjBmaXRuZXNzJTIwYWNjZXNzb3JpZXMlMjBkYXJrfGVufDB8fHx8MTc3ODM4ODU3OHww&ixlib=rb-4.1.0&q=85",
    span: "",
  },
  {
    name: "Healthy Snacks & Oats",
    desc: "Peanut butter, protein oats & clean snacks.",
    img: "https://images.unsplash.com/photo-1572359753596-b342fe6d2e48?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwYmFyJTIwb2F0cyUyMGRhcmt8ZW58MHx8fHwxNzc4Mzg4NTgzfDA&ixlib=rb-4.1.0&q=85",
    span: "lg:col-span-2",
  },
];

const REASONS = [
  {
    icon: ShieldCheck,
    title: "100% Authentic",
    body: "Every product is sourced from verified distributors and tested for purity.",
  },
  {
    icon: Tag,
    title: "Affordable Prices",
    body: "Genuine MRP & exclusive bundle deals you won't find online.",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    body: "Personalised stack recommendations from real lifters.",
  },
  {
    icon: Store,
    title: "Trusted Local Store",
    body: "Walk in, talk to us, hold the product before you buy. Nashik's go-to.",
  },
  {
    icon: Dumbbell,
    title: "Fitness Community",
    body: "We back your goals with workout tips, diet plans, and motivation.",
  },
  {
    icon: Award,
    title: "Top Brands",
    body: "MuscleBlaze, MuscleTech, ON, GAT, Pintola, Alpino, Kapiva & more.",
  },
];

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "categories", label: "Products" },
  { id: "why", label: "Why Us" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

const Marquee = () => {
  const items = [
    "100% AUTHENTIC",
    "EXPERT ADVICE",
    "BEST PRICES IN NASHIK",
    "TOP BRANDS",
    "WALK-IN STORE",
    "FUEL YOUR JOURNEY",
  ];
  const list = [...items, ...items];
  return (
    <div
      className="relative overflow-hidden border-y border-[#262626] bg-[#0a0a0a] py-4"
      data-testid="marquee-strip"
    >
      <div className="mm-marquee flex gap-12 whitespace-nowrap">
        {list.map((t, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="mm-display text-2xl text-white">{t}</span>
            <span className="text-[#A3E635]">●</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/70 border-b border-[#262626]"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-24 flex items-center justify-between">
        <button
          onClick={() => go("home")}
          className="flex items-center gap-3"
          data-testid="navbar-logo-btn"
        >
          <img src={LOGO} alt="Muscle Mint" className="h-16 w-16 sm:h-20 sm:w-20 object-contain bg-white rounded-full p-1" />
          <div className="hidden sm:block leading-tight">
            <div className="mm-display text-xl text-white">MUSCLE MINT</div>
            <div className="mm-eyebrow text-[10px]">Nashik · Est. Local</div>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-10">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className="text-sm font-semibold uppercase tracking-widest text-white/80 hover:text-[#A3E635] transition-colors"
              data-testid={`nav-${n.id}`}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${TEL}`}
            className="hidden md:inline-flex mm-cta-primary text-sm"
            data-testid="navbar-call-btn"
          >
            <Phone size={16} /> Call Now
          </a>
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            data-testid="navbar-mobile-toggle"
            aria-label="Toggle menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#262626] bg-black" data-testid="mobile-menu">
          <div className="px-5 py-6 flex flex-col gap-5">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="text-left mm-display text-2xl text-white hover:text-[#A3E635]"
                data-testid={`mobile-nav-${n.id}`}
              >
                {n.label}
              </button>
            ))}
            <a href={`tel:${TEL}`} className="mm-cta-primary justify-center" data-testid="mobile-call-btn">
              <Phone size={16} /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

const Hero = () => (
  <section id="home" className="relative pt-24 min-h-screen flex items-center overflow-hidden" data-testid="hero">
    <div className="absolute inset-0">
      <img src={HERO_BG} alt="" className="w-full h-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-24 grid lg:grid-cols-12 gap-10 items-center w-full">
      <div className="lg:col-span-8 mm-fadeup">
        <div className="mm-eyebrow mb-6 flex items-center gap-3">
          <span className="inline-block w-10 h-px bg-[#A3E635]" /> Premium Supplement Store · Nashik
        </div>
        <h1 className="mm-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl text-white">
          FUEL YOUR<br />
          <span className="text-[#A3E635]">FITNESS</span> JOURNEY
        </h1>
        <p className="mt-8 max-w-xl text-lg text-[#A3A3A3] leading-relaxed">
          Authentic protein, creatine, mass gainers, vitamins & gym essentials —
          handpicked for lifters who don't compromise. Walk into Nashik's most
          trusted local supplement store.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <button
            onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })}
            className="mm-cta-primary"
            data-testid="hero-shop-now-btn"
          >
            Shop Now <ChevronRight size={18} />
          </button>
          <a href={`tel:${TEL}`} className="mm-cta-outline" data-testid="hero-call-btn">
            <Phone size={18} /> Call Us
          </a>
        </div>

        <div className="mt-14 grid grid-cols-3 max-w-lg gap-6">
          {[
            { k: "500+", v: "Products" },
            { k: "20+", v: "Top Brands" },
            { k: "100%", v: "Genuine" },
          ].map((s) => (
            <div key={s.v} className="border-l-2 border-[#A3E635] pl-4">
              <div className="mm-display text-4xl text-white">{s.k}</div>
              <div className="mm-eyebrow text-[10px] mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden lg:flex lg:col-span-4 justify-end">
        <div className="relative w-80 h-80 xl:w-96 xl:h-96 mm-fadeup">
          <div className="absolute inset-0 bg-[#A3E635] blur-3xl opacity-25 rounded-full" />
          <img src={LOGO} alt="Muscle Mint" className="relative w-full h-full object-contain bg-white rounded-full p-6" />
        </div>
      </div>
    </div>

    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 mm-eyebrow text-[10px]">
      Scroll ↓
    </div>
  </section>
);

const About = () => (
  <section id="about" className="relative py-24 lg:py-32" data-testid="about">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div className="relative">
        <div className="absolute -inset-4 border border-[#A3E635]/30" />
        <img src={OWNER} alt="Shivam Nagare" className="relative w-full h-[520px] object-cover grayscale hover:grayscale-0 transition-all duration-700" data-testid="owner-photo" />
        <div className="absolute -bottom-6 -right-6 bg-[#A3E635] text-black px-6 py-4">
          <div className="mm-display text-2xl">SHIVAM NAGARE</div>
          <div className="mm-eyebrow text-[10px] text-black/70">Founder · Muscle Mint</div>
        </div>
      </div>

      <div>
        <div className="mm-eyebrow mb-4">About The Store</div>
        <h2 className="mm-display text-5xl lg:text-6xl text-white">
          Built by lifters,<br />
          <span className="text-[#A3E635]">for lifters.</span>
        </h2>
        <p className="mt-6 text-[#A3A3A3] text-lg leading-relaxed">
          Muscle Mint is Nashik's go-to destination for genuine fitness
          nutrition. From premium <span className="text-white">whey protein</span>,{" "}
          <span className="text-white">mass gainers</span> and{" "}
          <span className="text-white">creatine</span> to{" "}
          <span className="text-white">pre-workouts, vitamins, peanut butter,
          shaker bottles</span> and everyday health accessories — we stock only
          what we'd take ourselves.
        </p>
        <p className="mt-4 text-[#A3A3A3] leading-relaxed">
          No fakes. No exaggerated claims. Just honest products, fair prices,
          and a team that actually trains.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4">
          <div className="mm-card p-6">
            <Sparkles className="text-[#A3E635] mb-3" size={22} />
            <div className="mm-display text-2xl text-white">GENUINE</div>
            <div className="text-sm text-[#A3A3A3] mt-1">Verified sourcing</div>
          </div>
          <div className="mm-card p-6">
            <Star className="text-[#A3E635] mb-3" size={22} />
            <div className="mm-display text-2xl text-white">RATED 5★</div>
            <div className="text-sm text-[#A3A3A3] mt-1">By local athletes</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Categories = () => (
  <section id="categories" className="relative py-24 lg:py-32 bg-[#0a0a0a]" data-testid="categories">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
        <div>
          <div className="mm-eyebrow mb-3">Our Range</div>
          <h2 className="mm-display text-5xl lg:text-6xl text-white">
            Product <span className="text-[#A3E635]">Categories</span>
          </h2>
        </div>
        <p className="max-w-md text-[#A3A3A3]">
          Everything you need under one roof — from beginner stacks to advanced
          performance fuel. Tap a category, walk in, lift heavier.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[260px] gap-4">
        {CATEGORIES.map((c, i) => (
          <a
            key={c.name}
            href={`tel:${TEL}`}
            className={`group relative overflow-hidden mm-card ${c.span} min-h-[260px]`}
            data-testid={`category-${c.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}
          >
            <img src={c.img} alt={c.name} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            <div className="relative h-full flex flex-col justify-between p-6">
              <div className="mm-eyebrow text-[10px]">0{i + 1}</div>
              <div>
                <h3 className="mm-display text-3xl lg:text-4xl text-white group-hover:text-[#A3E635] transition-colors">
                  {c.name}
                </h3>
                <p className="text-sm text-[#A3A3A3] mt-2 max-w-xs">{c.desc}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-[#A3E635] text-xs font-bold uppercase tracking-widest">
                  Enquire <ChevronRight size={14} />
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

const WhyUs = () => (
  <section id="why" className="relative py-24 lg:py-32" data-testid="why-us">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="mm-eyebrow mb-3">Why Choose Us</div>
        <h2 className="mm-display text-5xl lg:text-6xl text-white">
          The <span className="text-[#A3E635]">Muscle Mint</span> Edge
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {REASONS.map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.title} className="mm-card p-8" data-testid={`reason-${r.title.replace(/\s+/g, "-").toLowerCase()}`}>
              <div className="w-12 h-12 flex items-center justify-center bg-[#A3E635] text-black mb-6">
                <Icon size={22} />
              </div>
              <h3 className="mm-display text-2xl text-white">{r.title}</h3>
              <p className="text-[#A3A3A3] mt-2 leading-relaxed">{r.body}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const Gallery = () => (
  <section id="gallery" className="relative py-24 lg:py-32 bg-[#0a0a0a]" data-testid="gallery">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
        <div>
          <div className="mm-eyebrow mb-3">Inside The Store</div>
          <h2 className="mm-display text-5xl lg:text-6xl text-white">
            Step Into <span className="text-[#A3E635]">Muscle Mint</span>
          </h2>
        </div>
        <p className="max-w-md text-[#A3A3A3]">
          Stocked shelves, top brands and a layout built for serious shoppers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-4 lg:h-[640px]">
        <div className="lg:row-span-2 relative overflow-hidden group" data-testid="gallery-1">
          <img src={SHOP_3} alt="Muscle Mint store interior" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 min-h-[320px]" />
          <div className="absolute bottom-4 left-4 mm-display text-2xl text-white bg-black/70 px-3 py-1">SHELF VIEW</div>
        </div>
        <div className="relative overflow-hidden group" data-testid="gallery-2">
          <img src={SHOP_1} alt="Creatine and supplements display" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 min-h-[200px]" />
          <div className="absolute bottom-4 left-4 mm-display text-xl text-white bg-black/70 px-3 py-1">CREATINE</div>
        </div>
        <div className="relative overflow-hidden group" data-testid="gallery-3">
          <img src={SHOP_2} alt="Shakers and peanut butter shelf" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 min-h-[200px]" />
          <div className="absolute bottom-4 left-4 mm-display text-xl text-white bg-black/70 px-3 py-1">ACCESSORIES</div>
        </div>
        <div className="lg:col-span-2 relative overflow-hidden group bg-[#141414] border border-[#262626] flex items-center justify-center p-8" data-testid="gallery-cta">
          <div className="text-center">
            <Store className="text-[#A3E635] mx-auto mb-4" size={36} />
            <div className="mm-display text-3xl text-white">VISIT US IN PERSON</div>
            <div className="mm-eyebrow text-[10px] mt-2">{ADDRESS}</div>
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noreferrer"
              className="mm-cta-primary mt-6 inline-flex"
              data-testid="gallery-directions-btn"
            >
              Get Directions <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Reel = () => (
  <section className="relative py-24 lg:py-32" data-testid="reel-section">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <div className="mm-eyebrow mb-3 flex items-center gap-3">
          <Instagram size={14} /> Watch Us
        </div>
        <h2 className="mm-display text-5xl lg:text-6xl text-white">
          Catch Us On <span className="text-[#A3E635]">Instagram</span>
        </h2>
        <p className="mt-6 text-[#A3A3A3] text-lg leading-relaxed max-w-md">
          Reels, stack tips, restock alerts and behind-the-counter moments.
          Follow <span className="text-white">@musclemintsupplements</span> for
          the freshest drops in Nashik.
        </p>
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noreferrer"
          className="mt-8 mm-cta-outline inline-flex"
          data-testid="reel-follow-btn"
        >
          <Instagram size={18} /> Follow on Instagram
        </a>
      </div>

      <div className="relative">
        <div className="absolute -inset-3 bg-[#A3E635]/20 blur-2xl" />
        <div className="relative mx-auto w-full max-w-[400px] aspect-[9/16] bg-black border border-[#262626] overflow-hidden">
          <iframe
            src={REEL_URL}
            title="Muscle Mint Reel"
            className="w-full h-full"
            frameBorder="0"
            scrolling="no"
            allow="autoplay; encrypted-media"
            allowFullScreen
            data-testid="reel-iframe"
          />
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please enter your name and phone");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Thanks! We'll call you back shortly.");
      setForm({ name: "", phone: "", message: "" });
    } catch (err) {
      toast.error("Couldn't send. Please call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[#0a0a0a]" data-testid="contact">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="mm-eyebrow mb-3">Get In Touch</div>
          <h2 className="mm-display text-5xl lg:text-6xl text-white">
            Visit. Call. <span className="text-[#A3E635]">Lift.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <a href={`tel:${TEL}`} className="mm-card p-6 flex items-center gap-5 group" data-testid="contact-phone">
              <div className="w-12 h-12 bg-[#A3E635] text-black flex items-center justify-center mm-pulse">
                <Phone size={20} />
              </div>
              <div>
                <div className="mm-eyebrow text-[10px]">Call Us</div>
                <div className="mm-display text-2xl text-white group-hover:text-[#A3E635] transition-colors">{PHONE_DISPLAY}</div>
              </div>
            </a>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="block bg-[#25D366] hover:bg-[#1EBE5D] transition-colors p-6 flex items-center gap-5"
              data-testid="contact-whatsapp"
            >
              <div className="w-12 h-12 bg-black text-[#25D366] flex items-center justify-center">
                <Send size={20} />
              </div>
              <div>
                <div className="text-[10px] tracking-[0.28em] uppercase font-bold text-black/70">WhatsApp Us</div>
                <div className="mm-display text-2xl text-black">CHAT NOW</div>
              </div>
            </a>

            <div className="mm-card p-6 flex items-start gap-5" data-testid="contact-address">
              <div className="w-12 h-12 bg-[#141414] border border-[#A3E635]/40 text-[#A3E635] flex items-center justify-center">
                <MapPin size={20} />
              </div>
              <div>
                <div className="mm-eyebrow text-[10px]">Store Address</div>
                <div className="text-white text-lg mt-1 leading-relaxed">{ADDRESS}</div>
                <a href={MAP_LINK} target="_blank" rel="noreferrer" className="text-[#A3E635] text-sm font-bold uppercase tracking-widest mt-2 inline-flex items-center gap-1">
                  Open in Maps <ChevronRight size={14} />
                </a>
              </div>
            </div>

            <form onSubmit={submit} className="mm-card p-6 space-y-3" data-testid="contact-form">
              <div className="mm-eyebrow text-[10px]">Request A Callback</div>
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-black border border-[#262626] focus:border-[#A3E635] outline-none px-4 py-3 text-white placeholder:text-[#666]"
                data-testid="contact-form-name"
              />
              <input
                type="tel"
                placeholder="Phone number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-black border border-[#262626] focus:border-[#A3E635] outline-none px-4 py-3 text-white placeholder:text-[#666]"
                data-testid="contact-form-phone"
              />
              <textarea
                placeholder="What are you looking for? (optional)"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-black border border-[#262626] focus:border-[#A3E635] outline-none px-4 py-3 text-white placeholder:text-[#666] resize-none"
                data-testid="contact-form-message"
              />
              <button type="submit" disabled={loading} className="mm-cta-primary w-full justify-center disabled:opacity-60" data-testid="contact-form-submit">
                {loading ? "Sending..." : "Request Callback"} <ChevronRight size={16} />
              </button>
            </form>
          </div>

          <div className="relative min-h-[480px] lg:min-h-full mm-card overflow-hidden" data-testid="contact-map">
            <iframe
              src={MAP_EMBED}
              title="Muscle Mint Location"
              className="w-full h-full min-h-[480px]"
              frameBorder="0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ filter: "invert(0.92) hue-rotate(180deg) brightness(0.95) contrast(0.9)" }}
            />
            <div className="absolute top-4 left-4 bg-black border border-[#A3E635] px-4 py-2">
              <div className="mm-eyebrow text-[10px] text-[#A3E635]">Muscle Mint</div>
              <div className="mm-display text-lg text-white">NASHIK</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="relative bg-black border-t border-[#262626] pt-16 pb-8" data-testid="footer">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      <div className="grid lg:grid-cols-4 gap-10 mb-12">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <img src={LOGO} alt="Muscle Mint" className="h-16 w-16 object-contain bg-white rounded-full p-1" />
            <div>
              <div className="mm-display text-2xl text-white">MUSCLE MINT</div>
              <div className="mm-eyebrow text-[10px]">Fuel Your Fitness Journey</div>
            </div>
          </div>
          <p className="mt-5 text-[#A3A3A3] max-w-sm leading-relaxed">
            Nashik's most trusted local supplement & fitness nutrition store.
            Genuine products. Honest advice. Real results.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="w-10 h-10 border border-[#262626] hover:border-[#A3E635] hover:text-[#A3E635] flex items-center justify-center text-white transition-colors" data-testid="footer-instagram">
              <Instagram size={18} />
            </a>
            <a href={`https://wa.me/91${PHONE}`} target="_blank" rel="noreferrer" className="w-10 h-10 border border-[#262626] hover:border-[#25D366] hover:text-[#25D366] flex items-center justify-center text-white transition-colors" data-testid="footer-whatsapp">
              <Send size={18} />
            </a>
            <a href={`tel:${TEL}`} className="w-10 h-10 border border-[#262626] hover:border-[#A3E635] hover:text-[#A3E635] flex items-center justify-center text-white transition-colors" data-testid="footer-phone">
              <Phone size={18} />
            </a>
            <a href="#" className="w-10 h-10 border border-[#262626] hover:border-[#A3E635] hover:text-[#A3E635] flex items-center justify-center text-white transition-colors" data-testid="footer-facebook">
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div>
          <div className="mm-eyebrow mb-4">Visit Us</div>
          <div className="flex gap-3 text-[#A3A3A3] text-sm leading-relaxed">
            <MapPin size={16} className="text-[#A3E635] mt-0.5 shrink-0" />
            {ADDRESS}
          </div>
          <div className="mt-3 flex gap-3 text-[#A3A3A3] text-sm">
            <Phone size={16} className="text-[#A3E635] mt-0.5 shrink-0" />
            <a href={`tel:${TEL}`} className="hover:text-white">{PHONE_DISPLAY}</a>
          </div>
        </div>

        <div>
          <div className="mm-eyebrow mb-4">Store Timings</div>
          <div className="flex gap-3 text-[#A3A3A3] text-sm">
            <Clock size={16} className="text-[#A3E635] mt-0.5 shrink-0" />
            <div>
              <div>Open All 7 Days</div>
              <div className="text-white text-base mt-1">11:00 AM – 9:00 PM</div>
              <div className="mt-2 text-xs">Monday – Sunday</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mm-divider mb-6" />

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-[#666]">
        <div className="mm-eyebrow text-[10px]">© {new Date().getFullYear()} Muscle Mint · All Rights Reserved</div>
        <div className="mm-eyebrow text-[10px]">Designed for Lifters · Built in Nashik</div>
      </div>
    </div>
  </footer>
);

const FloatingWA = () => (
  <a
    href={WA_LINK}
    target="_blank"
    rel="noreferrer"
    className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-2xl mm-pulse"
    data-testid="floating-whatsapp"
    aria-label="WhatsApp"
  >
    <Send size={22} />
  </a>
);

export default function MuscleMint() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white" data-testid="musclemint-page">
      <Toaster theme="dark" position="top-center" />
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Categories />
      <WhyUs />
      <Gallery />
      <Reel />
      <Contact />
      <Footer />
      <FloatingWA />
    </div>
  );
}
   <FloatingWA />
    </div>
  );
}

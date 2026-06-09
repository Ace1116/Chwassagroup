import { useState, useEffect } from "react";
import {
  Menu, X, MapPin, Phone, Mail, ExternalLink, ChevronRight, Star,
  Calendar, Users, ShoppingBag, Utensils, Film, ArrowRight, ChevronDown,
} from "lucide-react";
import logoImg from "@/imports/chwassa-logo.png";
import foodProductsLogoImg from "@/imports/chwassa-food-products-logo.png";
import vegAacharCatalogImg from "@/imports/aachar-catalog-veg.jpg";
import meatAacharCatalogImg from "@/imports/aachar-catalog-meat.jpg";
import snacksCatalogImg from "@/imports/snacks-catalog.jpg";

type Page = "home" | "about" | "contact" | "food-products" | "production" | "food-outlets";

function FoodProductsLogoIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <img
      src={foodProductsLogoImg}
      alt=""
      aria-hidden="true"
      className={`${className} object-contain`}
    />
  );
}

/* ─── Header ─────────────────────────────────────────────────────────────── */
function Header({ current, navigate }: { current: Page; navigate: (p: Page) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const go = (p: Page) => {
    navigate(p);
    setMenuOpen(false);
    setDivisionsOpen(false);
  };

  const mainLinks: { label: string; page: Page }[] = [
    { label: "Home", page: "home" },
    { label: "About", page: "about" },
    { label: "Contact", page: "contact" },
  ];

  const divisionLinks: { label: string; page: Page; icon: React.ReactNode }[] = [
    { label: "Food Products", page: "food-products", icon: <FoodProductsLogoIcon className="h-5 w-5" /> },
    { label: "Production", page: "production", icon: <Film size={15} /> },
    { label: "Food Outlets", page: "food-outlets", icon: <Utensils size={15} /> },
  ];

  const isDivisionActive = ["food-products", "production", "food-outlets"].includes(current);

  return (
    <header className="sticky top-0 z-50 bg-[#fff7ed] shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button onClick={() => go("home")} className="shrink-0" aria-label="Go to home">
            <img src={logoImg} alt="Chwassa Group" className="h-12 md:h-16 w-auto object-contain" />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {mainLinks.map(({ label, page }) => (
              <button
                key={page}
                onClick={() => go(page)}
                className={`px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide transition-colors ${
                  current === page
                    ? "bg-[#f97316] text-white"
                    : "text-[#0a0a0a]/75 hover:text-[#0a0a0a] hover:bg-[#0a0a0a]/10"
                }`}
              >
                {label}
              </button>
            ))}

            {/* Divisions dropdown */}
            <div className="relative ml-1">
              <button
                onClick={() => setDivisionsOpen(!divisionsOpen)}
                onBlur={() => setTimeout(() => setDivisionsOpen(false), 150)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide transition-colors ${
                  isDivisionActive
                    ? "bg-[#f97316] text-white"
                    : "text-[#0a0a0a]/75 hover:text-[#0a0a0a] hover:bg-[#0a0a0a]/10"
                }`}
              >
                Divisions
                <ChevronDown size={14} className={`transition-transform ${divisionsOpen ? "rotate-180" : ""}`} />
              </button>

              {divisionsOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-[#0a0a0a]/10 rounded-xl shadow-2xl overflow-hidden">
                  {divisionLinks.map(({ label, page, icon }) => (
                    <button
                      key={page}
                      onClick={() => go(page)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-colors ${
                        current === page
                          ? "bg-[#f97316] text-white"
                          : "text-[#0a0a0a]/75 hover:bg-[#f97316]/20 hover:text-[#0a0a0a]"
                      }`}
                    >
                      <span className="text-[#f97316]">{icon}</span>
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#0a0a0a] p-2 rounded-md hover:bg-[#0a0a0a]/10 transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#fff7ed] border-t border-[#0a0a0a]/10 px-4 pb-6 pt-3 space-y-1">
          {mainLinks.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => go(page)}
              className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wide transition-colors ${
                current === page ? "bg-[#f97316] text-white" : "text-[#0a0a0a] hover:bg-[#0a0a0a]/10"
              }`}
            >
              {label}
            </button>
          ))}

          <div className="pt-2 pb-1 px-4">
            <div className="text-[#f97316] text-xs font-bold uppercase tracking-widest">Divisions</div>
          </div>
          {divisionLinks.map(({ label, page, icon }) => (
            <button
              key={page}
              onClick={() => go(page)}
              className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center gap-3 ${
                current === page ? "bg-[#f97316] text-white" : "text-[#0a0a0a]/80 hover:bg-[#0a0a0a]/10"
              }`}
            >
              <span className={current === page ? "text-white" : "text-[#f97316]"}>{icon}</span>
              Chwassa {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */
function Footer({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <footer className="bg-[#fff7ed] text-[#0a0a0a] pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-[#0a0a0a]/10">
          {/* Brand */}
          <div className="md:col-span-1">
            <img src={logoImg} alt="Chwassa Group" className="h-20 w-auto object-contain mb-4" />
            <p className="text-[#0a0a0a]/60 text-sm leading-relaxed">
              A growing family of food and entertainment brands delivering quality, taste, and unforgettable experiences.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-[#f97316] font-bold uppercase tracking-widest text-xs mb-4">Pages</h4>
            <ul className="space-y-2">
              {(["home", "about", "contact"] as Page[]).map((p) => (
                <li key={p}>
                  <button
                    onClick={() => navigate(p)}
                    className="text-[#0a0a0a]/60 hover:text-[#f97316] text-sm transition-colors flex items-center gap-1 capitalize"
                  >
                    <ChevronRight size={13} /> {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Divisions */}
          <div>
            <h4 className="text-[#f97316] font-bold uppercase tracking-widest text-xs mb-4">Divisions</h4>
            <ul className="space-y-2">
              {([
                { page: "food-products" as Page, label: "Food Products" },
                { page: "production" as Page, label: "Production" },
                { page: "food-outlets" as Page, label: "Food Outlets" },
              ]).map(({ page, label }) => (
                <li key={page}>
                  <button
                    onClick={() => navigate(page)}
                    className="text-[#0a0a0a]/60 hover:text-[#f97316] text-sm transition-colors flex items-center gap-1"
                  >
                    <ChevronRight size={13} /> Chwassa {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#f97316] font-bold uppercase tracking-widest text-xs mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-[#0a0a0a]/60 text-sm">
                <Mail size={13} className="text-[#f97316] shrink-0" /> info@chwassagroup.com
              </li>
              <li className="flex items-center gap-2 text-[#0a0a0a]/60 text-sm">
                <Phone size={13} className="text-[#f97316] shrink-0" /> 9801129129
              </li>
              <li className="flex items-center gap-2 text-[#0a0a0a]/60 text-sm">
                <MapPin size={13} className="text-[#f97316] shrink-0" /> Sanepa -2 Lalitpur
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[#0a0a0a]/40 text-xs">
          <span>© 2024 Chwassa Group. All rights reserved.</span>
          <span>Built with passion for food & culture.</span>
        </div>
      </div>
    </footer>
  );
}

/* ─── Shared: Division Hero (with logo) ──────────────────────────────────── */
function DivisionHero({
  tag, title, subtitle, icon, navigate, logo = logoImg, logoAlt = "Chwassa Group",
}: {
  tag: string; title: string; subtitle: string;
  icon: React.ReactNode; navigate: (p: Page) => void;
  logo?: string; logoAlt?: string;
}) {
  return (
    <section className="bg-[#fff7ed] relative overflow-hidden py-16 md:py-24">
      {/* Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#f97316] rounded-full opacity-10 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#f97316] rounded-full opacity-10 -translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div>
            <span className="inline-block bg-[#f97316]/20 text-[#f97316] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              {tag}
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-[#0a0a0a] leading-tight mb-4">{title}</h1>
            <p className="text-[#0a0a0a]/65 text-lg leading-relaxed mb-8">{subtitle}</p>

            {/* Cross-division nav */}
            <div className="flex flex-wrap gap-3">
              {([
                { page: "food-products" as Page, label: "Food Products", icon: <FoodProductsLogoIcon className="h-4 w-4" /> },
                { page: "production" as Page, label: "Production", icon: <Film size={14} /> },
                { page: "food-outlets" as Page, label: "Food Outlets", icon: <Utensils size={14} /> },
              ]).map(({ page, label, icon: dIcon }) => (
                <button
                  key={page}
                  onClick={() => navigate(page)}
                  className="flex items-center gap-1.5 border border-[#0a0a0a]/20 hover:border-[#f97316] hover:bg-[#f97316] text-[#0a0a0a]/70 hover:text-white text-xs font-semibold px-4 py-2 rounded-full transition-all"
                >
                  {dIcon} {label}
                </button>
              ))}
            </div>
          </div>

          {/* Division icon */}
          <div className="flex flex-col items-center gap-4">
            <img src={logo} alt={logoAlt} className="w-72 md:w-[30rem] h-auto object-contain drop-shadow-xl" />
            <div className="bg-white border border-[#f97316]/30 rounded-2xl px-8 py-5 flex items-center gap-4">
              <div className="text-[#f97316]">{icon}</div>
              <div>
                <div className="text-[#0a0a0a] font-black text-sm">Chwassa Group</div>
                <div className="text-[#0a0a0a]/50 text-xs">{tag}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-[#f97316] text-xs font-bold uppercase tracking-widest mb-2">
      {children}
    </span>
  );
}

/* ─── HOME PAGE ───────────────────────────────────────────────────────────── */
function HomePage({ navigate }: { navigate: (p: Page) => void }) {
  const divisions = [
    {
      page: "food-products" as Page,
      icon: <FoodProductsLogoIcon className="h-10 w-10" />,
      title: "Chwassa Food Products",
      desc: "Premium quality food products crafted with authentic recipes. From spices to sauces — taste the difference in every bite.",
      cta: "Explore Products",
    },
    {
      page: "production" as Page,
      icon: <Film size={36} className="text-[#f97316]" />,
      title: "Chwassa Production",
      desc: "World-class event production and entertainment. We turn ideas into unforgettable live experiences.",
      cta: "View Events",
    },
    {
      page: "food-outlets" as Page,
      icon: <Utensils size={36} className="text-[#f97316]" />,
      title: "Chwassa Food Outlets",
      desc: "Dine-in and takeaway restaurants across the city. Fresh, fast, and full of flavor every single day.",
      cta: "Find Outlets",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-[#fff7ed] relative overflow-hidden min-h-[88vh] flex items-center">
        <div className="absolute top-0 left-0 w-[500px] h-[400px] bg-[#f97316] rounded-[60%_40%_30%_70%/60%_30%_70%_40%] opacity-20 -translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[350px] bg-[#f97316] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] opacity-15 translate-x-1/4 translate-y-1/4" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <SectionLabel>Welcome to</SectionLabel>
            <h1 className="text-5xl md:text-7xl font-black text-[#0a0a0a] leading-tight mb-6">
              Chwassa<br />
              <span className="text-[#f97316]">Group</span>
            </h1>
            <p className="text-[#0a0a0a]/65 text-lg leading-relaxed mb-8 max-w-lg">
              A dynamic family of brands uniting food, production, and dining under one roof. Quality, culture, and creativity — at every table and stage.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("food-products")}
                className="bg-[#f97316] hover:bg-[#ea6b0e] text-white font-bold px-8 py-3.5 rounded-full transition-colors flex items-center gap-2"
              >
                Explore Divisions <ArrowRight size={18} />
              </button>
              <button
                onClick={() => navigate("contact")}
                className="border-2 border-[#0a0a0a]/30 hover:border-[#f97316] text-[#0a0a0a] font-bold px-8 py-3.5 rounded-full transition-colors"
              >
                Contact Us
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src={logoImg}
              alt="Chwassa Group"
              className="w-full max-w-xl h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#f97316] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {[
              { val: "50+", label: "Events Produced" },
              { val: "12+", label: "Product Lines" },
              { val: "8+", label: "Food Outlets" },
              { val: "10K+", label: "Happy Customers" },
            ].map(({ val, label }) => (
              <div key={label}>
                <div className="text-3xl md:text-4xl font-black">{val}</div>
                <div className="text-white/80 text-sm font-medium mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Division cards */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <SectionLabel>Our Divisions</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-black text-[#0a0a0a]">What We Do</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {divisions.map(({ page, icon, title, desc, cta }) => (
              <div
                key={page}
                onClick={() => navigate(page)}
                className="group border-2 border-[#0a0a0a]/10 hover:border-[#f97316] rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer flex flex-col"
              >
                <div className="bg-[#f97316]/10 rounded-xl w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-[#f97316]/20 transition-colors">
                  {icon}
                </div>
                <h3 className="text-xl font-black text-[#0a0a0a] mb-3">{title}</h3>
                <p className="text-[#666] leading-relaxed text-sm mb-6 flex-1">{desc}</p>
                <span className="flex items-center gap-2 text-[#f97316] font-bold text-sm group-hover:gap-3 transition-all">
                  {cta} <ArrowRight size={16} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-[#0a0a0a] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionLabel>Why Chwassa</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Built on Quality.<br />Driven by Passion.
            </h2>
            <p className="text-white/60 leading-relaxed mb-8">
              From the kitchen to the stage, every Chwassa experience is crafted with care, consistency, and deep respect for our customers.
            </p>
            <ul className="space-y-4">
              {[
                "Authentic recipes and premium ingredients",
                "Professional event management and production",
                "Multiple convenient outlet locations",
                "Trusted by thousands of satisfied customers",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/80 text-sm">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#f97316] flex items-center justify-center shrink-0">
                    <Star size={10} className="text-white fill-white" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── ABOUT PAGE ──────────────────────────────────────────────────────────── */
function AboutPage({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <>
      <section className="bg-[#fff7ed] relative overflow-hidden py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f97316] rounded-full opacity-10 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#f97316] rounded-full opacity-10 -translate-x-1/2 translate-y-1/2" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div className="max-w-3xl">
            <span className="inline-block bg-[#f97316]/20 text-[#f97316] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Story</span>
            <h1 className="text-4xl md:text-6xl font-black text-[#0a0a0a] mb-4">About Chwassa Group</h1>
            <p className="text-[#0a0a0a]/65 text-lg leading-relaxed mb-6">
              A passionate team building brands that feed, entertain, and inspire communities across Sanepa -2 Lalitpur.
            </p>
            <div className="flex flex-wrap gap-3">
              {([
                { page: "food-products" as Page, label: "Food Products", icon: <FoodProductsLogoIcon className="h-4 w-4" /> },
                { page: "production" as Page, label: "Production", icon: <Film size={14} /> },
                { page: "food-outlets" as Page, label: "Food Outlets", icon: <Utensils size={14} /> },
              ]).map(({ page, label, icon }) => (
                <button key={page} onClick={() => navigate(page)}
                  className="flex items-center gap-1.5 border border-[#0a0a0a]/20 hover:border-[#f97316] hover:bg-[#f97316] text-[#0a0a0a]/70 hover:text-white text-xs font-semibold px-4 py-2 rounded-full transition-all">
                  {icon} {label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <img src={logoImg} alt="Chwassa Group" className="w-full max-w-md h-auto object-contain drop-shadow-xl" />
          </div>
        </div>
      </section>

      <section className="bg-[#fff7ed] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionLabel>Leadership</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-black text-[#0a0a0a]">Founder & Co-Founders</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Bijen Maharjan", role: "Founder", desc: "Leads the vision and growth of Chwassa Group." },
              { name: "Yuriko Maharjan", role: "Co-Founder & Food Director", desc: "Guides the food direction, taste, and quality of the group." },
              { name: "Prasis Maharjan", role: "Co-Founder", desc: "Supports the group with planning, operations, and brand development." },
            ].map(({ name, role, desc }) => (
              <div key={name} className="bg-white border-2 border-[#0a0a0a]/10 hover:border-[#f97316] rounded-2xl p-8 text-center transition-colors">
                <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-[#f97316]/15 text-[#f97316] font-black text-xl flex items-center justify-center">
                  {name.split(" ").map((part) => part[0]).join("")}
                </div>
                <div className="text-[#f97316] font-black uppercase tracking-widest text-xs mb-2">{role}</div>
                <h3 className="text-xl font-black text-[#0a0a0a]">{name}</h3>
                <p className="text-[#555] text-sm leading-relaxed mt-3">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-start">
          <div>
            <SectionLabel>Who We Are</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-black text-[#0a0a0a] mb-6">More Than a Brand — A Movement</h2>
            <div className="space-y-4 text-[#555] leading-relaxed text-sm">
              <p>
                Chwassa Group was founded with a single vision: to bring authentic taste and cultural experiences to the modern consumer. What started as a small food venture has grown into a multi-division group operating across food products, large-scale event production, and a chain of food outlets.
              </p>
              <p>
                Our name, "Chwassa," reflects the spirit of bold, vibrant, and memorable experiences — just like the food and events we create. Every product we launch, every event we produce, and every outlet we open carries the same DNA: quality, creativity, and community.
              </p>
              <p>
                Today, Chwassa Group is proud to serve thousands of customers across all Nepal, with a growing footprint and an even larger vision for the future.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            {[
              { year: "2018", event: "Chwassa Group founded in Sanepa -2 Lalitpur with a focus on packaged food products." },
              { year: "2020", event: "Launched Chwassa Production — entering the live events and entertainment space." },
              { year: "2022", event: "Opened the first Chwassa Food Outlet, bringing street-food vibes to a restaurant setting." },
              { year: "2024", event: "Expanded to 8+ outlets and 50+ events produced across Sanepa -2 Lalitpur." },
            ].map(({ year, event }) => (
              <div key={year} className="flex gap-6 items-start">
                <div className="shrink-0 w-14 h-14 rounded-full bg-[#f97316] text-white font-black text-sm flex items-center justify-center">{year}</div>
                <div className="pt-3 text-[#555] text-sm leading-relaxed border-l-2 border-[#f97316]/20 pl-6">{event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          {[
            { label: "Our Mission", text: "To deliver authentic, high-quality food and entertainment experiences that celebrate local culture and bring communities together." },
            { label: "Our Vision", text: "To become the most recognized and trusted food and events brand across all Nepal." },
            { label: "Our Values", text: "Quality, authenticity, innovation, and community. Everything we do is guided by a deep respect for our customers and our craft." },
          ].map(({ label, text }) => (
            <div key={label} className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <div className="text-[#f97316] font-black uppercase tracking-widest text-xs mb-4">{label}</div>
              <p className="text-white/70 leading-relaxed text-sm">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ─── CONTACT PAGE ────────────────────────────────────────────────────────── */
function ContactPage({ navigate }: { navigate: (p: Page) => void }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="bg-[#fff7ed] relative overflow-hidden py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f97316] rounded-full opacity-10 translate-x-1/3 -translate-y-1/3" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div className="max-w-3xl">
            <span className="inline-block bg-[#f97316]/20 text-[#f97316] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Reach Out</span>
            <h1 className="text-4xl md:text-6xl font-black text-[#0a0a0a] mb-4">Contact Us</h1>
            <p className="text-[#0a0a0a]/65 text-lg leading-relaxed mb-6">
              Whether it is a query, partnership, or just to say hello — we would love to hear from you.
            </p>
            <div className="flex flex-wrap gap-3">
              {([
                { page: "food-products" as Page, label: "Food Products", icon: <FoodProductsLogoIcon className="h-4 w-4" /> },
                { page: "production" as Page, label: "Production", icon: <Film size={14} /> },
                { page: "food-outlets" as Page, label: "Food Outlets", icon: <Utensils size={14} /> },
              ]).map(({ page, label, icon }) => (
                <button key={page} onClick={() => navigate(page)}
                  className="flex items-center gap-1.5 border border-[#0a0a0a]/20 hover:border-[#f97316] hover:bg-[#f97316] text-[#0a0a0a]/70 hover:text-white text-xs font-semibold px-4 py-2 rounded-full transition-all">
                  {icon} {label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <img src={logoImg} alt="Chwassa Group" className="w-full max-w-md h-auto object-contain drop-shadow-xl" />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-14">
          <div>
            <SectionLabel>Send a Message</SectionLabel>
            <h2 className="text-3xl font-black text-[#0a0a0a] mb-8">Let us Talk</h2>
            {sent ? (
              <div className="bg-[#f97316]/10 border border-[#f97316]/30 rounded-2xl p-8 text-center">
                <div className="w-14 h-14 bg-[#f97316] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star size={24} className="text-white fill-white" />
                </div>
                <h3 className="text-xl font-black text-[#0a0a0a] mb-2">Message Sent!</h3>
                <p className="text-[#555] text-sm">Our team will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-[#0a0a0a] mb-1.5">Full Name</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full border-2 border-[#0a0a0a]/10 focus:border-[#f97316] rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#0a0a0a] mb-1.5">Email Address</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full border-2 border-[#0a0a0a]/10 focus:border-[#f97316] rounded-xl px-4 py-3 text-sm outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#0a0a0a] mb-1.5">Message</label>
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full border-2 border-[#0a0a0a]/10 focus:border-[#f97316] rounded-xl px-4 py-3 text-sm outline-none transition-colors resize-none" />
                </div>
                <button type="submit"
                  className="w-full bg-[#f97316] hover:bg-[#ea6b0e] text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2">
                  Send Message <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>
          <div>
            <SectionLabel>Find Us</SectionLabel>
            <h2 className="text-3xl font-black text-[#0a0a0a] mb-8">Contact Details</h2>
            <div className="space-y-4">
              {[
                { icon: <MapPin size={20} className="text-[#f97316]" />, label: "Head Office", value: "Sanepa -2 Lalitpur" },
                { icon: <Phone size={20} className="text-[#f97316]" />, label: "Phone", value: "9801129129" },
                { icon: <Mail size={20} className="text-[#f97316]" />, label: "Email", value: "info@chwassagroup.com" },
                { icon: <Calendar size={20} className="text-[#f97316]" />, label: "Working Hours", value: "Monday – Saturday, 9:00 AM – 7:00 PM" },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 p-5 rounded-xl bg-[#f5f5f5]">
                  <div className="w-10 h-10 rounded-full bg-[#f97316]/15 flex items-center justify-center shrink-0">{icon}</div>
                  <div>
                    <div className="text-xs font-bold text-[#f97316] uppercase tracking-wider">{label}</div>
                    <div className="text-[#0a0a0a] text-sm mt-0.5">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── FOOD PRODUCTS PAGE ──────────────────────────────────────────────────── */
function FoodProductsPage({ navigate }: { navigate: (p: Page) => void }) {
  const products = [
    { name: "Mula Aachar", category: "Veg Aachar", desc: "A flavorful pickle prepared with crunchy radish, aromatic spices, and a balanced mix of sour and spicy flavors.", catalogImg: vegAacharCatalogImg, imagePosition: "43% 31%" },
    { name: "Methi Aachar", category: "Veg Aachar", desc: "A traditional pickle made with fenugreek seeds, delivering a unique nutty flavor with a mildly spicy and tangy taste.", catalogImg: vegAacharCatalogImg, imagePosition: "43% 46%" },
    { name: "Mango Aachar", category: "Veg Aachar", desc: "A tangy and spicy pickle made from fresh raw mangoes blended with traditional Nepali spices.", catalogImg: vegAacharCatalogImg, imagePosition: "43% 62%" },
    { name: "Mix Aachar", category: "Veg Aachar", desc: "A delicious combination of fresh vegetables and spices, offering a rich variety of textures and tastes in every bite.", catalogImg: vegAacharCatalogImg, imagePosition: "43% 79%" },
    { name: "Buff Aachar", category: "Meat Aachar", desc: "A rich and flavorful pickle prepared with seasoned buffalo meat, offering a perfect blend of spice and taste.", catalogImg: meatAacharCatalogImg, imagePosition: "43% 31%" },
    { name: "Chicken Aachar", category: "Meat Aachar", desc: "A savory and spicy pickle made with tender chicken pieces and traditional Nepali spices.", catalogImg: meatAacharCatalogImg, imagePosition: "43% 46%" },
    { name: "Dalle Aachar", category: "Hot Aachar", desc: "A fiery and tangy pickle made from authentic Dalle Khursani, known for its intense heat and unique flavor.", catalogImg: meatAacharCatalogImg, imagePosition: "43% 62%" },
    { name: "Dry Fish Aachar", category: "Fish Aachar", desc: "A traditional pickle crafted from dried fish and aromatic spices, delivering a bold and distinctive taste.", catalogImg: meatAacharCatalogImg, imagePosition: "43% 79%" },
    { name: "Furandana", category: "Snacks", desc: "A crunchy Nepali snack made from flattened rice, mixed with spices, nuts, and sometimes fried lentils for a light, savory taste.", catalogImg: snacksCatalogImg, imagePosition: "43% 31%" },
    { name: "Dalmot", category: "Snacks", desc: "A spicy and crispy snack mix made mainly from fried lentils, peanuts, chickpea flour sticks, and chili seasoning.", catalogImg: snacksCatalogImg, imagePosition: "43% 46%" },
    { name: "Chana", category: "Snacks", desc: "Roasted or fried chickpeas seasoned with salt and spices, giving a crunchy, protein-rich snack that is both filling and healthy.", catalogImg: snacksCatalogImg, imagePosition: "43% 62%" },
    { name: "Peanuts", category: "Snacks", desc: "Dry-roasted groundnuts with a nutty aroma and crunchy texture, often lightly salted for a simple, protein-packed snack.", catalogImg: snacksCatalogImg, imagePosition: "43% 79%" },
  ];

  return (
    <>
      <DivisionHero
        tag="Chwassa Food Products"
        title="Taste the Difference"
        subtitle="Premium packaged food products crafted with authentic recipes and the finest ingredients."
        icon={<FoodProductsLogoIcon className="h-9 w-9" />}
        navigate={navigate}
        logo={foodProductsLogoImg}
        logoAlt="Chwassa Food Products"
      />

      {/* Daraz CTA */}
      <section className="bg-[#f97316] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-white text-center sm:text-left">
            <div className="font-black text-lg">Now available on Daraz!</div>
            <div className="text-white/80 text-sm">Order online and get delivery right to your doorstep.</div>
          </div>
          <a href="https://www.daraz.com.np/shop/j2xryuck/?spm=a2a0e.pdp_revamp.seller.1.34c95b57l69flp&itemId=1517240512&channelSource=pdp" target="_blank" rel="noopener noreferrer"
            className="shrink-0 bg-white text-[#f97316] font-black px-8 py-3 rounded-full hover:bg-[#0a0a0a] hover:text-white transition-colors flex items-center gap-2">
            Shop on Daraz <ExternalLink size={16} />
          </a>
        </div>
      </section>

      {/* Products */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <SectionLabel>Our Range</SectionLabel>
            <h2 className="text-4xl font-black text-[#0a0a0a]">Product Lineup</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(({ name, category, desc, catalogImg, imagePosition }) => (
              <article key={name} className="group border-2 border-[#0a0a0a]/8 rounded-2xl overflow-hidden hover:border-[#f97316] hover:shadow-xl transition-all duration-300 bg-white flex flex-col">
                <div className="h-56 bg-[#0a0a0a] overflow-hidden">
                  <img
                    src={catalogImg}
                    alt={name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ objectPosition: imagePosition }}
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-[#f97316] text-xs font-bold uppercase tracking-wider mb-2">{category}</div>
                  <h3 className="text-xl font-black text-[#0a0a0a] mb-3">{name}</h3>
                  <p className="text-[#666] text-sm leading-relaxed flex-1">{desc}</p>
                  <div className="mt-5 pt-4 border-t border-[#0a0a0a]/8 flex items-center justify-between">
                    <span className="text-[#0a0a0a]/50 text-xs font-bold uppercase tracking-wider">Made in Nepal</span>
                    <span className="text-[#f97316] text-xs font-black uppercase tracking-wider">Premium</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quality */}
      <section className="bg-[#0a0a0a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div>
              <SectionLabel>Quality Promise</SectionLabel>
              <h2 className="text-3xl font-black text-white mb-8">Why Choose Chwassa Products?</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: "🌶️", label: "100% Natural", sub: "No artificial additives" },
                  { icon: "🏭", label: "Hygienically Packed", sub: "ISO-standard facility" },
                  { icon: "🚚", label: "Nationwide Delivery", sub: "Via Daraz platform" },
                  { icon: "⭐", label: "4.8★ Rated", sub: "Thousands of reviews" },
                ].map(({ icon, label, sub }) => (
                  <div key={label} className="bg-white/5 rounded-2xl p-5 border border-white/10 text-center">
                    <div className="text-3xl mb-2">{icon}</div>
                    <div className="text-white font-bold text-xs">{label}</div>
                    <div className="text-white/40 text-xs mt-1">{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-navigation */}
      <CrossDivisionBanner navigate={navigate} exclude="food-products" />
    </>
  );
}

/* ─── PRODUCTION PAGE ─────────────────────────────────────────────────────── */
function ProductionPage({ navigate }: { navigate: (p: Page) => void }) {
  const events = [
    { name: "Sanepa -2 Lalitpur Food Festival 2023", date: "November 2023", location: "Sanepa -2 Lalitpur", attendees: "15,000+", desc: "A 3-day culinary celebration featuring 80+ vendors, live cooking competitions, and cultural performances.", tags: ["Food Festival", "Cultural"] },
    { name: "Chwassa Live Concert Series", date: "August 2023", location: "Sanepa -2 Lalitpur", attendees: "4,500+", desc: "An electrifying 2-night music event featuring top local and regional artists with premium production.", tags: ["Music", "Entertainment"] },
    { name: "Corporate Gala Night — TechPak Summit", date: "May 2023", location: "Sanepa -2 Lalitpur", attendees: "800+", desc: "Full end-to-end production for a prestigious corporate gala including AV, lighting, décor, and catering.", tags: ["Corporate", "Gala"] },
    { name: "Eid Carnival 2022", date: "April 2022", location: "Sanepa -2 Lalitpur", attendees: "22,000+", desc: "A major Eid celebration featuring rides, food courts, live shows, and family entertainment.", tags: ["Festival", "Family"] },
    { name: "University Convocation — UCP 2022", date: "February 2022", location: "Sanepa -2 Lalitpur", attendees: "3,200+", desc: "Managed full ceremonial production including stage design, video production, and sound engineering.", tags: ["Academic", "Ceremony"] },
    { name: "Taste of Sanepa -2 Lalitpur Food Expo", date: "October 2021", location: "Sanepa -2 Lalitpur", attendees: "30,000+", desc: "A flagship food expo with cooking demos, tastings, and cultural acts.", tags: ["Food Expo", "Cultural"] },
  ];

  return (
    <>
      <DivisionHero
        tag="Chwassa Production"
        title="We Make Moments"
        subtitle="End-to-end event production — from intimate gatherings to massive live spectacles."
        icon={<Film size={32} />}
        navigate={navigate}
      />

      {/* Services */}
      <section className="bg-[#f97316] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-6 md:gap-12">
          {["Event Management", "Stage & AV Production", "Live Music Events", "Corporate Galas", "Food Festivals", "Ceremonies"].map((s) => (
            <span key={s} className="text-white font-bold text-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white/60 inline-block" /> {s}
            </span>
          ))}
        </div>
      </section>

      {/* Events */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <SectionLabel>Past Events</SectionLabel>
            <h2 className="text-4xl font-black text-[#0a0a0a]">Events We Have Produced</h2>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0a0a0a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Planning an Event?</h2>
              <p className="text-white/60 mb-8 max-w-xl">
                Let Chwassa Production handle everything — from concept to curtain call. Get in touch and let us make it unforgettable.
              </p>
              <button
                onClick={() => navigate("contact")}
                className="bg-[#f97316] hover:bg-[#ea6b0e] text-white font-bold px-10 py-4 rounded-full transition-colors inline-flex items-center gap-2">
                Book a Consultation <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <CrossDivisionBanner navigate={navigate} exclude="production" />
    </>
  );
}

/* ─── FOOD OUTLETS PAGE ───────────────────────────────────────────────────── */
function FoodOutletsPage({ navigate }: { navigate: (p: Page) => void }) {
  const outlets = [
    { name: "Chwassa — Sanepa -2 Lalitpur", address: "Sanepa -2 Lalitpur", hours: "11:00 AM – 11:00 PM", phone: "9801129129", type: "Dine-in & Takeaway", specialties: ["Karahi Gosht", "Desi Biryani", "Chilli Crispy"], flagship: true },
    { name: "Chwassa — Sanepa -2 Lalitpur", address: "Sanepa -2 Lalitpur", hours: "12:00 PM – 12:00 AM", phone: "9801129129", type: "Dine-in & Takeaway", specialties: ["Chwassa Burger", "Loaded Fries", "Karahi Platter"], flagship: false },
    { name: "Chwassa — Sanepa -2 Lalitpur", address: "Sanepa -2 Lalitpur", hours: "11:00 AM – 11:00 PM", phone: "9801129129", type: "Takeaway & Delivery", specialties: ["Naan Rolls", "Seekh Kabab", "Daal Makhni"], flagship: false },
    { name: "Chwassa — Sanepa -2 Lalitpur", address: "Sanepa -2 Lalitpur", hours: "10:00 AM – 10:00 PM", phone: "9801129129", type: "Dine-in & Delivery", specialties: ["Breakfast Platter", "Lassi Bar", "Paratha Wrap"], flagship: false },
    { name: "Chwassa — Sanepa -2 Lalitpur", address: "Sanepa -2 Lalitpur", hours: "11:00 AM – 11:00 PM", phone: "9801129129", type: "Dine-in & Takeaway", specialties: ["Mutton Karahi", "Chicken BBQ", "Desi Desserts"], flagship: false },
    { name: "Chwassa — Sanepa -2 Lalitpur", address: "Sanepa -2 Lalitpur", hours: "11:00 AM – 11:00 PM", phone: "9801129129", type: "Dine-in & Takeaway", specialties: ["Nihari", "Paya", "Halwa Puri"], flagship: false },
  ];

  const menuCategories = [
    { icon: "🍖", name: "Mains", items: ["Karahi Gosht", "Chicken Karahi", "Mutton Biryani", "Daal Makhni", "Nihari", "Seekh Kabab Platter"] },
    { icon: "🍔", name: "Fast Bites", items: ["Chwassa Burger", "Chilli Crispy Burger", "Naan Roll", "Loaded Fries", "Paratha Wrap", "Club Sandwich"] },
    { icon: "🥗", name: "Starters & Sides", items: ["Mixed BBQ Platter", "Chutney Basket", "Onion Salad", "Raita", "Papad", "Fries"] },
    { icon: "🥤", name: "Drinks & Desserts", items: ["Sweet Lassi", "Mango Lassi", "Fresh Juices", "Kheer", "Halwa", "Gajar Ka Halwa"] },
  ];

  return (
    <>
      <DivisionHero
        tag="Chwassa Food Outlets"
        title="Find Us Near You"
        subtitle="Authentic flavors and welcoming ambiance in Sanepa -2 Lalitpur."
        icon={<Utensils size={32} />}
        navigate={navigate}
      />

      {/* Outlets */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <SectionLabel>Our Locations</SectionLabel>
            <h2 className="text-4xl font-black text-[#0a0a0a]">Visit an Outlet</h2>
          </div>
          <div className="max-w-md mx-auto">
            <div className="rounded-2xl overflow-hidden border-2 border-[#f97316] hover:shadow-xl transition-all duration-300">
              <div className="bg-[#f97316] text-white text-xs font-bold text-center py-1.5 tracking-widest uppercase">
                Outlet Location
              </div>
              <div className="p-6">
                <h3 className="text-lg font-black text-[#0a0a0a] mb-1">Chwassa — Nayabazar</h3>
                <p className="text-[#f97316] text-sm font-black mb-4">Taste the Tradition Feel the Difference</p>
                <div className="space-y-2.5">
                  <div className="flex items-start gap-2 text-sm text-[#555]">
                    <MapPin size={14} className="text-[#f97316] mt-0.5 shrink-0" />
                    Nayabazar, Kirtipur-10
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#555]">
                    <Phone size={14} className="text-[#f97316] shrink-0" />
                    9801129129
                  </div>
                </div>
              </div>
            </div>
          </div>
          {false && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {outlets.map(({ name, address, hours, phone, type, specialties, flagship }) => (
              <div key={name} className={`rounded-2xl overflow-hidden border-2 hover:shadow-xl transition-all duration-300 ${flagship ? "border-[#f97316]" : "border-[#0a0a0a]/8 hover:border-[#f97316]"}`}>
                {flagship && (
                  <div className="bg-[#f97316] text-white text-xs font-bold text-center py-1.5 tracking-widest uppercase">
                    ★ Flagship Store
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg font-black text-[#0a0a0a] mb-1">{name}</h3>
                  <span className="inline-block bg-[#f97316]/10 text-[#f97316] text-xs font-bold px-3 py-0.5 rounded-full mb-4">{type}</span>
                  <div className="space-y-2.5 mb-5">
                    <div className="flex items-start gap-2 text-sm text-[#555]"><MapPin size={14} className="text-[#f97316] mt-0.5 shrink-0" />{address}</div>
                    <div className="flex items-center gap-2 text-sm text-[#555]"><Phone size={14} className="text-[#f97316] shrink-0" />{phone}</div>
                    <div className="flex items-center gap-2 text-sm text-[#555]"><Calendar size={14} className="text-[#f97316] shrink-0" />{hours}</div>
                  </div>
                  <div className="pt-4 border-t border-[#0a0a0a]/8">
                    <div className="text-xs font-bold text-[#f97316] uppercase tracking-wider mb-2">Specialties</div>
                    <div className="flex flex-wrap gap-1.5">
                      {specialties.map((s) => (
                        <span key={s} className="bg-[#0a0a0a]/5 text-[#0a0a0a] text-xs font-medium px-2.5 py-1 rounded-full">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* Menu */}
      <section className="bg-[#0a0a0a] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div>
              <SectionLabel>What We Serve</SectionLabel>
              <h2 className="text-3xl font-black text-white mb-8">Full Menu Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Aachar Catalog", image: vegAacharCatalogImg },
                  { title: "Meat Aachar Catalog", image: meatAacharCatalogImg },
                  { title: "Snacks Catalog", image: snacksCatalogImg },
                ].map(({ title, image }) => (
                  <div key={title} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                    <img src={image} alt={title} className="w-full h-auto object-contain" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CrossDivisionBanner navigate={navigate} exclude="food-outlets" />
    </>
  );
}

/* ─── Cross-Division Banner ───────────────────────────────────────────────── */
function CrossDivisionBanner({ navigate, exclude }: { navigate: (p: Page) => void; exclude: Page }) {
  const all = [
    { page: "food-products" as Page, icon: <FoodProductsLogoIcon className="h-9 w-9" />, label: "Food Products", sub: "Premium packaged goods" },
    { page: "production" as Page, icon: <Film size={28} className="text-[#f97316]" />, label: "Production", sub: "Events & entertainment" },
    { page: "food-outlets" as Page, icon: <Utensils size={28} className="text-[#f97316]" />, label: "Food Outlets", sub: "Dine & takeaway" },
  ].filter((d) => d.page !== exclude);

  return (
    <section className="bg-white py-16 border-t-2 border-[#0a0a0a]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionLabel>Explore More</SectionLabel>
        <h2 className="text-3xl font-black text-[#0a0a0a] mb-8">Other Chwassa Divisions</h2>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          {all.map(({ page, icon, label, sub }) => (
            <button key={page} onClick={() => navigate(page)}
              className="group flex items-center gap-4 border-2 border-[#0a0a0a]/10 hover:border-[#f97316] rounded-2xl px-8 py-5 transition-all hover:shadow-lg hover:-translate-y-0.5">
              <div className="bg-[#f97316]/10 rounded-xl w-12 h-12 flex items-center justify-center group-hover:bg-[#f97316]/20 transition-colors shrink-0">
                {icon}
              </div>
              <div className="text-left">
                <div className="font-black text-[#0a0a0a] text-sm">Chwassa {label}</div>
                <div className="text-[#666] text-xs">{sub}</div>
              </div>
              <ArrowRight size={16} className="text-[#f97316] ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── ROOT ────────────────────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState<Page>("home");

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "Poppins, sans-serif" }}>
      <Header current={page} navigate={navigate} />
      <main className="flex-1">
        {page === "home" && <HomePage navigate={navigate} />}
        {page === "about" && <AboutPage navigate={navigate} />}
        {page === "contact" && <ContactPage navigate={navigate} />}
        {page === "food-products" && <FoodProductsPage navigate={navigate} />}
        {page === "production" && <ProductionPage navigate={navigate} />}
        {page === "food-outlets" && <FoodOutletsPage navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}

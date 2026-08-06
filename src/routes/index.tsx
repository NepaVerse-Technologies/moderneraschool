import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Music,
  Sparkles,
  Monitor,
  FlaskConical,
  BookOpen,
  Palette,
  Trophy,
  Users,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Youtube,
  Menu,
  X,
  GraduationCap,
  Award,
  Star,
  Clock,
} from "lucide-react";

import heroSchool from "@/assets/hero-school.jpg";
import about1 from "@/assets/about-1.jpg";
import about2 from "@/assets/about-2.jpg";
import about3 from "@/assets/about-3.jpg";
import facMusic from "@/assets/facility-music.jpg";
import facDance from "@/assets/facility-dance.jpg";
import facComputer from "@/assets/facility-computer.jpg";
import facScience from "@/assets/facility-science.jpg";
import facLibrary from "@/assets/facility-library.jpg";
import facArt from "@/assets/facility-art.jpg";
import alum1 from "@/assets/alum-1.jpg";
import alum2 from "@/assets/alum-2.jpg";
import alum3 from "@/assets/alum-3.jpg";
import alum4 from "@/assets/alum-4.jpg";
import fac1 from "@/assets/faculty-1.jpg";
import fac2 from "@/assets/faculty-2.jpg";
import fac3 from "@/assets/faculty-3.jpg";
import fac4 from "@/assets/faculty-4.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const navItems = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Achievements", href: "#achievements" },
  { label: "Faculty", href: "#teachers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { value: "30+", label: "Years of Excellence" },
  { value: "4,200+", label: "Alumni Worldwide" },
  { value: "98%", label: "Board Pass Rate" },
  { value: "120+", label: "Qualified Teachers" },
];

const aboutPillars = [
  {
    title: "Academic Rigor",
    body: "Our curriculum is designed to meet SEE and +2 standards while going beyond — developing analytical thinking, written expression, and scientific inquiry.",
    image: about1,
  },
  {
    title: "Character First",
    body: "We believe a well-rounded education shapes values alongside intellect. Every student is guided by dedicated mentors who know them by name.",
    image: about2,
  },
  {
    title: "Community & Culture",
    body: "From national festivals to inter-school competitions, we nurture pride in Nepali heritage while preparing students for a connected world.",
    image: about3,
  },
];

const facilities = [
  { icon: Monitor,      title: "Computer Lab",    image: facComputer, blurb: "40 modern workstations with broadband internet, supporting programming, digital literacy, and multimedia education." },
  { icon: FlaskConical, title: "Science Lab",      image: facScience,  blurb: "Fully equipped physics, chemistry and biology laboratories enabling hands-on experiments from Grade VI upward." },
  { icon: BookOpen,     title: "Library",          image: facLibrary,  blurb: "Over 15,000 volumes — Nepali and English titles — plus digital subscriptions and quiet reading spaces." },
  { icon: Music,        title: "Music Room",       image: facMusic,    blurb: "Instruments spanning tabla, harmonium, guitar and keyboard, with dedicated teachers for classical and contemporary music." },
  { icon: Palette,      title: "Art Studio",       image: facArt,      blurb: "A creative space for drawing, painting, sculpture and Nepali traditional art forms, open to all grade levels." },
  { icon: Sparkles,     title: "Dance & Culture",  image: facDance,    blurb: "Rehearsal studio for classical dance, folk performances and annual cultural programmes." },
  { icon: Trophy,       title: "Sports Ground",   image: facDance,    blurb: "Large outdoor ground supporting football, volleyball, badminton and athletics for all year groups." },
  { icon: Users,        title: "Auditorium",       image: facMusic,    blurb: "500-seat hall hosting assemblies, prize-giving ceremonies, debates and theatrical productions." },
];

const alumni = [
  { name: "Sunita Shrestha", role: "Software Engineer, Deloitte India", image: alum1, year: "Class of 2015", badge: "Engineering" },
  { name: "Rohan Adhikari",  role: "MBBS, IOM Maharajgunj",            image: alum2, year: "Class of 2017", badge: "Medicine" },
  { name: "Priya Koirala",   role: "Chartered Accountant, Nepal SBI",   image: alum3, year: "Class of 2016", badge: "Finance" },
  { name: "Dipesh Tamang",   role: "Civil Engineer, Melamchi Project",  image: alum4, year: "Class of 2018", badge: "Engineering" },
];

const coreFounders = [
  { name: "Mr. Ram Bahadur Thapa",  role: "Founder & Principal",      image: fac4 },
  { name: "Mrs. Sushila Bajracharya", role: "Co-Founder & Vice Principal", image: fac1 },
  { name: "Mr. Deepak Shrestha",    role: "Founding Academic Director", image: fac2 },
  { name: "Mrs. Anita Gurung",      role: "Founding Managing Trustee", image: fac3 },
];

const administrationTeam = [
  { name: "Mr. Suresh Rai",         role: "Secondary Incharge",      image: fac2 },
  { name: "Mrs. Sabina Karmacharya", role: "Primary Incharge",        image: fac1 },
  { name: "Mr. Bikram Adhikari",    role: "School Co-ordinator",     image: fac3 },
];

/* ─────────────────────────────────────────────────────────── */
/* Root page                                                    */
/* ─────────────────────────────────────────────────────────── */
function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <UtilityBar />
      <Nav />
      <Hero />
      <StatsBar />
      <AboutSection />
      <FacilitiesSection />
      <AchievementsSection />
      <FacultySection />
      <ContactSection />
      <Footer />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* Utility Bar                                                  */
/* ─────────────────────────────────────────────────────────── */
function UtilityBar() {
  return (
    <div className="utility-bar text-white/80 text-xs">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-2 md:px-16">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Phone className="h-3 w-3 text-gold" />
            +977-1-4XXXXXX
          </span>
          <span className="hidden md:flex items-center gap-1.5">
            <Mail className="h-3 w-3 text-gold" />
            info@moderneraschool.edu.np
          </span>
        </div>
        <div className="hidden md:flex items-center gap-1.5">
          <MapPin className="h-3 w-3 text-gold" />
          <span>Koteshwor, Kathmandu, Nepal</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* Navigation                                                   */
/* ─────────────────────────────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-elev-1 border-b border-border"
          : "bg-white border-b-2 border-b-[var(--gold)]"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 md:px-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div
            className="flex h-11 w-11 items-center justify-center bg-navy text-white font-serif font-bold text-xl border-2 border-gold"
            style={{ letterSpacing: "0.05em" }}
          >
            M
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-bold text-navy leading-tight tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              Modern Era English School
            </div>
            <div className="text-[10px] font-medium text-gold tracking-[0.15em] uppercase">
              Est. 1994 · Kathmandu
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) =>
            item.href.startsWith("/") ? (
              <Link
                key={item.label}
                to={item.href}
                className="px-4 py-2 text-sm font-medium text-navy/70 hover:text-navy hover:bg-cream transition-colors relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-navy/70 hover:text-navy hover:bg-cream transition-colors relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </a>
            )
          )}
        </nav>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-navy text-white text-sm font-semibold px-5 py-2.5 hover:bg-navy-light transition-colors"
          >
            Apply Now
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-navy"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-white md:hidden"
          >
            <div className="flex flex-col px-5 py-4 gap-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 text-sm font-medium text-navy border-b border-border/50 last:border-0"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-3 inline-flex justify-center items-center gap-2 bg-navy text-white text-sm font-semibold px-5 py-2.5"
              >
                Apply Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* Hero                                                         */
/* ─────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: "min(90vh, 820px)" }}>
      <img
        src={heroSchool}
        alt="Modern Era English School campus"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1080}
      />
      {/* Strong dark overlay — more editorial */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/65 to-navy/20" />
      {/* Gold accent line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold" />

      <div className="relative mx-auto flex h-full max-w-[1280px] flex-col justify-center px-5 md:px-16" style={{ minHeight: "min(90vh, 820px)" }}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-[640px] text-white"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Affiliated to NEB · Est. 1994
            </span>
          </div>

          <h1
            className="text-5xl md:text-[4.5rem] font-bold leading-[1.05] text-white"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Nurturing Excellence.
            <br />
            <span className="text-gold">Inspiring Nepal.</span>
          </h1>

          <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-[500px]" style={{ fontFamily: "var(--font-sans)" }}>
            For over three decades, Modern Era English School has been shaping the
            leaders of tomorrow — one student at a time — in the heart of Kathmandu.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gold text-navy text-sm font-bold px-7 py-3.5 hover:bg-gold-light transition-colors"
              style={{ letterSpacing: "0.03em" }}
            >
              Enroll Your Child <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 border border-white/40 text-white text-sm font-semibold px-7 py-3.5 hover:bg-white/10 transition-colors"
            >
              Learn About Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* Stats Bar                                                    */
/* ─────────────────────────────────────────────────────────── */
function StatsBar() {
  return (
    <div className="bg-navy border-b-2 border-gold/30">
      <div className="mx-auto max-w-[1280px] px-5 md:px-16 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-gold/20">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center px-4">
              <span className="stat-number">{s.value}</span>
              <span className="mt-2 text-xs font-medium text-white/50 tracking-wider uppercase">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* About Section                                               */
/* ─────────────────────────────────────────────────────────── */
function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-16">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <span className="section-label">About the School</span>
            <div className="gold-rule mt-3" />
            <h2
              className="text-4xl md:text-5xl font-bold text-navy leading-tight"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              A school built on values,
              <br />
              driven by results.
            </h2>
          </div>
          <div>
            <p className="text-base text-muted-foreground leading-relaxed">
              Modern Era English School was established with a singular mission: to provide
              quality education rooted in Nepali values while preparing students for the
              opportunities of a modern world. We are proud of every student who walks
              through our gates and every achievement they carry forward.
            </p>
            <blockquote className="pull-quote mt-8">
              "Education is not the filling of a pail, but the lighting of a fire."
              <footer className="mt-3 text-sm not-italic font-semibold text-navy/60" style={{ fontFamily: "var(--font-sans)" }}>
                — Our School Philosophy
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Pillar cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {aboutPillars.map((card, i) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="group relative overflow-hidden bg-card shadow-elev-1 hover:shadow-elev-2 transition-shadow"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={800}
                  height={500}
                />
              </div>
              <div className="p-7">
                <div className="w-8 h-0.5 bg-gold mb-4" />
                <h3
                  className="text-xl font-bold text-navy mb-3"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{card.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* Facilities Section                                           */
/* ─────────────────────────────────────────────────────────── */
function FacilitiesSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="facilities" className="py-24 md:py-32 bg-[#f5f1e8]">
      <div className="mx-auto max-w-[1280px] px-5 md:px-16">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-8 mb-16">
          <div>
            <span className="section-label">Campus Facilities</span>
            <div className="gold-rule mt-3" />
            <h2
              className="text-4xl md:text-5xl font-bold text-navy leading-tight"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Spaces that inspire
              <br />
              curiosity and growth.
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
            Our campus is equipped with modern facilities that support learning beyond
            the classroom — from science laboratories to sports grounds.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {facilities.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="facility-card group relative aspect-[3/4] overflow-hidden cursor-pointer bg-card shadow-elev-1 hover:shadow-elev-2 transition-shadow"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
              >
                <img
                  src={f.image}
                  alt={f.title}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  width={600}
                  height={800}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />

                {/* Default state */}
                <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
                  <div className="flex h-9 w-9 items-center justify-center bg-gold">
                    <Icon className="h-4 w-4 text-navy" />
                  </div>
                  <div>
                    <div className="w-6 h-0.5 bg-gold mb-2" />
                    <h3 className="text-sm font-semibold tracking-wide uppercase" style={{ fontFamily: "var(--font-sans)" }}>
                      {f.title}
                    </h3>
                  </div>
                </div>

                {/* Hover overlay */}
                <AnimatePresence>
                  {active === i && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 bg-navy/95 flex flex-col justify-end p-5 text-white"
                    >
                      <div className="flex h-9 w-9 items-center justify-center bg-gold mb-4">
                        <Icon className="h-4 w-4 text-navy" />
                      </div>
                      <div className="w-6 h-0.5 bg-gold mb-3" />
                      <h3
                        className="text-base font-bold mb-2"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        {f.title}
                      </h3>
                      <p className="text-xs text-white/70 leading-relaxed">{f.blurb}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* Achievements / Alumni                                        */
/* ─────────────────────────────────────────────────────────── */
function AchievementsSection() {
  return (
    <section id="achievements" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-16">
        {/* Header */}
        <div className="mb-16">
          <span className="section-label">Our Achievers</span>
          <div className="gold-rule mt-3" />
          <h2
            className="text-4xl md:text-5xl font-bold text-navy leading-tight max-w-2xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Where our graduates go.
          </h2>
        </div>

        {/* Alumni grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {alumni.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-card shadow-elev-1 hover:shadow-elev-2 transition-shadow overflow-hidden"
            >
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={a.image}
                  alt={a.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={800}
                  height={800}
                />
                <div className="absolute top-3 right-3 bg-gold px-2 py-1">
                  <span className="text-[10px] font-bold text-navy tracking-wider uppercase">
                    {a.badge}
                  </span>
                </div>
              </div>
              <div className="p-5 border-t-2 border-gold">
                <p className="text-[10px] font-semibold text-gold tracking-[0.15em] uppercase mb-1">
                  {a.year}
                </p>
                <h3
                  className="text-lg font-bold text-navy leading-snug"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {a.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{a.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Notice / Achievements banner */}
        <div className="mt-16 bg-navy text-white p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Award className="h-5 w-5 text-gold" />
              <span className="section-label text-gold">Recent Recognition</span>
            </div>
            <h3
              className="text-2xl md:text-3xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Ranked #1 in SEE Results,
              <br />
              Koteshwor Zone — 2080 B.S.
            </h3>
          </div>
          <div className="shrink-0">
            <div className="grid grid-cols-2 gap-px border border-white/10">
              {[
                { icon: Star, val: "A+", label: "Top Grade" },
                { icon: GraduationCap, val: "100%", label: "Pass Rate" },
                { icon: Trophy, val: "12", label: "District Toppers" },
                { icon: Clock, val: "30+", label: "Years Serving" },
              ].map((s) => {
                const I = s.icon;
                return (
                  <div key={s.label} className="px-6 py-5 border border-white/10 flex flex-col items-center text-center">
                    <I className="h-4 w-4 text-gold mb-2" />
                    <span className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-serif)" }}>{s.val}</span>
                    <span className="text-[10px] text-white/50 tracking-wider uppercase mt-0.5">{s.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* Faculty Section                                              */
/* ─────────────────────────────────────────────────────────── */
function FacultySection() {
  return (
    <section id="teachers" className="py-20 md:py-28 bg-[#f5f1e8]">
      <div className="mx-auto max-w-[1280px] px-5 md:px-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label">Our Leadership & Faculty</span>
          <div className="gold-rule mx-auto mt-3" />
          <h2
            className="text-3xl md:text-4xl font-bold text-navy leading-tight"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Guiding minds. Building futures.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Meet the visionary founding members and dedicated coordinators behind Modern Era English School.
          </p>
        </div>

        {/* Tier 1: 4 Core Founding Members */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6 justify-center">
            <div className="h-px w-8 bg-gold" />
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-navy">
              Core Founding Members
            </h3>
            <div className="h-px w-8 bg-gold" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {coreFounders.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-card shadow-elev-1 hover:shadow-elev-2 transition-shadow overflow-hidden border border-border"
              >
                <div className="aspect-[4/4.2] overflow-hidden bg-navy">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    width={400}
                    height={420}
                  />
                </div>
                <div className="p-3.5 border-t-2 border-gold text-center">
                  <h4
                    className="text-sm font-bold text-navy leading-tight"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {t.name}
                  </h4>
                  <p className="mt-1 text-[11px] text-gold font-semibold uppercase tracking-wider">
                    {t.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tier 2: 3 Incharges & Coordinator */}
        <div>
          <div className="flex items-center gap-3 mb-6 justify-center">
            <div className="h-px w-8 bg-gold" />
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-navy">
              Academic Administration
            </h3>
            <div className="h-px w-8 bg-gold" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {administrationTeam.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                className="group bg-card shadow-elev-1 hover:shadow-elev-2 transition-shadow overflow-hidden border border-border"
              >
                <div className="aspect-[4/4.2] overflow-hidden bg-navy">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    width={400}
                    height={420}
                  />
                </div>
                <div className="p-3.5 border-t-2 border-gold text-center">
                  <h4
                    className="text-sm font-bold text-navy leading-tight"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {t.name}
                  </h4>
                  <p className="mt-1 text-[11px] text-gold font-semibold uppercase tracking-wider">
                    {t.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* Contact Section                                              */
/* ─────────────────────────────────────────────────────────── */
function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-16">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <span className="section-label">Admissions</span>
            <div className="gold-rule mt-3" />
            <h2
              className="text-4xl md:text-5xl font-bold text-navy leading-tight mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Begin your child's
              <br />
              journey with us.
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed max-w-md">
              We welcome students from Nursery to Grade XII. Our admissions team is
              available to guide you through the enrolment process and answer any
              questions about school life at Modern Era.
            </p>

            <dl className="mt-10 space-y-5">
              {[
                { icon: MapPin, label: "Address", value: "Koteshwor, Kathmandu-32, Bagmati Province, Nepal" },
                { icon: Phone,  label: "Phone",   value: "+977-1-4XXXXXX / +977-98XXXXXXXX" },
                { icon: Mail,   label: "Email",   value: "info@moderneraschool.edu.np" },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.label} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy">
                      <Icon className="h-4 w-4 text-gold" />
                    </div>
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                        {c.label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-foreground">{c.value}</dd>
                    </div>
                  </div>
                );
              })}
            </dl>

            {/* Fake map placeholder */}
            <div className="mt-10 aspect-[16/9] overflow-hidden bg-[#e8e3d8] border border-border shadow-elev-1 relative">
              <svg viewBox="0 0 400 200" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="200" fill="#e8e3d8" />
                <g stroke="#c8b89a" strokeWidth="0.8" fill="none">
                  <path d="M0 60 L400 55" />
                  <path d="M0 110 L400 115" />
                  <path d="M0 160 L400 155" />
                  <path d="M80 0 L75 200" />
                  <path d="M180 0 L185 200" />
                  <path d="M300 0 L295 200" />
                </g>
                <rect x="160" y="75" width="80" height="50" fill="#1e3a5f" opacity="0.2" />
                <rect x="110" y="125" width="50" height="35" fill="#9a9080" opacity="0.15" />
                <rect x="250" y="120" width="60" height="40" fill="#9a9080" opacity="0.15" />
                <circle cx="200" cy="100" r="5" fill="#c8952a" />
                <circle cx="200" cy="100" r="10" fill="#c8952a" opacity="0.2" />
                <text x="215" y="104" fontSize="8" fill="#0d1b2a" fontFamily="Inter" fontWeight="600">Modern Era School</text>
                <text x="215" y="114" fontSize="6.5" fill="#4a5568" fontFamily="Inter">Koteshwor, Kathmandu</text>
              </svg>
            </div>
          </div>

          {/* Right — Form */}
          <div>
            <div className="bg-card shadow-elev-2 p-8 md:p-10 border-t-4 border-navy">
              <h3
                className="text-2xl font-bold text-navy mb-1"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Admission Enquiry
              </h3>
              <p className="text-sm text-muted-foreground mb-8">
                Fill in the form below and we will get back to you within one working day.
              </p>
              <form className="space-y-4">
                <FormField label="Parent / Guardian Name" placeholder="e.g. Ramesh Shrestha" />
                <FormField label="Email Address" type="email" placeholder="e.g. ramesh@gmail.com" />
                <FormField label="Phone Number" placeholder="e.g. 98XXXXXXXX" />
                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">
                    Applying for Grade
                  </label>
                  <select className="form-input">
                    <option>Nursery / LKG / UKG</option>
                    <option>Grade 1–5 (Primary)</option>
                    <option>Grade 6–8 (Lower Secondary)</option>
                    <option>Grade 9–10 (SEE)</option>
                    <option>Grade 11–12 (+2)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your child or any specific questions..."
                    className="form-input resize-none"
                  />
                </div>
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-2 bg-navy text-white text-sm font-bold py-3.5 hover:bg-navy-light transition-colors mt-2"
                >
                  Submit Enquiry <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* FormField helper                                             */
/* ─────────────────────────────────────────────────────────── */
function FormField({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-sm font-semibold text-navy mb-1.5">{label}</label>
      <input {...props} className="form-input" />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* Footer                                                       */
/* ─────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-navy text-white/70 border-t-4 border-gold">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center bg-gold text-navy font-serif font-bold text-lg">
                M
              </div>
              <div>
                <div
                  className="text-sm font-bold text-white leading-tight"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Modern Era English School
                </div>
                <div className="text-[10px] text-gold/70 tracking-wider uppercase mt-0.5">
                  Est. 1994 · Kathmandu
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Committed to academic excellence and the holistic development of every student.
              Affiliated to the National Examinations Board, Nepal.
            </p>
          </div>

          {/* Quick Links */}
          <FooterCol
            title="Quick Links"
            links={["Home", "About Us", "Facilities", "Achievements", "Faculty", "Contact"]}
          />

          {/* Academic */}
          <FooterCol
            title="Academic"
            links={["Admission Process", "Academic Calendar", "Examination Schedule", "Results", "E-Library", "Notices"]}
          />

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white/80 mb-4">
              Stay Updated
            </h4>
            <p className="text-sm mb-4">
              Subscribe for news, notices and academic updates from the school.
            </p>
            <div className="flex gap-0">
              <input
                placeholder="Your email address"
                className="flex-1 bg-white/8 border border-white/15 px-3 py-2.5 text-sm placeholder:text-white/30 outline-none focus:border-gold transition-colors text-white min-w-0"
              />
              <button className="bg-gold text-navy px-4 text-xs font-bold hover:bg-gold-light transition-colors shrink-0">
                Subscribe
              </button>
            </div>
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center border border-white/15 hover:border-gold hover:text-gold transition-colors"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/35">
          <p>© {new Date().getFullYear()} Modern Era English School, Kathmandu. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* Footer column                                                */
/* ─────────────────────────────────────────────────────────── */
function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white/80 mb-4">{title}</h4>
      <ul className="space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="hover:text-white transition-colors">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

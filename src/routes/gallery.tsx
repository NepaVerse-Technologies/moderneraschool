import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Calendar,
  Image as ImageIcon,
  ArrowRight,
  Filter,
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

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
});

const categories = ["All", "Sports Day", "Annual Function", "Science Exhibition", "Cultural Events", "Academic Competitions"];

const galleryItems = [
  {
    id: 1,
    title: "Annual Sports Meet 2080",
    category: "Sports Day",
    date: "Falgun 12, 2080",
    image: facDance,
    description: "Students demonstrating athletic excellence, sportsmanship, and teamwork during our annual track & field events.",
  },
  {
    title: "Saraswati Puja & Cultural Day",
    category: "Cultural Events",
    date: "Magh 25, 2080",
    image: facMusic,
    description: "Worshipping the Goddess of Knowledge with traditional music, dance performances, and art showcases by students.",
  },
  {
    id: 3,
    title: "Inter-School Science & Tech Expo",
    category: "Science Exhibition",
    date: "Poush 18, 2080",
    image: facScience,
    description: "Young innovators presenting working models, robotics projects, and environmental science experiments.",
  },
  {
    id: 4,
    title: "Grand Annual Day & Prize Distribution",
    category: "Annual Function",
    date: "Mangsir 05, 2080",
    image: about1,
    description: "Celebrating academic toppers, sports champions, and artistic talents with cultural dramas and musical choruses.",
  },
  {
    id: 5,
    title: "Coding & Digital Media Workshop",
    category: "Academic Competitions",
    date: "Kartik 22, 2080",
    image: facComputer,
    description: "Grade VIII to XII students participating in competitive hackathons and web creation challenges in our computer lab.",
  },
  {
    id: 6,
    title: "Art & Crafts Exhibition",
    category: "Cultural Events",
    date: "Aswin 14, 2080",
    image: facArt,
    description: "Display of oil paintings, traditional Mithila art, clay sculptures, and sketches crafted by student artists.",
  },
  {
    id: 7,
    title: "Inter-House Debate Championship",
    category: "Academic Competitions",
    date: "Bhadra 29, 2080",
    image: facLibrary,
    description: "Fierce intellectual debates on contemporary national and global issues held in the school auditorium.",
  },
  {
    id: 8,
    title: "Junior Section Sports Carnival",
    category: "Sports Day",
    date: "Shrawan 18, 2080",
    image: about3,
    description: "Fun-filled recreational games, spoon races, and relays for Nursery to Grade V students.",
  },
  {
    id: 9,
    title: "Educational Field Visit to National Museum",
    category: "Cultural Events",
    date: "Ashadh 10, 2080",
    image: about2,
    description: "Exploring Nepalese history, ancient artifacts, and heritage during an experiential learning trip.",
  },
];

function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = selectedCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Utility Header */}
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

      {/* Nav */}
      <header className="bg-white border-b-2 border-b-[var(--gold)] sticky top-0 z-50 shadow-elev-1">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 md:px-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center bg-navy text-white font-serif font-bold text-xl border-2 border-gold">
              M
            </div>
            <div>
              <div className="text-sm font-bold text-navy leading-tight tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
                Modern Era English School
              </div>
              <div className="text-[10px] font-medium text-gold tracking-[0.15em] uppercase">
                Est. 1994 · Kathmandu
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-navy hover:text-gold transition-colors">
              Home
            </Link>
            <Link to="/#about" className="text-sm font-medium text-navy hover:text-gold transition-colors">
              About
            </Link>
            <Link to="/#facilities" className="text-sm font-medium text-navy hover:text-gold transition-colors">
              Facilities
            </Link>
            <Link to="/gallery" className="text-sm font-bold text-gold border-b-2 border-gold py-1">
              Gallery
            </Link>
            <Link to="/#contact" className="text-sm font-medium text-navy hover:text-gold transition-colors">
              Contact
            </Link>
          </nav>

          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 bg-navy text-white text-sm font-semibold px-5 py-2.5 hover:bg-navy-light transition-colors"
          >
            Admissions
          </Link>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="relative bg-navy text-white py-16 md:py-24 border-b-4 border-gold overflow-hidden">
        <img src={heroSchool} alt="School events background" className="absolute inset-0 w-full h-full object-cover opacity-15" />
        <div className="relative mx-auto max-w-[1280px] px-5 md:px-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Events & Memories
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4" style={{ fontFamily: "var(--font-serif)" }}>
            School Photo Gallery
          </h1>
          <p className="text-base md:text-lg text-white/70 max-w-2xl leading-relaxed">
            Capturing moments of learning, competition, celebration, and growth at Modern Era English School.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-[1280px] px-5 md:px-16 py-16">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-border pb-6">
          <div className="flex items-center gap-2 text-xs font-bold text-navy uppercase tracking-wider mr-4">
            <Filter className="h-4 w-4 text-gold" /> Filter By:
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                selectedCategory === cat
                  ? "bg-navy text-white border-2 border-gold"
                  : "bg-cream text-navy hover:bg-cream-dark border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, i) => (
            <motion.article
              key={item.id || i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-card border border-border shadow-elev-1 hover:shadow-elev-2 transition-shadow overflow-hidden group flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden relative bg-navy">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-navy/90 border border-gold/40 px-2.5 py-1 text-[10px] font-bold text-gold uppercase tracking-wider">
                  {item.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between border-t-2 border-gold">
                <div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <Calendar className="h-3.5 w-3.5 text-gold" />
                    <span>{item.date}</span>
                  </div>
                  <h3
                    className="text-lg font-bold text-navy mb-2 group-hover:text-gold transition-colors leading-snug"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between text-xs font-semibold text-navy">
                  <span className="flex items-center gap-1">
                    <ImageIcon className="h-3.5 w-3.5 text-gold" /> Event Album
                  </span>
                  <span className="text-gold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    View <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white/70 border-t-4 border-gold">
        <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-16 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="text-base font-bold text-white mb-1" style={{ fontFamily: "var(--font-serif)" }}>
              Modern Era English School
            </div>
            <p className="text-xs text-white/50">Koteshwor, Kathmandu, Nepal · Est. 1994</p>
          </div>
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Modern Era English School. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

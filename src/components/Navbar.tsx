"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Car } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How it Works", href: "#solution" },
    { name: "Safety", href: "#safety" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-4 bg-dark/80 backdrop-blur-md border-b border-white/5"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-10 h-10 overflow-hidden rounded-lg group-hover:scale-105 transition-transform">
            <Image
              src="/jinetelogo.jpg"
              alt="Jinete Logo"
              fill
              className="object-cover"
            />
          </div>
          <span className="text-2xl font-bold font-heading tracking-tight">
            Jinete
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white/80 hover:text-white hover:text-shadow-glow transition-colors font-medium"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="https://play.google.com/store/apps/details?id=com.vrbharat.jinete"
            target="_blank"
            className="px-6 py-2.5 rounded-full bg-white text-dark font-bold hover:bg-gray-100 transition-colors shadow-lg shadow-white/10"
          >
            Download App
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-dark/95 backdrop-blur-xl border-b border-white/10 p-4 flex flex-col gap-4 animate-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-white/90 p-2 hover:bg-white/5 rounded-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="https://play.google.com/store/apps/details?id=com.vrbharat.jinete"
            target="_blank"
            className="w-full text-center px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-bold"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Download Now
          </Link>
        </div>
      )}
    </nav>
  );
}

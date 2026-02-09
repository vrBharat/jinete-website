"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const screenshots = [
  {
    src: "/s1.JPG",
    alt: "Jinete App Screen 1",
    caption: "Easy Route Search",
  },
  {
    src: "/s2.JPG",
    alt: "Jinete App Screen 2",
    caption: "Seamless Payments",
  },
  {
    src: "/s3.png",
    alt: "Jinete App Screen 3",
    caption: "Home Dashboard",
  },
  {
    src: "/s4.png",
    alt: "Jinete App Screen 4",
    caption: "Ride Details",
  },
  {
    src: "/s5.JPG",
    alt: "Jinete App Screen 5",
    caption: "Profile View",
  },
];

export default function Screenshots() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % screenshots.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + screenshots.length) % screenshots.length,
    );
  };

  return (
    <section className="section-padding py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-top-left -z-10" />

      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">
          App <span className="text-gradient">Interface</span>
        </h2>
        <p className="text-white/60">
          Clean, intuitive, and designed for speed.
        </p>
      </div>

      <div className="relative max-w-[280px] mx-auto">
        {/* Phone Frame */}
        <div className="relative z-10 bg-black rounded-[40px] border-4 border-zinc-800 shadow-2xl overflow-hidden aspect-9/19">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-black rounded-b-xl z-20"></div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full bg-zinc-900 relative"
            >
              <div className="absolute inset-0 flex items-center justify-center text-white/20">
                {/* Placeholder if image missing */}
                <span className="text-xs">
                  Image: {screenshots[currentIndex].alt}
                </span>
              </div>
              {/* 
                  User: Replace these src with your actual image paths.
                  Ensure images are in public/ folder.
               */}
              <Image
                src={screenshots[currentIndex].src}
                alt={screenshots[currentIndex].alt}
                fill
                className="object-cover saturate-[1.4]"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 -left-16 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors text-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 -right-16 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors text-white"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Caption */}
        <div className="text-center mt-8">
          <p className="text-xl font-bold">
            {screenshots[currentIndex].caption}
          </p>
          <div className="flex justify-center gap-2 mt-4">
            {screenshots.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentIndex ? "w-8 bg-primary" : "bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

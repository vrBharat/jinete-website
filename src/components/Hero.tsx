"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, CreditCard, Users } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite_reverse]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-sm font-medium text-white/80">
              Live on Play Store
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight mb-6">
            Ride Together, <br />
            <span className="text-gradient">Save Together.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/60 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            The exclusive ride-sharing community for college students. Safe,
            verified, and affordable commutes designed just for you.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Link
              href="https://play.google.com/store/apps/details?id=com.vrbharat.jinete"
              target="_blank"
              className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
            >
              Get the App <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="#how-it-works"
              className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white font-medium w-full sm:w-auto flex items-center justify-center"
            >
              How it Works
            </Link>
          </div>

          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-80">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-green-400" />
              <span className="text-sm font-medium">Verified Students</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="text-blue-400" />
              <span className="text-sm font-medium">Split Costs</span>
            </div>
          </div>
        </motion.div>

        {/* Hero Image / Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative mt-12 lg:mt-0"
        >
          <div className="relative w-[260px] sm:w-[280px] md:w-[320px] aspect-9/19 mx-auto bg-black rounded-[40px] border-8 border-zinc-800 shadow-2xl overflow-hidden glass-card z-20 transform -rotate-6 hover:rotate-0 transition-transform duration-500">
            <Image
              src="/s1.JPG"
              alt="Jinete App Interface"
              fill
              className="object-cover saturate-[1.4]"
              priority
            />
            {/* Screen content reflection */}
            <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/5 to-transparent pointer-events-none"></div>
          </div>

          {/* Floating elements around phone */}
          <div className="absolute top-1/2 right-10 p-4 glass-card rounded-2xl animate-[float_6s_ease-in-out_infinite_2s]">
            <Users className="w-6 h-6 text-primary mb-1" />
            <span className="text-xs font-bold">Ride Match Found!</span>
          </div>

          <div className="absolute bottom-20 left-0 p-4 glass-card rounded-2xl animate-[float_7s_ease-in-out_infinite_1s]">
            <CreditCard className="w-6 h-6 text-secondary mb-1" />
            <span className="text-xs font-bold">Saved ₹450</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

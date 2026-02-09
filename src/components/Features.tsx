"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Users, Wallet, Zap, Clock, MapPin } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-green-400" />,
    title: "Verified Students Only",
    description:
      "Every user is verified via college ID, ensuring a safe and secure community for all riders.",
  },
  {
    icon: <Wallet className="w-8 h-8 text-orange-400" />,
    title: "Affordable Rides",
    description:
      "Split costs with fellow students. Save money on daily commutes compared to private cabs.",
  },
  {
    icon: <Users className="w-8 h-8 text-blue-400" />,
    title: "Social Travel",
    description:
      "Make new friends and network with peers from your university while you travel.",
  },
  {
    icon: <Zap className="w-8 h-8 text-yellow-400" />,
    title: "Instant Booking",
    description:
      "Find a ride in seconds with our smart matching algorithm designed for student routes.",
  },
  {
    icon: <Clock className="w-8 h-8 text-purple-400" />,
    title: "On-Time Commutes",
    description:
      "Reliable schedules coordinated with college timings so you never miss a class.",
  },
  {
    icon: <MapPin className="w-8 h-8 text-pink-400" />,
    title: "Campus Routes",
    description:
      "Optimized pick-up and drop-off points near major college campuses and hostels.",
  },
];

export default function Features() {
  return (
    <section id="features" className="section-padding relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">
          Why Choose <span className="text-gradient">Jinete?</span>
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Designed specifically for the unique needs of college students. Safe,
          affordable, and smart.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-8 rounded-2xl hover:bg-white/10 transition-colors group"
          >
            <div className="mb-6 p-4 rounded-full bg-white/5 w-fit group-hover:scale-110 transition-transform duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-white/60 leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

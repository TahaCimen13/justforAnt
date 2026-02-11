"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NestBubbleProps {
  image: string;
  title: string;
  latin?: string;
  description: string;
  tags: string[];
  size?: "sm" | "md" | "lg";
  color?: string;
  position: string; // tailwind classes for positioning
  delay?: number;
}

export default function NestBubble({
  image,
  title,
  latin,
  description,
  tags,
  size = "md",
  color = "amber",
  position,
  delay = 0,
}: NestBubbleProps) {
  const [open, setOpen] = useState(false);

  const sizeMap = {
    sm: "w-12 h-12 md:w-14 md:h-14",
    md: "w-16 h-16 md:w-20 md:h-20",
    lg: "w-20 h-20 md:w-24 md:h-24",
  };

  const ringColor = {
    red: "ring-red-500/40 hover:ring-red-400/60",
    amber: "ring-amber-500/40 hover:ring-amber-400/60",
    yellow: "ring-yellow-500/40 hover:ring-yellow-400/60",
    green: "ring-green-500/40 hover:ring-green-400/60",
  }[color] || "ring-amber-500/40 hover:ring-amber-400/60";

  const pulseColor = {
    red: "bg-red-400/30",
    amber: "bg-amber-400/30",
    yellow: "bg-yellow-400/30",
    green: "bg-green-400/30",
  }[color] || "bg-amber-400/30";

  const tagBg = {
    red: "bg-red-900/30 text-red-300/60 border-red-900/20",
    amber: "bg-amber-900/30 text-amber-300/60 border-amber-900/20",
    yellow: "bg-yellow-900/30 text-yellow-300/60 border-yellow-900/20",
    green: "bg-green-900/30 text-green-300/60 border-green-900/20",
  }[color] || "bg-amber-900/30 text-amber-300/60 border-amber-900/20";

  return (
    <>
      {/* Bubble */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay, type: "spring", stiffness: 200 }}
        className={`absolute ${position} z-20 cursor-pointer group`}
        onClick={() => setOpen(true)}
      >
        {/* Pulse ring */}
        <div className={`absolute inset-0 ${sizeMap[size]} rounded-full ${pulseColor} animate-ping opacity-20`} />

        {/* Thumbnail */}
        <div className={`relative ${sizeMap[size]} rounded-full overflow-hidden ring-2 ${ringColor} transition-all duration-300 group-hover:scale-110 group-hover:ring-4 shadow-lg shadow-black/40`}>
          <img src={image} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
        </div>

        {/* Label (visible on hover) */}
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-7 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          <span className="text-amber-200/70 text-[10px] font-medium bg-black/60 px-2 py-0.5 rounded-full">
            {title}
          </span>
        </div>
      </motion.div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setOpen(false)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

            {/* Card */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
              className="relative max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#1a0e04] border border-amber-800/20 rounded-2xl overflow-hidden shadow-2xl">
                {/* Image */}
                <div className="relative h-64 md:h-72 overflow-hidden">
                  <img src={image} alt={title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a0e04] via-transparent to-transparent" />

                  {/* Close button */}
                  <button
                    onClick={() => setOpen(false)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-colors"
                  >
                    ✕
                  </button>
                </div>

                {/* Info */}
                <div className="p-6 -mt-8 relative">
                  <h3 className="text-xl font-bold text-amber-100/90 mb-1">{title}</h3>
                  {latin && (
                    <p className="text-amber-400/40 text-xs italic mb-3">{latin}</p>
                  )}
                  <p className="text-amber-200/50 text-sm leading-relaxed mb-4">
                    {description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 ${tagBg} rounded-full text-xs border`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

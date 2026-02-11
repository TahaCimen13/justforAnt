"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    video: "/ant-hill.mp4",
    title: "KARINCA",
    subtitle: "DÜNYASI",
    description:
      "Milyonlarca yıllık evrimsel mükemmellik. Koloni yaşamı, tür tanıtımları ve doğanın en organize canlılarını keşfedin.",
  },
  {
    video: "/red-ants.mp4",
    title: "KOLONİ",
    subtitle: "YAŞAMI",
    description:
      "Binlerce bireyin kusursuz uyum içinde çalıştığı süperorganizmalar. Doğanın mühendislerini yakından tanıyın.",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const goTo = useCallback((index: number) => {
    setCurrent(index);
  }, []);

  // Auto-advance every 8 seconds
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Play current video, pause others
  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === current) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [current]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Videos */}
      {slides.map((slide, i) => (
        <video
          key={slide.video}
          ref={(el) => { videoRefs.current[i] = el; }}
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={slide.video} type="video/mp4" />
        </video>
      ))}

      {/* Overlay - daha hafif, video ön planda */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />

      {/* Content - sol üst hizalı, küçük yazılar */}
      <div className="relative z-20 h-full flex flex-col justify-end pb-32 px-8 md:px-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-3 tracking-tight">
              <span className="text-gradient">{slides[current].title}</span>{" "}
              <span className="text-white">{slides[current].subtitle}</span>
            </h1>

            <p className="text-gray-300/80 text-sm md:text-base max-w-md mb-6">
              {slides[current].description}
            </p>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex gap-3"
        >
          <a
            href="/turler"
            className="px-6 py-2.5 bg-gradient-to-r from-red-800 to-red-600 text-white rounded-full text-xs uppercase tracking-widest hover:from-red-700 hover:to-red-500 transition-all duration-300"
          >
            Türleri Keşfet
          </a>
          <a
            href="/vlog"
            className="px-6 py-2.5 border border-gray-600 text-gray-300 rounded-full text-xs uppercase tracking-widest hover:border-red-500 hover:text-red-400 transition-all duration-300"
          >
            Vloglar
          </a>
        </motion.div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-8 md:left-16 flex items-center gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="relative group"
              aria-label={`Slide ${i + 1}`}
            >
              <div
                className={`w-12 h-1 rounded-full transition-all duration-500 ${
                  i === current ? "bg-red-500" : "bg-gray-600 group-hover:bg-gray-400"
                }`}
              />
              {i === current && (
                <motion.div
                  className="absolute inset-0 h-1 rounded-full bg-red-400 origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 8, ease: "linear" }}
                  key={`progress-${current}`}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

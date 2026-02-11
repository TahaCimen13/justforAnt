"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const vlogs = [
  {
    id: 1,
    title: "Messor Structor Koloni Kurulumu",
    thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=340&fit=crop",
    duration: "12:34",
    date: "2 gün önce",
    views: "3.2K",
    category: "Koloni Kurulumu",
  },
  {
    id: 2,
    title: "Camponotus Vagus - İlk Yıl Gelişimi",
    thumbnail: "https://images.unsplash.com/photo-1567176802725-8dae5e1e76c0?w=600&h=340&fit=crop",
    duration: "18:22",
    date: "1 hafta önce",
    views: "5.8K",
    category: "Tür Tanıtımı",
  },
  {
    id: 3,
    title: "Yaprak Kesici Karıncaların Mantar Bahçesi",
    thumbnail: "https://images.unsplash.com/photo-1557166984-b00337652747?w=600&h=340&fit=crop",
    duration: "22:10",
    date: "2 hafta önce",
    views: "12K",
    category: "Doğa Gözlemi",
  },
  {
    id: 4,
    title: "Ateş Karıncası vs Kırmızı Orman Karıncası",
    thumbnail: "https://images.unsplash.com/photo-1587749091230-fb8e14bbff85?w=600&h=340&fit=crop",
    duration: "15:45",
    date: "3 hafta önce",
    views: "8.1K",
    category: "Karşılaştırma",
  },
];

export default function VlogSection() {
  return (
    <section className="py-24 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-end justify-between mb-16"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="text-white">Son</span>{" "}
              <span className="text-gradient">Vloglar</span>
            </h2>
            <p className="text-gray-500 text-lg">
              Koloni bakımı, tür tanıtımları ve doğa gözlemleri
            </p>
          </div>
          <Link
            href="/vlog"
            className="hidden md:block text-red-400 hover:text-red-300 text-sm uppercase tracking-wider transition-colors"
          >
            Tümünü Gör →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vlogs.map((vlog, i) => (
            <motion.div
              key={vlog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className="vlog-card rounded-xl overflow-hidden bg-[#141414] border border-[#2a2a2a] cursor-pointer group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={vlog.thumbnail}
                    alt={vlog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-red-600/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-xs text-white">
                    {vlog.duration}
                  </div>
                  <div className="absolute top-2 left-2 px-2 py-1 bg-red-600/80 rounded text-xs text-white">
                    {vlog.category}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-white font-semibold text-sm mb-2 line-clamp-2">
                    {vlog.title}
                  </h3>
                  <div className="flex items-center gap-3 text-gray-600 text-xs">
                    <span>{vlog.views} görüntüleme</span>
                    <span>•</span>
                    <span>{vlog.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="md:hidden mt-8 text-center">
          <Link
            href="/vlog"
            className="text-red-400 hover:text-red-300 text-sm uppercase tracking-wider transition-colors"
          >
            Tümünü Gör →
          </Link>
        </div>
      </div>
    </section>
  );
}

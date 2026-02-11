"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const vlogs = [
  {
    id: 1,
    title: "Messor Structor Koloni Kurulumu - Başlangıç Rehberi",
    videoId: "moSu3VdeWvs", // Messor Structor
    duration: "13:42",
    date: "3 Şubat 2026",
    views: "3.2K",
    category: "Koloni Kurulumu",
    description:
      "Messor structor kolonisi nasıl kurulur? Test tüpünden formikaryuma geçiş süreci.",
  },
  {
    id: 2,
    title: "Camponotus Vagus - İlk Yıl Gelişimi",
    videoId: "3m2fOW5nM48", // Camponotus Vagus
    duration: "18:22",
    date: "28 Ocak 2026",
    views: "5.8K",
    category: "Tür Tanıtımı",
    description:
      "Camponotus vagus kolonisinin ilk yılında yaşadığı değişimler ve büyüme süreci.",
  },
  {
    id: 3,
    title: "Yaprak Kesici Karıncaların Mantar Bahçesi",
    videoId: "-XuPtW8lBCM", // Leaf cutter ants
    duration: "10:15",
    date: "20 Ocak 2026",
    views: "12K",
    category: "Doğa Gözlemi",
    description:
      "Atta cephalotes kolonisinin muazzam mantar bahçesi ve yaprak işleme süreci.",
  },
  {
    id: 4,
    title: "Ateş Karıncası vs Kırmızı Orman Karıncası",
    videoId: "XfpVBSD4zLs", // Fire ant vs Wood ant
    duration: "14:20",
    date: "15 Ocak 2026",
    views: "8.1K",
    category: "Karşılaştırma",
    description:
      "İki güçlü karınca türünün detaylı karşılaştırması: savunma, saldırı ve koloni yapıları.",
  },
  {
    id: 5,
    title: "Karınca Formikaryumu Nasıl Yapılır? DIY",
    videoId: "__tEGEagoUQ", // DIY Formicarium
    duration: "25:00",
    date: "10 Ocak 2026",
    views: "15K",
    category: "DIY",
    description:
      "Evde profesyonel formikaryum yapımı. Malzeme listesi ve adım adım rehber.",
  },
  {
    id: 6,
    title: "Lasius Niger",
    videoId: "WfaK8TvM0qA", // Lasius Niger
    duration: "10:15",
    date: "5 Ocak 2026",
    views: "7.3K",
    category: "Doğa Gözlemi",
    description:
      "Lasius niger nuptial flight! Kraliçe yakalama ve ilk koloni kurulum anları.",
  },
];

export default function VlogPage() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  const getThumbnail = (videoId: string) =>
    `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <main className="pt-24 pb-16 px-6 min-h-screen bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="text-gradient">Ant</span>{" "}
            <span className="text-white">Vlog</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Karınca bakımı, koloni kurulumu, doğa gözlemleri ve daha fazlası
          </p>
        </motion.div>

        {/* Featured Vlog */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="relative rounded-2xl overflow-hidden bg-[#141414] border border-[#2a2a2a] group cursor-pointer">
            <div className="grid md:grid-cols-2">
              <div
                className="relative h-64 md:h-96 overflow-hidden bg-black"
                onClick={() => setActiveVideo(vlogs[0].id)}
              >
                {activeVideo === vlogs[0].id ? (
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${vlogs[0].videoId}?autoplay=1`}
                    title={vlogs[0].title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                ) : (
                  <>
                    <img
                      src={getThumbnail(vlogs[0].videoId)}
                      alt={vlogs[0].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-red-600/80 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-red-900/40">
                        <svg
                          className="w-7 h-7 text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span className="text-red-400 text-xs uppercase tracking-wider mb-2">
                  Öne Çıkan Video
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {vlogs[0].title}
                </h2>
                <p className="text-gray-500 mb-4">{vlogs[0].description}</p>
                <div className="flex items-center gap-4 text-gray-600 text-sm">
                  <span>{vlogs[0].views} görüntüleme</span>
                  <span>•</span>
                  <span>{vlogs[0].duration}</span>
                  <span>•</span>
                  <span>{vlogs[0].date}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Vlog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vlogs.slice(1).map((vlog, i) => (
            <motion.div
              key={vlog.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            >
              <div className="vlog-card rounded-xl overflow-hidden bg-[#141414] border border-[#2a2a2a] cursor-pointer group h-full flex flex-col">
                <div
                  className="relative h-52 overflow-hidden bg-black flex-shrink-0"
                  onClick={() => setActiveVideo(vlog.id)}
                >
                  {activeVideo === vlog.id ? (
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${vlog.videoId}?autoplay=1`}
                      title={vlog.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  ) : (
                    <>
                      <img
                        src={getThumbnail(vlog.videoId)}
                        alt={vlog.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-red-600/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                          <svg
                            className="w-5 h-5 text-white ml-0.5"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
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
                    </>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-white font-semibold mb-2 line-clamp-2 text-lg">
                    {vlog.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                    {vlog.description}
                  </p>
                  <div className="mt-auto flex items-center gap-3 text-gray-500 text-xs">
                    <span>{vlog.views} görüntüleme</span>
                    <span>•</span>
                    <span>{vlog.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}

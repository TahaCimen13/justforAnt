"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import { motion } from "framer-motion";
import Link from "next/link";

const species = [
  {
    id: "camponotus",
    name: "Camponotus",
    commonName: "Marangoz Karınca",
    description:
      "Dünyanın en büyük karınca cinslerinden biri. Ahşapta yuva yaparlar ve güçlü çeneleriyle bilinirler.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop",
    color: "from-amber-900 to-amber-700",
  },
  {
    id: "solenopsis",
    name: "Solenopsis",
    commonName: "Ateş Karıncası",
    description:
      "Agresif türleriyle ünlü ateş karıncaları. Acı veren sokmaları ve dev kolonileriyle tanınırlar.",
    image:
      "https://images.unsplash.com/photo-1563445591-8a7b4c4f0e53?w=800&h=600&fit=crop",
    color: "from-red-900 to-red-700",
  },
  {
    id: "messor",
    name: "Messor structor",
    commonName: "Hasat Karıncası",
    description:
      "Tohum toplayan ve depolayan türler. Tarımın ilk mucitleri olarak kabul edilirler.",
    image:
      "https://images.unsplash.com/photo-1567176802725-8dae5e1e76c0?w=800&h=600&fit=crop",
    color: "from-stone-800 to-stone-600",
  },
  {
    id: "formica",
    name: "Formica rufa",
    commonName: "Kırmızı Orman Karıncası",
    description:
      "Devasa tepecik yuvaları inşa eden orman karıncaları. Formik asit savunmaları ile bilinirler.",
    image:
      "https://images.unsplash.com/photo-1587749091230-fb8e14bbff85?w=800&h=600&fit=crop",
    color: "from-orange-900 to-orange-700",
  },
  {
    id: "atta",
    name: "Atta cephalotes",
    commonName: "Yaprak Kesici Karınca",
    description:
      "Yaprakları keserek mantar bahçeleri yetiştiren karıncalar. Dünyanın en karmaşık karınca toplumlarından.",
    image:
      "https://images.unsplash.com/photo-1557166984-b00337652747?w=800&h=600&fit=crop",
    color: "from-green-900 to-green-700",
  },
  {
    id: "lasius",
    name: "Lasius niger",
    commonName: "Bahçe Karıncası",
    description:
      "Avrupa'nın en yaygın karınca türü. Bahçelerde ve evlerin yakınında kolayca bulunabilirler.",
    image:
      "https://images.unsplash.com/photo-1589820296055-6253a78e409d?w=800&h=600&fit=crop",
    color: "from-gray-800 to-gray-600",
  },
];

export default function SpeciesSlider() {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Türleri</span>{" "}
            <span className="text-white">Keşfet</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Dünya üzerinde 22.000&apos;den fazla karınca türü bulunmaktadır
          </p>
        </motion.div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: false,
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop
          className="!pb-14"
        >
          {species.map((sp) => (
            <SwiperSlide key={sp.id} className="!w-[350px] md:!w-[420px]">
              <Link href={`/turler/${sp.id}`}>
                <div className="species-card rounded-2xl overflow-hidden bg-[#141414] border border-[#2a2a2a] cursor-pointer">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={sp.image}
                      alt={sp.name}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${sp.color} opacity-40`}
                    />
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs text-gray-300 uppercase tracking-wider">
                        {sp.commonName}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white italic mb-2">
                      {sp.name}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {sp.description}
                    </p>
                    <div className="mt-4 text-red-400 text-sm font-medium">
                      Detayları Gör →
                    </div>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const allSpecies = [
  {
    id: "camponotus",
    name: "Camponotus",
    commonName: "Marangoz Karınca",
    family: "Formicidae",
    size: "6-18mm",
    description: "Dünyanın en büyük karınca cinslerinden biri. Ahşapta yuva yaparlar.",
    image: "/ants/camponotus1.jpg",
  },
  {
    id: "solenopsis",
    name: "Solenopsis invicta",
    commonName: "Ateş Karıncası",
    family: "Formicidae",
    size: "2-6mm",
    description: "Acı veren sokmaları ve dev kolonileriyle tanınan agresif türler.",
    image: "/ants/Solenopsis1.jpeg",
  },
  {
    id: "messor",
    name: "Messor structor",
    commonName: "Hasat Karıncası",
    family: "Formicidae",
    size: "4-12mm",
    description: "Tohum toplayan ve depolayan türler. Tarımın ilk mucitleri.",
    image: "/ants/Messor1.jpg",
  },
  {
    id: "formica",
    name: "Formica rufa",
    commonName: "Kırmızı Orman Karıncası",
    family: "Formicidae",
    size: "5-9mm",
    description: "Devasa tepecik yuvaları inşa eden orman karıncaları.",
    image: "/ants/Formica1.jpeg",
  },
  {
    id: "atta",
    name: "Atta cephalotes",
    commonName: "Yaprak Kesici Karınca",
    family: "Formicidae",
    size: "2-14mm",
    description: "Yaprakları keserek mantar bahçeleri yetiştiren karıncalar.",
    image: "/ants/Atta1.jpg",
  },
  {
    id: "lasius",
    name: "Lasius niger",
    commonName: "Bahçe Karıncası",
    family: "Formicidae",
    size: "3-5mm",
    description: "Avrupa'nın en yaygın karınca türü.",
    image: "/ants/Lasius1.jpeg",
  },
  {
    id: "pheidole",
    name: "Pheidole megacephala",
    commonName: "Büyükbaş Karınca",
    family: "Formicidae",
    size: "2-4mm",
    description: "Orantısız büyük kafalı asker kastıyla bilinen küçük ama etkili türler.",
    image: "/ants/Pheidole1.jpg",
  },
  {
    id: "paraponera",
    name: "Paraponera clavata",
    commonName: "Kurşun Karınca",
    family: "Formicidae",
    size: "18-30mm",
    description: "Dünyanın en acı veren karınca sokmasına sahip tür. Schmidt Acı İndeksi: 4+.",
    image: "/ants/Paraponera1.jpg",
  },
];

export default function TurlerPage() {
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
            <span className="text-gradient">Karınca</span>{" "}
            <span className="text-white">Türleri</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Dünya üzerindeki binlerce karınca türünden en popüler ve ilgi çekici olanlarını keşfedin
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allSpecies.map((sp, i) => (
            <motion.div
              key={sp.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={`/turler/${sp.id}`}>
                <div className="species-card rounded-xl overflow-hidden bg-[#141414] border border-[#2a2a2a] cursor-pointer h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={sp.image}
                      alt={sp.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 bg-red-900/30 text-red-400 rounded text-xs">
                        {sp.family}
                      </span>
                      <span className="text-gray-600 text-xs">{sp.size}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white italic mb-1">
                      {sp.name}
                    </h3>
                    <p className="text-gray-400 text-xs mb-2">{sp.commonName}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {sp.description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}

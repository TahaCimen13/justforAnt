"use client";

import { motion } from "framer-motion";

const facts = [
  { number: "22,000+", label: "Bilinen Tür" },
  { number: "100M+", label: "Yıllık Evrim" },
  { number: "10Q", label: "Toplam Populasyon" },
  { number: "50x", label: "Vücut Ağırlığı Taşıma" },
];

export default function FactsBanner() {
  return (
    <section className="py-20 px-6 bg-gradient-to-r from-red-900/20 via-[#0a0a0a] to-red-900/20 border-y border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {facts.map((fact, i) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                {fact.number}
              </div>
              <div className="text-gray-500 text-sm uppercase tracking-wider">
                {fact.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

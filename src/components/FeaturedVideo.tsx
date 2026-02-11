"use client";

import { motion } from "framer-motion";

export default function FeaturedVideo() {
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
            <span className="text-white">Öne Çıkan</span>{" "}
            <span className="text-gradient">Video</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Bu haftanın en çok izlenen karınca videosu
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden border border-[#2a2a2a]"
        >
          <div className="aspect-video bg-[#141414]">
            <iframe
              src="https://www.youtube.com/embed/1bGVT4-1_RY"
              title="Karınca Kolonisi"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-4xl mx-auto mt-8 text-center"
        >
          <h3 className="text-xl font-bold text-white mb-2">
            Messor Structor - Hasat Karıncası Koloni Gelişimi
          </h3>
          <p className="text-gray-500 text-sm">
            Messor structor kolonisinin 6 aylık gelişim süreci. Kraliçeden
            binlerce işçiye uzanan muhteşem yolculuk.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

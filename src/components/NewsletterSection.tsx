"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-24 px-6 bg-[#080808]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          <span className="text-white">Yeni Vloglardan</span>{" "}
          <span className="text-gradient">Haberdar Ol</span>
        </h2>
        <p className="text-gray-500 mb-8">
          E-posta adresinizi bırakın, yeni içeriklerden ilk siz haberdar olun.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-green-400 text-lg font-medium"
          >
            Teşekkürler! Kayıt başarılı.
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-posta adresiniz"
              required
              className="flex-1 px-5 py-3 bg-[#141414] border border-[#2a2a2a] rounded-full text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-red-500 transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-red-800 to-red-600 text-white rounded-full text-sm uppercase tracking-wider hover:from-red-700 hover:to-red-500 transition-all whitespace-nowrap"
            >
              Abone Ol
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}

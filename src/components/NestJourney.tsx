"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import NestBubble from "./NestBubble";

/* ── Formikaryum kesiti — tünel ve oda SVG'si ── */
const TunnelSystem = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none"
    viewBox="0 0 1200 5000"
    preserveAspectRatio="none"
    fill="none"
  >
    {/* Ana dikey tünel (ortadan aşağı) */}
    <path
      d="M600,0 C590,120 620,200 600,350 C580,500 610,600 590,750 C570,900 620,1000 600,1150
         C580,1300 610,1400 590,1550 C570,1700 620,1850 600,2000 C580,2150 610,2300 590,2450
         C570,2600 620,2750 600,2900 C580,3050 610,3200 600,3400 C590,3600 610,3800 600,4000
         C590,4200 605,4400 600,4600 L600,5000"
      stroke="rgba(80,50,20,0.25)"
      strokeWidth="70"
      strokeLinecap="round"
    />

    {/* Sol tünel dalı 1 (asker bölgesi) */}
    <path
      d="M600,400 C520,420 440,450 350,440 C260,430 200,460 160,500"
      stroke="rgba(80,50,20,0.2)"
      strokeWidth="50"
      strokeLinecap="round"
    />
    {/* Sol oda 1 — asker odası */}
    <ellipse cx="140" cy="520" rx="130" ry="70" fill="rgba(60,35,12,0.2)" />
    <ellipse cx="140" cy="520" rx="110" ry="55" fill="rgba(45,25,8,0.15)" />

    {/* Sağ tünel dalı 1 (depo) */}
    <path
      d="M600,600 C700,610 780,640 860,620 C940,600 1000,630 1040,660"
      stroke="rgba(80,50,20,0.2)"
      strokeWidth="45"
      strokeLinecap="round"
    />
    {/* Sağ oda 1 — depo */}
    <ellipse cx="1060" cy="680" rx="110" ry="60" fill="rgba(60,35,12,0.18)" />

    {/* Sol tünel dalı 2 (işçi bölgesi) */}
    <path
      d="M590,1100 C500,1120 400,1100 310,1140 C220,1180 160,1200 120,1250"
      stroke="rgba(80,50,20,0.2)"
      strokeWidth="55"
      strokeLinecap="round"
    />
    {/* İşçi odası */}
    <ellipse cx="110" cy="1280" rx="140" ry="80" fill="rgba(60,35,12,0.2)" />
    <ellipse cx="110" cy="1280" rx="115" ry="60" fill="rgba(45,25,8,0.12)" />

    {/* Sağ tünel dalı 2 */}
    <path
      d="M610,1400 C700,1380 800,1420 900,1400 C1000,1380 1060,1410 1080,1450"
      stroke="rgba(80,50,20,0.18)"
      strokeWidth="45"
      strokeLinecap="round"
    />
    <ellipse cx="1080" cy="1480" rx="100" ry="55" fill="rgba(60,35,12,0.15)" />

    {/* Çapraz tünel (sol üst → sağ alt) */}
    <path
      d="M140,520 C200,600 280,650 350,700 C420,750 500,770 600,750"
      stroke="rgba(80,50,20,0.12)"
      strokeWidth="35"
      strokeLinecap="round"
    />

    {/* Sol tünel dalı 3 (kuluçka) */}
    <path
      d="M590,2000 C480,2020 380,2060 280,2040 C180,2020 120,2060 80,2120"
      stroke="rgba(80,50,20,0.2)"
      strokeWidth="55"
      strokeLinecap="round"
    />
    {/* Kuluçka odası — daha büyük */}
    <ellipse cx="80" cy="2160" rx="160" ry="90" fill="rgba(60,35,12,0.22)" />
    <ellipse cx="80" cy="2160" rx="130" ry="70" fill="rgba(45,25,8,0.15)" />

    {/* Sağ tünel dalı 3 */}
    <path
      d="M610,2200 C720,2180 820,2220 920,2200 C1020,2180 1080,2220 1100,2280"
      stroke="rgba(80,50,20,0.18)"
      strokeWidth="45"
      strokeLinecap="round"
    />
    <ellipse cx="1100" cy="2320" rx="110" ry="65" fill="rgba(60,35,12,0.18)" />

    {/* Çapraz tünel bağlantısı */}
    <path
      d="M80,2160 C160,2250 280,2300 400,2350 C520,2400 580,2500 600,2600"
      stroke="rgba(80,50,20,0.1)"
      strokeWidth="30"
      strokeLinecap="round"
    />

    {/* Sol tünel dalı 4 (yiyecek deposu) */}
    <path
      d="M600,2800 C500,2830 400,2800 300,2840 C200,2880 140,2920 100,2980"
      stroke="rgba(80,50,20,0.18)"
      strokeWidth="50"
      strokeLinecap="round"
    />
    <ellipse cx="90" cy="3020" rx="120" ry="65" fill="rgba(60,35,12,0.2)" />

    {/* Sağ büyük oda (çöp odası) */}
    <path
      d="M610,3000 C720,3020 840,3000 940,3040 C1040,3080 1080,3120 1080,3180"
      stroke="rgba(80,50,20,0.15)"
      strokeWidth="40"
      strokeLinecap="round"
    />
    <ellipse cx="1080" cy="3220" rx="100" ry="60" fill="rgba(60,35,12,0.15)" />

    {/* ── KRALİÇE ODASI — en altta, en büyük oda ── */}
    <path
      d="M600,3400 C550,3500 480,3560 400,3600 C320,3640 260,3700 240,3800"
      stroke="rgba(80,50,20,0.2)"
      strokeWidth="60"
      strokeLinecap="round"
    />
    <path
      d="M600,3400 C650,3500 720,3560 800,3600 C880,3640 940,3700 960,3800"
      stroke="rgba(80,50,20,0.2)"
      strokeWidth="60"
      strokeLinecap="round"
    />
    {/* Kraliçe odası — büyük oval */}
    <ellipse cx="600" cy="3900" rx="280" ry="140" fill="rgba(50,30,10,0.25)" />
    <ellipse cx="600" cy="3900" rx="240" ry="110" fill="rgba(35,20,5,0.2)" />
    <ellipse cx="600" cy="3900" rx="190" ry="85" fill="rgba(25,14,3,0.15)" />

    {/* Küçük taş / kök detayları */}
    <circle cx="200" cy="300" r="8" fill="rgba(120,120,120,0.15)" />
    <circle cx="950" cy="800" r="12" fill="rgba(100,100,100,0.1)" />
    <circle cx="180" cy="1600" r="10" fill="rgba(110,110,110,0.12)" />
    <circle cx="1000" cy="2600" r="9" fill="rgba(100,100,100,0.1)" />
    <ellipse cx="400" cy="1800" rx="15" ry="6" fill="rgba(90,90,90,0.08)" />
    <ellipse cx="800" cy="900" rx="12" ry="5" fill="rgba(100,100,100,0.08)" />

    {/* Kök detayları */}
    <path d="M100,100 C120,200 80,300 90,400" stroke="rgba(60,40,20,0.08)" strokeWidth="4" />
    <path d="M1100,150 C1080,280 1120,380 1090,500" stroke="rgba(60,40,20,0.06)" strokeWidth="3" />
    <path d="M300,50 C310,150 280,250 300,350" stroke="rgba(60,40,20,0.07)" strokeWidth="3" />
  </svg>
);

export default function NestJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.08, 0.2, 0.45, 0.7, 1],
    [
      "#87CEEB",
      "#5a8a3c",
      "#6b4226",
      "#4a2c14",
      "#2e1a08",
      "#1a0e04",
    ]
  );

  return (
    <motion.section
      ref={containerRef}
      style={{ backgroundColor: bgColor }}
      className="relative overflow-hidden"
    >
      {/* ════════════════════════════════════════════ */}
      {/*  YÜZEY — Gökyüzü + Çim + Yuva Tepesi       */}
      {/* ════════════════════════════════════════════ */}
      <div className="relative">
        <div className="h-40 bg-gradient-to-b from-[#0a0a0a] to-[#87CEEB]" />

        {/* Surface Headers */}
        <div className="absolute top-[8%] left-0 right-0 z-20 text-center pointer-events-none">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-black text-white/90 drop-shadow-lg tracking-tight mb-2"
          >
            KARINCA YUVASI
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-white/80 text-lg uppercase tracking-[0.3em] font-medium"
          >
            ve Öne Çıkan Türler
          </motion.p>
        </div>

        <div className="relative h-[70vh] md:h-[80vh] overflow-hidden bg-gradient-to-b from-[#87CEEB] via-[#87CEEB] to-[#5a8a3c]">
          {/* Bulutlar */}
          <motion.div
            animate={{ x: [-100, 100, -100] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="absolute top-[10%] left-[10%] opacity-80"
          >
            <svg width="180" height="70" viewBox="0 0 180 70">
              <ellipse cx="60" cy="45" rx="55" ry="22" fill="white" opacity="0.9" />
              <ellipse cx="90" cy="30" rx="45" ry="28" fill="white" opacity="0.95" />
              <ellipse cx="130" cy="42" rx="48" ry="20" fill="white" opacity="0.85" />
            </svg>
          </motion.div>
          <motion.div
            animate={{ x: [60, -80, 60] }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            className="absolute top-[5%] right-[15%] opacity-70"
          >
            <svg width="140" height="55" viewBox="0 0 140 55">
              <ellipse cx="50" cy="35" rx="40" ry="18" fill="white" opacity="0.9" />
              <ellipse cx="80" cy="22" rx="35" ry="22" fill="white" opacity="0.95" />
              <ellipse cx="105" cy="33" rx="32" ry="16" fill="white" opacity="0.85" />
            </svg>
          </motion.div>

          {/* Yuva Tepesi */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 500" className="w-full" preserveAspectRatio="none" style={{ display: "block" }}>
              <rect x="0" y="300" width="1440" height="200" fill="#3d6b1e" />
              <path d="M520,300 Q580,280 620,200 Q660,120 720,80 Q780,120 820,200 Q860,280 920,300 Z" fill="#8B5E3C" />
              <path d="M560,300 Q600,275 640,210 Q670,140 720,100 Q720,140 700,210 Q680,275 720,300 Z" fill="#7a5030" opacity="0.5" />
              <ellipse cx="720" cy="95" rx="22" ry="10" fill="#1a0e04" />
              <ellipse cx="720" cy="95" rx="16" ry="7" fill="#0d0703" />
              <ellipse cx="580" cy="298" rx="12" ry="6" fill="#9e9e9e" opacity="0.5" />
              <ellipse cx="860" cy="296" rx="8" ry="5" fill="#8a8a8a" opacity="0.4" />
              <ellipse cx="650" cy="290" rx="6" ry="3" fill="#aaa" opacity="0.3" />
              <ellipse cx="800" cy="292" rx="10" ry="5" fill="#888" opacity="0.4" />
              {/* Çimler */}
              {[200, 220, 240, 300, 320, 380, 400, 440, 470].map((x, i) => (
                <line key={`gl${i}`} x1={x} y1="300" x2={x + (i % 2 === 0 ? -5 : 8)} y2={255 + Math.round(i * 1.7)} stroke={i % 3 === 0 ? "#2d5a10" : i % 3 === 1 ? "#3d7a1e" : "#4a8a28"} strokeWidth={i % 2 === 0 ? "4" : "3"} strokeLinecap="round" />
              ))}
              {[960, 990, 1020, 1060, 1100, 1140, 1180, 1220].map((x, i) => (
                <line key={`gr${i}`} x1={x} y1="300" x2={x + (i % 2 === 0 ? -5 : 8)} y2={252 + Math.round(i * 1.8)} stroke={i % 3 === 0 ? "#3d7a1e" : i % 3 === 1 ? "#2d5a10" : "#4a8a28"} strokeWidth={i % 2 === 0 ? "4" : "3"} strokeLinecap="round" />
              ))}
              <line x1="530" y1="300" x2="525" y2="268" stroke="#4a8a28" strokeWidth="5" strokeLinecap="round" />
              <line x1="550" y1="298" x2="558" y2="262" stroke="#3d7a1e" strokeWidth="4" strokeLinecap="round" />
              <line x1="900" y1="298" x2="895" y2="262" stroke="#3d7a1e" strokeWidth="4" strokeLinecap="round" />
              <line x1="920" y1="300" x2="928" y2="266" stroke="#4a8a28" strokeWidth="5" strokeLinecap="round" />
              <rect x="0" y="350" width="1440" height="150" fill="#5a3a1e" />
              <rect x="0" y="400" width="1440" height="100" fill="#4a2c14" />
              <ellipse cx="300" cy="420" rx="30" ry="15" fill="#7a7a7a" opacity="0.3" />
              <ellipse cx="1100" cy="380" rx="20" ry="12" fill="#888" opacity="0.2" />
            </svg>
          </div>

          {/* Çıkış label */}


          {/* Karınca izi */}
          <motion.img src="/ants-trail.jpg" alt="Karınca izi" initial={{ opacity: 0 }} whileInView={{ opacity: 0.15 }} viewport={{ once: true }}
            className="absolute bottom-[30%] left-1/2 -translate-x-1/2 h-[45%] object-contain pointer-events-none mix-blend-multiply"
          />

          {/* ═══ YÜZEY BUBBLE'LARI — gökyüzü/çim alanında ═══ */}
          <NestBubble
            image="/ants-stone.jpg"
            title="Crematogaster scutellaris"
            latin="Kokteyl Karıncası"
            description="Akdeniz bölgesinde yaygın bir tür. Tehlike anında karın bölümünü yukarı kaldırarak karakteristik 'kokteyl' pozisyonu alırlar."
            tags={["Akdeniz", "Ağaç Kabuğu", "Savunma Pozu"]}
            color="green"
            size="md"
            position="bottom-[55%] left-[8%] md:left-[12%]"
            delay={0.2}
          />
          <NestBubble
            image="/ant-leaf.jpg"
            title="Formica rufa"
            latin="Kırmızı Orman Karıncası"
            description="Devasa tepecik yuvaları inşa eden orman karıncaları. Formik asit püskürterek kendilerini savunurlar. Pek çok ülkede koruma altındadır."
            tags={["Orman", "Tepecik Yuva", "Formik Asit"]}
            color="green"
            size="lg"
            position="bottom-[48%] right-[10%] md:right-[15%]"
            delay={0.4}
          />
          <NestBubble
            image="/ants-communicate.jpg"
            title="Messor structor"
            latin="Hasat Karıncası"
            description="Tohum toplayan ve depolayan türler. Güçlü çeneleriyle tohumları kırıp içindeki nişastayı tüketirler. Tarımın ilk mucitleri."
            tags={["Tohum", "Hasat", "Polimorfik"]}
            color="green"
            size="sm"
            position="bottom-[60%] left-[35%] md:left-[38%]"
            delay={0.6}
          />
          <NestBubble
            image="/ant-solo.jpg"
            title="Camponotus"
            latin="Marangoz Karınca"
            description="Dünyanın en büyük karınca cinslerinden biri. Ahşapta yuva yaparlar. Polimorfik yapıları sayesinde major ve minor işçiler bulunur."
            tags={["Büyük Tür", "Ahşap Yuva", "Polimorfik"]}
            color="green"
            size="md"
            position="bottom-[42%] right-[32%] md:right-[35%]"
            delay={0.3}
          />
        </div>
      </div>

      {/* ════════════════════════════════════════════ */}
      {/*  YER ALTI — Formikaryum Kesiti               */}
      {/* ════════════════════════════════════════════ */}
      <div className="relative">
        {/* Toprak dokusu arka plan */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 2px 2px at 20% 30%, rgba(160,120,60,0.08) 50%, transparent 50%),
              radial-gradient(ellipse 3px 2px at 70% 15%, rgba(140,100,50,0.06) 50%, transparent 50%),
              radial-gradient(ellipse 2px 3px at 40% 75%, rgba(120,90,40,0.07) 50%, transparent 50%),
              radial-gradient(ellipse 1px 1px at 85% 60%, rgba(180,140,80,0.05) 50%, transparent 50%)
            `,
            backgroundSize: "80px 60px, 120px 90px, 95px 70px, 60px 45px",
          }}
        />

        {/* Tünel sistemi SVG — formikaryum kesiti */}
        <TunnelSystem />

        {/* ── Giriş yazısı ── */}


        {/* ── Bubble alanı — tünellerin üstünde yayılmış ── */}
        {/* ── Yeraltı Bubble alanı — küçültülmüş ── */}
        <div className="relative min-h-[400px] md:min-h-[500px] max-w-6xl mx-auto">

          {/* Derinlik göstergesi */}
          <div className="absolute left-2 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-amber-700/20 via-amber-800/15 to-amber-900/10 z-10" />
          {[
            { depth: "-30cm", top: "5%" },
            { depth: "-80cm", top: "25%" },
            { depth: "-1.5m", top: "50%" },
            { depth: "-3m", top: "78%" },
          ].map((d) => (
            <div key={d.depth} className="absolute left-2 md:left-6 z-10" style={{ top: d.top }}>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-700/30" />
                <span className="text-amber-500/25 text-[10px] font-mono">{d.depth}</span>
              </div>
            </div>
          ))}

          {/* ═══ ASKER BÖLGESİ ═══ */}
          <NestBubble
            image="/ant-macro.jpg"
            title="Asker Karınca"
            latin="Major Worker"
            description="Koloninin ilk savunma hattı. Güçlü çeneleri ve büyük kafalarıyla yuvayı istilacılara karşı korurlar. Normal işçilerin 3-4 katı büyüklüğe ulaşabilirler."
            tags={["Savunma", "Büyük Çene", "Major Kast"]}
            color="red"
            size="lg"
            position="top-[5%] left-[12%] md:left-[15%]"
            delay={0.1}
          />


          {/* ═══ İŞÇİ BÖLGESİ ═══ */}
          <NestBubble
            image="/ant-colony-work.jpg"
            title="İşçi Karıncalar"
            latin="Minor Workers"
            description="Koloninin bel kemiği. Yiyecek toplar, tüneller kazar, larvaları besler. Kendi ağırlıklarının 50 katı yük taşıyabilirler. Koloni nüfusunun %95'ini oluştururlar."
            tags={["Yiyecek", "Tünel Kazma", "Bakım"]}
            color="amber"
            size="lg"
            position="top-[22%] right-[15%] md:right-[20%]"
            delay={0.1}
          />



          <NestBubble
            image="/ants-ground.jpg"
            title="Yiyecek Deposu"
            latin="Food Storage Chamber"
            description="Tohumlar özel depolama odalarında saklanır. Bu odalar kuru tutulur ve tohumların çimlenmesi engellenir."
            tags={["Depo", "Tohum", "Stok"]}
            color="amber"
            size="lg"
            position="top-[60%] right-[15%] md:right-[18%]"
            delay={0.3}
          />
        </div>

        {/* ═══════════════════════════════════════ */}
        {/*  KRALİÇE ODASI — 3D Model section       */}
        {/* ═══════════════════════════════════════ */}
        <div className="relative max-w-5xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1 }}
          >
            {/* Oda çerçevesi - Visual styles removed */}
            <div className="relative p-4 md:p-8">

              {/* Başlık */}


              {/* 3D Model Viewer - Visual styles removed */}
              <div className="relative z-10 flex flex-col items-center">
                {/* Yumurta süslemeleri — 3D modelin etrafında */}
                <div className="relative w-full">
                  {/* Sol yumurta grubu */}
                  <div className="absolute top-8 left-4 md:left-8 flex flex-wrap gap-1 w-16 z-20">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <motion.div
                        key={`egg-tl-${i}`}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 3, delay: i * 0.2 }}
                        className="w-2.5 h-3.5 bg-amber-100/50 rounded-full"
                      />
                    ))}
                  </div>

                  {/* Sağ yumurta grubu */}
                  <div className="absolute top-12 right-4 md:right-8 flex flex-wrap gap-1 w-14 z-20">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <motion.div
                        key={`egg-tr-${i}`}
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.3 }}
                        className="w-2 h-3 bg-amber-50/40 rounded-full"
                      />
                    ))}
                  </div>

                  {/* Sol alt larva grubu */}
                  <div className="absolute bottom-16 left-6 md:left-12 flex flex-wrap gap-1.5 w-20 z-20">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <motion.div
                        key={`larva-l-${i}`}
                        animate={{ rotate: [-3, 3, -3] }}
                        transition={{ repeat: Infinity, duration: 2, delay: i * 0.25 }}
                        className="w-3 h-5 bg-amber-100/30 rounded-full"
                        style={{ borderRadius: "40% 40% 50% 50%" }}
                      />
                    ))}
                  </div>

                  {/* Sağ alt yumurta grubu */}
                  <div className="absolute bottom-12 right-6 md:right-10 flex flex-wrap gap-1 w-16 z-20">
                    {Array.from({ length: 7 }).map((_, i) => (
                      <motion.div
                        key={`egg-br-${i}`}
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{ repeat: Infinity, duration: 3.5, delay: i * 0.15 }}
                        className="w-2 h-3 bg-amber-100/45 rounded-full"
                      />
                    ))}
                  </div>

                  {/* Ant Eggs Bubble */}
                  <NestBubble
                    image="/ant-eggs.jpg"
                    title="Yumurtalar"
                    latin="Eggs"
                    description="Kraliçenin bıraktığı yumurtalar. Koloninin geleceği burada başlar."
                    tags={["Yumurta", "Gelecek"]}
                    color="amber"
                    size="lg"
                    position="top-[-20%] left-[10%]"
                    delay={0.2}
                  />

                  {/* Queen Ant Image Viewer */}
                  <div className="relative w-full aspect-[16/10] md:aspect-[16/9] flex flex-col items-center justify-center">
                    <motion.h3
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-amber-100/90 text-2xl font-bold mb-4 tracking-wider"
                    >
                      KRALİÇE
                    </motion.h3>
                    <motion.img
                      src="/queen-ant.png"
                      alt="Kraliçe Karınca"
                      className="w-full h-full object-contain drop-shadow-2xl"
                      initial={{ scale: 0.9, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.8 }}
                    />
                  </div>


                </div>
              </div>

              {/* Bilgi */}
              <div className="text-center mt-8 relative z-10">
                <p className="text-amber-200/40 text-sm leading-relaxed max-w-md mx-auto mb-6">
                  Tüm koloninin annesi. Günde binlerce yumurta bırakır ve 25 yıla kadar yaşayabilir.
                  Etrafında sürekli bakıcı işçiler bulunur.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <span className="px-4 py-2 bg-amber-700/15 text-amber-200/50 rounded-lg text-xs border border-amber-700/10">25 Yıl Ömür</span>
                  <span className="px-4 py-2 bg-amber-700/15 text-amber-200/50 rounded-lg text-xs border border-amber-700/10">Günde 1000+ Yumurta</span>
                  <span className="px-4 py-2 bg-amber-700/15 text-amber-200/50 rounded-lg text-xs border border-amber-700/10">Tek Kraliçe</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Alt geçiş */}
          <div className="mt-12 text-center">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              <p className="text-amber-200/15 text-xs uppercase tracking-[0.3em]">Yuvanın derinliklerinden yüzeye dönüyorsun...</p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="h-32 bg-gradient-to-b from-transparent to-[#0a0a0a]" />
    </motion.section>
  );
}

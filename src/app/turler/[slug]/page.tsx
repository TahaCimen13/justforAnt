"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

const speciesData: Record<string, {
  name: string;
  commonName: string;
  family: string;
  subfamily: string;
  size: string;
  habitat: string;
  diet: string;
  colonySize: string;
  queenLifespan: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
}> = {
  camponotus: {
    name: "Camponotus",
    commonName: "Marangoz Karınca",
    family: "Formicidae",
    subfamily: "Formicinae",
    size: "6-18mm",
    habitat: "Ormanlar, bahçeler, ahşap yapılar",
    diet: "Böcek kalıntıları, bal özü, şekerli sıvılar",
    colonySize: "3,000 - 100,000",
    queenLifespan: "15-25 yıl",
    description: "Dünyanın en büyük karınca cinslerinden biri.",
    longDescription: "Camponotus cinsi, dünya genelinde 1.000'den fazla tür içeren dev bir karınca cinsidir. Marangoz karıncaları olarak bilinirler çünkü yuvalarını ahşap içinde oyarak inşa ederler. Termitlerden farklı olarak ahşabı yemezler, sadece oyarlar. Polimorfik yapıları sayesinde koloni içinde major ve minor işçiler bulunur. Gece aktif türlerdir ve bal özü, böcek kalıntıları ile beslenirler. Bazı türleri repletes (bal deposu) bireyler içerir.",
    image: "/ants/camponotus1.jpg",
    gallery: [
      "/ants/camponotus1.jpg",
      "/ants/camponotus2.jpg",
      "/ants/camponotus3.jpg",
    ],
  },
  solenopsis: {
    name: "Solenopsis invicta",
    commonName: "Ateş Karıncası",
    family: "Formicidae",
    subfamily: "Myrmicinae",
    size: "2-6mm",
    habitat: "Açık alanlar, çayırlar, tarım arazileri",
    diet: "Böcekler, tohumlar, tatlı sıvılar",
    colonySize: "100,000 - 500,000",
    queenLifespan: "6-7 yıl",
    description: "Agresif türleriyle ünlü ateş karıncaları.",
    longDescription: "Solenopsis invicta, Güney Amerika kökenli olup dünya genelinde invazif bir tür haline gelmiştir. Sokmalarıyla ünlü olan bu karıncalar, solenopsin adlı bir alkaloid zehir üretirler. Çok kraliçeli koloniler kurabilirler ve bir koloni yüzbinlerce bireye ulaşabilir. Sel sırasında birbirine tutunarak sal oluşturma yetenekleri ile bilinirler.",
    image: "/ants/Solenopsis1.jpeg",
    gallery: [
      "/ants/Solenopsis1.jpeg",
      "/ants/Solenopsis2.jpg",
      "/ants/Solenopsis3.jpg",
    ],
  },
  messor: {
    name: "Messor structor",
    commonName: "Hasat Karıncası",
    family: "Formicidae",
    subfamily: "Myrmicinae",
    size: "4-12mm",
    habitat: "Kurak step alanları, Akdeniz iklimleri",
    diet: "Tohumlar, tahıllar",
    colonySize: "5,000 - 50,000",
    queenLifespan: "15-20 yıl",
    description: "Tohum toplayan ve depolayan türler.",
    longDescription: "Messor structor, Akdeniz havzası ve Orta Asya'da yaygın bir hasat karıncası türüdür. Granivordurlar - yani ağırlıklı olarak tohumlarla beslenirler. Güçlü çeneleriyle tohumları kırıp içindeki nişastayı tüketirler. Yeraltı yuvalarında özel depolama odaları bulunur. Polimorfik yapıları ile major işçiler tohum kırma, minor işçiler ise taşıma görevini üstlenir.",
    image: "/ants/Messor1.jpg",
    gallery: [
      "/ants/Messor1.jpg",
      "/ants/Messor2.jpg",
      "/ants/Messor3.jpg",
    ],
  },
  formica: {
    name: "Formica rufa",
    commonName: "Kırmızı Orman Karıncası",
    family: "Formicidae",
    subfamily: "Formicinae",
    size: "5-9mm",
    habitat: "Yaprak döken ve iğne yapraklı ormanlar",
    diet: "Böcekler, bal özü, reçine",
    colonySize: "100,000 - 400,000",
    queenLifespan: "10-15 yıl",
    description: "Devasa tepecik yuvaları inşa eden orman karıncaları.",
    longDescription: "Formica rufa, Avrupa ormanlarının en önemli karınca türlerinden biridir. İğne yaprak ve dal parçalarından devasa tepecik yuvalar inşa ederler - bu yuvalar 2 metreye kadar yükselebilir. Formik asit püskürterek kendilerini savunurlar. Orman ekosisteminde pest kontrolü sağlayarak önemli bir ekolojik rol üstlenirler. Pek çok Avrupa ülkesinde koruma altındadırlar.",
    image: "/ants/Formica1.jpeg",
    gallery: [
      "/ants/Formica1.jpeg",
      "/ants/Formica2.jpeg",
      "/ants/Formica3.jpeg",
      "/ants/Formica4.jpg",
      "/ants/Formica5.jpg",
    ],
  },
  atta: {
    name: "Atta cephalotes",
    commonName: "Yaprak Kesici Karınca",
    family: "Formicidae",
    subfamily: "Myrmicinae",
    size: "2-14mm",
    habitat: "Neotropik ormanlar, Orta ve Güney Amerika",
    diet: "Mantar (yapraklardan yetiştirilen)",
    colonySize: "1,000,000 - 8,000,000",
    queenLifespan: "15-20 yıl",
    description: "Yaprakları keserek mantar bahçeleri yetiştiren karıncalar.",
    longDescription: "Atta cephalotes, doğanın en sofistike çiftçileridir. Yaprakları keserek yuvalarına taşır ve bu yaprak parçaları üzerinde Leucoagaricus gongylophorus mantarını yetiştirirler. Koloni içinde en az 4 farklı kast bulunur: minim, minor, media ve major işçiler. Her kast farklı görevler üstlenir. Bir koloni günde tonlarca yaprak işleyebilir. 50 milyon yıldır mantar tarımı yapmaktadırlar.",
    image: "/ants/Atta1.jpg",
    gallery: [
      "/ants/Atta1.jpg",
      "/ants/Atta2.jpg",
      "/ants/Atta3.jpg",
    ],
  },
  lasius: {
    name: "Lasius niger",
    commonName: "Bahçe Karıncası",
    family: "Formicidae",
    subfamily: "Formicinae",
    size: "3-5mm",
    habitat: "Bahçeler, parklar, şehir alanları",
    diet: "Bal özü, küçük böcekler, tatlı sıvılar",
    colonySize: "5,000 - 15,000",
    queenLifespan: "15-30 yıl",
    description: "Avrupa'nın en yaygın karınca türü.",
    longDescription: "Lasius niger, muhtemelen Avrupa'da en sık karşılaşılan karınca türüdür. Bahçelerde, kaldırım taşları altında ve evlerin yakınında kolayca bulunabilirler. Yaprak bitleri ile mutualistik ilişkileri ünlüdür - yaprak bitlerini koruyarak ürettikleri bal özünü toplarlar. Kraliçeleri 28-29 yıl yaşayabilir ki bu karıncalar arasında rekor düzeydir. Yaz aylarındaki uçuş günlerinde kanatlı bireyler toplu olarak yuvadan çıkarlar.",
    image: "/ants/Lasius1.jpeg",
    gallery: [
      "/ants/Lasius1.jpeg",
      "/ants/Lasius2.jpeg",
      "/ants/Lasius3.jpg",
    ],
  },
  pheidole: {
    name: "Pheidole megacephala",
    commonName: "Büyükbaş Karınca",
    family: "Formicidae",
    subfamily: "Myrmicinae",
    size: "2-4mm",
    habitat: "Tropikal ve subtropikal bölgeler",
    diet: "Böcekler, tatlı sıvılar, tohumlar",
    colonySize: "10,000 - 100,000",
    queenLifespan: "5-10 yıl",
    description: "Orantısız büyük kafalı asker kastıyla bilinen küçük ama etkili türler.",
    longDescription: "Pheidole megacephala, dünyanın en yaygın karınca cinslerinden biri olan Pheidole'ye aittir. dimorfiktirler, yani işçiler iki belirgin kasttan oluşur: küçük kafalı minor işçiler ve devasa kafalı major (asker) işçiler. Askerlerin büyük kafaları, sert tohumları kırmak ve yuvayı savunmak için güçlü kaslarla doludur. İnvazif bir türdür ve yerel karınca popülasyonlarını domine edebilir.",
    image: "/ants/Pheidole1.jpg",
    gallery: [
      "/ants/Pheidole1.jpg",
      "/ants/Pheidole2.jpg",
      "/ants/Pheidole3.jpg",
    ],
  },
  paraponera: {
    name: "Paraponera clavata",
    commonName: "Kurşun Karınca",
    family: "Formicidae",
    subfamily: "Paraponerinae",
    size: "18-30mm",
    habitat: "Neotropik yağmur ormanları",
    diet: "Nektar, küçük eklem bacaklılar",
    colonySize: "1,000 - 3,000",
    queenLifespan: "10-20 yıl",
    description: "Dünyanın en acı veren karınca sokmasına sahip tür. Schmidt Acı İndeksi: 4+.",
    longDescription: "Paraponera clavata, veya Kurşun Karınca, adını sokmasının yarattığı acıdan alır - kurbanlar bunu vurulmaya benzetir. Schmidt Acı İndeksi'nde en yüksek puanı (4+) alan böcektir. Orta ve Güney Amerika yağmur ormanlarında yaşarlar. Büyük boyutlarına rağmen nispeten küçük koloniler kurarlar. Yerliler tarafından inisiyasyon törenlerinde kullanılırlar.",
    image: "/ants/Paraponera1.jpg",
    gallery: [
      "/ants/Paraponera1.jpg",
      "/ants/Paraponera2.jpg",
      "/ants/Paraponera3.jpg",
    ],
  },
};

export default function SpeciesDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const species = speciesData[slug];

  if (!species) {
    return (
      <main className="pt-32 pb-16 px-6 min-h-screen bg-[#0a0a0a] text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Tür bulunamadı</h1>
        <Link href="/turler" className="text-red-400 hover:text-red-300">
          ← Türler sayfasına dön
        </Link>
      </main>
    );
  }

  return (
    <main className="pt-20 min-h-screen bg-[#0a0a0a]">
      {/* Hero Image */}
      <div className="relative h-[50vh] w-full overflow-hidden">
        <img
          src={species.image}
          alt={species.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        <div className="absolute bottom-8 left-0 right-0 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href="/turler"
                className="text-red-400 text-sm mb-4 inline-block hover:text-red-300"
              >
                ← Türler
              </Link>
              <h1 className="text-4xl md:text-6xl font-bold text-white italic mb-2">
                {species.name}
              </h1>
              <p className="text-gray-400 text-lg">{species.commonName}</p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Info Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: "Aile", value: species.family },
            { label: "Alt Aile", value: species.subfamily },
            { label: "Boyut", value: species.size },
            { label: "Koloni Büyüklüğü", value: species.colonySize },
            { label: "Habitat", value: species.habitat },
            { label: "Beslenme", value: species.diet },
            { label: "Kraliçe Ömrü", value: species.queenLifespan },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4"
            >
              <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                {item.label}
              </div>
              <div className="text-white text-sm font-medium">{item.value}</div>
            </div>
          ))}
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Hakkında</h2>
          <p className="text-gray-400 leading-relaxed text-lg">
            {species.longDescription}
          </p>
        </motion.div>

        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4">Galeri</h2>
          <div className="grid grid-cols-3 gap-4">
            {species.gallery.map((img, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden border border-[#2a2a2a] aspect-square"
              >
                <img
                  src={img}
                  alt={`${species.name} ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}

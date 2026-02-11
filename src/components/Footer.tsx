import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-red-500/30">
                <img
                  src="/ant-topview.jpg"
                  alt="justforAnt Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xl font-bold tracking-wider">
                <span className="text-gradient">justfor</span>
                <span className="text-white">Ant</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Karıncaların büyüleyici dünyasını keşfedin. Koloni yaşamı, tür
              tanıtımları ve ant keeping vlogları.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">
              Sayfalar
            </h4>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-gray-500 hover:text-red-400 text-sm transition-colors">Ana Sayfa</Link>
              <Link href="/turler" className="text-gray-500 hover:text-red-400 text-sm transition-colors">Türler</Link>
              <Link href="/vlog" className="text-gray-500 hover:text-red-400 text-sm transition-colors">Vlog</Link>
            </div>
          </div>

          {/* Species */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">
              Popüler Türler
            </h4>
            <div className="flex flex-col gap-2">
              <Link href="/turler/camponotus" className="text-gray-500 hover:text-red-400 text-sm transition-colors italic">Camponotus</Link>
              <Link href="/turler/messor" className="text-gray-500 hover:text-red-400 text-sm transition-colors italic">Messor structor</Link>
              <Link href="/turler/solenopsis" className="text-gray-500 hover:text-red-400 text-sm transition-colors italic">Solenopsis</Link>
              <Link href="/turler/formica" className="text-gray-500 hover:text-red-400 text-sm transition-colors italic">Formica rufa</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">
              İletişim
            </h4>
            <div className="flex flex-col gap-2 text-gray-500 text-sm">
              <span>info@justforant.com</span>
              <div className="flex gap-4 mt-2">
                <a href="#" className="hover:text-red-400 transition-colors" aria-label="YouTube">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z" /></svg>
                </a>
                <a href="#" className="hover:text-red-400 transition-colors" aria-label="Instagram">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4a3.9 3.9 0 01-1.4-.9 3.9 3.9 0 01-.9-1.4c-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2M12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.2 1.4C1.3 2.6.9 3.3.6 4.1.3 4.9.1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c0 1.3.2 2.2.5 3 .3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.7.5 3 .5C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c1.3 0 2.2-.2 3-.5.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.7.5-3 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c0-1.3-.2-2.2-.5-3-.3-.8-.7-1.5-1.4-2.2A6.2 6.2 0 0019.9.6c-.8-.3-1.7-.5-3-.5C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 100 12.4 6.2 6.2 0 000-12.4zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-10.8a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8z" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1a1a1a] mt-12 pt-8 text-center text-gray-600 text-xs">
          &copy; {new Date().getFullYear()} justforAnt. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}

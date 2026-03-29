import { galleryEmojis } from '../../data/mockData'
import { Camera, Box, Scan } from 'lucide-react'

const Gallery = () => {
  return (
    <section id="galeri" className="relative py-24 bg-[#050505] border-b border-white/5 overflow-hidden">
      {/* Background Decor: Vertical Lines */}
      <div className="absolute inset-y-0 left-1/4 w-px bg-white/5" />
      <div className="absolute inset-y-0 left-2/4 w-px bg-white/5" />
      <div className="absolute inset-y-0 left-3/4 w-px bg-white/5" />

      <div className="relative max-w-7xl mx-auto px-6">
        
        {/* Header Section ala Terminal Data */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#FFD700] text-black skew-x-[-15deg]">
              <Camera className="w-8 h-8 skew-x-[15deg]" />
            </div>
            <div>
              <p className="font-mono text-[10px] text-[#FFD700] tracking-[0.4em] uppercase">Visual_Archive // Log</p>
              <h2 className="bebas text-5xl md:text-7xl text-white italic tracking-tighter">
                GALERI <span className="text-[#FFD700]">KEGIATAN</span>
              </h2>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-4 font-mono text-[10px] text-white/30 uppercase border-r border-white/10 pr-6">
            <Scan className="w-4 h-4 text-red-600 animate-pulse" />
            <span>Encrypted_Files: {galleryEmojis.length} Units</span>
          </div>
        </div>

        {/* Grid Galeri dengan Efek Frame Tech */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {galleryEmojis.map((emoji, idx) => (
            <div
              key={idx}
              className="group relative aspect-square overflow-hidden cursor-pointer"
            >
              {/* Outer Frame Corner (F1 Engineering Style) */}
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#FFD700] z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#FFD700] z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />

              {/* Main Container */}
              <div className="w-full h-full bg-[#0A0A0A] border border-white/5 flex items-center justify-center text-6xl transition-all duration-500 group-hover:bg-neutral-900 group-hover:border-[#FFD700]/30 overflow-hidden">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,215,0,0.05)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <span className="relative z-10 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  {emoji}
                </span>

                {/* Overlay Scanlines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.2)_50%)] bg-[size:100%_4px] opacity-20 pointer-events-none" />
                
                {/* Meta Data on Hover */}
                <div className="absolute bottom-2 right-2 font-mono text-[8px] text-[#FFD700] opacity-0 group-hover:opacity-100 transition-all">
                  IMG_{idx + 1024}.RAW
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .bebas { font-family: 'Bebas Neue', sans-serif; }
      `}</style>
    </section>
  )
}

export default Gallery
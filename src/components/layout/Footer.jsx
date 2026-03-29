import { Instagram, Twitter, MessageCircle, Music, Instagram as IGIcon } from 'lucide-react'

const sponsors = [
  {
    name: 'DANA',
    logo: '/public/Dana.png',
  },
  {
    name: 'Infinix',
    logo: '/public/Kingfinix.png',
  },
  {
    name: 'BiznetHome',
    logo: '/public/Biznet.png',
  },
  {
    name: 'TTRacing',
    logo: '/public/TTRacing.png',
  },
  {
    name: 'Mills',
    logo: '/public/Mills.png',
  },
]

const SponsorCarousel = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-black via-[#0A0A0A] to-black py-12 border-t border-[#FFD700]/20">
      {/* Title Area */}
      <div className="text-center mb-10">
        <h3 className="bebas text-2xl md:text-4xl text-[#FFD700] tracking-[0.2em] mb-3 italic">
          OFFICIAL <span className="text-white">PARTNERS</span>
        </h3>
        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#FFD700]/50 to-transparent" />
          <span className="font-mono text-[10px] text-white/30 tracking-[0.4em] uppercase tracking-widest">Supporting The Yellow Hedgehog</span>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#FFD700]/50 to-transparent" />
        </div>
      </div>

      {/* Carousel Track */}
      <div className="relative">
        <div className="flex animate-scroll-infinite">
          {/* Duplicate set for seamless loop */}
          {[...sponsors, ...sponsors].map((sponsor, idx) => (
            <div
              key={`${sponsor.name}-${idx}`}
              className="flex-shrink-0 w-56 mx-6 group"
            >
              <div className="relative h-28 flex items-center justify-center bg-white/[0.02] border border-white/5 rounded-2xl transition-all duration-500 group-hover:bg-white/[0.05] group-hover:border-[#FFD700]/40 group-hover:shadow-[0_0_30px_rgba(255,215,0,0.15)] p-8 overflow-hidden">
                
                {/* Background Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/0 via-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <img
                  src={sponsor.logo}
                  alt={sponsor.name}
                  className="relative max-h-full max-w-full object-contain 
                             filter grayscale brightness-200 opacity-40 
                             group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100 
                             transition-all duration-500 transform group-hover:scale-110"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                
                {/* Fallback Text */}
                <div className="hidden absolute inset-0 items-center justify-center">
                  <span className="bebas text-2xl text-white/20 group-hover:text-[#FFD700] transition-colors uppercase tracking-widest">
                    {sponsor.name}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Gradients Overlay */}
        <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-black to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-black to-transparent pointer-events-none z-10" />
      </div>

      <style jsx>{`
        @keyframes scroll-infinite {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-infinite {
          animation: scroll-infinite 25s linear infinite;
        }
        .animate-scroll-infinite:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}

const Footer = () => {
  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/sonicregbandung', color: 'hover:text-pink-500' },
    { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/sonicregbandung', color: 'hover:text-blue-400' },
    { icon: MessageCircle, label: 'Discord', href: '#', color: 'hover:text-indigo-500' },
    { icon: Music, label: 'TikTok', href: '#', color: 'hover:text-white' },
  ]

  return (
    <footer className="relative bg-gradient-to-b from-[#0A0A0A] to-black border-t-4 border-[#FFD700] mt-16 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjE1LDAsMC4xKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')]" />
      </div>

      {/* Top Animated Border */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FFD700] to-transparent animate-pulse" />

      <div className="relative">
        <SponsorCarousel />

        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            
            {/* 1. About Section */}
            <div className="text-center md:text-left">
              <h3 className="bebas text-4xl text-[#FFD700] mb-6 tracking-widest italic">SONIC <span className="text-white">BANDUNG</span></h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6 font-medium">
                Komunitas resmi fans ONIC Esports regional Bandung. Wadah berkumpulnya para Sonic untuk mendukung Landak Kuning dari Kota Kembang.
              </p>
              <div className="flex items-center gap-3 justify-center md:justify-start bg-white/5 w-fit px-4 py-2 rounded-full border border-white/10">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="font-mono text-[10px] text-white/50 tracking-widest uppercase">500+ Active Members</span>
              </div>
            </div>

            {/* 2. Quick Links */}
            <div className="text-center">
              <h4 className="bebas text-2xl text-[#FFD700] mb-6 tracking-widest">NAVIGATION</h4>
              <ul className="space-y-4">
                {['Jadwal Pertandingan', 'Watch Party', 'Galeri', 'Bergabung'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-white/40 hover:text-white transition-all duration-300 text-sm font-bold uppercase tracking-widest hover:pl-2">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Socials Section */}
            <div className="text-center md:text-right">
              <h4 className="bebas text-2xl text-[#FFD700] mb-6 tracking-widest">CONNECT WITH US</h4>
              <div className="flex justify-center md:justify-end gap-5 mb-8">
                {socialLinks.map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    className={`group relative w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl transition-all duration-300 hover:scale-110 ${color}`}
                  >
                    <Icon className="w-5 h-5 text-white/40 group-hover:text-current transition-colors z-10" />
                    <div className="absolute inset-0 bg-[#FFD700]/10 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
                  </a>
                ))}
              </div>
              <p className="text-white/30 text-[10px] font-mono leading-loose uppercase tracking-[0.2em]">
                Official Region <br/> 
                <span className="text-[#FFD700]">#SonicBandung #OnicEsports</span>
              </p>
            </div>
          </div>

          {/* Bottom Branding */}
          <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-white/20 text-[10px] font-mono uppercase tracking-[0.3em]">
              &copy; {new Date().getFullYear()} Sonic Bandung Community // Unit_022
            </p>
            <div className="bebas text-2xl text-[#FFD700] tracking-[0.2em] flex items-center gap-4">
              <span className="opacity-50">#RACINGTOVICTORY</span>
              <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
              <span className="text-white opacity-80">GO ONIC!</span>
            </div>
          </div>
        </div>
      </div>

      {/* Aesthetic Accents */}
      <div className="absolute bottom-0 left-0 w-48 h-1 bg-gradient-to-r from-[#FFD700] to-transparent opacity-20" />
      <div className="absolute bottom-0 right-0 w-48 h-1 bg-gradient-to-l from-[#FFD700] to-transparent opacity-20" />
    </footer>
  )
}

export default Footer
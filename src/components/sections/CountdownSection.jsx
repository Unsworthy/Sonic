import React from 'react'
import { useCountdown } from '../../hooks/useCountdown'
import { useMPLSchedule } from '../../hooks/useMPLSchedule'
import { Timer, Radio, AlertTriangle, Clock } from 'lucide-react'

const CountdownBox = ({ label, value }) => (
  <div className="relative flex flex-col items-center group">
    <div className="absolute inset-0 bg-neutral-900 border-l-2 border-[#FFD700] skew-x-[-10deg] transition-all group-hover:bg-neutral-800" />
    <div className="relative px-6 py-4 flex flex-col items-center z-10">
      <span className="text-4xl md:text-6xl font-black text-white italic tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] bebas">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-[10px] font-mono font-bold text-[#FFD700] tracking-[0.3em] uppercase mt-1">
        {label}
      </span>
    </div>
    <div className="absolute top-0 right-0 w-2 h-2 bg-[#FFD700] opacity-20 skew-x-[-10deg]" />
  </div>
)

const TeamLogo = ({ src, name, side = 'left', className = '' }) => {
  const isOnic = name?.toLowerCase().includes('onic');

  return (
    <div className={`relative flex flex-col gap-4 ${side === 'left' ? 'items-center md:items-end md:text-right' : 'items-center md:items-start md:text-left'} ${className}`}>
      <div className="relative">
        {/* GLOW DYNAMIC: Putih buat ONIC biar ga ilang di item */}
        <div className={`absolute inset-0 blur-3xl scale-150 animate-pulse transition-colors duration-700 ${isOnic ? 'bg-white/10' : 'bg-[#FFD700]/20'}`} />
        
        <div className="relative p-1 bg-gradient-to-b from-white/20 to-transparent skew-x-[-5deg]">
          <div className="bg-[#050505] p-4 md:p-6 border border-white/10 relative overflow-hidden">
            {/* RADIAL HIGHLIGHT ONIC */}
            {isOnic && (
              <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.15)_0%,transparent_70%)]" />
            )}

            {src ? (
              <img 
                src={src} 
                alt={name} 
                className={`w-20 h-20 md:w-32 md:h-32 object-contain transition-all duration-500 ${
                  isOnic 
                    ? 'brightness-125 drop-shadow-[0_0_15px_rgba(255,255,255,0.7)]' 
                    : 'brightness-110 drop-shadow-[0_0_20px_rgba(255,215,0,0.2)]'
                }`}
                onError={e => { e.target.style.display = 'none' }} 
              />
            ) : (
              <div className="w-20 h-20 md:w-32 md:h-32 flex items-center justify-center text-3xl font-black text-white/20 bebas italic">
                {name?.slice(0, 3)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* TEXT ALIGNMENT & SKEW FIX */}
      <span className="bebas text-4xl md:text-6xl text-white italic tracking-widest uppercase drop-shadow-lg inline-block skew-x-[-5deg]">
        {name}
      </span>
    </div>
  )
}

const CountdownSection = () => {
  const { matches, loading, source } = useMPLSchedule()
  const now = new Date()

  const upcoming = matches.filter(m => !m.finished && m.dateObj && new Date(m.dateObj) > now)
  const nextMatch = upcoming[0] ?? matches[0] ?? null
  const countdown = useCountdown(nextMatch?.dateObj ? new Date(nextMatch.dateObj) : null)

  const isRoyalDerby = nextMatch && (
    (nextMatch.team1?.toLowerCase().includes('onic') && nextMatch.team2?.toLowerCase().includes('rrq')) ||
    (nextMatch.team1?.toLowerCase().includes('rrq') && nextMatch.team2?.toLowerCase().includes('onic'))
  )

  const items = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Mins', value: countdown.minutes },
    { label: 'Secs', value: countdown.seconds },
  ]

  if (loading || !nextMatch) {
    return (
      <section className="py-24 bg-[#050505] text-center border-y border-white/5">
        <span className="bebas text-2xl text-white/20 italic tracking-[0.5em]">INITIALIZING...</span>
      </section>
    )
  }

  return (
    <section className="relative py-24 bg-[#050505] overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:32px_32px]" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-16 border-b border-white/10 pb-4 text-[10px] font-mono text-white/40 tracking-[0.3em] uppercase">
          <div className="flex items-center gap-3">
            <Radio className="w-4 h-4 text-red-600 animate-pulse" />
            <span>Race Control // Status: <span className="text-white">Live Monitoring</span></span>
          </div>
          <div className="hidden md:flex gap-6 italic">
             <span>SOURCE: {source?.toUpperCase()}</span>
          </div>
        </div>

        {isRoyalDerby && (
          <div className="flex justify-center mb-16 animate-pulse">
            <div className="relative px-12 py-3 skew-x-[-15deg] bg-red-600 border-2 border-[#FFD700] shadow-[0_0_40px_rgba(220,20,60,0.3)]">
              <div className="flex items-center gap-4 skew-x-[15deg]">
                <AlertTriangle className="w-6 h-6 text-[#FFD700]" />
                <span className="bebas text-3xl text-white tracking-[0.2em]">ROYAL DERBY DETECTED</span>
              </div>
            </div>
          </div>
        )}

        {/* --- MAIN VERSUS ENGINE --- */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 mb-20 relative">
          <TeamLogo 
            src={nextMatch.logo1} 
            name={nextMatch.team1} 
            side="left" 
            className="lg:translate-x-12" // Geser biar ga numpuk teks
          />
          
          <div className="flex flex-col items-center z-20">
            <div className="relative py-4">
               <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#FFD700] to-transparent" />
               <div className="relative bg-[#050505] px-8 py-3 border border-white/10 skew-x-[-15deg]">
                 <span className="bebas text-7xl md:text-9xl text-[#FFD700] italic skew-x-[15deg] drop-shadow-[0_0_25px_rgba(255,215,0,0.4)]">VS</span>
               </div>
            </div>
            <div className="mt-6 bg-white/5 px-4 py-1 skew-x-[-10deg] border border-white/10 text-[10px] font-mono text-[#FFD700] font-bold uppercase tracking-widest">
               {nextMatch.tournament || 'MPL ID SEASON 13'}
            </div>
          </div>

          <TeamLogo 
            src={nextMatch.logo2} 
            name={nextMatch.team2} 
            side="right" 
            className="lg:-translate-x-12" // Geser biar seimbang
          />
        </div>

        <div className="flex flex-col items-center">
           <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-16">
             {items.map(item => <CountdownBox key={item.label} {...item} />)}
           </div>

           <div className="w-full max-w-3xl p-1 bg-gradient-to-r from-transparent via-white/10 to-transparent">
             <div className="bg-[#020202] p-6 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/5 shadow-2xl">
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-neutral-900 border border-[#FFD700]/30 skew-x-[-10deg]">
                    <Clock className="w-6 h-6 text-[#FFD700] skew-x-[10deg]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em] mb-1">Grid Start Time</p>
                    <p className="text-xl font-black text-white italic tracking-wider">{nextMatch.time}</p>
                  </div>
                </div>
                <div className={`px-4 py-2 text-[10px] font-black border skew-x-[-10deg] ${source === 'live' ? 'border-green-500 text-green-500' : 'border-blue-500 text-blue-500'}`}>
                   <span className="inline-block skew-x-[10deg]">{source.toUpperCase()}_FEED_ACTIVE</span>
                </div>
             </div>
           </div>
        </div>
      </div>

      <style jsx>{` .bebas { font-family: 'Bebas Neue', sans-serif; } `}</style>
    </section>
  )
}

export default CountdownSection
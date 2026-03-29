import React from 'react'
import { Trophy, RefreshCw, Wifi, WifiOff, Database, Clock, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Zap } from 'lucide-react'
import { useMPLSchedule } from '../../hooks/useMPLSchedule'

const sourceConfig = {
  live: { label: 'LIVE TELEMETRY', color: 'bg-green-500', icon: Wifi },
  cache: { label: 'CACHED DATA', color: 'bg-blue-500', icon: Database },
  fallback: { label: 'MANUAL MODE', color: 'bg-red-600', icon: WifiOff },
  loading: { label: 'SYNCING...', color: 'bg-gray-500', icon: RefreshCw },
}

const TeamLogo = ({ src, name, size = 'md' }) => {
  const sz = size === 'lg' ? 'w-12 h-12 md:w-16 md:h-16' : 'w-8 h-8 md:w-10 md:h-10'
  return src ? (
    <img src={src} alt={name} className={`${sz} object-contain brightness-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]`}
      onError={e => { e.target.style.display = 'none' }} />
  ) : (
    <div className={`${sz} rounded-sm bg-neutral-800 border border-white/10 flex items-center justify-center text-[10px] font-bold text-white/30 italic`}>
      {name?.slice(0, 3).toUpperCase()}
    </div>
  )
}

const MatchCard = ({ match }) => {
  const isFinished = match.finished
  const isVictory = isFinished && match.onicWon
  const isDefeat = isFinished && match.onicWon === false

  return (
    <div className={`relative group transition-all duration-300 ${isVictory ? 'hover:-translate-y-1' : ''}`}>
      {/* Outer Border Skewed */}
      <div className={`absolute inset-0 bg-neutral-900/50 skew-x-[-3deg] border-l-4 transition-all duration-500 ${
        isVictory ? 'border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.2)]' :
        isDefeat  ? 'border-red-500' :
        'border-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.1)]'
      }`} />

      <div className="relative p-5 z-10">
        {/* Header Stats */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-white/30 tracking-widest uppercase">Division // {match.division || 'PRO'}</span>
            <span className="text-[9px] font-bold text-[#FFD700] italic uppercase">{match.tournament?.split(' ').slice(0,2).join(' ')}</span>
          </div>
          {isFinished ? (
            <div className={`px-3 py-1 skew-x-[-15deg] text-[10px] font-black italic border ${
              isVictory ? 'bg-green-500 border-green-400 text-black' : 
              isDefeat ? 'bg-red-600 border-red-500 text-white' : 'bg-neutral-800 text-white/50'
            }`}>
              <span className="inline-block skew-x-[15deg]">{isVictory ? 'P1 // VICTORY' : 'P2 // FINISHED'}</span>
            </div>
          ) : (
             <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD700] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFD700]"></span>
                </span>
                <span className="text-[10px] font-mono text-[#FFD700] animate-pulse">UPCOMING</span>
             </div>
          )}
        </div>

        {/* Versus Core */}
        <div className="flex items-center justify-between gap-4 py-4 border-y border-white/5">
          <div className="flex flex-col items-center gap-3 flex-1">
            <TeamLogo src={match.logo1} name={match.team1} size="lg" />
            <span className="text-[11px] font-black italic text-white tracking-widest uppercase text-center">{match.team1}</span>
          </div>

          <div className="flex flex-col items-center">
            {isFinished ? (
              <div className="flex items-center gap-3 bg-black/60 px-4 py-2 rounded-sm border border-white/10 italic">
                <span className={`text-3xl font-black ${match.score1 > match.score2 ? 'text-green-500' : 'text-white/40'}`}>{match.score1}</span>
                <span className="text-white/20 text-xs">-</span>
                <span className={`text-3xl font-black ${match.score2 > match.score1 ? 'text-green-500' : 'text-white/40'}`}>{match.score2}</span>
              </div>
            ) : (
              <div className="bebas text-4xl text-white/10 italic tracking-tighter">VS</div>
            )}
          </div>

          <div className="flex flex-col items-center gap-3 flex-1">
            <TeamLogo src={match.logo2} name={match.team2} size="lg" />
            <span className="text-[11px] font-black italic text-white tracking-widest uppercase text-center">{match.team2}</span>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white/40 font-mono text-[10px]">
            <Clock className="w-3 h-3 text-[#FFD700]" />
            {match.time}
          </div>
          
          {!isFinished && match.stream ? (
            <a href={match.stream} target="_blank" rel="noopener noreferrer"
              className="px-4 py-1.5 bg-[#FFD700] text-black text-[10px] font-black italic skew-x-[-15deg] hover:bg-white transition-colors">
              <span className="inline-block skew-x-[15deg]">WATCH_LIVE 🏁</span>
            </a>
          ) : (
             <span className="text-[9px] font-mono text-white/20 tracking-tighter">END_OF_SESSION</span>
          )}
        </div>
      </div>
    </div>
  )
}

const SkeletonCard = () => (
  <div className="relative h-[250px] bg-neutral-900/20 skew-x-[-3deg] border border-white/5 animate-pulse overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
  </div>
)

const SectionTitle = ({ children, icon: Icon }) => (
  <div className="flex items-center gap-4 mb-8">
    <div className="bg-[#FFD700] p-2 skew-x-[-15deg]">
      {Icon && <Icon className="w-5 h-5 text-black skew-x-[15deg]" />}
    </div>
    <h3 className="bebas text-3xl text-white tracking-widest italic">{children}</h3>
    <div className="flex-1 h-[1px] bg-gradient-to-r from-white/20 to-transparent" />
  </div>
)

const MatchSchedule = () => {
  const { matches, loading, error, source } = useMPLSchedule()
  const cfg = sourceConfig[source] || sourceConfig.loading
  const SourceIcon = cfg.icon
  const [showAllUpcoming, setShowAllUpcoming] = React.useState(false)

  const recentResults = matches.filter(m => m.finished)
  const upcoming = matches.filter(m => !m.finished)
  const visibleUpcoming = showAllUpcoming ? upcoming : upcoming.slice(0, 3)

  return (
    <section id="jadwal" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Technical BG Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(#FFD700_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.03] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Main Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-2">
               <Zap className="w-4 h-4 text-[#FFD700]" />
               <span className="text-[10px] font-mono text-[#FFD700] tracking-[0.4em] uppercase">Race Calendar // 2026</span>
            </div>
            <h2 className="bebas text-6xl md:text-8xl text-white italic leading-none">
              MATCH <span className="text-[#FFD700]">SCHEDULE</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <div className={`flex items-center gap-3 px-4 py-2 border border-white/10 bg-black/40 skew-x-[-10deg]`}>
              <SourceIcon className={`w-3 h-3 text-[#FFD700] skew-x-[10deg] ${source === 'loading' ? 'animate-spin' : ''}`} />
              <span className="text-[10px] font-black italic text-white skew-x-[10deg] tracking-widest">{cfg.label}</span>
            </div>
            <span className="text-[9px] font-mono text-white/30 uppercase tracking-tighter">System Status: Nominal</span>
          </div>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <>
            {recentResults.length > 0 && (
              <div className="mb-20">
                <SectionTitle icon={Trophy}>LATEST_RESULTS</SectionTitle>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {recentResults.slice(0, 3).map(m => <MatchCard key={m.id} match={m} />)}
                </div>
              </div>
            )}

            <div>
              <SectionTitle icon={Clock}>UPCOMING_SESSIONS</SectionTitle>
              {upcoming.length > 0 ? (
                <>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {visibleUpcoming.map(m => <MatchCard key={m.id} match={m} />)}
                  </div>
                  
                  {upcoming.length > 3 && (
                    <div className="flex justify-center mt-12">
                      <button 
                        onClick={() => setShowAllUpcoming(!showAllUpcoming)}
                        className="group relative px-12 py-4 bg-transparent border border-white/20 text-white font-black italic text-sm skew-x-[-15deg] transition-all hover:border-[#FFD700] hover:text-[#FFD700]"
                      >
                        <span className="relative z-10 inline-block skew-x-[15deg] flex items-center gap-3">
                          {showAllUpcoming ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          {showAllUpcoming ? 'SHOW_LESS' : `VIEW_ALL_SESSIONS (${upcoming.length})`}
                        </span>
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="border border-white/5 bg-neutral-900/20 p-20 text-center skew-x-[-3deg]">
                  <div className="skew-x-[3deg]">
                    <Trophy className="w-12 h-12 mx-auto mb-4 text-white/10" />
                    <p className="bebas text-2xl text-white/20 italic tracking-widest">No active sessions found in calendar</p>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default MatchSchedule
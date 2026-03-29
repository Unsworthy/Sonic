import { useState } from 'react'
import { 
  Settings, 
  Tv, 
  Calendar, 
  Image as ImageIcon, 
  PlusCircle, 
  Upload, 
  Clock, 
  MapPin,
  Activity,
  Lock,
  ShieldAlert,
  ChevronRight
} from 'lucide-react'

// Sub-komponen untuk Judul Section biar rapi
const SectionTitle = ({ icon: Icon, children }) => (
  <div className="flex items-center gap-3 mb-6 border-l-4 border-[#FFD700] pl-4">
    <Icon className="w-6 h-6 text-[#FFD700]" />
    <h3 className="bebas text-3xl text-white tracking-wider italic">{children}</h3>
  </div>
)

const AdminPanel = () => {
  // 1. STATE MANAGEMENT
  const [watchPartyForm, setWatchPartyForm] = useState({ title: '', location: '', date: '', time: '' })
  const [eventForm, setEventForm] = useState({ title: '', desc: '', date: '' })
  const [photoFile, setPhotoFile] = useState(null)

  // 2. SIMULASI AUTH (Nanti lo ganti pake data dari Laravel/Auth Context)
  const [auth] = useState({
    user: 'Rijal Kamal',
    role: 'admin' // <--- COBA GANTI JADI 'user' BUAT TEST PROTEKSI
  })

  // 3. HANDLERS
  const handleWPChange = (e) => setWatchPartyForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const handleEventChange = (e) => setEventForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleWPSubmit = (e) => {
    e.preventDefault()
    if (auth.role !== 'admin') return alert('SYSTEM_ERROR: Unauthorized Access!')
    console.log('Pushing Watch Party Data...', watchPartyForm)
    alert('SYSTEM_UPDATE: Watch Party Added Successfully!')
    setWatchPartyForm({ title: '', location: '', date: '', time: '' })
  }

  const handleEventSubmit = (e) => {
    e.preventDefault()
    console.log('Pushing Event Data...', eventForm)
    alert('SYSTEM_UPDATE: Event Schedule Updated!')
    setEventForm({ title: '', desc: '', date: '' })
  }

  const handlePhotoSubmit = (e) => {
    e.preventDefault()
    console.log('Uploading Asset...', photoFile)
    alert('FILE_UPLOAD: Asset Synchronized to Gallery!')
    setPhotoFile(null)
  }

  // 4. PROTEKSI TAMPILAN (GUARD CLAUSE)
  if (auth.role !== 'admin') {
    return (
      <section className="relative py-32 bg-[#050505] flex items-center justify-center border-t border-white/5">
        <div className="relative group p-10 bg-[#0A0A0A] border border-red-900/30 skew-x-[-10deg] max-w-lg w-full text-center overflow-hidden">
          {/* Decor Glitch */}
          <div className="absolute top-0 left-0 w-full h-1 bg-red-600 animate-pulse" />
          
          <div className="skew-x-[10deg]">
            <div className="flex justify-center mb-6">
               <div className="relative">
                 <ShieldAlert className="w-16 h-16 text-red-600" />
                 <div className="absolute inset-0 bg-red-600/20 blur-xl animate-pulse" />
               </div>
            </div>
            <h2 className="bebas text-4xl text-white italic tracking-tighter mb-2">ACCESS <span className="text-red-600">DENIED</span></h2>
            <p className="font-mono text-[10px] text-white/40 uppercase tracking-[0.3em] mb-6">
              Security_Violation // Level_04_Required
            </p>
            <div className="bg-red-600/10 border border-red-600/20 p-4 mb-6">
              <p className="font-mono text-[11px] text-red-500 uppercase leading-relaxed">
                Terminal pendaftaran ini hanya dapat diakses oleh Admin resmi SONIC Bandung. Silahkan hubungi pusat kendali jika ini adalah kesalahan.
              </p>
            </div>
            <button className="flex items-center gap-2 mx-auto font-mono text-[10px] text-white/20 hover:text-white transition-colors uppercase tracking-widest">
              <ChevronRight className="w-3 h-3" /> Return to Home
            </button>
          </div>
        </div>
      </section>
    )
  }

  // 5. RENDER UTAMA (JIKA ADMIN)
  return (
    <section id="admin" className="relative py-24 bg-[#080808] border-t border-white/5">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
      
      <div className="relative max-w-5xl mx-auto px-6">
        
        {/* Header Dashboard */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 border-b border-white/10 pb-8">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-red-600/10 border border-red-600/50 shadow-[0_0_20px_rgba(220,38,38,0.2)]">
              <Settings className="w-10 h-10 text-red-600 animate-spin-slow" />
            </div>
            <div>
              <h2 className="bebas text-6xl text-white italic tracking-tighter">
                ADMIN <span className="text-[#FFD700]">PANEL</span>
              </h2>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <p className="font-mono text-[10px] text-[#FFD700] tracking-[0.3em] uppercase">User: {auth.user} // Root_Access</p>
              </div>
            </div>
          </div>
          <div className="mt-6 md:mt-0 font-mono text-[9px] text-white/20 text-right space-y-1">
            <p>TERMINAL: SNB-MAIN-FRAME</p>
            <p>ENCRYPTION: AES-256-BIT</p>
            <p className="text-[#FFD700]">STATUS: ONLINE_CONNECTED</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10">
          <div className="bg-[#0D0D0D] border border-white/10 p-8 md:p-12 shadow-2xl relative">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
              <Activity className="w-48 h-48 text-white" />
            </div>

            {/* FORM 1: WATCH PARTY */}
            <div className="mb-20">
              <SectionTitle icon={Tv}>TAMBAH WATCH PARTY</SectionTitle>
              <form onSubmit={handleWPSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2 space-y-2">
                  <label className="block font-mono text-[10px] text-[#FFD700] uppercase tracking-widest">Match_Name_</label>
                  <input
                    type="text"
                    name="title"
                    value={watchPartyForm.title}
                    onChange={handleWPChange}
                    placeholder="CONTOH: ONIC VS RRQ - GRAND FINAL"
                    className="w-full bg-white/5 border border-white/10 px-5 py-4 text-white focus:border-[#FFD700] focus:outline-none transition-all font-bold tracking-wide"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] text-[#FFD700] uppercase tracking-widest">Location_Venue_</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input
                      type="text"
                      name="location"
                      value={watchPartyForm.location}
                      onChange={handleWPChange}
                      className="w-full bg-white/5 border border-white/10 pl-12 pr-5 py-4 text-white focus:border-[#FFD700] focus:outline-none transition-all font-bold"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] text-[#FFD700] uppercase tracking-widest">Date_</label>
                    <input
                      type="date"
                      name="date"
                      value={watchPartyForm.date}
                      onChange={handleWPChange}
                      className="w-full bg-white/5 border border-white/10 px-4 py-4 text-white focus:border-[#FFD700] focus:outline-none transition-all font-bold appearance-none"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] text-[#FFD700] uppercase tracking-widest">Time_</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                      <input
                        type="time"
                        name="time"
                        value={watchPartyForm.time}
                        onChange={handleWPChange}
                        className="w-full bg-white/5 border border-white/10 pl-10 pr-4 py-4 text-white focus:border-[#FFD700] focus:outline-none transition-all font-bold appearance-none"
                        required
                      />
                    </div>
                  </div>
                </div>
                <button type="submit" className="md:col-span-2 group flex items-center justify-center gap-3 bg-[#FFD700] text-black py-5 font-black uppercase tracking-tighter hover:bg-white transition-all transform active:scale-95 shadow-[0_5px_15px_rgba(255,215,0,0.2)]">
                  <PlusCircle className="w-5 h-5" />
                  <span className="bebas text-2xl italic tracking-widest">DEPLOY EVENT TO SYSTEM</span>
                </button>
              </form>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-20" />

            {/* FORM 2: KEGIATAN */}
            <div className="mb-20">
              <SectionTitle icon={Calendar}>TAMBAH KEGIATAN</SectionTitle>
              <form onSubmit={handleEventSubmit} className="space-y-8">
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] text-[#FFD700] uppercase tracking-widest">Event_Heading_</label>
                  <input
                    type="text"
                    name="title"
                    value={eventForm.title}
                    onChange={handleEventChange}
                    className="w-full bg-white/5 border border-white/10 px-5 py-4 text-white focus:border-[#FFD700] focus:outline-none transition-all font-bold"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] text-[#FFD700] uppercase tracking-widest">Brief_Description_</label>
                  <textarea
                    rows="3"
                    name="desc"
                    value={eventForm.desc}
                    onChange={handleEventChange}
                    className="w-full bg-white/5 border border-white/10 px-5 py-4 text-white focus:border-[#FFD700] focus:outline-none transition-all font-bold resize-none"
                    required
                  />
                </div>
                <div className="max-w-xs space-y-2">
                  <label className="block font-mono text-[10px] text-[#FFD700] uppercase tracking-widest">Event_Date_</label>
                  <input
                    type="date"
                    name="date"
                    value={eventForm.date}
                    onChange={handleEventChange}
                    className="w-full bg-white/5 border border-white/10 px-5 py-4 text-white focus:border-[#FFD700] focus:outline-none transition-all font-bold"
                    required
                  />
                </div>
                <button type="submit" className="w-full group flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/20 text-white py-5 font-black uppercase tracking-widest transition-all">
                  <Calendar className="w-5 h-5 text-[#FFD700]" />
                  <span className="bebas text-2xl italic">UPDATE CALENDAR</span>
                </button>
              </form>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-20" />

            {/* FORM 3: UPLOAD PHOTO */}
            <div>
              <SectionTitle icon={ImageIcon}>ASSET SYNCHRONIZATION</SectionTitle>
              <form onSubmit={handlePhotoSubmit} className="space-y-8">
                <div className="group relative border-2 border-dashed border-white/10 hover:border-[#FFD700]/50 transition-all p-12 text-center cursor-pointer bg-white/[0.02]">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPhotoFile(e.target.files[0])}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <Upload className="w-16 h-16 text-white/10 group-hover:text-[#FFD700] transition-colors mx-auto mb-6" />
                  <p className="font-mono text-xs text-white/40 uppercase tracking-[0.3em] group-hover:text-white transition-colors">
                    {photoFile ? `READY: ${photoFile.name}` : 'DRAG_FILE_OR_BROWSE_LOCAL_DRIVE'}
                  </p>
                </div>
                <button 
                  type="submit" 
                  disabled={!photoFile}
                  className={`w-full flex items-center justify-center gap-3 py-5 font-black uppercase tracking-widest transition-all
                    ${photoFile 
                      ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.4)]' 
                      : 'bg-white/5 text-white/20 cursor-not-allowed'}`}
                >
                  <Upload className="w-5 h-5" />
                  <span className="bebas text-2xl italic">START_UPLOAD_SEQUENCE</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Console Log Footer */}
        <div className="mt-12 bg-black/80 p-6 border border-white/5 font-mono text-[11px] text-white/40 shadow-inner">
          <div className="flex gap-4 mb-2">
            <span className="text-[#FFD700]">[SYSTEM]</span>
            <span>Kernel initialized... check Region_Bandung successful.</span>
          </div>
          <div className="flex gap-4 mb-2">
            <span className="text-blue-500">[NETWORK]</span>
            <span>Handshake with Laravel_API established (127.0.0.1:8000).</span>
          </div>
          <div className="flex gap-4">
            <span className="text-red-500">[AUTH]</span>
            <span>User {auth.user} authenticated with SUDO privileges.</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .bebas { font-family: 'Bebas Neue', sans-serif; }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  )
}

export default AdminPanel
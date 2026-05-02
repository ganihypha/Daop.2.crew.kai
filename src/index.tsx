import { Hono } from 'hono'
import { renderer } from './renderer'
import { TRAINS, STASIUN_DAOP2, POSISI, TUNJANGAN, REKRUTMEN, DAOP2_INFO, DIREKSI } from './data'

const app = new Hono()

app.use(renderer)

// ===== API ROUTES =====
app.get('/api/trains', (c) => {
  const arah = c.req.query('arah')
  const data = arah ? TRAINS.filter(t => t.arah === arah) : TRAINS
  return c.json({ count: data.length, data })
})

app.get('/api/stasiun', (c) => c.json({ count: STASIUN_DAOP2.length, data: STASIUN_DAOP2 }))
app.get('/api/posisi', (c) => c.json({ count: POSISI.length, data: POSISI }))
app.get('/api/tunjangan', (c) => c.json({ data: TUNJANGAN }))
app.get('/api/rekrutmen', (c) => c.json({ data: REKRUTMEN }))
app.get('/api/daop2', (c) => c.json({ daop: DAOP2_INFO, direksi: DIREKSI }))

app.get('/api/health', (c) => c.json({ ok: true, app: 'KAI Companion', ts: Date.now() }))

// ===== MAIN PAGE =====
app.get('/', (c) => {
  return c.render(
    <div id="app">
      {/* Header */}
      <header class="bg-gradient-to-r from-orange-600 via-orange-500 to-blue-700 text-white shadow-lg">
        <div class="max-w-6xl mx-auto px-4 py-6">
          <div class="flex items-center justify-between flex-wrap gap-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center text-orange-600 text-2xl shadow">
                <i class="fas fa-train"></i>
              </div>
              <div>
                <h1 class="text-2xl md:text-3xl font-bold leading-tight">KAI Companion</h1>
                <p class="text-sm text-orange-50">DAOP 2 Bandung ↔ Purwokerto · Pegawai Edition</p>
              </div>
            </div>
            <div id="next-train-banner" class="bg-white/20 backdrop-blur px-4 py-2 rounded-lg text-sm">
              <i class="fas fa-clock mr-1"></i> Memuat jadwal terdekat...
            </div>
          </div>
        </div>

        {/* Tabs */}
        <nav class="max-w-6xl mx-auto px-2 overflow-x-auto">
          <div class="flex gap-1 text-sm font-medium" id="tabs">
            <button data-tab="dashboard" class="tab-btn active">
              <i class="fas fa-home mr-1"></i> Dashboard
            </button>
            <button data-tab="jadwal" class="tab-btn">
              <i class="fas fa-train mr-1"></i> Jadwal Kereta
            </button>
            <button data-tab="planner" class="tab-btn">
              <i class="fas fa-calendar-week mr-1"></i> Trip Planner
            </button>
            <button data-tab="biaya" class="tab-btn">
              <i class="fas fa-calculator mr-1"></i> Biaya Bulanan
            </button>
            <button data-tab="karier" class="tab-btn">
              <i class="fas fa-briefcase mr-1"></i> Karier
            </button>
            <button data-tab="rekrutmen" class="tab-btn">
              <i class="fas fa-clipboard-list mr-1"></i> Rekrutmen
            </button>
            <button data-tab="daop2" class="tab-btn">
              <i class="fas fa-map-marked-alt mr-1"></i> Wilayah DAOP 2
            </button>
            <button data-tab="countdown" class="tab-btn">
              <i class="fas fa-hourglass-half mr-1"></i> Countdown
            </button>
          </div>
        </nav>
      </header>

      {/* Content area */}
      <main class="max-w-6xl mx-auto px-4 py-6">
        <section id="tab-dashboard" class="tab-panel"></section>
        <section id="tab-jadwal" class="tab-panel hidden"></section>
        <section id="tab-planner" class="tab-panel hidden"></section>
        <section id="tab-biaya" class="tab-panel hidden"></section>
        <section id="tab-karier" class="tab-panel hidden"></section>
        <section id="tab-rekrutmen" class="tab-panel hidden"></section>
        <section id="tab-daop2" class="tab-panel hidden"></section>
        <section id="tab-countdown" class="tab-panel hidden"></section>
      </main>

      {/* Footer */}
      <footer class="border-t bg-white mt-10">
        <div class="max-w-6xl mx-auto px-4 py-6 text-sm text-slate-500 flex flex-wrap items-center justify-between gap-2">
          <div>
            <i class="fas fa-train text-orange-600"></i> KAI Companion · Data berdasarkan riset publik (Wikipedia, Dealls, IDN Times, Kompas, Detik) — bukan publikasi resmi PT KAI.
          </div>
          <div>
            <a href={REKRUTMEN.portal} target="_blank" rel="noopener" class="text-blue-600 hover:underline">
              <i class="fas fa-link"></i> recruitment.kai.id
            </a>
            <span class="mx-2">·</span>
            <a href={REKRUTMEN.ig} target="_blank" rel="noopener" class="text-blue-600 hover:underline">
              <i class="fab fa-instagram"></i> @keretaapikita
            </a>
          </div>
        </div>
      </footer>

      <script src="/static/app.js"></script>
    </div>
  )
})

export default app

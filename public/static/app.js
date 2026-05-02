// KAI Companion - Frontend logic
const fmtRp = (n) => 'Rp ' + n.toLocaleString('id-ID');
const fmtDur = (mins) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}j ${m}m`;
};

const STORAGE = {
  PLAN: 'kai_companion_plan_v1',
  PROFILE: 'kai_companion_profile_v1',
};

let DATA = {
  trains: [],
  stasiun: [],
  posisi: [],
  tunjangan: [],
  rekrutmen: null,
  daop2: null,
  direksi: [],
};

// ===== INITIAL LOAD =====
async function loadAll() {
  try {
    const [t, s, p, tj, rk, dp] = await Promise.all([
      fetch('/api/trains').then(r => r.json()),
      fetch('/api/stasiun').then(r => r.json()),
      fetch('/api/posisi').then(r => r.json()),
      fetch('/api/tunjangan').then(r => r.json()),
      fetch('/api/rekrutmen').then(r => r.json()),
      fetch('/api/daop2').then(r => r.json()),
    ]);
    DATA.trains = t.data;
    DATA.stasiun = s.data;
    DATA.posisi = p.data;
    DATA.tunjangan = tj.data;
    DATA.rekrutmen = rk.data;
    DATA.daop2 = dp.daop;
    DATA.direksi = dp.direksi;
  } catch (e) {
    console.error('Failed to load data', e);
  }
}

// ===== TAB SYSTEM =====
function setupTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

function switchTab(name) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
  const panel = document.getElementById('tab-' + name);
  if (panel) {
    panel.classList.remove('hidden');
    panel.classList.add('fade-in');
  }
  const renderers = {
    dashboard: renderDashboard,
    jadwal: renderJadwal,
    planner: renderPlanner,
    biaya: renderBiaya,
    karier: renderKarier,
    rekrutmen: renderRekrutmen,
    daop2: renderDaop2,
    countdown: renderCountdown,
  };
  if (renderers[name]) renderers[name]();
}

// ===== HELPERS =====
function timeToMinutes(t) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

function getNextTrain(arah) {
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const list = DATA.trains.filter(t => t.arah === arah).sort((a, b) => timeToMinutes(a.berangkat) - timeToMinutes(b.berangkat));
  let next = list.find(t => timeToMinutes(t.berangkat) > nowMin);
  if (!next && list.length) next = list[0]; // wrap to tomorrow
  return next;
}

function updateNextTrainBanner() {
  const banner = document.getElementById('next-train-banner');
  if (!banner) return;
  const next = getNextTrain('BD-PWT');
  if (!next) {
    banner.innerHTML = '<i class="fas fa-clock mr-1"></i> Tidak ada jadwal';
    return;
  }
  banner.innerHTML = `<i class="fas fa-train mr-1"></i> Berikutnya BD→PWT: <b>${next.nama}</b> · ${next.berangkat}`;
}

// ===== 1. DASHBOARD =====
function renderDashboard() {
  const next = getNextTrain('BD-PWT');
  const profile = JSON.parse(localStorage.getItem(STORAGE.PROFILE) || '{}');
  const namaPegawai = profile.nama || 'Sahabat KAI';

  const el = document.getElementById('tab-dashboard');
  el.innerHTML = `
    <div class="grid md:grid-cols-3 gap-4 mb-6">
      <div class="card stat-card">
        <div class="text-xs text-orange-700 uppercase font-bold tracking-wider">Wilayah</div>
        <div class="text-2xl font-extrabold mt-1">${DATA.daop2?.nama ?? 'DAOP 2 Bandung'}</div>
        <div class="text-sm text-slate-600 mt-1">${DATA.daop2?.totalStasiun ?? 54} stasiun · ${DATA.daop2?.stasiunAktif ?? 42} aktif</div>
      </div>
      <div class="card stat-card">
        <div class="text-xs text-orange-700 uppercase font-bold tracking-wider">Rute Mingguan</div>
        <div class="text-2xl font-extrabold mt-1">Bandung ↔ Purwokerto</div>
        <div class="text-sm text-slate-600 mt-1">±300 km · 5–8 jam</div>
      </div>
      <div class="card stat-card">
        <div class="text-xs text-orange-700 uppercase font-bold tracking-wider">Kereta Berikutnya</div>
        <div class="text-2xl font-extrabold mt-1">${next?.nama ?? '—'}</div>
        <div class="text-sm text-slate-600 mt-1">Berangkat ${next?.berangkat ?? '—'} · ${next?.kelas ?? ''}</div>
      </div>
    </div>

    <div class="card mb-6">
      <h2 class="text-lg font-bold mb-2"><i class="fas fa-user-tie text-orange-600 mr-2"></i>Profil Pegawai</h2>
      <p class="text-sm text-slate-600 mb-3">Halo, <b>${namaPegawai}</b> 👋 — atur identitas commuter kamu (disimpan lokal di browser).</p>
      <form id="profile-form" class="grid md:grid-cols-3 gap-3">
        <div>
          <label class="text-xs font-semibold text-slate-600">Nama</label>
          <input name="nama" value="${profile.nama || ''}" placeholder="Nama panggilan" />
        </div>
        <div>
          <label class="text-xs font-semibold text-slate-600">Jabatan</label>
          <input name="jabatan" value="${profile.jabatan || ''}" placeholder="cth: Staf IT" />
        </div>
        <div>
          <label class="text-xs font-semibold text-slate-600">Stasiun Penempatan</label>
          <input name="stasiun" value="${profile.stasiun || 'Stasiun Bandung'}" />
        </div>
        <div class="md:col-span-3">
          <button class="btn-primary" type="submit"><i class="fas fa-save mr-1"></i>Simpan Profil</button>
        </div>
      </form>
    </div>

    <div class="grid md:grid-cols-2 gap-4">
      <div class="card">
        <h3 class="font-bold mb-2"><i class="fas fa-bolt text-orange-600 mr-2"></i>Aksi Cepat</h3>
        <div class="grid grid-cols-2 gap-2">
          <button class="btn-secondary text-sm" onclick="switchTab('jadwal')"><i class="fas fa-train mr-1"></i>Lihat Jadwal</button>
          <button class="btn-secondary text-sm" onclick="switchTab('planner')"><i class="fas fa-calendar-week mr-1"></i>Atur Trip</button>
          <button class="btn-secondary text-sm" onclick="switchTab('biaya')"><i class="fas fa-calculator mr-1"></i>Hitung Biaya</button>
          <button class="btn-secondary text-sm" onclick="switchTab('countdown')"><i class="fas fa-hourglass-half mr-1"></i>Countdown</button>
        </div>
      </div>
      <div class="card">
        <h3 class="font-bold mb-2"><i class="fas fa-info-circle text-blue-600 mr-2"></i>Tips Commuter KAI</h3>
        <ul class="text-sm text-slate-700 space-y-1 list-disc list-inside">
          <li>Manfaatkan diskon tiket pegawai untuk pulang seminggu sekali.</li>
          <li>Kereta malam (Lodaya/Mutiara Selatan/Kahuripan) hemat waktu kerja.</li>
          <li>Argo Wilis tercepat (~5 jam) — premium tapi fresh sampai PWT.</li>
          <li>Serayu paling murah, cocok kalau cuti hari kerja.</li>
        </ul>
      </div>
    </div>
  `;

  document.getElementById('profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const data = { nama: f.nama.value, jabatan: f.jabatan.value, stasiun: f.stasiun.value };
    localStorage.setItem(STORAGE.PROFILE, JSON.stringify(data));
    renderDashboard();
  });
}

// ===== 2. JADWAL KERETA =====
function renderJadwal() {
  const el = document.getElementById('tab-jadwal');
  el.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
      <h2 class="text-2xl font-bold"><i class="fas fa-train text-orange-600 mr-2"></i>Jadwal Kereta Bandung ↔ Purwokerto</h2>
      <div class="flex gap-2">
        <button data-arah="BD-PWT" class="arah-btn btn-primary text-sm">Bandung → Purwokerto</button>
        <button data-arah="PWT-BD" class="arah-btn btn-secondary text-sm">Purwokerto → Bandung</button>
      </div>
    </div>
    <div id="train-list" class="grid md:grid-cols-2 gap-3"></div>
  `;
  let arah = 'BD-PWT';
  const draw = () => {
    const list = DATA.trains.filter(t => t.arah === arah).sort((a, b) => timeToMinutes(a.berangkat) - timeToMinutes(b.berangkat));
    document.getElementById('train-list').innerHTML = list.map(t => `
      <div class="card train-card">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="text-lg font-bold">${t.nama}</div>
            <div class="text-xs text-slate-500">${t.kelas}</div>
          </div>
          <span class="badge badge-menengah">${fmtDur(t.durasiMenit)}</span>
        </div>
        <div class="mt-3 flex items-center justify-between text-sm">
          <div>
            <div class="font-bold text-lg text-orange-600">${t.berangkat}</div>
            <div class="text-xs text-slate-500">${arah === 'BD-PWT' ? 'Bandung' : 'Purwokerto'}</div>
          </div>
          <i class="fas fa-arrow-right text-slate-400"></i>
          <div class="text-right">
            <div class="font-bold text-lg text-blue-700">${t.tiba}</div>
            <div class="text-xs text-slate-500">${arah === 'BD-PWT' ? 'Purwokerto' : 'Bandung'}</div>
          </div>
        </div>
        <div class="mt-3 flex items-center justify-between border-t pt-2 text-sm">
          <span class="text-slate-600"><i class="fas fa-tag mr-1 text-orange-500"></i>${fmtRp(t.hargaMin)} – ${fmtRp(t.hargaMax)}</span>
          ${t.catatan ? `<span class="text-xs text-slate-500 italic">${t.catatan}</span>` : ''}
        </div>
      </div>
    `).join('');
  };
  draw();
  el.querySelectorAll('.arah-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      arah = btn.dataset.arah;
      el.querySelectorAll('.arah-btn').forEach(b => {
        b.classList.toggle('btn-primary', b.dataset.arah === arah);
        b.classList.toggle('btn-secondary', b.dataset.arah !== arah);
      });
      draw();
    });
  });
}

// ===== 3. TRIP PLANNER =====
function renderPlanner() {
  const el = document.getElementById('tab-planner');
  const plan = JSON.parse(localStorage.getItem(STORAGE.PLAN) || '{"trips":[]}');
  const optsBD = DATA.trains.filter(t => t.arah === 'BD-PWT').map(t => `<option value="${t.id}">${t.nama} · ${t.berangkat} (${t.kelas})</option>`).join('');
  const optsPWT = DATA.trains.filter(t => t.arah === 'PWT-BD').map(t => `<option value="${t.id}">${t.nama} · ${t.berangkat} (${t.kelas})</option>`).join('');

  el.innerHTML = `
    <h2 class="text-2xl font-bold mb-4"><i class="fas fa-calendar-week text-orange-600 mr-2"></i>Trip Planner Mingguan</h2>
    <p class="text-sm text-slate-600 mb-4">Atur jadwal pulang Bandung → Purwokerto dan balik kerja. Disimpan otomatis di browser.</p>

    <div class="card mb-4">
      <h3 class="font-bold mb-3">Tambah Trip Baru</h3>
      <form id="add-trip" class="grid md:grid-cols-5 gap-3">
        <div>
          <label class="text-xs font-semibold">Tanggal Pulang</label>
          <input type="date" name="tglPulang" required />
        </div>
        <div>
          <label class="text-xs font-semibold">Kereta Pulang (BD→PWT)</label>
          <select name="kaPulang" required>${optsBD}</select>
        </div>
        <div>
          <label class="text-xs font-semibold">Tanggal Balik</label>
          <input type="date" name="tglBalik" required />
        </div>
        <div>
          <label class="text-xs font-semibold">Kereta Balik (PWT→BD)</label>
          <select name="kaBalik" required>${optsPWT}</select>
        </div>
        <div class="flex items-end">
          <button class="btn-primary w-full" type="submit"><i class="fas fa-plus mr-1"></i>Tambah</button>
        </div>
      </form>
    </div>

    <div id="trip-list" class="space-y-3"></div>
  `;

  const drawTrips = () => {
    const list = (JSON.parse(localStorage.getItem(STORAGE.PLAN) || '{"trips":[]}').trips || [])
      .sort((a, b) => a.tglPulang.localeCompare(b.tglPulang));
    const cont = document.getElementById('trip-list');
    if (!list.length) {
      cont.innerHTML = '<div class="card text-center text-slate-500"><i class="fas fa-inbox text-3xl mb-2 opacity-50"></i><div>Belum ada trip. Tambahkan jadwal pertamamu di atas.</div></div>';
      return;
    }
    cont.innerHTML = list.map(trip => {
      const ka1 = DATA.trains.find(t => t.id === trip.kaPulang);
      const ka2 = DATA.trains.find(t => t.id === trip.kaBalik);
      const total = ((ka1?.hargaMin ?? 0) + (ka2?.hargaMin ?? 0));
      return `
        <div class="card">
          <div class="flex flex-wrap justify-between items-center gap-3">
            <div>
              <div class="text-xs text-slate-500">PULANG</div>
              <div class="font-bold">${trip.tglPulang} · ${ka1?.nama ?? '-'} ${ka1?.berangkat ?? ''}</div>
            </div>
            <div class="text-2xl text-orange-500"><i class="fas fa-arrow-right"></i></div>
            <div>
              <div class="text-xs text-slate-500">BALIK</div>
              <div class="font-bold">${trip.tglBalik} · ${ka2?.nama ?? '-'} ${ka2?.berangkat ?? ''}</div>
            </div>
            <div class="text-right">
              <div class="text-xs text-slate-500">Estimasi (mulai dari)</div>
              <div class="font-bold text-orange-700">${fmtRp(total)}</div>
            </div>
            <button class="btn-secondary text-sm" data-del="${trip.id}"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      `;
    }).join('');
    cont.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
      const cur = JSON.parse(localStorage.getItem(STORAGE.PLAN) || '{"trips":[]}');
      cur.trips = (cur.trips || []).filter(t => t.id !== b.dataset.del);
      localStorage.setItem(STORAGE.PLAN, JSON.stringify(cur));
      drawTrips();
    }));
  };

  document.getElementById('add-trip').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const cur = JSON.parse(localStorage.getItem(STORAGE.PLAN) || '{"trips":[]}');
    cur.trips = cur.trips || [];
    cur.trips.push({
      id: 'trip_' + Date.now(),
      tglPulang: f.tglPulang.value,
      kaPulang: f.kaPulang.value,
      tglBalik: f.tglBalik.value,
      kaBalik: f.kaBalik.value,
    });
    localStorage.setItem(STORAGE.PLAN, JSON.stringify(cur));
    f.reset();
    drawTrips();
  });

  drawTrips();
}

// ===== 4. KALKULATOR BIAYA BULANAN =====
function renderBiaya() {
  const el = document.getElementById('tab-biaya');
  el.innerHTML = `
    <h2 class="text-2xl font-bold mb-4"><i class="fas fa-calculator text-orange-600 mr-2"></i>Kalkulator Biaya Bulanan</h2>
    <div class="card mb-4">
      <form id="calc-form" class="grid md:grid-cols-4 gap-3">
        <div>
          <label class="text-xs font-semibold">Kereta Pulang (BD→PWT)</label>
          <select name="ka1">${DATA.trains.filter(t => t.arah === 'BD-PWT').map(t => `<option value="${t.id}">${t.nama} · ${fmtRp(t.hargaMin)}</option>`).join('')}</select>
        </div>
        <div>
          <label class="text-xs font-semibold">Kereta Balik (PWT→BD)</label>
          <select name="ka2">${DATA.trains.filter(t => t.arah === 'PWT-BD').map(t => `<option value="${t.id}">${t.nama} · ${fmtRp(t.hargaMin)}</option>`).join('')}</select>
        </div>
        <div>
          <label class="text-xs font-semibold">Trip per Bulan</label>
          <input type="number" name="trips" value="4" min="1" max="20" />
        </div>
        <div>
          <label class="text-xs font-semibold">Diskon Pegawai (%)</label>
          <input type="number" name="diskon" value="50" min="0" max="100" />
        </div>
      </form>
    </div>
    <div id="calc-result"></div>
  `;
  const calc = () => {
    const f = document.getElementById('calc-form');
    const ka1 = DATA.trains.find(t => t.id === f.ka1.value);
    const ka2 = DATA.trains.find(t => t.id === f.ka2.value);
    const trips = parseInt(f.trips.value) || 0;
    const diskon = parseFloat(f.diskon.value) || 0;
    const hargaPulang = ka1.hargaMin;
    const hargaBalik = ka2.hargaMin;
    const totalKotor = (hargaPulang + hargaBalik) * trips;
    const totalNetto = totalKotor * (1 - diskon / 100);
    const hemat = totalKotor - totalNetto;
    const tahunan = totalNetto * 12;

    document.getElementById('calc-result').innerHTML = `
      <div class="grid md:grid-cols-3 gap-4">
        <div class="card stat-card">
          <div class="text-xs text-orange-700 uppercase font-bold">Per Bulan (sebelum diskon)</div>
          <div class="text-2xl font-extrabold mt-1">${fmtRp(totalKotor)}</div>
        </div>
        <div class="card stat-card">
          <div class="text-xs text-orange-700 uppercase font-bold">Setelah Diskon ${diskon}%</div>
          <div class="text-2xl font-extrabold mt-1 text-green-600">${fmtRp(Math.round(totalNetto))}</div>
          <div class="text-xs text-slate-500 mt-1">Hemat ${fmtRp(Math.round(hemat))}</div>
        </div>
        <div class="card stat-card">
          <div class="text-xs text-orange-700 uppercase font-bold">Estimasi 1 Tahun</div>
          <div class="text-2xl font-extrabold mt-1">${fmtRp(Math.round(tahunan))}</div>
        </div>
      </div>
      <div class="card mt-4">
        <h3 class="font-bold mb-2">Rincian</h3>
        <table>
          <thead><tr><th>Komponen</th><th>Jumlah</th></tr></thead>
          <tbody>
            <tr><td>${ka1.nama} (BD→PWT)</td><td>${fmtRp(hargaPulang)} × ${trips}</td></tr>
            <tr><td>${ka2.nama} (PWT→BD)</td><td>${fmtRp(hargaBalik)} × ${trips}</td></tr>
            <tr><td><b>Subtotal</b></td><td><b>${fmtRp(totalKotor)}</b></td></tr>
            <tr><td>Diskon Pegawai</td><td class="text-green-600">- ${fmtRp(Math.round(hemat))}</td></tr>
            <tr><td><b>Total per Bulan</b></td><td><b class="text-orange-600">${fmtRp(Math.round(totalNetto))}</b></td></tr>
          </tbody>
        </table>
        <p class="text-xs text-slate-500 mt-2"><i class="fas fa-info-circle"></i> Diskon tiket pegawai KAI bervariasi. Default 50% sebagai estimasi.</p>
      </div>
    `;
  };
  document.getElementById('calc-form').addEventListener('input', calc);
  calc();
}

// ===== 5. KARIER =====
function renderKarier() {
  const el = document.getElementById('tab-karier');
  const grouped = {};
  DATA.posisi.forEach(p => { (grouped[p.level] = grouped[p.level] || []).push(p); });

  el.innerHTML = `
    <h2 class="text-2xl font-bold mb-4"><i class="fas fa-briefcase text-orange-600 mr-2"></i>Karier & Gaji KAI</h2>
    <p class="text-sm text-slate-600 mb-4">Sumber: Dealls.com & IDN Times (estimasi 2025–2026). Total ±22 jabatan struktural di tiap DAOP.</p>

    <div class="grid md:grid-cols-2 gap-4 mb-6">
      ${Object.entries(grouped).map(([lvl, items]) => `
        <div class="card">
          <h3 class="font-bold text-lg mb-3 level-${lvl.replace(/\s+/g, '').replace(/&/g, '')}">${lvl}</h3>
          <table>
            <thead><tr><th>Jabatan</th><th class="text-right">Gaji/bulan</th></tr></thead>
            <tbody>
              ${items.map(p => {
                const gj = p.gajiMin === p.gajiMax ? fmtRp(p.gajiMin) : `${fmtRp(p.gajiMin)} – ${fmtRp(p.gajiMax)}`;
                return `<tr><td>${p.jabatan}</td><td class="text-right font-semibold">${gj}</td></tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      `).join('')}
    </div>

    <div class="card">
      <h3 class="font-bold text-lg mb-3"><i class="fas fa-gift text-orange-600 mr-2"></i>Tunjangan & Fasilitas</h3>
      <div class="grid md:grid-cols-2 gap-4">
        ${DATA.tunjangan.map(t => `
          <div>
            <div class="font-bold text-sm text-orange-700 uppercase tracking-wider mb-1">${t.kategori}</div>
            <ul class="text-sm space-y-1 list-disc list-inside text-slate-700">
              ${t.items.map(i => `<li>${i}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ===== 6. REKRUTMEN =====
function renderRekrutmen() {
  const el = document.getElementById('tab-rekrutmen');
  const r = DATA.rekrutmen;
  el.innerHTML = `
    <h2 class="text-2xl font-bold mb-4"><i class="fas fa-clipboard-list text-orange-600 mr-2"></i>Blueprint Rekrutmen KAI</h2>

    <div class="card mb-4">
      <h3 class="font-bold mb-2"><i class="fas fa-link text-blue-600 mr-2"></i>Portal Resmi</h3>
      <div class="flex flex-wrap gap-2">
        <a href="${r.portal}" target="_blank" class="btn-primary text-sm"><i class="fas fa-external-link-alt mr-1"></i>recruitment.kai.id</a>
        <a href="${r.ig}" target="_blank" class="btn-secondary text-sm"><i class="fab fa-instagram mr-1"></i>@keretaapikita</a>
      </div>
      <p class="text-xs text-slate-500 mt-2">⚠️ KAI TIDAK PERNAH memungut biaya. Hati-hati penipuan.</p>
    </div>

    <div class="grid md:grid-cols-2 gap-4 mb-4">
      <div class="card">
        <h3 class="font-bold mb-2">Syarat Umum</h3>
        <ul class="text-sm space-y-1 list-disc list-inside text-slate-700">
          ${r.syaratUmum.map(s => `<li>${s}</li>`).join('')}
        </ul>
      </div>
      <div class="card">
        <h3 class="font-bold mb-2">Tahapan Seleksi (Sistem Gugur)</h3>
        <ol class="text-sm space-y-1 list-decimal list-inside text-slate-700">
          ${r.tahapan.map(s => `<li>${s}</li>`).join('')}
        </ol>
      </div>
    </div>

    <div class="card mb-4">
      <h3 class="font-bold mb-2">Pendidikan, IPK & Usia</h3>
      <table>
        <thead><tr><th>Jenjang</th><th>Nilai/IPK</th><th>Akreditasi</th><th>Usia</th><th>TOEFL/TOEIC/IELTS</th></tr></thead>
        <tbody>
          ${r.jenjang.map(j => `
            <tr>
              <td><b>${j.level}</b></td>
              <td>${j.nilai || '-'}</td>
              <td>${j.akreditasi || '-'}</td>
              <td>${j.usia}</td>
              <td>${j.toefl || '-'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <div class="card">
      <h3 class="font-bold mb-2">Formasi yang Sering Dibuka</h3>
      <div class="flex flex-wrap gap-2">
        ${r.formasi.map(f => `<span class="badge badge-menengah" style="font-size:0.85rem; padding: 0.4rem 0.75rem;"><i class="fas fa-check mr-1"></i>${f}</span>`).join('')}
      </div>
    </div>
  `;
}

// ===== 7. WILAYAH DAOP 2 =====
function renderDaop2() {
  const el = document.getElementById('tab-daop2');
  const grouped = { besar: [], menengah: [], kecil: [] };
  DATA.stasiun.forEach(s => grouped[s.kelas].push(s));

  el.innerHTML = `
    <h2 class="text-2xl font-bold mb-4"><i class="fas fa-map-marked-alt text-orange-600 mr-2"></i>Wilayah ${DATA.daop2?.nama ?? 'DAOP 2 Bandung'}</h2>

    <div class="grid md:grid-cols-3 gap-4 mb-6">
      <div class="card stat-card"><div class="text-xs uppercase text-orange-700 font-bold">Total Stasiun</div><div class="text-3xl font-extrabold mt-1">${DATA.daop2?.totalStasiun}</div></div>
      <div class="card stat-card"><div class="text-xs uppercase text-orange-700 font-bold">Stasiun Aktif</div><div class="text-3xl font-extrabold mt-1">${DATA.daop2?.stasiunAktif}</div></div>
      <div class="card stat-card"><div class="text-xs uppercase text-orange-700 font-bold">Pimpinan</div><div class="text-lg font-extrabold mt-1">${DATA.daop2?.pimpinan}</div></div>
    </div>

    <div class="card mb-4">
      <h3 class="font-bold mb-2">Wilayah Cakupan</h3>
      <div class="flex flex-wrap gap-2">
        ${(DATA.daop2?.wilayah || []).map(w => `<span class="badge badge-kecil" style="font-size:0.85rem; padding: 0.4rem 0.75rem;"><i class="fas fa-map-marker-alt mr-1"></i>${w}</span>`).join('')}
      </div>
    </div>

    ${['besar', 'menengah', 'kecil'].map(kls => `
      <div class="card mb-4">
        <h3 class="font-bold mb-2">Stasiun Kelas ${kls.charAt(0).toUpperCase() + kls.slice(1)} <span class="badge badge-${kls} ml-2">${grouped[kls].length}</span></h3>
        <div class="grid md:grid-cols-3 gap-2">
          ${grouped[kls].map(s => `<div class="text-sm p-2 rounded bg-slate-50 border border-slate-200"><b>${s.nama}</b><div class="text-xs text-slate-500">${s.kota}</div></div>`).join('')}
        </div>
      </div>
    `).join('')}

    <div class="card">
      <h3 class="font-bold mb-2"><i class="fas fa-users text-orange-600 mr-2"></i>Direksi PT KAI (2025)</h3>
      <table>
        <thead><tr><th>Jabatan</th><th>Nama</th></tr></thead>
        <tbody>
          ${DATA.direksi.map(d => `<tr><td>${d.jabatan}</td><td><b>${d.nama}</b></td></tr>`).join('')}
        </tbody>
      </table>
      <p class="text-xs text-slate-500 mt-2">Sumber: Detik Finance — SK Menteri BUMN No. SK-223/MBU/08/2025.</p>
    </div>
  `;
}

// ===== 8. COUNTDOWN =====
let countdownTimer = null;
function renderCountdown() {
  const el = document.getElementById('tab-countdown');
  el.innerHTML = `
    <h2 class="text-2xl font-bold mb-4"><i class="fas fa-hourglass-half text-orange-600 mr-2"></i>Countdown Kereta Berikutnya</h2>
    <div class="flex gap-2 mb-4">
      <button data-arah="BD-PWT" class="cd-btn btn-primary text-sm">Pulang (BD→PWT)</button>
      <button data-arah="PWT-BD" class="cd-btn btn-secondary text-sm">Balik (PWT→BD)</button>
    </div>
    <div id="cd-target" class="card text-center mb-4">
      <div class="text-sm text-slate-500 uppercase tracking-wider">Kereta Berikutnya</div>
      <div id="cd-train" class="text-3xl font-extrabold mt-1">—</div>
      <div id="cd-detail" class="text-sm text-slate-600 mt-1">—</div>
    </div>
    <div id="cd-clock" class="flex justify-center gap-3 flex-wrap"></div>
    <div class="card mt-6">
      <h3 class="font-bold mb-2">Semua Jadwal Terdekat (24 jam ke depan)</h3>
      <div id="cd-upcoming" class="text-sm"></div>
    </div>
  `;

  let arah = 'BD-PWT';
  const tick = () => {
    const next = getNextTrain(arah);
    if (!next) return;
    const now = new Date();
    const target = new Date();
    const [h, m] = next.berangkat.split(':').map(Number);
    target.setHours(h, m, 0, 0);
    if (target <= now) target.setDate(target.getDate() + 1);
    let diff = Math.max(0, Math.floor((target - now) / 1000));
    const days = Math.floor(diff / 86400); diff %= 86400;
    const hours = Math.floor(diff / 3600); diff %= 3600;
    const mins = Math.floor(diff / 60);
    const secs = diff % 60;

    document.getElementById('cd-train').textContent = `${next.nama} · ${next.berangkat}`;
    document.getElementById('cd-detail').innerHTML = `${next.kelas} · ${fmtDur(next.durasiMenit)} · mulai ${fmtRp(next.hargaMin)}`;
    document.getElementById('cd-clock').innerHTML = `
      <div class="countdown-cell"><div class="num">${String(days).padStart(2,'0')}</div><div class="label">Hari</div></div>
      <div class="countdown-cell"><div class="num">${String(hours).padStart(2,'0')}</div><div class="label">Jam</div></div>
      <div class="countdown-cell"><div class="num">${String(mins).padStart(2,'0')}</div><div class="label">Menit</div></div>
      <div class="countdown-cell"><div class="num">${String(secs).padStart(2,'0')}</div><div class="label">Detik</div></div>
    `;

    // upcoming next 5
    const list = DATA.trains.filter(t => t.arah === arah).sort((a, b) => timeToMinutes(a.berangkat) - timeToMinutes(b.berangkat));
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const upcoming = [...list.filter(t => timeToMinutes(t.berangkat) > nowMin), ...list].slice(0, 5);
    document.getElementById('cd-upcoming').innerHTML = upcoming.map(t => `
      <div class="flex justify-between items-center py-1.5 border-b border-slate-100">
        <div><b>${t.nama}</b> <span class="text-xs text-slate-500">· ${t.kelas}</span></div>
        <div class="text-orange-600 font-bold">${t.berangkat}</div>
      </div>
    `).join('');
  };

  el.querySelectorAll('.cd-btn').forEach(b => b.addEventListener('click', () => {
    arah = b.dataset.arah;
    el.querySelectorAll('.cd-btn').forEach(x => {
      x.classList.toggle('btn-primary', x.dataset.arah === arah);
      x.classList.toggle('btn-secondary', x.dataset.arah !== arah);
    });
    tick();
  }));

  if (countdownTimer) clearInterval(countdownTimer);
  countdownTimer = setInterval(tick, 1000);
  tick();
}

// ===== INIT =====
(async function init() {
  await loadAll();
  setupTabs();
  updateNextTrainBanner();
  setInterval(updateNextTrainBanner, 60000);
  switchTab('dashboard');
})();

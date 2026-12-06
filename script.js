const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S = { pp:{}, stats:null, year:2026, src:'wa' };
const HARI = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];

const readFile = f => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsText(f); });
const readURL  = f => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f); });

/* ========== IKON SVG ========== */
const ACC = { wa:'#7dffb0', ig:'#ffd54f', tt:'#25f4ee' };
const ICON = {
  heart:'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
  flame:'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z',
  crown:'m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z|M5 20h14',
  talk:'M7.9 20A9 9 0 1 0 4 16.1L2 22Z',
  zap:'M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z',
  rocket:'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z|M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z|M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0|M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5',
  bars:'M3 3v18h18|M18 17V9|M13 17V5|M8 17v-3',
  pen:'M12 20h9|M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z'
};
// warna ditulis langsung (bukan CSS var) supaya aman saat di-download jadi PNG
const ic = (n, color='#fff', size=22, fill='none') =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[n].split('|').map(d => `<path d="${d}"/>`).join('')}</svg>`;

/* ========== KONFIGURASI PER PLATFORM ========== */
const P = {
  wa:{ name:'WhatsApp',  rows:[['Reels IG terkirim','reel'],['VT TikTok terkirim','tiktok'],['Media terkirim','media']] },
  ig:{ name:'Instagram', rows:[['Reels terkirim','reel'],['VT TikTok terkirim','tiktok'],['Voice note','voice'],['Foto','photo'],['Video','video']] },
  tt:{ name:'TikTok',    rows:[['VT terkirim','tiktok']] }
};

/* ========== PARSER ========== */
const RE = /^\[?(\d{1,2})[\/.](\d{1,2})[\/.](\d{2,4}),?\s(\d{1,2})[.:](\d{2})(?:[.:]\d{2})?\]?\s-?\s?([^:]+?):\s(.*)$/;
function typeOf(t){
  if (/instagram\.com\/(reel|reels|p)\//i.test(t)) return 'reel';
  if (/tiktok\.com|tiktokv\.com/i.test(t)) return 'tiktok';
  if (/^<?(media omitted|media tidak disertakan|gambar tidak disertakan|video tidak disertakan|audio tidak disertakan|stiker tidak disertakan)/i.test(t.trim())) return 'media';
  return 'text';
}
function parseWA(text){
  const msgs = [];
  for (const line of text.replace(/[\u200e\u200f]/g,'').split(/\r?\n/)) {
    const m = line.match(RE);
    if (m) {
      let y = +m[3]; if (y < 100) y += 2000;
      msgs.push({ user:m[6].trim(), ts:new Date(y, +m[2]-1, +m[1], +m[4], +m[5]), text:m[7], type:typeOf(m[7]) });
    } else if (msgs.length) {
      const last = msgs[msgs.length-1];
      last.text += ' ' + line;
      if (last.type === 'text') last.type = typeOf(last.text);
    }
  }
  return msgs;
}

const fixIG = s => { try { return decodeURIComponent(escape(s)); } catch(e){ return s; } };
function parseIG(json){
  return (json.messages || []).map(m => {
    const link = (m.share && m.share.link) || '';
    let type = 'text';
    if (/\/(reel|reels|p)\//i.test(link)) type = 'reel';
    else if (/tiktok\.com/i.test(link) || /tiktok\.com/i.test(m.content||'')) type = 'tiktok';
    else if (m.audio_files) type = 'voice';
    else if (m.photos) type = 'photo';
    else if (m.videos) type = 'video';
    return { user:fixIG(m.sender_name), ts:new Date(m.timestamp_ms), text:fixIG(m.content || ''), type };
  });
}

function walk(o, path, out){
  if (Array.isArray(o)) {
    if (o.length && o[0] && typeof o[0] === 'object' && 'Date' in o[0] && 'Content' in o[0]) out[path] = o;
    return;
  }
  if (o && typeof o === 'object') for (const k in o) walk(o[k], k, out);
}
function parseTT(json){
  const out = {}; walk(json, '', out);
  const keys = Object.keys(out);
  if (!keys.length) { alert('Struktur chat TikTok tidak dikenali. Kirim nama-nama key JSON-nya ke Claude.'); return null; }
  const sel = $('ttChat');
  if (keys.length > 1 && !out[sel.value]) {
    sel.innerHTML = keys.map(k => `<option>${esc(k)}</option>`).join('');
    sel.style.display = 'block';
    alert('Pilih chat di dropdown, lalu klik Buat Wrapped lagi.');
    return null;
  }
  const arr = out[keys.length > 1 ? sel.value : keys[0]];
  return arr.map(x => ({
    user:String(x.From),
    ts:new Date(String(x.Date).replace(' ', 'T')),
    text:x.Content || '',
    type:/tiktok\.com|tiktokv\.com/i.test(x.Content || '') ? 'tiktok' : 'text'
  })).filter(m => !isNaN(m.ts));
}

/* ========== STATISTIK ========== */
const STOP = new Set(['yang','dan','di','ke','aku','kamu','ini','itu','yg','gak','ga','nya','ya','aja','sih','dong','udah','mau','tapi','kan','ada','sama','juga','kalo','klo','dari','buat','nih','deh','lah','banget','bisa','kok','apa','gue','lu','the','and','you','http','https','www','com','sudah','dengan','untuk','tidak','jadi','lagi','kita','pas','tuh','emang','oke','iya','nggak','enggak']);
const dn = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5;
const top = (o,n) => Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n);

function streakOf(msgs, users){
  const days = {};
  msgs.forEach(m => { if (users.includes(m.user)) { const k = dn(m.ts); (days[k] = days[k] || new Set()).add(m.user); } });
  const both = Object.keys(days).map(Number).filter(k => days[k].size >= 2).sort((a,b)=>a-b);
  let best = 0, run = 0, prev = null;
  both.forEach(k => { run = (prev !== null && k === prev+1) ? run+1 : 1; best = Math.max(best, run); prev = k; });
  const cur = (prev !== null && dn(new Date()) - prev <= 1) ? run : 0;
  return { best, cur, lastRun: run };
}

function compute(all, full){
  const c = {}; all.forEach(m => c[m.user] = (c[m.user]||0) + 1);
  const users = Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>x[0]);
  const msgs = all.filter(m => users.includes(m.user));
  const per = f => Object.fromEntries(users.map(u => [u, msgs.filter(m => m.user===u && f(m)).length]));

  const hours = Array(24).fill(0), wd = Array(7).fill(0), days = {}, emo = {};
  const words = {}, wPer = {}, wTop = {}, wTotal = {};
  users.forEach(u => { wPer[u] = {}; wTotal[u] = 0; });

  msgs.forEach(m => {
    hours[m.ts.getHours()]++; wd[m.ts.getDay()]++;
    const k = dn(m.ts); days[k] = (days[k]||0) + 1;
    if (m.type === 'text') {
      const toks = m.text.toLowerCase().split(/\s+/).filter(Boolean);
      wTotal[m.user] += toks.length;
      m.text.toLowerCase().split(/[^a-z0-9]+/).forEach(w => {
        if (w.length > 2 && !STOP.has(w) && !/^\d+$/.test(w)) {
          words[w] = (words[w]||0) + 1;
          wPer[m.user][w] = (wPer[m.user][w]||0) + 1;
        }
      });
      (m.text.match(/\p{Extended_Pictographic}/gu) || []).forEach(e => emo[e] = (emo[e]||0) + 1);
    }
  });
  users.forEach(u => wTop[u] = top(wPer[u], 3));

  // buka obrolan duluan (jeda >6 jam) & rata-rata balas
  const rs = {}, rc = {}, st = {};
  users.forEach(u => { rs[u]=0; rc[u]=0; st[u]=0; });
  msgs.forEach((m, i) => {
    const p = msgs[i-1];
    if (!p || m.ts - p.ts > 6*36e5) st[m.user]++;
    else if (p.user !== m.user) { rs[m.user] += m.ts - p.ts; rc[m.user]++; }
  });
  const reply = {}; users.forEach(u => reply[u] = rc[u] ? Math.round(rs[u]/rc[u]/6e4) : 0);

  const td = top(days,1)[0];
  const types = {};
  ['reel','tiktok','media','voice','photo','video'].forEach(t => types[t] = per(m => m.type === t));

  return {
    users, total: msgs.length,
    sent: per(() => true), wTotal, wTop, types,
    starters: st, reply,
    streak: streakOf(full, users),
    peakHour: hours.indexOf(Math.max(...hours)),
    peakDay: HARI[wd.indexOf(Math.max(...wd))],
    busiest: td ? { date:new Date(td[0]*864e5), n:td[1] } : null,
    words: top(words,5), emoji: top(emo,5)
  };
}

/* ========== TAMPILAN ========== */
const short = u => esc(u.trim().split(/\s+/)[0]);
const fmt = n => n.toLocaleString('id-ID');
const pct = (v, t) => t ? Math.round(v / t * 100) : 0;

function avatar(u){
  const s = S.pp[u];
  return s ? `<div class="av" style="background-image:url(${s})"></div>`
           : `<div class="av">${esc(String(u.trim()[0] || '?').toUpperCase())}</div>`;
}
function pair(title, obj, suffix=''){
  const [a,b] = S.stats.users;
  return `<div class="t"><small>${title}</small><div class="pr">
    <div class="a">${short(a)}<b>${fmt(obj[a])}${suffix}</b></div>
    <div class="b">${short(b)}<b>${fmt(obj[b])}${suffix}</b></div></div></div>`;
}
function bar(title, obj, unit){
  const [a,b] = S.stats.users, tot = obj[a] + obj[b], pa = pct(obj[a], tot), pb = tot ? 100 - pa : 0;
  return `<div class="t"><small>${title}</small>
    <div class="bar"><i class="ba" style="width:${pa}%"></i><i class="bb2" style="width:${pb}%"></i></div>
    <div class="bl">
      <div class="ca">${short(a)}<b>${pa}%</b>${fmt(obj[a])} ${unit}</div>
      <div class="cb">${short(b)}<b>${pb}%</b>${fmt(obj[b])} ${unit}</div>
    </div></div>`;
}
function leader(obj, higherWins=true){
  const [a,b] = S.stats.users;
  if (obj[a] === obj[b]) return null;
  return (obj[a] > obj[b]) === higherWins ? a : b;
}

function render(){
  const s = S.stats, [a,b] = s.users, cfg = P[S.src];
  const w = $('wrap');
  w.className = S.src; w.style.display = 'block';
  const period = S.year ? S.year : 'ALL TIME';
  const bd = s.busiest ? s.busiest.date.toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' }) : '-';

  // --- penghargaan ---
  const aw = [];
  const la = leader(s.sent); if (la) aw.push(['crown','Paling aktif', short(la), pct(s.sent[la], s.total) + '% dari semua chat']);
  const lw = leader(s.wTotal); if (lw) aw.push(['talk','Paling cerewet', short(lw), fmt(s.wTotal[lw]) + ' kata']);
  if (s.reply[a] && s.reply[b]) { const lr = leader(s.reply, false); if (lr) aw.push(['zap','Paling cepat balas', short(lr), s.reply[lr] + ' menit rata-rata']); }
  const ls = leader(s.starters); if (ls) aw.push(['rocket','Paling sering mulai', short(ls), s.starters[ls] + 'x buka obrolan']);

  // --- streak (khusus TikTok) ---
  let streakHTML = '';
  if (S.src === 'tt') {
    const manual = +$('manualStreak').value;
    const cur = manual > 0 ? manual : s.streak.cur;
    streakHTML = `<div class="t streak"><div class="n">${ic('flame', '#fff', 48, '#ffb300')}${fmt(cur)}</div>
      <div class="l">hari streak berjalan kita${manual > 0 ? '' : ' (dihitung dari data)'}</div>
      <div class="l" style="opacity:.8;margin-top:4px">Streak terlama: ${fmt(s.streak.best)} hari</div></div>`;
  }

  // --- baris khusus platform (yang 0 disembunyikan) ---
  const rowsHTML = cfg.rows
    .filter(r => s.types[r[1]][a] + s.types[r[1]][b] > 0 || (S.src === 'tt' && r[1] === 'tiktok'))
    .map(r => pair(r[0], s.types[r[1]])).join('');

  const wordsHTML = `<div class="t"><small>Kata favorit kalian</small>
      <div class="wd">${s.words.map((x,i) => (i===0?'<b>':'') + esc(x[0]) + (i===0?'</b>':'') + ' (' + x[1] + ')').join(' • ') || '-'}</div></div>
    <div class="t"><small>Kata favorit masing-masing</small>
      <div class="wd"><b>${short(a)}</b>: ${s.wTop[a].map(x => esc(x[0]) + ' (' + x[1] + ')').join(', ') || '-'}<br>
      <span class="bb">${short(b)}</span>: ${s.wTop[b].map(x => esc(x[0]) + ' (' + x[1] + ')').join(', ') || '-'}</div></div>`;

  w.innerHTML = `
    <div class="head">
      <span class="badge">${cfg.name}</span>
      <h1>${period}<br>WRAPPED</h1>
      <div class="sub">chat antara kalian berdua</div>
    </div>
    <div class="duo">
      <div class="who a">${avatar(a)}${esc(a)}</div>
      <div class="mid">${ic('heart', '#ff4f8b', 32, '#ff4f8b')}</div>
      <div class="who b">${avatar(b)}${esc(b)}</div>
    </div>
    <div class="big"><b>${fmt(s.total)}</b><span>total pesan • ${fmt(s.wTotal[a] + s.wTotal[b])} kata</span></div>

    ${streakHTML}

    <div class="awards">${aw.map(x => `<div class="aw"><div class="chip">${ic(x[0], ACC[S.src], 20)}</div><span>${x[1]}</span><b>${x[2]}</b><span>${x[3]}</span></div>`).join('')}</div>

    ${rowsHTML}
    ${pair('Buka obrolan duluan', s.starters, 'x')}
    ${pair('Rata-rata waktu balas', s.reply, ' mnt')}
    ${wordsHTML}

    <div class="two">
      <div class="t"><small>Jam paling ramai</small><div class="v">${String(s.peakHour).padStart(2,'0')}:00</div></div>
      <div class="t"><small>Hari paling ramai</small><div class="v">${s.peakDay}</div></div>
    </div>
    <div class="t"><small>Tanggal terheboh</small><div class="v">${bd}</div><div class="s">${s.busiest ? fmt(s.busiest.n) + ' pesan dalam sehari' : ''}</div></div>
    <div class="t"><small>Emoji favorit</small><div class="v">${s.emoji.map(e => e[0]).join(' ') || '-'}</div></div>

    ${bar(ic('bars', ACC[S.src], 14) + 'Siapa paling aktif (chat)', s.sent, 'chat')}
    ${bar(ic('pen', ACC[S.src], 14) + 'Siapa paling banyak kata', s.wTotal, 'kata')}
    <div class="foot">dibuat dengan Chat Wrapped</div>`;
}

function buildPP(){
  $('ppPanel').style.display = 'block';
  $('ppBox').innerHTML = S.stats.users.map((u,i) =>
    `<div class="ppRow"><span>${esc(u)}</span><input type="file" accept="image/*" data-u="${i}"></div>`).join('');
  document.querySelectorAll('#ppBox input').forEach(inp => {
    inp.onchange = async () => {
      if (!inp.files[0]) return;
      S.pp[S.stats.users[+inp.dataset.u]] = await readURL(inp.files[0]);
      render();
    };
  });
}

/* ========== AKSI ========== */
$('src').onchange = () => {
  $('ttChat').style.display = 'none';
  $('ttOpt').style.display = $('src').value === 'tt' ? 'block' : 'none';
  renderGuide();
};

$('go').onclick = async () => {
  const src = $('src').value, files = [...$('file').files];
  if (!files.length) return alert('Pilih file dulu');
  let msgs = [];
  try {
    if (src === 'wa') msgs = parseWA(await readFile(files[0]));
    else if (src === 'ig') { for (const f of files) msgs = msgs.concat(parseIG(JSON.parse(await readFile(f)))); }
    else { const r = parseTT(JSON.parse(await readFile(files[0]))); if (!r) return; msgs = r; }
  } catch (e) { return alert('Gagal baca file: ' + e.message); }

  msgs.sort((a,b) => a.ts - b.ts);
  const year = +$('year').value;
  const filtered = year ? msgs.filter(m => m.ts.getFullYear() === year) : msgs;
  if (!filtered.length) return alert('Tidak ada pesan di tahun ' + year + '. Cek tahun / format file.');

  S.year = year; S.src = src;
  S.stats = compute(filtered, msgs);   // streak dihitung dari seluruh data
  if (S.stats.users.length < 2) return alert('Butuh minimal 2 orang dalam chat.');
  S.pp = {};
  buildPP(); render();
};

$('dl').onclick = () => {
  html2canvas($('wrap'), { scale:3, backgroundColor:null, useCORS:true }).then(c => {
    const a = document.createElement('a');
    a.download = 'wrapped-' + S.src + '-' + (S.year || 'all') + '.png';
    a.href = c.toDataURL('image/png');
    a.click();
  });
};

/* ========== PANDUAN AMBIL DATA ========== */
const GUIDE = {
  wa: {
    title: 'WhatsApp',
    steps: [
      'Buka chat yang mau dibuat Wrapped.',
      'Android: ketuk <b>titik tiga</b> di kanan atas. iPhone: ketuk <b>nama kontak</b> di bagian atas chat.',
      'Pilih <b>Lainnya → Ekspor chat</b> (iPhone: <b>Ekspor Chat</b>).',
      'Pilih <b>Tanpa media</b>.',
      'Simpan file <b>.txt</b> ke HP (misalnya ke Files/Drive), lalu pilih file itu di sini.'
    ],
    note: 'Satu file = satu chat. Kalau hasilnya aneh, cek format tanggal HP kamu (kode ini membaca DD/MM).'
  },
  ig: {
    title: 'Instagram',
    steps: [
      'Buka Instagram → <b>Profil → menu (tiga garis) → Pusat Akun</b>.',
      'Pilih <b>Informasi dan izin Anda → Unduh informasi Anda</b>.',
      'Pilih <b>Unduh atau transfer informasi</b>, lalu centang <b>Pesan</b> saja.',
      'Pilih format <b>JSON</b> (bukan HTML) dan rentang waktu <b>Sepanjang waktu</b>, lalu kirim permintaan.',
      'Tunggu notifikasi/email dari Instagram (bisa beberapa menit sampai beberapa jam), lalu unduh file <b>ZIP</b>-nya.',
      'Ekstrak ZIP, buka folder <b>messages → inbox → (nama chat)</b>, lalu pilih semua file <b>message_1.json, message_2.json, ...</b> sekaligus di sini.'
    ],
    note: 'Nama menu bisa sedikit beda tergantung versi aplikasi. Kalau chat besar, filenya terpecah jadi beberapa message_*.json, pilih semuanya.'
  },
  tt: {
    title: 'TikTok',
    steps: [
      'Buka TikTok → <b>Profil → menu (tiga garis) → Pengaturan dan privasi</b>.',
      'Pilih <b>Akun → Unduh data Anda</b>.',
      'Pilih format file <b>JSON</b>, lalu ketuk <b>Minta data</b>.',
      'Tunggu sampai statusnya siap di tab <b>Unduh data</b> (bisa beberapa hari), lalu unduh file ZIP-nya.',
      'Ekstrak ZIP, cari file JSON yang berisi <b>Direct Messages / Chat History</b>, lalu pilih file itu di sini.',
      'Kalau ada banyak chat di dalam file, pilih chat yang mau dipakai di dropdown yang muncul.'
    ],
    note: 'Streak resmi tidak ada di file data, jadi isi angka streak dari aplikasi di kolom opsional. Nama file dan menu TikTok bisa berubah-ubah.'
  }
};

function renderGuide(){
  const g = GUIDE[$('src').value];
  $('guide').innerHTML = `<h3>${g.title}</h3>
    <ol>${g.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    <div class="note">${g.note}</div>`;
}
renderGuide();
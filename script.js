const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S = { src:'wa', plat:'wa', year:2026, pp:{}, alias:{}, stats:null, theme:'auto', style:'glass', ratio:'916', deco:'confetti', censor:false };
const HARI = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const BLN = ['J','F','M','A','M','J','J','A','S','O','N','D'];

const readFile = f => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsText(f); });
const readURL  = f => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f); });

/* ========== IKON SVG ========== */
const ICON = {
  heart:'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
  flame:'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z',
  crown:'m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z|M5 20h14',
  talk:'M7.9 20A9 9 0 1 0 4 16.1L2 22Z',
  zap:'M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z',
  rocket:'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z|M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z|M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0|M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5',
  bars:'M3 3v18h18|M18 17V9|M13 17V5|M8 17v-3',
  pen:'M12 20h9|M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z',
  camera:'M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z|M12 13m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  music:'M9 18V5l12-2v13|M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0z|M21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  upload:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4|M17 8l-5-5-5 5|M12 3v12',
  down:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4|M7 10l5 5 5-5|M12 15V3',
  share:'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M8.59 13.51l6.83 3.98|M15.41 6.51l-6.82 3.98',
  left:'M15 18l-6-6 6-6',
  right:'M9 18l6-6-6-6',
  sparkles:'M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z|M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z',
  moon:'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z',
  smile:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z|M8 14s1.5 2 4 2 4-2 4-2|M9 9h.01|M15 9h.01',
  calendar:'M8 2v4|M16 2v4|M3 10h18|M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z|M12 6v6l4 2',
  trash:'M3 6h18|M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6|M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
  mic:'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z|M19 10v2a7 7 0 0 1-14 0v-2|M12 19v3'
};
const ic = (n, color='#fff', size=22, fill='none') =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[n].split('|').map(d => `<path d="${d}"/>`).join('')}</svg>`;

/* ========== TEMA ========== */
const PLAT = {
  wa:{ bg:'linear-gradient(165deg,#032b26,#0b6b5c 55%,#1fa855)', c1:'#dcf8c6', c2:'#34b7f1', acc:'#7dffb0' },
  ig:{ bg:'linear-gradient(165deg,#2a0b4d,#8a2be2 38%,#e1306c 72%,#fd8d32)', c1:'#ffffff', c2:'#ffd54f', acc:'#ffd54f' },
  tt:{ bg:'linear-gradient(165deg,#000000,#0f0f18 55%,#1c0a16)', c1:'#25f4ee', c2:'#fe2c55', acc:'#25f4ee' }
};
const THEMES = {
  auto:{ name:'Bawaan', sw:'linear-gradient(90deg,#1fa855,#e1306c,#25f4ee)' },
  neon:{ name:'Neon', bg:'linear-gradient(165deg,#0a0221,#1b0b4a 50%,#3a0ca3)', c1:'#00f5d4', c2:'#f72585', acc:'#00f5d4', card:'rgba(0,0,0,.35)' },
  pastel:{ name:'Pastel', bg:'linear-gradient(165deg,#ffe3f1,#e3d4ff 50%,#cfe8ff)', c1:'#e0559a', c2:'#6a5acd', acc:'#e0559a', txt:'#33274d', card:'rgba(255,255,255,.6)' },
  sunset:{ name:'Sunset', bg:'linear-gradient(165deg,#3a0f2e,#c2410c 55%,#fbbf24)', c1:'#ffe9a8', c2:'#ff8fa3', acc:'#ffe9a8', card:'rgba(0,0,0,.28)' },
  midnight:{ name:'Midnight', bg:'linear-gradient(165deg,#020617,#0f172a 55%,#1e3a8a)', c1:'#7dd3fc', c2:'#c4b5fd', acc:'#7dd3fc' },
  mono:{ name:'Monokrom', bg:'linear-gradient(165deg,#0a0a0a,#1c1c1c 55%,#3a3a3a)', c1:'#ffffff', c2:'#a3a3a3', acc:'#ffffff', card:'rgba(255,255,255,.08)' }
};
function theme(){
  const base = S.theme === 'auto' ? PLAT[S.plat] : THEMES[S.theme];
  return Object.assign({ txt:'#fff', card:'rgba(0,0,0,.25)' }, base);
}

/* ========== KONFIGURASI PER PLATFORM ========== */
const P = {
  wa:{ name:'WhatsApp',  rows:[['Foto','photo'],['Video','video'],['Voice note','voice'],['Stiker','sticker'],['Dokumen','doc'],['Media lain','media'],['Reels IG','reel'],['VT TikTok','tiktok'],['Pesan dihapus','deleted'],['Panggilan','call']] },
  ig:{ name:'Instagram', rows:[['Reels terkirim','reel'],['VT TikTok terkirim','tiktok'],['Voice note','voice'],['Foto','photo'],['Video','video']] },
  tt:{ name:'TikTok',    rows:[['VT terkirim','tiktok']] }
};
const TABS = [['wa','WhatsApp','talk'],['ig','Instagram','camera'],['tt','TikTok','music']];

/* ========== PANDUAN AMBIL DATA ========== */
const GUIDE = {
   wa:{ title:'WhatsApp', steps:[
    'Buka chat yang mau dibuat Wrapped.',
    'Android: ketuk <b>titik tiga</b> di kanan atas → <b>Lainnya → Ekspor chat</b>. iPhone: ketuk <b>nama kontak</b> di atas chat → <b>Ekspor Chat</b>.',
    'Pilih <b>Tanpa media</b> (cepat, ukuran kecil) atau <b>Sertakan media</b> (foto, video, voice note ikut, hasil lebih lengkap dan ada galeri foto, tapi ZIP bisa besar).',
    'Simpan file <b>.zip</b> ke HP (Files/Drive), lalu pilih file ZIP itu di sini. Tidak perlu diekstrak.'
  ], note:'Dengan media: jumlah foto, video, dan voice note akurat, plus ada slide galeri foto. Tanpa media: tetap bisa, jumlah media dibaca dari keterangan di chat. Foto tidak diupload ke mana-mana. Untuk tes pertama, pakai tanpa media dulu karena ZIP besar bisa lambat di HP.' }, 
  ig:{ title:'Instagram', steps:[
    'Buka Instagram → <b>Profil → menu (tiga garis) → Pusat Akun</b>.',
    'Pilih <b>Informasi dan izin Anda → Unduh informasi Anda</b>.',
    'Pilih <b>Unduh atau transfer informasi</b>, lalu centang <b>Pesan</b> saja.',
    'Pilih format <b>JSON</b> (bukan HTML) dan rentang waktu <b>Sepanjang waktu</b>, lalu kirim permintaan.',
    'Tunggu notifikasi/email dari Instagram (beberapa menit sampai beberapa jam), lalu unduh file <b>ZIP</b>-nya.',
    'Ekstrak ZIP, buka folder <b>messages → inbox → (nama chat)</b>, lalu pilih semua file <b>message_1.json, message_2.json, ...</b> sekaligus di sini.'
  ], note:'Nama menu bisa sedikit beda tergantung versi aplikasi. Kalau chat besar, filenya terpecah jadi beberapa message_*.json, pilih semuanya.' },
  tt:{ title:'TikTok', steps:[
    'Buka TikTok → <b>Profil → menu (tiga garis) → Pengaturan dan privasi</b>.',
    'Pilih <b>Akun → Unduh data Anda</b>.',
    'Pilih format file <b>JSON</b>, lalu ketuk <b>Minta data</b>.',
    'Tunggu sampai statusnya siap di tab <b>Unduh data</b> (bisa beberapa hari), lalu unduh file ZIP-nya.',
    'Ekstrak ZIP, cari file JSON yang berisi <b>Direct Messages / Chat History</b>, lalu pilih file itu di sini.',
    'Kalau ada banyak chat di dalam file, pilih chat yang mau dipakai di dropdown yang muncul.'
  ], note:'Streak resmi tidak ada di file data, jadi isi angka streak dari aplikasi di kolom opsional. Nama file dan menu TikTok bisa berubah-ubah.' }
};
function renderGuide(){
  const g = GUIDE[S.src];
  $('guide').innerHTML = `<h3>${g.title}</h3><ol>${g.steps.map(s => `<li>${s}</li>`).join('')}</ol><div class="note">${g.note}</div>`;
}

/* ========== PARSER ========== */
const RE = /^\[?(\d{1,2})[\/.](\d{1,2})[\/.](\d{2,4}),?\s+(\d{1,2})[.:](\d{2})(?:[.:]\d{2})?(?:\s?([AaPp])\.?[Mm]\.?)?\]?\s?-?\s?([^:]+?):\s(.*)$/;
const RE_SYS = /^\[?\d{1,2}[\/.]\d{1,2}[\/.]\d{2,4},?\s+\d{1,2}[.:]\d{2}/;

// jenis media dari nama file (ZIP dengan media)
function fileKind(fn){
  const f = fn.toLowerCase();
  if (/^stk-|sticker|\.webp$/.test(f)) return 'sticker';
  if (/^ptt-|^aud-|audio|\.(opus|m4a|aac|mp3|ogg|amr)$/.test(f)) return 'voice';
  if (/^vid-|video|gif|\.(mp4|mov|3gp|mkv|avi)$/.test(f)) return 'video';
  if (/^img-|photo|\.(jpe?g|png|heic)$/.test(f)) return 'photo';
  return 'doc';
}
// nama file terlampir. Android: "IMG-xxx.jpg (file attached)", iPhone: "<attached: xxx.jpg>"
function fileOf(t){
  const x = t.trim();
  const m = x.match(/^(.+?\.\w{2,5})\s\((?:file attached|file terlampir)\)/i) || x.match(/^<(?:attached|terlampir):\s*(.+?)>/i);
  return m ? m[1] : null;
}
function typeOf(t){
  const x = t.trim();
  if (/instagram\.com\/(reel|reels|p)\//i.test(x)) return 'reel';
  if (/tiktok\.com|tiktokv\.com/i.test(x)) return 'tiktok';
  const f = fileOf(x); if (f) return fileKind(f);
  if (/^<?(?:stiker|sticker)\s(?:tidak disertakan|omitted)/i.test(x)) return 'sticker';
  if (/^<?(?:gambar|image)\s(?:tidak disertakan|omitted)/i.test(x)) return 'photo';
  if (/^<?(?:video|gif)\s(?:tidak disertakan|omitted)/i.test(x)) return 'video';
  if (/^<?(?:audio|voice message|pesan suara)\s(?:tidak disertakan|omitted)/i.test(x)) return 'voice';
  if (/^<?(?:dokumen|document)\s(?:tidak disertakan|omitted)/i.test(x)) return 'doc';
  if (/^<?(?:media omitted|media tidak disertakan)/i.test(x)) return 'media';
  if (/^(?:pesan ini dihapus|anda menghapus pesan ini|this message was deleted|you deleted this message)/i.test(x)) return 'deleted';
  if (/^(?:panggilan (?:suara|video)|(?:missed )?(?:voice|video) call)/i.test(x)) return 'call';
  return 'text';
}
function parseWA(text){
  const raw = [];
  let last = null;
  for (const line of text.replace(/[\u200e\u200f]/g,'').replace(/\u202f/g,' ').split(/\r?\n/)) {
    const m = line.match(RE);
    if (m) {
      last = { a:+m[1], b:+m[2], y:+m[3], h:+m[4], mi:+m[5], ap:m[6], user:m[7].trim(), text:m[8] };
      raw.push(last);
    } else if (RE_SYS.test(line)) {
      last = null;                     // pesan sistem (enkripsi, ganti subjek, dll), dilewati
    } else if (last) {
      last.text += ' ' + line;         // lanjutan pesan multi-baris
    }
  }
  // urutan tanggal: DD/MM (default) atau MM/DD, dideteksi otomatis dari data
  const mdy = raw.some(r => r.b > 12) && !raw.some(r => r.a > 12);
  return raw.map(r => {
    let y = r.y; if (y < 100) y += 2000;
    let h = r.h;
    if (r.ap) { const pm = r.ap.toLowerCase() === 'p'; if (pm && h < 12) h += 12; if (!pm && h === 12) h = 0; }
    return { user:r.user, ts:new Date(y, (mdy ? r.a : r.b) - 1, mdy ? r.b : r.a, h, r.mi), text:r.text, type:typeOf(r.text), file:fileOf(r.text) };
  });
}

// baca file WA: ZIP (dengan/tanpa media) atau TXT
async function loadWA(file){
  if (!/\.zip$/i.test(file.name)) return { msgs:parseWA(await readFile(file)), info:null };
  const z = await JSZip.loadAsync(file);
  const names = Object.keys(z.files).filter(n => !z.files[n].dir);
  const txts = names.filter(n => /\.txt$/i.test(n));
  if (!txts.length) throw new Error('Tidak ada file chat (.txt) di dalam ZIP');
  const pick = txts.find(n => /chat|whatsapp/i.test(n)) || txts[0];
  const msgs = parseWA(await z.files[pick].async('string'));
  const idx = {};
  names.forEach(n => { idx[n.split('/').pop().toLowerCase()] = n; });
  S.zip = { z, idx };
  return { msgs, info:{ media: names.filter(n => !/\.txt$/i.test(n)).length } };
}

// galeri foto (maks 5, tersebar merata) dari ZIP dengan media
function shrink(blob, max){
  return new Promise(res => {
    const img = new Image(), u = URL.createObjectURL(blob);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u); res(c.toDataURL('image/jpeg', .82));
    };
    img.onerror = () => { URL.revokeObjectURL(u); res(null); };
    img.src = u;
  });
}
async function loadGallery(msgs){
  S.gal = [];
  if (!S.zip) return;
  const ph = msgs.filter(m => m.type === 'photo' && m.file && S.zip.idx[m.file.toLowerCase()]);
  const n = Math.min(5, ph.length);
  for (let i = 0; i < n; i++) {
    try {
      const m = ph[Math.floor(i * ph.length / n)];
      const blob = await S.zip.z.files[S.zip.idx[m.file.toLowerCase()]].async('blob');
      const url = await shrink(blob, 560);
      if (url) S.gal.push(url);
    } catch (e) {}
  }
}
function showInfo(src, msgs, zi){
  const el = $('info');
  if (src !== 'wa') { el.className = 'info'; return; }
  const c = {}; msgs.forEach(m => c[m.type] = (c[m.type]||0) + 1);
  const withMedia = zi && zi.media > 0;
  el.innerHTML = (withMedia ? '<b>ZIP dengan media</b> terdeteksi' : zi ? '<b>ZIP tanpa media</b> terdeteksi' : '<b>File teks</b> terdeteksi')
    + ' • ' + fmt(msgs.length) + ' pesan'
    + (withMedia ? ' • ' + fmt(zi.media) + ' file media' + (S.gal.length ? ' • galeri foto aktif' : '') : '')
    + ((c.photo || c.video || c.voice) ? ' • ' + fmt(c.photo||0) + ' foto, ' + fmt(c.video||0) + ' video, ' + fmt(c.voice||0) + ' voice note' : '');
  el.className = 'info show';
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
const LAUGH = /(?:wk){2,}|(?:ha){2,}|(?:he){2,}|(?:xi){2,}|\blol\b|\blmao\b|\bawok+/g;

function streakOf(msgs, users){
  const days = {};
  msgs.forEach(m => { if (users.includes(m.user)) { const k = dn(m.ts); (days[k] = days[k] || new Set()).add(m.user); } });
  const both = Object.keys(days).map(Number).filter(k => days[k].size >= 2).sort((a,b)=>a-b);
  let best = 0, run = 0, prev = null;
  both.forEach(k => { run = (prev !== null && k === prev+1) ? run+1 : 1; best = Math.max(best, run); prev = k; });
  const cur = (prev !== null && dn(new Date()) - prev <= 1) ? run : 0;
  return { best, cur };
}

function compute(all, full){
  const c = {}; all.forEach(m => c[m.user] = (c[m.user]||0) + 1);
  const users = top(c,2).map(x => x[0]);
  const msgs = all.filter(m => users.includes(m.user));
  const per = f => Object.fromEntries(users.map(u => [u, msgs.filter(m => m.user===u && f(m)).length]));
  const zero = () => Object.fromEntries(users.map(u => [u, 0]));

  const hours = Array(24).fill(0), wd = Array(7).fill(0), days = {}, emo = {};
  const heat = Array.from({length:7}, () => Array(24).fill(0)), mon = Array(12).fill(0);
  const words = {}, wPer = {}, wTop = {};
  const wTotal = zero(), night = zero(), laugh = zero(), emoN = zero(), burst = zero();
  users.forEach(u => wPer[u] = {});

  let run = 0, runU = null;
  msgs.forEach(m => {
    const h = m.ts.getHours(), d = m.ts.getDay();
    hours[h]++; wd[d]++; heat[d][h]++; mon[m.ts.getMonth()]++;
    if (h < 5) night[m.user]++;
    const k = dn(m.ts); days[k] = (days[k]||0) + 1;
    if (m.user === runU) run++; else { runU = m.user; run = 1; }
    if (run === 5) burst[m.user]++;
    if (m.type === 'text') {
      const low = m.text.toLowerCase();
      wTotal[m.user] += low.split(/\s+/).filter(Boolean).length;
      laugh[m.user] += (low.match(LAUGH) || []).length;
      low.split(/[^a-z0-9]+/).forEach(w => {
        if (w.length > 2 && !STOP.has(w) && !/^\d+$/.test(w)) {
          words[w] = (words[w]||0) + 1;
          wPer[m.user][w] = (wPer[m.user][w]||0) + 1;
        }
      });
      const em = m.text.match(/\p{Extended_Pictographic}/gu) || [];
      emoN[m.user] += em.length;
      em.forEach(e => emo[e] = (emo[e]||0) + 1);
    }
  });
  users.forEach(u => wTop[u] = top(wPer[u], 3));

  // buka obrolan duluan (jeda >6 jam) & rata-rata balas
  const rs = zero(), rc = zero(), st = zero();
  msgs.forEach((m, i) => {
    const p = msgs[i-1];
    if (!p || m.ts - p.ts > 6*36e5) st[m.user]++;
    else if (p.user !== m.user) { rs[m.user] += m.ts - p.ts; rc[m.user]++; }
  });
  const reply = {}; users.forEach(u => reply[u] = rc[u] ? Math.round(rs[u]/rc[u]/6e4) : 0);

  const sent = per(() => true), textN = per(m => m.type === 'text');
  const avgW = {}, nightR = {};
  users.forEach(u => { avgW[u] = textN[u] ? wTotal[u]/textN[u] : 0; nightR[u] = sent[u] ? night[u]/sent[u] : 0; });

  const dk = Object.keys(days).map(Number).sort((a,b)=>a-b);
  let gap = 0; for (let i = 1; i < dk.length; i++) gap = Math.max(gap, dk[i]-dk[i-1]-1);

  const td = top(days,1)[0];
  const types = {};
  ['reel','tiktok','media','voice','photo','video','sticker','doc','deleted','call'].forEach(t => types[t] = per(m => m.type === t));

  return {
    users, total: msgs.length, sent, wTotal, wTop, types, starters: st, reply,
    night, nightR, laugh, emoN, burst, avgW, shareN: per(m => m.type==='reel' || m.type==='tiktok'),
    heat, mon, first: msgs[0].ts, activeDays: dk.length, gap,
    streak: streakOf(full, users),
    peakHour: hours.indexOf(Math.max(...hours)),
    peakDay: HARI[wd.indexOf(Math.max(...wd))],
    busiest: td ? { date:new Date(td[0]*864e5), n:td[1] } : null,
    words: top(words,5), emoji: top(emo,5)
  };
}

/* ========== HELPER TAMPILAN ========== */
const nm = u => { const n = (S.alias[u] || u).trim(); return S.censor ? n.slice(0,1) + '***' : n; };
const short = u => esc(nm(u).split(/\s+/)[0]);
const fmt = n => n.toLocaleString('id-ID');
const pct = (v, t) => t ? Math.round(v / t * 100) : 0;

function avatar(u){
  const s = S.pp[u];
  return s ? `<div class="av" style="background-image:url('${s}')"></div>`
           : `<div class="av">${esc(String(nm(u)[0] || '?').toUpperCase())}</div>`;
}
function pair(title, obj, suffix=''){
  const [a,b] = S.stats.users;
  return `<div class="t"><small>${title}</small><div class="pr">
    <div class="a">${short(a)}<b>${fmt(obj[a])}${suffix}</b></div>
    <div class="b">${short(b)}<b>${fmt(obj[b])}${suffix}</b></div></div></div>`;
}

function miniPair(title, obj){
  const [a,b] = S.stats.users;
  return `<div class="t mini"><small>${title}</small><div class="pr">
    <div class="a">${short(a)}<b>${fmt(obj[a])}</b></div>
    <div class="b">${short(b)}<b>${fmt(obj[b])}</b></div></div></div>`;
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

/* dekorasi latar (confetti / bintang) dengan posisi acak yang konsisten */
function rnd(seed){ let x = seed * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
function deco(i, t){
  if (S.deco === 'none') return '<div class="deco"></div>';
  const r = rnd(i + 7), cols = [t.c1, t.c2, t.acc];
  let h = '<div class="deco">';
  if (S.deco === 'stars') {
    for (let k = 0; k < 14; k++) {
      const sz = 8 + r()*18;
      h += `<svg class="dc" style="left:${(r()*100).toFixed(1)}%;top:${(r()*100).toFixed(1)}%;opacity:${(.15 + r()*.35).toFixed(2)}" width="${sz.toFixed(0)}" height="${sz.toFixed(0)}" viewBox="0 0 24 24"><path fill="${cols[k%3]}" d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z"/></svg>`;
    }
  } else {
    for (let k = 0; k < 26; k++) {
      const w = 5 + r()*7, hh = w * (r() > .5 ? 1 : 2.2), round = r() > .5 ? '50%' : '2px';
      h += `<span class="dc" style="left:${(r()*100).toFixed(1)}%;top:${(r()*100).toFixed(1)}%;width:${w.toFixed(0)}px;height:${hh.toFixed(0)}px;background:${cols[k%3]};border-radius:${round};transform:rotate(${(r()*360).toFixed(0)}deg);opacity:${(.2 + r()*.45).toFixed(2)}"></span>`;
    }
  }
  return h + '</div>';
}

function slide(i, body, t, period){
  const H = { '916':640, '45':450, '11':360 }[S.ratio], k = H / 640, W = 360 / k;
  return `<div class="sw"><div class="slide st-${S.style}" style="height:${H}px;--bg:${t.bg};--c1:${t.c1};--c2:${t.c2};--txt:${t.txt};--card:${t.card}"><div class="in" style="width:${W}px;height:640px;transform:scale(${k})">${deco(i,t)}<div class="ct"><div class="bd">${body}</div><div class="foot">Chat Wrapped • ${period}</div></div></div></div></div>`;
}

function heatHTML(hm){
  const mx = Math.max(1, ...hm.flat());
  let h = '<div class="hm">';
  for (let d = 0; d < 7; d++) {
    h += `<span>${HARI[d].slice(0,3)}</span>`;
    for (let hr = 0; hr < 24; hr++) h += `<i style="opacity:${(.1 + .9*hm[d][hr]/mx).toFixed(2)}"></i>`;
  }
  return h + '</div><div class="hx"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>';
}
function monthHTML(mon){
  const mx = Math.max(1, ...mon);
  return '<div class="mc">' + mon.map((v,i) => `<div><i style="height:${Math.max(4, Math.round(v/mx*68))}px"></i><span>${BLN[i]}</span></div>`).join('') + '</div>';
}

/* ========== RENDER SEMUA SLIDE ========== */
function render(){
  if (!S.stats) return;
  const s = S.stats, [a,b] = s.users, cfg = P[S.plat], t = theme();
  const period = S.year ? S.year : 'ALL TIME';
  const fd = d => d.toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' });
  const bd = s.busiest ? fd(s.busiest.date) : '-';
  const sl = [];

  // 1. cover
  sl.push(`<div class="cov">
    <span class="badge">${cfg.name}</span>
    <h1 class="big1">${period}<br>WRAPPED</h1>
    <div class="sub">chat antara kalian berdua</div>
    <div class="duo">
      <div class="who a">${avatar(a)}${esc(nm(a))}</div>
      <div class="mid">${ic('heart', t.c2, 32, t.c2)}</div>
      <div class="who b">${avatar(b)}${esc(nm(b))}</div>
    </div>
    <div class="big"><b>${fmt(s.total)}</b><span>total pesan • ${fmt(s.wTotal[a] + s.wTotal[b])} kata</span></div>
  </div>`);

  // 2. siapa paling aktif
  sl.push(`<h2 class="ttl">Siapa paling aktif?</h2>
    ${bar(ic('bars', t.acc, 14) + 'Total chat', s.sent, 'chat')}
    ${bar(ic('pen', t.acc, 14) + 'Total kata', s.wTotal, 'kata')}
    ${pair('Buka obrolan duluan', s.starters, 'x')}
    ${pair('Rata-rata waktu balas', s.reply, ' mnt')}`);

  // 3. penghargaan
  const aw = [];
  const la = leader(s.sent); if (la) aw.push(['crown','Paling aktif', short(la), pct(s.sent[la], s.total) + '% dari semua chat']);
  const lw = leader(s.wTotal); if (lw) aw.push(['talk','Paling cerewet', short(lw), fmt(s.wTotal[lw]) + ' kata']);
  if (s.reply[a] && s.reply[b]) { const lr = leader(s.reply, false); if (lr) aw.push(['zap','Paling cepat balas', short(lr), s.reply[lr] + ' menit rata-rata']); }
  const ls = leader(s.starters); if (ls) aw.push(['rocket','Paling sering mulai', short(ls), s.starters[ls] + 'x buka obrolan']);
  if (aw.length) sl.push(`<h2 class="ttl">Penghargaan</h2><div class="awards">${aw.map(x => `<div class="aw"><div class="chip">${ic(x[0], t.acc, 20)}</div><span>${x[1]}</span><b>${x[2]}</b><span>${x[3]}</span></div>`).join('')}</div>`);

  // 4. gelar lucu
  const T = [];
  const add = (i, title, obj, d, hw=true) => { if (obj[a] + obj[b] <= 0) return; const l = leader(obj, hw); if (l) T.push([i, title, l, d(l)]); };
  add('moon','Si Paling Tengah Malam', s.nightR, u => s.night[u] + ' pesan jam 00–05');
  add('smile','Raja / Ratu Ketawa', s.laugh, u => s.laugh[u] + 'x wkwk / haha');
  add('pen','Si Paling Panjang Ngetik', s.avgW, u => s.avgW[u].toFixed(1).replace('.',',') + ' kata per pesan');
  add('zap','Si Paling Spam', s.burst, u => s.burst[u] + 'x kirim 5+ chat beruntun');
  add('sparkles','Si Paling Emoji', s.emoN, u => fmt(s.emoN[u]) + ' emoji');
  add('rocket','Tukang Share', s.shareN, u => s.shareN[u] + ' Reels / VT');
  add('camera','Tukang Foto', s.types.photo, u => s.types.photo[u] + ' foto dikirim');
  add('mic','Raja Voice Note', s.types.voice, u => s.types.voice[u] + ' voice note');
  add('trash','Si Paling Hapus Pesan', s.types.deleted, u => s.types.deleted[u] + 'x pesan dihapus');
  if (T.length) sl.push(`<h2 class="ttl">Gelar kalian</h2>${T.slice(0,6).map(x => `<div class="t ti"><div class="chip">${ic(x[0], t.acc, 20)}</div><div><small>${x[1]}</small><b>${short(x[2])}</b><span>${x[3]}</span></div></div>`).join('')}`);

  // 5. kata & emoji
  sl.push(`<h2 class="ttl">Kata favorit</h2>
    <div class="t"><small>Kalian berdua</small>${s.words.map((x,i) => `<div class="rk"><b>${i+1}</b><span>${esc(x[0])}</span><em>${x[1]}x</em></div>`).join('') || '-'}</div>
    <div class="t"><small>Masing-masing</small><div class="wd"><b>${short(a)}</b>: ${s.wTop[a].map(x => esc(x[0]) + ' (' + x[1] + ')').join(', ') || '-'}<br><span class="bb">${short(b)}</span>: ${s.wTop[b].map(x => esc(x[0]) + ' (' + x[1] + ')').join(', ') || '-'}</div></div>
    <div class="t"><small>Emoji favorit</small><div class="v">${s.emoji.map(e => e[0]).join(' ') || '-'}</div></div>`);

  // 6. waktu & grafik
  sl.push(`<h2 class="ttl">Kapan kalian ngobrol?</h2>
    <div class="t"><small>${ic('clock', t.acc, 14)}Heatmap jam & hari</small>${heatHTML(s.heat)}</div>
    <div class="t"><small>${ic('bars', t.acc, 14)}Chat per bulan</small>${monthHTML(s.mon)}</div>
    <div class="two">
      <div class="t"><small>Jam ramai</small><div class="v">${String(s.peakHour).padStart(2,'0')}:00</div></div>
      <div class="t"><small>Hari ramai</small><div class="v">${s.peakDay}</div></div>
    </div>`);

  // 7. momen spesial
  sl.push(`<h2 class="ttl">Momen spesial</h2>
    <div class="t"><small>${ic('flame', t.acc, 14)}Tanggal terheboh</small><div class="v">${bd}</div><div class="s">${s.busiest ? fmt(s.busiest.n) + ' pesan dalam sehari' : ''}</div></div>
    <div class="t"><small>${ic('calendar', t.acc, 14)}Chat pertama di periode ini</small><div class="v">${fd(new Date(Date.UTC(s.first.getFullYear(), s.first.getMonth(), s.first.getDate())))}</div></div>
    <div class="two">
      <div class="t"><small>Hari aktif</small><div class="v">${fmt(s.activeDays)}</div></div>
      <div class="t"><small>Jeda terlama</small><div class="v">${fmt(s.gap)} hari</div></div>
    </div>`);

  // 8. berbagi + streak (khusus platform)
  let streakHTML = '';
  if (S.plat === 'tt') {
    const manual = +$('manualStreak').value;
    const cur = manual > 0 ? manual : s.streak.cur;
    streakHTML = `<div class="t streak"><div class="n">${ic('flame', '#fff', 48, '#ffb300')}${fmt(cur)}</div>
      <div class="l">hari streak berjalan kita${manual > 0 ? '' : ' (dihitung dari data)'}</div>
      <div class="l" style="opacity:.85;margin-top:4px">Streak terlama: ${fmt(s.streak.best)} hari</div></div>`;
  }
  const rowsArr = cfg.rows.filter(r => s.types[r[1]][a] + s.types[r[1]][b] > 0 || (S.plat === 'tt' && r[1] === 'tiktok'));
  const rowsHTML = rowsArr.length > 3
    ? '<div class="mg">' + rowsArr.map(r => miniPair(r[0], s.types[r[1]])).join('') + '</div>'
    : rowsArr.map(r => pair(r[0], s.types[r[1]])).join('');
  if (streakHTML || rowsHTML) sl.push(`<h2 class="ttl">${S.plat === 'tt' ? 'Streak & VT' : 'Yang kalian kirim'}</h2>${streakHTML}${rowsHTML}`);

    // galeri foto (hanya kalau ZIP berisi media)
  if (S.gal && S.gal.length && $('gallery').checked)
    sl.push(`<h2 class="ttl">Momen di chat kalian</h2><div class="gal${S.gal.length % 2 ? ' odd' : ''}${S.gal.length === 1 ? ' n1' : ''}">${S.gal.map(u => `<div class="ph" style="background-image:url('${u}')"></div>`).join('')}</div>`);
  
  // 9. penutup
  sl.push(`<div class="cov"><div class="chip big">${ic('heart', t.c2, 34, t.c2)}</div>
    <h2 class="ttl" style="font-size:30px">Terima kasih<br>sudah ngobrol</h2>
    <div class="sub">${esc(nm(a))} &amp; ${esc(nm(b))}</div>
    <div class="big" style="margin-top:22px"><b>${fmt(s.total)}</b><span>pesan sepanjang ${period}</span></div></div>`);

  const keep = $('track').scrollLeft;
  $('track').innerHTML = sl.map((html, i) => slide(i, html, t, period)).join('');
  $('track').scrollLeft = keep;
  $('result').style.display = 'block';
  upCount();
}

/* ========== NAVIGASI SLIDE ========== */
const STEP = 374; // lebar slide 360 + jarak 14
const curIdx = () => Math.round($('track').scrollLeft / STEP);
function upCount(){ const n = $('track').children.length; $('count').textContent = (Math.min(curIdx(), n-1) + 1) + ' / ' + n; }

/* ========== DOWNLOAD & SHARE ========== */
async function shot(el){
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:0;top:0;z-index:-1;';
  box.appendChild(el.cloneNode(true));
  document.body.appendChild(box);
  try { return await html2canvas(box.firstChild, { scale:3, backgroundColor:null, useCORS:true }); }
  finally { box.remove(); }
}
const toBlob = c => new Promise(r => c.toBlob(r, 'image/png'));
function saveBlob(blob, name){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const slideEl = i => $('track').children[i].firstElementChild;
const baseName = () => 'wrapped-' + S.plat + '-' + (S.year || 'all');
async function busy(btn, label, fn){
  const old = btn.innerHTML; btn.disabled = true; btn.textContent = label;
  try { await fn(); } catch (e) { alert('Gagal: ' + e.message); }
  btn.innerHTML = old; btn.disabled = false;
}

$('dlOne').onclick = () => busy($('dlOne'), 'Memproses...', async () => {
  const i = Math.min(curIdx(), $('track').children.length - 1);
  saveBlob(await toBlob(await shot(slideEl(i))), baseName() + '-' + (i+1) + '.png');
});
$('dlAll').onclick = () => busy($('dlAll'), 'Membuat ZIP...', async () => {
  const zip = new JSZip(), n = $('track').children.length;
  for (let i = 0; i < n; i++) zip.file('slide-' + (i+1) + '.png', await toBlob(await shot(slideEl(i))));
  saveBlob(await zip.generateAsync({ type:'blob' }), baseName() + '.zip');
});
$('share').onclick = () => busy($('share'), 'Memproses...', async () => {
  const i = Math.min(curIdx(), $('track').children.length - 1);
  const blob = await toBlob(await shot(slideEl(i))), name = baseName() + '-' + (i+1) + '.png';
  const file = new File([blob], name, { type:'image/png' });
  if (navigator.canShare && navigator.canShare({ files:[file] })) await navigator.share({ files:[file], title:'Chat Wrapped' });
  else { saveBlob(blob, name); alert('Perangkat ini tidak mendukung share langsung, jadi gambarnya didownload.'); }
});

/* ========== UI ========== */
function renderTabs(){
  $('tabs').innerHTML = TABS.map(t => `<button class="tab ${S.src === t[0] ? 'on' : ''}" data-s="${t[0]}">${ic(t[2], S.src === t[0] ? '#fff' : '#aaa', 22)}<span>${t[1]}</span></button>`).join('');
  document.querySelectorAll('.tab').forEach(b => b.onclick = () => setSrc(b.dataset.s));
}
function setSrc(v){
  S.src = v;
  $('ttChat').style.display = 'none';
  $('ttOpt').style.display = v === 'tt' ? 'block' : 'none';
  $('file').accept = v === 'wa' ? '.zip,.txt,application/zip,application/x-zip-compressed' : '.json';
  $('file').value = ''; showName();
  renderTabs(); renderGuide();
}
function renderThemes(){
  $('themes').innerHTML = Object.entries(THEMES).map(([k,v]) => `<button data-v="${k}" class="${S.theme === k ? 'on' : ''}"><i style="background:${v.sw || v.bg}"></i>${v.name}</button>`).join('');
  document.querySelectorAll('#themes button').forEach(b => b.onclick = () => { S.theme = b.dataset.v; renderThemes(); render(); });
}
document.querySelectorAll('.seg').forEach(g => {
  g.querySelectorAll('button').forEach(b => b.onclick = () => {
    S[g.dataset.key] = b.dataset.v;
    g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    render();
  });
});
$('censor').onchange = e => { S.censor = e.target.checked; render(); };
$('gallery').onchange = () => render();

function buildPP(){
  $('ppBox').innerHTML = S.stats.users.map((u,i) =>
    `<div class="ppRow"><input type="text" data-n="${i}" value="${esc(u)}" placeholder="Nama di kartu"><small>Foto profil ${esc(u)}</small><input type="file" accept="image/*" data-u="${i}"></div>`).join('');
  document.querySelectorAll('#ppBox input[type=text]').forEach(inp => {
    inp.oninput = () => { const u = S.stats.users[+inp.dataset.n]; S.alias[u] = inp.value.trim(); render(); };
  });
  document.querySelectorAll('#ppBox input[type=file]').forEach(inp => {
    inp.onchange = async () => {
      if (!inp.files[0]) return;
      S.pp[S.stats.users[+inp.dataset.u]] = await readURL(inp.files[0]);
      render();
    };
  });
}

/* dropzone */
function showName(){
  const f = [...$('file').files];
  $('fileName').textContent = f.length ? (f.length === 1 ? f[0].name : f.length + ' file dipilih') : 'Belum ada file';
}
// Tombol pemilih file bekerja di browser Android/iOS maupun desktop.
$('chooseFile').addEventListener('click', () => $('file').click());
['dragover','dragenter'].forEach(e => $('drop').addEventListener(e, ev => {
  ev.preventDefault(); $('drop').classList.add('hot');
}));
['dragleave','drop'].forEach(e => $('drop').addEventListener(e, ev => {
  ev.preventDefault(); $('drop').classList.remove('hot');
}));
$('drop').addEventListener('drop', ev => {
  const files = ev.dataTransfer && ev.dataTransfer.files;
  if (files && files.length) {
    try { $('file').files = files; showName(); }
    catch (_) { alert('Pemilihan dengan seret-lepas tidak didukung browser ini. Gunakan tombol Pilih file dari HP.'); }
  }
});
$('file').onchange = showName;

/* nav carousel */
$('track').addEventListener('scroll', upCount);
$('prev').onclick = () => $('track').scrollTo({ left:(curIdx()-1) * STEP, behavior:'smooth' });
$('next').onclick = () => $('track').scrollTo({ left:(curIdx()+1) * STEP, behavior:'smooth' });

/* ========== BUAT WRAPPED ========== */
$('go').onclick = () => busy($('go'), 'Membaca file...', async () => {
  const src = S.src, files = [...$('file').files];
  if (!files.length) return alert('Pilih file dulu');
  let msgs = [], zipInfo = null;
  S.zip = null; S.gal = [];
  try {
    if (src === 'wa') { const r = await loadWA(files[0]); msgs = r.msgs; zipInfo = r.info; }
    else if (src === 'ig') { for (const f of files) msgs = msgs.concat(parseIG(JSON.parse(await readFile(f)))); }
    else { const r = parseTT(JSON.parse(await readFile(files[0]))); if (!r) return; msgs = r; }
  } catch (e) { return alert('Gagal baca file: ' + e.message); }

  msgs.sort((a,b) => a.ts - b.ts);
  const year = +$('year').value;
  const filtered = year ? msgs.filter(m => m.ts.getFullYear() === year) : msgs;
  if (!filtered.length) return alert('Tidak ada pesan di tahun ' + year + '. Cek tahun / format file.');

  const stats = compute(filtered, msgs);
  if (stats.users.length < 2) return alert('Butuh minimal 2 orang dalam chat.');

  if (src === 'wa') { $('go').textContent = 'Menyiapkan foto...'; await loadGallery(filtered); }
  showInfo(src, filtered, zipInfo);

  S.year = year; S.plat = src; S.stats = stats; S.pp = {}; S.alias = {};
  buildPP(); render();
  $('track').scrollLeft = 0; upCount();
  $('result').scrollIntoView({ behavior:'smooth' });
});

/* ========== INIT ========== */
$('logo').innerHTML = ic('talk', '#fff', 34, '#ffffff33');
$('dropIcon').innerHTML = ic('upload', '#ff8fb3', 30);
$('go').innerHTML = ic('sparkles', '#fff', 18) + 'Buat Wrapped';
$('dlOne').innerHTML = ic('down', '#fff', 18) + 'Download slide ini';
$('dlAll').innerHTML = ic('down', '#fff', 18) + 'Download semua (ZIP)';
$('share').innerHTML = ic('share', '#fff', 18) + 'Bagikan';
$('prev').innerHTML = ic('left', '#fff', 20);
$('next').innerHTML = ic('right', '#fff', 20);
renderThemes();
setSrc('wa');
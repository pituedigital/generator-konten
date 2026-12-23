"use strict";
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const FLOW = ["Positioning","4 Pilar","Rencana 7 Hari","Hook","Reels","Caption + SEO","Posting","Evaluasi","Ulangi Pemenang"];
const PILAR = [
  {nama:"Ajar 1 Masalah",jenis:"Edukasi",format:"Reels tutorial / carousel",emosi:"“Akhirnya paham”",cta:"Save / kirim ke teman",isi:"Satu masalah kecil, selesai tuntas dalam satu postingan."},
  {nama:"Bongkar Kesalahan & Mitos",jenis:"Koreksi",format:"Reels",emosi:"Kaget / penasaran",cta:"Kirim ke teman",isi:"Luruskan hal yang selama ini dipercaya penonton, dengan bukti."},
  {nama:"Relatable",jenis:"Hiburan",format:"Reels pendek",emosi:"“Ini gue banget”",cta:"Tag / kirim ke teman",isi:"Situasi sehari-hari penonton, diceritakan apa adanya."},
  {nama:"Bukti & Proses",jenis:"Kepercayaan",format:"Reels / carousel before–after",emosi:"Percaya",cta:"Follow untuk seri berikutnya",isi:"Tunjukkan proses dan hasil nyata, bukan cuma klaim."}
];
const FORMULA = [
  {rentang:"0–2 dtk",lebar:7,judul:"Hook + janji payoff",isi:"Tanpa intro, tanpa salam pembuka. Langsung ke janji hasilnya.",warna:"#1e4fd8"},
  {rentang:"2–5 dtk",lebar:10,judul:"Masalah penonton",isi:"Sebut masalah yang sedang mereka rasakan, pakai kata-kata mereka.",warna:"#3b6fe0"},
  {rentang:"5–20 dtk",lebar:50,judul:"Tiga beat inti",isi:"Satu poin per beat, teks besar di layar, potong semua jeda kosong.",warna:"#6d93ea"},
  {rentang:"20–27 dtk",lebar:23,judul:"Hasil / bukti",isi:"Tunjukkan hasil, bukti, atau contoh nyata — bukan sekadar teori.",warna:"#f59e0b"},
  {rentang:"27–30 dtk",lebar:10,judul:"CTA spesifik",isi:"“Kirim ke teman yang…”, “Simpan untuk…”, atau “Follow untuk bagian berikutnya”.",warna:"#0e7a4d"}
];
const WEEKS = [
  {judul:"Minggu 1",fokus:"Fondasi & Tes Hook",hari:["Positioning + perbaiki bio","Tentukan 4 pilar","Buat 15 hook, pilih 5","Produksi batch 5 konten","Posting Reels edukasi","Posting carousel save","Posting Reels mitos + catat metrik awal"]},
  {judul:"Minggu 2",fokus:"Kejar Sends",hari:["Evaluasi hook minggu 1","Reels masalah kecil","Carousel checklist","Reels relatable","Produksi batch","Reels tutorial","Evaluasi sends per reach"]},
  {judul:"Minggu 3",fokus:"Ulangi Pemenang",hari:["Pilih 2 konten terbaik","Buat variasi hook pemenang 1","Carousel dari Reels terbaik","Variasi hook pemenang 2","Reels bukti / proses","Reels mitos baru","Evaluasi lengkap pakai Prompt 8"]},
  {judul:"Minggu 4",fokus:"Skala Format Terbaik",hari:["Tentukan format andalan","Reels format andalan","Carousel format andalan","Reels relatable","Produksi batch minggu berikutnya","Reels tutorial lanjutan","Reels bukti / hasil 30 hari","Evaluasi akhir","Susun rencana 30 hari berikutnya dari data"]}
];
const PREPOST = ["Hook muncul di 2 detik pertama","Tidak ada intro bertele-tele","Teks di layar terbaca jelas","Subtitle ada","Payoff sesuai janji hook","Ada alasan untuk kirim / simpan","Caption baris pertama kuat","Frasa pencarian masuk natural","3–5 hashtag relevan","Siap balas komentar di jam pertama"];
const TOTAL_DAYS = WEEKS.reduce((a,w)=>a+w.hari.length,0);

const KEY = "pituedigital-konten-v1";
let state = {form:{niche:"",bio:"",target:"",masalah:"",bukti:"",gaya:"",frekuensi:"5"},done30:[],prepost:[],promptChecks:{},tracker:[]};
try { const raw = localStorage.getItem(KEY); if (raw) state = {...state, ...JSON.parse(raw), form:{...state.form, ...(JSON.parse(raw).form||{})}}; } catch(e) {}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} }
const toggle = (arr,v) => arr.includes(v) ? arr.filter(x=>x!==v) : [...arr,v];

function prompts(){
  const n=(v,d)=> (v&&v.trim()) ? v.trim() : d;
  const f=state.form;
  const t=n(f.niche,"[niche]"), r=n(f.bio,"[bio]"), l=n(f.target,"[target]"), u=n(f.masalah,"[masalah]"),
        o=n(f.bukti,"[bukti]"), i=n(f.gaya,"[gaya]"), a=n(f.frekuensi,"[frekuensi]");
  const dataTracker = state.tracker.length
    ? state.tracker.map(p=>`- ${p.tanggal} | ${p.judul} | pilar ${p.pilar} | reach ${p.reach}, likes ${p.likes}, sends ${p.sends}, saves ${p.saves}, rata-rata watch time ${p.watch} detik, durasi ${p.durasi} detik`).join("\n")
    : "[tempel data: judul, reach, likes, sends, saves, rata-rata watch time, durasi video]";
  return [
    {id:"p1",tahap:"Positioning Profil",tujuan:"Menentukan janji akun dan bio yang bikin orang paham dalam 3 detik.",
     teks:`Bertindaklah sebagai strategist pertumbuhan Instagram yang berpengalaman menumbuhkan akun dari nol. Data saya: niche ${t}, bio saat ini ${r}, target penonton ${l}, masalah utama mereka ${u}, bukti/pengalaman saya ${o}. Buat 3 opsi positioning. Setiap opsi berisi: janji utama 1 kalimat, bio maksimal 150 karakter dalam 3 baris, siapa yang cocok dan tidak cocok follow, 5 jenis postingan yang harus saya hentikan, dan alasan orang mau follow dalam 3 detik pertama melihat profil. Terakhir pilih 1 opsi terbaik, jelaskan alasannya dan risikonya. Hindari klaim berlebihan yang tidak bisa saya buktikan.`,
     simpan:["1 positioning terpilih","Bio final 3 baris","Daftar postingan yang dihentikan"]},
    {id:"p2",tahap:"Empat Pilar Konten",tujuan:"Mengubah positioning jadi 4 pilar yang bisa diulang tiap minggu.",
     teks:`Berdasarkan positioning terpilih ini: [tempel hasil Prompt 1]. Niche saya ${t}, target penonton ${l}. Buat 4 pilar konten yang mencampur edukasi, hiburan, dan konten relatable. Sajikan dalam tabel: nama pilar, tujuan utama (reach, save/share, atau kepercayaan), emosi yang ingin ditimbulkan, format terbaik (Reels atau carousel), 5 angle postingan, 1 contoh hook, dan CTA yang cocok. Pastikan keempat pilar bisa diulang setiap minggu tanpa cepat kehabisan ide.`,
     simpan:["Tabel 4 pilar final","5 angle per pilar","CTA tiap pilar"]},
    {id:"p3",tahap:"Rencana Konten 7 Hari",tujuan:"Menyusun seminggu konten yang mengejar watch time, sends, dan likes per reach.",
     teks:`Buat rencana konten 7 hari untuk niche ${t} dengan frekuensi posting ${a} kali per minggu. Pilar saya: [tempel hasil Prompt 2]. Rencana harus memprioritaskan tiga sinyal Instagram: watch time, sends per reach, dan likes per reach. Sajikan dalam tabel: hari, pilar, format, ide spesifik, hook pembuka, tujuan postingan (menjangkau orang baru, mengajar, atau membangun kepercayaan), CTA, dan 1 metrik utama yang harus saya periksa setelah posting. Seimbangkan konten untuk reach, konten untuk disimpan/dikirim ke teman, dan konten bukti/kepercayaan.`,
     simpan:["Tabel rencana 7 hari","Hook pembuka tiap hari","Metrik utama tiap postingan"]},
    {id:"p4",tahap:"Lima Belas Hook",tujuan:"Membuat bank hook pendek yang menjanjikan payoff spesifik.",
     teks:`Buat 15 hook pembuka untuk Reels dan carousel niche ${t} dengan target penonton ${l} yang masalah utamanya ${u}. Setiap hook maksimal 9 kata. Bagi menjadi 5 gaya, masing-masing 3 hook: klaim berani, kesalahan yang harus dihindari, rahasia yang jarang dibahas, hasil cepat, dan pertanyaan. Hook tidak boleh clickbait kosong, harus menjanjikan payoff spesifik yang benar-benar bisa dibuktikan di dalam konten. Beri skor 1-10 untuk rasa penasaran dan kejelasan, lalu tandai 5 hook terkuat.`,
     simpan:["15 hook + skornya","5 hook terkuat ditandai","Payoff tiap hook terkuat"]},
    {id:"p5",tahap:"Dua Puluh Ide Reels",tujuan:"Menghasilkan ide Reels siap produksi, lengkap dengan beat dan alasan share.",
     teks:`Buat 20 ide Reels untuk niche ${t}, target penonton ${l}. Setiap ide disajikan dalam tabel: hook, beat 1, beat 2, beat 3, teks yang tampil di layar, payoff di akhir, alasan spesifik seseorang mau mengirimnya ke teman, CTA, dan estimasi durasi di bawah 30 detik. Fokus pada ide yang menyelesaikan 1 masalah kecil, membantah mitos, atau membuat penonton merasa 'ini benar banget'. Hindari ide generik yang bisa dipakai akun niche apa pun.`,
     simpan:["5–7 ide pertama untuk diproduksi","Alasan share tiap ide terpilih","Estimasi durasi tiap ide"]},
    {id:"p6",tahap:"Lima Caption",tujuan:"Menulis caption yang menambah nilai, bukan mengulang isi video.",
     teks:`Untuk ide postingan ini: [tempel ide terpilih], niche ${t}, buat 5 pilihan caption dengan gaya bahasa ${i}. Setiap caption dibuka baris pertama yang kuat, berisi 1 tips praktis dalam bahasa sederhana, menyertakan contoh nyata dari pengalaman saya: ${o}, dan ditutup pertanyaan spesifik atau ajakan mengirimkannya ke teman yang membutuhkan. Jangan mengulang persis kata-kata di video. Tandai caption yang paling berpotensi dikirim ke teman dan jelaskan alasannya.`,
     simpan:["1 caption terpilih","Baris pertama caption","Penutup: pertanyaan / ajakan kirim"]},
    {id:"p7",tahap:"SEO Instagram",tujuan:"Memasukkan frasa pencarian penonton secara natural ke teks, caption, dan alt text.",
     teks:`Sarankan 10 frasa pencarian yang benar-benar diketik target penonton ${l} di pencarian Instagram untuk niche ${t}. Untuk setiap frasa buat: 1 baris teks di layar, kalimat pertama caption, alt text deskriptif yang natural, dan 3 sampai 5 hashtag relevan. Masukkan frasa pencarian secara alami, jangan keyword stuffing, dan jangan memakai hashtag yang terlalu umum.`,
     simpan:["10 frasa pencarian","Alt text siap pakai","Set hashtag per frasa"]},
    {id:"p8",tahap:"Bonus: Evaluasi Data",tujuan:"Membaca angka postingan untuk memutuskan apa yang diulang dan dihentikan.",
     teks:`Analisis data postingan saya berikut ini:\n${dataTracker}\nHitung likes per reach, sends per reach, dan rasio watch time terhadap durasi. Urutkan postingan terbaik untuk menjangkau non-followers dan terbaik untuk followers. Temukan pola pada hook, pilar, dan format yang menang. Rekomendasikan 5 variasi baru dari konten pemenang dengan hook berbeda, 3 jenis konten yang harus dihentikan, dan 1 eksperimen untuk minggu depan. Jelaskan berdasarkan angka, bukan tebakan.`,
     simpan:["Pola hook / pilar / format pemenang","5 variasi konten pemenang","3 jenis konten dihentikan + 1 eksperimen"]}
  ];
}

function checkBtn(checked, labelHtml, strike=true){
  return `<button type="button" class="check ${checked&&strike?"done":""}" aria-pressed="${checked}"><span class="box">✓</span><span class="check-label">${labelHtml}</span></button>`;
}

function renderFlow(){
  $("#flow").innerHTML = FLOW.map((s,idx)=>`<li><span class="chip ${idx===FLOW.length-1?"last":""}">${esc(s)}</span>${idx<FLOW.length-1?'<span class="arrow">→</span>':""}</li>`).join("");
}
function renderProgress(){
  const pct = Math.round(state.done30.length/TOTAL_DAYS*100);
  $("#heroBar").style.width = pct+"%"; $("#heroBarWrap").setAttribute("aria-valuenow",pct);
  $("#heroProgress").textContent = `Kalender: ${state.done30.length}/${TOTAL_DAYS} hari selesai (${pct}%)`;
  $("#calBar").style.width = pct+"%"; $("#calBarWrap").setAttribute("aria-valuenow",pct);
  $("#calText").textContent = `${state.done30.length} dari ${TOTAL_DAYS} hari selesai`;
  $("#calPct").textContent = pct+"%";
  $("#calDone").hidden = pct!==100;
}
function renderPrompts(){
  const list = prompts();
  $("#promptGrid").innerHTML = list.map((p,idx)=>`
    <article class="prompt-card ${idx===list.length-1?"bonus wide":""}">
      <div class="prompt-head"><span class="prompt-num">${idx+1}</span><div><h3>${esc(p.tahap)}</h3><p>${esc(p.tujuan)}</p></div></div>
      <p class="prompt-text">${esc(p.teks)}</p>
      <button type="button" class="btn primary" data-copy="${p.id}">⧉ Salin prompt</button>
      <p class="copy-fail" data-fail="${p.id}" hidden>Gagal menyalin otomatis — blok teks prompt di atas lalu salin manual ya.</p>
      <div class="checks"><p class="checks-title">Hasil yang harus dipilih / disimpan</p>
      ${p.simpan.map((s,j)=>`<span data-pcheck="${p.id}:${j}">${checkBtn((state.promptChecks[p.id]||[]).includes(j), esc(s))}</span>`).join("")}
      </div>
    </article>`).join("");
  document.querySelectorAll("[data-copy]").forEach(btn=>btn.addEventListener("click",()=>copyPrompt(btn)));
  document.querySelectorAll("[data-pcheck]").forEach(wrap=>{
    const [id,j] = wrap.dataset.pcheck.split(":");
    wrap.querySelector("button").addEventListener("click",()=>{
      state.promptChecks[id] = toggle(state.promptChecks[id]||[], Number(j)); save(); renderPrompts();
    });
  });
}
async function copyPrompt(btn){
  const p = prompts().find(x=>x.id===btn.dataset.copy);
  let ok=false;
  try{ await navigator.clipboard.writeText(p.teks); ok=true; }
  catch(e){
    const ta=document.createElement("textarea"); ta.value=p.teks; ta.style.position="fixed"; ta.style.opacity="0";
    document.body.appendChild(ta); ta.select();
    try{ ok=document.execCommand("copy"); }catch(_){ ok=false; }
    document.body.removeChild(ta);
  }
  const fail=document.querySelector(`[data-fail="${p.id}"]`);
  if(ok){ btn.textContent="✓ Tersalin!"; btn.classList.add("copied"); fail.hidden=true;
    setTimeout(()=>{btn.textContent="⧉ Salin prompt";btn.classList.remove("copied");},2500);
  } else fail.hidden=false;
}
function renderPilar(){
  $("#pilarGrid").innerHTML = PILAR.map((p,idx)=>`
    <article class="card">
      <div class="pilar-tag"><span class="pilar-no">Pilar ${idx+1}</span><span class="pilar-kind">${esc(p.jenis)}</span></div>
      <h3 class="pilar-name">${esc(p.nama)}</h3><p class="pilar-isi">${esc(p.isi)}</p>
      <dl><div><dt>Format</dt><dd>${esc(p.format)}</dd></div><div><dt>Emosi</dt><dd>${esc(p.emosi)}</dd></div><div><dt>CTA</dt><dd>${esc(p.cta)}</dd></div></dl>
    </article>`).join("");
  $("#t-pilar").innerHTML = PILAR.map(p=>`<option value="${esc(p.nama)}">${esc(p.nama)}</option>`).join("");
}
function renderFormula(){
  $("#formulaBar").innerHTML = FORMULA.map(p=>`<div style="width:${p.lebar}%;background:${p.warna}">${esc(p.rentang)}</div>`).join("");
  $("#formulaList").innerHTML = FORMULA.map(p=>`<li><span class="range" style="background:${p.warna}">${esc(p.rentang)}</span><p><strong>${esc(p.judul)}.</strong> <span class="desc">${esc(p.isi)}</span></p></li>`).join("");
}
function renderCalendar(){
  let base=0;
  $("#calGrid").innerHTML = WEEKS.map(w=>{
    const start=base; base+=w.hari.length;
    const done=w.hari.filter((_,j)=>state.done30.includes(start+j)).length;
    return `<article class="card"><div class="week-head"><h3>${esc(w.judul)}</h3><span class="focus">${esc(w.fokus)}</span><span class="count">${done}/${w.hari.length}</span></div>
      ${w.hari.map((h,j)=>`<span data-day="${start+j}">${checkBtn(state.done30.includes(start+j), `<span class="day">Hari ${start+j+1}</span>${esc(h)}`)}</span>`).join("")}</article>`;
  }).join("");
  document.querySelectorAll("[data-day]").forEach(wrap=>{
    wrap.querySelector("button").addEventListener("click",()=>{
      state.done30 = toggle(state.done30, Number(wrap.dataset.day)); save(); renderCalendar(); renderProgress();
    });
  });
}
function renderPrepost(){
  $("#prepostGrid").innerHTML = PREPOST.map((s,idx)=>`<span data-pre="${idx}">${checkBtn(state.prepost.includes(idx), esc(s), false)}</span>`).join("");
  document.querySelectorAll("[data-pre]").forEach(wrap=>{
    wrap.querySelector("button").addEventListener("click",()=>{
      state.prepost = toggle(state.prepost, Number(wrap.dataset.pre)); save(); renderPrepost();
    });
  });
  $("#prepostText").innerHTML = `${state.prepost.length}/${PREPOST.length} siap${state.prepost.length===PREPOST.length?' <span class="good">— gas posting!</span>':""}`;
}
const ratio=(a,b)=> b>0 ? a/b*100 : 0;
const fmtPct=(v)=> v.toFixed(v>=10?0:1).replace(".",",")+"%";
function label(p){
  const sends=ratio(p.sends,p.reach), watch=ratio(p.watch,p.durasi);
  if(watch<35) return {teks:"Perbaiki hook",kelas:"bad"};
  if(sends>=1&&watch>=50) return {teks:"Skala",kelas:"good"};
  if(watch>=50&&sends<0.5) return {teks:"Perbaiki alasan share",kelas:"warn"};
  return {teks:"Pantau / uji variasi",kelas:"info"};
}
function renderTracker(){
  const rows=[...state.tracker].sort((a,b)=> a.tanggal<b.tanggal?1:-1);
  let bestId=null;
  if(state.tracker.length>1){
    let best=null;
    for(const p of state.tracker) if(!best||ratio(p.sends,p.reach)>ratio(best.sends,best.reach)) best=p;
    bestId=best?.id;
  }
  $("#trackerTable").innerHTML = rows.length===0
    ? `<p class="empty">Belum ada postingan tercatat. Posting pertama? Catat di sini setelah 24 jam.</p>`
    : `<div class="table-wrap"><table><thead><tr><th>Postingan</th><th class="num">Reach</th><th class="num">Likes / reach</th><th class="num">Sends / reach</th><th class="num">Saves</th><th class="num">Watch / durasi</th><th>Label</th><th><span class="sr-only"></span></th></tr></thead><tbody>
      ${rows.map(p=>{const lb=label(p);return `<tr>
        <td><p class="post-title">${esc(p.judul)}</p><p class="post-meta">${esc(p.tanggal)} · ${esc(p.pilar)}</p>${p.id===bestId?'<span class="best">↗ Sends/reach tertinggi</span>':""}</td>
        <td class="num">${Number(p.reach).toLocaleString("id-ID")}</td>
        <td class="num">${fmtPct(ratio(p.likes,p.reach))}</td>
        <td class="num"><strong>${fmtPct(ratio(p.sends,p.reach))}</strong></td>
        <td class="num">${Number(p.saves).toLocaleString("id-ID")}</td>
        <td class="num">${p.durasi>0?fmtPct(ratio(p.watch,p.durasi)):"—"}<span class="post-meta" style="display:block">${p.watch} / ${p.durasi} dtk</span></td>
        <td><span class="tag ${lb.kelas}">${lb.teks}</span></td>
        <td class="num"><button type="button" class="del" data-del="${esc(p.id)}" aria-label="Hapus ${esc(p.judul)}">🗑</button></td></tr>`;}).join("")}
      </tbody></table></div>`;
  document.querySelectorAll("[data-del]").forEach(btn=>btn.addEventListener("click",()=>{
    state.tracker = state.tracker.filter(p=>String(p.id)!==btn.dataset.del); save(); renderTracker(); renderPrompts();
  }));
}
function initForm(){
  for(const k of ["niche","target","bio","masalah","gaya","bukti"]){
    const el=$("#f-"+k); el.value=state.form[k]||"";
    el.addEventListener("input",()=>{ state.form[k]=el.value; save(); renderPrompts(); });
  }
  const seg=$("#freqSeg");
  const paint=()=>seg.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.freq===state.form.frekuensi)));
  seg.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{ state.form.frekuensi=b.dataset.freq; save(); paint(); renderPrompts(); }));
  paint();
  $("#t-tanggal").value = new Date().toISOString().slice(0,10);
  $("#prepostReset").addEventListener("click",()=>{ state.prepost=[]; save(); renderPrepost(); });
  $("#trackerAdd").addEventListener("click",()=>{
    const judul=$("#t-judul").value.trim(), reach=Number($("#t-reach").value);
    const err=$("#trackerError");
    if(!judul){ err.textContent="Isi judul / hook dulu ya."; err.hidden=false; return; }
    if(!reach||reach<=0){ err.textContent="Reach harus lebih dari 0 supaya rasio bisa dihitung."; err.hidden=false; return; }
    err.hidden=true;
    state.tracker.push({
      id: (crypto.randomUUID?crypto.randomUUID():"k-"+Date.now()),
      tanggal: $("#t-tanggal").value, judul, pilar: $("#t-pilar").value, reach,
      likes:Number($("#t-likes").value)||0, sends:Number($("#t-sends").value)||0, saves:Number($("#t-saves").value)||0,
      watch:Number($("#t-watch").value)||0, durasi:Number($("#t-durasi").value)||0
    });
    save(); renderTracker(); renderPrompts();
    for(const id of ["t-judul","t-reach","t-likes","t-sends","t-saves","t-watch","t-durasi"]) $("#"+id).value="";
  });
}
renderFlow(); renderPilar(); renderFormula(); initForm(); renderPrompts(); renderCalendar(); renderPrepost(); renderTracker(); renderProgress();

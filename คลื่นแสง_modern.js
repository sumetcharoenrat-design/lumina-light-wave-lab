// ===== STARFIELD =====
(function makeStars(){
  const c = document.getElementById('stars'); if (!c) return;
  const N = 80;
  for (let i=0;i<N;i++){
    const s = document.createElement('div'); s.className='star';
    const size = Math.random() < 0.85 ? 1 : 2;
    s.style.width = s.style.height = size+'px';
    s.style.left = Math.random()*100+'%';
    s.style.top = Math.random()*100+'%';
    s.style.opacity = (0.2 + Math.random()*0.6).toFixed(2);
    s.style.animation = `twinkle ${3+Math.random()*4}s ${Math.random()*4}s infinite ease-in-out`;
    c.appendChild(s);
  }
  const st = document.createElement('style');
  st.textContent = '@keyframes twinkle{0%,100%{opacity:0.2}50%{opacity:0.9}}';
  document.head.appendChild(st);
})();

// ===== CLOCK =====
function tickClock(){
  const d = new Date();
  const z = n => String(n).padStart(2,'0');
  const t = `${z(d.getUTCHours())}:${z(d.getUTCMinutes())}:${z(d.getUTCSeconds())} UTC`;
  const el = document.getElementById('clock'); if (el) el.textContent = t;
}
setInterval(tickClock, 1000); tickClock();

// ===== NAV / SECTIONS =====
const NAV_ITEMS = [
  { id:'home',     num:'00', th:'หน้าแรก',           en:'Home' },
  { id:'wave',     num:'01', th:'คลื่นแสง',           en:'Wave' },
  { id:'props',    num:'02', th:'คุณสมบัติ',          en:'Properties' },
  { id:'speed',    num:'03', th:'ความเร็ว',           en:'Speed' },
  { id:'spectrum', num:'04', th:'สเปกตรัม',           en:'Spectrum' },
  { id:'wavefreq', num:'05', th:'λ × f',              en:'λ × f' },
  { id:'laws',     num:'06', th:'สมบัติคลื่น',        en:'Wave Laws' },
  { id:'sunlight', num:'07', th:'แสงอาทิตย์',         en:'Sunlight' },
  { id:'daily',    num:'08', th:'ในชีวิตประจำวัน',     en:'Daily Life' },
  { id:'quiz',     num:'09', th:'แบบทดสอบ',           en:'Quiz' },
];
function buildNav(){
  const nl = document.getElementById('navList');
  nl.innerHTML = NAV_ITEMS.map(n =>
    `<button class="nav-link" data-nav="${n.id}" onclick="showSection('${n.id}')">
       <span class="num">${n.num}</span><span class="lbl-th">${n.th}</span><span class="lbl-en" style="display:none;">${n.en}</span>
     </button>`).join('');
}
function buildChapterGrid(){
  const cg = document.getElementById('chapterGrid'); if (!cg) return;
  const items = NAV_ITEMS.slice(1, 10);
  const blurbs = {
    wave:'แสงคือคลื่นแม่เหล็กไฟฟ้า สำรวจโครงสร้างพื้นฐานและคำศัพท์',
    props:'5 พฤติกรรมหลักของแสงเมื่อเจอกับสสาร',
    speed:'299,792,458 m/s — ขีดจำกัดสูงสุดของจักรวาล',
    spectrum:'สเปกตรัมแม่เหล็กไฟฟ้าและแสงที่ตามองเห็น',
    wavefreq:'ความสัมพันธ์ c = λ × f และเครื่องคำนวณ',
    laws:'สะท้อน หักเห แทรกสอด เลี้ยวเบน ลงมือทดลอง',
    sunlight:'8 นาที 19 วินาที จากดวงอาทิตย์มายังโลก',
    daily:'12 ปรากฏการณ์ในชีวิตประจำวัน',
    quiz:'12 คำถามทดสอบความเข้าใจ',
  };
  cg.innerHTML = items.map(n =>
    `<div class="chapter" onclick="showSection('${n.id}')">
       <div class="chapter-num">CH.${n.num}</div>
       <h3>${n.th}</h3>
       <p>${blurbs[n.id]||''}</p>
       <div class="chapter-arrow">→</div>
     </div>`).join('');
}
function showSection(id){
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const sec = document.getElementById('sec-'+id); if (sec) sec.classList.add('active');
  document.querySelectorAll('.nav-link').forEach(b => b.classList.toggle('active', b.dataset.nav===id));
  window.scrollTo({top:0, behavior:'instant'});
  // re-init canvases when their section becomes visible
  setTimeout(() => {
    if (id==='wave') { initWaveCanvas(); drawWave(); }
    if (id==='props') { drawReflectDemo(); drawRefractDemo(); }
    if (id==='laws') { drawReflect(); drawRefract(); drawInterference(); drawDiffraction(); }
    if (id==='sunlight') { initSunCanvas(); }
    if (id==='quiz' && !document.getElementById('quizQ').textContent.trim()) initQuiz();
  }, 80);
}

// ===== LANGUAGE =====
let currentLang = 'th';
const I18N = {
  'hero-mission':{th:'MISSION 02 / OPTICS', en:'MISSION 02 / OPTICS'},
  'hero-grade':{th:'GRADE 5 · INTERACTIVE', en:'GRADE 5 · INTERACTIVE'},
  'hero-thai':{th:'คลื่นแสง — ห้องทดลองเชิงโต้ตอบ', en:'Light Waves — Interactive Lab'},
  'hero-desc':{th:'สำรวจฟิสิกส์ของแสงแบบลงมือทำ ตั้งแต่คลื่นแม่เหล็กไฟฟ้า สเปกตรัมที่ตามองเห็น การหักเห การสะท้อน ไปจนถึงการเดินทาง 8 นาที 19 วินาทีของแสงจากดวงอาทิตย์มายังโลก',
               en:'Hands-on physics of light — from electromagnetic waves and the visible spectrum, through reflection and refraction, to the 8-min 19-sec journey of sunlight to Earth.'},
  'btn-start':{th:'เริ่มภารกิจ', en:'Begin Mission'},
  'btn-quiz':{th:'ทำแบบทดสอบ', en:'Knowledge Check'},
  // Wave
  'sec-h1-wave':{th:'<strong>คลื่นแสง</strong> — Electromagnetic Wave', en:'<strong>Light Waves</strong> — Electromagnetic Wave'},
  'sec-lead-wave':{th:'แสงคือคลื่นแม่เหล็กไฟฟ้าที่เดินทางในสุญญากาศได้โดยไม่ต้องอาศัยตัวกลาง ประกอบด้วยสนามไฟฟ้าและสนามแม่เหล็กที่สั่นตั้งฉากกัน', en:'Light is an electromagnetic wave that travels through vacuum without a medium — composed of oscillating electric and magnetic fields perpendicular to each other.'},
  'wave-h2':{th:'แสงคือคลื่นแม่เหล็กไฟฟ้า', en:'Light is an Electromagnetic Wave'},
  'wave-p1':{th:'แสงเป็น<span class="highlight"> คลื่นแม่เหล็กไฟฟ้า (Electromagnetic Wave)</span> ที่สามารถเดินทางได้ในสุญญากาศ ไม่ต้องอาศัยตัวกลาง ประกอบด้วยสนามไฟฟ้าและสนามแม่เหล็กที่สั่นตั้งฉากกัน', en:'Light is an <span class="highlight">electromagnetic wave</span> that travels through vacuum without any medium — composed of electric and magnetic fields oscillating perpendicular to each other.'},
  'wave-p2':{th:'แสงที่ตามองเห็นได้ (Visible Light) มีความยาวคลื่น <span class="highlight">380–780 นาโนเมตร</span> เป็นเพียงส่วนเล็กๆ ของสเปกตรัมคลื่นแม่เหล็กไฟฟ้าทั้งหมด', en:'Visible light has a wavelength of <span class="highlight">380–780 nanometres</span> — only a tiny slice of the entire electromagnetic spectrum.'},
  'wave-sim-h':{th:'คลื่นจำลอง — ปรับค่าได้แบบ realtime', en:'Wave Simulator — Adjust in Realtime'},
  // Properties
  'sec-h1-props':{th:'<strong>คุณสมบัติ</strong> ของแสง', en:'Properties of <strong>Light</strong>'},
  'sec-lead-props':{th:'แสงโต้ตอบกับสสารด้วย 5 พฤติกรรมหลัก: สะท้อน หักเห ดูดกลืน ส่องผ่าน และเลี้ยวเบน', en:'Light interacts with matter in 5 key ways: reflection, refraction, absorption, transmission, and diffraction.'},
  'tab-reflect':{th:'การสะท้อน', en:'Reflection'},
  'tab-refract':{th:'การหักเห', en:'Refraction'},
  'tab-absorb':{th:'การดูดกลืน', en:'Absorption'},
  'tab-transmit':{th:'การส่องผ่าน', en:'Transmission'},
  'tab-diffract':{th:'การเลี้ยวเบน', en:'Diffraction'},
  'prop-reflect-h2':{th:'การสะท้อน · Reflection', en:'Reflection'},
  'prop-refract-h2':{th:'การหักเห · Refraction', en:'Refraction'},
  'prop-absorb-h2':{th:'การดูดกลืน · Absorption', en:'Absorption'},
  'prop-transmit-h2':{th:'การส่องผ่าน · Transmission', en:'Transmission'},
  // Speed
  'sec-h1-speed':{th:'<strong>ความเร็ว</strong> ของแสง', en:'Speed of <strong>Light</strong>'},
  'sec-lead-speed':{th:'ขีดจำกัดสูงสุดของจักรวาล — ไม่มีสิ่งใดเดินทางได้เร็วกว่าแสง', en:'The ultimate speed limit of the universe — nothing travels faster than light.'},
  'speed-comp-h':{th:'เปรียบเทียบความเร็ว — log scale', en:'Comparative Velocities — log scale'},
  'speed-btn':{th:'▶ Animate', en:'▶ Animate'},
  // Spectrum
  'sec-h1-spectrum':{th:'<strong>สเปกตรัม</strong> ของแสง', en:'The Electromagnetic <strong>Spectrum</strong>'},
  'sec-lead-spectrum':{th:'แสงที่ตามองเห็นเป็นเพียงส่วนเล็กของสเปกตรัมแม่เหล็กไฟฟ้าทั้งหมด', en:'Visible light is just a tiny fraction of the full electromagnetic spectrum.'},
  // Wavelength × Frequency
  'sec-h1-wavefreq':{th:'<strong>ความยาวคลื่น</strong> &amp; ความถี่', en:'<strong>Wavelength</strong> &amp; Frequency'},
  'sec-lead-wavefreq':{th:'ความสัมพันธ์เชิงผกผันที่กำหนดสีและพลังงานของแสง', en:'The inverse relationship that determines colour and energy of light.'},
  // Wave Laws
  'sec-h1-laws':{th:'<strong>สมบัติคลื่น</strong> — Reflection · Refraction · Interference · Diffraction', en:'<strong>Wave Properties</strong> — Reflection · Refraction · Interference · Diffraction'},
  'sec-lead-laws':{th:'กฎของคลื่นที่ใช้กับแสงและคลื่นแม่เหล็กไฟฟ้าทุกชนิด', en:'Wave laws that apply to light and all electromagnetic radiation.'},
  'ltab-refl':{th:'การสะท้อน', en:'Reflection'},
  'ltab-refr':{th:'การหักเห', en:'Refraction'},
  'ltab-total':{th:'การสะท้อนกลับหมด', en:'Total Internal Refl.'},
  'ltab-interf':{th:'การแทรกสอด', en:'Interference'},
  'ltab-diffr':{th:'การเลี้ยวเบน', en:'Diffraction'},
  'law-refl-h2':{th:'กฎการสะท้อนแสง', en:'Law of Reflection'},
  'law-refr-h2':{th:"กฎของสเนลล์ · Snell's Law", en:"Snell's Law"},
  'law-total-h2':{th:'การสะท้อนกลับหมด · Total Internal Reflection', en:'Total Internal Reflection'},
  'law-interf-h2':{th:'การแทรกสอด · Interference', en:'Interference'},
  'law-diffr-h2':{th:'การเลี้ยวเบน · Diffraction', en:'Diffraction'},
  // Sunlight
  'sec-h1-sun':{th:'<strong>การเดินทาง</strong> ของแสงจากดวงอาทิตย์มายังโลก', en:'The <strong>Journey</strong> of Sunlight to Earth'},
  'sec-lead-sun':{th:'149.6 ล้านกิโลเมตร · 8 นาที 19 วินาที · ขับเคลื่อนทุกชีวิตบนโลก', en:'149.6 million kilometres · 8 minutes 19 seconds · powers all life on Earth.'},
  'sun-prompt':{th:'กด PLAY เพื่อเริ่มจำลองการเดินทางของแสงจากดวงอาทิตย์', en:'Press PLAY to simulate the journey of sunlight from the Sun.'},
  // Daily Life
  'sec-h1-daily':{th:'<strong>คลื่นแสง</strong> ในชีวิตประจำวัน', en:'<strong>Light Waves</strong> in Everyday Life'},
  'sec-lead-daily':{th:'12 ปรากฏการณ์และเทคโนโลยีรอบตัวที่ทำงานด้วยฟิสิกส์ของแสง', en:'12 phenomena and technologies powered by the physics of light.'},
  // Quiz
  'sec-h1-quiz':{th:'<strong>แบบทดสอบ</strong> — 12 Questions', en:'<strong>Knowledge Check</strong> — 12 Questions'},
  'sec-lead-quiz':{th:'ทดสอบความเข้าใจของคุณกับคำถาม 12 ข้อ ครอบคลุมเนื้อหาทั้งหมด', en:'Test your understanding with 12 questions covering all topics.'},
  'quiz-next':{th:'NEXT →', en:'NEXT →'},
};
function toggleLang(){
  currentLang = currentLang==='th' ? 'en' : 'th';
  document.getElementById('langToggleBtn').textContent = currentLang==='th' ? 'EN' : 'ไทย';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (I18N[k]) el.innerHTML = I18N[k][currentLang];
  });
  document.querySelectorAll('.lbl-th').forEach(el => el.style.display = currentLang==='th' ? '' : 'none');
  document.querySelectorAll('.lbl-en').forEach(el => el.style.display = currentLang==='en' ? '' : 'none');
}

// ===== WAVE CANVAS =====
function initWaveCanvas(){
  const c = document.getElementById('waveCanvas'); if (!c) return;
  c.width = c.offsetWidth || 1000;
  c.height = 220;
}
let waveT = 0, waveAnimId = null;
function updateWave(){
  const f = parseFloat(document.getElementById('freqSlider').value);
  const a = document.getElementById('ampSlider').value;
  document.getElementById('freqVal').textContent = f.toFixed(1)+' Hz';
  document.getElementById('ampVal').textContent = a;
  const sel = document.getElementById('colorSelect');
  document.getElementById('colorLabel').textContent = sel.options[sel.selectedIndex].text;
  const lblEl = document.getElementById('waveCanvasLabel');
  if (lblEl) lblEl.textContent = `f = ${f.toFixed(1)} Hz · A = ${a}`;
  drawWave();
}
function drawWave(){
  const c = document.getElementById('waveCanvas'); if (!c) return;
  const ctx = c.getContext('2d'); const W = c.width, H = c.height;
  ctx.clearRect(0,0,W,H);
  // grid
  ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 1;
  for (let x=0;x<W;x+=40){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
  for (let y=0;y<H;y+=40){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }
  // axis
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0,H/2); ctx.lineTo(W,H/2); ctx.stroke();
  const f = parseFloat(document.getElementById('freqSlider').value);
  const a = parseFloat(document.getElementById('ampSlider').value);
  const color = document.getElementById('colorSelect').value;
  // wave
  ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.shadowBlur = 10; ctx.shadowColor = color;
  ctx.beginPath();
  for (let x=0; x<=W; x++){
    const y = H/2 + a*Math.sin((x/W)*f*Math.PI*2 + waveT);
    if (x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  }
  ctx.stroke(); ctx.shadowBlur = 0;
  // crest/trough markers
  const markX = W * 0.25;
  const lambdaPx = W / f;
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.setLineDash([4,4]);
  ctx.beginPath(); ctx.moveTo(markX, H/2 - a); ctx.lineTo(markX + lambdaPx, H/2 - a); ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = '11px JetBrains Mono'; ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fillText('λ', markX + lambdaPx/2 - 4, H/2 - a - 8);
  ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.font = '10px JetBrains Mono';
  ctx.fillText('CREST', 8, H/2 - a + 14);
  ctx.fillText('TROUGH', 8, H/2 + a - 4);
  waveT += 0.05;
  cancelAnimationFrame(waveAnimId);
  waveAnimId = requestAnimationFrame(drawWave);
}

// ===== REFLECT DEMO (small) =====
function drawReflectDemo(){
  const c = document.getElementById('reflectDemoCanvas'); if (!c) return;
  c.width = c.offsetWidth || 500; const ctx = c.getContext('2d');
  const W = c.width, H = c.height;
  ctx.clearRect(0,0,W,H);
  // mirror
  const my = H * 0.7;
  ctx.fillStyle = 'rgba(56,189,248,0.08)'; ctx.fillRect(0, my, W, H-my);
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0,my); ctx.lineTo(W,my); ctx.stroke();
  // hatch
  ctx.strokeStyle = 'rgba(56,189,248,0.4)'; ctx.lineWidth = 1;
  for (let x=0; x<W; x+=14){
    ctx.beginPath(); ctx.moveTo(x, my); ctx.lineTo(x-10, my+10); ctx.stroke();
  }
  // normal
  const cx = W/2;
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.setLineDash([4,4]);
  ctx.beginPath(); ctx.moveTo(cx, 20); ctx.lineTo(cx, my+20); ctx.stroke();
  ctx.setLineDash([]);
  // incident & reflected
  const ang = 35 * Math.PI/180;
  const r = 180;
  const ix = cx - Math.sin(ang)*r, iy = my - Math.cos(ang)*r;
  const rx = cx + Math.sin(ang)*r, ry = my - Math.cos(ang)*r;
  ctx.strokeStyle = '#f5a524'; ctx.lineWidth = 2.5;
  ctx.shadowBlur = 8; ctx.shadowColor = '#f5a524';
  ctx.beginPath(); ctx.moveTo(ix, iy); ctx.lineTo(cx, my); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, my); ctx.lineTo(rx, ry); ctx.stroke();
  ctx.shadowBlur = 0;
  // arrowhead helper
  function arrow(x, y, ang){
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 8*Math.cos(ang-0.4), y - 8*Math.sin(ang-0.4));
    ctx.lineTo(x - 8*Math.cos(ang+0.4), y - 8*Math.sin(ang+0.4));
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#f5a524';
  arrow(cx, my, Math.atan2(my-iy, cx-ix));
  arrow(rx, ry, Math.atan2(ry-my, rx-cx));
  // labels
  ctx.font = '11px JetBrains Mono'; ctx.fillStyle = '#aab1bd';
  ctx.fillText('θᵢ', cx-30, my-10);
  ctx.fillText('θᵣ', cx+18, my-10);
  ctx.fillStyle = '#6b7280'; ctx.fillText('NORMAL', cx+8, 30);
  ctx.fillStyle = '#38bdf8'; ctx.fillText('MIRROR', 12, my-8);
}

// ===== REFRACT DEMO =====
function drawRefractDemo(){
  const c = document.getElementById('refractDemoCanvas'); if (!c) return;
  c.width = c.offsetWidth || 500; const ctx = c.getContext('2d');
  const W = c.width, H = c.height; ctx.clearRect(0,0,W,H);
  const my = H/2; const cx = W/2;
  // air
  ctx.fillStyle = 'rgba(56,189,248,0.04)'; ctx.fillRect(0,0,W,my);
  // water
  ctx.fillStyle = 'rgba(56,189,248,0.16)'; ctx.fillRect(0,my,W,H-my);
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0,my); ctx.lineTo(W,my); ctx.stroke();
  // normal
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.setLineDash([4,4]);
  ctx.beginPath(); ctx.moveTo(cx, 10); ctx.lineTo(cx, H-10); ctx.stroke();
  ctx.setLineDash([]);
  // incident (in air, 40°)
  const t1 = 40*Math.PI/180; const t2 = Math.asin(Math.sin(t1)/1.33);
  const r = 130;
  const ix = cx - Math.sin(t1)*r, iy = my - Math.cos(t1)*r;
  const rx = cx + Math.sin(t2)*r, ry = my + Math.cos(t2)*r;
  ctx.strokeStyle = '#f5a524'; ctx.lineWidth = 2.5;
  ctx.shadowBlur = 8; ctx.shadowColor = '#f5a524';
  ctx.beginPath(); ctx.moveTo(ix, iy); ctx.lineTo(cx, my); ctx.stroke();
  ctx.shadowColor = '#38bdf8'; ctx.strokeStyle = '#38bdf8';
  ctx.beginPath(); ctx.moveTo(cx, my); ctx.lineTo(rx, ry); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.font = '11px JetBrains Mono'; ctx.fillStyle = '#aab1bd';
  ctx.fillText('θ₁', cx-26, my-8);
  ctx.fillText('θ₂', cx+12, my+22);
  ctx.fillStyle = '#6b7280'; ctx.fillText('AIR · n=1.00', 12, 18);
  ctx.fillStyle = '#38bdf8'; ctx.fillText('WATER · n=1.33', 12, H-10);
}

// ===== TABS =====
function showPropTab(name, ev){
  document.querySelectorAll('#prop-reflect,#prop-refract,#prop-absorb,#prop-transmit,#prop-diffract')
    .forEach(el => el.style.display = 'none');
  const el = document.getElementById('prop-'+name); if (el) el.style.display = '';
  document.querySelectorAll('#propTabs .tab').forEach(t => t.classList.remove('active'));
  if (ev && ev.currentTarget) ev.currentTarget.classList.add('active');
  if (name==='reflect') drawReflectDemo();
  if (name==='refract') drawRefractDemo();
}
function showLawTab(name, ev){
  ['refl','refr','total','interf','diffr'].forEach(n => {
    const el = document.getElementById('law-'+n); if (el) el.style.display = (n===name)?'':'none';
  });
  const tabs = ev && ev.currentTarget && ev.currentTarget.parentElement;
  if (tabs) tabs.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  if (ev && ev.currentTarget) ev.currentTarget.classList.add('active');
  setTimeout(() => {
    if (name==='refl') drawReflect();
    if (name==='refr') drawRefract();
    if (name==='interf') drawInterference();
    if (name==='diffr') drawDiffraction();
  }, 50);
}

// ===== EM SPECTRUM INFO =====
const EM_DATA = {
  radio: {n:'คลื่นวิทยุ · Radio', wl:'> 1 m', f:'< 300 MHz', e:'ต่ำสุด', use:'วิทยุ AM/FM, โทรทัศน์, การสื่อสาร'},
  micro: {n:'ไมโครเวฟ · Microwave', wl:'1 mm – 1 m', f:'300 MHz – 300 GHz', e:'ต่ำ', use:'เตาไมโครเวฟ, Wi-Fi, GPS, มือถือ'},
  ir:    {n:'อินฟราเรด · Infrared', wl:'700 nm – 1 mm', f:'300 GHz – 430 THz', e:'ปานกลาง', use:'รีโมต, กล้องถ่ายความร้อน, ความร้อนจากดวงอาทิตย์'},
  visible:{n:'แสงที่มองเห็น · Visible', wl:'380 – 780 nm', f:'430 – 790 THz', e:'ปานกลาง', use:'การมองเห็น พืชสังเคราะห์แสง'},
  uv:    {n:'อัลตราไวโอเลต · UV', wl:'10 – 380 nm', f:'790 THz – 30 PHz', e:'สูง', use:'ฆ่าเชื้อโรค, ผิวไหม้แดด, ทำวิตามิน D'},
  xray:  {n:'รังสีเอกซ์ · X-Ray', wl:'0.01 – 10 nm', f:'30 PHz – 30 EHz', e:'สูงมาก', use:'เอกซเรย์ทางการแพทย์, ตรวจกระดูก'},
  gamma: {n:'รังสีแกมมา · Gamma', wl:'< 0.01 nm', f:'> 30 EHz', e:'สูงสุด', use:'รักษามะเร็ง, ดาราศาสตร์'}
};
function showEM(key){
  const d = EM_DATA[key]; if (!d) return;
  document.getElementById('emInfo').innerHTML = `
    <div class="em-title">${d.n}</div>
    <div class="em-row"><div class="k">WAVELENGTH</div><div>${d.wl}</div></div>
    <div class="em-row"><div class="k">FREQUENCY</div><div>${d.f}</div></div>
    <div class="em-row"><div class="k">ENERGY</div><div>${d.e}</div></div>
    <div class="em-row"><div class="k">USAGE</div><div>${d.use}</div></div>
  `;
}

// ===== VISIBLE SPECTRUM NEEDLE =====
(function(){
  const spec = document.getElementById('visSpec');
  if (!spec) return;
  function inspect(e){
    const r = spec.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const lambda = Math.round(380 + x * 400); // 380..780
    document.getElementById('specNeedle').style.left = (x*100)+'%';
    let name='', hex='#999';
    if (lambda < 425){ name='ม่วง · VIOLET'; hex='#7c3aed'; }
    else if (lambda < 450){ name='คราม · INDIGO'; hex='#4f46e5'; }
    else if (lambda < 495){ name='น้ำเงิน · BLUE'; hex='#2563eb'; }
    else if (lambda < 570){ name='เขียว · GREEN'; hex='#16a34a'; }
    else if (lambda < 590){ name='เหลือง · YELLOW'; hex='#facc15'; }
    else if (lambda < 620){ name='ส้ม · ORANGE'; hex='#f97316'; }
    else { name='แดง · RED'; hex='#dc2626'; }
    const f = (3e8 / (lambda*1e-9) / 1e14).toFixed(2);
    document.getElementById('specDetail').innerHTML = `
      <div class="swatch" style="background:${hex};"></div>
      <div>
        <div class="name">${name}</div>
        <div class="meta">λ = ${lambda} nm · f = ${f} × 10¹⁴ Hz</div>
      </div>
      <div></div>`;
  }
  spec.addEventListener('mousemove', inspect);
  spec.addEventListener('click', inspect);
})();

const COLOR_INFO = {
  violet:{th:'ม่วง', en:'VIOLET', wl:'380–425 nm', f:'7.06–7.89 ×10¹⁴ Hz', hex:'#7c3aed', ex:'ดอกลาเวนเดอร์, อะเมทิสต์'},
  indigo:{th:'คราม', en:'INDIGO', wl:'425–450 nm', f:'6.66–7.06', hex:'#4f46e5', ex:'ผ้ายีนส์, สีน้ำเงินเข้ม'},
  blue:  {th:'น้ำเงิน', en:'BLUE', wl:'450–495 nm', f:'6.06–6.66', hex:'#2563eb', ex:'ท้องฟ้า, ทะเล'},
  green: {th:'เขียว', en:'GREEN', wl:'495–570 nm', f:'5.26–6.06', hex:'#16a34a', ex:'ใบไม้, หญ้า'},
  yellow:{th:'เหลือง', en:'YELLOW', wl:'570–590 nm', f:'5.08–5.26', hex:'#facc15', ex:'ดวงอาทิตย์, กล้วย, มะนาว'},
  orange:{th:'ส้ม', en:'ORANGE', wl:'590–620 nm', f:'4.84–5.08', hex:'#f97316', ex:'ผลส้ม, พระอาทิตย์ตก'},
  red:   {th:'แดง', en:'RED', wl:'620–780 nm', f:'3.84–4.84', hex:'#dc2626', ex:'เลือด, สตรอเบอร์รี่, รถดับเพลิง'},
};
function showColor(key){
  const c = COLOR_INFO[key]; if (!c) return;
  document.getElementById('colorInfoBox').style.gridTemplateColumns = '60px 1fr auto';
  document.getElementById('colorInfoBox').innerHTML = `
    <div class="swatch" style="background:${c.hex};"></div>
    <div>
      <div class="name">${c.th} · ${c.en}</div>
      <div class="meta">λ = ${c.wl} · f = ${c.f} × 10¹⁴ Hz</div>
      <div class="meta" style="color:#6b7280;margin-top:4px;">EXAMPLES · ${c.ex}</div>
    </div>
    <div></div>`;
}

// ===== COLOR TABLE =====
function buildColorTable(){
  const tb = document.getElementById('colorTable'); if (!tb) return;
  const rows = [
    ['violet','ม่วง','380–450','6.7–7.9','ดอกลาเวนเดอร์'],
    ['blue','น้ำเงิน','450–495','6.1–6.7','ท้องฟ้า ทะเล'],
    ['green','เขียว','495–570','5.3–6.1','ใบไม้ หญ้า'],
    ['yellow','เหลือง','570–590','5.1–5.3','ดวงอาทิตย์ มะนาว'],
    ['orange','ส้ม','590–620','4.8–5.1','ผลส้ม'],
    ['red','แดง','620–780','3.8–4.8','สตรอเบอร์รี่'],
  ];
  tb.innerHTML = rows.map(r => `
    <tr>
      <td><span class="dot-color" style="background:${COLOR_INFO[r[0]].hex};"></span><span class="name-th">${r[1]}</span></td>
      <td class="mono">${r[2]}</td>
      <td class="mono">${r[3]}</td>
      <td>${r[4]}</td>
    </tr>`).join('');
}

// ===== CALCULATOR =====
function lambdaToColor(lambda){
  if (lambda<425) return {n:'สีม่วง · VIOLET', hex:'#7c3aed'};
  if (lambda<450) return {n:'สีคราม · INDIGO', hex:'#4f46e5'};
  if (lambda<495) return {n:'สีน้ำเงิน · BLUE', hex:'#2563eb'};
  if (lambda<570) return {n:'สีเขียว · GREEN', hex:'#16a34a'};
  if (lambda<590) return {n:'สีเหลือง · YELLOW', hex:'#facc15'};
  if (lambda<620) return {n:'สีส้ม · ORANGE', hex:'#f97316'};
  return {n:'สีแดง · RED', hex:'#dc2626'};
}
function calcFromLambda(){
  const l = parseFloat(document.getElementById('calcLambda').value);
  if (!l) return;
  const f = (3e8 / (l*1e-9) / 1e14);
  document.getElementById('calcFreq').value = f.toFixed(2);
  updateCalcDisplay(l, f);
}
function calcFromFreq(){
  const f = parseFloat(document.getElementById('calcFreq').value);
  if (!f) return;
  const l = Math.round(3e8 / (f*1e14) * 1e9);
  document.getElementById('calcLambda').value = l;
  updateCalcDisplay(l, f);
}
function updateCalcDisplay(l, f){
  const c = lambdaToColor(l);
  document.getElementById('calcColorSwatch').style.background = c.hex;
  document.getElementById('calcColorName').textContent = c.n;
  document.getElementById('calcDetails').textContent = `λ = ${l} nm · f = ${f.toFixed(2)} × 10¹⁴ Hz · E ∝ f`;
}

// ===== DAILY GRID =====
function buildDailyGrid(){
  const items = [
    {tag:'NATURE', n:'รุ้งกินน้ำ', d:'หยดน้ำในอากาศหักเหและสะท้อนแสงแดด แยกแสงขาวเป็น 7 สี'},
    {tag:'NATURE', n:'ท้องฟ้าสีฟ้า', d:'แสงสีฟ้ากระเจิงในชั้นบรรยากาศมากกว่าสีอื่น'},
    {tag:'NATURE', n:'พระอาทิตย์ตกสีแดง', d:'แสงเดินทางผ่านชั้นบรรยากาศนานขึ้น สีฟ้าหายไป เหลือสีแดง-ส้ม'},
    {tag:'TECH', n:'กระจกในห้องน้ำ', d:'การสะท้อน — ภาพในกระจกใช้กฎ θᵢ = θᵣ'},
    {tag:'TECH', n:'แว่นตา', d:'เลนส์หักเหแสงเพื่อรวมภาพให้ชัดบนเรตินา'},
    {tag:'TECH', n:'กล้องถ่ายรูป', d:'เลนส์หลายชิ้นรวมแสงไปยังเซ็นเซอร์เพื่อบันทึกภาพ'},
    {tag:'TECH', n:'ใยแก้วนำแสง', d:'การสะท้อนกลับหมด — ส่งข้อมูลความเร็วสูงผ่านสายแก้ว'},
    {tag:'TECH', n:'เลเซอร์', d:'แสงความถี่เดียวที่เป็นระเบียบ ใช้ในผ่าตัด, สแกนบาร์โค้ด, การสื่อสาร'},
    {tag:'NATURE', n:'ภาพลวงตาบนถนนร้อน', d:'อากาศร้อนหักเหแสงทำให้เห็นเหมือนมีน้ำบนถนน'},
    {tag:'TECH', n:'แผ่น CD/DVD', d:'การเลี้ยวเบนของแสงทำให้เห็นสีรุ้งบนผิว'},
    {tag:'NATURE', n:'สีของสิ่งของ', d:'วัตถุดูดกลืนแสงบางสี และสะท้อนสีที่เราเห็น'},
    {tag:'TECH', n:'จอ LCD/OLED', d:'สีเกิดจากแสงสามสีหลัก RGB ผสมกัน'},
  ];
  const g = document.getElementById('dailyGrid'); if (!g) return;
  g.innerHTML = items.map((it, i) => `
    <div class="daily-card">
      <div class="num">${String(i+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}</div>
      <h4>${it.n}</h4>
      <p>${it.d}</p>
      <div class="tag">${it.tag}</div>
    </div>`).join('');
}

// ===== REFLECT (laws sim) =====
function drawReflect(){
  const c = document.getElementById('reflectCanvas'); if (!c) return;
  c.width = c.offsetWidth || 600; const ctx = c.getContext('2d');
  const W = c.width, H = c.height; ctx.clearRect(0,0,W,H);
  const my = H * 0.78; const cx = W/2;
  // mirror
  ctx.fillStyle = 'rgba(56,189,248,0.06)'; ctx.fillRect(0, my, W, H-my);
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0,my); ctx.lineTo(W,my); ctx.stroke();
  ctx.strokeStyle = 'rgba(56,189,248,0.4)';
  for (let x=0; x<W; x+=14){ ctx.beginPath(); ctx.moveTo(x, my); ctx.lineTo(x-10, my+10); ctx.stroke(); }
  // normal
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.setLineDash([4,4]);
  ctx.beginPath(); ctx.moveTo(cx, 20); ctx.lineTo(cx, my+20); ctx.stroke();
  ctx.setLineDash([]);
  const ang = parseFloat(document.getElementById('reflAngle').value) * Math.PI/180;
  document.getElementById('reflAngleVal').textContent = Math.round(ang*180/Math.PI)+'°';
  document.getElementById('reflFormula').textContent = Math.round(ang*180/Math.PI);
  const r = Math.min(220, my-30);
  const ix = cx - Math.sin(ang)*r, iy = my - Math.cos(ang)*r;
  const rx = cx + Math.sin(ang)*r, ry = my - Math.cos(ang)*r;
  ctx.strokeStyle = '#f5a524'; ctx.lineWidth = 3;
  ctx.shadowBlur = 10; ctx.shadowColor = '#f5a524';
  ctx.beginPath(); ctx.moveTo(ix, iy); ctx.lineTo(cx, my); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, my); ctx.lineTo(rx, ry); ctx.stroke();
  ctx.shadowBlur = 0;
  // arc for angles
  ctx.strokeStyle = 'rgba(245,165,36,0.6)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(cx, my, 40, -Math.PI/2 - ang, -Math.PI/2); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, my, 40, -Math.PI/2, -Math.PI/2 + ang); ctx.stroke();
  ctx.font = '11px JetBrains Mono'; ctx.fillStyle = '#f5a524';
  ctx.fillText('θᵢ', cx-32, my-14);
  ctx.fillText('θᵣ', cx+18, my-14);
  ctx.fillStyle = '#6b7280'; ctx.fillText('NORMAL', cx+8, 30);
  ctx.fillStyle = '#38bdf8'; ctx.fillText('MIRROR', 12, my-8);
}

// ===== REFRACT (laws sim) =====
function drawRefract(){
  const c = document.getElementById('refractCanvas'); if (!c) return;
  c.width = c.offsetWidth || 600; const ctx = c.getContext('2d');
  const W = c.width, H = c.height; ctx.clearRect(0,0,W,H);
  const my = H/2; const cx = W/2;
  ctx.fillStyle = 'rgba(56,189,248,0.04)'; ctx.fillRect(0,0,W,my);
  ctx.fillStyle = 'rgba(56,189,248,0.16)'; ctx.fillRect(0,my,W,H-my);
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0,my); ctx.lineTo(W,my); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.setLineDash([4,4]);
  ctx.beginPath(); ctx.moveTo(cx, 10); ctx.lineTo(cx, H-10); ctx.stroke();
  ctx.setLineDash([]);
  const t1Deg = parseFloat(document.getElementById('refrAngle').value);
  const n2 = parseFloat(document.getElementById('mediumSelect').value);
  const t1 = t1Deg * Math.PI/180;
  const sinT2 = Math.sin(t1) / n2;
  document.getElementById('refrAngleVal').textContent = Math.round(t1Deg)+'°';
  if (sinT2 >= 1){
    document.getElementById('snellFormula').textContent = `1.00 × sin ${Math.round(t1Deg)}° = ${n2.toFixed(2)} × sin θ₂  →  TOTAL INTERNAL REFL`;
    return;
  }
  const t2 = Math.asin(sinT2);
  document.getElementById('snellFormula').textContent =
    `1.00 × sin ${Math.round(t1Deg)}° = ${n2.toFixed(2)} × sin ${Math.round(t2*180/Math.PI)}°`;
  const r = 150;
  const ix = cx - Math.sin(t1)*r, iy = my - Math.cos(t1)*r;
  const rx = cx + Math.sin(t2)*r, ry = my + Math.cos(t2)*r;
  ctx.strokeStyle = '#f5a524'; ctx.lineWidth = 2.5;
  ctx.shadowBlur = 8; ctx.shadowColor = '#f5a524';
  ctx.beginPath(); ctx.moveTo(ix, iy); ctx.lineTo(cx, my); ctx.stroke();
  ctx.strokeStyle = '#38bdf8'; ctx.shadowColor = '#38bdf8';
  ctx.beginPath(); ctx.moveTo(cx, my); ctx.lineTo(rx, ry); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.font = '11px JetBrains Mono'; ctx.fillStyle = '#f5a524';
  ctx.fillText('θ₁', cx-26, my-12);
  ctx.fillStyle = '#38bdf8'; ctx.fillText('θ₂', cx+12, my+24);
  ctx.fillStyle = '#6b7280'; ctx.fillText('AIR · n=1.00', 12, 18);
  const sel = document.getElementById('mediumSelect');
  ctx.fillStyle = '#38bdf8'; ctx.fillText(sel.options[sel.selectedIndex].text.toUpperCase(), 12, H-10);
}

// ===== INTERFERENCE =====
function drawInterference(){
  const c = document.getElementById('interfCanvas'); if (!c) return;
  c.width = c.offsetWidth || 700; const ctx = c.getContext('2d');
  const W = c.width, H = c.height;
  const phase = parseFloat(document.getElementById('phaseSlider').value) * Math.PI / 180;
  document.getElementById('phaseVal').textContent = document.getElementById('phaseSlider').value+'°';
  ctx.clearRect(0,0,W,H);
  // grid
  ctx.strokeStyle='rgba(255,255,255,0.04)'; ctx.lineWidth=1;
  for(let x=0;x<W;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
  ['#26', '#56', '#86'].forEach((p,i) => {
    const y = H * [0.25, 0.55, 0.85][i];
    ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke();
  });
  const amp=28, freq=4;
  // wave 1
  ctx.strokeStyle='#38bdf8'; ctx.lineWidth=2; ctx.shadowBlur=6; ctx.shadowColor='#38bdf8';
  ctx.beginPath();
  for(let x=0;x<=W;x++){const y=H*0.25+amp*Math.sin((x/W)*freq*Math.PI*2);x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
  ctx.stroke();
  // wave 2
  ctx.strokeStyle='#ef4f8a'; ctx.shadowColor='#ef4f8a';
  ctx.beginPath();
  for(let x=0;x<=W;x++){const y=H*0.55+amp*Math.sin((x/W)*freq*Math.PI*2+phase);x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
  ctx.stroke();
  // resultant
  ctx.strokeStyle='#f5a524'; ctx.lineWidth=3; ctx.shadowColor='#f5a524';
  ctx.beginPath();
  for(let x=0;x<=W;x++){
    const y1=amp*Math.sin((x/W)*freq*Math.PI*2);
    const y2=amp*Math.sin((x/W)*freq*Math.PI*2+phase);
    const y=H*0.85+(y1+y2);
    x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
  }
  ctx.stroke(); ctx.shadowBlur=0;
  ctx.font='10px JetBrains Mono'; ctx.fillStyle='#38bdf8'; ctx.fillText('WAVE 1',8,H*0.25-10);
  ctx.fillStyle='#ef4f8a'; ctx.fillText('WAVE 2',8,H*0.55-10);
  ctx.fillStyle='#f5a524'; ctx.fillText('RESULTANT',8,H*0.85-10);
  const phaseDeg = Math.round(phase * 180 / Math.PI);
  const resultAmp = Math.abs(2 * amp * Math.cos(phase/2));
  const pct = Math.round(resultAmp / (2*amp) * 100);
  let msg='', cls='';
  if(phaseDeg<=30||phaseDeg>=330){msg='การแทรกสอดแบบเสริม (สว่างสุด)'; cls='';}
  else if(phaseDeg>=150&&phaseDeg<=210){msg='การแทรกสอดแบบหักล้าง (มืดสุด)'; cls='warn';}
  else{msg=`การแทรกสอดบางส่วน (ความสว่าง ${pct}%)`; cls='mid';}
  const res = document.getElementById('interfResult');
  res.className = 'interf-result ' + cls;
  res.textContent = `เฟสต่างกัน ${phaseDeg}° → ${msg}`;
}

// ===== DIFFRACTION =====
function drawDiffraction(){
  const c = document.getElementById('diffrCanvas'); if (!c) return;
  c.width = c.offsetWidth || 700; const ctx = c.getContext('2d');
  const W = c.width, H = c.height;
  const slit = parseFloat(document.getElementById('slitSlider').value);
  document.getElementById('slitVal').textContent = slit;
  ctx.clearRect(0,0,W,H);
  const midX = W*0.38, slitH = slit*10;
  ctx.fillStyle='rgba(100,116,180,0.6)';
  ctx.fillRect(midX-4, 0, 8, H/2-slitH/2);
  ctx.fillRect(midX-4, H/2+slitH/2, 8, H-(H/2+slitH/2));
  for(let i=0;i<5;i++){
    const x=midX-30-i*22;
    ctx.strokeStyle=`rgba(56,189,248,${0.7-i*0.12})`; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.moveTo(x,12); ctx.lineTo(x,H-12); ctx.stroke();
  }
  ctx.font='10px JetBrains Mono'; ctx.fillStyle='rgba(56,189,248,0.7)'; ctx.textAlign='center';
  ctx.fillText('INCIDENT WAVE', midX-70, 14);
  const spread = Math.max(0.3, 1.5/slit);
  const numRays = 24;
  for(let i=0;i<numRays;i++){
    const angle = (i/(numRays-1)-0.5)*Math.PI*spread*1.6;
    const intensity = Math.pow(Math.cos(angle/(spread*0.9)),2);
    if(intensity<0.04) continue;
    const ex = W-20, ey = H/2 + (W-midX)*Math.tan(angle);
    if(ey<0||ey>H) continue;
    ctx.strokeStyle=`rgba(245,165,36,${intensity*0.85})`; ctx.lineWidth=intensity*2.5;
    ctx.shadowBlur=intensity*8; ctx.shadowColor='#f5a524';
    ctx.beginPath(); ctx.moveTo(midX+4,H/2); ctx.lineTo(ex,ey); ctx.stroke();
    ctx.shadowBlur=0;
  }
  ctx.strokeStyle='rgba(245,165,36,0.5)'; ctx.lineWidth=2;
  ctx.beginPath();
  for(let y=0;y<H;y++){
    const angle=Math.atan2(y-H/2, W-midX-20);
    const norm=angle/(spread*0.9);
    const I=Math.pow(Math.cos(norm),2)*Math.exp(-norm*norm*0.3);
    const x=W-8-I*30;
    y===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
  }
  ctx.stroke();
  ctx.fillStyle='rgba(245,165,36,0.8)'; ctx.textAlign='right';
  ctx.fillText('INTENSITY PATTERN', W-4, 14);
  ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.font='bold 11px JetBrains Mono';
  ctx.fillText('SLIT', midX, H/2);
  ctx.fillStyle='rgba(255,255,255,0.5)'; ctx.font='10px JetBrains Mono';
  ctx.fillText(slit<=2?'NARROW · MORE BEND':slit>=6?'WIDE · LESS BEND':'MEDIUM', midX, H-8);
  ctx.textAlign='left';
}

// ===== SPEED BARS ANIMATION =====
function animateSpeedBars(){
  const ids = ['sb-light','sb-sound','sb-plane','sb-car','sb-human'];
  const widths = [100, 65, 50, 30, 18];
  ids.forEach(id => { const el = document.getElementById(id); if (el) el.style.width = '0%'; });
  setTimeout(() => {
    ids.forEach((id, i) => {
      setTimeout(() => {
        const el = document.getElementById(id); if (el) el.style.width = widths[i] + '%';
      }, i*150);
    });
  }, 50);
}

// ===== QUIZ =====
const QUESTIONS = [
  { q:'แสงคืออะไร?', opts:['คลื่นแม่เหล็กไฟฟ้า','คลื่นเสียง','คลื่นน้ำ','อนุภาคของอากาศ'], ans:0,
    exp:'แสงคือคลื่นแม่เหล็กไฟฟ้า เดินทางในสุญญากาศได้โดยไม่ต้องอาศัยตัวกลาง' },
  { q:'แสงเดินทางในสุญญากาศด้วยความเร็วประมาณเท่าใด?', opts:['300,000 m/s','300,000 km/s','30,000 km/s','3,000,000 km/s'], ans:1,
    exp:'ความเร็วแสงในสุญญากาศ ≈ 300,000 km/s (299,792,458 m/s)' },
  { q:'มุมตกกระทบเท่าใด เมื่อมุมสะท้อนเท่ากับ 45°?', opts:['30°','45°','60°','90°'], ans:1,
    exp:'กฎการสะท้อน: มุมตกกระทบ = มุมสะท้อน เสมอ' },
  { q:'แสงสีใดมีความยาวคลื่นยาวที่สุด?', opts:['ม่วง','เขียว','เหลือง','แดง'], ans:3,
    exp:'แสงสีแดง 620–780 nm มีความยาวคลื่นยาวที่สุดในแสงที่มองเห็น' },
  { q:'ปรากฏการณ์ใดทำให้เกิดรุ้งกินน้ำ?', opts:['การสะท้อน','การหักเหและการสะท้อนในหยดน้ำ','การดูดกลืน','การแทรกสอด'], ans:1,
    exp:'รุ้งเกิดจากการที่หยดน้ำหักเหและสะท้อนแสงแดด แยกแสงขาวเป็น 7 สี' },
  { q:'ตัวกลางใดทำให้แสงเดินทางช้าที่สุด?', opts:['อากาศ','น้ำ','แก้ว','เพชร'], ans:3,
    exp:'เพชรมีดัชนีหักเห n=2.42 สูงที่สุด แสงในเพชรเดินทาง ~124,000 km/s' },
  { q:'แสงจากดวงอาทิตย์ใช้เวลาเท่าใดในการเดินทางมาถึงโลก?', opts:['8 วินาที','8 นาที 19 วินาที','1 ชั่วโมง','1 วัน'], ans:1,
    exp:'แสงเดินทาง 149.6 ล้านกิโลเมตรในเวลา 8 นาที 19 วินาที (499 วินาที)' },
  { q:'ความถี่และความยาวคลื่นมีความสัมพันธ์แบบใด?', opts:['แปรผันตรง','แปรผกผัน','ไม่มีความสัมพันธ์','เท่ากันเสมอ'], ans:1,
    exp:'c = λ × f → ความยาวคลื่นมาก ⇒ ความถี่น้อย เป็นความสัมพันธ์แบบผกผัน' },
  { q:'อะไรทำให้ท้องฟ้าเป็นสีฟ้าในตอนกลางวัน?', opts:['การสะท้อนจากทะเล','แสงสีฟ้ากระเจิงในชั้นบรรยากาศมากกว่าสีอื่น','โอโซนมีสีฟ้า','ดวงอาทิตย์ปล่อยแสงสีฟ้า'], ans:1,
    exp:'แสงสีฟ้าความยาวคลื่นสั้นกว่ากระเจิงในโมเลกุลอากาศได้มากที่สุด — Rayleigh scattering' },
  { q:'การสะท้อนกลับหมดของแสงเกิดขึ้นเมื่อใด?', opts:['แสงผ่านจากสุญญากาศไปอากาศ','แสงผ่านจากตัวกลางหนาแน่นไปเบา และมุมตกกระทบมากกว่ามุมวิกฤต','แสงตกกระทบกระจกตั้งฉาก','แสงผ่านปริซึม'], ans:1,
    exp:'TIR เกิดเมื่อแสงผ่านจาก n สูง → n ต่ำ และ θ > θc — ใช้ในใยแก้วนำแสง' },
  { q:'แสงประกอบด้วยสนามอะไรบ้าง?', opts:['สนามไฟฟ้าอย่างเดียว','สนามแม่เหล็กอย่างเดียว','สนามไฟฟ้าและสนามแม่เหล็กที่สั่นตั้งฉากกัน','สนามแรงโน้มถ่วง'], ans:2,
    exp:'แสง = คลื่นแม่เหล็กไฟฟ้า ประกอบด้วย E และ B ที่สั่นตั้งฉากซึ่งกันและกัน และตั้งฉากกับทิศการเคลื่อนที่' },
  { q:'แสงสีแดงพระอาทิตย์ตกเกิดจากอะไร?', opts:['แสงสีฟ้ากระเจิงไปหมด เหลือสีแดง-ส้ม','ดวงอาทิตย์เปลี่ยนสี','โลกหมุนเร็วขึ้น','ชั้นโอโซนหายไป'], ans:0,
    exp:'แสงเดินทางผ่านชั้นบรรยากาศนานขึ้น สีน้ำเงินกระเจิงออกหมด เหลือสีแดง-ส้ม' },
];
let qIdx = 0, score = 0, answered = false;
function initQuiz(){
  qIdx=0; score=0; answered=false;
  document.getElementById('quizQNum').style.display='';
  document.getElementById('quizQ').style.display='';
  document.getElementById('quizOpts').style.display='';
  document.getElementById('quizFB').style.display='';
  document.getElementById('quizScore').style.display='none';
  showQuestion();
}
function showQuestion(){
  if (qIdx >= QUESTIONS.length){ showScore(); return; }
  answered=false;
  const q = QUESTIONS[qIdx];
  document.getElementById('quizProg').style.width = (qIdx/QUESTIONS.length*100)+'%';
  document.getElementById('quizQNum').textContent = `QUESTION ${String(qIdx+1).padStart(2,'0')} / ${QUESTIONS.length}`;
  document.getElementById('quizQ').textContent = q.q;
  document.getElementById('quizOpts').innerHTML = q.opts.map((o,i)=>
    `<button class="quiz-opt" onclick="answerQ(${i})"><span class="letter">${String.fromCharCode(65+i)}</span><span>${o}</span></button>`).join('');
  document.getElementById('quizFB').className='quiz-fb';
  document.getElementById('quizFB').textContent='';
  document.getElementById('quizNextBtn').style.display='none';
}
function answerQ(i){
  if (answered) return; answered = true;
  const q = QUESTIONS[qIdx];
  const opts = document.querySelectorAll('.quiz-opt');
  opts.forEach(o=>o.classList.add('disabled'));
  const fb = document.getElementById('quizFB');
  if (i===q.ans){
    opts[i].classList.add('correct');
    score++;
    fb.className = 'quiz-fb show ok';
    fb.innerHTML = `<strong style="color:var(--green);">✓ ถูกต้อง</strong> · ${q.exp}`;
  } else {
    opts[i].classList.add('wrong'); opts[q.ans].classList.add('correct');
    fb.className = 'quiz-fb show no';
    fb.innerHTML = `<strong style="color:var(--red);">✗ ไม่ถูกต้อง</strong> · ${q.exp}`;
  }
  const btn = document.getElementById('quizNextBtn');
  btn.style.display = 'inline-flex';
  btn.textContent = (qIdx === QUESTIONS.length-1) ? 'VIEW SCORE →' : 'NEXT →';
}
function nextQuestion(){ qIdx++; showQuestion(); }
function showScore(){
  document.getElementById('quizProg').style.width='100%';
  document.getElementById('quizQNum').style.display='none';
  document.getElementById('quizQ').style.display='none';
  document.getElementById('quizOpts').style.display='none';
  document.getElementById('quizFB').style.display='none';
  document.getElementById('quizNextBtn').style.display='none';
  const pct = Math.round(score/QUESTIONS.length*100);
  let grade='', color='var(--amber)';
  if (pct>=90){ grade='ยอดเยี่ยม · Excellent'; color='var(--amber)'; }
  else if (pct>=70){ grade='ดีมาก · Great'; color='var(--green)'; }
  else if (pct>=50){ grade='ผ่าน · Pass'; color='var(--cyan)'; }
  else { grade='ลองใหม่ · Try Again'; color='var(--red)'; }
  const s = document.getElementById('quizScore');
  s.style.display='block';
  s.innerHTML = `
    <div style="font-family:var(--mono);font-size:11px;color:var(--ink-low);letter-spacing:0.18em;margin-bottom:14px;">FINAL SCORE</div>
    <div class="big" style="color:${color};">${score}<span class="div">/${QUESTIONS.length}</span></div>
    <div class="pct">${pct}% CORRECT</div>
    <div class="msg" style="color:${color};">${grade}</div>
    <button class="icon-btn primary" onclick="initQuiz()">↺ RESTART</button>`;
}

// ===== SUN JOURNEY =====
let sunAnimRunning = false, sunAnimId = null;
let sunProgress = 0, sunElapsed = 0, sunLastTime = null;
const SUN_TOTAL = 499;
const milestones = [
  { p: 0.00, text: 'แสงออกจากผิวดวงอาทิตย์ที่ความเร็ว 299,792,458 m/s' },
  { p: 0.15, text: 'ผ่านวงโคจรดาวพุธ — 57.9 ล้าน กม. จากดวงอาทิตย์' },
  { p: 0.25, text: 'ผ่านบริเวณดาวศุกร์ — แสงใช้เวลา ~2 นาที' },
  { p: 0.38, text: 'ครึ่งทางแรก! แสงผ่านมา 75 ล้าน กม. (4 นาที)' },
  { p: 0.60, text: 'เข้าใกล้โลก — ผ่านมา 90 ล้าน กม.' },
  { p: 0.80, text: 'เข้าสู่ระบบโลก-ดวงจันทร์ เกือบถึงแล้ว' },
  { p: 0.93, text: 'ผ่านวงโคจรดวงจันทร์ — อีกไม่กี่วินาทีถึงโลก' },
  { p: 1.00, text: '✓ แสงถึงโลก · 8:19 · 149.6 million km · 499 sec' },
];
let lastMilestoneIdx = -1;
let sunParticles = [];
let earthGlow = 0;

function initSunCanvas(){
  const c = document.getElementById('sunJourneyCanvas'); if (!c) return;
  c.width = c.offsetWidth || 1000;
  c.height = 260;
  drawSunScene(0);
}
function toggleSunAnim(){
  sunAnimRunning = !sunAnimRunning;
  document.getElementById('sunPlayBtn').textContent = sunAnimRunning ? '⏸ Pause' : '▶ Play';
  if (sunAnimRunning){ sunLastTime = null; sunAnimLoop(); }
}
function resetSunAnim(){
  sunAnimRunning = false; sunProgress = 0; sunElapsed = 0; sunLastTime = null;
  lastMilestoneIdx = -1; sunParticles = []; earthGlow = 0;
  document.getElementById('sunPlayBtn').textContent = '▶ Play';
  document.getElementById('sunTimer').textContent = '0:00.0';
  document.getElementById('journeyProg').style.width = '0%';
  document.getElementById('distLabel').textContent = '0.0 / 149.6 MIO KM';
  document.getElementById('milestoneBox').innerHTML =
    '<span style="font-family:var(--mono);font-size:10px;color:var(--ink-low);letter-spacing:0.14em;">// STATUS:</span> <span>กด PLAY เพื่อเริ่มจำลองการเดินทางของแสงจากดวงอาทิตย์</span>';
  if (sunAnimId){ cancelAnimationFrame(sunAnimId); sunAnimId = null; }
  drawSunScene(0);
}
function sunAnimLoop(ts){
  if (!sunAnimRunning) return;
  if (!sunLastTime) sunLastTime = ts || performance.now();
  const dt = Math.min(((ts || performance.now()) - sunLastTime)/1000, 0.05);
  sunLastTime = ts || performance.now();
  const speed = parseFloat(document.getElementById('simSpeed').value);
  sunElapsed += dt * speed * 12; // boost 12x baseline so 1× ≈ 40s
  sunProgress = Math.min(sunElapsed / SUN_TOTAL, 1);
  const realSec = sunProgress * SUN_TOTAL;
  const m = Math.floor(realSec/60), s = Math.floor(realSec%60), ds = Math.floor((realSec%1)*10);
  document.getElementById('sunTimer').textContent = `${m}:${String(s).padStart(2,'0')}.${ds}`;
  document.getElementById('journeyProg').style.width = (sunProgress*100).toFixed(1)+'%';
  const dist = (sunProgress * 149.6).toFixed(1);
  document.getElementById('distLabel').textContent = `${dist} / 149.6 MIO KM`;
  for (let i = lastMilestoneIdx + 1; i < milestones.length; i++){
    if (sunProgress >= milestones[i].p){
      lastMilestoneIdx = i;
      document.getElementById('milestoneBox').innerHTML =
        `<span style="font-family:var(--mono);font-size:10px;color:var(--cyan);letter-spacing:0.14em;">// MILESTONE ${String(i+1).padStart(2,'0')}:</span><span>${milestones[i].text}</span>`;
    }
  }
  if (Math.random() < 0.4){
    sunParticles.push({ life:1, offset:(Math.random()-0.5)*18, hue:40+Math.random()*40 });
  }
  sunParticles = sunParticles.filter(p => p.life > 0);
  sunParticles.forEach(p => p.life -= 0.012);
  earthGlow = sunProgress >= 1 ? Math.min(earthGlow + 0.04, 1) : 0;
  drawSunScene(sunProgress);
  if (sunProgress >= 1){ sunAnimRunning = false; document.getElementById('sunPlayBtn').textContent = '▶ Play'; return; }
  sunAnimId = requestAnimationFrame(sunAnimLoop);
}
function drawSunScene(prog){
  const c = document.getElementById('sunJourneyCanvas'); if (!c) return;
  const ctx = c.getContext('2d'); const W = c.width, H = c.height;
  ctx.clearRect(0,0,W,H);
  // bg
  const bg = ctx.createLinearGradient(0,0,W,0);
  bg.addColorStop(0,'#1a0800'); bg.addColorStop(0.15,'#040816');
  bg.addColorStop(0.85,'#040816'); bg.addColorStop(1,'#001028');
  ctx.fillStyle = bg; ctx.fillRect(0,0,W,H);
  // stars
  const starSeeds = [[0.12,0.15],[0.22,0.72],[0.35,0.22],[0.48,0.65],[0.55,0.10],
    [0.63,0.80],[0.70,0.35],[0.75,0.58],[0.80,0.18],[0.88,0.75],[0.42,0.45],[0.90,0.42]];
  starSeeds.forEach(([sx,sy], i) => {
    const flicker = 0.4 + 0.6 * Math.abs(Math.sin(Date.now()*0.001*(i+1)*0.3));
    ctx.globalAlpha = flicker * 0.7;
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(sx*W, sy*H, 1.2, 0, Math.PI*2); ctx.fill();
  });
  ctx.globalAlpha = 1;
  // grid
  ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 1;
  for (let x=0; x<W; x+=80){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
  // crosshair frame brackets
  ctx.strokeStyle = '#f5a524'; ctx.lineWidth = 1;
  const B = 12;
  [[14,14],[W-14,14],[14,H-14],[W-14,H-14]].forEach(([x,y], i) => {
    const dx = i%2 ? -B : B, dy = i<2 ? B : -B;
    ctx.beginPath(); ctx.moveTo(x, y+dy); ctx.lineTo(x, y); ctx.lineTo(x+dx, y); ctx.stroke();
  });

  const PAD = 60;
  const sunX = PAD + 30, sunR = 38;
  const earthX = W - PAD - 24, earthR = 20;
  const pathY = H/2;
  const mercX = sunX + (earthX - sunX) * 0.30;
  const venusX = sunX + (earthX - sunX) * 0.52;
  const moonX = earthX - 44;

  ctx.setLineDash([3,5]);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1;
  [mercX, venusX].forEach(ox => { ctx.beginPath(); ctx.moveTo(ox, 24); ctx.lineTo(ox, H-24); ctx.stroke(); });
  ctx.setLineDash([]);
  ctx.font = '10px JetBrains Mono'; ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.textAlign = 'center';
  ctx.fillText('MERCURY', mercX, 18);
  ctx.fillText('VENUS', venusX, 18);
  ctx.fillText('MOON', moonX, pathY-26);

  // beam glow
  const beamGrad = ctx.createLinearGradient(sunX, 0, earthX, 0);
  beamGrad.addColorStop(0, 'rgba(245,165,36,0.25)');
  beamGrad.addColorStop(prog, 'rgba(255,240,180,0.18)');
  beamGrad.addColorStop(Math.min(prog+0.01,1), 'rgba(0,0,0,0)');
  beamGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = beamGrad; ctx.fillRect(sunX, pathY-14, earthX-sunX, 28);
  // beam line
  const beamEnd = sunX + (earthX-sunX)*prog;
  const lineGrad = ctx.createLinearGradient(sunX, 0, beamEnd, 0);
  lineGrad.addColorStop(0, '#ffe066'); lineGrad.addColorStop(0.5, '#fff');
  lineGrad.addColorStop(1, '#fff8cc');
  ctx.strokeStyle = lineGrad; ctx.lineWidth = 3;
  ctx.shadowBlur = 12; ctx.shadowColor = '#ffee88';
  ctx.beginPath(); ctx.moveTo(sunX, pathY); ctx.lineTo(beamEnd, pathY); ctx.stroke();
  ctx.shadowBlur = 0;
  // particles
  sunParticles.forEach(p => {
    const px = sunX + (beamEnd - sunX) * (1 - p.life * 0.8);
    const py = pathY + p.offset * (1 - prog);
    ctx.globalAlpha = p.life * 0.85;
    ctx.fillStyle = `hsl(${p.hue},100%,85%)`;
    ctx.shadowBlur = 8; ctx.shadowColor = `hsl(${p.hue},100%,70%)`;
    ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI*2); ctx.fill();
    ctx.shadowBlur = 0;
  });
  ctx.globalAlpha = 1;
  if (prog > 0 && prog < 1){
    ctx.fillStyle = '#fff'; ctx.shadowBlur = 18; ctx.shadowColor = '#ffffaa';
    ctx.beginPath(); ctx.arc(beamEnd, pathY, 4.5, 0, Math.PI*2); ctx.fill();
    ctx.shadowBlur = 0;
  }
  if (prog > 0.05){
    const distKm = (prog * 149.6).toFixed(1);
    ctx.font = 'bold 11px JetBrains Mono'; ctx.fillStyle = '#f5a524'; ctx.textAlign = 'center';
    ctx.fillText(`${distKm} M km`, beamEnd, pathY - 22);
  }
  // sun
  for (let r = sunR + 24; r >= sunR + 4; r -= 4){
    const alpha = 0.04 + (sunR + 24 - r)*0.008;
    ctx.beginPath(); ctx.arc(sunX, pathY, r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(255,160,20,${alpha})`; ctx.fill();
  }
  const sunGrad = ctx.createRadialGradient(sunX-8, pathY-8, 4, sunX, pathY, sunR);
  sunGrad.addColorStop(0,'#fff7a0'); sunGrad.addColorStop(0.4,'#ffcc00');
  sunGrad.addColorStop(0.85,'#ff6600'); sunGrad.addColorStop(1,'#cc2200');
  ctx.beginPath(); ctx.arc(sunX, pathY, sunR, 0, Math.PI*2); ctx.fillStyle = sunGrad; ctx.fill();
  const t = Date.now()*0.001;
  [[0.3,14],[1.1,10],[2.0,12],[3.3,9],[4.5,13],[5.5,11]].forEach(([a,len]) => {
    const flicker = 0.7 + 0.3 * Math.sin(t*2 + a*3);
    ctx.strokeStyle = `rgba(255,200,60,${0.5*flicker})`; ctx.lineWidth = 2;
    ctx.shadowBlur = 6; ctx.shadowColor = '#ffcc00';
    ctx.beginPath();
    ctx.moveTo(sunX + Math.cos(a + t*0.2)*(sunR+2), pathY + Math.sin(a + t*0.2)*(sunR+2));
    ctx.lineTo(sunX + Math.cos(a + t*0.2)*(sunR+len*flicker), pathY + Math.sin(a + t*0.2)*(sunR+len*flicker));
    ctx.stroke(); ctx.shadowBlur = 0;
  });
  ctx.font = 'bold 10px JetBrains Mono'; ctx.fillStyle = '#ffe'; ctx.textAlign = 'center';
  ctx.fillText('SUN', sunX, pathY + sunR + 18);
  // earth
  if (earthGlow > 0){
    ctx.beginPath(); ctx.arc(earthX, pathY, earthR + 22*earthGlow, 0, Math.PI*2);
    ctx.fillStyle = `rgba(56,189,248,${0.18*earthGlow})`; ctx.fill();
  }
  const atmoGrad = ctx.createRadialGradient(earthX, pathY, earthR, earthX, pathY, earthR+10);
  atmoGrad.addColorStop(0, 'rgba(56,189,248,0.3)'); atmoGrad.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.beginPath(); ctx.arc(earthX, pathY, earthR+10, 0, Math.PI*2); ctx.fillStyle = atmoGrad; ctx.fill();
  const earthGrad = ctx.createRadialGradient(earthX-5, pathY-5, 3, earthX, pathY, earthR);
  earthGrad.addColorStop(0,'#5bf'); earthGrad.addColorStop(0.4,'#1a7fcc');
  earthGrad.addColorStop(0.7,'#0d5c99'); earthGrad.addColorStop(1,'#073d66');
  ctx.beginPath(); ctx.arc(earthX, pathY, earthR, 0, Math.PI*2); ctx.fillStyle = earthGrad; ctx.fill();
  ctx.fillStyle = 'rgba(34,160,60,0.85)';
  [[earthX-4,pathY-5,6,5],[earthX+5,pathY+2,5,4],[earthX-7,pathY+4,4,3]].forEach(([cx,cy,rx,ry]) => {
    ctx.beginPath(); ctx.ellipse(cx,cy,rx,ry,0.5,0,Math.PI*2); ctx.fill();
  });
  ctx.font = 'bold 10px JetBrains Mono'; ctx.fillStyle = '#7dd3fc'; ctx.textAlign = 'center';
  ctx.fillText('EARTH', earthX, pathY + earthR + 18);
  if (prog >= 1){
    ctx.font = 'bold 13px JetBrains Mono'; ctx.fillStyle = '#34d399'; ctx.textAlign = 'center';
    ctx.shadowBlur = 12; ctx.shadowColor = '#34d399';
    ctx.fillText('✓ ARRIVED', earthX, pathY - earthR - 22);
    ctx.shadowBlur = 0;
  }
  // top-right HUD
  ctx.font = 'bold 10px JetBrains Mono'; ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(245,165,36,0.9)';
  const realSec2 = prog * SUN_TOTAL;
  const mm = Math.floor(realSec2/60), ss2 = Math.floor(realSec2%60);
  ctx.fillText(`T+ ${mm}:${String(ss2).padStart(2,'0')}`, W - 28, 28);
  ctx.textAlign = 'left';
}

// ===== INIT =====
window.addEventListener('load', () => {
  buildNav();
  buildChapterGrid();
  buildDailyGrid();
  buildColorTable();
  // mark home active
  document.querySelectorAll('.nav-link').forEach(b => b.classList.toggle('active', b.dataset.nav==='home'));
  setTimeout(() => { initWaveCanvas(); drawWave(); }, 200);
  // animate speed bars on first reveal-ish
  setTimeout(animateSpeedBars, 600);
});
window.addEventListener('resize', () => {
  initWaveCanvas();
  initSunCanvas();
  drawReflectDemo(); drawRefractDemo();
  drawReflect(); drawRefract();
  drawInterference(); drawDiffraction();
});

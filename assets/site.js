/* RAVERO staging site — small, dependency-free script */

/* ------------------------------------------------------------------
   WAITLIST SETTINGS
   Leave FORM_ENDPOINT empty to run in demo mode (sign-ups are kept in
   this browser only). To collect real sign-ups, paste a form endpoint
   here, e.g. a Formspree or Brevo form URL that accepts a POST.
------------------------------------------------------------------- */
const FORM_ENDPOINT = "";

/* ---------- Signal dial illustration (shows the Morse R at twelve) ---------- */
function dialSVG(o){
  const {dial="#141416", index="#5a5d63", hands="#E8E4DD", text="#F4F1EC", sub="#6a6d72", name="", chrono=false, size=420} = o;
  let idx = "";
  [30,60,90,120,150,180,210,240,270,300,330].forEach(a=>{
    const long = a%90===0;
    idx += `<g transform="rotate(${a} 210 210)"><rect x="208" y="76" width="4" height="${long?14:12}" rx="1"/></g>`;
  });
  const subdials = chrono ? `
    <circle cx="160" cy="215" r="26" fill="none" stroke="${index}" stroke-width="1.2"/>
    <circle cx="260" cy="215" r="26" fill="none" stroke="${index}" stroke-width="1.2"/>
    <circle cx="210" cy="262" r="20" fill="none" stroke="${index}" stroke-width="1.2"/>
    <rect x="159" y="195" width="2" height="20" fill="${hands}"/>
    <rect x="259" y="215" width="2" height="18" fill="${hands}" transform="rotate(120 260 215)"/>` : "";
  return `<svg viewBox="0 0 420 420" width="${size}" height="${size}" fill="none" role="img" aria-label="${name} watch illustration">
    <rect x="172" y="0" width="76" height="58" rx="8" fill="#26262a"/>
    <rect x="172" y="362" width="76" height="58" rx="8" fill="#26262a"/>
    <rect x="206" y="0" width="3" height="58" fill="#C81E2E" opacity=".85"/>
    <circle cx="210" cy="210" r="158" fill="#2b2b2f" stroke="#3a3a40" stroke-width="2"/>
    <circle cx="210" cy="210" r="144" fill="#1a1a1d"/>
    <rect x="366" y="200" width="16" height="20" rx="4" fill="#3a3a40"/>
    ${chrono?'<rect x="360" y="150" width="12" height="16" rx="3" fill="#3a3a40"/><rect x="360" y="254" width="12" height="16" rx="3" fill="#3a3a40"/>':''}
    <circle cx="210" cy="210" r="136" fill="${dial}" stroke="#2a2a2e"/>
    <g fill="${index}">${idx}</g>
    <rect x="187.5" y="80" width="7" height="7" rx="1" fill="#C81E2E"/>
    <rect x="199" y="80" width="22" height="7" rx="1" fill="#C81E2E"/>
    <rect x="225.5" y="80" width="7" height="7" rx="1" fill="#C81E2E"/>
    <text x="210" y="${chrono?132:142}" text-anchor="middle" fill="${text}" font-family="Archivo, sans-serif" font-weight="800" font-size="15" letter-spacing="5">RAVERO</text>
    <text x="210" y="${chrono?148:158}" text-anchor="middle" fill="${sub}" font-family="Inter, sans-serif" font-size="6.5" letter-spacing="4">— LONDON —</text>
    <text x="210" y="${chrono?306:300}" text-anchor="middle" fill="${sub}" font-family="Inter, sans-serif" font-size="7" letter-spacing="3">${name.toUpperCase()}</text>
    ${subdials}
    <rect x="206.5" y="120" width="7" height="95" rx="3.5" fill="${hands}" transform="rotate(312 210 210)"/>
    <rect x="207.5" y="145" width="5" height="70" rx="2.5" fill="${hands}" transform="rotate(35 210 210)"/>
    <g class="secs-hand"><rect x="208.7" y="96" width="2.6" height="132" rx="1.3" fill="#C81E2E"/><rect x="208.7" y="210" width="2.6" height="26" rx="1.3" fill="#C81E2E"/></g>
    <circle cx="210" cy="210" r="7" fill="${hands}"/><circle cx="210" cy="210" r="3.4" fill="#C81E2E"/>
  </svg>`;
}


/* ---------- Aura studio render (hero, Aura section, Aura card) ---------- */
function auraStudio(uid, opts={}){
  const u = id => `${uid}-${id}`;
  const cx=300, cy=450;
  let ticks="", idx="";
  for(let i=0;i<60;i++){
    if(i%5===0 || [1,2,58,59].includes(i)) continue;
    ticks += `<rect x="299.2" y="${cy-160}" width="1.6" height="7" fill="#4a4d53" transform="rotate(${i*6} ${cx} ${cy})"/>`;
  }
  for(let h=1;h<12;h++){
    const big = h%3===0;
    idx += `<g transform="rotate(${h*30} ${cx} ${cy})">
      <rect x="${cx-(big?4.5:3.5)}" y="${cy-150}" width="${big?9:7}" height="${big?34:26}" rx="1.5" fill="url(#${u('idx')})"/>
      <rect x="${cx-0.6}" y="${cy-148}" width="1.2" height="${big?30:22}" fill="#fff" opacity=".55"/></g>`;
  }
  return `<svg viewBox="0 0 600 900" role="img" aria-label="RAVERO Aura watch with the red Morse R Signal at twelve" class="aura-svg">
  <defs>
    <linearGradient id="${u('strap')}" x1="0" x2="1"><stop offset="0" stop-color="#0c0c0d"/><stop offset=".5" stop-color="#1f1f22"/><stop offset="1" stop-color="#0c0c0d"/></linearGradient>
    <linearGradient id="${u('strapfadeT')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#fff"/></linearGradient>
    <linearGradient id="${u('strapfadeB')}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#fff"/></linearGradient>
    <mask id="${u('mT')}"><rect x="0" y="0" width="600" height="300" fill="url(#${u('strapfadeT')})"/></mask>
    <mask id="${u('mB')}"><rect x="0" y="600" width="600" height="300" fill="url(#${u('strapfadeB')})"/></mask>
    <linearGradient id="${u('case')}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6b6e74"/><stop offset=".22" stop-color="#2a2b2f"/><stop offset=".5" stop-color="#17181b"/>
      <stop offset=".72" stop-color="#3a3c41"/><stop offset=".86" stop-color="#8d9096"/><stop offset="1" stop-color="#2a2b2f"/></linearGradient>
    <linearGradient id="${u('bezel')}" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9ccd1"/><stop offset=".18" stop-color="#4b4e54"/><stop offset=".45" stop-color="#1c1d20"/>
      <stop offset=".7" stop-color="#5d6066"/><stop offset=".9" stop-color="#b6b9be"/><stop offset="1" stop-color="#3a3c41"/></linearGradient>
    <radialGradient id="${u('dial')}" cx=".42" cy=".36" r=".75">
      <stop offset="0" stop-color="#26272c"/><stop offset=".55" stop-color="#121215"/><stop offset="1" stop-color="#060607"/></radialGradient>
    <linearGradient id="${u('idx')}" x1="0" x2="1"><stop offset="0" stop-color="#9a9da3"/><stop offset=".5" stop-color="#f4f1ec"/><stop offset="1" stop-color="#6d7076"/></linearGradient>
    <linearGradient id="${u('hand')}" x1="0" x2="1"><stop offset="0" stop-color="#d8d4cc"/><stop offset=".5" stop-color="#ffffff"/><stop offset=".5" stop-color="#9c9890"/><stop offset="1" stop-color="#c9c5bd"/></linearGradient>
    <linearGradient id="${u('glass')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".35" stop-color="#fff" stop-opacity=".03"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <filter id="${u('shadow')}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="30" stdDeviation="28" flood-color="#000" flood-opacity=".75"/></filter>
    <filter id="${u('glow')}" x="-100%" y="-300%" width="300%" height="700%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <pattern id="${u('sun')}" width="600" height="900" patternUnits="userSpaceOnUse">
      ${Array.from({length:90},(_,i)=>`<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-170}" stroke="#fff" stroke-opacity="${i%2?.018:.035}" stroke-width="3" transform="rotate(${i*4} ${cx} ${cy})"/>`).join("")}
    </pattern>
  </defs>
  <!-- strap -->
  <g mask="url(#${u('mT')})"><path d="M212 0 H388 L392 280 H208 Z" fill="url(#${u('strap')})"/>
    ${Array.from({length:9},(_,i)=>`<rect x="${226}" y="${40+i*26}" width="148" height="1" fill="#000" opacity=".5"/>`).join("")}
    <line x1="222" y1="0" x2="220" y2="280" stroke="#333" stroke-dasharray="6 6"/><line x1="378" y1="0" x2="380" y2="280" stroke="#333" stroke-dasharray="6 6"/>
    <rect x="298" y="0" width="4" height="280" fill="#C81E2E" opacity=".8"/></g>
  <g mask="url(#${u('mB')})"><path d="M208 620 H392 L388 900 H212 Z" fill="url(#${u('strap')})"/>
    ${Array.from({length:9},(_,i)=>`<rect x="${226}" y="${650+i*26}" width="148" height="1" fill="#000" opacity=".5"/>`).join("")}
    <line x1="220" y1="620" x2="222" y2="900" stroke="#333" stroke-dasharray="6 6"/><line x1="380" y1="620" x2="378" y2="900" stroke="#333" stroke-dasharray="6 6"/>
    <rect x="298" y="620" width="4" height="280" fill="#C81E2E" opacity=".8"/></g>
  <g filter="url(#${u('shadow')})">
    <!-- lugs -->
    <path d="M196 300 L214 232 H262 L262 290 Z M404 300 L386 232 H338 L338 290 Z" fill="url(#${u('case')})"/>
    <path d="M196 600 L214 668 H262 L262 610 Z M404 600 L386 668 H338 L338 610 Z" fill="url(#${u('case')})"/>
    <!-- crown -->
    <rect x="490" y="428" width="30" height="44" rx="6" fill="url(#${u('bezel')})"/>
    ${Array.from({length:7},(_,i)=>`<rect x="${493+i*3.6}" y="430" width="1.4" height="40" fill="#000" opacity=".35"/>`).join("")}
    <rect x="514" y="440" width="5" height="20" rx="2" fill="#C81E2E"/>
    <!-- case + bezel -->
    <circle cx="${cx}" cy="${cy}" r="198" fill="url(#${u('case')})"/>
    <circle cx="${cx}" cy="${cy}" r="186" fill="url(#${u('bezel')})"/>
    <circle cx="${cx}" cy="${cy}" r="176" fill="#0b0b0c"/>
  </g>
  <!-- dial -->
  <circle cx="${cx}" cy="${cy}" r="170" fill="url(#${u('dial')})"/>
  <circle cx="${cx}" cy="${cy}" r="170" fill="url(#${u('sun')})"/>
  <circle cx="${cx}" cy="${cy}" r="163" stroke="#2c2d31" stroke-width="1" fill="none"/>
  ${ticks}${idx}
  <!-- THE SIGNAL -->
  <g filter="url(#${u('glow')})" class="sig">
    <rect class="sig-a" x="263" y="296" width="12" height="12" rx="1.5" fill="#E0283A"/>
    <rect class="sig-b" x="282" y="296" width="36" height="12" rx="1.5" fill="#E0283A"/>
    <rect class="sig-c" x="325" y="296" width="12" height="12" rx="1.5" fill="#E0283A"/>
  </g>
  <text x="${cx}" y="380" text-anchor="middle" fill="#F4F1EC" font-family="Archivo, sans-serif" font-weight="800" font-size="22" letter-spacing="8">RAVERO</text>
  <text x="${cx}" y="398" text-anchor="middle" fill="#8A8D91" font-family="Inter, sans-serif" font-size="8.5" letter-spacing="5">— LONDON —</text>
  <text x="${cx}" y="545" text-anchor="middle" fill="#8A8D91" font-family="Inter, sans-serif" font-size="9" letter-spacing="5">AURA</text>
  <text x="${cx}" y="560" text-anchor="middle" fill="#56595e" font-family="Inter, sans-serif" font-size="6.5" letter-spacing="3">QUARTZ</text>
  <!-- hands at 10:09 -->
  <path d="M${cx} ${cy-118} L${cx+7} ${cy-20} L${cx} ${cy+16} L${cx-7} ${cy-20} Z" fill="url(#${u('hand')})" transform="rotate(54 ${cx} ${cy})"/>
  <path d="M${cx} ${cy-84} L${cx+8} ${cy-14} L${cx} ${cy+14} L${cx-8} ${cy-14} Z" fill="url(#${u('hand')})" transform="rotate(-55 ${cx} ${cy})"/>
  <g class="aura-sec" style="transform-origin:${cx}px ${cy}px">
    <rect x="${cx-1.4}" y="${cy-150}" width="2.8" height="180" rx="1.4" fill="#E0283A"/>
    <circle cx="${cx}" cy="${cy+30}" r="6" fill="#E0283A"/>
  </g>
  <circle cx="${cx}" cy="${cy}" r="9" fill="#d8d4cc"/><circle cx="${cx}" cy="${cy}" r="4" fill="#E0283A"/>
  <!-- crystal reflection -->
  <path d="M${cx-165} ${cy-20} A170 170 0 0 1 ${cx+60} ${cy-160} L${cx+20} ${cy-110} A120 120 0 0 0 ${cx-110} ${cy-10} Z" fill="url(#${u('glass')})"/>
</svg>`;
}

document.querySelectorAll("[data-aura]").forEach((el,i)=>{ el.innerHTML = auraStudio("au"+i); });

/* real-time seconds hand */
(function tickSec(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const s = new Date(); const deg = (s.getSeconds() + s.getMilliseconds()/1000) * 6;
  document.querySelectorAll(".aura-sec").forEach(g=> g.style.transform = `rotate(${deg}deg)`);
  requestAnimationFrame(tickSec);
})();

document.querySelectorAll("[data-dial]").forEach(el=>{
  el.innerHTML = dialSVG({name: el.dataset.dial, size: +(el.dataset.size||420)});
});

/* ---------- Waitlist ---------- */
const form = document.getElementById("wait-form");
if (form){
  form.addEventListener("submit", async e=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    data.submittedAt = new Date().toISOString();
    try{
      if (FORM_ENDPOINT){
        const r = await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data)});
        if(!r.ok) throw new Error("send failed");
      } else {
        const list = JSON.parse(localStorage.getItem("ravero_waitlist_demo")||"[]");
        list.push(data);
        localStorage.setItem("ravero_waitlist_demo", JSON.stringify(list));
      }
      form.style.display="none";
      document.getElementById("wait-done").style.display="block";
    }catch(err){
      const n=document.getElementById("wait-err"); if(n) n.style.display="block";
    }
  });
}

/* ---------- Reveal on scroll ---------- */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es=>{
  es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target);} });
},{threshold:.12}) : null;
document.querySelectorAll(".rv").forEach(el=> io ? io.observe(el) : el.classList.add("in"));

const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

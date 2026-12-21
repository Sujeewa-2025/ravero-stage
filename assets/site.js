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
    <text x="210" y="${chrono?132:142}" text-anchor="middle" fill="${text}" font-family="Montserrat, sans-serif" font-weight="800" font-size="15" letter-spacing="5">RAVERO</text>
    <text x="210" y="${chrono?148:158}" text-anchor="middle" fill="${sub}" font-family="Montserrat, sans-serif" font-size="6.5" letter-spacing="4">— LONDON —</text>
    <text x="210" y="${chrono?306:300}" text-anchor="middle" fill="${sub}" font-family="Montserrat, sans-serif" font-size="7" letter-spacing="3">${name.toUpperCase()}</text>
    ${subdials}
    <rect x="206.5" y="120" width="7" height="95" rx="3.5" fill="${hands}" transform="rotate(312 210 210)"/>
    <rect x="207.5" y="145" width="5" height="70" rx="2.5" fill="${hands}" transform="rotate(35 210 210)"/>
    <g class="secs-hand"><rect x="208.7" y="96" width="2.6" height="132" rx="1.3" fill="#C81E2E"/><rect x="208.7" y="210" width="2.6" height="26" rx="1.3" fill="#C81E2E"/></g>
    <circle cx="210" cy="210" r="7" fill="${hands}"/><circle cx="210" cy="210" r="3.4" fill="#C81E2E"/>
  </svg>`;
}


/* ---------- Aura studio render (hero, Aura section, Aura card) ---------- */
function auraStudio(uid){
  const u = id => `${uid}-${id}`;
  const cx=300, cy=450;
  // octagon with chamfered corners
  const oct = (r, k=0.414) => {
    const a=r, b=r*k; 
    return `M${cx-b} ${cy-a} L${cx+b} ${cy-a} L${cx+a} ${cy-b} L${cx+a} ${cy+b} L${cx+b} ${cy+a} L${cx-b} ${cy+a} L${cx-a} ${cy+b} L${cx-a} ${cy-b} Z`;
  };
  const verts = (r,k=0.414)=>{const a=r,b=r*k;return [[cx-b,cy-a],[cx+b,cy-a],[cx+a,cy-b],[cx+a,cy+b],[cx+b,cy+a],[cx-b,cy+a],[cx-a,cy+b],[cx-a,cy-b]];};
  // screws at bezel vertices, slightly inset
  const screws = verts(176,0.36).map(([x,y],i)=>{
    const ang = i*45+22;
    return `<g transform="translate(${x} ${y})"><circle r="8.5" fill="url(#${u('screw')})"/><circle r="8.5" fill="none" stroke="#000" stroke-opacity=".6"/>
      <rect x="-5.5" y="-1.2" width="11" height="2.4" fill="#0a0a0b" transform="rotate(${ang})"/></g>`;}).join("");
  // minute track: Morse-style dashes and dots on the flange
  let track="";
  for(let i=0;i<60;i++){
    if([0,59,1].includes(i)) continue;
    const five = i%5===0;
    track += five
      ? `<rect x="${cx-4}" y="${cy-160}" width="8" height="3" rx="1" fill="#8A8D91" transform="rotate(${i*6} ${cx} ${cy})"/>`
      : `<circle cx="${cx}" cy="${cy-158.5}" r="1.3" fill="#4d5056" transform="rotate(${i*6} ${cx} ${cy})"/>`;
  }
  // applied indices (skip 12, which is the Signal)
  let idx="";
  for(let h=1;h<12;h++){
    const big = h%3===0;
    const w = big?7:5.5, len = big?30:22;
    const one = (dx=0)=>`<path d="M${cx-w/2+dx} ${cy-146} L${cx+w/2+dx} ${cy-146} L${cx+w/2-1+dx} ${cy-146+len} L${cx-w/2+1+dx} ${cy-146+len} Z" fill="url(#${u('idx')})"/>
      <rect x="${cx-1+dx}" y="${cy-143}" width="2" height="${len-6}" fill="#E9E4D6" opacity=".9"/>`;
    idx += `<g transform="rotate(${h*30} ${cx} ${cy})">${big?one(-5)+one(5):one()}</g>`;
  }
  const strap = (top)=>{
    const y0 = top?0:612, y1 = top?288:900;
    const ribs = Array.from({length:10},(_,i)=>{const y = top? 28+i*26 : 640+i*26; return `<rect x="212" y="${y}" width="176" height="12" rx="3" fill="url(#${u('rib')})"/>`;}).join("");
    const shape = top
      ? `M214 0 H386 L396 288 H204 Z`
      : `M204 612 H396 L386 900 H214 Z`;
    return `<g mask="url(#${u(top?'mT':'mB')})"><path d="${shape}" fill="#121214"/>${ribs}
      <rect x="292" y="${y0}" width="16" height="${y1-y0}" fill="#0a0a0b"/><rect x="297" y="${y0}" width="6" height="${y1-y0}" fill="#C81E2E"/></g>`;
  };
  return `<svg viewBox="0 0 600 900" role="img" aria-label="RAVERO Aura concept: octagonal black case with the red Morse R Signal bar at twelve" class="aura-svg">
  <defs>
    <linearGradient id="${u('fadeT')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#fff"/></linearGradient>
    <linearGradient id="${u('fadeB')}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#fff"/></linearGradient>
    <mask id="${u('mT')}"><rect width="600" height="300" fill="url(#${u('fadeT')})"/></mask>
    <mask id="${u('mB')}"><rect y="600" width="600" height="300" fill="url(#${u('fadeB')})"/></mask>
    <linearGradient id="${u('rib')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a2e"/><stop offset=".5" stop-color="#18181a"/><stop offset="1" stop-color="#050506"/></linearGradient>
    <linearGradient id="${u('case')}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#5c5f65"/><stop offset=".18" stop-color="#202124"/><stop offset=".5" stop-color="#101113"/>
      <stop offset=".78" stop-color="#2b2d31"/><stop offset=".9" stop-color="#7d8086"/><stop offset="1" stop-color="#1c1d20"/></linearGradient>
    <linearGradient id="${u('bevel')}" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d9dce0"/><stop offset=".15" stop-color="#55585e"/><stop offset=".42" stop-color="#141517"/>
      <stop offset=".68" stop-color="#3b3e43"/><stop offset=".88" stop-color="#a7aaaf"/><stop offset="1" stop-color="#2a2b2f"/></linearGradient>
    <pattern id="${u('brush')}" width="600" height="4" patternUnits="userSpaceOnUse"><rect width="600" height="1" fill="#fff" opacity=".025"/></pattern>
    <radialGradient id="${u('screw')}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e2e4e7"/><stop offset=".5" stop-color="#6c6f75"/><stop offset="1" stop-color="#1b1c1f"/></radialGradient>
    <radialGradient id="${u('dial')}" cx=".45" cy=".38" r=".7"><stop offset="0" stop-color="#2a2c31"/><stop offset=".6" stop-color="#131417"/><stop offset="1" stop-color="#070708"/></radialGradient>
    <pattern id="${u('tex')}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45 300 450)">
      <rect width="9" height="9" fill="#000" opacity=".22"/><rect x="1" y="1" width="6" height="6" fill="#fff" opacity=".035"/><rect x="1" y="1" width="6" height="1" fill="#fff" opacity=".05"/></pattern>
    <radialGradient id="${u('vig')}" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
    <linearGradient id="${u('idx')}" x1="0" x2="1"><stop offset="0" stop-color="#7d8086"/><stop offset=".5" stop-color="#f4f1ec"/><stop offset="1" stop-color="#55585e"/></linearGradient>
    <linearGradient id="${u('hand')}" x1="0" x2="1"><stop offset="0" stop-color="#e9e6df"/><stop offset=".5" stop-color="#ffffff"/><stop offset=".5" stop-color="#8f8c85"/><stop offset="1" stop-color="#bdb9b1"/></linearGradient>
    <linearGradient id="${u('sigbar')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2d31"/><stop offset="1" stop-color="#0c0c0d"/></linearGradient>
    <linearGradient id="${u('glass')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".17"/><stop offset=".4" stop-color="#fff" stop-opacity=".03"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <filter id="${u('shadow')}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="34" stdDeviation="30" flood-color="#000" flood-opacity=".8"/></filter>
    <filter id="${u('soft')}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#000" flood-opacity=".8"/></filter>
    <filter id="${u('glow')}" x="-100%" y="-300%" width="300%" height="700%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <clipPath id="${u('dialclip')}"><circle cx="${cx}" cy="${cy}" r="166"/></clipPath>
  </defs>
  ${strap(true)}${strap(false)}
  <g filter="url(#${u('shadow')})">
    <!-- integrated lugs -->
    <path d="M204 288 L396 288 L412 330 L188 330 Z" fill="url(#${u('case')})"/>
    <path d="M204 612 L396 612 L412 570 L188 570 Z" fill="url(#${u('case')})"/>
    <!-- crown guards + crown -->
    <path d="M496 408 L520 414 L520 486 L496 492 Z" fill="url(#${u('bevel')})"/>
    <rect x="512" y="432" width="30" height="36" rx="5" fill="url(#${u('bevel')})"/>
    ${Array.from({length:7},(_,i)=>`<rect x="${515+i*3.6}" y="434" width="1.4" height="32" fill="#000" opacity=".4"/>`).join("")}
    <rect x="538" y="440" width="5" height="20" rx="2" fill="#C81E2E"/>
    <!-- case -->
    <path d="${oct(214)}" fill="url(#${u('case')})"/>
    <path d="${oct(214)}" fill="url(#${u('brush')})"/>
    <path d="${oct(200)}" fill="url(#${u('bevel')})"/>
    <path d="${oct(190)}" fill="#0d0d0f"/>
    <path d="${oct(188)}" fill="url(#${u('case')})" opacity=".55"/>
    ${screws}
  </g>
  <!-- flange + dial -->
  <circle cx="${cx}" cy="${cy}" r="172" fill="#0a0a0b" stroke="#3a3c41" stroke-width="2"/>
  <circle cx="${cx}" cy="${cy}" r="166" fill="#15161a"/>
  ${track}
  <circle cx="${cx}" cy="${cy}" r="150" fill="url(#${u('dial')})"/>
  <circle cx="${cx}" cy="${cy}" r="150" fill="url(#${u('tex')})"/>
  <circle cx="${cx}" cy="${cy}" r="150" fill="url(#${u('vig')})"/>
  <g filter="url(#${u('soft')})">${idx}</g>
  <!-- THE SIGNAL: raised bridge at twelve with red ceramic inlays -->
  <g filter="url(#${u('soft')})">
    <rect x="254" y="${cy-152}" width="92" height="26" rx="5" fill="url(#${u('sigbar')})" stroke="#4a4c51" stroke-width="1.2"/>
    <circle cx="261" cy="${cy-139}" r="2" fill="#6c6f75"/><circle cx="339" cy="${cy-139}" r="2" fill="#6c6f75"/>
  </g>
  <g filter="url(#${u('glow')})" class="sig">
    <rect class="sig-a" x="268" y="${cy-145}" width="11" height="12" rx="2" fill="#E0283A"/>
    <rect class="sig-b" x="285" y="${cy-145}" width="30" height="12" rx="2" fill="#E0283A"/>
    <rect class="sig-c" x="321" y="${cy-145}" width="11" height="12" rx="2" fill="#E0283A"/>
  </g>
  <text x="${cx}" y="${cy-76}" text-anchor="middle" fill="#F4F1EC" font-family="Montserrat, sans-serif" font-weight="800" font-size="19" letter-spacing="7">RAVERO</text>
  <text x="${cx}" y="${cy-60}" text-anchor="middle" fill="#8A8D91" font-family="Montserrat, sans-serif" font-size="7.5" letter-spacing="4.5">— LONDON —</text>
  <!-- date window at 6 -->
  <rect x="${cx-15}" y="${cy+78}" width="30" height="22" rx="2" fill="#0a0a0b" stroke="#6c6f75" stroke-width="1.2"/>
  <text x="${cx}" y="${cy+94}" text-anchor="middle" fill="#F4F1EC" font-family="Montserrat, sans-serif" font-weight="700" font-size="13">21</text>
  <text x="${cx}" y="${cy+58}" text-anchor="middle" fill="#C81E2E" font-family="Montserrat, sans-serif" font-weight="800" font-size="10" letter-spacing="5">AURA</text>
  <!-- hands at 10:09: skeleton sword with lume -->
  <g filter="url(#${u('soft')})">
    <g transform="rotate(-55 ${cx} ${cy})"><path d="M${cx} ${cy-96} L${cx+9} ${cy-70} L${cx+6} ${cy+14} L${cx-6} ${cy+14} L${cx-9} ${cy-70} Z" fill="url(#${u('hand')})"/>
      <path d="M${cx} ${cy-86} L${cx+4.5} ${cy-68} L${cx+3} ${cy-18} L${cx-3} ${cy-18} L${cx-4.5} ${cy-68} Z" fill="#141417"/><rect x="${cx-2}" y="${cy-80}" width="4" height="56" rx="2" fill="#E9E4D6"/></g>
    <g transform="rotate(54 ${cx} ${cy})"><path d="M${cx} ${cy-140} L${cx+7.5} ${cy-110} L${cx+5} ${cy+18} L${cx-5} ${cy+18} L${cx-7.5} ${cy-110} Z" fill="url(#${u('hand')})"/>
      <path d="M${cx} ${cy-130} L${cx+3.5} ${cy-108} L${cx+2.5} ${cy-22} L${cx-2.5} ${cy-22} L${cx-3.5} ${cy-108} Z" fill="#141417"/><rect x="${cx-1.6}" y="${cy-122}" width="3.2" height="96" rx="1.6" fill="#E9E4D6"/></g>
  </g>
  <g class="aura-sec" style="transform-origin:${cx}px ${cy}px">
    <rect x="${cx-1.3}" y="${cy-150}" width="2.6" height="182" rx="1.3" fill="#E0283A"/>
    <rect x="${cx-4}" y="${cy-150}" width="8" height="10" rx="1" fill="#E0283A"/>
    <circle cx="${cx}" cy="${cy+32}" r="6.5" fill="none" stroke="#E0283A" stroke-width="3"/>
  </g>
  <circle cx="${cx}" cy="${cy}" r="9" fill="#d8d4cc"/><circle cx="${cx}" cy="${cy}" r="3.8" fill="#E0283A"/>
  <!-- sapphire reflection -->
  <path d="M${cx-170} ${cy-10} A172 172 0 0 1 ${cx+70} ${cy-158} L${cx+28} ${cy-112} A124 124 0 0 0 ${cx-116} ${cy-4} Z" fill="url(#${u('glass')})"/>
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

/* Live London time badge (as on raverolondon.com) */
(function(){
  var el=document.getElementById('londonTime'), tz=document.querySelector('.ltb-tz');
  if(!el) return;
  function u(){var n=new Date();
    el.textContent=n.toLocaleTimeString('en-GB',{timeZone:'Europe/London',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
    if(tz) tz.textContent=n.toLocaleDateString('en-GB',{timeZone:'Europe/London',timeZoneName:'short'}).includes('BST')?'BST':'GMT';}
  u(); setInterval(u,1000);
})();

/* Collection cards: zoom every watch to the same close-up framing as Aura */
(function(){
  const TARGET_W = 0.86;   // watch case width as a share of the card width
  const TARGET_Y = 0.40;   // where the case centre sits, from the top of the card
  const cards = document.querySelectorAll('.card-img[data-fw]');
  function frame(){
    cards.forEach(el=>{
      const cw = el.clientWidth, ch = el.clientHeight; if(!cw||!ch) return;
      const fx=+el.dataset.fx, fy=+el.dataset.fy, fw=+el.dataset.fw, ar=el.dataset.ih/el.dataset.iw;
      let w = cw * TARGET_W / fw;
      w = Math.max(w, cw, ch/ar);                 // never leave empty edges
      const h = w*ar;
      let x = cw/2 - fx*w, y = ch*TARGET_Y - fy*h;
      x = Math.min(0, Math.max(cw-w, x)); y = Math.min(0, Math.max(ch-h, y));
      el.style.backgroundSize = `${w}px ${h}px`;
      el.style.backgroundPosition = `${x}px ${y}px`;
    });
  }
  frame(); addEventListener('resize', frame);
})();

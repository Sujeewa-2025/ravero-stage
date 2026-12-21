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

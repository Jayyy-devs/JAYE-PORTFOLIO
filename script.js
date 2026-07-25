/* ===================== CONFIG (quick edits) =====================
   Change your name/email/phone here — the rest of the page reads
   from this object where it can.
=================================================================== */
const CONFIG = {
  name: "JAY ZALSOS",
  email: "zalsosjay123@gmail.com",
  phone: "0970-914-5095"
};

/* ===================== matrix rain ===================== */
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');
let W, H, cols, drops;
const chars = "01</>{}[]#$%_^*ANDROIDJAVAHTMLCSS;";

function resizeCanvas(){
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  cols = Math.floor(W/16);
  drops = new Array(cols).fill(0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function drawMatrix(){
  ctx.fillStyle = 'rgba(5,11,20,0.08)';
  ctx.fillRect(0,0,W,H);
  ctx.fillStyle = '#00e5ff';
  ctx.font = '14px JetBrains Mono, monospace';
  for(let i=0;i<drops.length;i++){
    const text = chars[Math.floor(Math.random()*chars.length)];
    ctx.fillText(text, i*16, drops[i]*16);
    if(drops[i]*16 > H && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
}
setInterval(drawMatrix, 55);

/* ===================== boot sequence ===================== */
const bootLines = [
"> CONNECTING TO SECURE SERVER...",

"Initializing Quantum Encryption...",
"Loading Security Protocols...",
"Scanning Connection...",
"Verifying Access Token...",
"Decrypting Personal Database...",
"Authenticating User...",
"Access Granted.",

"Welcome to the encrypted portfolio of",

"Jay Jr. S. Zalsos",

"All professional information, projects, certifications, and technical records are securely loaded through a simulated encrypted environment.",

"Please wait while the system decrypts the database...",
"......",
"........",
"............",
"STATUS:",
"[██████████] 100%",

"Launching Interface..."
];
const bootLogEl = document.getElementById('boot-log');
let bootDone = false;

function typeBoot(lineIndex, charIndex){
  if(bootDone) return;
  if(lineIndex >= bootLines.length){ finishBoot(); return; }
  const line = bootLines[lineIndex];
  if(charIndex < line.length){
    appendChar(line[charIndex]);
    setTimeout(()=>typeBoot(lineIndex, charIndex+1), 8+Math.random()*12);
  } else {
    appendChar("\n");
    setTimeout(()=>typeBoot(lineIndex+1, 0), 90);
  }
}
function appendChar(c){
  bootLogEl.textContent += c;
}
function finishBoot(){
  bootDone = true;
  const boot = document.getElementById('boot');
  boot.style.transition = "opacity .4s ease";
  boot.style.opacity = "0";
  setTimeout(()=>{ boot.style.display = "none"; startHeroTyping(); }, 420);
}
setTimeout(()=>typeBoot(0,0), 200);
document.getElementById('skip-boot').addEventListener('click', finishBoot);
window.addEventListener('keydown', (e)=>{ if(!bootDone && e.key === 'Enter') finishBoot(); });

/* ===================== hero typing ===================== */
function startHeroTyping(){
  const target = document.getElementById('typed-cmd');
  const text = "whoami --verbose";
  let i = 0;
  const iv = setInterval(()=>{
    target.textContent += text[i];
    i++;
    if(i>=text.length){
      clearInterval(iv);
      setTimeout(()=>{
        document.getElementById('hero-output').style.transition = "opacity .5s ease";
        document.getElementById('hero-output').style.opacity = "1";
      }, 250);
    }
  }, 45);
}

/* ===================== nav scroll ===================== */
document.querySelectorAll('[data-go]').forEach(el=>{
  el.addEventListener('click', ()=>{
    const id = el.getAttribute('data-go');
    document.getElementById(id).scrollIntoView({behavior:'smooth', block:'start'});
  });
});

/* ===================== skills data + render =====================
   Add / remove / edit skill objects here — cards are generated
   automatically. pct is the fill % of the progress bar (0-100).
=================================================================== */
const skills = [
  {name:"Computer System Servicing", pct:88, tools:"hardware · software · diagnostics",
   desc:"Proficient in diagnosing, assembling, and maintaining computer hardware and software systems."},
  {name:"ICT Foundations", pct:85, tools:"networking · digital systems · e-governance",
   desc:"Strong foundation in ICT concepts including networking, digital systems, and e-governance tools."},
  {name:"Videography & Editing", pct:90, tools:"CapCut · Adobe Premiere Pro",
   desc:"Skilled in video production and editing using CapCut and Adobe Premiere Pro."},
  {name:"Web & App Development", pct:82, tools:"Android Studio · Figma · JCreator · Notepad++ · Visual Studio",
   desc:"Proficient in developing applications and websites. Languages: HTML/CSS, Java, C#."},
  {name:"Content Creation & Streaming", pct:87, tools:"livestream ops · audience engagement",
   desc:"Able to manage livestreams and online broadcasts with a focus on audience engagement and technical setup."}
];
const grid = document.getElementById('skill-grid');
skills.forEach((s)=>{
  const btn = document.createElement('button');
  btn.className = 'skill-btn';
  btn.style.setProperty('--pct', s.pct+'%');
  btn.innerHTML = `
    <div class="skill-head">
      <span class="skill-name">${s.name}</span>
      <span class="skill-plus">+</span>
    </div>
    <div class="skill-bar"><div class="skill-bar-fill"></div></div>
    <div class="skill-desc">${s.desc}<div class="skill-tools">$ tools: ${s.tools}</div></div>
  `;
  btn.addEventListener('click', ()=> btn.classList.toggle('active'));
  grid.appendChild(btn);
});

/* ===================== achievement card click flash ===================== */
document.querySelectorAll('.ach-card').forEach(c=>{
  c.addEventListener('click', ()=>{
    c.style.borderColor = 'var(--green)';
    c.style.boxShadow = '0 0 16px rgba(57,255,157,.25)';
    setTimeout(()=>{ c.style.borderColor=''; c.style.boxShadow=''; }, 700);
  });
});

/* ===================== modal ===================== */
function openModal(){ document.getElementById('modal-overlay').classList.add('open'); }
function closeModal(){ document.getElementById('modal-overlay').classList.remove('open'); }

/* ===================== copy email ===================== */
function copyEmail(){
  navigator.clipboard.writeText(CONFIG.email).then(()=>{
    const m = document.getElementById('copied-msg');
    m.style.display = 'inline';
    setTimeout(()=> m.style.display='none', 2000);
  });
}

/* ===================== form ===================== */
function handleForm(e){
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.textContent = "$ sending...";
  setTimeout(()=>{
    btn.textContent = "$ message queued ✔ — email jay directly to confirm";
    setTimeout(()=>{ btn.textContent = original; e.target.reset(); }, 2600);
  }, 700);
  return false;
}

/* ===================== command console ===================== */
const cmdInput = document.getElementById('cmd');
const out = document.getElementById('console-out');
function printOut(html, cls){
  const d = document.createElement('div');
  if(cls) d.className = cls;
  d.innerHTML = html;
  out.appendChild(d);
  out.scrollTop = out.scrollHeight;
}
const commands = {
  help: ()=> printOut(`Available commands: <span class="g">help, whoami, education, experience, skills, achievements, contact, hire, matrix, clear</span>`),
  whoami: ()=> printOut(`${CONFIG.name} — MAWD student, STI College Iligan. Aspiring developer &amp; multimedia creator.`),
  education: ()=> { document.getElementById('education').scrollIntoView({behavior:'smooth'}); printOut('opening ~/education ...'); },
  experience: ()=> { document.getElementById('experience').scrollIntoView({behavior:'smooth'}); printOut('opening ~/experience ...'); },
  skills: ()=> { document.getElementById('skills').scrollIntoView({behavior:'smooth'}); printOut('opening ~/skills ...'); },
  achievements: ()=> { document.getElementById('achievements').scrollIntoView({behavior:'smooth'}); printOut('opening ~/achievements ...'); },
  contact: ()=> { document.getElementById('contact').scrollIntoView({behavior:'smooth'}); printOut('opening ~/contact ...'); },
  hire: ()=> { openModal(); printOut(`<span class="g">Launching hire_me.sh...</span>`); },
  matrix: ()=> { const c = document.getElementById('matrix'); c.style.opacity = c.style.opacity === '0.5' ? '.16' : '0.5'; printOut('matrix intensity toggled.'); },
  clear: ()=> { out.innerHTML=''; },
  sudo: ()=> printOut(`<span class="u">jay</span> is already root of this portfolio. Nice try.`)
};
cmdInput.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter'){
    const raw = cmdInput.value.trim();
    if(!raw) return;
    out.classList.add('open');
    printOut(`<span class="u">guest@jay-zalsos:~$</span> ${raw}`);
    const key = raw.toLowerCase().split(' ')[0];
    if(commands[key]) commands[key]();
    else printOut(`command not found: ${raw} — type 'help'`);
    cmdInput.value = '';
  }
});
cmdInput.addEventListener('focus', ()=> out.classList.add('open'));

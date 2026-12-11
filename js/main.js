// Enlaces: pon aquí tus URLs reales (vacío = enlace apagado)
const LINKS={github:"https://github.com/Nahimz",linkedin:"https://www.linkedin.com/in/nahimchavez",soundcloud:"https://soundcloud.com/faithinme1",mastergame:"https://github.com/",spinosaurus:"",tolbrin:"",viddown:"https://github.com/",crud:"https://github.com/"};
document.querySelectorAll("[data-l]").forEach(a=>{
  const u=LINKS[a.dataset.l];
  if(u){a.href=u;a.target="_blank";a.rel="noopener"}else a.title="Enlace pendiente";
});

// Hi-hat sucio: solo suena al hacer clic en el gato de la entrada
function hat(){
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  const ac=new AC(),t=ac.currentTime,len=.07,vol=.6;
  const buf=ac.createBuffer(1,ac.sampleRate*len,ac.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const src=new AudioBufferSourceNode(ac,{buffer:buf});
  const hp=new BiquadFilterNode(ac,{type:"highpass",frequency:7200});
  const pk=new BiquadFilterNode(ac,{type:"peaking",frequency:10200,gain:9});
  const curve=new Float32Array(256);for(let i=0;i<256;i++)curve[i]=Math.tanh((i/128-1)*3.5);
  const ws=new WaveShaperNode(ac,{curve}),g=ac.createGain();
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);
  src.connect(hp).connect(pk).connect(ws).connect(g).connect(ac.destination);src.start(t);
  // golpe grave
  const o=ac.createOscillator(),og=ac.createGain();
  o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(60,t+.03);
  og.gain.setValueAtTime(vol*.35,t);og.gain.exponentialRampToValueAtTime(.001,t+.04);
  o.connect(og).connect(ac.destination);o.start(t);o.stop(t+.05);
  o.onended=()=>ac.close();
}
const intro=document.getElementById("intro");
intro.addEventListener("click",()=>{
  try{hat()}catch{}
  intro.classList.add("go");
  setTimeout(()=>intro.remove(),400);
},{once:true});

// Páginas por hash (#inicio, #proyectos...)
const pages=document.querySelectorAll(".page"),links=document.querySelectorAll("nav a");
function route(){
  const h=document.getElementById("p-"+location.hash.slice(1))?location.hash.slice(1):"inicio";
  pages.forEach(p=>p.classList.toggle("on",p.id==="p-"+h));
  links.forEach(a=>a.classList.toggle("on",a.hash==="#"+h));
  scrollTo(0,0);
}
addEventListener("hashchange",route);
route();

// Números de línea: el alto lo pone el CSS; aquí solo se ajusta la cantidad
const gut=document.getElementById("gut"),lh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lh"));
let count=0;
new ResizeObserver(()=>{
  const n=Math.ceil(document.body.offsetHeight/lh);
  if(n===count)return;count=n;
  gut.textContent=Array.from({length:n},(_,i)=>i).join("\n");
}).observe(document.body);

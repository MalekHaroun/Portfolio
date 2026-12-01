const IMG=[
 "images/portrait-01.jpg",
 "images/portrait-02.jpg",
 "images/portrait-03.jpg",
 "images/portrait-04.jpg",
 "images/portrait-05.jpg",
 "images/portrait-06.jpg",
 "images/portrait-07.jpg",
 "images/portrait-08.jpg",
 "images/portrait-09.jpg",
 "images/portrait-10.jpg",
 "images/portrait-11.jpg",
 "images/portrait-12.jpg",
 "images/portrait-13.jpg",
 "images/portrait-14.jpg",
 "images/portrait-15.jpg",
 "images/portrait-16.jpg",
 "images/portrait-17.jpg",
 "images/portrait-18.jpg",
 "images/portrait-19.jpg",
 "images/portrait-20.jpg"
];

const $=s=>document.querySelector(s),ft=n=>n.toLocaleString("hu-HU")+" Ft";
const ba=$("#ba"),baR=$("#baR");
$("#imgB").src="images/before.jpg";$("#imgA").src="images/after.jpg";
baR.addEventListener("input",()=>ba.style.setProperty("--p",baR.value+"%"));
const work=[["Hall in mint","Editorial",0],["Library balcony","Editorial",1],["Evening suit","Editorial",2],["Black coat, in colour","Editorial",18],["Winter bench","Editorial",7],["Blossom","Outdoor",5],["Backlit spring","Outdoor",6],["Among the leaves","Outdoor",12],["Pinstripe smile","Outdoor",8],["Festival day","Outdoor",11],["Sunset picnic","Outdoor",15],["Picnic from above","Outdoor",3],["Open arms at golden hour","Outdoor",4],["Hand in the grass","Outdoor",13],["Balcony, black and white","Black & white",9],["Stone balustrade","Black & white",10],["Laughing at midnight","Black & white",19],["Graduation day","Graduation",14],["Graduation bouquet","Graduation",16],["Cap toss","Graduation",17]];
const grid=$("#grid");
work.forEach(([t,c,k])=>{const b=document.createElement("button");b.className="tile";b.dataset.c=c;b.setAttribute("aria-label","Open "+t);const im=new Image();im.src=IMG[k];im.alt=t;im.loading="lazy";b.append(im);const sp=document.createElement("span");sp.textContent=t;b.append(sp);b.onclick=()=>openLb(t,IMG[k]);grid.append(b)});
$("#filters").addEventListener("click",e=>{const f=e.target.dataset.f;if(!f)return;
document.querySelectorAll("#filters button").forEach(b=>b.setAttribute("aria-pressed",b===e.target));
document.querySelectorAll(".tile").forEach(t=>t.classList.toggle("hide",f!=="all"&&t.dataset.c!==f))});
const lb=$("#lb");
function openLb(t,src){$("#lbi").src=src;$("#lbi").alt=t;$("#lbc").textContent=t;lb.classList.add("on");$("#lbx").focus()}
const closeLb=()=>lb.classList.remove("on");
$("#lbx").onclick=closeLb;lb.onclick=e=>{if(e.target===lb)closeLb()};
const presets=[
{n:"Golden Hour",d:"Warm skin tones and soft highlights for sunrise and sunset portraits.",p:7990,i:6},
{n:"Puszta",d:"Earthy, airy outdoor tones inspired by the Hungarian plains.",p:7990,i:13},
{n:"Midnight City",d:"Deep contrast and moody black and white for evening portraits.",p:8990,i:9},
{n:"The Complete Collection",d:"All 12 preset packs plus future updates, mobile and desktop.",p:24990,i:0}];
const pc=$("#presetCards");
presets.forEach((x,i)=>{const g="url("+IMG[x.i]+")";
pc.insertAdjacentHTML("beforeend",`<article class="card"><div class="sw" style="background-image:${g}"></div><h3>${x.n}</h3><p>${x.d}</p><div class="row"><span class="price">${ft(x.p)}</span><button class="btn" data-add="preset" data-i="${i}">Add to cart</button></div></article>`)});
const courses=[
{n:"Lightroom Mastery",m:"6 hours, self-paced",p:29990,l:["Build your own presets from scratch","Masking, tone curves and colour grading","A repeatable editing workflow"]},
{n:"Natural Light Portraits",m:"8 hours, self-paced",p:39990,l:["Reading and shaping daylight","Posing and directing without stress","Edit three full portraits with me"]},
{n:"Photography Business in Hungary",m:"4 hours + live Q&A",p:34990,l:["Pricing your work and writing offers","Invoices and sole-trader basics in Hungary","Finding and keeping clients"]}];
const cl=$("#courseList");
courses.forEach((c,i)=>cl.insertAdjacentHTML("beforeend",`<div class="course"><button class="q" aria-expanded="false"><span>${c.n}<span class="meta">${c.m}</span></span><span class="pr">${ft(c.p)}</span></button><div class="a"><div><ul>${c.l.map(x=>`<li>${x}</li>`).join("")}</ul><button class="btn" data-add="course" data-i="${i}">Enroll</button></div></div></div>`));
cl.addEventListener("click",e=>{const q=e.target.closest(".q");if(!q)return;const c=q.parentElement;const o=c.classList.toggle("open");q.setAttribute("aria-expanded",o)});
let cart=[];
document.addEventListener("click",e=>{const a=e.target.closest("[data-add]");if(!a)return;
const s=a.dataset.add==="preset"?presets[a.dataset.i]:courses[a.dataset.i];
cart.push({n:s.n,p:s.p});draw();$("#drawer").classList.add("on")});
function draw(){$("#count").textContent=cart.length;
$("#items").innerHTML=cart.length?cart.map((x,i)=>`<div class="it"><span>${x.n}</span><span>${ft(x.p)}<button data-rm="${i}" aria-label="Remove ${x.n}">✕</button></span></div>`).join(""):'<p class="note">Your cart is empty. Add a preset or course to start.</p>';
$("#total").textContent=ft(cart.reduce((s,x)=>s+x.p,0))}
$("#items").addEventListener("click",e=>{const r=e.target.dataset.rm;if(r!==undefined){cart.splice(+r,1);draw()}});
$("#openCart").onclick=()=>$("#drawer").classList.add("on");
$("#closeCart").onclick=()=>$("#drawer").classList.remove("on");
$("#checkout").onclick=()=>{if(!cart.length)return;
const body="Hello Malek, I would like to order:\n\n"+cart.map(x=>"- "+x.n+" ("+ft(x.p)+")").join("\n")+"\n\nTotal: "+$("#total").textContent;
location.href="mailto:malikharoun.business@gmail.com?subject="+encodeURIComponent("Order request")+"&body="+encodeURIComponent(body)};
$("#form").addEventListener("submit",e=>{e.preventDefault();
const b=`From: ${$("#fn").value} (${$("#fe").value})\n\n${$("#fm").value}`;
location.href="mailto:malikharoun.business@gmail.com?subject="+encodeURIComponent($("#ft").value)+"&body="+encodeURIComponent(b)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeLb();$("#drawer").classList.remove("on")}});
draw();

/* ===== luxe v2 js ===== */
(function(){
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,hov=matchMedia("(hover:hover)").matches;
$("#track").innerHTML=Array.from({length:16},(_,i)=>["<span>"+["Portraits","Presets","Courses","Hungary"][i%4]+"</span>","<span>✦</span>"]).flat().join("");
// aperture
const NS="http://www.w3.org/2000/svg",sv=document.createElementNS(NS,"svg");sv.setAttribute("viewBox","-100 -100 200 200");sv.setAttribute("class","ap");sv.setAttribute("aria-hidden","true");
let g="";[95,70,45].forEach(r=>g+=`<circle r="${r}" fill="none" stroke="#d9c4a1" stroke-width=".6"/>`);
for(let i=0;i<6;i++){const a=i*Math.PI/3,b=a+.7;g+=`<path d="M${45*Math.cos(a)} ${45*Math.sin(a)}L${95*Math.cos(b)} ${95*Math.sin(b)}" stroke="#d9c4a1" stroke-width=".8" fill="none"/>`}
sv.innerHTML=g;document.querySelector(".hero .wrap").prepend(sv);
// camera
const cam=$("#cam"),stage=$("#stage");
const F=(c,h)=>{const d=document.createElement("div");d.className="f "+c;d.innerHTML=h||"";cam.append(d)};
F("fr",'<i class="fq" id="fq"></i><span class="brand">MH</span>');F("bk",'<i class="scr"></i>');F("rt");F("lf");
F("tp",'<i class="dial"></i><i class="hs"></i><i class="shb" id="shb"></i><span class="eng">MALEK HAROUN</span>');F("bt");
const D=(r,z,c)=>{const d=document.createElement("i");d.className="disc "+c;d.style.setProperty("--r",r+"px");d.style.setProperty("--z",z+"px");cam.append(d);return d};
for(let z=57;z<=101;z+=4)D(74,z,"br");
D(80,72,"grip");D(66,103,"rim");const glass=D(54,106,"gl");D(26,107,"gl2");
let rx=-10,ry=-25,tx=-10,ty=-25,inside=false,t=0;
stage.addEventListener("pointermove",e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ty=x*120;tx=-y*70;inside=true;glass.style.setProperty("--gx",50+x*70+"%");glass.style.setProperty("--gy",50+y*70+"%")});
stage.addEventListener("pointerleave",()=>inside=false);
function tick(){t+=.012;if(!inside&&!rm){ty=-28+Math.sin(t)*38;tx=-12+Math.cos(t*.7)*10}
ry+=(ty-ry)*.07;rx+=(tx-rx)*.07;cam.style.setProperty("--rx",rx+"deg");cam.style.setProperty("--ry",ry+"deg");requestAnimationFrame(tick)}
tick();
let n=0;
function snap(){n++;$("#cnt").textContent=String(n).padStart(3,"0");
const f=$("#flash"),b=$("#shb"),q=$("#fq");f.classList.remove("go");b.classList.remove("pr");void f.offsetWidth;f.classList.add("go");b.classList.add("pr");q.classList.add("on");setTimeout(()=>q.classList.remove("on"),180)}
stage.addEventListener("click",snap);$("#snapBtn").onclick=snap;
addEventListener("scroll",()=>{const y=scrollY;document.documentElement.style.setProperty("--sp",y*.06+"deg");cam.style.setProperty("--dr",y*.35+"deg")},{passive:true});
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll("section h2,.lead,.course,.about>*,form,.filters,.chips").forEach(e=>{e.classList.add("rv");io.observe(e)});
// tilt + cursor glow
if(hov&&!rm){let cur=null;const c=$("#cur");
const reset=()=>{if(cur){cur.style.transform="";cur=null}};
document.addEventListener("mousemove",e=>{c.style.opacity=1;c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;
const el=e.target.closest&&e.target.closest(".tile,.card");if(el!==cur)reset();if(!el)return;cur=el;
const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
el.style.transform=`perspective(900px) rotateX(${-y*10}deg) rotateY(${x*12}deg) scale(1.025)`});
document.addEventListener("mouseleave",()=>{reset();c.style.opacity=0})}
})();


import './style.css';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smooth scrolling, synchronized with ScrollTrigger.
let lenis;
if (!reduceMotion) {
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const target=document.querySelector(a.getAttribute('href'));
  if(target){e.preventDefault(); if(lenis) lenis.scrollTo(target); else target.scrollIntoView({behavior:reduceMotion?'auto':'smooth'}); document.querySelector('nav').classList.remove('open');}
}));
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));

// Hero ring: procedural project panels, since no project screen recordings were uploaded.
const canvas=document.querySelector('#ring');
let renderer,scene,camera,ringGroup,raf;
try{
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,0,8.5);
  ringGroup=new THREE.Group();scene.add(ringGroup);
  const labels=['ISL / AI','GLUCOSE / DL','HYDROSERVE','FINANCE TRACKER','MACHINE LEARNING','INTELLIGENT SYSTEMS','DATA & ANALYTICS','WEB DEVELOPMENT'];
  labels.forEach((label,i)=>{
    const c=document.createElement('canvas');c.width=640;c.height=380;
    const ctx=c.getContext('2d');ctx.fillStyle='#111b2a';ctx.fillRect(0,0,640,380);
    ctx.strokeStyle='#84afe5';ctx.lineWidth=2;ctx.strokeRect(20,20,600,340);
    ctx.fillStyle='#84afe5';ctx.font='22px monospace';ctx.fillText('SELECTED WORK / 0'+(i+1),45,75);
    ctx.fillStyle='#f4f4f2';ctx.font='48px Georgia';ctx.fillText(label,45,190);
    ctx.fillStyle='#7e8998';ctx.font='17px monospace';ctx.fillText('AROCKIA REGIYA  ·  PORTFOLIO',45,310);
    const tex=new THREE.CanvasTexture(c);const mat=new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide,transparent:true,opacity:.62});
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(2.5,1.5,1,1),mat);
    const angle=i/8*Math.PI*2;mesh.position.set(Math.sin(angle)*4.8,Math.cos(angle)*.5,Math.cos(angle)*4.8);mesh.lookAt(0,0,0);ringGroup.add(mesh);
  });
  function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  window.addEventListener('resize',resize);resize();
  const tick=()=>{if(!reduceMotion){ringGroup.rotation.y+=.0007;}renderer.render(scene,camera);raf=requestAnimationFrame(tick);};tick();
}catch(err){console.warn('3D ring unavailable; static hero remains visible.',err);}

// Entrance and scroll progress.
if(!reduceMotion){
  gsap.from('.hero-copy .eyebrow',{y:20,opacity:0,duration:.8,delay:.2});
  gsap.from('.hero-person',{y:'115%',rotateY:-18,scale:.86,opacity:0,duration:1.75,delay:.16,ease:'power4.out',transformOrigin:'center bottom'});
  gsap.from('.hero h1 span',{yPercent:110,opacity:0,stagger:.15,duration:1.1,ease:'power4.out',delay:.25});
  gsap.from('.hero-intro,.hero .pill-button,.hero-note',{y:25,opacity:0,stagger:.12,duration:.8,delay:.7});
  gsap.to('.progress span',{width:'100%',ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:true}});
  document.querySelectorAll('section:not(.hero):not(.door)').forEach((section)=>gsap.from(section,{y:70,opacity:.35,ease:'none',scrollTrigger:{trigger:section,start:'top 90%',end:'top 45%',scrub:true}}));
  gsap.from('.about-photo-wrap',{y:80,opacity:0,duration:1,scrollTrigger:{trigger:'.about',start:'top 65%'}});
  const doorPanel=document.querySelector('.door-panel');
  // Seamless Home -> blue screen -> arch transition. The opening blue
  // panel covers the viewport immediately, then contracts into the arch
  // while its words fade in during the SAME scroll (no empty intermediate page).
  gsap.set(doorPanel,{scaleX:2.65,scaleY:1.24,yPercent:0,borderRadius:'0%',opacity:1});
  gsap.set('.door-content',{opacity:0,y:22});
  const doorTl=gsap.timeline({scrollTrigger:{trigger:'.door',start:'top top',end:'+=42%',scrub:.3,pin:true,anticipatePin:1,fastScrollEnd:true}});
  doorTl.to(doorPanel,{scaleX:1,scaleY:1,yPercent:0,borderRadius:'48% 48% 0 0',duration:1,ease:'power2.inOut'})
    .to('.door-content',{opacity:1,y:0,duration:.48,ease:'power2.out'},'-=.28');
  gsap.from('.work-showcase-caption > *',{x:-30,opacity:0,stagger:.12,duration:.8,scrollTrigger:{trigger:'.work-showcase',start:'top 70%'}});
  gsap.from('.recognition-feature b',{y:80,opacity:0,duration:1,scrollTrigger:{trigger:'.recognition',start:'top 60%'}});
}

// Core project storytelling: only facts from the supplied resume.
const projects=[
 {kind:'MACHINE LEARNING',title:'ISL <em>Recognition</em> System',hook:'Giving every gesture a voice.',beats:[['THE PROBLEM','Recognising sign language gestures reliably is a challenging computer vision task.'],['WHAT I BUILT','A machine learning workflow using hand landmarks, MediaPipe and a Random Forest classifier.'],['THE RESULT','A real-time Indian Sign Language alphabet recognition system, currently in progress.']],tech:'PYTHON · OPENCV · MEDIAPIPE · RANDOM FOREST',preview:'A'},
 {kind:'DEEP LEARNING · RESEARCH',title:'Glucose <em>Level</em> Prediction',hook:'Exploring a non-invasive future.',beats:[['THE PROBLEM','Glucose monitoring can benefit from approaches that reduce reliance on invasive measurement.'],['WHAT I BUILT','A research direction exploring medical imaging and deep learning for Type 2 diabetes patients.'],['THE RESULT','Research in progress, focused on supporting non-invasive glucose monitoring.']],tech:'DEEP LEARNING · MEDICAL IMAGING · MACHINE LEARNING',preview:'∿'},
 {kind:'ARTIFICIAL INTELLIGENCE',title:'Hydro<em>Serve</em>',hook:'Smarter insights for water use.',beats:[['THE PROBLEM','Understanding consumption patterns can help make water distribution more efficient.'],['WHAT I BUILT','An AI-based water management solution with usage monitoring, service requests and automated reports.'],['THE RESULT','A project concept applying prediction to support smarter water management.']],tech:'PYTHON · ARTIFICIAL INTELLIGENCE',preview:'≈'},
 {kind:'WEB DEVELOPMENT',title:'Personal <em>Finance</em> Tracker',hook:'A clearer view of everyday finances.',beats:[['THE PROBLEM','Managing personal income and expenses requires clear records and simple organisation.'],['WHAT I BUILT','A web application with authentication, transaction management and expense categorisation.'],['THE RESULT','A completed internship project built with data validation and testing.']],tech:'HTML · CSS · JAVASCRIPT · PHP · MYSQL',preview:'₹'}
];
let projectIndex=0,beatIndex=0;
const tabs=document.querySelector('#project-tabs');
projects.forEach((p,i)=>{const b=document.createElement('button');b.innerHTML=`<span>0${i+1}</span> ${['ISL RECOGNITION','GLUCOSE PREDICTION','HYDROSERVE','FINANCE TRACKER'][i]}`;b.addEventListener('click',()=>showProject(i));tabs.append(b);});
function showProject(i){projectIndex=i;beatIndex=0;const p=projects[i];document.querySelector('#project-counter').textContent=`0${i+1} / 04`;document.querySelector('#project-title').innerHTML=p.title;document.querySelector('#project-hook').textContent=p.hook;document.querySelector('.project-kind').textContent=p.kind;document.querySelector('#project-tech').textContent=p.tech;document.querySelector('#browser-body').innerHTML=`<div class="scan-frame"><span>${p.kind}</span><b>${p.preview}</b><small>PROJECT CONCEPT PREVIEW</small></div>`;tabs.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('active',j===i));showBeat(0);}
function showBeat(i){beatIndex=i;const beat=projects[projectIndex].beats[i];document.querySelector('#beat-label').textContent=beat[0];document.querySelector('#beat-copy').textContent=beat[1];document.querySelectorAll('.beat-dots button').forEach((b,j)=>b.classList.toggle('active',j===i));}
document.querySelectorAll('.beat-dots button').forEach((b,i)=>b.addEventListener('click',()=>showBeat(i)));
showProject(0);

// Reference-style project carousel: one large front card, two angled neighbours.
const showcaseCards=[...document.querySelectorAll('.showcase-card')];
const showcaseDots=[...document.querySelectorAll('.carousel-controls button')];
let showcaseIndex=1;
function renderShowcase(){
  showcaseCards.forEach((card,i)=>{
    const delta=(i-showcaseIndex+4)%4;
    const position=delta===0?'center':delta===1?'right':delta===3?'left':'back';
    card.dataset.position=position;
    card.setAttribute('aria-hidden',position==='back'?'true':'false');
  });
  showcaseDots.forEach((dot,i)=>dot.classList.toggle('active',i===showcaseIndex));
  const counter=document.querySelector('.screen-count b');
  if(counter) counter.innerHTML=`0${showcaseIndex+1} <span>/</span> 04`;
}
function moveShowcase(i){showcaseIndex=(i+4)%4;renderShowcase();}
showcaseDots.forEach(dot=>dot.addEventListener('click',()=>moveShowcase(Number(dot.dataset.go))));
showcaseCards.forEach((card,i)=>card.addEventListener('click',()=>{
  if(card.dataset.position!=='center') moveShowcase(i);
}));
renderShowcase();
let showcaseTimer=setInterval(()=>moveShowcase(showcaseIndex+1),1800);
const showcaseRoot=document.querySelector('.reference-carousel');
showcaseRoot.addEventListener('mouseenter',()=>clearInterval(showcaseTimer));
showcaseRoot.addEventListener('mouseleave',()=>{clearInterval(showcaseTimer);showcaseTimer=setInterval(()=>moveShowcase(showcaseIndex+1),1800);});
showcaseRoot.addEventListener('focusin',()=>clearInterval(showcaseTimer));
showcaseRoot.addEventListener('focusout',()=>{clearInterval(showcaseTimer);showcaseTimer=setInterval(()=>moveShowcase(showcaseIndex+1),1800);});


// Skills: lightweight draggable pile with pointer interaction.
const skillItems=[['Python','dark'],['Java','blue'],['C#','white'],['HTML','dark'],['CSS','blue'],['PHP','white'],['ASP.NET','dark'],['MySQL','blue'],['SQL','white'],['Artificial Intelligence','dark'],['Machine Learning','blue'],['MS Office','white'],['Word','dark'],['Excel','blue'],['PowerPoint','white']];
const field=document.querySelector('#skill-field');let balls=[];
skillItems.forEach(([name,tone],i)=>{const el=document.createElement('div');el.className=`skill-ball ${tone}`;el.textContent=name;const size=name.length>12?112:name.length>7?96:82;el.style.width=size+'px';el.style.height=size+'px';field.append(el);balls.push({el,x:Math.random()*Math.max(1,field.clientWidth-size),y:-Math.random()*400-size,vx:(Math.random()-.5)*2,vy:0,r:size/2,size,drag:false});});
function placeBalls(){const w=field.clientWidth,h=field.clientHeight;balls.forEach((b,i)=>{b.x=Math.max(0,Math.min(w-b.size,(i%5)*(w/5)+Math.random()*20));b.y=Math.max(0,h-b.size-Math.floor(i/5)*75);b.el.style.transform=`translate(${b.x}px,${b.y}px)`;});}
if(reduceMotion)placeBalls();else{
 let last=performance.now(),mouse={x:-999,y:-999};
 field.addEventListener('pointermove',e=>{const r=field.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top};});
 field.addEventListener('pointerleave',()=>mouse={x:-999,y:-999});
 balls.forEach(b=>{b.el.addEventListener('pointerdown',e=>{b.drag=true;b.el.setPointerCapture(e.pointerId);});b.el.addEventListener('pointermove',e=>{if(!b.drag)return;const r=field.getBoundingClientRect();b.x=e.clientX-r.left-b.size/2;b.y=e.clientY-r.top-b.size/2;b.vx=e.movementX;b.vy=e.movementY;b.el.style.transform=`translate(${b.x}px,${b.y}px)`;});b.el.addEventListener('pointerup',()=>b.drag=false);});
 function physics(now){const dt=Math.min((now-last)/16.67,2);last=now;const w=field.clientWidth,h=field.clientHeight;
   for(let k=0;k<6;k++){balls.forEach((b,i)=>{if(b.drag)return;b.vy+=.22*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<0||b.x+b.size>w){b.x=Math.max(0,Math.min(w-b.size,b.x));b.vx*=-.72;}if(b.y+b.size>h){b.y=h-b.size;b.vy*=-.68;b.vx*=.985;}const dx=b.x+b.r-mouse.x,dy=b.y+b.r-mouse.y,d=Math.hypot(dx,dy);if(d<95&&d>0){const force=(95-d)/95;b.x+=dx/d*force*5;b.y+=dy/d*force*5;}
   balls.slice(i+1).forEach(o=>{const x=(o.x+o.r)-(b.x+b.r),y=(o.y+o.r)-(b.y+b.r),dist=Math.hypot(x,y),min=b.r+o.r;if(dist<min&&dist>0){const push=(min-dist)/2;b.x-=x/dist*push;b.y-=y/dist*push;o.x+=x/dist*push;o.y+=y/dist*push;}});});}
   balls.forEach(b=>{if(!b.drag)b.el.style.transform=`translate(${b.x}px,${b.y}px)`;});requestAnimationFrame(physics);
 }requestAnimationFrame(physics);
}


// Journey milestones.
const milestones=[
 {period:'2023 — 2026',year:'2023',title:'B.Sc. Information Technology',place:'Fatima College, Madurai',desc:'Completed undergraduate studies with 90%.'},
 {period:'30 APR — 19 MAY 2025',year:'2025',title:'Web Development Internship',place:'Kevell Guru, Madurai',desc:'Completed a 15-day internship and worked on a Personal Finance Tracker using HTML, CSS and JavaScript.'},
 {period:'2026 — PRESENT',year:'2026',title:'M.Sc. AI and Cybersecurity',place:'Christ University, Bangalore',desc:'Continuing studies with a focus on AI, machine learning and cybersecurity.'}
];let mile=0;
function showMile(){const m=milestones[mile];['#dial-period','#mile-period'].forEach(s=>document.querySelector(s).textContent=m.period);document.querySelector('#dial-year').textContent=m.year;document.querySelector('#mile-title').textContent=m.title;document.querySelector('#mile-place').textContent=m.place;document.querySelector('#mile-desc').textContent=m.desc;document.querySelector('#mile-index').textContent=`0${mile+1} / 03`;document.querySelector('.dial-hand').style.transform=`rotate(${mile*120}deg)`;}
document.querySelector('#mile-prev').addEventListener('click',()=>{mile=(mile+2)%3;showMile();});document.querySelector('#mile-next').addEventListener('click',()=>{mile=(mile+1)%3;showMile();});showMile();

// Certifications from the resume, with issuer labels retained.
const certs=[
 ['Generative AI','Google Cloud · Coursera (Beginner)'],
 ['Data Analytics','IBM · Coursera (Beginner)'],
 ['Introduction to Machine Learning','NPTEL'],
 ['UI/UX Design','VINSUP Academy · 5-day Technical Webinar'],
 ['Data Analysis using Python','HP and ICT Academy'],
 ['Leading Security Teams for GenAI Solutions: Use of Generative AI','Infosys Springboard'],
 ['GenAI-Powered Data Analytics Job Simulation','Tata Group & Forage'],
 ['Cyber Security Overview','Infosys Springboard']
];
const certList=document.querySelector('#cert-list');
document.querySelector('#cert-count').textContent=`${String(certs.length).padStart(2,'0')} / ${String(certs.length).padStart(2,'0')}`;
certs.forEach((c,i)=>{const row=document.createElement('div');row.className='cert-row';row.innerHTML=`<span>${String(i+1).padStart(2,'0')}</span><b>${c[0]}</b><small>${c[1]}</small>`;certList.append(row);});

// Contact helpers.
document.querySelector('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('regiyarobert@gmail.com');const t=document.querySelector('#copy-toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800);}catch(e){document.querySelector('#copy-toast').textContent='Email: regiyarobert@gmail.com';document.querySelector('#copy-toast').classList.add('show');}});
document.querySelector('#year').textContent=new Date().getFullYear();
function updateTime(){document.querySelector('#local-time').textContent=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date());}updateTime();setInterval(updateTime,1000);
window.addEventListener('beforeunload',()=>{if(raf)cancelAnimationFrame(raf);if(renderer)renderer.dispose();});

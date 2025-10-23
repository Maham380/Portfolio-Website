/* AOS */
AOS.init({ duration: 1000, once: true });

/* Typing animation */
const typingText = document.getElementById('typing-text');
const textArray = ['Frontend Developer', 'Web Designer'];
let arrayIndex = 0, charIndex = 0;

function typeEffect(){
  if (!typingText) return;
  if (charIndex < textArray[arrayIndex].length) {
    typingText.textContent += textArray[arrayIndex].charAt(charIndex++);
    setTimeout(typeEffect, 90);
  } else setTimeout(eraseEffect, 1400);
}
function eraseEffect(){
  if (!typingText) return;
  if (charIndex > 0) {
    typingText.textContent = textArray[arrayIndex].substring(0, --charIndex);
    setTimeout(eraseEffect, 45);
  } else {
    arrayIndex = (arrayIndex + 1) % textArray.length;
    setTimeout(typeEffect, 400);
  }
}
document.addEventListener('DOMContentLoaded', () => { if (textArray.length) typeEffect(); });

/* Mobile menu toggle */
const menu = document.querySelector('#menu');
if (menu) menu.addEventListener('click', () => document.querySelector('header').classList.toggle('toggle'));

/* Theme toggle */
const toggleBtn = document.querySelector('.theme-toggle');
toggleBtn?.addEventListener('click', () => {
  document.body.classList.toggle('light');
  toggleBtn.classList.toggle('active');
});

/* Simple reveal on scroll */
function revealOnScroll(){
  const reveals = document.querySelectorAll('.reveal');
  for (let el of reveals){
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) el.classList.add('active'); else el.classList.remove('active');
  }
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

/* Contact form (no backend) */
const contactForm = document.getElementById('contactForm');
if (contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cname').value.trim();
    const email = document.getElementById('cemail').value.trim();
    const msg = document.getElementById('cmessage').value.trim();
    if (!name || !email) { alert('Please fill name and email'); return; }
    // For demo: just clear and show success
    contactForm.reset();
    alert('Thanks ' + name + '! Your message was received (demo).');
  });
}

/* Footer year */
document.getElementById('year').textContent = new Date().getFullYear();

/* Background particles (responsive and smooth) */
(function(){
  const canvas = document.getElementById('bgParticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let DPR = window.devicePixelRatio || 1;

  function resize(){
    canvas.width = window.innerWidth * DPR;
    canvas.height = window.innerHeight * DPR;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }
  resize();
  window.addEventListener('resize', () => { DPR = window.devicePixelRatio || 1; ctx.setTransform(1,0,0,1,0,0); resize(); });

  const particles = [];
  const COUNT = Math.max(40, Math.floor(window.innerWidth / 20));
  function rand(min,max){ return Math.random() * (max-min) + min; }
  for (let i=0;i<COUNT;i++){
    particles.push({ x: rand(0,window.innerWidth), y: rand(0,window.innerHeight), r: rand(0.8,2.6), dx: rand(-0.35,0.35), dy: rand(-0.35,0.35), a: rand(0.2,0.9) });
  }

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // particles
    for (let p of particles){
      ctx.beginPath();
      ctx.fillStyle = `rgba(0,247,255,${p.a})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();

      // soft halo
      ctx.beginPath();
      ctx.fillStyle = `rgba(168,85,247,${p.a*0.06})`;
      ctx.arc(p.x, p.y, p.r*6, 0, Math.PI*2);
      ctx.fill();
    }

    // lines
    for (let i=0;i<particles.length;i++){
      for (let j=i+1;j<particles.length;j++){
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < 120){
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0,247,255,${(1 - d/120)*0.12})`;
          ctx.lineWidth = 1;
          ctx.moveTo(a.x,a.y);
          ctx.lineTo(b.x,b.y);
          ctx.stroke();
        }
      }
    }

    // update
    for (let p of particles){
      p.x += p.dx; p.y += p.dy;
      if (p.x < -20) p.x = window.innerWidth + 20;
      if (p.x > window.innerWidth + 20) p.x = -20;
      if (p.y < -20) p.y = window.innerHeight + 20;
      if (p.y > window.innerHeight + 20) p.y = -20;
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

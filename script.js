const menuToggle=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
if(menuToggle){menuToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded',open);});}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));

const filters=document.querySelectorAll('.filter'),projects=document.querySelectorAll('.project-card');
filters.forEach(btn=>btn.addEventListener('click',()=>{
 filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const filter=btn.dataset.filter;
 projects.forEach(card=>{card.classList.toggle('hidden',filter!=='all'&&card.dataset.category!==filter);});
}));

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const observer=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});
},{threshold:.08,rootMargin:'0px 0px -25px'});
document.querySelectorAll('.reveal').forEach((el,i)=>{if(!reduceMotion)el.style.transitionDelay=`${Math.min(i%4,3)*65}ms`;observer.observe(el);});

if(!reduceMotion && window.matchMedia('(pointer:fine)').matches){
 document.querySelectorAll('.service-card,.project-card').forEach(card=>{
  card.addEventListener('pointermove',e=>{
   const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   card.style.transform=`translateY(-7px) perspective(700px) rotateX(${y*-1.8}deg) rotateY(${x*1.8}deg)`;
  });
  card.addEventListener('pointerleave',()=>card.style.transform='');
 });
}

// ===============================
// CONTACT FORM → WHATSAPP
// ===============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    // Your WhatsApp number
    const whatsappNumber = "918107410110";

    const whatsappMessage =
`Hello Kapil,

I found your portfolio website and would like to discuss a project.

Name: ${name}
Email: ${email}

Project Details:
${message}

Looking forward to hearing from you.`;

    const whatsappURL =
      "https://wa.me/" +
      whatsappNumber +
      "?text=" +
      encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");
  });
}

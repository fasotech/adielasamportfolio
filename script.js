
const roles=['data analyst','online tutor','web developer','research writer','geology data specialist','video creator'];
const roleEl=document.getElementById('roleRotator');let roleIndex=0;
setInterval(()=>{roleIndex=(roleIndex+1)%roles.length;roleEl.textContent=roles[roleIndex];},2400);
function updateTime(){document.getElementById('localTime').textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Lagos'}).format(new Date());}
updateTime();setInterval(updateTime,30000);
const revealObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll('.card,.project,.reasons article,.steps li,.timeline div,.stats div').forEach(el=>{el.classList.add('reveal');revealObserver.observe(el);});
const countObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,target=+el.dataset.count;let n=0;const tick=()=>{n++;el.textContent=n;if(n<target)setTimeout(tick,90);};tick();countObserver.unobserve(el);});},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>countObserver.observe(el));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const f=btn.dataset.filter;document.querySelectorAll('.project').forEach(card=>card.classList.toggle('hidden',f!=='all'&&card.dataset.category!==f));
}));
function updateEnquiry(){
 const service=document.getElementById('serviceSelect').value,deadline=document.getElementById('deadlineSelect').value,details=document.getElementById('detailInput').value.trim();
 const msg=`Hello Adiela, I need ${service.toLowerCase()}. Timeline: ${deadline.toLowerCase()}.${details?' Details: '+details:''}`;
 document.getElementById('whatsappEnquiry').href='https://wa.me/2348162337303?text='+encodeURIComponent(msg);
 document.getElementById('emailEnquiry').href='mailto:adielasam2015@gmail.com?subject='+encodeURIComponent('Remote work enquiry: '+service)+'&body='+encodeURIComponent(msg);
}
['serviceSelect','deadlineSelect','detailInput'].forEach(id=>document.getElementById(id).addEventListener('input',updateEnquiry));updateEnquiry();
const backTop=document.getElementById('backTop');
addEventListener('scroll',()=>backTop.classList.toggle('show',scrollY>600),{passive:true});
backTop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
document.getElementById('year').textContent=new Date().getFullYear();

// Animated text: split headings and key paragraphs into staggered words on scroll.
const animatedText=document.querySelectorAll('h1,h2,h3,.lead,.section-intro,.about p,.video-proof p,.brand-strip p:last-child,.card p,.project p,.reasons p,.steps span,.faq p');
animatedText.forEach(el=>{
  const text=el.textContent.trim(); if(!text) return;
  el.setAttribute('aria-label',text);
  el.innerHTML=text.split(/\s+/).map((word,i)=>`<span class="word" style="transition-delay:${Math.min(i*28,700)}ms" aria-hidden="true">${word}</span>`).join(' ');
});
const wordObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('words-visible');wordObserver.unobserve(entry.target);}});
},{threshold:.18});
animatedText.forEach(el=>wordObserver.observe(el));
// Eyebrow underline follows its section into view.
const eyebrowObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('words-visible');eyebrowObserver.unobserve(entry.target);}});
},{threshold:.3});
document.querySelectorAll('.eyebrow').forEach(el=>eyebrowObserver.observe(el));
// Skills marquee: duplicate the chips for a seamless loop.
const chips=document.querySelector('.chips');
if(chips){const track=document.createElement('div');track.className='chips-track';track.innerHTML=chips.innerHTML+chips.innerHTML;chips.innerHTML='';chips.appendChild(track);}

// Training gallery lightbox
const lightbox=document.getElementById('galleryLightbox');
if(lightbox){
  const lbImg=lightbox.querySelector('img'),lbCap=lightbox.querySelector('p');
  document.querySelectorAll('.gallery-item').forEach(btn=>btn.addEventListener('click',()=>{
    const img=btn.querySelector('img');lbImg.src=img.src;lbImg.alt=img.alt;lbCap.textContent=btn.dataset.caption||'';
    if(typeof lightbox.showModal==='function')lightbox.showModal();
  }));
  lightbox.querySelector('.lightbox-close').addEventListener('click',()=>lightbox.close());
  lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});
}

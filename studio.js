(() => {
const stages = [
  {title:'Prepare the branding',src:'img/studio-brand.webp',alt:'Prepare a branding set screen',w:1184,h:578,desc:"Enter your customer's product name, company and address. Add their icon, logo and start-up picture.",points:['Validate image type and dimensions as images are added.','Preview the customer’s branding before saving.','Save and reuse branding sets without overwriting previous versions.']},
  {title:'Issue the license',src:'img/studio-licence.webp',alt:'Issue a license screen showing edition, expiry and signed preview',w:1184,h:800,desc:'Select the edition, purchased options, named customer and expiration date. Preview exactly what will be signed with your key.',points:['Signed licenses reject modifications after signing.','Set rental and trial expiration dates.','Every issued license is retained in the register.']},
  {title:'Build the installer',src:'img/studio-build.webp',alt:'Build an installer screen showing selected customer and packaged file contents',w:1184,h:428,desc:'Select the customer and package the signed license and branding into one named, dated installer.',points:['Recheck signature, customer, edition and images before building.','The self-contained installer is under 4 MB.','Optionally create a zipped copy if email systems block executable files.']},
  {title:'Deliver to the customer',src:'img/installer-done.webp',alt:'Successful installer completion with verification of installed items',w:680,h:345,desc:'The customer runs the installer. It locates the software, places the appropriate files and reads everything back to verify the install.',points:['A failed installation changes nothing.','Retain the last three dated backups.','Copy a verification report for support; rerun the installer to remove the branding cleanly.']}
];
const tabs=[...document.querySelectorAll('.demo-tab')], panel=document.getElementById('demo-panel'), image=document.getElementById('demo-img'), prev=document.getElementById('demo-prev'), next=document.getElementById('demo-next');
let current=0;
function show(i, focus=false) {
  current=Math.max(0,Math.min(stages.length-1,i)); const s=stages[current];
  tabs.forEach((t,n)=>{t.setAttribute('aria-selected',String(current===n));t.tabIndex=current===n?0:-1;});
  panel.setAttribute('aria-labelledby','tab-'+current);
  image.src=s.src; image.alt=s.alt; image.width=s.w; image.height=s.h;
  document.getElementById('demo-title').textContent=s.title;
  document.getElementById('demo-desc').textContent=s.desc;
  const list=document.getElementById('demo-points'); list.replaceChildren(...s.points.map(p=>{const li=document.createElement('li');li.textContent=p;return li}));
  document.getElementById('demo-count').textContent='Step '+(current+1)+' of '+stages.length;
  prev.disabled=current===0; next.disabled=current===stages.length-1;
  if (focus) tabs[current].focus();
}
tabs.forEach((t,n)=>{
  t.addEventListener('click',()=>show(n));
  t.addEventListener('keydown',e=>{if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='Home')show(0,true);else if(e.key==='End')show(stages.length-1,true);else show((current+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:stages.length-1))%stages.length,true);}});
});
prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));
const lightbox=document.getElementById('lightbox'), lightImage=document.getElementById('lightbox-img'), lightTitle=document.getElementById('lightbox-title');
function enlarge(src,title){lightImage.src=src;lightImage.alt=title;lightTitle.textContent=title;lightbox.showModal();}
document.getElementById('demo-zoom').addEventListener('click',()=>enlarge(stages[current].src,stages[current].title));
document.querySelectorAll('.image-open').forEach(b=>b.addEventListener('click',()=>enlarge(b.dataset.image,b.dataset.title)));
document.getElementById('lightbox-close').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});
show(0);
})();

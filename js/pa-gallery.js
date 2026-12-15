(() => {
 const gallery=document.getElementById('pa-masonry'); if(!gallery) return;
 const cards=[...gallery.querySelectorAll('.pa-photo')], filters=[...document.querySelectorAll('.pa-filter')];
 filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.classList.toggle('active',b===btn));const f=btn.dataset.filter;cards.forEach(card=>card.classList.toggle('is-hidden',f!=='all'&&card.dataset.category!==f));}));
 const box=document.getElementById('pa-lightbox'), image=box.querySelector('img'), caption=box.querySelector('figcaption');let shown=[],index=0;
 function refresh(){shown=cards.filter(c=>!c.classList.contains('is-hidden'));}
 function open(card){refresh();index=shown.indexOf(card);show();box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
 function show(){const c=shown[index];if(!c)return;const img=c.querySelector('img');image.src=img.src;image.alt=img.alt;caption.textContent=c.dataset.caption||img.alt;}
 function close(){box.classList.remove('open');box.setAttribute('aria-hidden','true');document.body.style.overflow='';image.src='';}
 cards.forEach(c=>c.addEventListener('click',()=>open(c)));
 box.querySelector('.pa-lightbox-close').addEventListener('click',close);
 box.querySelector('.pa-lightbox-prev').addEventListener('click',()=>{index=(index-1+shown.length)%shown.length;show();});
 box.querySelector('.pa-lightbox-next').addEventListener('click',()=>{index=(index+1)%shown.length;show();});
 box.addEventListener('click',e=>{if(e.target===box)close();});
 document.addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft'){index=(index-1+shown.length)%shown.length;show();}if(e.key==='ArrowRight'){index=(index+1)%shown.length;show();}});
})();
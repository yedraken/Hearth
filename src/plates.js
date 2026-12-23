/* The picture for a dish is your own photo. No photo, no picture. */
const plateOf=id=>S.journal.find(e=>e.recipe===id&&!e.step&&photoSrc(e)&&!/^video/.test(e.type||''))||S.journal.find(e=>e.recipe===id&&photoSrc(e)&&!/^video/.test(e.type||''));
const picHTML=r=>{const p=plateOf(r.id);return p?`<span class="pic"><img src="${esc(photoSrc(p))}" alt="" loading="lazy"></span>`:''};

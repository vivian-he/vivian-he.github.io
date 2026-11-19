(()=>{
const seen=new WeakSet();
const cursorSource="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3Cfilter%20id%3D%22s%22%20x%3D%22-25%25%22%20y%3D%22-25%25%22%20width%3D%22150%25%22%20height%3D%22150%25%22%3E%3CfeGaussianBlur%20stdDeviation%3D%223.5%22%2F%3E%3CfeOffset%20dy%3D%221%22%2F%3E%3C%2Ffilter%3E%3Cmask%20id%3D%22outside%22%20maskUnits%3D%22userSpaceOnUse%22%20x%3D%220%22%20y%3D%220%22%20width%3D%22100%22%20height%3D%22100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22white%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2241.5%22%20fill%3D%22black%22%2F%3E%3C%2Fmask%3E%3C%2Fdefs%3E%3Cg%20mask%3D%22url(%23outside)%22%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2241.5%22%20fill%3D%22black%22%20fill-opacity%3D%22.22%22%20filter%3D%22url(%23s)%22%2F%3E%3C%2Fg%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2250%22%20r%3D%2241.5%22%20fill%3D%22white%22%20fill-opacity%3D%22.58%22%2F%3E%3C%2Fsvg%3E";
function sizing(doc){
 const wrap=document.getElementById('slide-wrap');
 const deckScale=wrap?wrap.getBoundingClientRect().width/wrap.offsetWidth:1;
 const pixels=Math.max(12,Math.min(100,Math.round(100*226/393*deckScale)));
 let scale=1,w=doc.defaultView;
 try{while(w&&w!==window){const f=w.frameElement;if(!f)break;scale*=f.getBoundingClientRect().width/f.offsetWidth;w=w.parent}}catch{}
 doc.documentElement.style.setProperty('--deck-normalized-pointer-size',(pixels/(scale||1))+'px');
 const url=cursorSource.replace(/width%3D%22100%22/g,'width%3D%22'+pixels+'%22').replace(/height%3D%22100%22/g,'height%3D%22'+pixels+'%22');
 doc.documentElement.style.setProperty('--deck-normalized-static-cursor','url("'+url+'") '+Math.floor(pixels/2)+' '+Math.floor(pixels/2)+', auto');
 if(!doc.getElementById('deck-normalized-pointer-style')){const st=doc.createElement('style');st.id='deck-normalized-pointer-style';st.textContent='.canonical-phone,.canonical-phone-content,[data-static-phone-screen] img,#slide .canonical-phone-content>img,#slide .map-option-media>img{cursor:var(--deck-normalized-static-cursor,auto)!important}html:root .deck-edge-tap-pointer{width:var(--deck-normalized-pointer-size,100px)!important;height:var(--deck-normalized-pointer-size,100px)!important}';doc.head.append(st)}
}
function visit(doc){if(!doc?.documentElement)return;try{
 sizing(doc);
 if(doc!==document&&doc.documentElement.clientWidth<=450&&doc.documentElement.dataset.phonePointerVersion!=='consistent-17'&&!doc.querySelector('script[data-consistent-pointer][data-loading]')){const s=doc.createElement('script');s.dataset.consistentPointer='';s.dataset.loading='';s.onload=()=>delete s.dataset.loading;s.src='/review/shared/touch-interactions.js?v=consistent-17';doc.head.append(s)}
 if(doc.querySelector('.go-map-container')&&!doc.querySelector('script[data-map-sheet-polish]')){const s=doc.createElement('script');s.dataset.mapSheetPolish='';s.src='/review/shared/map-sheet-behavior.js?v=18';doc.head.append(s)}
 if(doc!==document&&doc.documentElement.clientWidth<=450&&!doc.querySelector('script[data-meal-card-polish]')){const s=doc.createElement('script');s.dataset.mealCardPolish='';s.src='/review/shared/meal-card-polish.js?v=10';doc.head.append(s)}
 if(!seen.has(doc)){seen.add(doc);doc.addEventListener('load',()=>visit(doc),true)}
 function scan(root){for(const f of root.querySelectorAll('iframe'))try{visit(f.contentDocument)}catch{}for(const e of root.querySelectorAll('*'))if(e.shadowRoot){if(doc.documentElement.hasAttribute('data-phone-tap-pointer')){e.shadowRoot.querySelector('style[data-static-phone-pointer]')?.remove()}else{let style=e.shadowRoot.querySelector('style[data-static-phone-pointer]');if(!style){style=doc.createElement('style');style.dataset.staticPhonePointer='';e.shadowRoot.append(style)}style.textContent='.screen,.screen *,.phone-screen,.phone-screen *{cursor:var(--deck-normalized-static-cursor,auto)!important}'}scan(e.shadowRoot)}}scan(doc)
}catch{}}
visit(document);setInterval(()=>visit(document),900);addEventListener('resize',()=>visit(document));
})();

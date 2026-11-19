// Register before the app and shared adapters. The old hub owns its Back action.
(()=>{
 if(window.__oldHubNavigation)return;
 window.__oldHubNavigation=true;
 window.addEventListener('click',event=>{
  const button=event.target.closest?.('button[aria-label="Back"]');
  if(!button||!button.closest('.mbt-hero,.shared-hub-sticky'))return;
  event.preventDefault();event.stopImmediatePropagation();
  let owner=window;
  while(owner!==owner.parent){
   try{owner=owner.parent;if(owner.ConsumerFlow?.world==='before'){owner.ConsumerFlow.back();return}}catch{break}
  }
  location.assign(window.CONSUMER_SCREEN_SETS?.before.home||'/review/slide11-browse/app/current-home.html?embed=1&homebase=1&world=before');
 },true);
})();

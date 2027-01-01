
;(()=>{
 if(window.top!==window||navigator.doNotTrack==='1'||navigator.globalPrivacyControl||location.pathname.includes('statistieken'))return;
 const ref=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,''):'';
 const nieuw=ref!=='vyn1.com' && performance.getEntriesByType('navigation')[0]?.type!=='reload';
 fetch('https://kyvonvfmcdkvxazwvozw.supabase.co/rest/v1/rpc/tel',{method:'POST',keepalive:true,referrerPolicy:'origin',headers:{apikey:'sb_publishable_pzG5MFIDusFjiPmbRomZ8w_v-WejCh3','Content-Type':'application/json'},body:JSON.stringify({nieuw,bron_:nieuw?ref.slice(0,90):'',pad_:location.pathname.replace('/index.html','/')})}).catch(()=>{});
})();

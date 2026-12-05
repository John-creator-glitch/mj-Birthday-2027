/* The diary: real WhatsApp messages copied by hand from the original screenshots.
   Wording, spelling and emoji are kept as typed. Left page = text, right page = the original screenshot.
   w: 'me' = Nadab (sent), 'her' = MJ (received). Edit a date here if a screenshot has none. */
window.Diary = (() => {
  const D = [
    { id: '01', date: '14 May 2023', m: [
      { w: 'her', t: '😏😏', ts: '12:14 AM' },
      { w: 'me', t: 'Ym legend ho 🤭🤣🤣', ts: '12:14 AM' },
      { w: 'her', q: 'Ym legend ho 🤭🤣🤣', t: 'R tm ultra pro legend', ts: '12:15 AM' },
      { w: 'me', t: 'One and only piece', ts: '12:15 AM' },
      { w: 'her', t: '😏', ts: '12:15 AM' },
      { w: 'her', q: 'One and only piece', t: 'Any doubt???', ts: '12:15 AM' },
      { w: 'me', q: 'R tm ultra pro legend', t: 'Nhi mein nhi hoon 😅😅😅', ts: '12:15 AM' },
      { w: 'me', q: 'Any doubt???', t: 'No doubt master piece 😏', ts: '12:16 AM' }] },
    { id: '08', date: '14 July 2023', m: [
      { w: 'me', t: 'Best of luck 🥰', ts: '7:34 PM' },
      { w: 'her', t: '🥰', ts: '7:45 PM' },
      { w: 'me', t: 'Khuda kry apki khwahish zroor puri ho\nBest wishes 🥰💝', ts: '8:08 PM' },
      { w: 'her', q: 'Khuda kry apki khwahish zroor puri ho\nBest wishes 🥰💝', t: 'Ameen ❤️', ts: '8:11 PM' },
      { w: 'me', t: 'Yar mahrukh aj faran k chaly dekhy thy', ts: '8:13 PM' },
      { w: 'me', t: '🤭😂😂', ts: '8:13 PM' },
      { w: 'me', t: 'Sahi zaleel kiya apny bhi 😂🤣🤣', ts: '8:14 PM' },
      { w: 'her', v: 'Voice message 0:17', ts: '8:15 PM' }] },
    { id: '02', date: '', m: [
      { w: 'me', q: 'Her status: Me, myself, and I.🌼🤍✨', t: 'Wow your simplicity.\nReally your glasses makes you more attractive 😊', ts: '10:57 PM' },
      { w: 'her', t: 'Haha, thanks 😊', ts: '11:22 PM' },
      { w: 'me', t: 'Apky balon ka ye style dekh kr mujhy choota bheem cartoon yaad agaye usmy chutki ka ye style tha ☺️', ts: '11:32 PM' },
      { w: 'her', t: '😂', ts: '11:45 PM' },
      { w: 'me', t: '😅😅🤭', ts: '11:48 PM' }] },
    { id: '03', date: '', m: [
      { w: 'me', t: 'Chalo ab to Chala gya', ts: '8:22 PM' },
      { w: 'me', t: 'Tu GANA ga', ts: '8:23 PM' },
      { w: 'me', t: 'Log atty hain\nLog jatty hain\nHm yahi k yahi reh jatty hai 😂', ts: '8:23 PM' },
      { w: 'me', t: 'Sari duniya ka boj hm uthaty hain 😂🤭', ts: '8:23 PM' },
      { w: 'her', t: 'Kl chuti zruri hy apki?', ts: '8:30 PM' },
      { w: 'me', q: 'Kl chuti zruri hy apki?', t: 'Kiya hua Kuch hua hai', ts: '8:32 PM' },
      { w: 'me', t: '?', ts: '8:32 PM' },
      { w: 'me', q: 'Kl chuti zruri hy apki?', t: 'Apny ana office?', ts: '8:34 PM' }] },
    { id: '04', date: '', m: [
      { w: 'her', q: 'Lafz to larkon waly hi hain 🥺', t: 'Kya krun, me best lrka hun female version me 🥺', ts: '12:01 AM' },
      { w: 'me', t: 'Tabhi to tujhy chuna meiny', ts: '12:01 AM' },
      { w: 'me', t: 'To Kamal hai', ts: '12:01 AM' },
      { w: 'me', t: 'Bas mery Sath yehi version mein reh larky Waly', ts: '12:01 AM' },
      { w: 'me', t: 'Best larka in female version award goes to Muhammad Mahrukh', ts: '12:02 AM' },
      { w: 'her', t: 'Kash m lrka hoti, m ne fit n best body builder bnna ta', ts: '12:02 AM' },
      { w: 'me', t: 'Larki hojy bhi ban skti hai', ts: '12:03 AM' }] },
    { id: '05', date: '5 May 2025', m: [
      { w: 'me', t: 'Ye Kiya hai', ts: '7:41 PM' },
      { w: 'her', t: 'Dil p na lena, mzaak ta,😂😂', ts: '7:41 PM' },
      { w: 'me', t: '😂😂😂', ts: '7:42 PM' },
      { w: 'me', t: 'Pr lag gya dill py ye to 😂', ts: '7:42 PM' },
      { w: 'me', t: 'Subha ready hai na', ts: '7:42 PM' },
      { w: 'her', t: 'Ho, lao me dil dho du', ts: '7:42 PM' },
      { w: 'her', q: 'Subha ready hai na', t: 'Han 10am', ts: '7:43 PM' }] },
    { id: '07', date: '9 October 2026', m: [
      { w: 'her', t: 'Nadab', ts: '2:27 PM' },
      { w: 'me', t: 'Molten lava laraha hoon', ts: '2:27 PM' },
      { w: 'me', t: 'Abbi', ts: '2:27 PM' },
      { w: 'her', t: 'Tm 4bje le ana ice cream', ts: '2:27 PM' },
      { w: 'her', t: 'Me 4bje ajaun gi baahr', ts: '2:27 PM' },
      { w: 'me', t: 'Bs 5 min mein aya', ts: '2:27 PM' },
      { w: 'me', v: 'Voice message 0:04', ts: '2:27 PM' },
      { w: 'me', t: 'Urgent', ts: '2:28 PM' }] }
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shot = id => CHATS.find(c => c.id === id);
  const bub = m => `<p class="b ${m.w}">${m.q ? `<span class="rq">${esc(m.q)}</span>` : ''}${m.v ? `<span class="vc">🎤 ${esc(m.v)}</span>` : esc(m.t)}<time>${m.ts}</time></p>`;

  const html = () => `<div class="head"><h2 class="rv"><span class="mask"><span>The diary</span></span></h2><p>Our real messages, copied into a diary exactly as they were typed. Tap the screenshot to see the original.</p></div>
  <div class="desk"><div class="book" id="book" tabindex="0" aria-label="Diary of messages. Use the arrows to turn the page."><div class="spread" id="spread"></div></div>
  <div class="ctl"><button id="dPrev" aria-label="Previous page">‹</button><span id="dCount" aria-live="polite"></span><button id="dNext" aria-label="Next page">›</button></div></div>`;

  function init({ gsap, ScrollTrigger, RM, open }) {
    const sp = document.getElementById('spread'), cnt = document.getElementById('dCount');
    const ORIG = D.map(d => ({ src: shot(d.id).src, cap: 'Original screenshot' + (d.date ? ', ' + d.date : '') }));
    let i = 0;
    function render(n, dir) {
      i = (n + D.length) % D.length; const d = D[i];
      sp.innerHTML = `<article class="pg left"><i class="tape t1"></i><h3 class="when">${d.date || 'Another page'}</h3><div class="msgs">${d.m.map(bub).join('')}</div><i class="tape t2"></i></article>
      <article class="pg right"><i class="tape t3"></i><button class="orig" aria-label="Open the original screenshot"><img src="${shot(d.id).src}" alt="Original WhatsApp screenshot" width="702" height="1600" loading="lazy"><span>the original</span></button></article>`;
      cnt.textContent = (i + 1) + ' / ' + D.length;
      sp.querySelector('.orig').onclick = () => open(i, ORIG);
      if (dir && !RM) {
        const r = sp.querySelector('.right'), l = sp.querySelector('.left');
        dir > 0 ? gsap.fromTo(r, { rotateY: -95, transformOrigin: 'left center', transformPerspective: 1600, opacity: .3 }, { rotateY: 0, opacity: 1, duration: .9, ease: 'power3.out' })
          : gsap.fromTo(l, { rotateY: 95, transformOrigin: 'right center', transformPerspective: 1600, opacity: .3 }, { rotateY: 0, opacity: 1, duration: .9, ease: 'power3.out' });
        gsap.from(sp.querySelectorAll('.b'), { y: 14, opacity: 0, scale: .96, duration: .5, stagger: .24, delay: .35, ease: 'power2.out' });
      }
    }
    render(0, 0);
    if (!RM) { const bs = sp.querySelectorAll('.b'); gsap.set(bs, { opacity: 0, y: 14 }); ScrollTrigger.create({ trigger: '#chats .desk', start: 'top 72%', once: true, onEnter: () => gsap.to(bs, { opacity: 1, y: 0, duration: .5, stagger: .24, delay: .15, ease: 'power2.out' }) }); }
    document.getElementById('dNext').onclick = () => render(i + 1, 1);
    document.getElementById('dPrev').onclick = () => render(i - 1, -1);
    document.getElementById('book').addEventListener('keydown', e => { if (e.key === 'ArrowRight') render(i + 1, 1); if (e.key === 'ArrowLeft') render(i - 1, -1); });
    let sx = 0; sp.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    sp.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 60) render(i + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); }, { passive: true });
  }
  return { html, init };
})();

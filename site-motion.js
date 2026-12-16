/* Site motion: one entrance per block on scroll, a short hero sequence on load, and hover lift on panels.
   Content stays visible without JavaScript and for visitors who ask for reduced motion. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = [
    ':root{--m-ease:cubic-bezier(.2,.7,.2,1)}',
    /* hover lift: grey panels */
    '.home-capabilities article,.rtm-who .rtm-who-card,.rtm-pilot-steps li,.evidence-step,.delivery-steps li,.verification-grid article,.service-flow>li{transition:transform .35s var(--m-ease),box-shadow .35s var(--m-ease),opacity .7s var(--m-ease),translate .7s var(--m-ease)}',
    '.home-capabilities article:hover,html .rtm-who .rtm-who-card:hover,.rtm-pilot-steps li:hover,.verification-grid article:hover,.service-flow>li:hover{transform:translateY(-6px);box-shadow:0 22px 40px -22px rgba(11,14,18,.35)}',
    '.delivery-steps li:hover{transform:translateY(-6px);background:#1b2028;box-shadow:0 22px 40px -22px rgba(0,0,0,.8)}',
    /* screenshots: slight lift */
    '.rtm-shot .rtm-image-link,.home-rtm-preview{transition:transform .35s var(--m-ease),box-shadow .35s var(--m-ease),border-color .2s}',
    '.rtm-shot .rtm-image-link:hover,.home-rtm-preview:hover{transform:translateY(-4px);box-shadow:0 26px 48px -26px rgba(11,14,18,.5)}',
    /* buttons and links */
    '.btn{transition:background-color .2s,color .2s,border-color .2s,transform .2s}',
    '.btn:hover{transform:translateY(-1px)}',
    '.rtm-text-link,.home-link{transition:color .2s,text-underline-offset .2s}',
    '.rtm-text-link:hover,.home-link:hover{text-underline-offset:7px}',
    /* scroll entrance */
    '.m-reveal{opacity:0;translate:0 18px;transition:opacity .7s var(--m-ease),translate .7s var(--m-ease),transform .35s var(--m-ease),box-shadow .35s var(--m-ease)}',
    '.m-reveal.m-in{opacity:1;translate:0 0}',
    '@media(prefers-reduced-motion:reduce){.m-reveal{opacity:1;translate:none}*{transition-duration:0s!important}}'
  ].join('\n');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  if (reduce) return;

  /* Blocks that enter on scroll. Siblings in the same group are staggered. */
  var groups = [
    '.home-capabilities > article', '.rtm-who-grid > article', '.rtm-process > li',
    '.rtm-experience-grid > div', '.rtm-pilot-steps > li', '.evidence-flow > section', '.delivery-steps > li', '.card-grid > .spec-card', '.verification-grid > article', '.service-flow > li'
  ];
  var singles = [
    'main section h2', 'main section .rtm-lede', 'main section .rtm-eyebrow', 'main section .label',
    '.rtm-solves', '.rtm-value-block', '.rtm-compare', '.rtm-case-promo', '.rtm-chain-display',
    '.rtm-split', '.rtm-faq-block', '.home-rtm-preview', '.rtm-price-block'
  ];

  var seen = new Set();
  function prep(el, delay) {
    if (seen.has(el)) return;
    /* skip the first screen: hero and anything already visible at load */
    if (el.closest('.rtm-hero, .rtm-page-hero, .home-hero, .site-header, nav')) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    seen.add(el);
    el.classList.add('m-reveal');
    if (delay) el.dataset.mDelay = delay;
  }
  groups.forEach(function (sel) {
    var parents = new Map();
    document.querySelectorAll(sel).forEach(function (el) {
      var p = el.parentElement, i = parents.get(p) || 0;
      parents.set(p, i + 1);
      prep(el, i * 90);
      seen.add(el);
    });
  });
  singles.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      if (el.closest('.m-reveal')) return;
      prep(el, 0);
    });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, d = +el.dataset.mDelay || 0;
      if (d) el.style.transitionDelay = d + 'ms';
      el.classList.add('m-in');
      io.unobserve(el);
      /* clear the stagger so hover responds immediately afterwards */
      setTimeout(function () { el.style.transitionDelay = ''; }, d + 800);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  document.querySelectorAll('.m-reveal').forEach(function (el) { io.observe(el); });

  /* hero: one short sequence on load */
  var hero = document.querySelector('.rtm-hero-text, .rtm-page-hero .rtm-wrap, .home-hero .home-wrap');
  if (hero) {
    var kids = Array.prototype.slice.call(hero.children, 0, 7);
    kids.forEach(function (k, i) {
      k.style.opacity = '0';
      k.style.translate = '0 14px';
      k.style.transition = 'opacity .8s var(--m-ease) ' + (i * 80) + 'ms, translate .8s var(--m-ease) ' + (i * 80) + 'ms';
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        kids.forEach(function (k) { k.style.opacity = ''; k.style.translate = ''; });
        setTimeout(function () { kids.forEach(function (k) { k.style.transition = ''; }); }, 1500);
      });
    });
  }
})();

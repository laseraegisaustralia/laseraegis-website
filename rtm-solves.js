/* What RTM solves: one item open at a time; the panel shows that item's screenshot. */
(function(){
  var root=document.querySelector('.rtm-solves.is-tabs'); if(!root) return;
  var items=[].slice.call(root.querySelectorAll('.rtm-solves-list li'));
  var link=root.querySelector('.rtm-solves-panel a'), img=root.querySelector('.rtm-solves-panel img'), cap=root.querySelector('.rtm-solves-panel figcaption');
  items.forEach(function(li){
    li.querySelector('.rtm-solves-trigger').addEventListener('click',function(){
      items.forEach(function(o){o.classList.remove('is-active');o.querySelector('.rtm-solves-trigger').setAttribute('aria-expanded','false')});
      li.classList.add('is-active'); this.setAttribute('aria-expanded','true');
      img.src=li.dataset.shot; img.width=+li.dataset.w; img.height=+li.dataset.h; img.alt=li.dataset.alt;
      link.href=li.dataset.full; cap.textContent=li.dataset.caption;
    });
  });
})();

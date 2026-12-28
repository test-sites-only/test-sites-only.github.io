var __m={4417:function(){"use strict";
/* page: rotating 2x2 grid, likes, filter + about panels, lightbox */
function start(){
  var data=JSON.parse(document.getElementById("__NEXT_DATA__").textContent).props.pageProps;
  var all=data.photos, pool=all.slice(), active=[];
  var cells=[].slice.call(document.querySelectorAll("[data-cell]"));
  var store={get:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
  var liked=store.get("ik-liked")||[];
  var likesEl=document.querySelector("[data-likes]");

  function bySrc(s){for(var i=0;i<all.length;i++)if(all[i].src===s)return all[i];return null}
  cells.forEach(function(c){active.push(bySrc(c.querySelector("[data-img]").getAttribute("src")))});

  function paintLike(cell){var p=active[+cell.dataset.cell];cell.querySelector("[data-like]").classList.toggle("is-liked",!!p&&liked.indexOf(p.src)>-1)}
  function paintCount(){likesEl.textContent=liked.length}
  function setPhoto(cell,p){
    var img=cell.querySelector("[data-img]");
    img.classList.add("is-fading");
    setTimeout(function(){img.src=p.src;img.alt=p.alt;active[+cell.dataset.cell]=p;paintLike(cell);
      img.onload=function(){img.classList.remove("is-fading")};if(img.complete)img.classList.remove("is-fading")},700);
  }
  function nextFor(i){
    var shown=active.map(function(p){return p&&p.src});
    var cand=pool.filter(function(p){return shown.indexOf(p.src)<0});
    if(!cand.length)return null;
    return cand[Math.floor(Math.random()*cand.length)];
  }
  var hovered=-1;
  cells.forEach(function(c,i){c.addEventListener("mouseenter",function(){hovered=i});c.addEventListener("mouseleave",function(){hovered=-1})});
  var turn=0;
  setInterval(function(){
    if(document.querySelector(".lightbox.is-open"))return;
    var i=turn++%cells.length; if(i===hovered)return;
    var p=nextFor(i); if(p)setPhoto(cells[i],p);
  },data.interval||3800);

  /* likes */
  cells.forEach(function(c){
    c.querySelector("[data-like]").addEventListener("click",function(e){
      e.stopPropagation();var p=active[+c.dataset.cell];if(!p)return;
      var k=liked.indexOf(p.src);if(k>-1)liked.splice(k,1);else liked.push(p.src);
      store.set("ik-liked",liked);paintLike(c);paintCount();
    });
    paintLike(c);
  });
  paintCount();
  document.querySelector("[data-likes-pill]").addEventListener("click",function(){
    if(!liked.length)return;
    pool=all.filter(function(p){return liked.indexOf(p.src)>-1});
    cells.forEach(function(c,i){if(pool[i])setPhoto(c,pool[i])});
  });

  /* panels */
  var pills=[].slice.call(document.querySelectorAll("[data-open]"));
  function closePanels(){[].forEach.call(document.querySelectorAll("[data-panel]"),function(p){p.classList.remove("is-open")});pills.forEach(function(b){b.classList.remove("is-on")})}
  pills.forEach(function(b){b.addEventListener("click",function(){
    var p=document.querySelector('[data-panel="'+b.dataset.open+'"]'),was=p.classList.contains("is-open");
    closePanels();if(!was){p.classList.add("is-open");b.classList.add("is-on")}
  })});
  [].forEach.call(document.querySelectorAll("[data-close]"),function(b){b.addEventListener("click",closePanels)});

  /* filter */
  var tags=[].slice.call(document.querySelectorAll("[data-tag]")),chosen=[];
  tags.forEach(function(t){t.addEventListener("click",function(){
    var k=chosen.indexOf(t.dataset.tag);if(k>-1)chosen.splice(k,1);else chosen.push(t.dataset.tag);t.classList.toggle("is-on");
  })});
  document.querySelector("[data-reset]").addEventListener("click",function(){chosen=[];tags.forEach(function(t){t.classList.remove("is-on")});pool=all.slice()});
  document.querySelector("[data-confirm]").addEventListener("click",function(){
    pool=chosen.length?all.filter(function(p){return p.tags.some(function(t){return chosen.indexOf(t)>-1})}):all.slice();
    cells.forEach(function(c,i){if(pool[i])setPhoto(c,pool[i])});closePanels();
  });

  /* lightbox */
  var box=document.querySelector("[data-box]");
  cells.forEach(function(c){[].forEach.call(c.querySelectorAll("[data-lightbox]"),function(b){b.addEventListener("click",function(){
    var p=active[+c.dataset.cell];if(!p)return;
    box.querySelector("[data-box-img]").src=p.src;box.querySelector("[data-box-img]").alt=p.alt;
    box.querySelector("[data-box-cap]").textContent=p.title+", "+p.year;box.classList.add("is-open");
  })})});
  function closeBox(){box.classList.remove("is-open")}
  document.querySelector("[data-box-close]").addEventListener("click",closeBox);
  box.addEventListener("click",function(e){if(e.target===box)closeBox()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeBox();closePanels()}});
  document.querySelector("[data-home]").addEventListener("click",function(){pool=all.slice();closePanels()});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
}};
(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[931],__m]);__m[4417]();

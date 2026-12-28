"use strict";(function(){
/* QUIRE about page: panels, cookie dialog, basket badge */
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function togglePanel(name){var p=$('[data-panel="'+name+'"]');if(!p)return;var open=p.hasAttribute("hidden");$$("[data-panel]").forEach(function(x){x.setAttribute("hidden","")});if(open)p.removeAttribute("hidden");if(open&&name==="search"){var i=$("input",p);i&&i.focus()}}
function initToggles(){$$("[data-toggle]").forEach(function(b){b.addEventListener("click",function(e){e.stopPropagation();togglePanel(b.getAttribute("data-toggle"))})});document.addEventListener("keydown",function(e){if(e.key==="Escape")$$("[data-panel]").forEach(function(x){x.setAttribute("hidden","")})})}
function initCookies(){var m=$("[data-cookie]");if(!m)return;var seen=null;try{seen=localStorage.getItem("quire-cookie")}catch(_){}
if(seen)m.setAttribute("hidden","");
$$("[data-cookie-close]",m).forEach(function(b){b.addEventListener("click",function(){try{localStorage.setItem("quire-cookie",b.textContent.trim())}catch(_){}m.setAttribute("hidden","")})});
var more=$("[data-cookie-more]",m);more&&more.addEventListener("click",function(){var s=$("[data-cookie-settings]",m);s.hasAttribute("hidden")?s.removeAttribute("hidden"):s.setAttribute("hidden","")});
var reopen=$("[data-open-cookies]");reopen&&reopen.addEventListener("click",function(){m.removeAttribute("hidden")})}
function initBasket(){var n=$("[data-basket-count]");if(!n)return;var c=0;try{c=+(localStorage.getItem("quire-basket")||0)}catch(_){}n.textContent=c;n.style.visibility=c?"visible":"hidden"}
document.addEventListener("DOMContentLoaded",function(){initToggles();initCookies();initBasket()});
})();

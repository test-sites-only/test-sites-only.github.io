"use strict";(function(){
/* Wrenfold storefront: client behaviours (header, country select, cart drawer, cookie notice, newsletter) */
var d=document;function q(s,r){return(r||d).querySelector(s)}function qa(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
function store(k,v){try{if(v===undefined)return window.localStorage.getItem(k);window.localStorage.setItem(k,v)}catch(e){return null}}

function header(){var h=q("[data-header]");if(!h)return;var last=0;window.addEventListener("scroll",function(){var y=window.scrollY;h.classList.toggle("is-hidden",y>last&&y>400);last=y},{passive:true})}

function country(){var root=q("[data-country]");if(!root)return;var btn=q("[data-country-toggle]",root),menu=q("[data-country-menu]",root),label=q("[data-country-label]",root);
btn.addEventListener("click",function(){var open=menu.hasAttribute("hidden");open?menu.removeAttribute("hidden"):menu.setAttribute("hidden","");btn.setAttribute("aria-expanded",String(open))});
qa("button[data-value]",menu).forEach(function(b){b.addEventListener("click",function(){label.textContent=b.getAttribute("data-value");menu.setAttribute("hidden","");btn.setAttribute("aria-expanded","false")})});
d.addEventListener("click",function(e){if(!root.contains(e.target))menu.setAttribute("hidden","")})}

function cart(){var drawer=q("[data-cart]"),overlay=q("[data-cart-overlay]");if(!drawer)return;
function set(open){drawer.classList.toggle("is-open",open);drawer.setAttribute("aria-hidden",String(!open));open?overlay.removeAttribute("hidden"):overlay.setAttribute("hidden","")}
qa("[data-cart-open]").forEach(function(b){b.addEventListener("click",function(){set(true)})});
qa("[data-cart-close]").forEach(function(b){b.addEventListener("click",function(){set(false)})});
overlay.addEventListener("click",function(){set(false)});d.addEventListener("keydown",function(e){if(e.key==="Escape")set(false)})}

function cookie(){var box=q("[data-cookie]");if(!box)return;if(store("wf_cookie")){box.classList.add("is-closed");return}
qa("[data-cookie-choice]",box).forEach(function(b){b.addEventListener("click",function(){store("wf_cookie",b.getAttribute("data-cookie-choice"));box.classList.add("is-closed")})})}

function popup(){var box=q("[data-popup]");if(!box)return;if(store("wf_popup")){box.classList.add("is-closed");return}
q("[data-popup-close]",box).addEventListener("click",function(){store("wf_popup","1");box.classList.add("is-closed")})}

function newsletter(){qa("form[data-newsletter]").forEach(function(f){f.addEventListener("submit",function(e){e.preventDefault();var done=q("[data-newsletter-done]",f);if(done)done.removeAttribute("hidden");f.reset()})})}

function init(){header();country();cart();cookie();popup();newsletter()}
d.readyState==="loading"?d.addEventListener("DOMContentLoaded",init):init();
})();

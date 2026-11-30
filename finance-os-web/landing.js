'use strict';
const menu=document.querySelector('.menu'),links=document.querySelector('#site-links');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Apri menu');links.classList.remove('open');}
menu.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true')closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Chiudi menu');links.classList.add('open')}});
links.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}});matchMedia('(min-width:851px)').addEventListener('change',closeMenu);
const previews={dashboard:['app-panoramica.webp','Panoramica','Panoramica dei conti e dei flussi di cassa'],portfolio:['app-portafoglio.webp','Portafoglio','Panoramica del portafoglio e delle posizioni'],goals:['app-obiettivi.webp','Obiettivi','Gestione degli obiettivi di risparmio']};
const tabs=[...document.querySelectorAll('[data-preview]')],image=document.querySelector('#preview-image'),label=document.querySelector('#preview-label');
for(const tab of tabs)tab.addEventListener('click',()=>{const [file,title,alt]=previews[tab.dataset.preview];tabs.forEach(b=>b.setAttribute('aria-pressed',String(b===tab)));image.src='assets/shots/'+file;image.alt=alt;label.textContent=title});
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});

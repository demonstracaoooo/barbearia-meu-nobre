'use strict';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
matchMedia('(max-width:800px)').addEventListener('change',closeMenu);
const motion=document.querySelector('.motion');
motion.addEventListener('click',()=>{const paused=document.body.classList.toggle('paused');motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'Retomar animações':'Pausar animações';updateScroll();});
let queued=false;
function updateScroll(){document.querySelector('header').classList.toggle('scrolled',scrollY>60);const offset=!reduce.matches&&!document.body.classList.contains('paused')&&innerWidth>1000?Math.min(scrollY*.08,40):0;document.querySelector('.identity').style.setProperty('--parallax',`${offset}px`);queued=false;}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateScroll);}},{passive:true});addEventListener('resize',updateScroll);updateScroll();
if('IntersectionObserver'in window&&!reduce.matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');observer.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('pending');observer.observe(el);});reduce.addEventListener('change',()=>{if(reduce.matches){document.querySelectorAll('.pending').forEach(el=>el.classList.remove('pending'));observer.disconnect();}updateScroll();});}
const tabs=[...document.querySelectorAll('[data-day]')];
function select(tab){tabs.forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;});document.querySelector('#selected-day').textContent=tab.dataset.day+(['Sábado','Domingo'].includes(tab.dataset.day)?'':'-feira');document.querySelector('#selected-hours').innerHTML=tab.dataset.day==='Domingo'?'13h30 <span>às</span> 19h':'9h <span>às</span> 21h';const panel=document.querySelector('#horario');panel.setAttribute('aria-labelledby',tab.id);panel.classList.remove('changed');requestAnimationFrame(()=>requestAnimationFrame(()=>panel.classList.add('changed')));}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();tabs[next].focus();select(tabs[next]);}});});
document.querySelector('#load-map').addEventListener('click',()=>{const f=document.createElement('iframe');f.title='Localização da Barbearia Meu Nobre';f.src='https://www.google.com/maps?q=Barbearia+Meu+Nobre+Rua+Rouxinol+344+Cidade+Nova+1+Manaus+Amazonas&output=embed';f.referrerPolicy='no-referrer';f.setAttribute('allowfullscreen','');document.querySelector('#map').replaceChildren(f);});
const privacy=document.querySelector('#privacy');document.querySelector('#privacy-open').addEventListener('click',()=>privacy.showModal());privacy.querySelector('.close').addEventListener('click',()=>privacy.close());privacy.addEventListener('click',e=>{if(e.target===privacy){const r=privacy.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)privacy.close();}});

const photoDialog=document.querySelector('#photo-dialog');
document.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',()=>{const crop=document.querySelector('#expanded-crop');crop.className='grid-crop '+button.dataset.photo;crop.querySelector('img').alt=button.querySelector('img').alt;document.querySelector('#photo-caption').textContent=button.dataset.caption;photoDialog.showModal();}));
photoDialog.querySelector('.close').addEventListener('click',()=>photoDialog.close());
photoDialog.addEventListener('click',e=>{if(e.target===photoDialog){const r=photoDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)photoDialog.close();}});

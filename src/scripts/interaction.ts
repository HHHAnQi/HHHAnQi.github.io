declare global {interface Window {fluidThemeChanged?:()=>void}}
export {};
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const theme=document.querySelector<HTMLButtonElement>('#theme');
function setTheme(){if(!theme)return;theme.textContent=root.dataset.theme==='dark'?'☀':'☾';theme.setAttribute('aria-pressed',String(root.dataset.theme==='dark'));window.fluidThemeChanged?.()}
theme?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('creative-theme',root.dataset.theme)}catch{}setTheme()});setTheme();
function position(e:PointerEvent,el:HTMLElement){const r=el.getBoundingClientRect();return {x:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))}}
function bind(selector:string,values:(x:number,y:number)=>Record<string,string>){for(const el of document.querySelectorAll<HTMLElement>(selector)){el.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch')return;const {x,y}=position(e,el);for(const [k,v] of Object.entries(values(x,y)))el.style.setProperty(k,v)});el.addEventListener('pointerleave',()=>{for(const k of Object.keys(values(.5,.5)))el.style.removeProperty(k)})}}
bind('.card',(x,y)=>({'--rx':(3-y*6)+'deg','--ry':(x*8-4)+'deg','--mx':x*100+'%','--my':y*100+'%','--vx':(x-.5)*10+'px','--vy':(y-.5)*10+'px'}));bind('.hero',(x,y)=>({'--ax':(x-.5)*10+'px','--ay':(y-.5)*8+'px'}));bind('.collection',(x,y)=>({'--mx':x*100+'%','--my':y*100+'%'}));
const dialog=document.querySelector<HTMLDialogElement>('#dialog'),title=document.querySelector<HTMLElement>('#dialogTitle');if(dialog&&title){for(const button of document.querySelectorAll<HTMLButtonElement>('[data-open]'))button.addEventListener('click',()=>{title.textContent=button.dataset.open??'';dialog.showModal()});dialog.querySelector('.close')?.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()})}

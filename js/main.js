const nav=document.querySelector('nav')
const menu=document.querySelector('.menu-toggle')
function toggle(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',String(open))
}
menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
})
matchMedia('(max-width:899px)').addEventListener('change',()=>toggle(false))
const reveals=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  entry.target.classList.add('entered')
  reveals.unobserve(entry.target)
 }
},{rootMargin:'0px 0px -3% 0px'})
document.querySelectorAll('.reveal').forEach(el=>reveals.observe(el))
const links=[...nav.querySelectorAll('a')]
const sections=links.map(a=>document.querySelector(a.hash))
function highlight(){
 const current=scrollY+innerHeight>=document.documentElement.scrollHeight-4?sections.at(-1):sections.findLast(s=>s.getBoundingClientRect().top<=innerHeight*.35)
 links.forEach((a,i)=>{
  a.classList.toggle('active',sections[i]===current)
  if(sections[i]===current)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
}
window.addEventListener('scroll',highlight,{passive:true})
highlight()

const views=document.querySelectorAll('.views button')
const gallery=document.querySelector('.gallery')
views.forEach((button,index)=>button.onclick=()=>{
 views.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 if(index)gallery.dataset.view=index
 else delete gallery.dataset.view
 gallery.querySelector('a').href=index===2?'./vanta/#case-study':'./vanta/'
})
const choices=document.querySelectorAll('.brief button')
const telegram=document.querySelector('#contact a[href^="https://t.me"]')
const mail=document.querySelector('#contact a[href^="mailto:"]')
const destinations=[telegram.href,mail.href]
function draft(){
 const selected=[...choices].find(b=>b.getAttribute('aria-pressed')==='true')
 const topic=selected?.textContent
 const text=encodeURIComponent(document.documentElement.lang==='ru'
  ?'Здравствуйте! Интересует разработка проекта «'+topic+'». Моя задача — '
  :'Hi! I’d like to discuss a project ('+topic+'). My goal is ')
 telegram.href=destinations[0]+(selected?'?text='+text:'')
 mail.href=destinations[1]+(selected?'?subject='+encodeURIComponent(topic)+'&body='+text:'')
}
choices.forEach(button=>button.onclick=()=>{
 const select=button.getAttribute('aria-pressed')!=='true'
 choices.forEach(b=>b.setAttribute('aria-pressed',String(select&&b===button)))
 draft()
})
document.querySelectorAll('.lang-btn').forEach(button=>button.addEventListener('click',draft))

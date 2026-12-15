(() => {
 'use strict'
 const one=(q,el=document)=>el.querySelector(q)
 const all=(q,el=document)=>[...el.querySelectorAll(q)]
 const bs=document.documentElement.lang==='bs'
 const t=(en,bo)=>bs?bo:en
 const header=one('#header'), menu=one('.hamburger'), lang=one('.lang-button'), languages=one('#lang-list')
 const navPairs=all('.nav>a').map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(entry=>entry[1])
 const mobile=matchMedia('(max-width: 880px)')
 function toggleMenu(open){
   header.classList.toggle('open',open)
   menu.setAttribute('aria-expanded',String(open))
   one('.nav').inert=mobile.matches&&!open
   one('main').inert=open
   one('footer').inert=open
 }
 function language(open){
   languages.hidden=!open
   lang.setAttribute('aria-expanded',String(open))
   if(!open)return
   all('a',languages).forEach(a=>{a.hash=location.hash})
 }
 function setHeader(){
   header.classList.toggle('solid',window.scrollY>30)
   let current=null
   for(const [a,s] of navPairs) if(s.getBoundingClientRect().top<innerHeight*.42) current=a
   for(const [a] of navPairs) {
     if(a===current) a.setAttribute('aria-current','location')
     else a.removeAttribute('aria-current')
   }
 }
 let ticking=false
 window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{setHeader();ticking=false})}},{passive:true})
 window.addEventListener('pageshow',setHeader)
 mobile.addEventListener('change',()=>toggleMenu(false))
 toggleMenu(false)
 setHeader()
 menu.addEventListener('click',()=>{toggleMenu(!header.classList.contains('open'));language(false)})
 lang.addEventListener('click',()=>language(languages.hidden))
 document.addEventListener('click',e=>{
   if(!e.target.closest('.lang-picker'))language(false)
   if(e.target.closest('nav a,.brand,.tools .btn'))toggleMenu(false)
 })
 document.addEventListener('focusin',e=>{if(!e.target.closest('.lang-picker'))language(false)})
 document.addEventListener('keydown',e=>{
   if(e.key!=='Escape')return
   if(!languages.hidden){language(false);lang.focus()}
   else if(header.classList.contains('open')){toggleMenu(false);menu.focus()}
 })

 function openPanel(id){
   const d=document.getElementById(id)
   if(!d)return
   all('dialog[open]').forEach(prev=>prev.close())
   toggleMenu(false);language(false)
   d.showModal();d.scrollTop=0
 }
 all('dialog').forEach(d=>{
   one('[data-close]',d).addEventListener('click',()=>d.close())
   d.addEventListener('click',e=>{
     if(e.target===d && !e.target.closest('.panel'))d.close()
   })
   d.addEventListener('close',()=>{if(d.id==='video')one('.player',d).replaceChildren()})
 })

 const form=one('#enquiry'),topic=one('#topic'),msg=one('textarea',form)
 function updateLinks(){
   const subject=topic.selectedOptions[0].textContent.trim()
   const greeting=t('Hello Ajla,','Zdravo Ajla,')
   const intro=t('I’d like to discuss','Zanima me')+' '+subject+'.'
   const body=[greeting,intro,msg.value.trim()].filter(Boolean).join('\n\n')
   const email=one('[data-copy]').dataset.copy
   one('#email-draft').href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
   one('#whatsapp').href='https://wa.me/38761848605?text='+encodeURIComponent(body)
 }
 form.addEventListener('input',updateLinks)
 form.addEventListener('change',updateLinks)
 form.addEventListener('submit',e=>{e.preventDefault();one('#email-draft').click()})
 function openContact(selection){
   topic.value=selection===''?'general':String(selection)
   updateLinks();openPanel('contact-window')
 }
 all('[data-contact]').forEach(b=>b.addEventListener('click',()=>openContact(b.dataset.contact)))
 const copy=one('[data-copy]')
 let copyTimer
 copy.addEventListener('click',async()=>{
   clearTimeout(copyTimer)
   const note=one('.copy-note')
   try {await navigator.clipboard.writeText(copy.dataset.copy);note.textContent=t('Copied','Kopirano')}
   catch{
     const range=document.createRange();range.selectNodeContents(one('.direct a'))
     const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range)
     note.textContent=t('Select Copy','Odaberi Kopiraj')
   }
   copyTimer=setTimeout(()=>{note.textContent=''},3500)
 })
 all('[data-watch]').forEach(a=>a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   const frame=document.createElement('iframe')
   frame.title=one('#video-heading').textContent
   frame.src='https://www.youtube-nocookie.com/embed/IZMQoEPP5Xk?autoplay=1&rel=0'
   frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
   frame.referrerPolicy='strict-origin-when-cross-origin'
   frame.allowFullscreen=true
   one('.player').replaceChildren(frame)
   openPanel('video')
 }))

 const path=one('#pathway')
 function guide(group=-1,answer=-1){
   const {quiz,services}=JSON.parse(one('#guide-data').textContent)
   path.replaceChildren()
   const add=(tag,label,cls,act)=>{
     const el=document.createElement(tag);el.textContent=label
     if(cls)el.className=cls
     if(act)el.addEventListener('click',act)
     path.append(el)
     return el
   }
   let title
   if(answer!==-1){
     const idx=quiz[group][2][answer][1],svc=services[idx]
     add('p',t('Your starting point','Tvoj prvi korak'),'step')
     title=add('h3',svc.title)
     add('p',svc.first)
     add('button',svc.action,'btn',()=>openContact(idx))
     add('button',t('Start again','Ponovi vodič'),'underlink',()=>guide())
   }else{
     add('p',t('Question ','Pitanje ')+(group<0?'1':'2')+t(' of 2',' od 2'),'step')
     title=add('h3',group<0?t('What would you like to do?','Šta želite postići?'):quiz[group][1])
     const options=group<0?quiz:quiz[group][2]
     options.forEach((item,i)=>add('button',item[0],'answer',()=>group<0?guide(i):guide(group,i)))
     if(group>=0)add('button',t('Back','Nazad'),'underlink',()=>guide())
   }
   if(one('#guide').open){title.tabIndex=-1;title.focus({preventScroll:true});one('#guide').scrollTop=0}
 }
 all('[data-open]').forEach(b=>b.addEventListener('click',()=>{
   if(b.dataset.open==='guide')guide()
   openPanel(b.dataset.open)
 }))
 all('[data-feed]').forEach(b=>b.addEventListener('click',()=>{
   all('[data-feed]').forEach(item=>{
     item.setAttribute('aria-pressed',String(b===item))
     document.getElementById(item.dataset.feed).hidden=b!==item
   })
   const heading=one('.insights h2')
   heading.innerHTML=b.dataset.feed==='press'?t('In <em>conversation.</em>','Iz <em>razgovora.</em>'):t('Free <em>resources.</em>','Besplatni <em>vodiči.</em>')
 }))
 const canvas=one('#orb')
 if(!canvas)return
 const showcase=one('.showcase')
 const tabs=all('[data-project]')
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
 let scene=0,active=false,frame=0,phase=0,last=0,outerWidth=0,outerHeight=0
 const ctx=canvas.getContext('2d')
 const colors=['236,196,163','161,199,245','214,190,244','249,184,112','159,233,201']
 function draw(){
   if(!ctx||!outerWidth||!outerHeight)return
   const w=outerWidth,h=outerHeight,r=Math.min(w,h)*.384
   ctx.clearRect(0,0,w,h)
   ctx.save()
   ctx.translate(w/2,h/2)
   ctx.lineWidth=.87
   const radius=scene===2?.4:.36
   const loops=scene+2,TAU=2*Math.PI
   for(let line=0;line<58;line++){
     const p=line/57,offset=phase+p*3.6
     ctx.beginPath()
     for(let i=0;i<=200;i++){
       const a=TAU*i/200,v=loops*a+offset,angle=a+.10*Math.sin(v+phase)
       const dist=r*(.92+.058*Math.sin(v)+.052*Math.cos(a*3-offset*1.2)+radius*(p-.5))
       const x=dist*Math.cos(angle)*(1+.035*Math.cos(v*2)),y=dist*Math.sin(angle)*.98
       if(i===0)ctx.moveTo(x,y)
       else ctx.lineTo(x,y)
     }
     ctx.closePath()
     ctx.strokeStyle='rgba('+colors[scene]+','+(.17+.46*Math.sin(Math.PI*p))+')'
     ctx.stroke()
   }
   ctx.restore()
 }
 function resizeCanvas(){
   if(!ctx)return
   const rect=canvas.getBoundingClientRect(),density=Math.min(2,devicePixelRatio||1)
   outerWidth=rect.width;outerHeight=rect.height
   canvas.width=Math.round(outerWidth*density);canvas.height=Math.round(outerHeight*density)
   ctx.setTransform(density,0,0,density,0,0)
   draw()
 }
 function animate(now){
   if(!active||motion.matches||document.hidden){frame=0;return}
   if(now-last>=40){
     phase+=Math.min(80,now-last)*.00034
     last=now;draw()
   }
   frame=requestAnimationFrame(animate)
 }
 function startArt(){
   if(active&&!motion.matches&&!document.hidden&&!frame)frame=requestAnimationFrame(animate)
 }
 new ResizeObserver(resizeCanvas).observe(canvas)
 new IntersectionObserver(entries=>{active=entries[0].isIntersecting;startArt()}).observe(canvas)
 document.addEventListener('visibilitychange',startArt)
 motion.addEventListener('change',startArt)
 function project(index){
   scene=index
   showcase.dataset.scene=String(index)
   tabs.forEach((tab,i)=>{
     tab.setAttribute('aria-pressed',String(index===i))
     document.getElementById(tab.getAttribute('aria-controls')).hidden=index!==i
   })
   const rail=one('.project-tabs')
   if(rail.scrollWidth>rail.clientWidth){
     const chosen=tabs[index],x=chosen.getBoundingClientRect().left-rail.getBoundingClientRect().left
     rail.scrollBy({left:x+(chosen.offsetWidth-rail.clientWidth)/2,behavior:motion.matches?'instant':'smooth'})
   }
   draw()
 }
 tabs.forEach((tab,i)=>{
   tab.addEventListener('click',()=>project(i))
   tab.addEventListener('keydown',e=>{
     if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
     e.preventDefault()
     const idx=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length
     project(idx);tabs[idx].focus({preventScroll:true})
   })
 })
 let startX=0,startY=0
 const slides=one('.case-slides')
 slides.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true})
 slides.addEventListener('touchend',e=>{
   const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY
   if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)project((scene+(dx<0?1:-1)+tabs.length)%tabs.length)
 },{passive:true})
})()


import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
import {getContent} from './content.mjs'

const out=fileURLToPath(new URL('../public/',import.meta.url))
const glyphs={
 play:'<path fill="currentColor" stroke="none" d="M6 4.7c0-1 1.1-1.6 1.95-1.1l12.15 7.3a1.27 1.27 0 0 1 0 2.2L7.95 20.4A1.28 1.28 0 0 1 6 19.3Z"/>',
 globe:'<circle cx="12" cy="12" r="9.75"/><ellipse cx="12" cy="12" rx="4.2" ry="9.75"/><path d="M2.25 12h19.5"/>',
 down:'<path d="m5.5 9 6.5 6.5L18.5 9"/>',
 mail:'<rect x="2.25" y="4.25" width="19.5" height="15.5" rx="3"/><path d="m3 6 8.1 6.2a1.6 1.6 0 0 0 1.8 0L21 6"/>',
 linkedin:'<path fill="currentColor" stroke="none" d="M20.5 2h-17C2.67 2 2 2.68 2 3.5v17c0 .83.67 1.5 1.5 1.5h17c.83 0 1.5-.67 1.5-1.5v-17c0-.82-.67-1.5-1.5-1.5ZM8 19H5V9.3h3v9.7ZM6.5 8a1.76 1.76 0 1 1 .1-3.52A1.76 1.76 0 0 1 6.5 8ZM19 19h-3v-4.7c0-1.1 0-2.55-1.56-2.55-1.57 0-1.81 1.22-1.81 2.47V19h-3V9.3h2.87v1.33h.04a3.2 3.2 0 0 1 2.89-1.59c3.04 0 3.57 2 3.57 4.6V19Z"/>',
 instagram:'<rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5" stroke-width="1.9"/><circle cx="12" cy="12" r="4.25" stroke-width="1.9"/><circle cx="17.6" cy="6.6" r=".55" fill="currentColor"/>',
 menu:'<path d="M2 9h20M2 15h20"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
 calendar:'<rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M7.5 2v5m9-5v5M3 10h18M8 14.5h1"/>',
 message:'<path d="M20.5 11.5a8.8 8.8 0 0 1-9 8.75 9.9 9.9 0 0 1-4.4-1l-4.7 1.2L4 16a8.4 8.4 0 0 1-1.15-4.5A8.73 8.73 0 0 1 11.5 3a8.79 8.79 0 0 1 9 8.5Z"/><path d="M8 11.75h.5M11.5 11.75h.5M15 11.75h.5" stroke-width="2"/>'
}
const icon=key=>`<svg class="icon icon-${key}" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">${glyphs[key]}</svg>`
const art=()=>`<svg class="threads" viewBox="0 0 1500 810" preserveAspectRatio="none" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="silk"><stop stop-color="#fff" stop-opacity=".22"/><stop offset=".32" stop-color="#fff" stop-opacity=".76"/><stop offset=".54" stop-color="#fff" stop-opacity=".72"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset=".875" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".72"/></linearGradient></defs>
<g stroke="url(#silk)" stroke-width="1">
${Array.from({length:31},(_,i)=>{
 const a=i/30
 return `<path d="M-10 ${580+a*148} C245 ${620+a*260} 419 ${1000-a*170} 720 ${556+a*129} S1080 ${735-a*140} 1240 ${672-a*45} Q1370 ${634-a*133} 1520 ${375+a*210}"/>`
}).join('')}
</g></svg>`
const logos=[['bloomberg.webp','Bloomberg Adria'],['unece.png','UNECE'],['mindstone.png','Mindstone'],['fortnum.png','Fortnum & Mason'],['htec.png','HTEC'],['amnesty.png','Amnesty International']]
const mail='ajlakarajko@gmail.com'
const social=`<div class="socials">
<a href="https://www.linkedin.com/in/ajlakarajko/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icon('linkedin')}</a><a href="https://www.instagram.com/ajlakarajko/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${icon('instagram')}</a><a href="mailto:${mail}" aria-label="Email">${icon('mail')}</a>
</div>`
for(const lang of ['en','bs']){
 const bs=lang==='bs',t=(en,bo)=>bs?bo:en,page=(name='',b=bs)=> (name?name+(b?'-bs':''):(b?'bs':'index'))+'.html'
 const {services,projects,stories,resources,community,quiz}=getContent(t)
 const talk=t('Let’s talk','Kontakt')
 const nav=[['services',t('Services','Usluge')],['work',t('Case studies','Projekti')],['about',t('About','O meni')],['insights',t('Insights','Mediji')]]
 const home=page()
 const header=(slug='')=>`<a class="skip" href="#main">${t('Skip to content','Pređi na sadržaj')}</a>
 <header class="site-head" id="header">
 <div class="head-wrap">
 <a class="brand" href="${slug?home:'#top'}" aria-label="Ajla Karajko · ${t('Home','Početna')}"><img src="media/ak.svg" width="60" height="43" alt="AK"></a>
 <nav class="nav" id="main-nav" aria-label="${t('Main navigation','Glavni meni')}">${nav.map(([id,name])=>`<a href="${slug?home:''}#${id}">${name}</a>`).join('')}<div class="menu-social">${social}</div></nav>
 <div class="tools">
 <div class="lang-picker"><button class="lang-button" type="button" aria-label="${t('Language, English','Jezik, bosanski')}" aria-controls="lang-list" aria-expanded="false">${icon('globe')}${lang.toUpperCase()}${icon('down')}</button>
 <div class="lang-list" id="lang-list" hidden>${['en','bs'].map(l=>`<a lang="${l}" hreflang="${l}" href="${page(slug,l==='bs')}" ${lang===l?'aria-current="true"':''}>${l==='en'?'English':'Bosanski'}${lang===l?icon('check'):''}</a>`).join('')}</div></div>
 <button type="button" class="btn compact" data-contact>${talk}</button>
 <button type="button" class="hamburger" aria-label="${t('Menu','Meni')}" aria-expanded="false" aria-controls="main-nav">${icon('menu')}${icon('close')}</button>
 </div></div></header>`
 const meta=(title,description,slug='')=>`<!doctype html>
<html lang="${lang}">
<head>
 <meta charset="utf-8">
 <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
 <title>${title}</title>
 <meta name="description" content="${description}">
 <meta name="author" content="Ajla Karajko">
 <meta name="theme-color" content="#eeedea">
 <meta property="og:title" content="${title}">
 <meta property="og:description" content="${description}">
 <meta property="og:type" content="website">
 <meta property="og:image" content="media/ajla-karajko.jpg">
 <link rel="alternate" hreflang="en" href="${page(slug,false)}">
 <link rel="alternate" hreflang="bs" href="${page(slug,true)}">
 <link rel="icon" href="media/ak.svg" type="image/svg+xml">
 <link rel="preload" as="font" href="fonts/inter-normal-latin-400.woff2" type="font/woff2" crossorigin>
 <link rel="stylesheet" href="fonts.css">
 <link rel="stylesheet" href="site.css">
 <script defer src="site.js"></script>
</head>
<body id="top" class="${slug?'inner':'home'}">${header(slug)}`
 const hero=`<section class="hero" aria-labelledby="name">
 <div class="hero-visual"><img src="media/ajla-karajko.jpg" alt="Ajla Karajko" width="1796" height="1472" fetchpriority="high"></div>
 ${art()}
 <div class="hero-inner wrap">
 <div class="hero-copy">
 <p class="kicker">${t('AI strategy & automation consultant','Konsultantica za AI i automatizaciju')}</p>
 <h1 id="name">Ajla <em>Karajko</em></h1>
 <p class="hero-desc">${t('I help businesses automate routine work and train their teams to use AI with confidence.','Pomažem kompanijama uvesti AI u svakodnevni rad, od automatizacije zadataka do obuke timova.')}</p>
 <div class="hero-actions">
 <a href="#services" class="btn">${t('Explore services','Istraži usluge')}</a>
 <a href="https://www.youtube.com/watch?v=IZMQoEPP5Xk" class="watch" data-watch><span class="play">${icon('play')}</span>${t('Watch video','Pogledaj video')}</a>
 </div></div>
 <a href="#partners" class="scroll-link"><span class="mouse" aria-hidden="true"></span>${t('Scroll to explore','Istraži dalje')}</a>
 <img src="media/signature.png" alt="" class="signature" width="1844" height="1250">
 </div></section>
 <section class="partners" id="partners" aria-label="${t('Selected clients and partners','Odabrani klijenti i partneri')}">
 <div class="partner-inner wrap"><p>${t('Clients &amp; partners','Klijenti i partneri')}</p>
 <div class="logos">${logos.map(([url,title])=>`<img class="partner-${url.split('.')[0]}" src="media/${url}" alt="${title}">`).join('')}</div></div></section>`

 const more=t('Read case study','Pogledaj projekat')
 const servicesPanel=`<section class="section wrap services" id="services">
 <div class="services-heading"><p class="kicker">${t('Services','Usluge')}</p>
 <h2>${t('How I can <em>help.</em>','Kako mogu <em>pomoći.</em>')}</h2>
 <div class="services-photo"><img src="media/ajla-speaking.jpg" width="1280" height="1600" alt="${t('Ajla Karajko speaking at a table','Ajla Karajko za stolom tokom razgovora')}" loading="lazy"></div></div>
 <div class="service-column">
 <div class="service-list">${services.map((s,i)=>`<details class="service" name="service" id="service-${i}" ${!i?'open':''}><summary>${s.title}<span class="plus">${icon('plus')}</span></summary>
 <div class="service-content"><p>${s.copy}</p><button class="underlink" data-contact="${i}">${s.action}</button></div></details>`).join('')}</div>
 <div class="find"><span>${t('Not sure where to start?','Odakle početi?')}</span><button class="btn compact ghost" data-open="guide">${t('Find my service','Pronađi uslugu')}</button></div>
 </div></section>`
 const work=`<section class="work section" id="work">
 <div class="wrap"><div class="section-title">
 <div><p class="kicker">${t('Case studies','Studije slučaja')}</p>
 <h2>${t('Selected <em>work.</em>','Odabrani <em>projekti.</em>')}</h2></div>
 <div class="work-status" aria-hidden="true"><span class="work-total">${projects.length} ${t('projects','projekata')}</span></div></div>
 <div class="showcase" data-scene="0">
 <div class="project-tabs" role="group" aria-label="${t('Choose a project','Odaberi projekat')}">${projects.map((p,i)=>`<button data-project="${i}" aria-pressed="${i===0}" aria-controls="show-${i}">${['WMS','Rekontiva','Prolific','BH Log','Monad Lead'][i]}</button>`).join('')}</div>
 <div class="case-art" aria-hidden="true"><canvas id="orb"></canvas></div>
 <div class="case-slides" aria-live="polite">${projects.map((p,i)=>`<article class="case-slide" id="show-${i}" ${i?'hidden':''}>
 <div class="case-info">
 <p class="case-tag">${p.label}</p>
 <h3>${p.title}</h3>
 <p>${p.intro}</p>
 <a class="btn light" href="${page(p.id)}">${more}</a>
 </div>
 <div class="case-metric"><strong>${p.metric}</strong><span>${p.unit}</span></div>
 </article>`).join('')}</div>
 </div></div></section>`
 const aboutText=`<p>${t('I started my first business at fourteen. A decade in sales, marketing and business development taught me to ask a simple question before introducing a new tool. What would it change for the person doing the work?','Prvi posao pokrenula sam sa četrnaest godina. Nakon deset godina rada u prodaji, marketingu i razvoju poslovanja, prije uvođenja novog alata uvijek pitam šta će se promijeniti za osobu koja ga koristi.')}</p>
 <p>${t('I studied economics and international business at Columbia University and Copenhagen Business School. Today I work directly with founders and their teams to bring AI into everyday operations.','Studirala sam ekonomiju i međunarodno poslovanje na Univerzitetu Columbia i Copenhagen Business School. Danas s osnivačima kompanija i njihovim timovima uvodim AI u svakodnevni rad.')}</p>`
 const about=`<section id="about" class="section about wrap">
 <div class="about-copy"><p class="kicker">${t('About me','O meni')}</p>
 <h2>${t('I’m <em>Ajla.</em>','Ja sam <em>Ajla.</em>')}</h2>${aboutText}
 <a class="underlink" href="${page('about')}">${t('More about me','Više o meni')}</a>
 </div>
 <div class="about-photo"><img src="media/ajla-profile.jpg" loading="lazy" alt="Ajla Karajko" width="898" height="1600"></div>
 </section>`
 const stats=`<dl class="stats wrap">${[['10+',t('Years in business','Godina u poslovanju')],['200+',t('Businesses advised','Kompanija koje sam savjetovala')],['50+',t('Speaking engagements','Javnih nastupa')],['10',t('Countries I’ve spoken in','Zemalja u kojima sam predavala')]].map(([number,label])=>`<div><dt>${label}</dt><dd>${number}</dd></div>`).join('')}</dl>`
 const list=(arr)=>arr.map(([source,headline,url,type],i)=>`<a class="story" href="${url}" target="_blank" rel="noopener noreferrer" ${url.includes('IZMQoE')?'data-watch':''}><div class="story-source">${source}</div><h3>${headline}</h3><span class="story-type">${type}</span></a>`).join('')
 const insights=`<section class="insights section wrap" id="insights">
 <div class="section-title">
 <div><p class="kicker">${t('Insights','Mediji i edukacija')}</p><h2>${t('In <em>conversation.</em>','Iz <em>razgovora.</em>')}</h2></div>
 <div class="switch" role="group" aria-label="${t('Content','Sadržaj')}">
 <button data-feed="press" aria-pressed="true" aria-controls="press">${t('In the media','U medijima')}</button>
 <button data-feed="resources" aria-pressed="false" aria-controls="resources">${t('Free resources','Besplatni vodiči')}</button></div></div>
 <div id="press" class="feed"><div class="news-feature">
 <a class="media-link" href="${stories[0][2]}" target="_blank" rel="noopener noreferrer" aria-label="${stories[0][1]}"><img src="media/forbes.webp" alt="Ajla Karajko · Forbes BiH" width="1920" height="1264" loading="lazy"><span class="play">${icon('play')}</span></a>
 <div><p class="story-source">Forbes BiH · ${stories[0][3]}</p><h3>${stories[0][1]}</h3><a class="underlink" href="${stories[0][2]}" target="_blank" rel="noopener noreferrer">${t('Watch on Forbes BiH','Pogledaj na Forbes BiH')}</a></div>
 </div>${list(stories.slice(1))}</div>
 <div id="resources" class="feed" hidden>${list(resources)}<a class="underlink" href="https://ajlakarajko.com/free-resources" target="_blank" rel="noopener noreferrer">${t('Browse all resources','Svi edukativni materijali')}</a></div>
 </section>`
 const footer=`<footer class="footer" id="contact">
 <div class="wrap">
 <div class="footer-cta"><p class="kicker">${t('Contact','Kontakt')}</p>
 <h2>${t('Let’s <em>talk.</em>','Razgovarajmo<em>.</em>')}</h2>
 <div class="footer-actions"><button class="btn" data-contact>${t('Start a conversation','Pošalji upit')}</button><a href="mailto:${mail}">${mail}</a></div>
 </div><div class="footer-bottom"><a aria-label="${t('Home','Početna')}" href="${home}"><img src="media/ak.svg" width="48" height="35" alt="AK"></a>
 <span>© 2026 Ajla Karajko</span>
 <button class="footer-info" data-open="credits">${t('Privacy & credits','Privatnost i izvori')}</button>
 ${social}</div>
 </div></footer>`
 const close=`<button type="button" data-close class="close" aria-label="${t('Close','Zatvori')}">${icon('close')}</button>`
 const dialog=(id,title,body)=>`<dialog id="${id}" aria-labelledby="${id}-heading"><div class="panel">${close}<h2 id="${id}-heading">${title}</h2>${body}</div></dialog>`
 const contact=dialog('contact-window',t('Let’s <em>talk.</em>','Razgovarajmo<em>.</em>'),`
 <div class="direct"><a href="mailto:${mail}">${mail}</a><button class="copy" data-copy="${mail}" aria-label="${t("Copy email address","Kopiraj e-mail adresu")}">${icon('copy')}</button>
 <span role="status" class="copy-note"></span></div>
 <form id="enquiry">
 <label>${t('I’m interested in','Zanima me')}
 <span class="choice"><select id="topic" name="topic"><option value="general">${t('An introductory call','Uvodni razgovor')}</option>${services.map((s,i)=>`<option value="${i}">${s.title}</option>`).join('')}<option value="partnership">${t('Partnerships & media','Partnerstva i mediji')}</option></select>${icon('down')}</span></label>
 <label>${t('Message','Poruka')}<textarea rows="4" name="message" maxlength="1000" placeholder="${t('What would you like to work on?','Na čemu želite raditi?')}"></textarea></label>
 <div class="send-options">
 <a class="btn" id="email-draft" href="mailto:${mail}">${icon('mail')}${t('Open email','Otvori e-mail')}</a>
 <a class="btn ghost" id="whatsapp" href="https://wa.me/38761848605" target="_blank" rel="noopener noreferrer">${icon('message')}WhatsApp</a>
 </div>
 <p class="fine">${t('Your message opens as a draft. You can review and send it in your chosen app.','Poruka će se otvoriti kao nacrt. Pregledajte je i pošaljite u odabranoj aplikaciji.')}</p>
 </form>`)
 const helper=dialog('guide',t('Find your <em>starting point.</em>','Pronađi <em>prvi korak.</em>'),`<div id="pathway" aria-live="polite"></div>
 <script id="guide-data" type="application/json">${JSON.stringify({quiz,services})}</script>`)
 const player=dialog('video',t('AI for small businesses','AI za mala preduzeća'),`<div class="player"></div>
 <div class="video-caption"><span>${t('Ajla Karajko · In Bosnian','Ajla Karajko · Na bosanskom jeziku')}</span><a class="underlink" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=IZMQoEPP5Xk">${t('Open on YouTube','Otvori na YouTubeu')}</a></div>`)
 const credits=dialog('credits',t('Privacy & <em>credits.</em>','Privatnost i <em>izvori.</em>'),`<div class="credit-text">
 <p>${t('This site does not use analytics or save your contact form. Opening a draft passes your text to your email app or WhatsApp. Video playback uses the YouTube player. External services have their own privacy policies.','Ova stranica ne koristi analitiku i ne čuva podatke iz obrasca. Kada otvorite nacrt, tekst se prenosi u e-mail aplikaciju ili WhatsApp. Za prikaz videa koristi se YouTube. Vanjske usluge imaju svoja pravila privatnosti.')}</p>
 <h3>${t('Photography','Fotografije')}</h3>
 <p>${t('Portraits from Ajla Karajko’s personal archive, published by','Portreti iz lične arhive Ajle Karajko, objavljeni na portalu')} <a href="${stories[3][2]}" target="_blank" rel="noopener noreferrer">Forbes BiH</a>.</p>
 <h3>${t('Projects & imagery','Projekti i vizuali')}</h3>
 <p>${t('Project results, partner names and project visuals are from','Rezultati projekata, imena partnera i vizuali preuzeti su sa stranice')} <a href="https://ajlakarajko.com" target="_blank" rel="noopener noreferrer">ajlakarajko.com</a>. ${t('All trademarks belong to their respective owners.','Svi zaštitni znakovi pripadaju njihovim vlasnicima.')}</p></div>`)
 const end=footer+contact+credits+`</body></html>`
 const save=(slug,title,description,content)=>writeFileSync(join(out,page(slug)),meta(title,description,slug)+'<main id="main">'+content+'</main>'+end)
 save('',t('Ajla Karajko — AI Strategy & Automation Consultant','Ajla Karajko — AI strategija i automatizacija'),t('Strategy, automation and practical AI training for founders and their teams. Explore Ajla Karajko’s work and discuss your next project.','Strategija, automatizacija i praktične AI edukacije za kompanije. Upoznajte rad Ajle Karajko i dogovorite razgovor o svom projektu.'),hero+servicesPanel+work+about+stats+insights+helper+player)

 for(const [i,p] of projects.entries()){
  const next=projects[(i+1)%projects.length]
  const headings=t(['The challenge','What we built','The result'],['Izazov','Šta smo napravili','Rezultat'])
  save(p.id,p.name+' — Ajla Karajko',p.intro,`<article class="detail-page wrap">
   <div class="crumb"><a class="underlink" href="${home}#work">${t('All projects','Svi projekti')}</a><span>/</span>${p.name}</div>
   <div class="detail-heading"><p class="kicker">${p.label}</p><h1>${p.title}</h1></div>
   <div class="detail-lead"><p>${p.intro}</p><div class="result"><strong>${p.metric}</strong><span>${p.unit}</span></div></div>
   <div class="project-image"><img src="media/${p.image}" alt="${t('Project overview','Pregled projekta')} · ${p.name}"></div>
   <div class="narrative">${p.story.map((paragraph,k)=>`<section><h2>${headings[k]}</h2><p>${paragraph}</p></section>`).join('')}</div>
   <div class="narrative-actions"><button class="btn" data-contact="1">${t('Discuss a similar project','Razgovarajmo o sličnom projektu')}</button>
   <a class="underlink" href="https://ajlakarajko.com/case-studies/${p.slug}" target="_blank" rel="noopener noreferrer">${t('Original case study','Izvorna studija slučaja')}</a></div>
   <a class="next-case" href="${page(next.id)}"><span class="kicker">${t('Next project','Sljedeći projekat')}</span><span>${next.name}</span></a>
  </article>`)
 }
 const education=[
 ['Columbia University',t('Master’s degree in International Finance and Economic Policy at the School of International and Public Affairs.','Magistarski studij međunarodnih finansija i ekonomske politike na School of International and Public Affairs.')],
 ['Barnard College, Columbia University',t('Economics, with a minor in Italian.','Studij ekonomije uz sporedni smjer italijanskog jezika.')],
 ['Copenhagen Business School',t('International business.','Međunarodno poslovanje.')]]
 save('about',t('About Ajla Karajko','O Ajli Karajko'),t('Ajla Karajko’s background, education and community projects.','Obrazovanje, karijera i društveni projekti Ajle Karajko.'),`
 <div class="bio-page wrap">
 <div class="crumb"><a class="underlink" href="${home}#about">${t('Home','Početna')}</a><span>/</span>${t('About','O meni')}</div>
 <section class="bio-hero"><div><p class="kicker">${t('My story','Moja priča')}</p><h1>Ajla <em>Karajko</em></h1>${aboutText}
 <p>${t('My work takes me from a warehouse floor to a lecture hall. I’ve spoken at more than 50 events in ten countries, often about who stays responsible for a decision when software does part of the work.','Posao me vodi od skladišta do predavaonica. Govorila sam na više od 50 događaja u deset zemalja, često o tome ko preuzima odgovornost za odluke kada softver obavlja dio posla.')}</p>
 <button class="btn" data-contact="5">${services[5].action}</button>
 </div><img src="media/ajla-studio.jpg" width="898" height="1600" alt="Ajla Karajko"></section>
 <section class="bio-list"><h2>${t('Education','Obrazovanje')}</h2>${education.map(([name,text])=>`<div><h3>${name}</h3><p>${text}</p></div>`).join('')}</section>
 <section class="bio-list"><h2>${t('Community <em>projects.</em>','Projekti u <em>zajednici.</em>')}</h2>${community.map(([name,desc,url])=>`<div><h3><a href="${url}" target="_blank" rel="noopener noreferrer" class="underlink">${name}</a></h3><p>${desc}</p></div>`).join('')}</section>
 <a href="${home}#insights" class="btn ghost">${t('Interviews & resources','Intervjui i vodiči')}</a></div>`)
}

export function getContent(t){
 const services=[
  {
   title:t("AI strategy","AI strategija"),
   copy:t("We look at where your team loses time, compare the cost of automating each task and pick a first project with a result you can measure.","Zajedno provjeravamo gdje tim gubi vrijeme, koliko bi automatizacija koštala i koji prvi projekat može dati mjerljiv rezultat."),
   action:t("Plan a project","Isplanirajmo projekat"),
   first:t("List three recurring tasks. For one week, record how often someone does each one and how long it takes. Start with the task that takes the most time and is easiest to check.","Odaberi tri zadatka koja se ponavljaju. Sedam dana bilježi koliko često ih tim radi i koliko traju. Kreni od onoga koji uzima najviše vremena, a čiji se rezultat lako provjerava.")
  },
  {
   title:t("Automation & AI products","Automatizacija i AI alati"),
   copy:t("My team and I build software around the way your business runs. That can mean a portal for clients, an agent that flags unusual activity or a system that tracks stock across warehouses.","S timom razvijam softver prema načinu na koji vaša kompanija radi. To može biti portal za klijente, AI agent koji prepoznaje odstupanja u podacima ili sistem za praćenje zaliha."),
   action:t("Discuss a workflow","Razgovarajmo o procesu"),
   first:t("Choose one document or request that moves between two people. Mark the fields they copy by hand, then decide who should review them before the next step.","Odaberi jedan dokument ili zahtjev koji ide od jedne do druge osobe. Označi polja koja ručno prepisuju i odredi ko treba provjeriti rezultat prije sljedećeg koraka.")
  },
  {
   title:t("Team training","Edukacija timova"),
   copy:t("In four practical sessions your team works through tasks from its own week. We test prompts, compare outputs and agree on what a person needs to verify.","Kroz četiri praktične radionice tim radi na vlastitim zadacima. Testiramo upute za AI, upoređujemo rezultate i dogovaramo šta obavezno mora provjeriti osoba iz tima."),
   action:t("Plan a workshop","Dogovorimo radionicu"),
   first:t("Bring a familiar task, such as drafting a weekly update, and one good example. Ask two people to try it with AI and compare the changes they had to make.","Pripremi čest zadatak, recimo sedmični izvještaj, i jedan dobar primjer. Neka ga dvije osobe urade uz AI, a zatim uporedite šta su morale ispraviti.")
  },
  {
   title:t("Business development & sales","Razvoj poslovanja i prodaja"),
   copy:t("We follow a sale from the first conversation to the signed agreement. I help you sharpen the offer, find the right customers and fix the places where follow-ups get missed.","Pratimo prodaju od prvog razgovora do potpisanog ugovora. Pomažem vam da precizirate ponudu, dođete do pravih kupaca i na vrijeme odgovorite na svaki upit."),
   action:t("Review my sales process","Pogledajmo prodajni proces"),
   first:t("Take the last ten enquiries. Count how many received a follow-up and check where a promising conversation stopped. That is a good place to test a change.","Pregledaj posljednjih deset upita. Provjeri koliko ih je dobilo odgovor i gdje je obećavajući razgovor prestao. Tu vrijedi testirati prvu promjenu.")
  },
  {
   title:t("Leadership mentoring","Mentorstvo za rukovodioce"),
   copy:t("Over eight weeks of one-to-one sessions, we work through AI decisions on your desk, from choosing a pilot to deciding who is accountable for the outcome.","Tokom osam sedmica individualnog rada rješavamo odluke koje već čekaju na vašem stolu, od izbora pilot-projekta do odgovornosti za njegov rezultat."),
   action:t("Ask about mentoring","Pitaj za mentorstvo"),
   first:t("Bring one AI proposal to the next leadership meeting. Name the decision owner, the person checking the work and the result that would justify a wider rollout.","Na sljedeći sastanak donesi prijedlog jednog AI projekta. Imenuj osobu koja odlučuje, osobu koja provjerava rad i definiši rezultat koji bi opravdao širu primjenu.")
  },
  {
   title:t("Keynotes & panels","Predavanja i paneli"),
   copy:t("I speak about AI adoption, governance and the changing nature of work. I build each talk around a decision the audience is facing and examples from their industry.","Govorim o primjeni AI-ja, pravilima njegove upotrebe i promjenama u svijetu rada. Svako predavanje gradim oko odluke s kojom se publika susreće i primjera iz njihove industrije."),
   action:t("Invite me to speak","Pošalji poziv za nastup"),
   first:t("Start with the audience. Which decision about AI will they have to make after the event? Include that question, the date, the location and the format in your invitation.","Kreni od publike. Koju će odluku o AI-ju trebati donijeti nakon događaja? U poziv uključi to pitanje, datum, mjesto i format nastupa.")
  }
 ]
 const quiz=[
  [t("Improve how we work","Unaprijediti način rada"),t("Where do you lose the most time?","Gdje najviše gubite vrijeme?"),[[t("Choosing which tasks to automate","U izboru zadataka za automatizaciju"),0],[t("Moving information between tools","U prenošenju podataka između alata"),1],[t("Finding and following up with customers","U traženju kupaca i praćenju upita"),3]]],
  [t("Build AI skills","Usavršiti AI vještine"),t("Who needs support?","Kome treba podrška?"),[[t("A team with shared tasks","Timu sa zajedničkim zadacima"),2],[t("A leader making decisions about AI","Osobi koja odlučuje o primjeni AI-ja"),4]]],
  [t("Organise an event","Organizovati događaj"),t("What kind of event?","Kakav događaj pripremate?"),[[t("A keynote or panel discussion","Predavanje ili panel"),5],[t("A hands-on workshop","Praktičnu radionicu"),2]]]
 ]
 const projects=[
 {
  id:'warehouse',label:t('Logistics','Logistika'),name:t('Warehouse management','Upravljanje zalihama'),image:'warehouses.webp',slug:'wms-16-country-rollout',metric:t('99.4%','99,4%'),unit:t('inventory accuracy','tačnost evidencije zaliha'),
  title:t('One view of stock across 12 countries.','Jedinstven pregled zaliha u 12 zemalja.'),
  intro:t('Twelve warehouses now use the same system to track more than 10,000 product lines.','Dvanaest skladišta sada prati više od 10.000 artikala u istom sistemu.'),
  story:[
  t('Each warehouse had its own way of counting stock. A basic question about what was available and where could set off a chain of calls and spreadsheets.','Svako skladište je imalo vlastiti način evidencije robe. Za običnu provjeru raspoloživosti artikla bilo je potrebno više poziva i pregleda tabela.'),
  t('We mapped how each location receives, stores and picks goods. My team brought those steps into one system, linked the locations and trained the people who use it every day.','Dokumentovali smo kako svaka lokacija prima, skladišti i priprema robu za isporuku. Tim je povezao lokacije u jedan sistem i obučio ljude koji ga svakodnevno koriste.'),
  t('The rollout took six weeks. Inventory accuracy rose from 81% to 99.4%, and errors when picking orders fell by 91%.','Uvođenje sistema trajalo je šest sedmica. Tačnost evidencije porasla je s 81% na 99,4%, a broj grešaka pri pripremi narudžbi pao je za 91%.')]
 },
 {
  id:'rekontiva',label:t('Accounting','Računovodstvo'),name:'Rekontiva',image:'rekontiva.png',slug:'rekontiva-client-platform',metric:'8',unit:t('connected modules','povezanih modula'),
  title:t('A simpler way to collect client documents.','Jednostavnije prikupljanje dokumentacije.'),
  intro:t('One workspace for the accountants and clients who used to chase files across email, paper and chat.','Računovođe i klijenti na istom mjestu prate dokumente koje su ranije tražili u e-mailovima, papirima i porukama.'),
  story:[
  t('Rekontiva originally asked for a document archive. The biggest delay came earlier, while accountants were working out what clients had sent and what was missing.','Rekontiva je prvo tražila digitalnu arhivu. Najviše vremena računovođe su gubile prije arhiviranja, provjeravajući šta su klijenti dostavili i šta nedostaje.'),
  t('We built a client portal and a dashboard for the accounting team. A request stays visible to both sides until the document arrives. AI reads bank statements and suggests entries for a person to check.','Izradili smo portal za klijente i kontrolnu ploču za računovođe. Obje strane vide zahtjev dok dokument ne stigne. AI čita bankovne izvode i predlaže stavke koje osoba zatim provjerava.'),
  t('Eight modules cover requests, reminders, files and review. The accountant keeps the final say on every AI suggestion.','Osam modula povezuje zahtjeve, podsjetnike, arhivu i provjere. Računovođa donosi konačnu odluku o svakom prijedlogu AI-ja.')]
 },
 {
  id:'prolific',label:t('Financial services','Finansijske usluge'),name:'Prolific Wealth Management',image:'prolific.png',slug:'prolific-doctor-data-automation',metric:t('5,000+','5.000+'),unit:t('personalised emails per month','personalizovanih e-mailova mjesečno'),
  title:t('More time for sales conversations.','Više vremena za razgovore s klijentima.'),
  intro:t('A daily research process that gives the sales team verified contact details without hours of copying and pasting.','Svakodnevna provjera kontakata koja prodajnom timu štedi sate ručnog unosa podataka.'),
  story:[
  t('The team was finding and organising professional contacts by hand. Inconsistent formats and duplicate records kept their monthly reach to a few hundred people.','Tim je ručno pronalazio i uređivao poslovne kontakte. Zbog različitih formata i duplih zapisa mjesečno su mogli kontaktirati tek nekoliko stotina osoba.'),
  t('We connected contact research, validation and enrichment. The system now checks new records daily and prepares personalised messages.','Povezali smo pronalaženje, provjeru i dopunu podataka o kontaktima. Sistem svaki dan provjerava nove zapise i priprema personalizovane poruke.'),
  t('With manual data entry removed, the team can now handle more than 5,000 personalised outreach emails a month.','Nakon automatizacije unosa podataka tim sada može poslati više od 5.000 personalizovanih e-mailova mjesečno.')]
 },
 {
  id:'bh-log',label:t('Wholesale','Veleprodaja'),name:'BH Log',image:'bhlog.webp',slug:'bhlog-wholesale-crm',metric:'2',unit:t('portals sharing one catalogue','portala s jednim katalogom'),
  title:t('From a custom price to a paid invoice.','Od posebne cijene do plaćenog računa.'),
  intro:t('One wholesale platform connects staff and business customers from ordering through payment.','Jedna platforma povezuje zaposlenike i poslovne kupce od narudžbe do plaćanja.'),
  story:[
  t('Each partner had different prices, discounts and shipping addresses. Keeping those details separate from orders made it hard to see what a customer actually owed.','Svaki partner je imao različite cijene, popuste i adrese dostave. Zbog odvojenih evidencija bilo je teško utvrditi tačan iznos za naplatu.'),
  t('We built two views of the same catalogue. Staff manage prices, orders and invoices. Partners see the terms that apply to them and follow the progress of each order.','Razvili smo dva prikaza istog kataloga. Zaposlenici upravljaju cijenama, narudžbama i računima. Partneri vide svoje uslove i prate svaku narudžbu.'),
  t('The company took delivery of all ten development phases. Staff and partners now work from the same order history.','Kompaniji je predano svih deset faza projekta. Zaposlenici i partneri sada koriste isti pregled narudžbi.')]
 },
 {
  id:'monad',label:t('Analytics','Analitika'),name:'Monad Lead',image:'monad.webp',slug:'logistics-ai-roadmap',metric:'24/7',unit:t('performance monitoring','praćenje rezultata'),
  title:t('An AI analyst that spots quiet changes.','AI analitičar koji prepoznaje male promjene.'),
  intro:t('Continuous monitoring helps a high-volume platform catch a drop in performance while there is still time to act.','Kontinuirano praćenje pomaže platformi s velikim prometom da na vrijeme uoči pad rezultata.'),
  story:[
  t('With thousands of leads coming in daily, a slow decline in conversion could go unnoticed for days. The team had the data, but checking every partner by hand took too long.','Uz hiljade upita dnevno, postepen pad konverzije mogao je proći neopaženo danima. Tim je imao podatke, ali nije stizao ručno provjeriti svakog partnera.'),
  t('We connected an AI agent to the existing analytics database. It checks activity, flags anomalies in Slack and opens a ticket so someone can investigate.','Povezali smo AI agenta s postojećom bazom. On prati aktivnosti, prijavljuje odstupanja u Slacku i otvara zadatak za dalju provjeru.'),
  t('The agent ran continuously for ten days without an error during the reported test. Staff could follow each alert from detection to resolution.','Tokom desetodnevnog testa agent je radio bez greške. Tim je mogao pratiti svaku prijavu od prvog upozorenja do rješenja.')]
 }]

 const stories=[
  ['Forbes BiH',t('AI agents are here. Are we ready?','AI agenti dolaze. Jesmo li spremni?'),'https://forbes.n1info.ba/biznis/video-forbes-magazin-ai-agenti-dolaze-jesmo-li-spremni-za-njih/',t('TV interview','TV intervju')],
  ['Kultura poslovanja',t('Who makes the decisions when AI does the work?','Ko odlučuje kada AI radi?'),'https://www.kulturaposlovanja.ba/ajla-karajko-ai-strategija-intervju-kultura-poslovanja',t('Interview','Intervju')],
  ['Bloomberg Adria',t('What businesses miss when they wait to adopt AI','Šta kompanije propuštaju dok čekaju s primjenom AI-ja'),'https://ba.bloombergadria.com/tehnologija/ai/76796/ajla-karajko-ai-nije-prijetnja-nego-propustena-sansa/news',t('Interview','Intervju')],
  ['Forbes BiH',t('From a first business at 14 to advising small companies','Od prvog posla sa 14 godina do rada s malim preduzećima'),'https://forbes.n1info.ba/biznis/sa-14-je-pokrenula-prvi-posao-a-danas-pomaze-malim-i-srednjim-preduzecima-kako-da-uz-ai-unaprijede-poslovanje/',t('Profile','Profil')]
 ]
 const resources=[
  [t('Video','Video'),t('How to start using AI on a small budget','Kako početi koristiti AI s malim budžetom'),'https://www.youtube.com/watch?v=IZMQoEPP5Xk','YouTube'],
  [t('Guide','Vodič'),t('A practical workday with ChatGPT','Kako koristiti ChatGPT tokom radnog dana'),'https://ajlakarajko.com/free-resources/chatgpt-workday','ChatGPT'],
  [t('Glossary','Rječnik'),t('Twelve AI terms in plain language','Dvanaest AI pojmova jednostavnim jezikom'),'https://ajlakarajko.com/free-resources/12-ai-terms-2026',t('Basics','Osnove')],
  [t('Courses','Kursevi'),t('A collection of free Harvard AI lectures','Izbor besplatnih predavanja s Harvarda o AI-ju'),'https://ajlakarajko.com/free-resources/harvard-ai-lectures','Harvard']
 ]
 const community=[
  ['RoboznAlac',t('Three workbooks help children experiment with AI and question what it tells them.','Kroz tri radne sveske djeca istražuju AI i uče kako provjeriti odgovore koje dobiju.'),'https://ajlakarajko.com/roboznalac'],
  ['Science in the Pub',t('Researchers take science out of the lecture hall for open conversations with the public.','Naučnici izlaze iz predavaonica i razgovaraju s publikom u neformalnom okruženju.'),'https://ajlakarajko.com/science-in-the-pub'],
  ['Mali Programer',t('I help young programmers from Travnik fund their travel to international competitions.','Pomažem mladim programerima iz Travnika da prikupe sredstva za odlazak na međunarodna takmičenja.'),'https://www.maliprogramer.ba/']
 ]
 return {services,projects,quiz,stories,resources,community}
}

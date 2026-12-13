'use strict';

// The lesson is a separate topic so that earlier course progress and question IDs stay valid.
const FENCE_TOPIC = {id:'staketering',short:'Staketering & GTF'};
const TOPICS = [...MODULES, FENCE_TOPIC];
const STUDY_LINKS = {
  gtf:'https://www.diva-portal.org/smash/get/diva2%3A1613633/FULLTEXT01.pdf#page=13',
  prop:'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/andringar-i-polislagen-m-m_gk03175/html/',
  jo:'https://www.jo.se/app/uploads/resolve_pdfs/827871_597-2009.pdf#page=9',
  sou:'https://www.regeringen.se/contentassets/de4c4664df53453587b92b9aaee08993/skyddet-for-samhallsviktig-verksamhet-sou-200850/#page=64',
  crowd:'https://www.mcf.se/sv/publikationer/sakerhetsguide-for-evenemang-2021/',
  demo:'https://polisen.se/om-polisen/polisens-arbete/demonstrationer/'
};
function externalLink(href,label){
  return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`;
}
function statute(code,anchor,label){
  return externalLink(LAW_URLS[code]+'#'+anchor,label);
}
const FENCE_CASES = [
  {
    label:'Entrén', title:'Arrangören visar vägen',
    prompt:'Vid en konsert visar låga staket var kön börjar. En besökare vill gå direkt till sin vän på torget utanför. Är det förbjudet att passera?',
    reasoning:'Här vet du bara att arrangören har ordnat en kö. Fråga vart besökaren ska och visa hur hen kan gå dit. Utred eventuella villkor och områdets gräns innan du påstår att ett förbud gäller.',
    key:'Arrangörens ordningsansvar och eventuella villkor',
    law:['ol','K2P16','OL 2 kap. 16–17 §§'],
    speech:'”Staketet visar kön till konserten. Ska du till torget? Då kan du gå förbi här.”'
  },
  {
    label:'Demonstrationen', title:'En del av torget stängs',
    prompt:'Två demonstrationer pågår. Efter upprepade sammanstötningar har Polismyndigheten förbjudit tillträde till en del av torget. En deltagare frågar om hon får vara kvar.',
    reasoning:'Kontrollera beslutets gräns och om det fortfarande gäller. En fråga är inget intrångsförsök. Förklara vilket område som berörs och hur hon kan fortsätta delta. Skilj tillträdesförbudet från ett beslut att upplösa en sammankomst.',
    key:'Allvarlig störning eller konkret risk för en sådan',
    law:['pl','P24','PL 24 §'],
    speech:'”Ni kan fortsätta demonstrera här. Efter sammanstötningarna har polisen stängt den här delen av torget. Jag visar var gränsen går.”'
  },
  {
    label:'Brottsplatsen', title:'Spår behöver skyddas',
    prompt:'Efter en skadegörelse är torget lugnt. Ett mindre område är avspärrat för att spår ska kunna undersökas. Måste avspärrningen upphöra när ordningen är återställd?',
    reasoning:'Utgå från syftet med beslutet. När avspärrningen ska säkra en brottsutredning är frågan om utredningsbehovet kvarstår och åtgärden är proportionerlig. Reglerna om beslag gäller i tillämpliga delar.',
    key:'Säkra utredningen av ett brott',
    law:['rb','K27P15','RB 27 kap. 15 §'],
    speech:'”Den här ytan behöver vara fri medan vi undersöker platsen. Du kan komma fram till butiken från andra sidan.”'
  }
];

function fenceExample(c){
  return `<div class="case-copy"><h3>${c.title}</h3><p>${c.prompt}</p>
    <details class="case-answer"><summary>Jämför med ett resonemang</summary>
      <p>${c.reasoning}</p><p class="case-key">${c.key} · ${statute(...c.law)}</p>
      <blockquote>${c.speech}</blockquote></details></div>`;
}
function fenceSources(){
  return `<div class="fence-sources">
    <h3>Underlag för staketering</h3>
    <p>AMF-föreläsningen om ordningsstörande brott, bild 19–22 och 27, tar upp avspärrningar, skyddsstaket och lagstöd. KRP, s. 2–9, och Start- och avslutningssamtal, s. 4–8 och 15, ger stöd för bemötande och gemensam lägesbild. Fallen är fiktiva och kopplingen till staketering är en pedagogisk tillämpning.</p>
    <p>Det kompletterande studiebladet om GTF tar upp beslutsprocessen och kontrollbegreppet. Indelningen i modell och grundprinciper följer rapporten om polisiär konflikthantering (POLKON).</p>
    <ul>
      <li>${externalLink(STUDY_LINKS.gtf,'Hansson, Borglund & Ander (2021), Polisiär konflikthantering, s. 3–5')} · GTF och de taktiska grundprinciperna.</li>
      <li>${externalLink(STUDY_LINKS.prop,'Prop. 1996/97:175, s. 28–30 och 82')} · konkret risk, befogenheter och proportionalitet.</li>
      <li>${externalLink(STUDY_LINKS.jo,'JO, dnr 597-2009 m.fl., s. 9–10')} · skyddet för en demonstration när andra stör.</li>
      <li>${externalLink(STUDY_LINKS.sou,'SOU 2008:50, s. 71')} · exempel på hur olika avspärrningar kan bedömas straffrättsligt.</li>
      <li>${externalLink(STUDY_LINKS.crowd,'Säkerhetsguide för evenemang (2021), kap. 9')} · publikflöden, entréer och utgångar.</li>
      <li>${externalLink(STUDY_LINKS.demo,'Polismyndigheten om demonstrationer')} · deltagande, ansvar och avspärrningar.</li>
    </ul>
    <p>Lagrum i fördjupningen kontrollerade mot publicerad författningstext den 13 december 2026. Länkarna vid respektive avsnitt går till lagtexten.</p></div>`;
}

function fenceLink(){
  return `<a class="fence-link" href="#staketering"><span class="fence-symbol" aria-hidden="true"><svg viewBox="0 0 42 32"><rect x="3" y="5" width="36" height="19" rx="3"/><path d="M9 6v18m6-18v18m6-18v18m6-18v18m6-18v18M6 24l-3 5m33-5 3 5M1 29h7m26 0h7"/></svg></span>
    <span><small>FÖRDJUPNING · AMF</small><strong>Staketering & GTF</strong></span><span class="fence-note">Tre situationer, lagstöd och ett eget quiz</span>${icon('arrow')}</a>`;
}

function fencePage(){
  const count=QUESTIONS.filter(q=>q.topic===FENCE_TOPIC.id).length;
  return `<article class="wrap fence-page">
    <header class="fence-hero">
      <div class="fence-copy"><div class="eyebrow"><span class="dot"></span> AMF ALFA · LEKTIONSFÖRBEREDELSE</div>
      <h1>Staketering</h1>
      <p class="fence-lead">”Får jag gå förbi här?”</p>
      <p>Varför står staketet där? Finns det ett beslut om vem som får passera? Öva på att förklara gränsen för den som står framför dig.</p>
      <div class="actions"><button class="btn" data-action="jump" data-target="jamfor">Jämför tre fall ${icon('arrow')}</button>
      <button class="btn secondary" data-action="topic-quiz" data-topic="staketering">Quiz · ${count} frågor</button></div></div>
      <img class="fence-art" src="assets/staketering.svg" alt="På ett torg samtalar en polis med en person vid ett tillfälligt staket. Andra deltagare passerar på den öppna delen av torget." width="560" height="388">
    </header>
    <nav class="lesson-index" aria-label="På den här sidan">${[['syfte','Varför och när'],['jamfor','Tre fall'],['lagstod','Lagstöd'],['gtf','GTF & KRP'],['repetera','Öva själv'],['underlag','Källor']].map(([id,t])=>`<button data-action="jump" data-target="${id}">${t}</button>`).join('')}</nav>
    <section class="study-block" id="syfte" tabindex="-1">
      <div class="study-title"><div class="eyebrow">01 · SYFTE</div><h2>Vad ska staketet lösa?</h2></div>
      <div class="study-body"><p>Med <strong>staketering</strong> menas här att tillfälliga staket används för att leda människor, hålla isär flöden eller markera en gräns. Ett staket kan hjälpa fler att delta tryggt, men också skapa köer eller få människor att känna sig instängda.</p>
      <p><strong>När kan det hjälpa?</strong> Vid en välbesökt entré kan en tydlig kö lämna plats åt förbipasserande. Om en demonstration riskerar att hamna i tät trafik kan en begränsad avspärrning göra det möjligt att fortsätta demonstrera. Pröva först om information eller frivillig vägvisning räcker.</p>
      <p><strong>När behöver vi tänka om?</strong> Om människor trängs, inte kan ta sig ut eller inte når mötesplatsen måste effekten bedömas på nytt. Kontrollera att även den som använder rullstol kan ta sig fram. Lyft ändrade förhållanden till den som ansvarar för beslutet.</p>
      <div class="key-line">Staketet visar en gräns. Lagstödet och beslutet avgör om gränsen är bindande.</div></div>
    </section>
    <section class="study-block" id="jamfor" tabindex="-1">
      <div class="study-title"><div class="eyebrow">02 · JÄMFÖR</div><h2>Samma staket, tre situationer</h2><p>Välj ett fall och svara högt innan du öppnar resonemanget.</p></div>
      <div class="study-body case-board">
        <div class="case-nav" role="group" aria-label="Välj situation">${FENCE_CASES.map((c,i)=>`<button data-action="fence-case" aria-controls="case-${i}" data-index="${i}" aria-pressed="${i===0}">${c.label}</button>`).join('')}</div>
        ${FENCE_CASES.map((c,i)=>`<div id="case-${i}" class="case-panel" ${i?'hidden':''}>${fenceExample(c)}</div>`).join('')}
      </div>
    </section>
    <section class="study-block" id="lagstod" tabindex="-1">
      <div class="study-title"><div class="eyebrow">03 · LAGSTÖD</div><h2>Från beslut till ingripande</h2><p>Utgå från demonstrationen. PL 24 § gäller beslutet om området eller vägen. PL 13 a § gäller ett eventuellt ingripande mot en person.</p></div>
      <div class="study-body">
        <ol class="law-steps">
          <li><h3>Vilka rättigheter berörs?</h3>
            <p>Mötes- och demonstrationsfriheten skyddas i regeringsformen. Pröva om människor fortfarande kan delta, framföra sitt budskap och lämna platsen. Ett tillträdesförbud ger i sig ingen rätt att hålla människor kvar. Även en impopulär åsikt skyddas.</p>
            <div class="citations">${statute('rf','K2P1','RF 2 kap. 1 §')} ${statute('rf','K2P8','8 §')} ${statute('rf','K2P20','20–21 §§')} ${statute('rf','K2P24','24 §')}</div></li>
          <li><h3>Finns det grund för ett tillträdesförbud?</h3>
            <p><strong>PL 24 §</strong> kräver allvarliga störningar av den allmänna ordningen eller säkerheten, eller konkret risk för sådana störningar. Åtgärden måste vara nödvändig för att upprätthålla ordningen eller säkerheten. Beskriv vad risken består i. Att många människor är på plats räcker inte ensamt.</p>
            <p>Första stycket gäller förbud att gå in i ett visst område eller utrymme. Andra stycket gäller anvisning till deltagare i en folksamling att följa en viss väg. Samma förutsättningar gäller. Skilj en sådan anvisning från ett förslag på väg.</p>
            <div class="citations">${statute('pl','P24','PL 24 §')} ${externalLink(STUDY_LINKS.prop,'Prop. 1996/97:175 s. 82')}</div></li>
          <li><h3>Vem beslutar och hur långt får beslutet gå?</h3>
            <p><strong>Polismyndigheten beslutar.</strong> Är det så brådskande att beslutet inte kan avvaktas får en polisman besluta i väntan på myndighetens beslut. Kontrollera vem som har delegation. En befattningstitel räcker inte för att avgöra det.</p>
            <p>Väg nyttan mot intrånget enligt PL 8 §. Kan gränsen gälla en mindre yta eller under kortare tid? Om risken försvinner behöver begränsningen omprövas. PL 8 § räcker inte som enda stöd för att inskränka grundläggande fri- och rättigheter.</p>
            <div class="citations">${statute('pl','P8','PL 8 §')} ${statute('pl','P24','PL 24 § tredje stycket')} ${statute('pf','P8','Polisförordningen 8–9 §§')}</div></li>
          <li><h3>Vad gör personen vid gränsen?</h3>
            <p>En fråga om vägen är i sig inget försök att tränga in. <strong>PL 13 a §</strong> kan bli aktuell om någon försöker tränga in där tillträde har förbjudits med författningsstöd, vägrar lämna ett sådant område eller inte följer en väganvisning enligt polislagen.</p>
            <p>En polisman får då avvisa eller avlägsna personen om det är nödvändigt för ordningen eller säkerheten. Personen behöver inte själv störa ordningen. Paragrafen ger inget stöd för omhändertagande. Eventuell våldsanvändning kräver en egen prövning enligt PL 10 §. Vid avvisande eller avlägsnande enligt första stycket 4 krävs även motstånd för våld mot person.</p>
            <div class="citations">${statute('pl','P13a','PL 13 a §')} ${statute('pl','P10','PL 10 §')}</div></li>
          <li><h3>Vad ska kunna följas upp?</h3>
            <p>Håll isär områdesbeslutet och ett ingripande mot en person. Vid avvisande eller avlägsnande kräver PL 27 § protokoll. Ange beslutsfattare, grund, beslutstid, vilka som medverkade, vem åtgärden gällde, tid för ingripandet och vad som i övrigt hände. Beskriv konkret vilken information som lämnades och hur personen agerade.</p>
            <div class="citations">${statute('pl','P27','PL 27 §')}</div></li>
        </ol>
        <h3 class="further">När syftet eller frågan ändras</h3>
        <div class="qa-list">
          <details class="qa-item"><summary>Är det brottsligt att passera?</summary><div class="answer">
            <p>Pröva straffansvaret separat. För <strong>ohörsamhet mot ordningsmakten</strong> krävs deltagande i en folksamling som stör allmän ordning. Personen ska ha åsidosatt en ordningshållande befallning eller trängt in på ett område som fridlysts eller spärrats av för det ändamålet. Upplopp ska inte föreligga. En konkret risk kan räcka för ett beslut enligt PL 24 §, medan BrB 16 kap. 3 § kräver en faktisk ordningsstörning i folksamlingen.</p>
            <p>Överträdelse av ett förbud som skyddar exempelvis en brottsplats enligt RB 27 kap. 15 § kan i stället aktualisera <strong>överträdelse av myndighets bud</strong>. Pröva förbudets art, personens handling och uppsåt. Enbart närvaron av ett staket avgör inte saken.</p>
            <div class="citations">${statute('brb','K16P3','BrB 16 kap. 3 §')} ${statute('brb','K17P13','BrB 17 kap. 13 §')} ${statute('brb','K1P2','BrB 1 kap. 2 §')} ${externalLink(STUDY_LINKS.sou,'SOU 2008:50 s. 71')}</div></div></details>
          <details class="qa-item"><summary>Brottsplats, skydd mot brott eller räddningsinsats?</summary><div class="answer">
            <p><strong>Utredning.</strong> För att säkra utredningen av ett brott kan tillträde förbjudas enligt RB 27 kap. 15 §. Beslagsreglerna gäller i tillämpliga delar. Kontrollera bland annat vem som beslutat och om behovet finns kvar.</p>
            <p><strong>Förebygga ett farligt brott.</strong> PL 23 § kan bli aktuell om särskilda skäl talar för risk för brott på en viss plats som innebär allvarlig fara för liv eller hälsa eller för omfattande förstörelse av egendom. Syftet ska vara att avvärja brottet eller skydda mot det. Endast i brådskande fall får åtgärden vidtas utan föregående beslut av Polismyndigheten eller Säkerhetspolisen.</p>
            <p><strong>Räddningsinsats.</strong> Räddningsledaren får bland annat spärra av ett område om fara för liv, hälsa, egendom eller miljö inte lämpligen kan hindras på annat sätt och ingreppet är försvarligt. LSO anger också andra behöriga beslutsfattare och krav på skriftlig redovisning.</p>
            <div class="citations">${statute('rb','K27P15','RB 27 kap. 15 §')} ${statute('pl','P23','PL 23 §')} ${statute('lso','K6P2','LSO 6 kap. 2 §')} ${statute('lso','K6P6','6 §')}</div></div></details>
          <details class="qa-item"><summary>Innebär avspärrningen att demonstrationen är upplöst?</summary><div class="answer">
            <p>Nej. För att ställa in eller upplösa en allmän sammankomst gäller särskilda regler i ordningslagen. Kontrollera vad beslutet faktiskt innebär. Om deltagandet i praktiken omöjliggörs behöver det uppmärksammas även om åtgärden kallas avspärrning.</p>
            <p>När andra stör en fredlig demonstration ska bedömningen utgå från vem som orsakar störningen. I JO:s beslut om en demonstration i Malmö betonades polisens uppgift att värna möjligheten att genomföra demonstrationen.</p>
            <div class="citations">${statute('ol','K2P22','OL 2 kap. 22–24 §§')} ${statute('pl','P13b','PL 13 b §')} ${externalLink(STUDY_LINKS.jo,'JO 597-2009 m.fl.')}</div></div></details>
        </div>
      </div>
    </section>
    <section class="study-block" id="gtf" tabindex="-1">
      <div class="study-title"><div class="eyebrow">04 · GTF & KRP</div><h2>Vad händer vid staketet?</h2><p>En person håller i staketet och ropar. Bakom henne har kön stannat. Hur tolkar du det?</p></div>
      <div class="study-body">
        <p>I studiebladet står <strong>GTF</strong> för grundläggande taktiskt förhållningssätt. I rapporten om POLKON används samma förkortning för grundläggande taktisk förklaringsmodell. Använd modellens tre delar för att bedöma situationen vid staketet. Pröva befogenheterna i lagen.</p>
        <div class="gtf-list">
          <div><h3>Risk- och hotbildsbedömning</h3><p>Vad ser och hör du? Personen kanske söker kontakt eller har svårt att stå emot trängseln. Ta reda på vad som händer i kön. Skilj oro för publiksäkerheten från tecken på en avsiktlig störning.</p></div>
          <div><h3>Kontrollbegreppet</h3><p>Hinner du varsebli förändringen, definiera vad den innebär och reagera på ett lämpligt sätt? Stress, ljud och skymd sikt kan begränsa din uppmärksamhet. Ett staket kan ge tid att prata men också försvåra kontakten med den som behöver hjälp.</p></div>
          <div><h3>Tankeprocessen</h3><p>Förbered flera tänkbara förklaringar. Vilken uppgift behöver du för att skilja dem åt? Om personen ropar ”vi kommer inte ut” ändras problemet. Förmedla den nya lägesbilden och ompröva vad som behövs.</p></div>
        </div>
        <h3 class="further">Tre grundprinciper att koppla till fallet</h3>
        <p><strong>Defensivt förhållningssätt.</strong> Ta initiativ till ett lugnt samtal så att ett missförstånd inte leder till onödig fysisk konfrontation.</p>
        <p><strong>Fri reträttväg.</strong> Pröva om du själv kan lämna ett utsatt läge. Bedöm också, som en separat fråga om publiksäkerhet, om deltagarna kan gå därifrån utan att fastna.</p>
        <p><strong>Hantera få risker och problem samtidigt.</strong> Prioritera den akuta risken för människor i trängseln. Stäm av i gruppen så att övriga frågor inte tar all uppmärksamhet.</p>
        <div class="dialog-example"><div class="eyebrow">KONFLIKTREDUCERANDE PRINCIPER</div>
          <blockquote>”Jag hör att du ropar. Är det någon som behöver hjälp? Kan ni som står bakom också höra mig?”</blockquote>
          <p>Fråga vad som hänt <strong>(kunskap)</strong>, hjälp människor att nå en öppen väg <strong>(underlättande)</strong>, förklara vad som gäller och kontrollera att det hörs <strong>(kommunikation)</strong>. Bedöm varje persons handling för sig <strong>(differentiering)</strong>.</p>
        </div>
        <div class="citations">${externalLink(STUDY_LINKS.gtf,'Hansson m.fl. (2021), s. 3–5')} <a href="#modul/krp">Repetera KRP →</a></div>
      </div>
    </section>
    <section class="study-block" id="repetera" tabindex="-1"><div class="study-title"><div class="eyebrow">05 · INFÖR LEKTIONEN</div><h2>Motivera på en minut</h2></div>
      <div class="study-body"><p>En kollega säger att staketet måste stå kvar hela kvällen för säkerhets skull. Läget har varit lugnt i en timme. Vad vill du ta reda på innan du svarar?</p>
      <details class="qa-item"><summary>Visa ett muntligt svar</summary><div class="answer"><p>”Jag behöver veta vad avspärrningen ska skydda, vilket beslut som gäller och om risken finns kvar. Jag vill höra hur deltagarna påverkas och om vi kan lösa uppgiften med en mindre begränsning. Om förutsättningarna ändrats tar jag upp det med beslutsfattaren. Vi behöver ge samma tydliga besked till alla som berörs.”</p></div></details>
      <div class="actions"><button class="btn" data-action="topic-quiz" data-topic="staketering">Öva ${count} frågor ${icon('arrow')}</button>
      <a class="btn secondary" href="#scenario/staket">Pröva scenariot</a><button class="text-link" data-action="fence-cards">Repetitionskort →</button></div>
      </div></section>
    <section class="study-block" id="underlag" tabindex="-1"><div class="study-title"><div class="eyebrow">KÄLLOR</div><h2>Läs vidare</h2></div><div class="study-body">${fenceSources()}<a class="text-link" href="#lagstiftning/staketering">Visa lagkort om staketering →</a></div></section>
  </article>`;
}

function handleLessonAction(action,b,index){
  if(action==='jump'){
    const section=document.getElementById(b.dataset.target);
    if(section){section.focus({preventScroll:true});section.scrollIntoView({block:'start'});}
  }
  if(action==='fence-case'){
    document.querySelectorAll('.case-nav button').forEach(el=>el.setAttribute('aria-pressed',el===b));
    document.querySelectorAll('.case-panel').forEach((el,i)=>el.hidden=i!==index);
  }
  if(action==='fence-cards'){
    qaTopic=FENCE_TOPIC.id;questionView='cards';onlySaved=false;flashBack=false;flashIndex=0;qaSearch='';
    location.hash='fragor';
  }
}

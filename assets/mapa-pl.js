// ═══════════════════════════════════════
// CATEGORIES - muted palette (VV-compatible)
// ═══════════════════════════════════════
var CATS = {
  dna:    { color: [61,122,75], hex: '#3d7a4b', label: 'DNA' },
  biznes: { color: [44,106,158], hex: '#2c6a9e', label: 'BIZNESY' },
  skill:  { color: [221,66,9], hex: '#dd4209', label: 'UMIEJĘTNOŚCI' },
  misja:  { color: [161,47,69], hex: '#a12f45', label: 'MISJA' },
  meta:   { color: [111,90,140], hex: '#6f5a8c', label: 'META' }
};

// ═══════════════════════════════════════
// NODES
// ═══════════════════════════════════════
var nodes = [
  // DNA
  { id:'farmacja',  label:'Farmacja',    cat:'dna', size:36, meta:'5 lat studiów nauczyło mnie precyzji, protokołów i pokory wobec złożoności. Te same rzeczy przydają się w biznesie.', cases:['Śl. Akademia Medyczna 1994-99','Apteka Pod Arkadami od 2000','Pelion, NEUCA, Super-Pharm'] },
  { id:'slask',     label:'Śląsk',       cat:'dna', size:14, meta:'Katowice, Będzin, Tychy. Nie mówię "wyzwanie". Mówię "problem do rozwiązania".', cases:[] },
  { id:'ciekawosc', label:'Ciekawość',   cat:'dna', size:20, meta:'Każda branża wygląda inaczej z zewnątrz. Od środka? Wszędzie podobne problemy. Wyłapuje schematy.', cases:[] },

  // Biznesy - aktualne
  { id:'ineo',    label:'INEOGroup\n×Super-Pharm', cat:'biznes', size:30, meta:'PM + ekspert farmaceutyczny. Jedyna alternatywa dla monopolisty Kamsoft na rynku IT dla aptek.', cases:['Migracja systemu aptecznego na iXPOS','Specyfikacje, koordynacja zespołów dev'] },
  { id:'concept', label:'Concept\nAutomatic',      cat:'biznes', size:26, meta:'Vending. Poszukiwanie innowacji w handlu z wykorzystaniem automatyzacji i robotyki.', cases:['Projekt Sipply'] },
  { id:'misiarz', label:'Misiarz',                 cat:'biznes', size:26, meta:'Rowery dla dzieci które nie mogą chodzić. Firma teścia z 1987. CE, ISO, eksport. To nie biznes - to zobowiązanie.', cases:['Rowery rehabilitacyjne na zamówienie','Certyfikacja CE, ISO 9001','Eksport do Szwecji, refundacja NFZ/PFRON'] },
  { id:'apteka',  label:'Apteka\nPod Arkadami',    cat:'biznes', size:18, meta:'Będzin, od 2000. 25 lat stabilności w portfolio chaosu.', cases:['Własna apteka od 2000 roku'] },

  // Biznesy - historia
  { id:'neuca',    label:'NEUCA',                   cat:'biznes', size:24, meta:'3800 aptek. 60 handlowców. 200 telesales. Jak się zarządza czymś takim? Systemami.', cases:['Dyrektor Rozwoju i Strategii 2007-13','Sieć "Świat Zdrowia" ~1200 aptek','PMO, MBO, strategia dla zarządu'] },
  { id:'pelion',   label:'Pelion\nDOZ',             cat:'biznes', size:20, meta:'Pierwsza apteka internetowa w PL. 2003. IE6. Flash. Ale działało.', cases:['doz.pl/apteka - 1. apteka internetowa w PL','Sprzęt rehabilitacyjny w aptekach → +25%'] },
  { id:'mojafarm', label:'Moja\nFarmacja',          cat:'biznes', size:17, meta:'CEO. Portugalski VC. 5 spółek. +33% marży w 12 miesięcy. Potem VC zmienił zdanie. Classic.', cases:['+12,7% sprzedaży w 12 mies.','+33,3% marży brutto','Lean Startup, budżet online'] },
  { id:'rmcons',   label:'RM\nConsulting', cat:'biznes', size:17, meta:'Audyty, restrukturyzacje, M&A. Dla Deloitte prowadziłem projekty doradcze.', cases:['Audyty organizacyjne','Restrukturyzacje i M&A','Optymalizacja modeli biznesowych'] },

  // Umiejętności
  { id:'analizabiz', label:'Analiza\nbiznesowa',      cat:'skill', size:32, meta:'Tłumaczę między biznesem a kodem. Oba uważają że ten drugi jest niekompetentny. Moja robota to most.', cases:['INEOGroup: specyfikacje iXPOS','NEUCA: analiza portfolio aptek'] },
  { id:'pm',         label:'Zarządzanie\nprojektami',  cat:'skill', size:32, meta:'Plan jest ważny. Ale najważniejsze narzędzie to telefon i umiejętność powiedzenia "nie".', cases:['INEOGroup: PM migracji systemu','NEUCA: PMO, portfel projektów','Pelion: koordynacja e-commerce'] },
  { id:'systemy',    label:'Systemy\nzarządzania',     cat:'skill', size:34, meta:'OKR, BSC, MBO. 90% ludzi myli OKR z listą zadań. System to nie narzędzie - to sposób myślenia.', cases:['NEUCA: OKR/MBO dla 3800 aptek','Concept: procesy operacyjne','Moja Farmacja: budżet od zera'] },
  { id:'strategia',  label:'Consulting\nstrategiczny',  cat:'skill', size:26, meta:'Strategia to nie slajdy które zbierają kurz. To decyzje + plan + egzekucja. W tej kolejności.', cases:['RM Consulting: projekty doradcze dla Deloitte','Moja Farmacja: strategia dla VC'] },
  { id:'procesy',    label:'Zarządzanie\nprocesowe',    cat:'skill', size:24, meta:'Proces to nie biurokracja. To powtarzalność bez geniusza. Jeśli zależy od jednej osoby - nie proces.', cases:['Concept: standaryzacja operacji','NEUCA: procesy sieciowe'] },
  { id:'catman',     label:'Category\nManagement',      cat:'skill', size:20, meta:'Kategoria to nie półka. To strategia asortymentowa która decyduje o rentowności całej sieci.', cases:['Pelion: sprzęt rehab w aptekach → +25%'] },
  { id:'marketing',  label:'Marketing\nstrategiczny',   cat:'skill', size:20, meta:'Marketing to nie reklama. To obietnica którą firma składa rynkowi. A potem musi dotrzymać.', cases:['NEUCA: budżet, 200 telesales, pozycjonowanie marek'] },
  { id:'siec',       label:'Zarządzanie\nsiecią',       cat:'skill', size:28, meta:'Od 120 aptek do 3800. Potem znowu do kilku. Wiem jak wygląda obie strony. Skala zmienia WSZYSTKO.', cases:['NEUCA: 3800 aptek "Świat Zdrowia"','Pelion: sieć franczyzowa'] },
  { id:'ai',         label:'AI / agenci',               cat:'skill', size:34, meta:'Projekty prowadzę metodą Spec-Driven Development: specyfikacja i testy przed kodem, kod piszą agenci pod moim nadzorem. 80% tego co nazywa się AI to marketing. 20% zmienia zasady gry.', cases:['Macierz regulacyjna: 361 reguł, 1083 testy, zbudowana z agentami (SDD)','Macierz procesowa retail/aptek (w budowie)','Seria artykułów: AI, procesy, transformacja','Concept: demand forecasting z ML'] },
  { id:'sdd',     label:'Spec-Driven\nDevelopment',      cat:'skill',  size:28, meta:'Metoda pracy z agentami: najpierw spisana i weryfikowalna specyfikacja plus testy, dopiero potem kod. Człowiek ustala, co jest prawdą, maszyna wykonuje.', cases:['Macierz regulacyjna dla systemów aptecznych','Macierz procesowa retail/aptek (w budowie)','Każde wymaganie ma źródło i trzy testy'] },
  { id:'macierz', label:'Macierz\nregulacyjna',          cat:'biznes', size:26, meta:'361 reguł, 1083 scenariusze testowe, 122 karty źródłowe z odesłaniem do konkretnych przepisów. Zbudowana z agentami AI, bez zespołu programistów.', cases:['Podstawa specyfikacji systemów kasowo-magazynowych','Status: szkic z jedną jawną luką, nic zgadywanego'] },
  { id:'transfai',  label:'Transformacja\nAI',            cat:'skill',  size:30, meta:'Wdrożenie AI w firmie to przebudowa procesów, ról i zachęt, nie zakup narzędzia. Od pojedynczych pilotów do portfela zmian z właścicielami i miernikami.', cases:['Diagnoza źródeł prawdy przed uruchomieniem agentów','Kontrakt roli kierownika: co znika, co zostaje','Mierniki procesu zamiast liczby przeszkolonych'] },
  { id:'macierzpr', label:'Macierz\nprocesowa',           cat:'biznes', size:24, meta:'Druga macierz, tym razem od strony codziennej pracy apteki i retailu: przyjęcie towaru, realizacja recepty, zamknięcie dnia. Baza do budowy systemów i szukania optymalizacji.', cases:['W budowie, 2026','Procesy zamiast przepisów: gdzie realnie ginie czas'] },
  { id:'seria',     label:'Seria: AI,\nprocesy',          cat:'misja',  size:22, meta:'Dziesięć tekstów o tym, co AI robi z procesami, projektami i rolami w firmach, które działają w realnym świecie. Bez hype, z konkretami z własnych projektów.', cases:['myrta.me, publikacja tygodniowa','Metoda, domena, transformacja'] },
  { id:'it',         label:'IT',                        cat:'skill', size:24, meta:'Nie programuję. Ale rozumiem kod i tłumaczę go na ludzki. Wdrożenia to nie technologia - to zmiana.', cases:['INEOGroup × Super-Pharm','Pelion: e-commerce','BIT Technologies 1998-2000'] },
  { id:'ma',         label:'M&A',                       cat:'skill', size:18, meta:'Kupowanie firm łatwe. Sprawienie żeby działały po zakupie - nie. Due diligence to dopiero początek.', cases:['Moja Farmacja: integracja 5 spółek','RM Consulting: restrukturyzacje'] },
  { id:'rozwoj',     label:'Rozwój\nprzedsiębiorstwa',  cat:'skill', size:24, meta:'Nie "doradztwo". Budowanie. Od chaosu do struktury, od intuicji do systemu. Z planem i budżetem.', cases:['Moja Farmacja: +33% marży','Concept: transformacja operacyjna'] },
  { id:'omnichannel', label:'Omnichannel',               cat:'skill', size:15, meta:'Pierwsze skuteczne wdrożenie click-and-collect w dużej sieci handlowej w Polsce.', cases:['DOZ.pl'] },

  // Misja
  { id:'cpap',     label:'CPAPblog',            cat:'misja', size:40, meta:'50k+ czytelników/mies. To nie side-project. To odpowiedzialność.', cases:['cpapblog.pl - 50k+ czytelników/mies.','Książka "Złap oddech, złap sen"'] },
  { id:'ksiazka',  label:'Książka',             cat:'misja', size:22, meta:'Napisałem książkę o chrapaniu. Sprzedaje się lepiej niż poradniki biznesowe. I ratuje zdrowie.', cases:['"Złap oddech, złap sen" - naffy.io'] },
  { id:'sprzet',   label:'Sprzęt\nmedyczny',    cat:'misja', size:22, meta:'Misiarz: rowery. CPAP: aparaty. Medycyna + technologia = mój sweet spot.', cases:['Rowery rehabilitacyjne Misiarz','Edukacja o aparatach CPAP'] },
  { id:'edukacja', label:'Edukacja',            cat:'misja', size:22, meta:'Nie komplikuję prostych rzeczy. Upraszczam skomplikowane.', cases:['CPAPblog jako platforma edukacyjna, 50k+ czytelników'] },

  // Meta
  { id:'laczenie', label:'Łączenie\nkropek',     cat:'meta', size:32, meta:'Nie ekspert od jednej rzeczy. Ekspert od łączenia. Vending ↔ apteka ↔ IT. Wzorce powtarzają się między branżami.', cases:[] },
  { id:'sysmeta',  label:'Systemy >\njednostki',  cat:'meta', size:24, meta:'Dobry system działa bez geniusza. Zły marnuje geniuszy. Buduję te pierwsze.', cases:[] },
  { id:'precyzja', label:'Precyzja\nfarmaceuty',  cat:'meta', size:22, meta:'Aptekarz nie może się pomylić o ząb. Ten nawyk został. Specyfikacja jednoznaczna. Proces powtarzalny.', cases:[] },
  { id:'praktyk',  label:'Praktyk\nnie teoretyk', cat:'meta', size:24, meta:'Nie sprzedaję slajdów. Wszystko co polecam - robiłem sam. Najczęściej z błędami za pierwszym razem.', cases:[] }
];

// ═══════════════════════════════════════
// EDGES
// ═══════════════════════════════════════
var edges = [
  // DNA → world
  {a:'farmacja',b:'apteka',s:3},{a:'farmacja',b:'ineo',s:2},{a:'farmacja',b:'cpap',s:3},
  {a:'farmacja',b:'misiarz',s:2},{a:'farmacja',b:'pelion',s:2},{a:'farmacja',b:'neuca',s:2},
  {a:'ciekawosc',b:'laczenie',s:3},{a:'ciekawosc',b:'concept',s:1},
  {a:'slask',b:'apteka',s:1},{a:'slask',b:'misiarz',s:1},
  // Biz → Skills
  {a:'ineo',b:'pm',s:3},{a:'ineo',b:'analizabiz',s:3},{a:'ineo',b:'it',s:3},
  {a:'concept',b:'ai',s:2},{a:'concept',b:'procesy',s:2},
  {a:'neuca',b:'siec',s:3},{a:'neuca',b:'systemy',s:3},{a:'neuca',b:'marketing',s:3},
  {a:'neuca',b:'strategia',s:2},{a:'pelion',b:'catman',s:3},{a:'pelion',b:'omnichannel',s:3},
  {a:'pelion',b:'siec',s:2},{a:'mojafarm',b:'ma',s:3},{a:'mojafarm',b:'rozwoj',s:2},
  {a:'rmcons',b:'strategia',s:3},{a:'rmcons',b:'ma',s:2},
  {a:'misiarz',b:'sprzet',s:3},{a:'misiarz',b:'rozwoj',s:1},
  {a:'apteka',b:'procesy',s:1},
  // Skills internal
  {a:'systemy',b:'procesy',s:2},{a:'systemy',b:'strategia',s:2},
  {a:'pm',b:'analizabiz',s:3},{a:'pm',b:'it',s:2},
  {a:'ai',b:'it',s:2},{a:'ai',b:'pm',s:2},{a:'ai',b:'ineo',s:2},{a:'ai',b:'sdd',s:3},{a:'sdd',b:'macierz',s:3},{a:'sdd',b:'pm',s:2},{a:'sdd',b:'analizabiz',s:2},{a:'macierz',b:'farmacja',s:3},{a:'macierz',b:'ineo',s:2},{a:'transfai',b:'ai',s:3},{a:'transfai',b:'procesy',s:3},{a:'transfai',b:'systemy',s:2},{a:'transfai',b:'strategia',s:2},{a:'macierzpr',b:'sdd',s:3},{a:'macierzpr',b:'procesy',s:3},{a:'macierzpr',b:'siec',s:2},{a:'macierzpr',b:'ineo',s:1},{a:'seria',b:'transfai',s:3},{a:'seria',b:'ai',s:2},{a:'seria',b:'edukacja',s:3},{a:'seria',b:'laczenie',s:2},
  {a:'siec',b:'catman',s:2},{a:'siec',b:'marketing',s:2},
  {a:'rozwoj',b:'strategia',s:2},{a:'rozwoj',b:'systemy',s:2},
  {a:'ma',b:'strategia',s:2},{a:'procesy',b:'ai',s:1},
  // Misja
  {a:'cpap',b:'ksiazka',s:3},
  {a:'cpap',b:'edukacja',s:3},{a:'cpap',b:'sprzet',s:2},
  {a:'edukacja',b:'ksiazka',s:2},{a:'edukacja',b:'systemy',s:1},
  {a:'sprzet',b:'misiarz',s:3},
  // Meta
  {a:'laczenie',b:'farmacja',s:2},{a:'laczenie',b:'ai',s:1},
  {a:'sysmeta',b:'systemy',s:3},{a:'sysmeta',b:'procesy',s:2},
  {a:'precyzja',b:'farmacja',s:3},{a:'precyzja',b:'analizabiz',s:2},{a:'precyzja',b:'pm',s:2},
  {a:'praktyk',b:'strategia',s:2},{a:'praktyk',b:'rozwoj',s:2}
];

// ═══════════════════════════════════════
// NODE → ARTICLES mapping
// ═══════════════════════════════════════
var nodeArticles = {
  'rozwoj':    [{url:'art-dzial-rozwoju.html', title:'Dział Rozwoju'}],
  'neuca':     [{url:'art-dzial-rozwoju.html', title:'Dział Rozwoju'},{url:'art-sieci-male-vs-duze.html', title:'Sieci małe vs duże'},{url:'art-restrukturyzacja.html', title:'Restrukturyzacja: Świat Zdrowia'}],
  'strategia': [{url:'art-z-operacji-do-strategii.html', title:'Z operacji do strategii'},{url:'art-restrukturyzacja.html', title:'Restrukturyzacja: Świat Zdrowia'}],
  'procesy':   [{url:'art-z-operacji-do-strategii.html', title:'Z operacji do strategii'},{url:'art-80-procent-wdrozen.html', title:'Dlaczego 80% wdrożeń się nie udaje'}],
  'systemy':   [{url:'art-z-operacji-do-strategii.html', title:'Z operacji do strategii'},{url:'art-80-procent-wdrozen.html', title:'Dlaczego 80% wdrożeń się nie udaje'}],
  'pm':        [{url:'art-80-procent-wdrozen.html', title:'Dlaczego 80% wdrożeń się nie udaje'}],
  'it':        [{url:'art-80-procent-wdrozen.html', title:'Dlaczego 80% wdrożeń się nie udaje'}],
  'siec':      [{url:'art-sieci-male-vs-duze.html', title:'Sieci małe vs duże'},{url:'art-restrukturyzacja.html', title:'Restrukturyzacja: Świat Zdrowia'}],
  'mojafarm':  [{url:'art-sieci-male-vs-duze.html', title:'Sieci małe vs duże'}],
  'catman':    [{url:'art-category-management.html', title:'Category Management'}],
  'pelion':    [{url:'art-category-management.html', title:'Category Management'}],
  'ma':        [{url:'art-restrukturyzacja.html', title:'Restrukturyzacja: Świat Zdrowia'}]
};

// ═══════════════════════════════════════
// ADJACENCY
// ═══════════════════════════════════════
var adj = {};
nodes.forEach(function(n) { adj[n.id] = new Set(); });
edges.forEach(function(e) { adj[e.a].add(e.b); adj[e.b].add(e.a); });

// ═══════════════════════════════════════
// 3D SPHERE LAYOUT (Fibonacci)
// ═══════════════════════════════════════
var SPHERE_R = 320;

function fibSphere(count, radius) {
  var pts = [];
  var golden = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < count; i++) {
    var y = 1 - (i / (count - 1)) * 2;
    var r = Math.sqrt(1 - y * y);
    var theta = golden * i;
    pts.push({ x: Math.cos(theta) * r * radius, y: y * radius, z: Math.sin(theta) * r * radius });
  }
  return pts;
}

var catOrder = ['misja','dna','skill','biznes','meta'];
var sorted = nodes.slice().sort(function(a,b) {
  var ai = catOrder.indexOf(a.cat), bi = catOrder.indexOf(b.cat);
  if (ai !== bi) return ai - bi;
  return b.size - a.size;
});
var positions = fibSphere(sorted.length, SPHERE_R);
sorted.forEach(function(n, i) {
  n.x = positions[i].x;
  n.y = positions[i].y;
  n.z = positions[i].z;
});

// ═══════════════════════════════════════
// CANVAS
// ═══════════════════════════════════════
var canvas = document.getElementById('c');
var ctx = canvas.getContext('2d');
var W, H, dpr;

function resize() {
  dpr = window.devicePixelRatio || 1;
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
window.addEventListener('resize', resize);

// ═══════════════════════════════════════
// CAMERA
// ═══════════════════════════════════════
var rotX = -0.3, rotY = 0.4;
var autoRotY = 0;
var COMPACT = Math.min(W, H) < 700;
var zoom = COMPACT ? Math.max(0.45, Math.min(1, Math.min(W, H) / 880)) : 1;
var isDrag = false, lastMX, lastMY, dragStartMX, dragStartMY;
var hovered = null;
var activeFilter = null;
var panelOpen = false;
var selectedNode = null;
var PERSP = 800;

function project(x, y, z) {
  var ry = rotY + autoRotY;
  var x1 = x * Math.cos(ry) - z * Math.sin(ry);
  var z1 = x * Math.sin(ry) + z * Math.cos(ry);
  var y1 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
  var z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);
  var scale = PERSP / (PERSP + z2) * zoom;
  return { sx: W/2 + x1 * scale, sy: H/2 + y1 * scale, scale: scale, z: z2 };
}

// ═══════════════════════════════════════
// INPUT - mouse
// ═══════════════════════════════════════
canvas.addEventListener('mousedown', function(e) {
  isDrag = true;
  lastMX = e.clientX; lastMY = e.clientY;
  dragStartMX = e.clientX; dragStartMY = e.clientY;
  canvas.style.cursor = 'grabbing';
});
window.addEventListener('mouseup', function(e) {
  if (isDrag && dragStartMX !== undefined) {
    var dx = Math.abs(e.clientX - dragStartMX) + Math.abs(e.clientY - dragStartMY);
    if (dx < 5 && hovered) {
      openPanel(hovered);
    }
  }
  isDrag = false;
  canvas.style.cursor = hovered ? 'pointer' : 'grab';
});
canvas.addEventListener('mousemove', function(e) {
  if (isDrag) {
    var dx = e.clientX - lastMX, dy = e.clientY - lastMY;
    rotY += dx * 0.005;
    rotX += dy * 0.005;
    rotX = Math.max(-1.2, Math.min(1.2, rotX));
    lastMX = e.clientX; lastMY = e.clientY;
    document.getElementById('centerTitle').classList.add('hidden');
    return;
  }
  hitTest(e.clientX, e.clientY);
});
canvas.addEventListener('wheel', function(e) {
  e.preventDefault();
  zoom *= e.deltaY > 0 ? 0.93 : 1.07;
  zoom = Math.max(0.4, Math.min(2.5, zoom));
  document.getElementById('centerTitle').classList.add('hidden');
}, { passive: false });

// ═══════════════════════════════════════
// INPUT - touch
// ═══════════════════════════════════════
var touchStartX, touchStartY, touchStartDist, touchStartZoom;

canvas.addEventListener('touchstart', function(e) {
  if (e.touches.length === 1) {
    isDrag = true;
    lastMX = e.touches[0].clientX; lastMY = e.touches[0].clientY;
    dragStartMX = lastMX; dragStartMY = lastMY;
  } else if (e.touches.length === 2) {
    isDrag = false;
    var dx = e.touches[0].clientX - e.touches[1].clientX;
    var dy = e.touches[0].clientY - e.touches[1].clientY;
    touchStartDist = Math.sqrt(dx*dx + dy*dy);
    touchStartZoom = zoom;
  }
  e.preventDefault();
}, { passive: false });

canvas.addEventListener('touchmove', function(e) {
  if (e.touches.length === 1 && isDrag) {
    var dx = e.touches[0].clientX - lastMX;
    var dy = e.touches[0].clientY - lastMY;
    rotY += dx * 0.005;
    rotX += dy * 0.005;
    rotX = Math.max(-1.2, Math.min(1.2, rotX));
    lastMX = e.touches[0].clientX; lastMY = e.touches[0].clientY;
    document.getElementById('centerTitle').classList.add('hidden');
  } else if (e.touches.length === 2) {
    var ddx = e.touches[0].clientX - e.touches[1].clientX;
    var ddy = e.touches[0].clientY - e.touches[1].clientY;
    var dist = Math.sqrt(ddx*ddx + ddy*ddy);
    zoom = touchStartZoom * (dist / touchStartDist);
    zoom = Math.max(0.4, Math.min(2.5, zoom));
  }
  e.preventDefault();
}, { passive: false });

canvas.addEventListener('touchend', function(e) {
  if (e.changedTouches.length === 1 && dragStartMX !== undefined) {
    var ct = e.changedTouches[0];
    var dx = Math.abs(ct.clientX - dragStartMX) + Math.abs(ct.clientY - dragStartMY);
    if (dx < 10) {
      hitTest(ct.clientX, ct.clientY);
      if (hovered) openPanel(hovered);
    }
  }
  isDrag = false;
});

function hitTest(mx, my) {
  hovered = null;
  var closestDist = Infinity;
  nodes.forEach(function(n) {
    if (activeFilter && n.cat !== activeFilter) return;
    var p = project(n.x, n.y, n.z);
    var r = Math.max(n.size * p.scale * 0.2, 8);
    var dx = mx - p.sx, dy = my - p.sy;
    var dist = dx*dx + dy*dy;
    if (dist < (r + 15) * (r + 15) && dist < closestDist) {
      closestDist = dist;
      hovered = n;
    }
  });
  canvas.style.cursor = hovered ? 'pointer' : 'grab';
}

// ═══════════════════════════════════════
// FILTER
// ═══════════════════════════════════════
function setFilter(cat) {
  activeFilter = cat;
  // Desktop filters
  document.querySelectorAll('.topbar-filters button').forEach(function(b) { b.classList.remove('active'); });
  var desktopBtn = document.getElementById(cat ? 'f-'+cat : 'f-all');
  if (desktopBtn) desktopBtn.classList.add('active');
  // Mobile filters
  document.querySelectorAll('.mobile-filters button').forEach(function(b) { b.classList.remove('active'); });
  var mobileBtn = document.querySelector('.mobile-filters button[data-f="'+(cat||'all')+'"]');
  if (mobileBtn) mobileBtn.classList.add('active');
}

// ═══════════════════════════════════════
// PANEL
// ═══════════════════════════════════════
function openPanel(node) {
  selectedNode = node;
  var cat = CATS[node.cat];
  document.getElementById('pCat').textContent = cat.label;
  document.getElementById('pCat').style.color = cat.hex;
  document.getElementById('pTitle').textContent = node.label.replace('\n',' ');
  document.getElementById('pMeta').textContent = node.meta;

  var casesEl = document.getElementById('pCases');
  casesEl.innerHTML = '';
  if (node.cases && node.cases.length) {
    node.cases.forEach(function(c) {
      var d = document.createElement('div');
      d.className = 'panel-case';
      d.innerHTML = '→ ' + c;
      casesEl.appendChild(d);
    });
    document.getElementById('pCasesSection').style.display = '';
  } else {
    document.getElementById('pCasesSection').style.display = 'none';
  }

  // Articles
  var articlesEl = document.getElementById('pArticles');
  articlesEl.innerHTML = '';
  var arts = nodeArticles[node.id];
  if (arts && arts.length) {
    arts.forEach(function(a) {
      var link = document.createElement('a');
      link.className = 'panel-article-link';
      link.href = a.url;
      link.textContent = a.title;
      articlesEl.appendChild(link);
    });
    document.getElementById('pArticlesSection').style.display = '';
  } else {
    document.getElementById('pArticlesSection').style.display = 'none';
  }

  var connsEl = document.getElementById('pConns');
  connsEl.innerHTML = '';
  var connected = Array.from(adj[node.id]);
  connected.forEach(function(id) {
    var n = nodes.find(function(nn) { return nn.id === id; });
    if (!n) return;
    var tag = document.createElement('button');
    tag.type = 'button';
    tag.className = 'panel-conn-tag';
    tag.textContent = n.label.replace('\n',' ');
    tag.onclick = function() { openPanel(n); };
    connsEl.appendChild(tag);
  });

  document.getElementById('panel').classList.add('open');
  panelOpen = true;
}

function closePanel() {
  document.getElementById('panel').classList.remove('open');
  panelOpen = false;
  selectedNode = null;
}

// ═══════════════════════════════════════
// RENDER
// ═══════════════════════════════════════
var t = 0;
var CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function render() {
  t += 0.005;
  if (!isDrag && !panelOpen && !CALM) autoRotY += 0.0008;

  ctx.clearRect(0, 0, W, H);

  // BG - subtle radial from VV ink
  var bg = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W*0.6);
  bg.addColorStop(0, '#ffffff');
  bg.addColorStop(1, '#f3f0e7');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Project all nodes
  var projected = nodes.map(function(n) {
    var p = project(n.x, n.y, n.z);
    return { id:n.id, label:n.label, cat:n.cat, size:n.size, meta:n.meta, cases:n.cases,
             x:n.x, y:n.y, z:n.z, sx:p.sx, sy:p.sy, scale:p.scale, zp:p.z };
  });

  // Sort by z (painter's algorithm)
  projected.sort(function(a, b) { return b.zp - a.zp; });

  function isActive(n) {
    if (!activeFilter) return true;
    return n.cat === activeFilter;
  }
  function isConnected(n) {
    if (!hovered && !selectedNode) return false;
    var ref = hovered || selectedNode;
    return n.id === ref.id || adj[ref.id].has(n.id);
  }
  var hasHighlight = hovered || selectedNode;

  // ── Draw edges ──
  edges.forEach(function(e) {
    var na = nodes.find(function(n) { return n.id === e.a; });
    var nb = nodes.find(function(n) { return n.id === e.b; });
    if (!na || !nb) return;

    var pa = project(na.x, na.y, na.z);
    var pb = project(nb.x, nb.y, nb.z);
    var aAct = isActive(na), bAct = isActive(nb);
    if (!aAct && !bAct) return;

    var ref = hovered || selectedNode;
    var edgeHL = ref && (e.a === ref.id || e.b === ref.id);

    if (hasHighlight && !edgeHL) {
      ctx.globalAlpha = 0.03;
      ctx.strokeStyle = '#1b1b18';
      ctx.lineWidth = 0.5;
    } else if (edgeHL) {
      var col = CATS[na.cat].hex;
      ctx.globalAlpha = 0.4 + Math.sin(t * 4) * 0.1;
      ctx.strokeStyle = col;
      ctx.lineWidth = e.s * 1;
    } else {
      var avgZ = (pa.z + pb.z) / 2;
      var depth = 1 - (avgZ + SPHERE_R) / (SPHERE_R * 2);
      ctx.globalAlpha = 0.07 + depth * 0.16;
      ctx.strokeStyle = '#4a4a42';
      ctx.lineWidth = e.s * 0.5;
    }

    ctx.beginPath();
    ctx.moveTo(pa.sx, pa.sy);
    ctx.lineTo(pb.sx, pb.sy);
    ctx.stroke();
    ctx.globalAlpha = 1;
  });

  // ── Draw nodes ──
  projected.forEach(function(n) {
    var active = isActive(n);
    var connected = isConnected(n);
    var isHov = hovered && n.id === hovered.id;
    var isSel = selectedNode && n.id === selectedNode.id;
    var col = CATS[n.cat].color;
    var hex = CATS[n.cat].hex;

    var depth = 1 - (n.zp + SPHERE_R) / (SPHERE_R * 2);
    var r = n.size * n.scale * 0.2 * (isHov ? 1.15 : 1);

    var alpha = 1;
    if (!active) alpha = 0.05;
    else if (hasHighlight && !connected && !isHov) alpha = 0.1;
    else alpha = 0.25 + depth * 0.75;

    // Glow
    if (alpha > 0.2) {
      var glow = ctx.createRadialGradient(n.sx, n.sy, r*0.3, n.sx, n.sy, r*2.5);
      glow.addColorStop(0, 'rgba('+col[0]+','+col[1]+','+col[2]+','+(alpha * (isHov ? 0.25 : 0.08))+')');
      glow.addColorStop(1, 'rgba('+col[0]+','+col[1]+','+col[2]+',0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(n.sx, n.sy, r * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Circle fill
    ctx.beginPath();
    ctx.arc(n.sx, n.sy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba('+col[0]+','+col[1]+','+col[2]+','+(alpha * (isHov ? 0.55 : 0.24))+')';
    ctx.fill();

    // Circle stroke
    ctx.strokeStyle = 'rgba('+col[0]+','+col[1]+','+col[2]+','+(alpha * (isHov ? 1 : 0.8))+')';
    ctx.lineWidth = (isHov || isSel ? 1.5 : 1) * Math.max(n.scale * 0.8, 0.5);
    ctx.stroke();

    // Center dot
    if (alpha > 0.15) {
      ctx.beginPath();
      ctx.arc(n.sx, n.sy, Math.max(1.5, r * 0.3), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba('+col[0]+','+col[1]+','+col[2]+','+(alpha * 0.85)+')';
      ctx.fill();
    }

    // Label
    if (alpha > 0.15 && n.scale * zoom > 0.25 && (!COMPACT || n.size >= 24 || isHov || isSel)) {
      var lines = n.label.split('\n');
      var fontSize = Math.max(11, Math.min(15, n.size * n.scale * 0.045 * (isHov ? 1.1 : 1)));
      ctx.font = (isHov ? '700 ' : '560 ') + fontSize + 'px A, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(27,27,24,'+(alpha * (isHov ? 1 : 0.88))+')';

      lines.forEach(function(line, i) {
        var yoff = r + (12 + i * (fontSize + 2));
        ctx.fillText(line, n.sx, n.sy + yoff);
      });
    }
  });

  requestAnimationFrame(render);
}

// Węzeł z kotwicy (#id), np. z kuli na stronie głównej
(function () {
  var id = (location.hash || '').slice(1);
  if (!id) return;
  var n = nodes.filter(function (x) { return x.id === id; })[0];
  if (n) setTimeout(function () { openPanel(n); }, 400);
})();
// Handlery bez atrybutów onclick (CSP bez 'unsafe-inline')
document.querySelectorAll('[data-filter]').forEach(function (b) {
  b.addEventListener('click', function () { var f = b.getAttribute('data-filter'); setFilter(f === 'all' ? null : f); });
});
document.querySelectorAll('[data-close-panel]').forEach(function (b) { b.addEventListener('click', closePanel); });
render();

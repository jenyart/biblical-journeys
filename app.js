const map = L.map("map", {scrollWheelZoom:true}).setView([32.2,35.1],6);
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", {
  maxZoom:19,
  attribution:'Tiles &copy; <a href="https://www.esri.com/">Esri</a> — Sources: Esri, USGS, NOAA, and others'
 }).addTo(map);

// Broad illustrative regions, not surveyed borders. Each period uses a separate
// schematic outline to communicate that political/cultural geography changed.
const ERAS = [
  {name:"Patriarchal period",dates:"Traditional broad setting · before Israel’s settlement in Canaan",shift:-0.10,scale:0.94},
  {name:"Exodus & Conquest",dates:"Traditional broad setting · Late Bronze Age (date debated)",shift:-0.04,scale:0.98},
  {name:"Judges & early monarchy",dates:"Broad period of the judges and Samuel · chronology debated",shift:-0.02,scale:0.99},
  {name:"United Kingdom",dates:"c. 1050–930 BC · broad traditional dating",shift:0,scale:1},
  {name:"Divided Kingdom",dates:"c. 930–586 BC · broad traditional dating",shift:0.06,scale:1.04},
  {name:"Exile & Return",dates:"586 BC onward · territorial control changes substantially",shift:0.02,scale:0.90},
  {name:"New Testament period",dates:"Roman-period setting · first century AD",shift:0.01,scale:0.92}
];
const BASE_REGIONS = {
  philistine:{name:"Philistines",color:"#c96f65",coords:[[31.35,34.25],[31.38,34.48],[31.48,34.62],[31.65,34.72],[31.82,34.72],[31.92,34.68],[31.92,34.52],[31.82,34.38],[31.65,34.28],[31.48,34.22]]},
  israel:{name:"Israel (central hill country)",color:"#c5a13d",coords:[[31.85,34.95],[32.05,35.05],[32.25,35.15],[32.48,35.25],[32.75,35.30],[32.95,35.35],[33.05,35.18],[32.85,35.05],[32.55,34.98],[32.25,34.90],[32.02,34.86]]},
  moab:{name:"Moab",color:"#7d9b68",coords:[[31.25,35.55],[31.45,35.55],[31.75,35.65],[31.95,35.80],[31.95,36.10],[31.70,36.20],[31.40,36.10],[31.20,35.90]]},
  ammon:{name:"Ammon",color:"#6c9db3",coords:[[31.75,35.75],[31.95,35.85],[32.20,35.90],[32.45,36.00],[32.55,36.25],[32.30,36.40],[32.00,36.30],[31.80,36.10]]},
  edom:{name:"Edom",color:"#9b7bb2",coords:[[29.95,35.05],[30.20,35.10],[30.55,35.25],[30.90,35.35],[31.20,35.45],[31.25,35.70],[31.00,35.85],[30.60,35.70],[30.25,35.50],[30.00,35.35]]},
  phoenicia:{name:"Phoenicia",color:"#5b9c91",coords:[[32.85,35.05],[33.05,35.05],[33.30,35.15],[33.55,35.25],[33.80,35.35],[33.90,35.55],[33.65,35.65],[33.35,35.55],[33.10,35.45],[32.90,35.30]]}
};
const nationLayers={};
let selectedEra=2;
function regionCoords(coords,eraIndex,key){
  const era=ERAS[eraIndex], center=key==="edom"?30.65:32.1;
  // Small schematic shifts/scales only; intentionally not presented as measured historical borders.
  return coords.map(([lat,lng])=>[center+(lat-center)*era.scale+era.shift,lng+(lng-35.1)*((era.scale-1)*0.45)]);
}
Object.entries(BASE_REGIONS).forEach(([id,r])=>{
  nationLayers[id]=L.polygon(regionCoords(r.coords,selectedEra,id),{
    color:r.color,weight:1.5,opacity:.8,fillColor:r.color,fillOpacity:0.22
  }).bindTooltip(r.name,{sticky:true});
  nationLayers[id].addTo(map);
});
function updateEra(){
  selectedEra=Number(document.getElementById("era-slider").value);
  const era=ERAS[selectedEra];
  document.getElementById("era-name").textContent=era.name;
  document.getElementById("era-dates").textContent=era.dates;
  Object.entries(BASE_REGIONS).forEach(([id,r])=>{
    nationLayers[id].setLatLngs(regionCoords(r.coords,selectedEra,id));
  });
}
function setHistoricalPeriod(index){
  if(!Number.isInteger(index) || index<0 || index>=ERAS.length)return;
  document.getElementById("era-slider").value=String(index);
  updateEra();
}
document.getElementById("era-slider").max=String(ERAS.length-1);
document.getElementById("era-slider").addEventListener("input",updateEra);
document.querySelectorAll("[data-nation]").forEach(input=>{
  input.addEventListener("change",()=>{
    const layer=nationLayers[input.dataset.nation];
    if(input.checked)layer.addTo(map);else map.removeLayer(layer);
  });
});
const nationToggle=document.getElementById("nation-toggle");
const nationOptions=document.getElementById("nation-options");
nationToggle.addEventListener("click",()=>{
  const open=nationOptions.hidden;
  nationOptions.hidden=!open;
  nationToggle.setAttribute("aria-expanded",String(open));
  document.getElementById("nation-chevron").textContent=open?"−":"+";
});

const searchInput=document.getElementById("search");
const categorySelect=document.getElementById("category");
const listEl=document.getElementById("journey-list");
const countEl=document.getElementById("result-count");
const timelineEl=document.getElementById("timeline");
let activeId=null, activeStopIndex=0, routeLayer=null, markers=[];

function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function clearMap(){
  if(routeLayer) map.removeLayer(routeLayer);
  markers.forEach(m=>map.removeLayer(m));
  markers=[];
}
function renderList(){
  const q=searchInput.value.trim().toLowerCase(), cat=categorySelect.value;
  const matches=JOURNEYS.filter(j=>(cat==="all"||j.category===cat) &&
    [j.name,j.category,j.summary,j.description,j.scripture,...j.stops.flatMap(s=>[s.name,s.ref,s.detail])].join(" ").toLowerCase().includes(q));
  countEl.textContent=`${matches.length} journey${matches.length===1?"":"s"}`;
  listEl.innerHTML="";
  if(!matches.length){listEl.innerHTML='<div class="empty">No journeys match your search.</div>';return;}
  matches.forEach(j=>{
    const b=document.createElement("button");
    b.className="journey-card"+(j.id===activeId?" active":"");
    b.innerHTML=`<div class="journey-name">${escapeHtml(j.name)}</div><div class="journey-meta">${escapeHtml(j.category)} · ${escapeHtml(j.scripture)}</div><div class="journey-summary">${escapeHtml(j.summary)}</div>`;
    b.addEventListener("click",()=>selectJourney(j.id));
    listEl.appendChild(b);
  });
}
function renderTimeline(j){
  const heading=document.getElementById("timeline-heading");
  if(heading) heading.textContent=(j?.name||"Journey")+" · timeline";
  timelineEl.innerHTML="";
  if(!Array.isArray(j?.stops)||j.stops.length===0){
    timelineEl.innerHTML='<div class="timeline-empty">No timeline stops are available for this journey.</div>';
    return;
  }
  j.stops.forEach((stop,i)=>{
    const b=document.createElement("button");
    b.type="button";
    b.className="timeline-stop"+(i===activeStopIndex?" active":"");
    b.setAttribute("aria-pressed",String(i===activeStopIndex));
    b.innerHTML=`<span class="stop-number">STOP ${String(i+1).padStart(2,"0")}</span><strong>${escapeHtml(stop.name||"Unnamed stop")}</strong><span class="timeline-time">${escapeHtml(stop.timeLabel||"Date not established")}</span><small>${escapeHtml(stop.ref||"")}</small>`;
    b.addEventListener("click",()=>selectStop(i,true));
    timelineEl.appendChild(b);
  });
}

// Archaeological cross-references. These document the ancient site and its occupation;
// they do not automatically prove the specific biblical event narrated at that location.
const ARCHAEOLOGY_BY_PLACE = {
  "Shiloh": [{
    title:"Tel Shiloh (Khirbet Seilun): Iron Age settlement and cultic-period finds",
    period:"Late Bronze Age and Iron Age I (broadly 13th–11th centuries BC)",
    summary:"Excavations have identified occupation phases, buildings, storage vessels, and deposits of pottery, animal bones, and ash. These finds provide context for Shiloh as an ancient settlement and possible cultic center; no physical remains of the tent-like Tabernacle have been identified.",
    image:"https://armstronginstitute.org/files/W1siZiIsIjIwMjUvMDgvMjkvOGhvb2V4ZWQzeF8yNTA4MTFfU2hpbG9oX1RhYmVybmFjbGVfX0RTQzM1NzQuanBnIl0sWyJwIiwidGh1bWIiLCIxMjAweD4iXSxbInAiLCJlbmNvZGUiLCJqcGciLCItcXVhbGl0eSA4MCJdXQ/a968e42708c21023/250811-Shiloh%20Tabernacle--_DSC3574.jpg.jpg",
    imageAlt:"Excavation trenches at Tel Shiloh",
    source:"Excavation summary and site research",
    url:"https://emekshaveh.org/en/tel-shiloh-khirbet-seilun/",
    strength:"Site occupation and material culture documented; Tabernacle itself not archaeologically identified."
  }],
  "Ashdod": [{
    title:"Tel Ashdod: Philistine city",
    period:"Late Bronze Age and Iron Age",
    summary:"Excavations at Tel Ashdod have documented a long-lived coastal city and material culture associated with the Philistine world, including distinctive pottery. This supports identifying Ashdod as an important ancient Philistine center, not the Ark episode in 1 Samuel 5 by itself.",
    image:"https://hadashot.iaa.org.il/Images/3966-1.jpg",
    imageAlt:"Excavated remains at Tel Ashdod",
    source:"Israel Antiquities Authority excavation report",
    url:"https://hadashot.iaa.org.il/Report_Detail_Eng.aspx?id=200",
    strength:"Ancient city and occupation phases archaeologically documented."
  }],
  "Gath": [{
    title:"Tell es-Safi: identification with ancient Gath",
    period:"Bronze Age and Iron Age",
    summary:"Excavations at Tell es-Safi have revealed major urban remains, fortifications, and Philistine-period material culture. An 11th–9th-century BC ostracon bears two names sometimes compared with the name Goliath, but it does not identify the biblical Goliath or independently verify the duel.",
    image:"https://static-cdn.toi-media.com/www/uploads/2019/07/IMG_8493-1024x640.jpg",
    imageAlt:"Excavation area at Tell es-Safi, identified with Gath",
    source:"Tell es-Safi / Gath excavation reporting",
    url:"https://www.timesofisrael.com/colossal-ancient-structures-found-at-gath-may-explain-origin-of-story-of-goliath/",
    strength:"City, fortifications, and Philistine material culture documented; personal identification remains uncertain."
  }],
  "Ekron": [{
    title:"Tel Miqne-Ekron: Philistine city and industrial center",
    period:"Iron Age",
    summary:"Excavations at Tel Miqne identified the site with Ekron and exposed city architecture and extensive olive-oil production installations. The Ekron royal dedicatory inscription names the city and its rulers, providing particularly strong evidence for the site's identification.",
    image:"https://media.snl.no/media/24475/standard_Tel-Miqne-Ekron-Fied-IV-Elite-Zone.jpg",
    imageAlt:"Aerial view of excavated buildings at Tel Miqne-Ekron",
    source:"Archaeological overview and excavation research",
    url:"https://snl.no/Ekron",
    strength:"Site identification supported by the Ekron inscription and archaeological remains."
  }],
  "Jerusalem": [{
    title:"City of David: First Temple-period Jerusalem",
    period:"Iron Age II / First Temple period",
    summary:"Excavations in the City of David and nearby areas have uncovered substantial remains from First Temple-period Jerusalem, including buildings, administrative finds, and inscriptions. These support Jerusalem's existence and importance as Judah's capital. They do not constitute direct archaeological confirmation of the Ark's arrival or the Temple dedication narrative.",
    image:"https://greekreporter.com/wp-content/uploads/2025/01/the-ritual-structure-discovered-in-the-city-of-david%E2%80%94the-only-one-of-its-kind-from-this-period-found-in-jerusalem-credit-kobi-harati-city-of-david-1.jpg",
    imageAlt:"Rock-cut ritual complex from First Temple-period Jerusalem",
    source:"City of David / Israel Antiquities Authority archaeological reporting",
    url:"https://cityofdavid.org.il/en/assyrian-inscription/",
    strength:"First Temple-period city and administrative context documented; specific Ark and Temple events are not directly verified by this find."
  }]
};

function renderArchaeology(placeName){
  const entries=ARCHAEOLOGY_BY_PLACE[placeName];
  if(!entries || !entries.length) return `
    <div class="archaeology-section">
      <div class="reference-label">ARCHAEOLOGICAL CROSS-REFERENCE</div>
      <p class="archaeology-none">No location-specific archaeological entry has been added yet. This means the atlas has not yet assembled a sourced entry; it does not mean that no archaeology exists.</p>
    </div>`;
  return `
    <div class="archaeology-section">
      <div class="reference-label">ARCHAEOLOGICAL CROSS-REFERENCE</div>
      ${entries.map((e,idx)=>`
        <div class="evidence-item" tabindex="0" aria-label="Archaeological evidence: ${escapeHtml(e.title)}. Hover or focus to preview image.">
          <div class="evidence-heading"><span class="evidence-icon">✦</span><span>${escapeHtml(e.title)}</span><span class="evidence-hint">Hover for image</span></div>
          <div class="evidence-meta">${escapeHtml(e.period)}</div>
          <p>${escapeHtml(e.summary)}</p>
          <div class="evidence-strength">${escapeHtml(e.strength)}</div>
          <a href="${e.url}" target="_blank" rel="noopener noreferrer" class="evidence-source">${escapeHtml(e.source)} ↗</a>
          <div class="evidence-preview"><img src="${e.image}" alt="${escapeHtml(e.imageAlt)}" loading="lazy"><span>${escapeHtml(e.imageAlt)}</span></div>
        </div>`).join("")}
      <p class="archaeology-caveat">Evidence relates to the ancient site and its historical setting. It should not be treated as proof of a particular biblical event unless the evidence directly supports that claim.</p>
    </div>`;
}

function renderStopDetail(j,s,i){
  const uncertainty=/uncertain|not explicitly|qualified possibility|traditional/i.test(s.detail);
  const ref=encodeURIComponent(s.ref.replace(/;.*$/,""));
  const url="https://www.biblegateway.com/passage/?search="+ref+"&version=KJV";
  document.getElementById("stop-detail").innerHTML=`
    <div class="reference-label">STOP ${i+1} · SCRIPTURE & CONTEXT</div>
    <h3>${escapeHtml(s.name)}</h3>
    <p>${escapeHtml(s.detail)}</p>
    <div class="reference-label">BIBLICAL REFERENCE</div>
    <p><strong>${escapeHtml(s.ref)}</strong></p>
    <a class="passage-link" href="${url}" target="_blank" rel="noopener noreferrer">Read passage in the King James Version ↗</a>
    ${uncertainty?'<div class="uncertainty">Research note: check the distinction between explicit biblical statements and historical identification.</div>':""}
    ${renderArchaeology(s.name)}`;
}
function createNumberedMapIcon(number,active=false){
  return L.divIcon({
    className:"numbered-map-icon",
    html:`<span class="map-number-marker${active?" active":""}">${number}</span>`,
    iconSize:[34,34],
    iconAnchor:[17,17],
    popupAnchor:[0,-17]
  });
}
function selectStop(index,pan){
  const j=JOURNEYS.find(x=>x.id===activeId); if(!j||!j.stops[index])return;
  activeStopIndex=index;
  markers.forEach((marker,i)=>marker.setIcon(createNumberedMapIcon(i+1,i===index)));
  [...timelineEl.querySelectorAll(".timeline-stop")].forEach((el,i)=>{
    const active=i===index;
    el.classList.toggle("active",active);
    el.setAttribute("aria-pressed",String(active));
  });
  const s=j.stops[index];
  setHistoricalPeriod(Number.isInteger(s.eraIndex)?s.eraIndex:j.eraIndex);
  renderStopDetail(j,s,index);
  if(pan){
    map.once("moveend",()=>markers[index]?.openPopup());
    map.flyTo([s.lat,s.lng],Math.max(map.getZoom(),7),{duration:.65});
  } else {
    markers[index]?.openPopup();
  }
}
function selectJourney(id){
  const j=JOURNEYS.find(x=>x.id===id); if(!j)return;
  activeId=id; activeStopIndex=0; renderList(); clearMap();
  setHistoricalPeriod(Number.isInteger(j.eraIndex)?j.eraIndex:2);
  document.getElementById("detail-title").textContent=j.name;
  document.getElementById("detail-description").textContent=j.description;
  document.getElementById("detail-scripture").textContent="SCRIPTURE: "+j.scripture;
  const coords=[];
  j.stops.forEach((s,i)=>{
    coords.push([s.lat,s.lng]);
    const marker=L.marker([s.lat,s.lng],{icon:createNumberedMapIcon(i+1,i===0),keyboard:true,title:`${i+1}. ${s.name}`}).addTo(map).bindPopup(
      `<div class="popup-title">${i+1}. ${escapeHtml(s.name)}</div><div class="popup-ref">${escapeHtml(s.ref)}</div><div>${escapeHtml(s.detail)}</div>`
    );
    marker.on("click",()=>selectStop(i,false));
    markers.push(marker);
  });
  routeLayer=L.polyline(coords,{color:"#a16f39",weight:4,opacity:.85,dashArray:"8 7"}).addTo(map);
  map.fitBounds(routeLayer.getBounds().pad(.18),{maxZoom:8});
  renderTimeline(j);
  selectStop(0,false);
}
searchInput.addEventListener("input",renderList);
categorySelect.addEventListener("change",renderList);
renderList();
const initialJourney=JOURNEYS.find(j=>j.id==="tabernacle")||JOURNEYS[0];
if(initialJourney) selectJourney(initialJourney.id);
else {
  document.getElementById("timeline-heading").textContent="Journey timeline";
  timelineEl.innerHTML='<div class="timeline-empty">No journey data is available yet.</div>';
}

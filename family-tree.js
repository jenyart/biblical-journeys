const svg=document.getElementById("family-tree"),scroll=document.getElementById("tree-scroll"),panel=document.getElementById("person-panel");
const NS="http://www.w3.org/2000/svg", people=BIBLE_PEOPLE, byId=Object.fromEntries(people.map(p=>[p.id,p]));
const generations=Math.max(...people.map(p=>p.gen))+1, colW=185,rowH=105,margin=90;
const maxLane=Math.max(...people.map(p=>p.lane))+1,width=generations*colW+margin*2,height=maxLane*rowH+150;
svg.setAttribute("viewBox",`0 0 ${width} ${height}`);svg.setAttribute("width",width);svg.setAttribute("height",height);
const pos={};for(const p of people){pos[p.id]={x:margin+p.gen*colW,y:85+p.lane*rowH};}
function el(tag,attrs,parent=svg){const n=document.createElementNS(NS,tag);Object.entries(attrs||{}).forEach(([k,v])=>n.setAttribute(k,v));parent.appendChild(n);return n;}
for(let g=0;g<generations;g++){el("text",{x:margin+g*colW,y:28,class:"generation-label","text-anchor":"middle"},svg).textContent=g===0?"BEGINNING":`GENERATION ${g}`;}
const edges=el("g",{class:"edges"});
for(const p of people){for(const pid of p.parents||[]){if(pos[pid]){const a=pos[pid],b=pos[p.id];el("path",{d:`M ${a.x+30} ${a.y+16} C ${a.x+85} ${a.y+45}, ${b.x-70} ${b.y-35}, ${b.x-25} ${b.y-5}`,class:"edge"},edges);}}}
// Marriage / spouse links are shown separately from parent-child descent.
const spouseEdges=el("g",{class:"spouse-edges"});
const spousePairs=new Set();
for(const p of people){for(const sid of p.spouse||[]){const key=[p.id,sid].sort().join(":");if(spousePairs.has(key)||!pos[sid])continue;spousePairs.add(key);const a=pos[p.id],b=pos[sid];el("path",{d:`M ${a.x+16} ${a.y} L ${b.x-16} ${b.y}`,class:"edge spouse"},spouseEdges);}}
const nodes=el("g",{class:"nodes"});let selected="adam";
function radius(p){return p.count==null?18:Math.max(13,Math.min(36,13+Math.sqrt(p.count)*1.7));}
function renderNodes(){nodes.innerHTML="";for(const p of people){const q=pos[p.id],g=el("g",{class:"person-node"+(p.story?" story":"")+(p.id===selected?" selected":""),transform:`translate(${q.x},${q.y})`,tabindex:"0",role:"button","aria-label":p.name},nodes);g.dataset.id=p.id;el("circle",{r:radius(p)},g);el("text",{y:radius(p)+17,class:"node-name"},g).textContent=p.name;el("text",{y:radius(p)+31,class:"node-count"},g).textContent=p.count==null?"ESV count pending":p.count.toLocaleString()+" mentions";g.addEventListener("click",()=>selectPerson(p.id));g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectPerson(p.id);}});}}
function selectPerson(id){selected=id;const p=byId[id];renderNodes();const spouse=(p.spouse||[]).map(x=>byId[x]?.name).filter(Boolean);const children=people.filter(x=>(x.parents||[]).includes(id)).map(x=>x.name);const count=p.count==null?"Not yet verified":p.count.toLocaleString()+" occurrences in the ESV";panel.innerHTML=`<div><div class="eyebrow">BIBLICAL PERSON</div><h2>${p.name}</h2><span class="tag">${p.story?"Narrative / major figure":"Genealogy"}</span><p>${p.summary}</p><div class="refs">Scripture: <a target="_blank" rel="noopener" href="https://www.esv.org/search/?q=${encodeURIComponent(p.refs)}">${p.refs}</a></div><p><strong>Name mentions:</strong> ${count}</p><p><strong>Spouse:</strong> ${spouse.join(", ")||"Not specified here"} &nbsp; · &nbsp; <strong>Children shown:</strong> ${children.join(", ")||"None in this view"}</p></div>`; }
function filter(){const q=document.getElementById("person-search").value.trim().toLowerCase(),stories=document.getElementById("stories-only").checked;nodes.querySelectorAll(".person-node").forEach(n=>{const p=byId[n.dataset.id];n.classList.toggle("filtered",!!q&&!p.name.toLowerCase().includes(q));n.classList.toggle("hidden-story",stories&&!p.story);});}
document.getElementById("person-search").addEventListener("input",filter);document.getElementById("stories-only").addEventListener("change",filter);
renderNodes();selectPerson("adam");document.getElementById("tree-status").textContent=people.length+" people · Genesis 1–27";
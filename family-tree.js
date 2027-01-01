const svg=document.getElementById("family-tree"),scroll=document.getElementById("tree-scroll"),panel=document.getElementById("person-panel");
const NS="http://www.w3.org/2000/svg", people=BIBLE_PEOPLE, byId=Object.fromEntries(people.map(p=>[p.id,p]));
const generations=Math.max(...people.map(p=>p.gen))+1,genH=94,laneW=118,margin=76;
const maxLane=Math.max(...people.map(p=>p.lane))+1,width=maxLane*laneW+margin*2,height=generations*genH+130;
svg.setAttribute("viewBox",`0 0 ${width} ${height}`);svg.setAttribute("width",width);svg.setAttribute("height",height);
const pos={};for(const p of people){pos[p.id]={x:margin+p.lane*laneW,y:75+p.gen*genH};}
function el(tag,attrs,parent=svg){const n=document.createElementNS(NS,tag);Object.entries(attrs||{}).forEach(([k,v])=>n.setAttribute(k,v));parent.appendChild(n);return n;}
for(let g=0;g<generations;g++){el("text",{x:18,y:79+g*genH,class:"generation-label"},svg).textContent=g===0?"BEGINNING":`GEN ${g}`;}
const edges=el("g",{class:"edges"});
for(const p of people){for(const pid of p.parents||[]){if(pos[pid]){const a=pos[pid],b=pos[p.id];el("path",{d:`M ${a.x} ${a.y+23} C ${a.x} ${a.y+58}, ${b.x} ${b.y-58}, ${b.x} ${b.y-23}`,class:"edge"},edges);}}}
// Marriage / spouse links are shown separately from parent-child descent.
const spouseEdges=el("g",{class:"spouse-edges"});
const spousePairs=new Set();
for(const p of people){for(const sid of p.spouse||[]){const key=[p.id,sid].sort().join(":");if(spousePairs.has(key)||!pos[sid])continue;spousePairs.add(key);const a=pos[p.id],b=pos[sid];const left=a.x<b.x?a:b,right=a.x<b.x?b:a;el("path",{d:`M ${left.x+20} ${left.y} L ${right.x-20} ${right.y}`,class:"edge spouse"},spouseEdges);}}
const nodes=el("g",{class:"nodes"});let selected="adam";
function radius(p){return p.count==null?(p.story?16:13):Math.max(12,Math.min(29,12+Math.sqrt(p.count)*1.25));}
function nameSize(p){return p.count==null?(p.story?12:10):Math.max(9,Math.min(17,9+Math.log10(p.count+1)*2.1));}
function renderNodes(){nodes.innerHTML="";for(const p of people){const q=pos[p.id],g=el("g",{class:"person-node"+(p.story?" story":"")+(p.id===selected?" selected":""),transform:`translate(${q.x},${q.y})`,tabindex:"0",role:"button","aria-label":p.name},nodes);g.dataset.id=p.id;el("circle",{r:radius(p)},g);el("text",{y:radius(p)+15,class:"node-name","font-size":nameSize(p)},g).textContent=p.name;el("text",{y:radius(p)+27,class:"node-count"},g).textContent=p.count==null?"":p.count.toLocaleString();g.addEventListener("click",()=>selectPerson(p.id));g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectPerson(p.id);}});}}
function selectPerson(id){selected=id;const p=byId[id];renderNodes();const spouse=(p.spouse||[]).map(x=>byId[x]?.name).filter(Boolean);const children=people.filter(x=>(x.parents||[]).includes(id)).map(x=>x.name);const count=p.count==null?"Not yet verified":p.count.toLocaleString()+" occurrences in the ESV";panel.innerHTML=`<div><div class="eyebrow">BIBLICAL PERSON</div><h2>${p.name}</h2><span class="tag">${p.story?"Narrative / major figure":"Genealogy"}</span><p>${p.summary}</p><div class="refs">Scripture: <a target="_blank" rel="noopener" href="https://www.esv.org/search/?q=${encodeURIComponent(p.refs)}">${p.refs}</a></div><p><strong>Name mentions:</strong> ${count}</p><p><strong>Spouse:</strong> ${spouse.join(", ")||"Not specified here"} &nbsp; · &nbsp; <strong>Children shown:</strong> ${children.join(", ")||"None in this view"}</p></div>`; }
function filter(){const q=document.getElementById("person-search").value.trim().toLowerCase(),stories=document.getElementById("stories-only").checked;nodes.querySelectorAll(".person-node").forEach(n=>{const p=byId[n.dataset.id];n.classList.toggle("filtered",!!q&&!p.name.toLowerCase().includes(q));n.classList.toggle("hidden-story",stories&&!p.story);});}
document.getElementById("person-search").addEventListener("input",filter);document.getElementById("stories-only").addEventListener("change",filter);
renderNodes();selectPerson("adam");document.getElementById("tree-status").textContent=people.length+" people · Genesis through David";
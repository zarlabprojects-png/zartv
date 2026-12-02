(function(){

var CATS=["Bangla","Sports","News","Movie","Kids","Music","Islamic","Documentary","Other"],pal=["#ff2d95","#7a5cff","#ff7a1a","#00a8cc","#e0245e","#2a9d5c","#f5a300","#3b82f6","#d946ef","#14b8a6","#ef4444","#6366f1"],k=0,SEC=location.protocol==="https:",CH=[],BY={};
function add(n,c,u){var o={n:n,l:n.toLowerCase(),c:c,col:pal[k%pal.length],col2:pal[(k++*5+4)%pal.length],u:u,i:c+"|"+n};CH.push(o);BY[o.i]=o}
add("ZA Live","Bangla",["zalive:"]);CH[0].logo="za-live.jpg";CH[0].xl=1;add("ZA DVD","Bangla",["zadvd:"]);CH[1].logo="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzFkNGVkOCIvPjxzdG9wIG9mZnNldD0iLjU1IiBzdG9wLWNvbG9yPSIjNWIyMWI2Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjOWQxNzRkIi8+PC9saW5lYXJHcmFkaWVudD4KPHJhZGlhbEdyYWRpZW50IGlkPSJnbCIgY3g9Ii41IiBjeT0iLjQyIiByPSIuNiI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9Ii4zMiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmZiIgc3RvcC1vcGFjaXR5PSIwIi8+PC9yYWRpYWxHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJzdiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZiIvPjxzdG9wIG9mZnNldD0iLjQ1IiBzdG9wLWNvbG9yPSIjY2ZkOGVhIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjOGU5YWI4Ii8+PC9saW5lYXJHcmFkaWVudD4KPGNsaXBQYXRoIGlkPSJjcCI+PGNpcmNsZSBjeD0iMTAwIiBjeT0iODQiIHI9IjY0Ii8+PC9jbGlwUGF0aD4KPGZpbHRlciBpZD0iYmwiIHg9Ii0xMCUiIHk9Ii0xMCUiIHdpZHRoPSIxMjAlIiBoZWlnaHQ9IjEyMCUiPjxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249IjQiLz48L2ZpbHRlcj48L2RlZnM+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSJ1cmwoI2JnKSIvPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSJ1cmwoI2dsKSIvPgo8ZWxsaXBzZSBjeD0iMTAwIiBjeT0iMTU2IiByeD0iNTIiIHJ5PSI3IiBmaWxsPSIjMDAwIiBvcGFjaXR5PSIuMjgiLz4KPGNpcmNsZSBjeD0iMTAwIiBjeT0iODQiIHI9IjY2IiBmaWxsPSJ1cmwoI3N2KSIvPgo8ZyBjbGlwLXBhdGg9InVybCgjY3ApIj48ZyBmaWx0ZXI9InVybCgjYmwpIiBvcGFjaXR5PSIuNjIiPjxnPjxwYXRoIGQ9Ik0xMDAgODRMMTAwLjAgMTguMEE2NiA2NiAwIDAgMSAxMzMuMCAyNi44WiIgZmlsbD0iIzIyZDNlZSIvPjxwYXRoIGQ9Ik0xMDAgODRMMTMzLjAgMjYuOEE2NiA2NiAwIDAgMSAxNTcuMiA1MS4wWiIgZmlsbD0iIzM4YmRmOCIvPjxwYXRoIGQ9Ik0xMDAgODRMMTU3LjIgNTEuMEE2NiA2NiAwIDAgMSAxNjYuMCA4NC4wWiIgZmlsbD0iIzgxOGNmOCIvPjxwYXRoIGQ9Ik0xMDAgODRMMTY2LjAgODQuMEE2NiA2NiAwIDAgMSAxNTcuMiAxMTcuMFoiIGZpbGw9IiNjMDg0ZmMiLz48cGF0aCBkPSJNMTAwIDg0TDE1Ny4yIDExNy4wQTY2IDY2IDAgMCAxIDEzMy4wIDE0MS4yWiIgZmlsbD0iI2Y0NzJiNiIvPjxwYXRoIGQ9Ik0xMDAgODRMMTMzLjAgMTQxLjJBNjYgNjYgMCAwIDEgMTAwLjAgMTUwLjBaIiBmaWxsPSIjZmI3MTg1Ii8+PHBhdGggZD0iTTEwMCA4NEwxMDAuMCAxNTAuMEE2NiA2NiAwIDAgMSA2Ny4wIDE0MS4yWiIgZmlsbD0iI2ZiYmYyNCIvPjxwYXRoIGQ9Ik0xMDAgODRMNjcuMCAxNDEuMkE2NiA2NiAwIDAgMSA0Mi44IDExNy4wWiIgZmlsbD0iI2EzZTYzNSIvPjxwYXRoIGQ9Ik0xMDAgODRMNDIuOCAxMTcuMEE2NiA2NiAwIDAgMSAzNC4wIDg0LjBaIiBmaWxsPSIjMzRkMzk5Ii8+PHBhdGggZD0iTTEwMCA4NEwzNC4wIDg0LjBBNjYgNjYgMCAwIDEgNDIuOCA1MS4wWiIgZmlsbD0iIzIyZDNlZSIvPjxwYXRoIGQ9Ik0xMDAgODRMNDIuOCA1MS4wQTY2IDY2IDAgMCAxIDY3LjAgMjYuOFoiIGZpbGw9IiM2MGE1ZmEiLz48cGF0aCBkPSJNMTAwIDg0TDY3LjAgMjYuOEE2NiA2NiAwIDAgMSAxMDAuMCAxOC4wWiIgZmlsbD0iI2E3OGJmYSIvPjwvZz48L2c+PC9nPgo8Y2lyY2xlIGN4PSIxMDAiIGN5PSI4NCIgcj0iNjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii44NSIgc3Ryb2tlLXdpZHRoPSIyIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9Ijg0IiByPSI0NiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjI4IiBzdHJva2Utd2lkdGg9IjEiLz4KPGNpcmNsZSBjeD0iMTAwIiBjeT0iODQiIHI9IjI0IiBmaWxsPSJ1cmwoI3N2KSIgc3Ryb2tlPSIjOGU5YWI4IiBzdHJva2Utd2lkdGg9IjEuNSIvPgo8Y2lyY2xlIGN4PSIxMDAiIGN5PSI4NCIgcj0iMTYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii44IiBzdHJva2Utd2lkdGg9IjEuNSIvPgo8Y2lyY2xlIGN4PSIxMDAiIGN5PSI4NCIgcj0iOCIgZmlsbD0iIzNiMWE4YSIgc3Ryb2tlPSIjNmI3Njk0IiBzdHJva2Utd2lkdGg9IjEuMiIvPgo8cGF0aCBkPSJNNTQgNTJBNTIgNTIgMCAwIDEgOTYgMjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9Ii43NSIvPgo8cGF0aCBkPSJNMTUwIDExOEE1MiA1MiAwIDAgMSAxMjQgMTM4IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBvcGFjaXR5PSIuNDUiLz4KPGcgZm9udC1mYW1pbHk9IkFyaWFsIEJsYWNrLEFyaWFsLHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSI5MDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iMjkiIGxldHRlci1zcGFjaW5nPSIxIj48dGV4dCB4PSIxMDAiIHk9IjE4MSIgZmlsbD0iIzAwMCIgb3BhY2l0eT0iLjMiPlpBIERWRDwvdGV4dD48dGV4dCB4PSIxMDAiIHk9IjE3OSIgZmlsbD0iI2ZmZiI+WkEgRFZEPC90ZXh0PjwvZz4KPHJlY3QgeD0iNjYiIHk9IjE4NiIgd2lkdGg9IjY4IiBoZWlnaHQ9IjQiIHJ4PSIyIiBmaWxsPSIjZmJiZjI0Ii8+PC9zdmc+";CH[1].xl=1;
var $=function(i){return document.getElementById(i)};
var video=$("video"),grid=$("grid"),catsEl=$("cats"),now=$("now");
var PQ={},PT=0;function fl(){clearTimeout(PT);PT=0;for(var k in PQ){try{localStorage.setItem(k,PQ[k])}catch(e){}}PQ={}}function sv(k,v){try{PQ[k]=JSON.stringify(v)}catch(e){return false}if(!PT)PT=setTimeout(fl,400);return true}addEventListener("pagehide",fl);document.addEventListener("visibilitychange",function(){if(document.hidden)fl()});function ld(k,f){try{var v=JSON.parse(k in PQ?PQ[k]:localStorage.getItem(k));return v==null?f:v}catch(e){return f}}

var favs=ld("p2_fav",[]),theme=ld("p2_theme","dark"),cur=null,curS=0,hls=null,cat="all",q="",tok=0,base="";
var SV='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">',SUN=SV+'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></svg>',MOON=SV+'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>',HS='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.7 1.1 4.6 2.7h2C13.9 6.1 15.6 5 17.6 5 21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z"/></svg>';function ap(){document.documentElement.classList.toggle("light",theme==="light");try{document.querySelector('meta[name=theme-color]').setAttribute("content",theme==="light"?"#f6e8fa":"#171533")}catch(e){}$("bT").innerHTML=theme==="light"?SUN:MOON}
$("bT").onclick=function(){theme=theme==="light"?"dark":"light";sv("p2_theme",theme);ap()};
var CPAL=[["#ff4fa3","#e11d74","#ff7a1a"],["#35d986","#0a9d5c","#14b8a6"],["#ffb020","#ea580c","#f59e0b"],["#5b9bff","#2563eb","#06b6d4"],["#c084fc","#7c3aed","#d946ef"],["#ffd23f","#f59e0b","#ef6c00"],["#f06bff","#c026d3","#ec4899"],["#1de9b6","#047857","#10b981"],["#9aa7ff","#4f46e5","#0ea5e9"],["#ff6b6b","#dc2626","#f97316"],["#2fd0f0","#0284c7","#6366f1"],["#ff4d6d","#e11d48","#be123c"]];
function catList(){var n={},o=[];CH.forEach(function(c){if(DEAD[c.i]===1)return;n[c.c]=(n[c.c]||0)+1});CATS.forEach(function(x){if(n[x]&&x!=="Other")o.push(x)});Object.keys(n).filter(function(x){return CATS.indexOf(x)<0&&x!=="Other"}).sort(function(a,b){return n[b]-n[a]||(a<b?-1:1)}).forEach(function(x){o.push(x)});if(n.Other)o.push("Other");return{o:o,n:n}}
var addB=null;
function updAdd(){if(!addB)return;var f=!!cur&&favs.indexOf(cur.i)>=0;addB.classList.toggle("on",f);addB.lastChild.textContent=f?"Added":"Add";addB.style.opacity=cur?"":".55";addB.setAttribute("aria-pressed",f?"true":"false")}
function mkAdd(){var b=document.createElement("button");b.className="chip";b.id="fadd";b.innerHTML=HS.replace("<svg ",'<svg width="14" height="14" style="vertical-align:-2px;margin-right:5px" ')+"<span>Add</span>";b.style.setProperty("--cc","#ff4d6d");b.style.setProperty("--a","#e11d48");b.style.setProperty("--b","#ff7a1a");
b.onclick=function(){if(!cur)return;var x=favs.indexOf(cur.i);if(x<0)favs.push(cur.i);else favs.splice(x,1);sv("p2_fav",favs);updAdd();if(cat==="fav")rGrid()};addB=b;setTimeout(updAdd,0);return b}
var adm=false;try{adm=sessionStorage.getItem("zadm")==="1"}catch(e){}
function rCats(){var cl=catList(),items=[["all","All"],["fav","♥ Favourite"]].concat(recs.length?[["rec","🕘 Recent"]]:[]).concat(cl.o.map(function(n){return[n,n,cl.n[n]]})).concat(adm?[["zar","ZAR"],["dvd","DVD"],["lv","ZA LIVE"]]:[]);if(cat!=="all"&&cat!=="fav"&&cat!=="rec"&&cl.o.indexOf(cat)<0)cat="all";catsEl.innerHTML="";
items.forEach(function(it,ix){if(it[0]==="fav")catsEl.appendChild(mkAdd());var b=document.createElement("button");b.className="chip"+(it[0]===cat?" on":"");b.textContent=it[1];if(it[2]){var m=document.createElement("small");m.className="cn";m.textContent=it[2];b.appendChild(m)}var p=CPAL[ix%CPAL.length];if(ix>=CPAL.length){var h=(ix*47)%360;p=["hsl("+h+" 90% 65%)","hsl("+h+" 80% 42%)","hsl("+((h+40)%360)+" 85% 50%)"]}b.style.setProperty("--cc",p[0]);b.style.setProperty("--a",p[1]);b.style.setProperty("--b",p[2]);b.onclick=function(){if(it[0]==="zar"){openZ();return}if(it[0]==="dvd"){dvOpen();return}if(it[0]==="lv"){lvOpen();return}cat=it[0];rCats();rGrid()};catsEl.appendChild(b)});var o2=catsEl.querySelector(".chip.on");if(o2){var cb=catsEl.getBoundingClientRect(),ob=o2.getBoundingClientRect();if(catsEl.scrollWidth>catsEl.clientWidth+2)catsEl.scrollLeft+=ob.left-cb.left-(cb.width-ob.width)/2;else if(ob.bottom>cb.bottom||ob.top<cb.top)catsEl.scrollTop+=ob.top-cb.top-8}}
function zs(t){$("zst").textContent=t}
function openZ(){$("zm").classList.add("on");$("zp").style.display="";$("zq").style.display="none";$("zt").textContent="ZAR";$("zpw").value="";zs("");setTimeout(function(){$("zpw").focus()},50)}
function lsPut(key,name,items){var seen={},it=items.filter(function(e){var s=e[0]+"|"+e[2];if(seen[s])return false;seen[s]=1;return true});if(!it.length)return 0;LS=LS.filter(function(l){return l.k!==key});LS.push({k:key,n:name,it:it});return it.length}
var GAS=(window.ZA_CONFIG&&window.ZA_CONFIG.gas)||"",ZPW="",SRVN=0;
function gasOn(){return /^https:\/\//.test(GAS)}
function gasPost(o){if(!gasOn())return Promise.reject("nourl");o.pass=ZPW;return fetch(GAS,{method:"POST",headers:{"content-type":"text/plain;charset=utf-8"},body:JSON.stringify(o),credentials:"omit",referrerPolicy:"no-referrer"}).then(function(r){return r.json()}).then(function(j){if(j.error)throw j.error;return j})}
function lsPush(){return gasPost({act:"lists",lists:LS}).then(function(j){if(!j.ok)throw"err";SRVN=0;return 1})}
function lsDone(msg){sv("p2_lists",LS);rebuild();lsRender();loadLogos();zs("Saving to Google Drive...");lsPush().then(function(){zs(msg+" (visible to everyone)")}).catch(function(e){zs(e==="nourl"?"Warning: no Apps Script link is set in index.html, so this is saved only on your phone.":"Warning: not saved to Drive, only on your phone. Check that the password and the Apps Script deployment are correct.")})}
function lsRender(){var b=$("zl2");b.innerHTML="";LS.forEach(function(l,i){var d=document.createElement("div");d.className="di";var s=document.createElement("span");s.textContent=l.n;var m=document.createElement("i");m.textContent=l.it.length+" channels";var x=document.createElement("button");x.textContent="✕";x.setAttribute("aria-label","Delete");x.onclick=function(){lsDel(i)};d.appendChild(s);d.appendChild(m);d.appendChild(x);b.appendChild(d)})}
function lsDel(i){var l=LS[i];if(!confirm("\""+l.n+"\" list and its "+l.it.length+" channels — delete?"))return;LS.splice(i,1);lsDone("\""+l.n+"\" deleted")}
function stop(){tok++;cur=null;HC=null;if(zp){try{zp.destroy()}catch(e){}zp=null}try{video.pause()}catch(e){}if(hls){hls.destroy();hls=null}video.onended=video.onerror=video.onloadedmetadata=null;video.srcObject=null;try{video.removeAttribute("src");video.load()}catch(e){}base="";now.textContent="";wmS(0);offH();updAdd()}
function rebuild(){CH.length=2;BY={};BY[CH[0].i]=CH[0];BY[CH[1].i]=CH[1];k=2;LS.forEach(function(l){mergeEx(l.it)});CH.forEach(function(c){if(BS[c.i]!=null)c.bs=BS[c.i];if(SP[c.i]!=null)c.sp=SP[c.i]});
if(cur){if(BY[cur.i])cur=BY[cur.i];else stop()}rCats();preLogos();rGrid();if(LGC&&LGC.m)useLogos(LGC.m)}
var zF=0,zL=0;$("zok").onclick=function(){var p=$("zpw").value.trim();if(!p)return;if(Date.now()<zL){$("zpw").value="";$("zpw").placeholder="Too many wrong attempts, try again later";return}ZPW=p;$("zok").disabled=true;gasPost({act:"auth"}).then(function(){$("zok").disabled=false;zF=0;if(SRVN&&LS.length)lsPush().then(function(){zs("Previous lists saved to the server, now visible to everyone")}).catch(function(){});$("zp").style.display="none";$("zq").style.display="";$("zt").textContent="ZAR • Add & delete M3U";lsRender();zs(LS.length?"":"No M3U added yet")}).catch(function(e){$("zok").disabled=false;ZPW="";zF++;if(zF>=5){zL=Date.now()+Math.min(600000,30000*Math.pow(2,zF-5))}$("zpw").value="";$("zpw").placeholder=e==="locked"?"Too many wrong attempts, try again later":e==="auth"?"Wrong password, try again":"Connection problem, try again"})};
$("zpw").onkeydown=function(e){if(e.key==="Enter")$("zok").onclick()};
$("zcx").onclick=$("zdn").onclick=function(){$("zm").classList.remove("on")};
$("zm").onclick=function(e){if(e.target.id==="zm")$("zm").classList.remove("on")};
$("zf").onchange=function(){var fs=[].slice.call(this.files),inp=this,n=0,ad=0;if(!fs.length)return;zs("Reading...");function fin(){if(++n<fs.length)return;inp.value="";if(ad)lsDone(ad+" lists added");else zs("No channels found")}
fs.forEach(function(f){var r=new FileReader();r.onload=function(){if(lsPut("f:"+f.name,f.name,parseM3(String(r.result))))ad++;fin()};r.onerror=fin;r.readAsText(f)})};
$("zad").onclick=function(){var u=$("zu").value.trim();if(!/^https?:/i.test(u)){zs("Enter a valid link");return}zs("Downloading...");fetch(u).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){var nm=u;try{var p=new URL(u),f=p.pathname.split("/").pop();nm=p.hostname+(f?"/"+f:"")}catch(e){}
if(lsPut("u:"+u,nm,parseM3(t))){$("zu").value="";lsDone("List added from link")}else zs("No channels found in the link")}).catch(function(){zs("Could not open the link (the site may have blocked access). Download the file and add it with the file button.")})};
$("zcl").onclick=function(){if(!LS.length){zs("Nothing to delete");return}if(!confirm("Delete all "+LS.length+" added M3U lists?"))return;LS=[];lsDone("All deleted")};
var LIO=window.IntersectionObserver?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){LIO.unobserve(e.target);var f=e.target._lg;e.target._lg=null;if(f)f()}})},{rootMargin:"300px"}):null;
var lfT=0,LGX=ld("p2_lgx",{}),lxT=0,LGC=ld("p2_logos4",null),LGA="https://iptv-org.github.io/api/",lgBusy=0;
function lgSlug(n){return cl(n).toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}
function lgGuess(c){var sg=lgSlug(c.n);if(sg.length<2)return[];var b="https://raw.githubusercontent.com/tv-logo/tv-logos/main/countries/";return[b+"bangladesh/"+sg+"-bd.png",b+"india/"+sg+"-in.png",b+"international/"+sg+"-int.png"]}
function lgLoad(box,urls,i,c){if(i>=urls.length){lgFail(box);return}var im=new Image();im.referrerPolicy="no-referrer";im.decoding="async";try{im.fetchPriority="low"}catch(e){}im.alt="";
im.onload=function(){if(box.querySelector("img"))return;box.classList.add("lg");box.appendChild(im);if(c&&urls[i].indexOf("tv-logos")>0){LGX[c.i]=urls[i];clearTimeout(lxT);lxT=setTimeout(function(){sv("p2_lgx",LGX)},1000)}};
im.onerror=function(){lgLoad(box,urls,i+1,c)};im.src=urls[i]}
function lgFail(box){var d=box.parentNode&&box.parentNode.dataset&&box.parentNode.dataset.id,c=d&&BY[d];if(!c)return;
if(!c.gx){c.gx=1;if(LGX[c.i]){lgLoad(box,[LGX[c.i]],0,null);return}if(LGX[c.i]!==0){var g=lgGuess(c);if(g.length){lgLoad(box,g,0,c);setTimeout(function(){if(!box.querySelector("img")&&LGX[c.i]==null){LGX[c.i]=0;sv("p2_lgx",LGX)}},9000);return}}}
if(c.xl&&!c.nf){c.nf=1;c.xl=0;c.logo=null;clearTimeout(lfT);lfT=setTimeout(loadLogos,600)}}
function lgNone(box,c){if(c.gx||LGX[c.i]===0)return;if(LGX[c.i]){c.gx=1;lgLoad(box,[LGX[c.i]],0,null);return}lgFail(box)}
function lg(box,u){var raw=u;if(SEC&&u.indexOf("http:")===0)u="https:"+u.slice(5);var d=box.parentNode&&box.parentNode.dataset&&box.parentNode.dataset.id,c=d&&BY[d];var go=function(){var urls=[u];if(raw.indexOf("http")===0)urls.push("https://wsrv.nl/?url="+encodeURIComponent(raw)+"&w=160&h=160&fit=contain&output=png");lgLoad(box,urls,0,c)};if(LIO){box._lg=go;LIO.observe(box)}else go()}
function cl(s){return s.replace(/[\(\[\{][^\)\]\}]*[\)\]\}]/g," ").replace(/\b(hd|sd|fhd|uhd|4k|hevc|plus|premium|live|bd|india|bangla|bengali)\b/ig," ")}
function nk(s){return s.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]/g,"")}
function nk2(s){var r=nk(cl(s)).replace(/(hd|tv|channel|live)+$/,"").replace(/^tv/,"");return r.length>2?r:""}
function useLogos(m){CH.forEach(function(c){if(m[c.i]&&!c.xl)c.logo=m[c.i]});var cs=grid.querySelectorAll(".card");for(var i=0;i<cs.length;i++){var c=BY[cs[i].dataset.id],b=cs[i].children[0];if(c&&c.logo&&!b.querySelector("img"))lg(b,c.logo)}}
function lgMatch(z){var A=z.A,M=z.M,Q=z.Q;return Promise.all([fetch(A+"channels.json").then(function(r){return r.json()}),fetch(A+"logos.json").then(function(r){return r.json()})]).then(function(r){
var lm={};r[1].forEach(function(l){if(!l.url)return;var o=lm[l.channel];if(!o||(o.feed&&!l.feed))lm[l.channel]=l});
var idx={};r[0].forEach(function(h){var l=lm[h.id];if(!l||h.closed)return;var sc=h.country==="BD"?2:h.country==="IN"?1:0;[h.name].concat(h.alt_names||[]).forEach(function(n){[nk(n),nk2(n),nk(cl(n))].forEach(function(k){if(k&&(!idx[k]||idx[k].s<sc))idx[k]={s:sc,u:l.url}})})});
var m={},q={},k0;for(k0 in M)m[k0]=M[k0];for(k0 in Q)q[k0]=1;z.c.forEach(function(c){var n=c[1],a=nk(n),b=nk2(n),d=nk(cl(n)),h=idx[a]||(d&&idx[d])||(b&&idx[b]);if(!h&&d.length>=5){var bs=-1;for(var k in idx){if(k.length>=5&&Math.abs(k.length-d.length)<=3&&(k.indexOf(d)===0||d.indexOf(k)===0)&&idx[k].s>bs){bs=idx[k].s;h=idx[k]}}}q[c[0]]=1;if(h)m[c[0]]=h.u});return{m:m,q:q}})}
function lgRun(z,cb){if(window.Worker&&window.Blob&&window.URL){try{var u=URL.createObjectURL(new Blob([[cl,nk,nk2,lgMatch].join(";")+";onmessage=function(e){lgMatch(e.data).then(function(r){postMessage(r)},function(){postMessage(null)})}"],{type:"text/javascript"})),w=new Worker(u),fin=function(r){w.terminate();URL.revokeObjectURL(u);cb(r)};w.onmessage=function(e){fin(e.data)};w.onerror=function(){fin(null)};w.postMessage(z);return}catch(e){}}lgMatch(z).then(cb,function(){cb(null)})}
function loadLogos(){if(!CH.some(function(c){return!c.xl}))return;var C=LGC,now=Date.now(),M=(C&&C.m)||{},Q=(C&&C.q)||{};if(C&&C.m)useLogos(C.m);var miss=CH.some(function(c){return!c.xl&&!M[c.i]&&!Q[c.i]});if(!miss&&C&&now-C.t<6048e5)return;
var cn=navigator.connection;if(cn&&(cn.saveData||/(^|-)(2|3)g/.test(cn.effectiveType||"")))return;
if(lgBusy){lgBusy=2;return}lgBusy=1;
lgRun({A:LGA,M:M,Q:Q,c:CH.filter(function(c){return!c.xl}).map(function(c){return[c.i,c.n]})},function(r){var w=lgBusy;lgBusy=0;if(r){LGC={t:now,m:r.m,q:r.q};sv("p2_logos4",LGC);useLogos(r.m)}if(w===2)loadLogos()})}
var LS=ld("p2_lists",[]);
function mcat(g){var r=(g||"").split(/[;|,]/)[0].replace(/\s+/g," ").trim(),x=r.toLowerCase();if(!x||/^(undefined|null|none|uncategori[sz]ed|general|other|others|misc)$/.test(x))return"Other";return /news|খবর/.test(x)?"News":/sport|cricket|football|খেলা/.test(x)?"Sports":/movie|film|cinema|সিনেমা/.test(x)?"Movie":/kid|cartoon|child|anim|শিশু/.test(x)?"Kids":/music|song|গান/.test(x)?"Music":/islam|quran|relig|ইসলাম/.test(x)?"Islamic":/^(bangla|bengali|bangladesh?|bd)$/.test(x)?"Bangla":r.length>22?r.slice(0,22):r}
function gcat(n,c){if(c!=="Other")return c;n=n.toLowerCase();var R=[["Islamic",/islam|quran|makkah|madina|iqra|hadith|deen|huda|peace tv|ahlebait/],["News",/news|খবর|24 ?ghanta|abp|ananda|tv ?9|cnn|bbc|aljazeera|al jazeera|jamuna|somoy|ekattor|dw |wion|republic|aaj tak|ndtv/],["Sports",/sport|cricket|football|\bt ?sports|ten ?[123]|espn|\bpsl\b|ipl|wwe|dd sports|eurosport/],["Kids",/kids|cartoon|toon|nick|pogo|jungle|zoo ?moo|disney|chutti|baby|hungama|chorki kids|motu|doraemon/],["Music",/music|hits|\bhit\b|mtv|9xm|songs|gaan|b4u|yre|vevo|radio/],["Movie",/movie|cinema|film|hollyw|bolly|action|sheemaroo|hbo|\bmax\b|cine|gold|thriller/],["Documentary",/document|discover|wild|nat ?geo|national geographic|history|animal|earth|travel|science|planet|tlc/],["Bangla",/bangla|bengali|kolkata|jalsha|zee bangla|colors bangla|sun bangla|rupasi|aakash|channel ?i|\batn\b|\bntv\b|\brtv\b|gazi|dhaka|deepto|boishakhi|independent|maasranga|btv|amar|rongeen/]];for(var i=0;i<R.length;i++)if(R[i][1].test(n))return R[i][0];return c}
function mergeEx(list){var lf={};list.forEach(function(e){if(e[3])lf[e[3]]=(lf[e[3]]||0)+1});var by={};CH.forEach(function(c){var k=nk(c.n);if(!by[k])by[k]=c});
list.forEach(function(e){var sp=typeof e[4]==="number"?e[4]:null;if(e[3]&&lf[e[3]]>=3)e=[e[0],e[1],e[2],""];var k=nk(e[0]),c=by[k];if(c){if(sp!=null&&(c.sp==null||sp<c.sp))c.sp=sp;if(c.u.indexOf(e[2])>=0)return;var s=c.u.indexOf("");if(s>=0)c.u[s]=e[2];else return;if(e[3]&&!c.xl){c.logo=e[3];c.xl=1}return}
add(e[0],gcat(e[0],mcat(e[1])),[e[2],"",""]);c=CH[CH.length-1];if(sp!=null)c.sp=sp;if(e[3]){c.logo=e[3];c.xl=1}by[k]=c})}
function safeLg(u){u=String(u||"").trim();if(!/^https?:\/\//i.test(u)||u.length>600)return"";return u.replace(/["'\\()<>\s]/g,function(c){return"%"+c.charCodeAt(0).toString(16).toUpperCase()})}function parseM3(t){var out=[],inf=null;t.split(/\r?\n/).forEach(function(l){l=l.trim();if(!l)return;if(l.indexOf("#EXTINF")===0){var nm=l.slice(l.lastIndexOf(",")+1).trim(),lg=(l.match(/tvg-logo="([^"]*)"/)||[])[1]||"",g=(l.match(/group-title="([^"]*)"/)||[])[1]||"";if(!nm)nm=(l.match(/tvg-name="([^"]*)"/)||[])[1]||"";inf=[nm.replace(/[\u0000-\u001f\u007f]/g,"").slice(0,120),g.replace(/[\u0000-\u001f\u007f]/g,"").slice(0,80),safeLg(lg)]}else if(l[0]!=="#"&&/^https?:/i.test(l)){if(inf&&inf[0])out.push([inf[0],inf[1],l,inf[2]]);inf=null}});return out}
LS.forEach(function(l){mergeEx(l.it)});
(gasOn()?fetch(GAS,{cache:"no-store"}):Promise.reject()).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(j&&Array.isArray(j.lists)){var same=JSON.stringify(j.lists)===JSON.stringify(LS);LS=j.lists;if(same)return;sv("p2_lists",LS);rebuild();if($("zm").classList.contains("on"))lsRender()}else SRVN=1}).catch(function(){});
var DEAD=ld("p2_dead",{}),BS=ld("p2_bs",{}),SP=ld("p2_sp",{});CH.forEach(function(c){if(BS[c.i]!=null)c.bs=BS[c.i];if(SP[c.i]!=null)c.sp=SP[c.i]});
function tst(u,to){if(u==="zalive:"||u==="zadvd:")return Promise.resolve(0);return new Promise(function(res){var v=document.createElement("video"),h=null,t0=Date.now(),fin=0,tm;v.muted=true;v.setAttribute("playsinline","");v.preload="auto";
function end(r){if(fin)return;fin=1;clearTimeout(tm);v.onloadeddata=v.onplaying=v.onerror=null;try{v.pause()}catch(e){}if(h){try{h.destroy()}catch(e){}}try{v.removeAttribute("src");v.load()}catch(e){}res(r)}
v.onloadeddata=v.onplaying=function(){end(Date.now()-t0)};v.onerror=function(){end(-1)};tm=setTimeout(function(){end(-1)},to||9000);
if(window.Hls&&Hls.isSupported()&&!/\.(mp4|webm|m4v|mov|mkv|ts)(\?|#|$)/i.test(u)){h=new Hls({startLevel:0,enableWorker:true,maxBufferLength:4,manifestLoadingMaxRetry:0,levelLoadingMaxRetry:0,fragLoadingMaxRetry:0});h.on(Hls.Events.ERROR,function(e,d){if(d.fatal)end(-1)});h.on(Hls.Events.MANIFEST_PARSED,function(){v.play().catch(function(){})});h.loadSource(u);h.attachMedia(v)}
else{v.src=u;v.play().catch(function(){})}})}
var scan=false,cst=$("cst"),cgo=$("cgo"),scG=0;
function chkOne(c,to){var i=0;function nx(){if(i>=3)return Promise.resolve(null);var s=i++;if(!c.u[s]||!ok(c.u[s]))return nx();return tst(c.u[s],to).then(function(ms){return ms>=0?{s:s,ms:ms}:nx()})}return nx()}
function runPass(arr,to,my,st,lb){var q=arr.slice(),bad=[];st.done=0;st.tot=arr.length;
function w(){if(!scan||my!==scG||!q.length)return Promise.resolve();var c=q.shift();return chkOne(c,to).then(function(r){if(!scan||my!==scG)return;st.done++;if(!navigator.onLine)st.off=1;if(r){st.live++;c.bs=r.s;BS[c.i]=r.s;c.sp=r.ms;SP[c.i]=r.ms;DEAD[c.i]=0}else bad.push(c);cst.textContent=lb+st.done+"/"+st.tot+" • Working "+st.live;if(st.done%15===0){sv("p2_bs",BS);sv("p2_sp",SP)}return w()})}
var ws=[];for(var j=0;j<6;j++)ws.push(w());return Promise.all(ws).then(function(){return bad})}
function spv(c){var u=c.u[0];if(u==="zalive:"||u==="zadvd:")return-1;return c.sp!=null?c.sp:1e9}
function spSort(a){return a.map(function(c,i){return[c,i]}).sort(function(x,y){return spv(x[0])-spv(y[0])||x[1]-y[1]}).map(function(p){return p[0]})}
function scanEnd(bad,st){scan=false;cgo.textContent="✔";cst.textContent="";sv("p2_bs",BS);sv("p2_sp",SP);
if(st.off||!st.live){toast("Internet problem, nothing was deleted. Try again.",3500);rCats();rGrid();return}
if(!bad.length){toast("All "+st.live+" channels are working",3000);rCats();rGrid();return}
var n=bad.length,dk={},sk={};bad.forEach(function(c){dk[nk(c.n)]=1});
if(gasOn()&&ZPW){CH.forEach(function(c){if(c.sp!=null&&!dk[nk(c.n)])sk[nk(c.n)]=c.sp});
LS.forEach(function(l){l.it=l.it.filter(function(e){return!dk[nk(e[0])]}).map(function(e,i){var s=sk[nk(e[0])],r=[e[0],e[1],e[2],e[3]||""];if(s!=null)r.push(s);r.i=i;return r}).sort(function(x,y){return(x.length>4?x[4]:1e9)-(y.length>4?y[4]:1e9)||x.i-y.i}).map(function(r){return r.slice(0,r.length)})});
LS=LS.filter(function(l){return l.it.length});sv("p2_lists",LS);rebuild();loadLogos();toast(n+" dead channels deleted, saving for everyone...",3500);
lsPush().then(function(){toast(n+" dead channels deleted for everyone • "+st.live+" working",4000)}).catch(function(){toast("Deleted here, but not saved to Drive. Check the password and try again.",5000)})}
else{bad.forEach(function(c){DEAD[c.i]=1});sv("p2_dead",DEAD);rCats();rGrid();toast(n+" dead channels hidden on this device. Log in from ZAR first to delete them for everyone.",5000)}}
function chkAll(){if(scan){scan=false;scG++;cgo.textContent="✔";cst.textContent="";sv("p2_bs",BS);sv("p2_sp",SP);rCats();rGrid();return}
if(!navigator.onLine){toast("No internet connection");return}
stop();scan=true;var my=++scG,st={live:0,off:0,done:0,tot:0};cgo.textContent="■";
var all=CH.filter(function(c){return c.u[0]!=="zalive:"&&c.u[0]!=="zadvd:"});
runPass(all,9000,my,st,"Checked ").then(function(bad){if(!scan||my!==scG)return bad;if(!bad.length)return bad;return runPass(bad,14000,my,st,"Retry ")}).then(function(bad){if(!scan||my!==scG)return;scanEnd(bad,st)})}
cgo.onclick=chkAll;$("crs").onclick=function(){scan=false;scG++;DEAD={};BS={};SP={};sv("p2_dead",DEAD);sv("p2_bs",BS);sv("p2_sp",SP);cgo.textContent="✔";cst.textContent="";rebuild()};
var L=[],shown=0,CHUNK=24;
function more(){var f=document.createDocumentFragment(),e=Math.min(shown+CHUNK,L.length);
for(;shown<e;shown++){var c=L[shown],d=document.createElement("div");d.className="card"+(cur===c?" on":"")+(weak(c)?" weak":"");d.dataset.id=c.i;d.dataset.n=shown+1;d.tabIndex=0;d.setAttribute("role","button");d.style.cssText="--cc:"+c.col+";--c2:"+c.col2;
d.innerHTML='<div class="ini"><span></span></div><div class="lbl"></div>';d.firstChild.firstChild.textContent=c.n.charAt(0);d.lastChild.textContent=c.n;c.el=d;
if(c.logo)lg(d.firstChild,c.logo);else if(LIO){(function(b,cc){b._lg=function(){lgNone(b,cc)};LIO.observe(b)})(d.firstChild,c)}f.appendChild(d)}
grid.appendChild(f)}
function preLogos(){if(LGC&&LGC.m)CH.forEach(function(c){if(!c.xl&&!c.logo&&LGC.m[c.i])c.logo=LGC.m[c.i]})}
function rGrid(){if(LIO)LIO.disconnect();grid.innerHTML="";grid.scrollTop=0;var ql=q.trim().toLowerCase();
L=CH.filter(function(c){if(DEAD[c.i]===1)return false;if(cat==="fav"){if(favs.indexOf(c.i)<0)return false}else if(cat==="rec"){if(recs.indexOf(c.i)<0)return false}else if(cat!=="all"&&c.c!==cat)return false;return !ql||c.l.indexOf(ql)>=0});if(cat==="rec")L.sort(function(a,b){return recs.indexOf(a.i)-recs.indexOf(b.i)});if(cat!=="rec"&&cat!=="fav")L=spSort(L);if(cat!=="rec")L=L.filter(function(c){return !weak(c)}).concat(L.filter(weak));shown=0;
if(!L.length){grid.innerHTML='<div class="empty">No channels found</div>';return}
more();if(adm&&!LS.length&&cat==="all"&&!ql){var h=document.createElement("div");h.className="empty";h.textContent="Tap the ZAR button above to add your own channels";grid.appendChild(h)}}
grid.addEventListener("scroll",function(){if(shown<L.length&&grid.scrollTop+grid.clientHeight>grid.scrollHeight-700)more()},{passive:true});
grid.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&e.target.classList&&e.target.classList.contains("card")){e.preventDefault();e.target.click()}});
var PCO={};grid.addEventListener("pointerdown",function(e){var d=e.target.closest(".card");if(!d)return;var c=BY[d.dataset.id];if(!c)return;var u=c.u[best(c)];if(!u||!ok(u)||/^za/.test(u))return;try{var o=new URL(u).origin;if(PCO[o]||o===location.origin)return;PCO[o]=1;var l=document.createElement("link");l.rel="preconnect";l.href=o;l.crossOrigin="anonymous";document.head.appendChild(l)}catch(x){}},{passive:true});grid.onclick=function(e){var d=e.target.closest(".card");if(!d)return;var c=BY[d.dataset.id];if(!c)return;
if(P2){P2=0;chips.p2.classList.remove("on");p2(c);return}go(c);if(e.detail>0&&document.activeElement&&document.activeElement.blur)document.activeElement.blur()};
function show(t){now.textContent=base+"  •  "+t;offS(t)}
function ok(u){return u&&(!SEC||u.indexOf("http:")!==0)}
function best(c){var i;if(c.bs!=null&&c.u[c.bs])return c.bs;for(i=0;i<3;i++)if(ok(c.u[i])&&!/\.ts(\?|$)/.test(c.u[i]))return i;for(i=0;i<3;i++)if(ok(c.u[i]))return i;for(i=0;i<3;i++)if(c.u[i])return i;return 0}
function nxt(c,s){for(var i=s+1;i<3;i++)if(ok(c.u[i]))return i;return -1}
var rtN=0,rtT=0,rtA=0,FC=ld("p2_fc",{});
function weak(c){var f=FC[c.i];return !!f&&f.n>=3&&Date.now()-f.t<6048e5}
function fcAdd(c){if(!navigator.onLine)return;var f=FC[c.i]||{n:0,t:0};f.n++;f.t=Date.now();FC[c.i]=f;sv("p2_fc",FC);if(f.n===3){if(c.el)c.el.classList.add("weak");toast("This channel keeps failing, moving it to the bottom of the list")}}
function fcOk(c){if(c&&FC[c.i]){delete FC[c.i];sv("p2_fc",FC);if(c.el)c.el.classList.remove("weak")}}
function fail(c,s,m){var n=nxt(c,s);if(n>=0){rtA=1;play(c,n);return}show(m);clearTimeout(rtT);if(rtN===0&&cur===c)fcAdd(c);if(rtN<2&&cur===c){var my=tok;rtN++;rtT=setTimeout(function(){if(my===tok&&cur===c){toast("Retrying…");rtA=1;play(c,best(c))}},7000)}}
function go(c){play(c,best(c))}
var zp=null,lvVw=null;
function lvRnd(){var a=new Uint8Array(16),s="zl";crypto.getRandomValues(a);for(var i=0;i<16;i++)s+=("0"+a[i].toString(16)).slice(-2);return s}
function lvGetId(){if(!gasOn())return Promise.resolve("");return fetch(GAS,{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){return j&&typeof j.live==="string"&&/^zl[0-9a-f]{32}$/.test(j.live)?j.live:""}).catch(function(){return""})}
var peerP=null;function loadPeer(){if(window.Peer)return Promise.resolve();if(peerP)return peerP;peerP=new Promise(function(r){var u=["https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js","https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js"],i=0;(function nx(){if(window.Peer||i>=u.length){r();return}var e=document.createElement("script");e.src=u[i++];e.onload=nx;e.onerror=nx;document.head.appendChild(e)})()});peerP.then(function(){if(!window.Peer)peerP=null});return peerP}
function zlive(my){var wt=4000;(function go(){if(my!==tok)return;if(!window.Peer){loadPeer().then(function(){if(my!==tok)return;if(window.Peer)go();else show("Live library failed to load, please refresh")});return}
show("Connecting to live...");var p=new Peer(),got=0,done=0;if(zp){try{zp.destroy()}catch(e){}}zp=p;
function retry(m){if(done)return;done=1;try{p.destroy()}catch(e){}if(my!==tok)return;show(m);var w0=wt;wt=Math.min(Math.round(wt*1.5),30000);setTimeout(function(){if(my===tok&&!got)go()},w0)}
var tm=setTimeout(function(){if(my===tok&&!got)retry("Live is off right now, waiting...")},12000);
p.on("call",function(call){call.answer();call.on("stream",function(st){if(my!==tok||got)return;got=1;wt=4000;clearTimeout(tm);offH();video.srcObject=st;video.play().catch(function(){video.muted=true;video.play().catch(function(){})});now.textContent=base+"  •  LIVE"+(lvVw!=null?"  •  👁 "+lvVw:"")});call.on("close",function(){if(my===tok&&got){got=0;done=0;retry("Live has ended, it will resume when it starts again...")}})});
p.on("open",function(){lvGetId().then(function(id){if(my!==tok||got||done)return;if(!id){retry("Live is off right now, waiting...");return}var d=p.connect(id,{metadata:{w:Math.round(Math.max(screen.width,screen.height)*(window.devicePixelRatio||1))}});d.on("data",function(m){if(m&&typeof m.v==="number"){lvVw=m.v;if(my===tok&&got)now.textContent=base+"  •  LIVE  •  👁 "+m.v}});d.on("close",function(){if(my===tok&&got){got=0;done=0;clearTimeout(tm);retry("Live has ended, it will resume when it starts again...")}})})});
p.on("error",function(e){if(got)return;clearTimeout(tm);retry(e.type==="peer-unavailable"?"Live is off right now, waiting...":"Live connection failed, retrying...")})})()}
function zdvd(my){var b0=base;
var DVU=function(id){return"https://drive.usercontent.google.com/download?id="+encodeURIComponent(id)+"&export=download&confirm=t"};
var gj=gasOn()?fetch(GAS,{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(j&&Array.isArray(j.videos))sv("p2_dvd",j.videos);return j}).catch(function(){return{videos:ld("p2_dvd",[])}}):Promise.reject(0);gj.then(function(j){
var v=(j.videos||[]).filter(function(x){return x&&x.id}).map(function(x){return{id:x.id,title:x.title,d:x.d,url:"/api/dvd/v/"+encodeURIComponent(x.id),u2:DVU(x.id)}});if(!v.length)throw 0;if(my!==tok)return;
var tot=0,sy=1,i=0,off=0,bad=0;v.forEach(function(x){x.d=+x.d||0;if(x.d<=0)sy=0;tot+=x.d});
if(sy&&tot>0){var t=(Date.now()/1000)%tot;for(i=0;i<v.length;i++){if(t<v[i].d){off=t;break}t-=v[i].d}if(i>=v.length){i=0;off=0}}
function go(k,o){if(my!==tok)return;var alt=0,x=v[k%v.length];base=b0+"  •  "+(x.title||"Video");now.textContent=base;
video.srcObject=null;video.src=x.url;
video.onloadedmetadata=function(){if(o>0&&my===tok)try{video.currentTime=o}catch(e){}};
video.onended=function(){if(my===tok){bad=0;go(k+1,0)}};
video.onerror=function(){if(my!==tok)return;if(!alt){alt=1;video.src=x.u2;video.play().catch(function(){});return}if(++bad>=v.length){show("ZA DVD video did not start");return}setTimeout(function(){go(k+1,0)},500)};
video.play().catch(function(){})}
go(i,off)}).catch(function(){if(my===tok)show("No videos added to ZA DVD yet")})}
var HC=null;
function mkHls(){var h=new Hls({startLevel:0,abrEwmaDefaultEstimate:500000,testBandwidth:false,maxBufferLength:24,maxMaxBufferLength:48,backBufferLength:20,maxBufferHole:.5,nudgeMaxRetry:6,enableWorker:true,capLevelToPlayerSize:true,startFragPrefetch:true,manifestLoadingTimeOut:10000,manifestLoadingMaxRetry:1,levelLoadingTimeOut:10000,levelLoadingMaxRetry:2,levelLoadingRetryDelay:500,fragLoadingTimeOut:20000,fragLoadingMaxRetry:3,fragLoadingRetryDelay:500});
h.on(Hls.Events.MANIFEST_PARSED,function(){video.play().catch(function(){})});
h.on(Hls.Events.ERROR,function(e,d){if(!d.fatal||!HC||HC.my!==tok)return;if(d.type===Hls.ErrorTypes.NETWORK_ERROR&&h._pl&&(h._nr=(h._nr||0)+1)<=4){setTimeout(function(){if(HC&&HC.my===tok&&hls===h)try{h.startLoad()}catch(x){}},1500*h._nr);return}if(d.type===Hls.ErrorTypes.MEDIA_ERROR&&!h._rm){h._rm=1;try{h.recoverMediaError();return}catch(x){}}h.destroy();if(hls===h)hls=null;fail(HC.c,HC.s,"Failed to play. Try another channel.")});return h}
var wm=$("wm");function wmS(on){wm.classList.toggle("on",!!on)}
var prevC=null,recs=ld("p2_rec",[]);
function recAdd(c){var x=recs.indexOf(c.i),f=!recs.length;if(x>=0)recs.splice(x,1);recs.unshift(c.i);if(recs.length>14)recs.length=14;sv("p2_rec",recs);if(f)rCats()}
var offE=$("off"),tsE=$("tst"),tsT=0;
function offH(){offE.classList.remove("on")}
function offS(t){var on=!!cur&&(cur.n==="ZA DVD"||(cur.n==="ZA Live"&&/Live is off|Live has ended|connection failed/.test(t)));offE.classList.toggle("on",on);if(on){var lg=cur.logo,im=offE.querySelector(".op img");offE.querySelector("small").textContent=t;offE.querySelector("b").textContent=cur.n;offE.classList.toggle("hl",!!lg);offE.style.setProperty("--ac",cur.n==="ZA DVD"?"#818cf8":"#fbbf24");offE.querySelector(".bd").textContent=cur.n==="ZA DVD"?"DVD":"LIVE";if(lg&&offE.dataset.l!==lg){offE.dataset.l=lg;im.src=lg}}}
function toast(t,ms){tsE.textContent=t;tsE.classList.add("on");clearTimeout(tsT);tsT=setTimeout(function(){tsE.classList.remove("on")},ms||1800)}
function play(c,s,r){tok++;var my=tok;if(rtA)rtA=0;else if(!r)rtN=0;if(cur&&cur!==c)prevC=cur;cur=c;curS=s;recAdd(c);offH();updAdd();base=c.n;now.textContent=base;var o=grid.querySelector(".card.on");if(o)o.classList.remove("on");o=c.el;if(o&&o.parentNode===grid)o.classList.add("on");
if(!sm){um=video.muted;sm=true}video.muted=true;
var url=c.u[s],hl=url&&window.Hls&&Hls.isSupported()&&ok(url)&&url!=="zalive:"&&url!=="zadvd:"&&!/\.(mp4|webm|m4v|mov|mkv|ts)(\?|#|$)/i.test(url);wmS(url==="zalive:"||url==="zadvd:");
if(zp){try{zp.destroy()}catch(e){}zp=null}
if(hl){if(video.srcObject)video.srcObject=null;var nw=!hls;if(nw)hls=mkHls();HC={my:my,c:c,s:s};hls._rm=0;hls._pl=0;hls._nr=0;hls.loadSource(url);if(nw||!hls.media)hls.attachMedia(video);return}
try{video.pause()}catch(e){}
if(hls){hls.destroy();hls=null}if(video.srcObject)video.srcObject=null;try{video.removeAttribute("src");video.load()}catch(e){}
if(!url){show("This channel has no link");return}if(url==="zalive:"){zlive(my);return}if(url==="zadvd:"){zdvd(my);return}
if(!ok(url)){fail(c,s,"This link type is not supported (only http and https)");return}
if(!window.Hls&&!video.canPlayType("application/vnd.apple.mpegurl")&&(r||0)<200){setTimeout(function(){if(my===tok)play(c,s,(r||0)+1)},50);return}
video.onerror=function(){if(my===tok&&cur===c)fail(c,s,"Failed to play. Try another channel.")};video.src=url}
var sm=false,um=false;var bst=0;video.addEventListener("playing",function(){now.textContent=base;if(hls){hls._pl=1;hls._nr=0}if(cur&&cur.bs!==curS){cur.bs=curS;BS[cur.i]=curS;clearTimeout(bst);bst=setTimeout(function(){sv("p2_bs",BS)},1500)}if(sm){sm=false;video.muted=um}clearTimeout(stT);rtN=0;msUp();fcOk(cur);if(AO&&hls)hls.currentLevel=0});
var stT=0;
function msUp(){try{if(!navigator.mediaSession||!cur)return;navigator.mediaSession.metadata=new MediaMetadata({title:cur.n,artist:"ZAR TV",artwork:[{src:"icon-512.png?v=6",sizes:"512x512",type:"image/png"}]})}catch(e){}}
try{if(navigator.mediaSession)navigator.mediaSession.setActionHandler("previoustrack",function(){$("bL").click()})}catch(e){}
video.addEventListener("pause",function(){clearTimeout(stT)});
video.addEventListener("waiting",function(){clearTimeout(stT);var c=cur;stT=setTimeout(function(){var u=c&&c.u[curS];if(c&&cur===c&&!video.paused&&video.readyState<3&&u&&u.indexOf("http")===0){toast("Slow connection, retrying…");play(c,curS)}},30000)});
window.addEventListener("offline",function(){toast("No internet connection");if(cur)show("No internet")});
window.addEventListener("online",function(){toast("Back online");if(cur){clearTimeout(rtT);rtN=0;play(cur,curS)}});
var vb=video.parentNode,TL=$("tl"),chips={},AO=0,P2=0,h2=null,v2=document.createElement("video");
v2.muted=true;v2.playsInline=true;v2.style.cssText="position:absolute;right:8px;bottom:8px;width:34%;height:auto;aspect-ratio:16/9;border:2px solid #fff;border-radius:10px;z-index:4;background:#000;object-fit:cover;display:none";vb.appendChild(v2);
function v2x(){if(h2){try{h2.destroy()}catch(e){}h2=null}v2.style.display="none";try{v2.removeAttribute("src");v2.load()}catch(e){}}
v2.onclick=v2x;
function p2(c){var u=c.u[best(c)];if(!u||!ok(u)||/^za/.test(u)||!window.Hls||!Hls.isSupported()){toast("This channel cannot play in Picture-in-Picture");return}v2x();h2=new Hls({maxBufferLength:6,startLevel:0,capLevelToPlayerSize:true});v2.style.display="block";h2.on(Hls.Events.MANIFEST_PARSED,function(){v2.play().catch(function(){})});h2.loadSource(u);h2.attachMedia(v2);toast("2nd channel: "+c.n+" (tap Picture-in-Picture to close)")}
function dl(b,n){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)}
var TI={rw:['−30s','<path d="M3 12a9 9 0 1 0 3-6.7"/><polyline points="3 4 3 9 8 9"/>','#f59e0b'],lv:['Live','<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M7 7a7 7 0 0 0 0 10M17 7a7 7 0 0 1 0 10"/>','#ff4d6d'],ao:['Audio','<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>','#a855f7'],p2:['2nd screen','<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="12" width="6" height="5" rx="1" fill="currentColor"/>','#2fd0f0'],ss:['Screenshot','<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>','#22c55e'],au:['Language','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>','#f59e0b'],sh:['Share','<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/>','#2fd0f0'],nt:['Night','<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>','#a855f7'],vw:['List','<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>','#22c55e']};
function tool(k,t,f){var d=TI[k],b=document.createElement("button");b.className="tt";b.style.setProperty("--ic",d[2]);b.setAttribute("aria-label",t);b.title=t;b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d[1]+'</svg><span>'+d[0]+'</span>';b.onclick=f;TL.appendChild(b);chips[k]=b}
tool("rw","−30 seconds",function(){var v=video;if(!v.seekable||!v.seekable.length){toast("Cannot rewind on this channel");return}var st=v.seekable.start(0);if(v.currentTime-30<st+1)toast("Cannot rewind any further");v.currentTime=Math.max(st,v.currentTime-30)});
tool("lv","Back to live",function(){var v=video;if(!v.seekable||!v.seekable.length)return;v.currentTime=hls&&hls.liveSyncPosition?hls.liveSyncPosition:v.seekable.end(v.seekable.length-1)-1;v.play().catch(function(){})});
tool("ao","Audio mode",function(){AO=!AO;video.style.visibility=AO?"hidden":"visible";vb.classList.toggle("ao",!!AO);chips.ao.classList.toggle("on",!!AO);if(hls)hls.currentLevel=AO?0:-1;toast(AO?"Audio mode on (video off, low quality)":"Audio mode off")});
tool("p2","2nd channel",function(){if(h2){v2x();return}P2=!P2;chips.p2.classList.toggle("on",!!P2);if(P2)toast("Now pick the 2nd channel from the list")});
tool("ss","Screenshot",function(){try{if(!video.videoWidth){toast("No video is playing");return}var cv=document.createElement("canvas");cv.width=video.videoWidth;cv.height=video.videoHeight;cv.getContext("2d").drawImage(video,0,0);cv.toBlob(function(b){if(!b){toast("Could not take a screenshot");return}dl(b,(cur?cur.n:"zatv")+".png")},"image/png")}catch(e){toast("Screenshots are not possible on this stream")}});
tool("au","Audio language",function(){var t=hls&&hls.audioTracks||[];if(t.length<2){toast("Only one audio track available");return}hls.audioTrack=(hls.audioTrack+1)%t.length;var a=t[hls.audioTrack];toast("Audio: "+(a.name||a.lang||hls.audioTrack+1))});
tool("sh","Share",function(){var u=location.href.split("#")[0]+(cur?"#c="+encodeURIComponent(cur.i):""),t=cur?cur.n+" - ZAR TV":"ZAR TV";if(navigator.share)navigator.share({title:t,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){toast("Link copied")}).catch(function(){toast("Could not copy")})});
tool("nt","Night mode",function(){var on=document.body.classList.toggle("nt");chips.nt.classList.toggle("on",on);sv("p2_nt",on)});
tool("vw","List view",function(){var on=grid.classList.toggle("lv");chips.vw.classList.toggle("on",on);sv("p2_lv",on)});

var gm=0,gz=0,gy=0,gv=0,bl=1,bo=document.createElement("div");
bo.style.cssText="position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:3";vb.appendChild(bo);
vb.addEventListener("touchstart",function(e){gm=0;gz=0;if(e.touches.length!==1)return;var t=e.touches[0],r=vb.getBoundingClientRect(),x=(t.clientX-r.left)/r.width;gz=x>.75?2:x<.25?1:0;gy=t.clientY;gv=gz===2?video.volume:bl},{passive:true});
vb.addEventListener("touchmove",function(e){if(!gz)return;var t=e.touches[0],r=vb.getBoundingClientRect(),dy=gy-t.clientY;if(!gm&&Math.abs(dy)<12)return;gm=1;var v=Math.max(0,Math.min(1,gv+dy/(r.height*.8)));if(gz===2){video.volume=v;gShow(2,v)}else{bl=v;bo.style.opacity=(1-v)*.75;gShow(1,v)}},{passive:true});
var gi=document.createElement("div"),gT=0;gi.className="gi";gi.innerHTML='<b></b><div class="gt"><i></i></div><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg>';vb.appendChild(gi);
var gP=gi.children[0],gF=gi.children[1].firstChild,gS=gi.children[2];
var IV='<path d="M11 5L6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',IM='<path d="M11 5L6 9H3v6h3l5 4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6"/>',IB='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>';
function gShow(k,v){var vol=k===2,pc=Math.round(v*100);gi.className="gi "+(vol?"gl":"gr");gi.style.setProperty("--gc",vol?"#2fd0f0":"#ffc233");gP.textContent=pc+"%";gF.style.height=pc+"%";gS.innerHTML=vol?(pc?IV:IM):IB;gi.classList.add("on");clearTimeout(gT);gT=setTimeout(function(){gi.classList.remove("on")},900)}
function goN(n){if(L&&L[n-1]){go(L[n-1]);chnS(n+" · "+L[n-1].n,2500)}else chnS(n+" · No channel",1800)}
var nb="",nT=0,chn=document.createElement("div");chn.style.cssText="position:absolute;top:10px;left:12px;z-index:5;display:none;padding:4px 12px;border-radius:10px;background:rgba(0,0,0,.65);color:#fff;font-weight:800;font-size:26px;text-shadow:0 1px 6px #000;pointer-events:none";vb.appendChild(chn);
function chnS(t,ms){chn.textContent=t;chn.style.display="block";clearTimeout(chn._t);chn._t=setTimeout(function(){chn.style.display="none"},ms)}
function dg(e){var c=e.keyCode,k=e.key;if(k&&/^\d$/.test(k))return k;if(c>=48&&c<=57)return String(c-48);if(c>=96&&c<=105)return String(c-96);return""}
document.addEventListener("keydown",function(e){var t=e.target,tg=t&&t.tagName;if(tg==="INPUT"||tg==="TEXTAREA"||e.ctrlKey||e.altKey||e.metaKey)return;if(document.querySelector("#zm.on,#lm.on,#dm.on,#ab.on"))return;var d=dg(e);if(!d)return;e.preventDefault();if(!nb&&d==="0")return;nb=(nb+d).slice(-4);chnS(nb,1600);clearTimeout(nT);var go_=function(){var m=+nb;nb="";goN(m)};if(L&&+nb*10>L.length)go_();else nT=setTimeout(go_,1500)},true);
var RM=ld("p2_rm",[]),rmT=[];
function rmFire(r){RM=RM.filter(function(x){return x!==r});sv("p2_rm",RM);toast("Reminder: "+r.n);try{if(window.Notification&&Notification.permission==="granted")new Notification("ZAR TV",{body:r.n+" is starting now",icon:"icon-192.png"})}catch(e){}if(BY[r.i])go(BY[r.i])}
function rmSch(r){var d=r.t-Date.now();if(d<=0||d>2147e6)return;rmT.push(setTimeout(function(){rmFire(r)},d))}
RM=RM.filter(function(r){return r.t>Date.now()});sv("p2_rm",RM);RM.forEach(rmSch);
TI.nu=["Number",'<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',"#22c55e"];
TI.rm=["Reminder",'<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 0 0 4 0"/>',"#f59e0b"];
function xr(id,h){var d=document.createElement("div");d.id=id;d.innerHTML=h;return d}
var tn=xr("tn",'<input id="tni" type="number" inputmode="numeric" min="1" placeholder="Channel number"><button class="chip" id="tng">Go</button>'),tr=xr("tr",'<input id="tri" type="time"><button class="chip" id="trs">Set</button><button class="chip" id="trc">Clear</button>');
tool("nu","Channel number",function(){tr.classList.remove("on");chips.rm.classList.remove("on");var on=tn.classList.toggle("on");chips.nu.classList.toggle("on",on);if(on)$("tni").focus()});
tool("rm","Reminder",function(){tn.classList.remove("on");chips.nu.classList.remove("on");var on=tr.classList.toggle("on");chips.rm.classList.toggle("on",on);if(on&&RM.length)toast(RM.length+" reminder(s) set")});
var TM=document.createElement("div");TM.id="tm";TL.parentNode.insertBefore(TM,TL.nextSibling);
["ss","au","sh","nt","vw","nu","rm"].forEach(function(k){TM.appendChild(chips[k])});TM.appendChild(tn);TM.appendChild(tr);
$("tng").onclick=function(){var n=parseInt($("tni").value,10);if(n>0)goN(n)};
$("tni").onkeydown=function(e){if(e.key==="Enter")$("tng").click()};
$("trs").onclick=function(){if(!cur){toast("Start a channel first");return}var v=$("tri").value;if(!v){toast("Pick a time");return}var h=v.split(":"),d=new Date();d.setHours(+h[0],+h[1],0,0);if(d.getTime()<=Date.now())d.setDate(d.getDate()+1);var r={i:cur.i,n:cur.n,t:d.getTime()};RM.push(r);sv("p2_rm",RM);rmSch(r);try{if(window.Notification&&Notification.permission==="default")Notification.requestPermission()}catch(e){}toast(cur.n+" — "+v+" — will start (if the site is open)")};
$("trc").onclick=function(){rmT.forEach(clearTimeout);rmT=[];RM=[];sv("p2_rm",RM);toast("All reminders cleared")};
TI.mo=["More",'<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',"#2fd0f0"];
tool("mo","More options",function(){var on=TM.classList.toggle("on");chips.mo.classList.toggle("on",on)});
if(ld("p2_nt",false)){document.body.classList.add("nt");chips.nt.classList.add("on")}
if(ld("p2_lv",false)){grid.classList.add("lv");chips.vw.classList.add("on")}
(function(){var h=location.hash;if(h.indexOf("#c=")===0){var id=decodeURIComponent(h.slice(3));if(BY[id])setTimeout(function(){go(BY[id])},0)}})();
$("bR").onclick=function(){if(cur)play(cur,curS)};
var wo={};grid.addEventListener("pointerdown",function(e){var d=e.target.closest(".card");if(!d)return;var c=BY[d.dataset.id];if(!c)return;var u=c.u[best(c)];if(!u||u.indexOf("http")!==0)return;try{var o=new URL(u).origin;if(wo[o])return;wo[o]=1;var l=document.createElement("link");l.rel="preconnect";l.href=o;document.head.appendChild(l)}catch(x){}},{passive:true});
var st=0;$("search").oninput=function(e){q=e.target.value;clearTimeout(st);st=setTimeout(rGrid,60)};
var dp=null,bI=$("bI"),IK="zatvInstalled";
function iH(){bI.style.display="none"}
function iS(){try{localStorage.setItem(IK,"1")}catch(x){}}
var sa=(window.matchMedia&&["standalone","fullscreen","minimal-ui","window-controls-overlay"].some(function(m){return matchMedia("(display-mode: "+m+")").matches}))||navigator.standalone;
if(sa){iS();iH()}else{try{if(localStorage.getItem(IK))iH()}catch(x){}}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e;try{localStorage.removeItem(IK)}catch(x){}bI.style.display=""});
window.addEventListener("appinstalled",function(){iS();iH();dp=null});
bI.onclick=function(){if(dp){dp.prompt();dp.userChoice.then(function(r){if(r&&r.outcome==="accepted"){iS();iH()}dp=null});return}
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
toast((ios?"In Safari, tap Share and choose 'Add to Home Screen'.":"Open the browser menu and tap 'Install app'.")+(location.protocol==="https:"?"":" (Open the site on an https link to install.)"),6000)};
if("serviceWorker" in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(function(){});
var ab=$("ab");(function(){var n=0,tm=0,lt=0;document.querySelector(".lgo").onclick=function(){var now=Date.now();n=now-lt<700?n+1:1;lt=now;clearTimeout(tm);if(n>=3){n=0;adm=!adm;try{sessionStorage.setItem("zadm",adm?"1":"0")}catch(e){}if(!adm&&["zar","dvd","lv"].indexOf(cat)>=0)cat="all";rCats();rGrid();return}tm=setTimeout(function(){n=0;ab.classList.add("on")},420)}})();ab.onclick=function(e){if(e.target===ab||e.target.id==="abx")ab.classList.remove("on")};
var dvL=[];
var lvPub=0,lvFace="user",lvMic=true,lvStream=null,lvPeer=null,lvCalls={},lvLive=false;
function lvS(t){$("lst").textContent=t}
function lvCnt(){var n=Object.keys(lvCalls).length;$("lvc").textContent=n;Object.keys(lvConns).forEach(function(k){try{lvConns[k].send({v:n})}catch(e){}})}
function lvOpen(){$("lm").classList.add("on");$("lp").style.display="";$("lq").style.display="none";$("lt").textContent="ZA LIVE";$("lpw").value="";$("lpw").placeholder="Enter password";setTimeout(function(){$("lpw").focus()},50)}
function lvStop(m){if(lvPub){lvPub=0;gasPost({act:"live_set",id:""}).catch(function(){})}lvLive=false;lvRecStop();if(lvPeer){try{lvPeer.destroy()}catch(e){}lvPeer=null}lvCalls={};lvConns={};lvCnt();$("lvg").textContent="Offline";$("lvg").className="";var g=$("lgo");g.textContent="Go live";g.style.background="";if(m)lvS(m)}
function lvClose(){if(lvLive&&!confirm("Live is running. Stop it?"))return;lvStop();lvRawStop();if(lvStream){lvStream.getTracks().forEach(function(t){t.stop()});lvStream=null}$("lvv").srcObject=null;$("lgo").disabled=true;$("lfl").disabled=true;$("lmc").disabled=true;$("lm").classList.remove("on")}
function lvSwap(s){Object.keys(lvCalls).forEach(function(k){var pc=lvCalls[k].peerConnection;if(!pc)return;pc.getSenders().forEach(function(sn){if(!sn.track)return;var n=s.getTracks().filter(function(t){return t.kind===sn.track.kind})[0];if(n)sn.replaceTrack(n)})})}
var lvRaw=null,lvCv=null,lvSrc=null,lvTm=0,lvScr=false,lvAC=null,lvEx=[],lvConns={};
function lvWide(s){clearInterval(lvTm);var v=lvSrc||(lvSrc=document.createElement("video"));v.muted=true;v.playsInline=true;v.srcObject=s;v.play().catch(function(){});var c=lvCv||(lvCv=document.createElement("canvas"));c.width=1920;c.height=1080;var x=c.getContext("2d");
lvTm=setInterval(function(){var w=v.videoWidth,h=v.videoHeight;if(!w||!h)return;try{var cw,ch,f,sw=w,sh=h;if(lvScr){cw=Math.max(w,Math.ceil(h*16/9));ch=Math.round(cw*9/16);f=Math.min(1,3840/cw)}else{if(w/h>16/9)sw=Math.round(h*16/9);else sh=Math.round(w*9/16);cw=sw;ch=sh;f=Math.min(1,7680/cw)}cw=Math.round(cw*f)&~1;ch=Math.round(ch*f)&~1;if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}if(lvScr){var k=Math.min(cw/w,ch/h),dw=Math.round(w*k),dh=Math.round(h*k);x.fillStyle="#000";x.fillRect(0,0,cw,ch);x.drawImage(v,Math.round((cw-dw)/2),Math.round((ch-dh)/2),dw,dh)}else x.drawImage(v,(w-sw)/2,(h-sh)/2,sw,sh,0,0,cw,ch)}catch(e){}},33);
var o=c.captureStream(30);try{o.getVideoTracks()[0].contentHint=lvScr?"detail":"motion"}catch(e){}s.getAudioTracks().forEach(function(t){o.addTrack(t)});return o}
function lvRawStop(){clearInterval(lvTm);if(lvAC){try{lvAC.close()}catch(e){}lvAC=null}lvEx.forEach(function(z){if(z)z.getTracks().forEach(function(t){t.stop()})});lvEx=[];if(lvSrc)try{lvSrc.srcObject=null}catch(e){}if(lvRaw){lvRaw.getTracks().forEach(function(t){t.stop()});lvRaw=null}}
var lvRec=null,lvSegs=[],lvUpBusy=false,lvTry=0;
function lvRecStop(){if(lvRec){var r=lvRec;lvRec=null;try{if(r.state!=="inactive")r.stop()}catch(e){}}}
function lvRecStart(){lvRecStop();if(!window.MediaRecorder||!lvStream)return;var mt=["video/webm;codecs=vp8,opus","video/webm","video/mp4"].filter(function(t){return MediaRecorder.isTypeSupported(t)})[0],r;try{r=new MediaRecorder(lvStream,mt?{mimeType:mt,videoBitsPerSecond:lvBR(1)}:{videoBitsPerSecond:lvBR(1)})}catch(e){return}
var sg={ch:[],t:Date.now(),mt:r.mimeType||mt||"video/webm"};r.ondataavailable=function(e){if(e.data&&e.data.size)sg.ch.push(e.data)};r.onstop=function(){sg.d=Math.round((Date.now()-sg.t)/100)/10;if(sg.ch.length&&sg.d>=3)lvSegs.push(sg);lvUpAll()};try{r.start(2000);lvRec=r}catch(e){}}
function lvUpAll(){if(lvLive||lvUpBusy||!lvSegs.length)return;lvUpBusy=true;var dt=new Date(),p2=function(n){return("0"+n).slice(-2)},nm="ZA LIVE "+dt.getFullYear()+"-"+p2(dt.getMonth()+1)+"-"+p2(dt.getDate())+" "+p2(dt.getHours())+":"+p2(dt.getMinutes()),n=0,tot=lvSegs.length;
(function nx(){var sg=lvSegs[0];if(!sg){lvUpBusy=false;lvTry=0;upS=function(t){dvS(t)};lvS("Live recording saved to Drive and added to ZA DVD.");return}
var ty=sg.mt.split(";")[0],f=new File([new Blob(sg.ch,{type:ty})],"live-"+Date.now()+"."+(/mp4/.test(ty)?"mp4":"webm"),{type:ty});n++;upS=function(t){lvS("Recording saved: "+t)};
dvSave(f,nm+(tot>1?" ("+n+")":""),sg.d).then(function(){lvSegs.shift();nx()}).catch(function(e){lvUpBusy=false;upS=function(t){dvS(t)};if(++lvTry<=5){lvS("Recording not saved, retrying... do not close the page");setTimeout(lvUpAll,15000)}else lvS("Recording not saved ("+e+")")})})()}
window.addEventListener("beforeunload",function(e){if(lvLive||lvUpBusy||lvSegs.length){e.preventDefault();e.returnValue=""}});
function lvCam(){if(!window.isSecureContext||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){lvS("The camera does not work when opened from a file. Open the site on the uploaded https:// link on Cloudflare.");return}
lvScr=false;$("lscr").textContent="Screen share (HD)";(function(){lvRawStop();if(lvStream){lvStream.getTracks().forEach(function(t){t.stop()})}function g(f){return navigator.mediaDevices.getUserMedia({video:{facingMode:f,width:{ideal:7680},height:{ideal:4320},frameRate:{ideal:30}},audio:{echoCancellation:true,noiseSuppression:true}})}var nA=function(e){return e&&e.name==="NotAllowedError"};var wt=function(m){return new Promise(function(r){setTimeout(r,m)})};return wt(400).then(function(){return g({exact:lvFace})}).catch(function(e){if(nA(e))throw e;if(e&&e.name==="NotReadableError")return wt(900).then(function(){return g({exact:lvFace})});return g({ideal:lvFace})}).catch(function(e){if(nA(e))throw e;return navigator.mediaDevices.getUserMedia({video:true,audio:true})})})().then(function(raw){lvApply(raw);if(!lvLive)lvS("Camera ready ("+lvRes(raw)+"). Tap \"Go live\".")}).catch(function(e){var n=e&&e.name;lvS(n==="NotAllowedError"?"Permission denied. In the browser's site settings, set camera and mic to \"Allow\" and try again.":n==="NotFoundError"?"Camera or mic not found.":n==="NotReadableError"?"The camera is being used by another app. Close it.":"Could not start the camera ("+(n||"?")+")")})}
function lvBR(rec){var p=lvCv?lvCv.width*lvCv.height:2073600,b=p*30*0.07;return Math.round(Math.min(rec?15e6:20e6,Math.max(3.5e6,b)))}
function lvRes(raw){try{var t=raw.getVideoTracks()[0].getSettings(),m=Math.max(t.width||0,t.height||0);return m>=7000?"8K":m>=3500?"4K":m>=2500?"2K":m>=1900?"Full HD":m>=1200?"HD":(m?m+"px":"HD")}catch(e){return"HD"}}
function lvApply(raw){var s=lvWide(raw);lvRaw=raw;var o=lvStream;lvStream=s;s.getAudioTracks().forEach(function(t){t.enabled=lvMic});$("lvv").srcObject=s;$("lvv").style.objectFit=lvScr?"contain":"cover";lvSwap(s);if(lvLive)lvRecStart();if(o)o.getTracks().forEach(function(t){t.stop()});$("lgo").disabled=false;$("lfl").disabled=lvScr;$("lmc").disabled=false}
function lvTune(pc,vw){var n=0;(function t(){try{var cw=lvCv?lvCv.width:1920,sc=vw>0?Math.max(1,cw/vw):1,pw=cw/sc,bps=Math.round(Math.min(20e6,Math.max(3.5e6,pw*pw*9/16*30*0.07)));pc.getSenders().forEach(function(sn){if(sn.track&&sn.track.kind==="video"){var p=sn.getParameters();if(!p.encodings||!p.encodings.length)p.encodings=[{}];p.encodings[0].maxBitrate=bps;p.encodings[0].maxFramerate=30;p.encodings[0].scaleResolutionDownBy=sc;sn.setParameters(p).catch(function(){})}})}catch(e){}if(++n<4)setTimeout(t,1500)})()}
function lvScreen(){if(lvScr){lvCam();return}if(!window.isSecureContext||!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia){lvS("Screen sharing is not supported in this browser. Open the https:// link in Chrome or Edge on a computer.");return}
navigator.mediaDevices.getDisplayMedia({video:{width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}},audio:true}).then(function(d){return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}}).catch(function(){return null}).then(function(m){var tr=d.getVideoTracks()[0],sa=d.getAudioTracks()[0],ma=m&&m.getAudioTracks()[0],out=[tr],AC=window.AudioContext||window.webkitAudioContext;lvRawStop();lvEx=[d,m];
if(sa&&ma&&AC){try{lvAC=new AC();var ds=lvAC.createMediaStreamDestination();lvAC.createMediaStreamSource(new MediaStream([sa])).connect(ds);lvAC.createMediaStreamSource(new MediaStream([ma])).connect(ds);out.push(ds.stream.getAudioTracks()[0])}catch(e){out.push(ma)}}else if(ma)out.push(ma);else if(sa)out.push(sa);
try{tr.contentHint="detail"}catch(e){}tr.onended=function(){if(lvScr)lvCam()};lvScr=true;lvApply(new MediaStream(out));$("lscr").textContent="Back to camera";lvS("Screen share on (HD). Tap \"Go live\".")})}).catch(function(e){lvS(e&&e.name==="NotAllowedError"?"Screen share permission denied.":"Could not start screen share.")})}
function lvStart(){if(!lvStream)return;if(!window.Peer){lvS("Loading...");loadPeer().then(function(){if(window.Peer)lvStart();else lvS("Live library failed to load, please refresh")});return}lvS("Connecting...");var id=lvRnd();lvPub=1;gasPost({act:"live_set",id:id}).catch(function(){lvStop("Could not publish the live link. Check the connection and try again.")});var p=new Peer(id);lvPeer=p;
p.on("open",function(){lvLive=true;lvRecStart();$("lvg").textContent="Live";$("lvg").className="on";var g=$("lgo");g.textContent="Stop live";g.style.background="#e0245e";lvS("You are live now. Viewers are watching on the ZA Live channel.")});
p.on("connection",function(conn){conn.on("open",function(){lvConns[conn.peer]=conn;var c=p.call(conn.peer,lvStream);lvCalls[conn.peer]=c;lvTune(c.peerConnection,conn.metadata&&conn.metadata.w);lvCnt();c.on("close",function(){delete lvCalls[conn.peer];lvCnt()})});conn.on("close",function(){var c=lvCalls[conn.peer];if(c)c.close();delete lvCalls[conn.peer];delete lvConns[conn.peer];lvCnt()})});
p.on("disconnected",function(){if(lvLive&&lvPeer&&!lvPeer.destroyed)lvPeer.reconnect()});
p.on("error",function(e){if(e.type==="unavailable-id")lvStop("Live is running in another tab or device. Close it and try again.");else if(e.type!=="peer-unavailable")lvStop("Connection problem ("+e.type+"). Please try again.")})}
function lvEnter(){var v=$("lpw").value.trim();if(!v)return;ZPW=v;gasPost({act:"auth"}).then(function(){$("lp").style.display="none";$("lq").style.display="";$("lt").textContent="ZA LIVE • Live Studio";lvS("Turn on the camera first.");loadPeer();lvCam()}).catch(function(e){ZPW="";$("lpw").value="";$("lpw").placeholder=e==="locked"?"Too many wrong attempts, try again later":e==="auth"?"Wrong password, try again":"Connection problem, try again"})}
$("lok").onclick=lvEnter;$("lpw").onkeydown=function(e){if(e.key==="Enter")lvEnter()};$("lcx").onclick=lvClose;$("ldn").onclick=lvClose;
$("lcam").onclick=lvCam;$("lscr").onclick=lvScreen;$("lgo").onclick=function(){if(lvLive)lvStop("Live stopped.");else lvStart()};
$("lfl").onclick=function(){lvFace=lvFace==="user"?"environment":"user";lvCam()};
$("lmc").onclick=function(){lvMic=!lvMic;if(lvStream)lvStream.getAudioTracks().forEach(function(t){t.enabled=lvMic});this.textContent="Mic: "+(lvMic?"On":"Off")};
function dvS(t){$("dst").textContent=t}
function dvMm(s){s=Math.round(s||0);return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
function dvOpen(){$("dm").classList.add("on");$("dp").style.display="";$("dq").style.display="none";$("dt").textContent="DVD";$("dpw").value="";$("dpw").placeholder="Enter password";dvS("");setTimeout(function(){$("dpw").focus()},50)}
function dvClose(){$("dm").classList.remove("on")}
function dvRender(){var b=$("dl");b.innerHTML="";dvL.forEach(function(x,i){var d=document.createElement("div");d.className="di";var s=document.createElement("span");s.textContent=x.title;var m=document.createElement("i");m.textContent=dvMm(x.d);
function bt(t,f){var e=document.createElement("button");e.textContent=t;e.onclick=f;return e}
d.appendChild(s);d.appendChild(m);d.appendChild(bt("↑",function(){dvMove(i,-1)}));d.appendChild(bt("↓",function(){dvMove(i,1)}));d.appendChild(bt("✕",function(){dvDel(i)}));b.appendChild(d)})}
function dvMove(i,k){var j=i+k;if(j<0||j>=dvL.length)return;dvL.splice(j,0,dvL.splice(i,1)[0]);dvRender();gasPost({act:"dvd_put",videos:dvL.map(function(x){return{id:x.id,title:x.title}})}).then(function(r){dvL=r.videos;dvRender()}).catch(function(){dvS("Not saved")})}
function dvDel(i){if(!confirm("\""+dvL[i].title+"\" — delete?"))return;gasPost({act:"dvd_del",id:dvL[i].id}).then(function(r){dvL=r.videos;dvRender();dvS("Deleted")}).catch(function(){dvS("Could not delete")})}
$("dok").onclick=function(){var p=$("dpw").value.trim();if(!p)return;if(!gasOn()){dvS("No Apps Script link is set in index.html");return}ZPW=p;gasPost({act:"auth"}).then(function(){$("dp").style.display="none";$("dq").style.display="";$("dt").textContent="ZA DVD • Video upload";return fetch(GAS,{cache:"no-store"}).then(function(r){return r.json()}).then(function(r){dvL=r.videos||[];dvRender();dvS(dvL.length?"":"No videos yet")}).catch(function(){dvS("Could not load the list")})}).catch(function(e){ZPW="";$("dpw").value="";$("dpw").placeholder=e==="locked"?"Too many wrong attempts, try again later":e==="auth"?"Wrong password, try again":"Connection problem, try again"})};
$("dpw").onkeydown=function(e){if(e.key==="Enter")$("dok").onclick()};
$("dcx").onclick=$("ddn").onclick=dvClose;$("dm").onclick=function(e){if(e.target.id==="dm")dvClose()};
function dvDur(f){return new Promise(function(r){var v=document.createElement("video"),u=URL.createObjectURL(f);v.preload="metadata";v.onloadedmetadata=function(){URL.revokeObjectURL(u);r(Math.round(v.duration*10)/10||0)};v.onerror=function(){URL.revokeObjectURL(u);r(0)};v.src=u})}
var upS=function(t){dvS(t)};
function dvPut(f,url){var CS=8*1024*1024,sz=f.size,off=0;
function one(a,t){return new Promise(function(ok,no){var e=Math.min(a+CS,sz),x=new XMLHttpRequest();x.open("PUT",url);x.setRequestHeader("Content-Range","bytes "+a+"-"+(e-1)+"/"+sz);
x.upload.onprogress=function(ev){if(ev.lengthComputable)upS(f.name+": "+Math.round((a+ev.loaded)/sz*100)+"%")};
x.onload=function(){if(x.status===308)ok({next:e});else if(x.status===200||x.status===201){var j=null;try{j=JSON.parse(x.responseText)}catch(er){}if(j&&j.id)ok({id:j.id});else no("noid")}else no(x.status)};
x.onerror=function(){no(0)};x.send(f.slice(a,e))}).catch(function(er){if(t>=5)throw er;return new Promise(function(r){setTimeout(r,1500*(t+1))}).then(function(){return one(a,t+1)})})}
function nx(){return one(off,0).then(function(r){if(r.id)return r.id;off=r.next;return nx()})}
return nx()}
function dvSave(f,title,d){upS(f.name+": starting...");return gasPost({act:"dvd_init",name:f.name,type:f.type||"video/mp4",origin:location.origin}).then(function(r){if(!r.url)throw"init";return dvPut(f,r.url)}).then(function(id){return gasPost({act:"dvd_add",id:id,title:String(title).slice(0,80),d:d})}).then(function(r){dvL=r.videos;dvRender()})}
function dvUp(f){if(!f.size)return Promise.reject(0);return dvDur(f).then(function(d){return dvSave(f,f.name.replace(/\.[^.]+$/,""),d)})}
$("df").onchange=function(){var fs=[].slice.call(this.files),inp=this,i=0;if(!fs.length)return;
(function nx(){if(i>=fs.length){inp.value="";dvS("Upload finished. It will play on the ZA DVD channel.");return}var f=fs[i++];dvUp(f).then(nx).catch(function(c){inp.value="";dvS(f.name+" upload failed"+(c?" ("+c+")":""))})})()};
$("bL").onclick=function(){if(prevC)play(prevC,best(prevC));else toast("No previous channel")};
var pip=$("bP");if(!(document.pictureInPictureEnabled||video.webkitSetPresentationMode))pip.style.display="none";
pip.onclick=function(){try{if(document.pictureInPictureElement)document.exitPictureInPicture();else if(video.requestPictureInPicture)video.requestPictureInPicture().catch(function(){toast("Could not start Picture-in-Picture")});else video.webkitSetPresentationMode(video.webkitPresentationMode==="picture-in-picture"?"inline":"picture-in-picture")}catch(e){toast("Could not start Picture-in-Picture")}};
video.setAttribute("autopictureinpicture","");
var slT=0,slM=0,slI=[0,30,60,90],slX=0,slSV=$("bZ").innerHTML;
$("bZ").onclick=function(){slX=(slX+1)%slI.length;slM=slI[slX];clearTimeout(slT);var z=$("bZ");z.innerHTML=slM?slSV+"<b style=\"margin-left:3px\">"+slM+"</b>":slSV;if(slM){slT=setTimeout(function(){stop();slM=0;slX=0;z.innerHTML=slSV;toast("Stopped by sleep timer")},slM*60000);toast("Sleep timer: "+slM+" min")}else toast("Sleep timer off")};
var sx=0,sy=0,st0=0,sk=0,vbE=video.parentNode;
vbE.addEventListener("touchstart",function(e){var t=e.touches[0],r=vbE.getBoundingClientRect();sk=e.touches.length===1&&(t.clientY-r.top)<r.height*.8;sx=t.clientX;sy=t.clientY;st0=Date.now()},{passive:true});
vbE.addEventListener("touchend",function(e){if(gm||!sk||!L||!L.length)return;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Date.now()-st0>700||Math.abs(dy)<70||Math.abs(dx)>Math.abs(dy)*.6)return;var i=cur?L.indexOf(cur):-1,n=i<0?L[0]:L[(i+(dy<0?1:-1)+L.length)%L.length];if(!n||n===cur)return;go(n);toast((dy<0?"▲ ":"▼ ")+n.n)},{passive:true});
function catOrder(){return["all","fav"].concat(recs.length?["rec"]:[]).concat(catList().o)}
function catGo(d){var o=catOrder(),i=o.indexOf(cat);if(i<0)i=0;cat=o[(i+d+o.length)%o.length];rCats();rGrid();toast("📂 "+({all:"All",fav:"♥ Favourite",rec:"🕘 Recent"}[cat]||cat))}
function chGo(d){if(!L||!L.length)return;var i=cur?L.indexOf(cur):-1,n=i<0?L[0]:L[(i+d+L.length)%L.length];if(n&&n!==cur){go(n);toast((d>0?"▼ ":"▲ ")+n.n)}}
document.addEventListener("keydown",function(e){var t=e.target,tg=t&&t.tagName,k=e.key,c=e.keyCode;if(e.ctrlKey||e.altKey||e.metaKey||tg==="INPUT"||tg==="TEXTAREA"||tg==="SELECT")return;if(document.querySelector("#zm.on,#lm.on,#dm.on,#ab.on"))return;
var inG=t&&t.closest&&t.closest("#grid");
if(inG){if(k==="Escape"||c===10009||c===461||c===27){t.blur();e.preventDefault()}return}
if(k==="ArrowRight"||c===39||c===404)catGo(1);else if(k==="ArrowLeft"||c===37||c===403)catGo(-1);
else if(k==="ArrowDown"||k==="PageDown"||k==="ChannelUp"||c===40||c===34||c===427)chGo(1);
else if(k==="ArrowUp"||k==="PageUp"||k==="ChannelDown"||c===38||c===33||c===428)chGo(-1);
else if((k==="Enter"||c===13)&&(!t||t===document.body||t===document.documentElement||t===video)){var f=grid.querySelector(".card");if(!f)return;f.focus()}
else return;e.preventDefault()},true);
catsEl.addEventListener("wheel",function(e){if(catsEl.scrollWidth>catsEl.clientWidth+2&&catsEl.scrollHeight<=catsEl.clientHeight+2&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){catsEl.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
ap();rCats();preLogos();rGrid();setTimeout(function lgGo(){if(cur&&video.readyState<3){setTimeout(lgGo,3000);return}if(window.requestIdleCallback)requestIdleCallback(loadLogos,{timeout:4000});else loadLogos()},2500);
(function(){var ids=["ab","dm","lm","zm"],st={},skip=0;function el(i){return document.getElementById(i)}
function topM(){for(var i=0;i<ids.length;i++){var e=el(ids[i]);if(e&&e.classList.contains("on"))return e}return null}
var mo=new MutationObserver(function(){ids.forEach(function(i){var e=el(i),on=!!e&&e.classList.contains("on");if(on===!!st[i])return;st[i]=on;if(on)history.pushState({m:1},"");else{skip++;history.back()}})});
ids.forEach(function(i){var e=el(i);if(e)mo.observe(e,{attributes:true,attributeFilter:["class"]})});
window.addEventListener("popstate",function(){if(skip>0){skip--;return}var e=topM();if(!e)return;st[e.id]=false;if(e.id==="zm")$("zcx").onclick();else if(e.id==="dm")dvClose();else if(e.id==="lm")lvClose();else el("abx").click();if(e.classList.contains("on")){st[e.id]=true;history.pushState({m:1},"")}})})()
})();
["gesturestart","gesturechange","gestureend"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},{passive:false})});

document.addEventListener("contextmenu",function(e){var t=e.target&&e.target.tagName;if(document.documentElement.classList.contains("tch")&&t!=="INPUT"&&t!=="TEXTAREA")e.preventDefault()});
(function(){
var wl=null,hasWL=!!(navigator.wakeLock&&navigator.wakeLock.request);
function req(){if(!hasWL||document.visibilityState!=="visible"||(wl&&!wl.released))return;try{navigator.wakeLock.request("screen").then(function(l){wl=l;l.addEventListener("release",function(){if(wl===l)wl=null;setTimeout(req,300)})}).catch(function(){})}catch(e){}}
function all(){req()}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")all()});
["click","touchstart","keydown","pointerdown"].forEach(function(k){document.addEventListener(k,all,{passive:true})});
window.addEventListener("pageshow",all);window.addEventListener("focus",all);
setInterval(req,20000);all()})();
(function(){var d=new Date(),p=function(n){return("0"+n).slice(-2)},md=p(d.getMonth()+1)+"-"+p(d.getDate()),ymd=d.getFullYear()+"-"+md;
var T={"02-21":["Language Martyrs' Day","#111,#c1121f"],"03-26":["Independence Day","#006a4e,#f42a41"],"04-14":["Happy Pohela Boishakh","#e63946,#ff9f1c"],"12-16":["Victory Day","#006a4e,#f42a41"]},
K={"21":"02-21","26":"03-26","boishakh":"04-14","16":"12-16"},E=["Eid Mubarak 🌙","#0f766e,#d4a017"],
EID=["2027-03-09","2027-03-10","2027-03-11","2027-05-16","2027-05-17","2027-05-18","2028-02-26","2028-02-27","2028-02-28","2028-05-05","2028-05-06","2028-05-07"],
q=(location.search.match(/[?&]theme=(\w+)/)||[])[1],x=null;
if(q==="eid"||EID.indexOf(ymd)>=0)x=E;else if(q&&K[q])x=T[K[q]];else if(T[md])x=T[md];
if(!x)return;var c=x[1].split(",");document.documentElement.style.setProperty("--lg","linear-gradient(135deg,"+c[0]+","+c[1]+")");
var sb=document.querySelector(".sub");if(sb)sb.textContent=x[0]})();
(function(){var o={passive:false};
document.addEventListener("keydown",function(e){if((e.ctrlKey||e.metaKey)&&(e.key==="+"||e.key==="-"||e.key==="="||e.key==="0"))e.preventDefault()});
document.addEventListener("wheel",function(e){if(e.ctrlKey)e.preventDefault()},o);
document.addEventListener("touchmove",function(e){if(e.touches.length>1)e.preventDefault()},o)})();

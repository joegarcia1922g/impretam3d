import{i as k,N as Pe,$ as Q,e as ce,J as de,v as pe,f as me,d as W}from"./index-DFl1jhnN.js";import{r as J,s as Ae,m as Ee}from"./studio-BPoBLbcg.js";import{m as Te}from"./slicer-jdRx52TZ.js";import{c as Be,m as De}from"./project-autosave-CVMY5ldi.js";import{v as he,d as re,r as O,t as Y,a as Re,p as ve,f as te,b as _,c as ue,k as ee}from"./generate-2TBOkrwy.js";import{W as Fe,O as Ie,a as Oe,S as Ue,D as fe,H as Ve,P as He,M as Ze,b as Xe,c as Ne,d as Ye,B as qe,V as be,R as Ge}from"./three-DRkvTaSm.js";import{fallback as Ke}from"./viewer-LfTm7_2I.js";import"./vendor-uzh0YU0h.js";import"./model-vendor-ClJ5tEtF.js";function We(i,a){const o=i.querySelector("canvas"),e=o.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),s=e?new Fe({canvas:o,context:e,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}):Ke(o),n=new Ie(-1,1,1,-1,.01,5e3);n.up.set(0,0,1);const l=new Oe(n,o);l.enablePan=!1,l.minZoom=.35,l.maxZoom=6,l.maxPolarAngle=Math.PI*.98;const c=new Ue,d=new fe(16775660,2.32);d.position.set(-140,-270,440);const v=new fe(15069183,1.15);v.position.set(180,230,150),c.add(new Ve(16776191,12896492,1.6),d,v);let m;e&&(s.setPixelRatio(Math.min(window.devicePixelRatio,2)),s.shadowMap.enabled=!0,s.shadowMap.type=He,d.castShadow=!0,d.shadow.mapSize.set(1536,1536),d.shadow.normalBias=.1,d.shadow.bias=-12e-5,m=new Ze(new Xe(2600,2600),new Ne({opacity:.19,color:1780553})),m.receiveShadow=!0,c.add(m));let b,h,$,z,A;const U=()=>{z||!b||(z=requestAnimationFrame(()=>{z=0,s.render(c,n)}))};function L(){const g=i.clientWidth,w=i.clientHeight;if(!$||!g||!w)return;n.updateMatrixWorld();const S=n.matrixWorldInverse.elements,y=R=>Math.abs(S[R])*$.x+Math.abs(S[R+4])*$.y+Math.abs(S[R+8])*$.z,T=h==="card"?1.16:1.12,M=Math.max(y(0)*w/g,y(1),$.length()*.38)*T/2;Object.assign(n,{left:-M*g/w,right:M*g/w,top:M,bottom:-M}),n.updateProjectionMatrix(),s.setSize(g,w,!1),U()}function E(g=!1){$&&(n.position.set(...g?[0,-1e-5,1]:h==="card"?[.08,-.34,1]:[.48,-1,.42]).normalize().multiplyScalar(1100),n.zoom=1,l.update(),L())}function D(g,w,S){const y=!b||w!==h;b&&(c.remove(b),J(b)),b=g,h=w;const T=new qe().setFromObject(g);if($=T.getSize(new be),g.position.sub(T.getCenter(new be)),m){m.position.z=-$.z/2-(h==="card"?3:.5),m.visible=n.position.z>=0;const M=$.length()*.66;Object.assign(d.shadow.camera,{left:-M,right:M,top:M,bottom:-M,far:2e3}),d.shadow.camera.updateProjectionMatrix()}return c.add(b),y||S?E():L(),$.toArray()}function P(g){if(!b||!A||Math.hypot(g.clientX-A[0],g.clientY-A[1])>5)return;const w=o.getBoundingClientRect(),S=new Ge;S.setFromCamera({x:(g.clientX-w.x)/w.width*2-1,y:1-(g.clientY-w.y)/w.height*2},n);const y=S.intersectObject(b)[0];y&&a(y.object.userData.part)}o.onpointerdown=g=>{A=[g.clientX,g.clientY]},o.onpointerup=P,l.addEventListener("change",U);const C=new ResizeObserver(L);return C.observe(i),{show:D,reset:E,zoom(g){n.zoom=Ye.clamp(n.zoom*g,l.minZoom,l.maxZoom),n.updateProjectionMatrix(),U()},close(){C.disconnect(),cancelAnimationFrame(z),l.dispose(),J(b),m?.geometry.dispose(),m?.material.dispose(),d.shadow.dispose(),s.dispose()}}}const ke=new TextEncoder().encode("KITCARD1"),H=20,ae=8192,ie=24e6,Z="Elige un proyecto .kitcard válido de IMPRETAM.",Je=Uint32Array.from({length:256},(i,a)=>{for(let o=0;o<8;o++)a=a>>>1^(a&1?3988292384:0);return a});function oe(i,a=0,o=4294967295){for(let e=a;e<i.length;e++)o=Je[(o^i[e])&255]^o>>>8;return o}function $e(i){if(typeof i?.preset!="string"||Array.isArray(i)||i.paint!=null&&(typeof i.paint!="object"||Array.isArray(i.paint)))throw Error(Z);return he(i)}function xe(i,a,o){if(i.preset!=="archivo"){if(a!==""||o!==0)throw Error(Z);return}if(typeof a!="string"||a.length>512||!/^.+\.(stl|obj|3mf)$/i.test(a)||/[\\/:]/.test(a)||[...a].some(e=>e.charCodeAt(0)<32)||o<1||o>ie)throw Error("El proyecto necesita un STL, OBJ o 3MF de hasta 24 MB.")}function ge(i,a){const o=$e(i),e=o.preset==="archivo"?a:null,s=e?.filename??"",n=e?.buffer instanceof ArrayBuffer?new Uint8Array(e.buffer):new Uint8Array;xe(o,s,n.length);const l=new TextEncoder().encode(JSON.stringify({params:o,filename:s}));if(l.length>ae)throw Error(Z);const c=new Uint8Array(H);c.set(ke);const d=new DataView(c.buffer);return d.setUint32(8,l.length,!0),d.setUint32(12,n.length,!0),d.setUint32(16,oe(n,0,oe(l))^4294967295,!0),new Blob([c,l,n],{type:"application/octet-stream"})}async function Qe(i){if(!(i instanceof Blob)||i.size<=H||i.size>H+ae+ie)throw Error(Z);const a=await i.arrayBuffer(),o=new Uint8Array(a);if(!ke.every((m,b)=>m===o[b]))throw Error(Z);const e=new DataView(a),s=e.getUint32(8,!0),n=e.getUint32(12,!0),l=H+s;if(!s||s>ae||n>ie||l+n!==o.length)throw Error("El proyecto .kitcard está incompleto o excede los límites.");if((oe(o,H)^4294967295)>>>0!==e.getUint32(16,!0))throw Error("El proyecto .kitcard está dañado. Abre otra copia.");let c;try{c=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(o.subarray(H,l)))}catch{throw Error(Z)}const d=$e(c?.params),v=c.filename;return xe(d,v,n),{params:d,file:n?{filename:v,buffer:a.slice(l)}:null}}const _e=i=>String(i).replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]);function f(i){if(!Number.isFinite(i))throw Error("Revisa las medidas de la tarjeta.");return Math.round(i*1e3)/1e3}function ne(i,a,o=0,e=0){if(!i?.length)return"";const s=i.map(n=>"M"+n.map(([l,c])=>f(l+o)+","+f(-c-e)).join("L")+"Z").join("");return`<path fill="${a}" fill-rule="evenodd" d="${s}"/>`}function we(i,a,o,e){const[s,n]=Y(a,i.id);return ne(i.paths,a.palette[s],o,e)+ne(i.accents,a.palette[n],o,e)}function ye(i){let a=1/0,o=-1/0,e=1/0,s=-1/0;for(const n of i)for(const[l,c]of n)a=Math.min(a,l),o=Math.max(o,l),e=Math.min(e,c),s=Math.max(s,c);return{left:a,right:o,bottom:e,top:s}}function je(i,a,o){const e=[];for(const s of i){let n=s.at(-1);for(const l of s){if(n[a]<o!=l[a]<o){const c=(o-n[a])/(l[a]-n[a]);e.push(n[1-a]+(l[1-a]-n[1-a])*c)}n=l}}return e.sort((s,n)=>s-n)}function et(i){const{left:a,right:o,bottom:e,top:s}=ye(i);let n=0,l=[(a+o)/2,(e+s)/2];for(let c=1;c<20;c++){const d=e+(s-e)*c/20,v=je(i,1,d);for(let m=1;m<v.length;m+=2){const h=(v[m]-v[m-1])*(1-Math.abs(c-10)/20);h>n&&(n=h,l=[(v[m]+v[m-1])/2,d])}}return l}function Me(i,a,o,e){return`<g transform="translate(${f(a)} ${f(-o)})">
    <circle r="${f(e)}" fill="#fff" stroke="#192038" stroke-width="${f(e/9)}"/>
    <text y=".35em" text-anchor="middle" font-size="${f(e*1.18)}" fill="#192038"
      font-family="Arial,sans-serif" font-weight="700">${i+1}</text></g>`}function tt({width:i,height:a,parts:o,framePaths:e},s){const n=Math.max(i,a)/36,l=[],c=o.map(d=>{const[v,m]=d.offset,[b,h]=et(d.paths);return l.push(Me(d.id,b+v,h+m,n)),we(d,s,v,m)});return`<svg role="img" aria-label="Tarjeta de ${o.length} piezas numeradas, antes de girar para imprimir"
      viewBox="${f(-n)} ${f(-a-n)} ${f(i+2*n)} ${f(a+2*n)}">
    <g stroke="#17213a" stroke-opacity=".48" stroke-width="${f(n/24)}" stroke-linejoin="round">
      ${ne(e,s.palette[s.rail])}${c.join("")}
    </g>${l.join("")}</svg>`}function at(i,a){const o=i.find(m=>m.id===0),e=i.filter(m=>m.id).sort((m,b)=>m.station-b.station),{left:s,right:n,top:l,bottom:c}=ye(o.paths),d=(n-s)/42,v=e.map((m,b)=>{const h=m.station,$=je(o.paths,0,h).at(-1)??l,z=s+(n-s)*(b+1)/(e.length+1);return`<g data-station="${f(h)}">
      <path d="M${f(z)},${f(-l-2.5*d)} L${f(h)},${f(-l-d)}
        V${f(-$)}" stroke="#3b315b" stroke-width="${f(d/9)}" fill="none" stroke-dasharray="${f(d/3)}"/>
      <circle cx="${f(h)}" cy="${f(-$)}" r="${f(.25*d)}" fill="#38276b" stroke="#fff" stroke-width="${f(d/12)}"/>
      ${Me(m.id,z,l+3.5*d,d)}
    </g>`});return`<svg role="img" aria-label="Posiciones sobre el lomo, de izquierda a derecha, piezas ${e.map(m=>m.id+1).join(", ")}"
    viewBox="${f(s-d)} ${f(-l-5*d)} ${f(n-s+2*d)} ${f(l-c+6*d)}">
    <g stroke="#192038" stroke-opacity=".45" stroke-width="${f(d/28)}">${we(o,a,0,0)}</g>
    ${v.join("")}</svg>`}function it(i){const a=o=>i.palette[Y(i,o)[0]];return`<svg class="joint" role="img" aria-label="Baja la costilla perpendicular al lomo. Su ranura inferior entra en la superior del lomo."
    viewBox="0 0 280 146">
    <g stroke="#192038" stroke-linejoin="round">
      <path fill="${a(0)}" d="M38 69L135 93V112L145 115V96L242 120V144L38 93Z"/>
      <path fill="${a(1)}" d="M89 27L191 2V35L145 46V28L135 31V49L89 60Z"/>
    </g>
    <g fill="none" stroke="#6038bb" stroke-width="2.5" stroke-linecap="round">
      <path d="M140 54V83M134 77L140 84L146 77"/>
      <path d="M186 76V64H198"/>
    </g>
    <g fill="#27233f" font-family="Arial,sans-serif" font-size="13" font-weight="700">
      <text x="15" y="47">Costilla</text><text x="41" y="120">Lomo</text><text x="202" y="69">90°</text>
    </g></svg>`}const ot=`
*{box-sizing:border-box}
body{margin:0;background:#f5f5fb;color:#192038;font:16px/1.45 system-ui,Arial,sans-serif}
main{max-width:1050px;margin:auto;padding:32px;background:#fff}
header,.spec{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
header{font-weight:800;letter-spacing:.12em;font-size:13px;text-transform:uppercase;color:#5631ac}
h1,h2,p{margin:0}
h1{font-size:clamp(26px,4vw,38px);line-height:1.18;letter-spacing:-.035em;overflow-wrap:anywhere;margin:12px 0 20px}
h2{font-size:20px;margin-bottom:6px}
p{color:#424661}
.spec{border-block:1px solid #dddce9;padding:14px 0}
.spec div{font-size:13px;color:#565579}
.spec b{display:block;color:#192038;font-size:17px}
article{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:24px;margin:22px 0}
svg{display:block;width:100%;height:auto}
.card svg{max-height:455px;margin-top:12px}
.steps{background:#f5f3ff;border-radius:16px;padding:18px}
.steps ol{padding-left:22px;margin:0}
.steps li{margin-top:10px}
li::marker{font-weight:800;color:#5631ac}
.joint{max-height:150px}
.slots svg{max-height:295px;margin-top:10px}
footer{border-left:4px solid #6840c4;margin-top:18px;padding-left:14px;font-size:14px}
@media screen and (max-width:720px){
  main{padding:18px} article{grid-template-columns:minmax(0,1fr);gap:16px}
  .spec{display:grid;grid-template-columns:1fr 1fr}
}
@page{size:A4 portrait;margin:10mm}
@media print{
  body{background:white;font-size:10pt;line-height:1.35;print-color-adjust:exact;-webkit-print-color-adjust:exact}
  main{padding:0}
  header,.spec div{font-size:9pt}
  h1{font-size:18pt;margin:2mm 0 3mm}
  h2,.spec b{font-size:12pt}
  .spec{padding:2mm 0}
  article{gap:5mm;margin:5mm 0}
  .card svg{max-height:89mm;margin-top:2mm}
  .steps{padding:3mm}.steps li{margin-top:2mm}.joint{max-height:29mm}
  .slots svg{max-height:62mm;margin-top:2mm}
  footer{margin-top:4mm;font-size:9pt}
  section,footer{break-inside:avoid}
}`;function nt(i,a,o){const e=he(a),{width:s,height:n,parts:l}=i,c=_e(o||re[e.preset]||"Kit Card"),d=`<!doctype html>
<html lang="es-MX"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Guía de montaje de ${c}</title><style>${ot}</style></head>
<body><main>
  <header><span>IMPRETAM</span><span>Kit Card · Guía de montaje</span></header>
  <h1>${c}</h1>
  <div class="spec">
    <div>Piezas<b>${l.length}</b></div>
    <div>Tarjeta sin girar<b>${O(s)} × ${O(n)} mm</b></div>
    <div>Espesor<b>${O(e.gauge)} mm</b></div>
    <div>Holgura total<b>${O(e.gap)} mm</b></div>
    <div>Ancho de ranura<b>${O(e.gauge+e.gap)} mm</b></div>
  </div>
  <article>
    <section class="card"><h2>Identifica las piezas</h2>
      <p>La pieza 1 es el lomo. Usa los números de la guía para ordenar las costillas.</p>
      ${tt(i,e)}
    </section>
    <section class="steps"><h2>Arma el kit</h2>
      ${it(e)}
      <ol>
        <li>Corta los puentes que unen las piezas al marco. Retira las rebabas y conserva el orden.</li>
        <li>Coloca el lomo con las ranuras hacia arriba, como en el dibujo inferior.</li>
        <li>Empieza por la izquierda. Baja cada costilla a <b>90°</b> y encaja su ranura inferior en la ranura superior del lomo. Avanza hacia la derecha sin forzar.</li>
      </ol>
    </section>
  </article>
  <section class="slots"><h2>Posición de las costillas</h2>
    <p>Sigue cada línea hasta la ranura de la pieza 1. Los dibujos no están a escala de impresión.</p>
    ${at(l,e)}
  </section>
  <footer><b>Comprueba el ajuste antes de imprimir todo el kit</b>
    <p>Imprime la muestra con el mismo material y los mismos ajustes. Inserta la lengüeta de canto en la ranura. Si se atasca, aumenta la holgura.
    Si queda suelta, redúcela. Repite la prueba antes de imprimir la tarjeta.</p>
  </footer>
</main></body></html>`;return new Blob([d],{type:"text/html;charset=utf-8"})}const rt={tiburon:'<path d="M3 7 18 15 34 13 31 3Q41 5 47 12Q65 11 77 21L66 23 71 25Q62 30 45 29L31 36 33 28 18 24 6 32 10 21Z"/><path fill="#f9c673" d="M19 22Q44 24 66 22L69 25Q57 30 42 28Z"/><circle fill="white" cx="63" cy="18" r="2.2"/>',avion:'<path d="M3 18 9 17 5 9 12 9 21 16 37 15 26 1 35 1 54 15Q72 14 78 20 72 25 54 25L35 39 26 39 37 25 21 24 12 31 5 31 9 23 3 22Z"/><path fill="#ffab60" d="M55 17H65L69 20 65 23H55Z"/>',dino:'<path d="M1 23 19 19 17 13 25 16 24 9 31 12 33 4 39 9 44 2 49 10 57 6 59 13 66 11 66 17 76 19 79 25 66 26 58 24 56 36 49 36 48 29 33 28 30 36 23 36 27 24Z"/><path fill="#fc9950" d="M16 20 33 14 47 12 65 18 55 17 34 18Z"/><circle cx="71" cy="21" r="1.5" fill="white"/>'};function B(i,a=!1){const[o,e,s,n,l]=te[i],c=`min="${e}" max="${s}" step="${n}"`;return`<div class="kcField"><label for="kc-${i}">${o}</label>
    <div class="kcNumber"><input id="kc-${i}" data-number="${i}" type="number" inputmode="decimal" ${c} required><span>${l}</span></div>
    ${a?`<input type="range" data-range="${i}" aria-label="Ajustar ${o}" ${c}>`:""}</div>`}function st(){return`<section class="wrap page kc">
    <div class="kcHeading"><div class="kcTitle"><a class="back" href="#apps" aria-label="Volver a herramientas">${k("ArrowLeft",20)}</a><h1>Kit Card</h1>${Pe("kitcard")}</div>
    <div class="kcActions">
    <button class="linebtn" data-open>${k("FolderOpen",17)} Abrir</button>
    <button class="linebtn" data-save>${k("Save",17)} Guardar</button>
    <button class="btn" id="export" disabled>${k("Download",17)} Exportar kit</button></div></div>
    <input type="file" id="kcFile" hidden accept=".stl,.obj,.3mf,.kitcard">
    <div class="kcStudio">
    <section class="kcPanel">
      <div class="kcTabs" role="group" aria-label="Ajustes del kit">
       ${[["design","SlidersHorizontal","Diseño"],["colors","Layers","Colores"],["bed","Printer","Impresora"]].map(([i,a,o])=>`<button data-tab="${i}">${k(a,16)}${o}</button>`).join("")}
      </div>
      <div class="kcPane" data-pane="design">
        <div class="kcRow"><h2>Objeto</h2><button class="kcLink" data-reset>${k("RotateCcw",14)} Restablecer</button></div>
        <div class="kcPresets">${Object.entries(re).map(([i,a])=>`<button data-design="${i}"><svg viewBox="0 0 80 40" fill="currentColor" aria-hidden="true">${rt[i]}</svg>${a}</button>`).join("")}</div>
        <button class="kcUpload" data-open>${k("Upload",19)}<span><b id="kcName">Subir mi objeto 3D</b><small>STL, OBJ o 3MF · hasta 24 MB</small></span></button>
        <div id="kcImport" hidden>
          <label>Orientación del corte<select id="kcAxis"><option value="-1">Automática</option>${Re.map((i,a)=>`<option value="${a}">${i}</option>`).join("")}</select></label>
          <label hidden>Cuerpo del archivo<select id="kcBody"></select></label>
          <p>El kit conserva la silueta y secciones del objeto. Puedes recolorearlas en Colores.</p>
        </div>
        ${B("count",!0)}${B("length",!0)}
        <div class="kcPair">${B("gauge")}${B("gap")}</div>
        <div class="kcFit">${k("Scale",18)}<span id="kcSlot"></span><button data-test class="kcLink" disabled>Probar ajuste</button></div>
      </div>
      <div class="kcPane" data-pane="colors" hidden>
        <h2>Filamentos</h2>
        <p>Cuatro colores para toda la tarjeta. Pulsa un color para cambiarlo en todas las piezas.</p>
        <div class="kcPalette">${[0,1,2,3].map(i=>`<label><input type="color" data-ink="${i}" aria-label="Filamento ${i+1}"><span></span></label>`).join("")}</div>
        <div class="kcRow kcThemes">${ve.map((i,a)=>`<button data-theme="${a}" aria-label="Paleta ${a+1}">${i.map(o=>`<b style="background:${o}"></b>`).join("")}</button>`).join("")}</div>
        <label>Selecciona una pieza<select id="kcPiece"></select></label>
        <div class="kcSwatches"></div>
        <p>También puedes seleccionar la pieza directamente en la vista 3D. Para un solo tono elige el mismo filamento dos veces.</p>
        <button class="kcLink" id="kcRepaint">${k("RotateCcw",14)} Recuperar colores iniciales</button>
      </div>
      <div class="kcPane" data-pane="bed" hidden>
        <h2>Área de impresión</h2>
        <div class="kcBeds">${[180,220,256].map(i=>`<button data-bed="${i}">${i} × ${i}</button>`).join("")}</div>
        <div class="kcPair">${B("bedX")}${B("bedY")}</div>
        ${B("margin",!0)}
        <div class="kcPlan"><div><b></b></div><span></span></div>
        ${B("bridge",!0)}
        <p>Los puentes sujetan las piezas al marco. Un puente fino facilita separarlas. Prueba el encaje antes de imprimir toda la tarjeta.</p>
        <button class="linebtn" data-test disabled>${k("Download",16)} Probeta de encaje</button>
      </div>
    </section>
    <div class="kcResult">
      <div class="kcStage">
        <div class="kcMode" role="group" aria-label="Vista del kit">${[["card","Grid3x3","Tarjeta"],["assembled","Box","Armado"],["apart","Layers","Despiece"]].map(([i,a,o])=>`<button data-mode="${i}">${k(a,16)}${o}</button>`).join("")}</div>
        <div class="kcScene"><canvas aria-label="Vista giratoria del kit en 3D"></canvas></div>
        <div class="kcView"><button data-zoom="1.22" aria-label="Acercar">${k("ZoomIn",19)}</button><button data-zoom="0.82" aria-label="Alejar">${k("ZoomOut",19)}</button><button data-center aria-label="Centrar">${k("Scan",19)}</button><button data-top aria-label="Vista superior">${k("Grid3x3",18)}</button></div>
        <div class="kcNote" role="status">Preparando la tarjeta…</div>
        <div class="kcFoot"><span id="kcMeasure"></span><button id="kcFits" disabled></button></div>
      </div>
      <div class="kcReadout">
        <div class="kcStat"><small>En la tarjeta</small><b id="kcCount">—</b></div>
        <div class="kcStat"><small>Colores por capa</small><b id="kcInks">—</b></div>
        <button class="linebtn" data-guide disabled>${k("BookOpen",17)} Guía de armado</button>
      </div>
      <div class="kcWarn" role="status" hidden></div>
      <div class="kcHint">${k("Hand",16)} Arrastra para girar · Toca una pieza para cambiar su color</div>
    </div>
    </div>
    <div class="kcFiles"><div id="kcBackup"></div><div id="kcDrafts"></div></div>
  </section>`}function ht(i){i.innerHTML=st();const a=t=>Q(t,i),o=t=>ce(t,i);let e=_(),s=null,n,l="card",c=0,d,v,m=!1,b=!1,h=0;const $=a(".kcNote"),z=a(".kcWarn"),A=()=>s?.filename.replace(/\.[^.]+$/,"")||re[e.preset],U=()=>"IMPRETAM-Kit-"+A().replace(/[^\p{L}\d_-]/gu,"_").slice(0,50),L=Be({scope:"kit-card",extension:".kitcard",name:U,snapshot:()=>ge(e,s),canSave:()=>b});L.mount(a("#kcBackup")),De(a("#kcDrafts"),"kit-card",R);const E=We(a(".kcScene"),t=>{b&&(c=t,C(),D("colors"))});function D(t){o("[data-tab]").forEach(p=>p.setAttribute("aria-pressed",String(p.dataset.tab===t))),o("[data-pane]").forEach(p=>p.hidden=p.dataset.pane!==t)}function P(){o("[data-design]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.design===e.preset))),a("#kcName").textContent=s?.filename||"Subir mi objeto 3D",a("#kcImport").hidden=!s,a("#kcAxis").value=e.axis,o("[data-bed]").forEach(t=>t.setAttribute("aria-pressed",String(+t.dataset.bed===e.bedX&&e.bedX===e.bedY)));for(const t of o("[data-number]"))t.value=e[t.dataset.number];for(const t of o("[data-range]"))t.value=e[t.dataset.range],t.style.setProperty("--kc-pct",100*(t.value-t.min)/(t.max-t.min)+"%");a("#kcSlot").textContent="Ranura de "+O(e.gauge+e.gap)+" mm"}function C(){c>=e.count&&(c=0);const t=a("#kcPiece");t.replaceChildren(new Option("Marco y puentes","-1"),...Array.from({length:e.count},(r,u)=>new Option(u+1+" · "+(u?"Costilla "+u:"Lomo central"),u))),t.value=c,o("[data-ink]").forEach((r,u)=>{r.value=e.palette[u],r.parentNode.style.setProperty("--kc-ink",r.value),r.nextElementSibling.textContent=r.value.toUpperCase()});const p=c<0?[e.rail]:Y(e,c);a(".kcSwatches").innerHTML=p.map((r,u)=>`<p>${u?"Detalle":"Principal"}</p><div>${e.palette.map((x,j)=>`<button data-slot="${u}" data-tone="${j}" style="background:${x}" aria-pressed="${j===r}" aria-label="${u?"Detalle":"Principal"} · Filamento ${j+1}"></button>`).join("")}</div>`).join("")}function g(t=!1){const p=ee(n,e,l),r=E.show(p,l,t);a("#kcMeasure").textContent=r.map(V=>+V.toFixed(1)).join(" × ")+" mm";const u=new Set([e.palette[e.rail]]);for(const V of n.parts)for(const Ce of Y(e,V.id).slice(0,V.parts.length))u.add(e.palette[Ce]);a("#kcInks").innerHTML=[...u].map(V=>`<span style="background:${V}"></span>`).join("")+" "+u.size+" / 4",a("#kcCount").textContent=e.count+" piezas";const{fits:x,size:j,rotate:X}=n.bed,N=a("#kcFits");N.classList.toggle("tooBig",!x),N.innerHTML=k(x?"CircleCheck":"TriangleAlert",16)+(x?X?"Cabe con giro de 90°":"Cabe en tu cama":"Excede la cama");const K=a(".kcPlan div");K.style.aspectRatio=e.bedX+"/"+e.bedY,K.style.width=Math.min(115,105*e.bedX/e.bedY)+"px",K.classList.toggle("tooBig",!x);const le=K.firstElementChild;le.style.width=Math.min(105,100*j[0]/e.bedX)+"%",le.style.height=Math.min(105,100*j[1]/e.bedY)+"%",a(".kcPlan span").innerHTML=`<b>${x?"Cabe en la cama":"Fuera del área útil"}</b><br>Tarjeta · ${j.join(" × ")} mm<br>Útil · ${e.bedX-2*e.margin} × ${e.bedY-2*e.margin} mm`;const I=[];x||I.push("La tarjeta mide "+j.join(" × ")+" mm. Reduce el largo o cambia la cama de impresión."),n.bodies>1&&I.push("Se usa el cuerpo "+(e.body+1)+" de "+n.bodies+" del archivo."),n.fragments&&I.push("Se omitieron "+n.fragments+" secciones sueltas que no podían unirse al lomo. Revisa el armado."),n.moved&&I.push("Se ajustaron "+n.moved+" de los cortes para evitar puntas o uniones frágiles."),e.gap<.1&&I.push("Un encaje tan estrecho puede atascarse. Imprime la probeta primero."),z.innerHTML=I.map(me).join(" ")+(!x&&e.length>75?' <button type="button" data-shrink class="kcLink">Ajustar a la cama</button>':""),z.hidden=!I.length}function w(t){b=t,a("#export").disabled=!t||!n.bed.fits,o("[data-guide],[data-save],[data-test],#kcFits").forEach(p=>p.disabled=!t),a(".kcScene").classList.toggle("kcBusy",!t),a(".kcFoot").hidden=a(".kcReadout").hidden=!t,t||(z.hidden=!0)}function S(t){w(!1),$.classList.add("kcError"),$.textContent=t.message||"No pudimos crear el kit. Revisa el objeto y los ajustes."}function y(t=!0,p=!1){const r=++h;clearTimeout(d),v?.abort();const u=v=new AbortController;w(!1),$.classList.remove("kcError"),$.textContent=p?"Ajustando a tu impresora…":"Preparando la tarjeta…",d=setTimeout(async()=>{try{let x=await ue(e,s,u.signal);for(let X=0;p&&!x.bed.fits&&e.length>75&&X<5;X++)e.length=Math.max(75,Math.min(e.length-1,Math.floor(e.length*x.bed.factor)-2)),P(),x=await ue(e,s,u.signal);if(m||r!==h)return;n=x;const j=a("#kcBody");j.parentNode.hidden=n.bodies<2,j.replaceChildren(...Array.from({length:n.bodies},(X,N)=>new Option("Cuerpo "+(N+1),N))),j.value=e.body,g(),w(!0),$.textContent="",t&&L.changed()}catch(x){r===h&&!m&&S(x)}},t&&!p?135:0)}function T(t){l=t,o("[data-mode]").forEach(p=>p.setAttribute("aria-pressed",String(p.dataset.mode===l))),b&&g(!0)}function M(){C(),b&&(g(),L.changed())}async function R(t){if(!t)return;const p=++h;clearTimeout(d),v?.abort(),w(!1),$.textContent="Leyendo el archivo…";try{const r=/\.kitcard$/i.test(t.name);if(!r&&(!/\.(stl|obj|3mf)$/i.test(t.name)||t.size>24e6))throw Error("Elige un STL, OBJ o 3MF de hasta 24 MB, o un proyecto .kitcard.");const u=r?await Qe(t):{params:{..._(),preset:"archivo",bedX:e.bedX,bedY:e.bedY,margin:e.margin},file:{filename:t.name,buffer:await t.arrayBuffer()}};if(p!==h||m)return;L.reset(),e=u.params,s=u.file,c=0,P(),C(),D("design"),T("card"),y(!r)}catch(r){if(p!==h||m)return;de(r.message),y(!1)}}function se(t){const p=ee(n,e,"card");try{return Ee(p,t)}finally{J(p)}}function ze(t,p){if(!b)return;const r=U();if(t==="guide")return W(nt(n,e,A()),r+"-armado.html");if(t==="project")return W(ge(e,s),r+".kitcard");if(t!=="sample"&&!n.bed.fits)return;if(t==="3mf")return W(se(p||"bambu"),r+".3mf");const u=ee(n,e,t==="sample"?"sample":"single");try{W(Ae(u),r+(t==="sample"?"-probeta.stl":"."+t))}finally{J(u)}}function q(t,p){try{ze(t,p)}catch(r){de(r.message||"No se pudo generar el archivo.")}}function Se(){const t=pe("Prueba de encaje",`<p>Imprime la ranura de ${O(e.gauge+e.gap)} mm y la lengüeta de ${e.gauge} mm con los ajustes del kit, al 100 %.</p>
    <p>Coloca la lengüeta de canto. Si se atora, aumenta la holgura. Si baila, redúcela. Prueba en pasos de 0.05 mm.</p>
    <button class="btn" data-coupon>${k("Download")} Descargar probeta STL</button>`);Q("[data-coupon]",t).onclick=()=>{q("sample"),t.close()}}function Le(){if(!b||!n.bed.fits)return;const t=pe("Exportar Kit Card",`<div class="exportPanel"><p>${me(A())} · ${e.count} piezas · ${n.bed.size.join(" × ")} × ${e.gauge} mm</p>
    <div data-laminador></div>
    <div class="kcDownloads"><p>Usa la escala 100 % en tu laminador y revisa los puentes.</p>
    ${[["3mf","Tarjeta 3MF","Colores y piezas"],["stl","Tarjeta STL","Todo unido en un solo material"],["guide","Guía de armado","Ilustrada e imprimible · HTML"],["project","Proyecto editable","Incluye el objeto original · .kitcard"]].map(([r,u,x])=>`<button data-format="${r}">${k(r==="guide"?"BookOpen":r==="project"?"Save":"Box",21)}<span><b>${u}</b><small>${x}</small></span>${k("Download",18)}</button>`).join("")}</div></div>`),p=Te(Q("[data-laminador]",t),{getFile:se});for(const r of ce("[data-format]",t))r.onclick=()=>q(r.dataset.format,p.active())}for(const t of o("[data-range],[data-number]")){const p=t.dataset.range||t.dataset.number,[r,u,x]=te[p];t.oninput=()=>{if(!t.validity.valid){clearTimeout(d),v?.abort(),h++,S(Error(r+" debe estar entre "+u+" y "+x+" con pasos de "+te[p][3]+"."));return}e[p]=+t.value;const j=t.value;P(),t.value=j,C(),y()},t.onblur=()=>{t.validity.valid||(P(),y())}}for(const t of o("[data-ink]"))t.oninput=()=>{e.palette[+t.dataset.ink]=t.value,M()};a("#kcAxis").onchange=t=>{e.axis=+t.target.value,y()},a("#kcBody").onchange=t=>{e.body=+t.target.value,y()},a("#kcPiece").onchange=t=>{c=+t.target.value,C()};const G=a("#kcFile");G.onchange=()=>{R(G.files[0]),G.value=""};const F=a(".kcStudio");return F.ondragover=t=>{t.preventDefault(),F.classList.add("kcDrop")},F.ondragleave=t=>{F.contains(t.relatedTarget)||F.classList.remove("kcDrop")},F.ondrop=t=>{t.preventDefault(),t.stopPropagation(),F.classList.remove("kcDrop"),R(t.dataTransfer.files[0])},a(".kc").onclick=t=>{const p=t.target.closest("button");if(!p||p.disabled)return;const r=p.dataset;if(r.tab&&D(r.tab),r.mode&&T(r.mode),r.zoom&&E.zoom(+r.zoom),"center"in r&&E.reset(),"top"in r&&E.reset(!0),"open"in r&&G.click(),"save"in r&&q("project"),"guide"in r&&q("guide"),"test"in r&&Se(),"shrink"in r&&y(!0,!0),(r.design||"reset"in r)&&(r.design&&e.preset!==r.design&&L.reset(),r.design?(s=null,e={...e,preset:r.design,body:0,axis:-1,paint:{}}):e={..._(),preset:e.preset},c=0,P(),C(),y()),(r.theme||p.id==="kcRepaint")&&(e.palette=[...ve[+r.theme||0]],p.id==="kcRepaint"&&(e.paint={},e.rail=0),M()),r.tone){if(c===-1)e.rail=+r.tone;else{const u=[...Y(e,c)];u[+r.slot]=+r.tone,e.paint[c]=u}M()}r.bed&&(e.bedX=e.bedY=+r.bed,P(),y()),p.id==="export"&&Le(),p.id==="kcFits"&&D("bed")},D("design"),P(),C(),T("card"),y(!1),()=>{m=!0,h++,v?.abort(),clearTimeout(d),E.close(),L.dispose()}}export{ht as kitCard};

import{aB as I}from"./vendor-uzh0YU0h.js";import{i as C,$ as n,e as R,r as q,u as D,d as _,v as O,f as z}from"./index-DFl1jhnN.js";const A=[["bambu","Bambu Studio","Boxes"],["orca","OrcaSlicer","Layers"],["prusa","PrusaSlicer","Box"]],c=location.origin==="https://joegarcia1912g.github.io",N=["localhost","127.0.0.1","[::1]"].includes(location.hostname),k=(c?"http://127.0.0.1:38761":"")+"/__impretam/laminadores";let E="";async function G(){const[{default:e},{strToU8:r,zipSync:s}]=await Promise.all([I(()=>import("./laminadores-C-fliMSC.js"),[]),I(()=>import("./model-vendor-ClJ5tEtF.js").then(i=>i.b),[])]),g={"laminadores.mjs":r(e),"Conectar IMPRETAM.cmd":r(`@echo off\r
cd /d "%~dp0"\r
node laminadores.mjs\r
pause\r
`),"Instrucciones.txt":r(`IMPRETAM · Conexión local

Necesitas Node.js 22 o posterior (https://nodejs.org/) y tu laminador instalado.
Extrae el ZIP. En Windows abre Conectar IMPRETAM.cmd. En macOS o Linux ejecuta node laminadores.mjs en esta carpeta.
Escribe el código solo en https://joegarcia1912g.github.io/IMPRETAM_OFFICIAL-WEBSITE/ y deja la ventana abierta.
Cierra con Ctrl+C al terminar. El código cambia al reiniciar.
El conector solo escucha en 127.0.0.1. Guarda una copia temporal del 3MF o STL en este equipo. Guarda tus cambios con otro nombre desde el laminador.
`)};_(new Blob([s(g)],{type:"application/zip"}),"IMPRETAM-laminadores.zip")}async function L(e,r,s,g){let i;try{i=await fetch(k+e,{method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",headers:{"X-Impretam-Slicer":r,"Content-Type":"application/octet-stream"},body:s,signal:g})}catch{throw Error("No se pudo conectar. Comprueba que el conector esté abierto y permite el acceso local en el navegador.")}if(i.status===403)throw Error("Comprueba el código de sesión y vuelve a intentarlo.");if(i.status===409)throw Error("Espera a que termine de abrirse el otro archivo.");if(i.status===413)throw Error("El conector admite hasta 80 MB en 3MF o 160 MB en STL. Usa la descarga para archivos mayores.");if(!i.ok||!i.headers.get("Content-Type")?.includes("application/json"))throw Error("No se pudo abrir el laminador. Puedes descargar el archivo y abrirlo desde el programa.");return i.json()}function U(e,{getFile:r,original:s,onSelect:g,format:i="3mf",onlyFile:T=!1}){const x=T?A:[...A,["other","Otro laminador","Settings2"]];e.innerHTML=`
    <h3>Laminador</h3>
    <div class="exportSlicers" role="group" aria-label="Laminador">
      ${x.map(([a,t,y])=>`<button type="button" data-slicer="${a}">${C(y,18)}${t}</button>`).join("")}
    </div>
    ${s?`<label class="slicerProject">Archivo para el laminador
      <select data-version>
        <option value="original">3MF original · todas las placas y colores</option>
        <option value="edited">Copia editada · vista actual</option>
      </select></label>`:""}
    <p data-slicer-hint></p>
    <button class="linebtn launchSlicer" type="button" data-launch>${C("ArrowUpRight",18)}<span></span></button>
    ${c?`<div data-connect hidden>
        <b>Conecta tu computadora</b>
        <p>Con Node.js 22 o superior, descomprime el conector y abre <strong>Conectar IMPRETAM.cmd</strong> en Windows. En Mac o Linux ejecuta <code>node laminadores.mjs</code>. Deja la ventana abierta.</p>
        <button type="button" data-connector class="textbutton">${C("Download",16)} Descargar conector ZIP</button>
        <label>Código de sesión<input type="text" inputmode="numeric" maxlength="8" autocomplete="off" data-code placeholder="8 dígitos"></label>
        <p>El archivo se abre en tu equipo. También puedes descargarlo sin conectar.</p>
      </div>`:""}
    <p data-slicer-status role="status"></p>`;const b=n("[data-launch]",e),l=n("[data-slicer-status]",e),p=n("[data-connect]",e),h=n("[data-code]",e),v=n("[data-version]",e),M=R("[data-slicer]",e);let o,d;const j=()=>v?.value==="original"?s:r(o);function B(a){if(a)return"Se abre el proyecto completo con su pintura y ajustes originales, sin los cambios del visor.";if(T)return"";if(o==="other")return"3MF estándar. El color depende del programa que uses.";const t=s?"Solo se incluyen las piezas y colores de la vista actual. ":"";return o==="bambu"?t+"Revisa los filamentos por pieza. Bambu Studio puede usar los tonos de tu proyecto. Para colores estándar elige «Otro laminador».":t+"Abre el 3MF como proyecto y revisa la asignación de filamentos en "+d+"."}function P(a){const t=x.find(m=>m[0]===a)||x[0];o=t[0],d=t[1];for(const m of M)m.setAttribute("aria-pressed",m.dataset.slicer===o);const y=o!=="other"&&(N||c)&&!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent),f=v?.value==="original";n("[data-slicer-hint]",e).textContent=B(f),l.textContent="",b.hidden=!y,p&&(p.hidden=!0),n("span",b).textContent=(c&&!E?"Conectar con ":"Abrir en ")+d,g?.(o,f)}P(q("slicer","bambu")),v&&(v.onchange=()=>P(o));for(const a of M)a.onclick=()=>{P(a.dataset.slicer),D("slicer",o)};return p&&(n("[data-connector]",e).onclick=()=>G().catch(()=>{l.textContent="No se pudo preparar el conector. Recarga e inténtalo de nuevo."})),b.onclick=async()=>{if(c&&!E&&p.hidden){p.hidden=!1,n("span",b).textContent="Abrir en "+d,h.focus();return}const a=c?E||h.value.trim():"local";if(c&&!/^\d{8}$/.test(a)){l.textContent="Escribe los 8 dígitos que aparecen en la ventana del conector.",h.focus();return}const t=new AbortController,y=setTimeout(()=>t.abort(),6e4),f=e.closest("dialog"),m=()=>t.abort();f.addEventListener("close",m,{once:!0});const w=[b,...M,v,h].filter(Boolean);w.forEach(u=>u.disabled=!0),l.textContent="Buscando "+d+" en tu equipo…";try{const{installed:u}=await L("",a,void 0,t.signal);if(c&&(E=a,p.hidden=!0,h.value="",n("span",b).textContent="Abrir en "+d),!u?.includes(o)){const $=A.filter(([S])=>u?.includes(S)).map(([,S])=>S);l.textContent="No encontramos "+d+" en su carpeta habitual. "+($.length?"Disponible en tu equipo · "+$.join(", ")+".":"Descarga el archivo y ábrelo desde tu laminador.");return}if(!e.isConnected||!f.open)return;l.textContent="Preparando archivo…";const F=j();if((await L("/"+o+"."+i,a,F,t.signal)).started!==o)throw Error("Comprueba que el laminador se haya abierto.");l.textContent="Se inició "+d+". Guarda una copia allí si quieres conservar tus cambios."}catch(u){c&&(E="",p.hidden=!1),l.textContent=u.message}finally{clearTimeout(y),f.removeEventListener("close",m),w.forEach(u=>u.disabled=!1)}},{file:j,active:()=>o}}function V(e){const r=/\.3mf$/i.test(e.name),s=O("Abrir en laminador",`<div class="exportPanel">
    <div class="exportInfo"><p>${z(e.name)}</p></div>
    <p>${r?"Se conserva el 3MF completo con su pintura, piezas y placas originales. Elige «Abrir como proyecto» en el laminador.":"El STL contiene la geometría de la pieza sin colores de filamento."}</p>
    <div data-laminador></div>
    <button type="button" data-save-file class="btn">${C("Download",18)} Descargar ${r?"3MF original":"STL"}</button>
  </div>`);U(n("[data-laminador]",s),{getFile:()=>e,format:r?"3mf":"stl",onlyFile:!0}),n("[data-save-file]",s).onclick=()=>_(e,e.name)}export{U as m,V as o};

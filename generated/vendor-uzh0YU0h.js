const kn="modulepreload",Hn=function(G){return"/"+G},Oe={},Wn=function(K,U,o){let j=Promise.resolve();if(U&&U.length>0){let Q=function(V){return Promise.all(V.map(z=>Promise.resolve(z).then(X=>({status:"fulfilled",value:X}),X=>({status:"rejected",reason:X}))))};document.getElementsByTagName("link");const H=document.querySelector("meta[property=csp-nonce]"),ot=H?.nonce||H?.getAttribute("nonce");j=Q(U.map(V=>{if(V=Hn(V),V in Oe)return;Oe[V]=!0;const z=V.endsWith(".css"),X=z?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${V}"]${X}`))return;const W=document.createElement("link");if(W.rel=z?"stylesheet":kn,z||(W.as="script"),W.crossOrigin="",W.href=V,ot&&W.setAttribute("nonce",ot),document.head.appendChild(W),z)return new Promise((F,Ut)=>{W.addEventListener("load",F),W.addEventListener("error",()=>Ut(new Error(`Unable to preload CSS for ${V}`)))})}))}function q(Q){const H=new Event("vite:preloadError",{cancelable:!0});if(H.payload=Q,window.dispatchEvent(H),!H.defaultPrevented)throw Q}return j.then(Q=>{for(const H of Q||[])H.status==="rejected"&&q(H.reason);return K().catch(q)})};/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const On={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=([G,K,U])=>{const o=document.createElementNS("http://www.w3.org/2000/svg",G);return Object.keys(K).forEach(j=>{o.setAttribute(j,String(K[j]))}),U?.length&&U.forEach(j=>{const q=Ie(j);o.appendChild(q)}),o},Un=(G,K={})=>{const o={...On,...K};return Ie(["svg",o,G])};/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jn=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zn=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bn=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nn=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gn=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"}],["path",{d:"m16 9-5.5 5.5L8 12"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qn=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zn=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jn=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kn=[["path",{d:"M12 12h.01"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qn=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18"}],["path",{d:"M16 10h.01"}],["path",{d:"M12 10h.01"}],["path",{d:"M8 10h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M8 18h.01"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xn=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yn=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ta=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ea=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ra=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const na=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aa=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oa=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ia=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16 9-5.5 5.5L8 12"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sa=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ca=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const la=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ua=[["path",{d:"M12 13v8"}],["path",{d:"M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742"}],["path",{d:"m9 16 3-3 3 3"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ha=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fa=[["path",{d:"M11 17h.01"}],["path",{d:"M11.496 2c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368.713.713 0 0 1 .758.757 4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918 10 10 0 0 1 11.496 2"}],["path",{d:"M12 12h.01"}],["path",{d:"M16 16h.01"}],["path",{d:"M16 3h.01"}],["path",{d:"M21 4h.01"}],["path",{d:"M21 8h.01"}],["path",{d:"M7 14h.01"}],["path",{d:"M9 8h.01"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const da=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pa=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10"}],["path",{d:"M6 14h2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const va=[["path",{d:"M11.25 16.25h1.5L12 17z"}],["path",{d:"M16 14v.5"}],["path",{d:"M4.42 11.247A13.2 13.2 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.7 11.7 0 0 0-.493-3.309"}],["path",{d:"M8 14v.5"}],["path",{d:"M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.5 7.5 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ya=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ma=[["path",{d:"M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"}],["path",{d:"m5.082 11.09 8.828 8.828"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ga=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _a=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ma=[["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M14.692 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.804"}],["path",{d:"M2.264 13.752 7 16.5l4.737-2.748"}],["path",{d:"M2.995 13.014A2 2 0 0 0 2 14.744v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 12 18.26v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z"}],["path",{d:"M7 16.5V22"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ba=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wa=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 12v6"}],["path",{d:"m15 15-3-3-3 3"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pa=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ca=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $a=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xa=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ta=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aa=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sa=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}],["path",{d:"M22 10v6"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Va=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ea=[["path",{d:"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ra=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fa=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ka=[["path",{d:"M16 5h6"}],["path",{d:"M19 2v6"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}],["circle",{cx:"9",cy:"9",r:"2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ha=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wa=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oa=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ia=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const La=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Da=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ua=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ja=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const za=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ba=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Na=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ga=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qa=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Za=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ja=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ka=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qa=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xa=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ya=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"}],["path",{d:"M12 22V12"}],["polyline",{points:"3.29 7 12 12 20.71 7"}],["path",{d:"m7.5 4.27 9 5.15"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const to=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eo=[["path",{d:"M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"}],["path",{d:"m8 6 2-2"}],["path",{d:"m18 16 2-2"}],["path",{d:"m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ro=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const no=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ao=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oo=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const io=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3"}],["path",{d:"M21 21v.01"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7"}],["path",{d:"M3 12h.01"}],["path",{d:"M12 3h.01"}],["path",{d:"M12 16v.01"}],["path",{d:"M16 12h1"}],["path",{d:"M21 12v.01"}],["path",{d:"M12 21v-1"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const so=[["path",{d:"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"}],["path",{d:"M16 16h5v5"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const co=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uo=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ho=[["path",{d:"M12 3v18"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M7 21h10"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fo=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const po=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vo=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mo=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const go=[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"}],["circle",{cx:"18",cy:"20",r:"2"}],["circle",{cx:"8",cy:"20",r:"2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _o=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mo=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bo=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wo=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Po=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Co=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $o=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"}],["path",{d:"M15 18H9"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"}],["circle",{cx:"17",cy:"18",r:"2"}],["circle",{cx:"7",cy:"18",r:"2"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xo=[["path",{d:"M12 4v16"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}],["path",{d:"M9 20h6"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const To=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ao=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const So=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vo=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eo=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v1.92.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ro=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];var In=(()=>{var G=import.meta.url;return(async function(K={}){var U,o=K,j,q,Q=new Promise((t,e)=>{j=t,q=e}),H=typeof window=="object",ot=typeof importScripts=="function",V=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";if(V){const{createRequire:t}=await Wn(()=>import("./__vite-browser-external-BIHI7g3E.js"),[]);var z=t(import.meta.url)}var X=!1;o.setup=function(){if(X)return;X=!0,o.initTBB();function t(a,i,u=(f=>f)){if(i)for(let f of i)a.push_back(u(f));return a}function e(a,i=(u=>u)){const u=[],f=a.size();for(let y=0;y<f;y++)u.push(i(a.get(y)));return u}function r(a,i=(u=>u)){const u=[],f=a.size();for(let y=0;y<f;y++){const b=a.get(y),$=b.size(),R=[];for(let P=0;P<$;P++)R.push(i(b.get(P)));u.push(R)}return u}function n(a){return a[0].length<3&&(a=[a]),t(new o.Vector2_vec2,a,i=>t(new o.Vector_vec2,i,u=>u instanceof Array?{x:u[0],y:u[1]}:u))}function s(a){for(let i=0;i<a.size();i++)a.get(i).delete();a.delete()}function c(a){return a[0]instanceof Array?{x:a[0][0],y:a[0][1]}:typeof a[0]=="number"?{x:a[0]||0,y:a[1]||0}:a[0]}function h(a){return a[0]instanceof Array?{x:a[0][0],y:a[0][1],z:a[0][2]}:typeof a[0]=="number"?{x:a[0]||0,y:a[1]||0,z:a[2]||0}:a[0]}function l(a){return a=="EvenOdd"?0:a=="NonZero"?1:a=="Negative"?3:2}function p(a){return a=="Round"?1:a=="Miter"?2:0}const d=o.CrossSection;function v(a,i="Positive"){if(a instanceof d)return a;{const u=n(a),f=new d(u,l(i));return s(u),f}}o.CrossSection.prototype.translate=function(...a){return this._Translate(c(a))},o.CrossSection.prototype.scale=function(a){return typeof a=="number"?this._Scale({x:a,y:a}):this._Scale(c([a]))},o.CrossSection.prototype.mirror=function(a){return this._Mirror(c([a]))},o.CrossSection.prototype.warp=function(a){const i=Pt(function(f){const y=O(f,"double"),b=O(f+8,"double"),$=[y,b];a($),st(f,$[0],"double"),st(f+8,$[1],"double")},"vi"),u=this._Warp(i);return Ct(i),u},o.CrossSection.prototype.decompose=function(){const a=this._Decompose(),i=e(a);return a.delete(),i},o.CrossSection.prototype.bounds=function(){const a=this._Bounds();return{min:["x","y"].map(i=>a.min[i]),max:["x","y"].map(i=>a.max[i])}},o.CrossSection.prototype.offset=function(a,i="Round",u=2,f=0){return this._Offset(a,p(i),u,f)},o.CrossSection.prototype.simplify=function(a=1e-6){return this._Simplify(a)},o.CrossSection.prototype.extrude=function(a,i=0,u=0,f=[1,1],y=!1){f=c([f]);const b=o._Extrude(this._ToPolygons(),a,i,u,f);return y?b.translate([0,0,-a/2]):b},o.CrossSection.prototype.revolve=function(a=0,i=360){return o._Revolve(this._ToPolygons(),a,i)},o.CrossSection.prototype.add=function(a){return this._add(v(a))},o.CrossSection.prototype.subtract=function(a){return this._subtract(v(a))},o.CrossSection.prototype.intersect=function(a){return this._intersect(v(a))},o.CrossSection.prototype.toPolygons=function(){const a=this._ToPolygons(),i=r(a,u=>[u.x,u.y]);return a.delete(),i},o.Manifold.prototype.smoothOut=function(a=60,i=0){return this._SmoothOut(a,i)},o.Manifold.prototype.warp=function(a){const i=Pt(function(y){const b=O(y,"double"),$=O(y+8,"double"),R=O(y+16,"double"),P=[b,$,R];a(P),st(y,P[0],"double"),st(y+8,P[1],"double"),st(y+16,P[2],"double")},"vi"),u=this._Warp(i);Ct(i);const f=u.status();if(f!=="NoError")throw new o.ManifoldError(f);return u},o.Manifold.prototype.calculateNormals=function(a,i=60){return this._CalculateNormals(a,i)},o.Manifold.prototype.setProperties=function(a,i){const u=this.numProp(),f=Pt(function(b,$,R){const P=[];for(let C=0;C<a;++C)P[C]=O(b+8*C,"double");const ht=[];for(let C=0;C<3;++C)ht[C]=O($+8*C,"double");const ft=[];for(let C=0;C<u;++C)ft[C]=O(R+8*C,"double");i(P,ht,ft);for(let C=0;C<a;++C)st(b+8*C,P[C],"double")},"viii"),y=this._SetProperties(a,f);return Ct(f),y},o.Manifold.prototype.translate=function(...a){return this._Translate(h(a))},o.Manifold.prototype.rotate=function(a,i,u){return Array.isArray(a)?this._Rotate(...a):this._Rotate(a,i||0,u||0)},o.Manifold.prototype.scale=function(a){return typeof a=="number"?this._Scale({x:a,y:a,z:a}):this._Scale(h([a]))},o.Manifold.prototype.mirror=function(a){return this._Mirror(h([a]))},o.Manifold.prototype.trimByPlane=function(a,i=0){return this._TrimByPlane(h([a]),i)},o.Manifold.prototype.slice=function(a=0){const i=this._Slice(a),u=new d(i,l("Positive"));return s(i),u},o.Manifold.prototype.project=function(){const a=this._Project(),i=new d(a,l("Positive"));return s(a),i},o.Manifold.prototype.split=function(a){const i=this._Split(a),u=e(i);return i.delete(),u},o.Manifold.prototype.splitByPlane=function(a,i=0){const u=this._SplitByPlane(h([a]),i),f=e(u);return u.delete(),f},o.Manifold.prototype.decompose=function(){const a=this._Decompose(),i=e(a);return a.delete(),i},o.Manifold.prototype.boundingBox=function(){const a=this._boundingBox();return{min:["x","y","z"].map(i=>a.min[i]),max:["x","y","z"].map(i=>a.max[i])}};class m{constructor({numProp:i=3,triVerts:u=new Uint32Array,vertProperties:f=new Float32Array,mergeFromVert:y,mergeToVert:b,runIndex:$,runOriginalID:R,faceID:P,halfedgeTangent:ht,runTransform:ft}={}){this.numProp=i,this.triVerts=u,this.vertProperties=f,this.mergeFromVert=y,this.mergeToVert=b,this.runIndex=$,this.runOriginalID=R,this.faceID=P,this.halfedgeTangent=ht,this.runTransform=ft}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}merge(){const{changed:i,mesh:u}=o._Merge(this);return Object.assign(this,{...u}),i}verts(i){return this.triVerts.subarray(3*i,3*(i+1))}position(i){return this.vertProperties.subarray(this.numProp*i,this.numProp*i+3)}extras(i){return this.vertProperties.subarray(this.numProp*i+3,this.numProp*(i+1))}tangent(i){return this.halfedgeTangent.subarray(4*i,4*(i+1))}transform(i){const u=new Array(16);for(const f of[0,1,2,3])for(const y of[0,1,2])u[4*f+y]=this.runTransform[12*i+3*f+y];return u[15]=1,u}}o.Mesh=m,o.Manifold.prototype.getMesh=function(a=-1){return new m(this._GetMeshJS(a))},o.ManifoldError=function(i,...u){let f="Unknown error";switch(i){case"NonFiniteVertex":f="Non-finite vertex";break;case"NotManifold":f="Not manifold";break;case"VertexOutOfBounds":f="Vertex index out of bounds";break;case"PropertiesWrongLength":f="Properties have wrong length";break;case"MissingPositionProperties":f="Less than three properties";break;case"MergeVectorsDifferentLengths":f="Merge vectors have different lengths";break;case"MergeIndexOutOfBounds":f="Merge index out of bounds";break;case"TransformWrongLength":f="Transform vector has wrong length";break;case"RunIndexWrongLength":f="Run index vector has wrong length";break;case"FaceIDWrongLength":f="Face ID vector has wrong length";case"InvalidConstruction":f="Manifold constructed with invalid parameters"}const y=Error.apply(this,[f,...u]);y.name=this.name="ManifoldError",this.message=y.message,this.stack=y.stack,this.code=i},o.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:o.ManifoldError,writable:!0,configurable:!0}}),o.CrossSection=function(a,i="Positive"){const u=n(a),f=new d(u,l(i));return s(u),f},o.CrossSection.ofPolygons=function(a,i="Positive"){return new o.CrossSection(a,i)},o.CrossSection.square=function(...a){let i;a.length==0?i={x:1,y:1}:typeof a[0]=="number"?i={x:a[0],y:a[0]}:i=c(a);const u=a[1]||!1;return o._Square(i,u)},o.CrossSection.circle=function(a,i=0){return o._Circle(a,i)};function _(a){return function(...i){i.length==1&&(i=i[0]);const u=new o.Vector_crossSection;for(const y of i)u.push_back(v(y));const f=o["_crossSection"+a](u);return u.delete(),f}}o.CrossSection.compose=_("Compose"),o.CrossSection.union=_("UnionN"),o.CrossSection.difference=_("DifferenceN"),o.CrossSection.intersection=_("IntersectionN");function T(a,i){t(a,i,u=>u instanceof Array?{x:u[0],y:u[1]}:u)}o.CrossSection.hull=function(...a){a.length==1&&(a=a[0]);let i=new o.Vector_vec2;for(const f of a)if(f instanceof d)o._crossSectionCollectVertices(i,f);else if(f instanceof Array&&f.length==2&&typeof f[0]=="number")i.push_back({x:f[0],y:f[1]});else if(f.x)i.push_back(f);else{const b=f[0].length==2&&typeof f[0][0]=="number"||f[0].x?[f]:f;for(const $ of b)T(i,$)}const u=o._crossSectionHullPoints(i);return i.delete(),u},o.CrossSection.prototype=Object.create(d.prototype),Object.defineProperty(o.CrossSection,Symbol.hasInstance,{get:()=>a=>a instanceof d});const M=o.Manifold;o.Manifold=function(a){const i=new M(a),u=i.status();if(u!=="NoError")throw new o.ManifoldError(u);return i},o.Manifold.ofMesh=function(a){return new o.Manifold(a)},o.Manifold.tetrahedron=function(){return o._Tetrahedron()},o.Manifold.cube=function(...a){let i;a.length==0?i={x:1,y:1,z:1}:typeof a[0]=="number"?i={x:a[0],y:a[0],z:a[0]}:i=h(a);const u=a[1]||!1;return o._Cube(i,u)},o.Manifold.cylinder=function(a,i,u=-1,f=0,y=!1){return o._Cylinder(a,i,u,f,y)},o.Manifold.sphere=function(a,i=0){return o._Sphere(a,i)},o.Manifold.smooth=function(a,i=[]){const u=new o.Vector_smoothness;t(u,i);const f=o._Smooth(a,u);return u.delete(),f},o.Manifold.extrude=function(a,i,u=0,f=0,y=[1,1],b=!1){return(a instanceof d?a:o.CrossSection(a,"Positive")).extrude(i,u,f,y,b)},o.Manifold.revolve=function(a,i=0,u=360){return(a instanceof d?a:o.CrossSection(a,"Positive")).revolve(i,u)},o.Manifold.reserveIDs=function(a){return o._ReserveIDs(a)},o.Manifold.compose=function(a){const i=new o.Vector_manifold;t(i,a);const u=o._manifoldCompose(i);return i.delete(),u};function E(a){return function(...i){i.length==1&&(i=i[0]);const u=new o.Vector_manifold;for(const y of i)u.push_back(y);const f=o["_manifold"+a+"N"](u);return u.delete(),f}}o.Manifold.union=E("Union"),o.Manifold.difference=E("Difference"),o.Manifold.intersection=E("Intersection"),o.Manifold.levelSet=function(a,i,u,f=0,y=-1){const b={min:{x:i.min[0],y:i.min[1],z:i.min[2]},max:{x:i.max[0],y:i.max[1],z:i.max[2]}},$=Pt(function(P){const ht=O(P,"double"),ft=O(P+8,"double"),C=O(P+16,"double");return a([ht,ft,C])},"di"),R=o._LevelSet($,b,u,f,y);return Ct($),R};function D(a,i){t(a,i,u=>u instanceof Array?{x:u[0],y:u[1],z:u[2]}:u)}o.Manifold.hull=function(...a){a.length==1&&(a=a[0]);let i=new o.Vector_vec3;for(const f of a)f instanceof M?o._manifoldCollectVertices(i,f):f instanceof Array&&f.length==3&&typeof f[0]=="number"?i.push_back({x:f[0],y:f[1],z:f[2]}):f.x?i.push_back(f):D(i,f);const u=o._manifoldHullPoints(i);return i.delete(),u},o.Manifold.prototype=Object.create(M.prototype),Object.defineProperty(o.Manifold,Symbol.hasInstance,{get:()=>a=>a instanceof M}),o.triangulate=function(a,i=-1,u=!0){const f=n(a),y=e(o._Triangulate(f,i,u),b=>[b[0],b[1],b[2]]);return s(f),y}};var W=Object.assign({},o),F="";function Ut(t){return o.locateFile?o.locateFile(t,F):F+t}var jt,$t;if(V){var oe=z("fs"),ie=z("path");F=z("url").fileURLToPath(new URL("/generated/manifold-B8h_vZ5O.js",import.meta.url)),$t=t=>{t=St(t)?new URL(t):ie.normalize(t);var e=oe.readFileSync(t);return e},jt=(t,e=!0)=>(t=St(t)?new URL(t):ie.normalize(t),new Promise((r,n)=>{oe.readFile(t,e?void 0:"utf8",(s,c)=>{s?n(s):r(e?c.buffer:c)})})),!o.thisProgram&&process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2)}else(H||ot)&&(ot?F=self.location.href:typeof document<"u"&&document.currentScript&&(F=document.currentScript.src),G&&(F=G),F.startsWith("blob:")?F="":F=F.substr(0,F.replace(/[?#].*/,"").lastIndexOf("/")+1),ot&&($t=t=>{var e=new XMLHttpRequest;return e.open("GET",t,!1),e.responseType="arraybuffer",e.send(null),new Uint8Array(e.response)}),jt=t=>St(t)?new Promise((e,r)=>{var n=new XMLHttpRequest;n.open("GET",t,!0),n.responseType="arraybuffer",n.onload=()=>{(n.status==200||n.status==0&&n.response)&&r(n.response),e(n.status)},n.onerror=e,n.send(null)}):fetch(t,{credentials:"same-origin"}).then(e=>e.ok?e.arrayBuffer():Promise.reject(new Error(e.status+" : "+e.url))));o.print||console.log.bind(console);var dt=o.printErr||console.error.bind(console);Object.assign(o,W),W=null,o.arguments&&o.arguments,o.thisProgram&&o.thisProgram,o.quit&&o.quit;var pt;o.wasmBinary&&(pt=o.wasmBinary);var xt,se=!1,k,S,Y,vt,tt,w,Tt,At;function ce(){var t=xt.buffer;o.HEAP8=k=new Int8Array(t),o.HEAP16=Y=new Int16Array(t),o.HEAPU8=S=new Uint8Array(t),o.HEAPU16=vt=new Uint16Array(t),o.HEAP32=tt=new Int32Array(t),o.HEAPU32=w=new Uint32Array(t),o.HEAPF32=Tt=new Float32Array(t),o.HEAPF64=At=new Float64Array(t)}var le=[],ue=[],he=[];function Le(){if(o.preRun)for(typeof o.preRun=="function"&&(o.preRun=[o.preRun]);o.preRun.length;)je(o.preRun.shift());zt(le)}function De(){zt(ue)}function Ue(){if(o.postRun)for(typeof o.postRun=="function"&&(o.postRun=[o.postRun]);o.postRun.length;)Be(o.postRun.shift());zt(he)}function je(t){le.unshift(t)}function ze(t){ue.unshift(t)}function Be(t){he.unshift(t)}var et=0,yt=null;function Ne(t){et++,o.monitorRunDependencies?.(et)}function Ge(t){if(et--,o.monitorRunDependencies?.(et),et==0&&yt){var e=yt;yt=null,e()}}function it(t){o.onAbort?.(t),t="Aborted("+t+")",dt(t),se=!0,t+=". Build with -sASSERTIONS for more info.";var e=new WebAssembly.RuntimeError(t);throw q(e),e}var qe="data:application/octet-stream;base64,",fe=t=>t.startsWith(qe),St=t=>t.startsWith("file://");function Ze(){if(o.locateFile){var t="manifold.wasm";return fe(t)?t:Ut(t)}return new URL("/generated/manifold-D9yvTBHx.wasm",import.meta.url).href}var Vt;function de(t){if(t==Vt&&pt)return new Uint8Array(pt);if($t)return $t(t);throw"both async and sync fetching of the wasm failed"}function Je(t){return pt?Promise.resolve().then(()=>de(t)):jt(t).then(e=>new Uint8Array(e),()=>de(t))}function pe(t,e,r){return Je(t).then(n=>WebAssembly.instantiate(n,e)).then(r,n=>{dt(`failed to asynchronously prepare wasm: ${n}`),it(n)})}function Ke(t,e,r,n){return!t&&typeof WebAssembly.instantiateStreaming=="function"&&!fe(e)&&!St(e)&&!V&&typeof fetch=="function"?fetch(e,{credentials:"same-origin"}).then(s=>{var c=WebAssembly.instantiateStreaming(s,r);return c.then(n,function(h){return dt(`wasm streaming compile failed: ${h}`),dt("falling back to ArrayBuffer instantiation"),pe(e,r,n)})}):pe(e,r,n)}function Qe(){return{a:Rn}}function Xe(){var t=Qe();function e(n,s){return L=n.exports,L=Fn(L),xt=L.J,ce(),ut=L.M,ze(L.K),Ge(),L}Ne();function r(n){e(n.instance)}if(o.instantiateWasm)try{return o.instantiateWasm(t,e)}catch(n){dt(`Module.instantiateWasm callback failed with error: ${n}`),q(n)}return Vt||(Vt=Ze()),Ke(pt,Vt,t,r).catch(q),{}}var zt=t=>{for(;t.length>0;)t.shift()(o)};function O(t,e="i8"){switch(e.endsWith("*")&&(e="*"),e){case"i1":return k[t>>>0];case"i8":return k[t>>>0];case"i16":return Y[t>>>1>>>0];case"i32":return tt[t>>>2>>>0];case"i64":it("to do getValue(i64) use WASM_BIGINT");case"float":return Tt[t>>>2>>>0];case"double":return At[t>>>3>>>0];case"*":return w[t>>>2>>>0];default:it(`invalid type for getValue: ${e}`)}}o.noExitRuntime;function st(t,e,r="i8"){switch(r.endsWith("*")&&(r="*"),r){case"i1":k[t>>>0]=e;break;case"i8":k[t>>>0]=e;break;case"i16":Y[t>>>1>>>0]=e;break;case"i32":tt[t>>>2>>>0]=e;break;case"i64":it("to do setValue(i64) use WASM_BIGINT");case"float":Tt[t>>>2>>>0]=e;break;case"double":At[t>>>3>>>0]=e;break;case"*":w[t>>>2>>>0]=e;break;default:it(`invalid type for setValue: ${r}`)}}class Ye{constructor(e){this.excPtr=e,this.ptr=e-24}set_type(e){w[this.ptr+4>>>2>>>0]=e}get_type(){return w[this.ptr+4>>>2>>>0]}set_destructor(e){w[this.ptr+8>>>2>>>0]=e}get_destructor(){return w[this.ptr+8>>>2>>>0]}set_caught(e){e=e?1:0,k[this.ptr+12>>>0]=e}get_caught(){return k[this.ptr+12>>>0]!=0}set_rethrown(e){e=e?1:0,k[this.ptr+13>>>0]=e}get_rethrown(){return k[this.ptr+13>>>0]!=0}init(e,r){this.set_adjusted_ptr(0),this.set_type(e),this.set_destructor(r)}set_adjusted_ptr(e){w[this.ptr+16>>>2>>>0]=e}get_adjusted_ptr(){return w[this.ptr+16>>>2>>>0]}get_exception_ptr(){var e=He(this.get_type());if(e)return w[this.excPtr>>>2>>>0];var r=this.get_adjusted_ptr();return r!==0?r:this.excPtr}}var ve=0;function tr(t,e,r){t>>>=0,e>>>=0,r>>>=0;var n=new Ye(t);throw n.init(e,r),ve=t,ve}var er=()=>{it("")},Et={},Bt=t=>{for(;t.length;){var e=t.pop(),r=t.pop();r(e)}};function mt(t){return this.fromWireType(w[t>>>2>>>0])}var ct={},rt={},Rt={},ye,Ft=t=>{throw new ye(t)},nt=(t,e,r)=>{t.forEach(function(l){Rt[l]=e});function n(l){var p=r(l);p.length!==t.length&&Ft("Mismatched type converter count");for(var d=0;d<t.length;++d)B(t[d],p[d])}var s=new Array(e.length),c=[],h=0;e.forEach((l,p)=>{rt.hasOwnProperty(l)?s[p]=rt[l]:(c.push(l),ct.hasOwnProperty(l)||(ct[l]=[]),ct[l].push(()=>{s[p]=rt[l],++h,h===c.length&&n(s)}))}),c.length===0&&n(s)},rr=function(t){t>>>=0;var e=Et[t];delete Et[t];var r=e.rawConstructor,n=e.rawDestructor,s=e.fields,c=s.map(h=>h.getterReturnType).concat(s.map(h=>h.setterArgumentType));nt([t],c,h=>{var l={};return s.forEach((p,d)=>{var v=p.fieldName,m=h[d],_=p.getter,T=p.getterContext,M=h[d+s.length],E=p.setter,D=p.setterContext;l[v]={read:a=>m.fromWireType(_(T,a)),write:(a,i)=>{var u=[];E(D,a,M.toWireType(u,i)),Bt(u)}}}),[{name:e.name,fromWireType:p=>{var d={};for(var v in l)d[v]=l[v].read(p);return n(p),d},toWireType:(p,d)=>{for(var v in l)if(!(v in d))throw new TypeError(`Missing field: "${v}"`);var m=r();for(v in l)l[v].write(m,d[v]);return p!==null&&p.push(n,m),m},argPackAdvance:N,readValueFromPointer:mt,destructorFunction:n}]})};function nr(t,e,r,n,s){}var ar=()=>{for(var t=new Array(256),e=0;e<256;++e)t[e]=String.fromCharCode(e);me=t},me,A=t=>{for(var e="",r=t;S[r>>>0];)e+=me[S[r++>>>0]];return e},lt,g=t=>{throw new lt(t)};function or(t,e,r={}){var n=e.name;if(t||g(`type "${n}" must have a positive integer typeid pointer`),rt.hasOwnProperty(t)){if(r.ignoreDuplicateRegistrations)return;g(`Cannot register type '${n}' twice`)}if(rt[t]=e,delete Rt[t],ct.hasOwnProperty(t)){var s=ct[t];delete ct[t],s.forEach(c=>c())}}function B(t,e,r={}){if(!("argPackAdvance"in e))throw new TypeError("registerType registeredInstance requires argPackAdvance");return or(t,e,r)}var N=8;function ir(t,e,r,n){t>>>=0,e>>>=0,e=A(e),B(t,{name:e,fromWireType:function(s){return!!s},toWireType:function(s,c){return c?r:n},argPackAdvance:N,readValueFromPointer:function(s){return this.fromWireType(S[s>>>0])},destructorFunction:null})}var sr=t=>({count:t.count,deleteScheduled:t.deleteScheduled,preservePointerOnDelete:t.preservePointerOnDelete,ptr:t.ptr,ptrType:t.ptrType,smartPtr:t.smartPtr,smartPtrType:t.smartPtrType}),Nt=t=>{function e(r){return r.$$.ptrType.registeredClass.name}g(e(t)+" instance already deleted")},Gt=!1,ge=t=>{},cr=t=>{t.smartPtr?t.smartPtrType.rawDestructor(t.smartPtr):t.ptrType.registeredClass.rawDestructor(t.ptr)},_e=t=>{t.count.value-=1;var e=t.count.value===0;e&&cr(t)},Me=(t,e,r)=>{if(e===r)return t;if(r.baseClass===void 0)return null;var n=Me(t,e,r.baseClass);return n===null?null:r.downcast(n)},be={},lr=()=>Object.keys(Mt).length,ur=()=>{var t=[];for(var e in Mt)Mt.hasOwnProperty(e)&&t.push(Mt[e]);return t},gt=[],qt=()=>{for(;gt.length;){var t=gt.pop();t.$$.deleteScheduled=!1,t.delete()}},_t,hr=t=>{_t=t,gt.length&&_t&&_t(qt)},fr=()=>{o.getInheritedInstanceCount=lr,o.getLiveInheritedInstances=ur,o.flushPendingDeletes=qt,o.setDelayFunction=hr},Mt={},dr=(t,e)=>{for(e===void 0&&g("ptr should not be undefined");t.baseClass;)e=t.upcast(e),t=t.baseClass;return e},pr=(t,e)=>(e=dr(t,e),Mt[e]),kt=(t,e)=>{(!e.ptrType||!e.ptr)&&Ft("makeClassHandle requires ptr and ptrType");var r=!!e.smartPtrType,n=!!e.smartPtr;return r!==n&&Ft("Both smartPtrType and smartPtr must be specified"),e.count={value:1},bt(Object.create(t,{$$:{value:e,writable:!0}}))};function vr(t){var e=this.getPointee(t);if(!e)return this.destructor(t),null;var r=pr(this.registeredClass,e);if(r!==void 0){if(r.$$.count.value===0)return r.$$.ptr=e,r.$$.smartPtr=t,r.clone();var n=r.clone();return this.destructor(t),n}function s(){return this.isSmartPointer?kt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:e,smartPtrType:this,smartPtr:t}):kt(this.registeredClass.instancePrototype,{ptrType:this,ptr:t})}var c=this.registeredClass.getActualType(e),h=be[c];if(!h)return s.call(this);var l;this.isConst?l=h.constPointerType:l=h.pointerType;var p=Me(e,this.registeredClass,l.registeredClass);return p===null?s.call(this):this.isSmartPointer?kt(l.registeredClass.instancePrototype,{ptrType:l,ptr:p,smartPtrType:this,smartPtr:t}):kt(l.registeredClass.instancePrototype,{ptrType:l,ptr:p})}var bt=t=>typeof FinalizationRegistry>"u"?(bt=e=>e,t):(Gt=new FinalizationRegistry(e=>{_e(e.$$)}),bt=e=>{var r=e.$$,n=!!r.smartPtr;if(n){var s={$$:r};Gt.register(e,s,e)}return e},ge=e=>Gt.unregister(e),bt(t)),yr=()=>{Object.assign(Ht.prototype,{isAliasOf(t){if(!(this instanceof Ht)||!(t instanceof Ht))return!1;var e=this.$$.ptrType.registeredClass,r=this.$$.ptr;t.$$=t.$$;for(var n=t.$$.ptrType.registeredClass,s=t.$$.ptr;e.baseClass;)r=e.upcast(r),e=e.baseClass;for(;n.baseClass;)s=n.upcast(s),n=n.baseClass;return e===n&&r===s},clone(){if(this.$$.ptr||Nt(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var t=bt(Object.create(Object.getPrototypeOf(this),{$$:{value:sr(this.$$)}}));return t.$$.count.value+=1,t.$$.deleteScheduled=!1,t},delete(){this.$$.ptr||Nt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&g("Object already scheduled for deletion"),ge(this),_e(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Nt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&g("Object already scheduled for deletion"),gt.push(this),gt.length===1&&_t&&_t(qt),this.$$.deleteScheduled=!0,this}})};function Ht(){}var wt=(t,e)=>Object.defineProperty(e,"name",{value:t}),we=(t,e,r)=>{if(t[e].overloadTable===void 0){var n=t[e];t[e]=function(...s){return t[e].overloadTable.hasOwnProperty(s.length)||g(`Function '${r}' called with an invalid number of arguments (${s.length}) - expects one of (${t[e].overloadTable})!`),t[e].overloadTable[s.length].apply(this,s)},t[e].overloadTable=[],t[e].overloadTable[n.argCount]=n}},Zt=(t,e,r)=>{o.hasOwnProperty(t)?((r===void 0||o[t].overloadTable!==void 0&&o[t].overloadTable[r]!==void 0)&&g(`Cannot register public name '${t}' twice`),we(o,t,t),o.hasOwnProperty(r)&&g(`Cannot register multiple overloads of a function with the same number of arguments (${r})!`),o[t].overloadTable[r]=e):(o[t]=e,r!==void 0&&(o[t].numArguments=r))},mr=48,gr=57,_r=t=>{if(t===void 0)return"_unknown";t=t.replace(/[^a-zA-Z0-9_]/g,"$");var e=t.charCodeAt(0);return e>=mr&&e<=gr?`_${t}`:t};function Mr(t,e,r,n,s,c,h,l){this.name=t,this.constructor=e,this.instancePrototype=r,this.rawDestructor=n,this.baseClass=s,this.getActualType=c,this.upcast=h,this.downcast=l,this.pureVirtualFunctions=[]}var Jt=(t,e,r)=>{for(;e!==r;)e.upcast||g(`Expected null or instance of ${r.name}, got an instance of ${e.name}`),t=e.upcast(t),e=e.baseClass;return t};function br(t,e){if(e===null)return this.isReference&&g(`null is not a valid ${this.name}`),0;e.$$||g(`Cannot pass "${te(e)}" as a ${this.name}`),e.$$.ptr||g(`Cannot pass deleted object as a pointer of type ${this.name}`);var r=e.$$.ptrType.registeredClass,n=Jt(e.$$.ptr,r,this.registeredClass);return n}function wr(t,e){var r;if(e===null)return this.isReference&&g(`null is not a valid ${this.name}`),this.isSmartPointer?(r=this.rawConstructor(),t!==null&&t.push(this.rawDestructor,r),r):0;(!e||!e.$$)&&g(`Cannot pass "${te(e)}" as a ${this.name}`),e.$$.ptr||g(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&e.$$.ptrType.isConst&&g(`Cannot convert argument of type ${e.$$.smartPtrType?e.$$.smartPtrType.name:e.$$.ptrType.name} to parameter type ${this.name}`);var n=e.$$.ptrType.registeredClass;if(r=Jt(e.$$.ptr,n,this.registeredClass),this.isSmartPointer)switch(e.$$.smartPtr===void 0&&g("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:e.$$.smartPtrType===this?r=e.$$.smartPtr:g(`Cannot convert argument of type ${e.$$.smartPtrType?e.$$.smartPtrType.name:e.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:r=e.$$.smartPtr;break;case 2:if(e.$$.smartPtrType===this)r=e.$$.smartPtr;else{var s=e.clone();r=this.rawShare(r,x.toHandle(()=>s.delete())),t!==null&&t.push(this.rawDestructor,r)}break;default:g("Unsupporting sharing policy")}return r}function Pr(t,e){if(e===null)return this.isReference&&g(`null is not a valid ${this.name}`),0;e.$$||g(`Cannot pass "${te(e)}" as a ${this.name}`),e.$$.ptr||g(`Cannot pass deleted object as a pointer of type ${this.name}`),e.$$.ptrType.isConst&&g(`Cannot convert argument of type ${e.$$.ptrType.name} to parameter type ${this.name}`);var r=e.$$.ptrType.registeredClass,n=Jt(e.$$.ptr,r,this.registeredClass);return n}var Cr=()=>{Object.assign(Wt.prototype,{getPointee(t){return this.rawGetPointee&&(t=this.rawGetPointee(t)),t},destructor(t){this.rawDestructor?.(t)},argPackAdvance:N,readValueFromPointer:mt,fromWireType:vr})};function Wt(t,e,r,n,s,c,h,l,p,d,v){this.name=t,this.registeredClass=e,this.isReference=r,this.isConst=n,this.isSmartPointer=s,this.pointeeType=c,this.sharingPolicy=h,this.rawGetPointee=l,this.rawConstructor=p,this.rawShare=d,this.rawDestructor=v,!s&&e.baseClass===void 0?n?(this.toWireType=br,this.destructorFunction=null):(this.toWireType=Pr,this.destructorFunction=null):this.toWireType=wr}var Pe=(t,e,r)=>{o.hasOwnProperty(t)||Ft("Replacing nonexistent public symbol"),o[t].overloadTable!==void 0&&r!==void 0?o[t].overloadTable[r]=e:(o[t]=e,o[t].argCount=r)},$r=(t,e,r)=>{t=t.replace(/p/g,"i");var n=o["dynCall_"+t];return n(e,...r)},ut,Ot=t=>ut.get(t),xr=(t,e,r=[])=>{if(t.includes("j"))return $r(t,e,r);var n=Ot(e)(...r);return t[0]=="p"?n>>>0:n},Ce=(t,e)=>(...r)=>xr(t,e,r),I=(t,e)=>{t=A(t);function r(){return t.includes("j")||t.includes("p")?Ce(t,e):Ot(e)}var n=r();return typeof n!="function"&&g(`unknown function pointer with signature ${t}: ${e}`),n},Tr=(t,e)=>{var r=wt(e,function(n){this.name=e,this.message=n;var s=new Error(n).stack;s!==void 0&&(this.stack=this.toString()+`
`+s.replace(/^Error(:[^\n]*)?\n/,""))});return r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.prototype.toString=function(){return this.message===void 0?this.name:`${this.name}: ${this.message}`},r},$e,xe=t=>{var e=ke(t),r=A(e);return J(e),r},It=(t,e)=>{var r=[],n={};function s(c){if(!n[c]&&!rt[c]){if(Rt[c]){Rt[c].forEach(s);return}r.push(c),n[c]=!0}}throw e.forEach(s),new $e(`${t}: `+r.map(xe).join([", "]))};function Ar(t,e,r,n,s,c,h,l,p,d,v,m,_){t>>>=0,e>>>=0,r>>>=0,n>>>=0,s>>>=0,c>>>=0,h>>>=0,l>>>=0,p>>>=0,d>>>=0,v>>>=0,m>>>=0,_>>>=0,v=A(v),c=I(s,c),l&&(l=I(h,l)),d&&(d=I(p,d)),_=I(m,_);var T=_r(v);Zt(T,function(){It(`Cannot construct ${v} due to unbound types`,[n])}),nt([t,e,r],n?[n]:[],M=>{var $;M=M[0];var E,D;n?(E=M.registeredClass,D=E.instancePrototype):D=Ht.prototype;var a=wt(v,function(...R){if(Object.getPrototypeOf(this)!==i)throw new lt("Use 'new' to construct "+v);if(u.constructor_body===void 0)throw new lt(v+" has no accessible constructor");var P=u.constructor_body[R.length];if(P===void 0)throw new lt(`Tried to invoke ctor of ${v} with invalid number of parameters (${R.length}) - expected (${Object.keys(u.constructor_body).toString()}) parameters instead!`);return P.apply(this,R)}),i=Object.create(D,{constructor:{value:a}});a.prototype=i;var u=new Mr(v,a,i,_,E,c,l,d);u.baseClass&&(($=u.baseClass).__derivedClasses??($.__derivedClasses=[]),u.baseClass.__derivedClasses.push(u));var f=new Wt(v,u,!0,!1,!1),y=new Wt(v+"*",u,!1,!1,!1),b=new Wt(v+" const*",u,!1,!0,!1);return be[t]={pointerType:y,constPointerType:b},Pe(T,a),[f,y,b]})}var Kt=(t,e)=>{for(var r=[],n=0;n<t;n++)r.push(w[e+n*4>>>2>>>0]);return r};function Sr(t){for(var e=1;e<t.length;++e)if(t[e]!==null&&t[e].destructorFunction===void 0)return!0;return!1}function Qt(t,e,r,n,s,c){(e.length<2||c)&&g("Unsupported binding "+t);const l=e[1]!==null&&r!==null?1:2,p=Sr(e),d=e[0];return wt(t,function(...v){v.length!==e.length-2&&g("function "+t+" called with "+v.length+" arguments, expected "+(e.length-2));const m=p?[]:null,_=[];for(let M=l;M<e.length;M++)_.push(e[M].toWireType(m,M===1?this:v[M-2]));const T=n(s,..._);if(p)Bt(m);else for(let M=l;M<e.length;M++){const E=e[M].destructorFunction;E!==null&&E(_[M-l])}if(d.name!=="void")return d.fromWireType(T)})}function Vr(t,e,r){const n=vn(t,e>>>0),s=n.shift();return pn(wt("methodCaller",function(h,l,p,d){const v=[];for(const _ of n)v.push(_.readValueFromPointer(d)),d+=_.argPackAdvance;let m;if(r===1?m=Reflect.construct(l,v):r===0?m=l.call(h,...v):m=l.call(...v),!s.isVoid)return Ee(s,p,m)}))}var Er=function(t,e,r,n,s,c){t>>>=0,r>>>=0,n>>>=0,s>>>=0,c>>>=0;var h=Kt(e,r);s=I(n,s),nt([],[t],l=>{l=l[0];var p=`constructor ${l.name}`;if(l.registeredClass.constructor_body===void 0&&(l.registeredClass.constructor_body=[]),l.registeredClass.constructor_body[e-1]!==void 0)throw new lt(`Cannot register multiple constructors with identical number of parameters (${e-1}) for class '${l.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return l.registeredClass.constructor_body[e-1]=()=>{It(`Cannot construct ${l.name} due to unbound types`,h)},nt([],h,d=>(d.splice(1,0,null),l.registeredClass.constructor_body[e-1]=Qt(p,d,null,s,c),[])),[]})},Te=t=>{t=t.trim();const e=t.indexOf("(");return e!==-1?t.substr(0,e):t},Rr=function(t,e,r,n,s,c,h,l,p){t>>>=0,e>>>=0,n>>>=0,s>>>=0,c>>>=0,h>>>=0;var d=Kt(r,n);e=A(e),e=Te(e),c=I(s,c),nt([],[t],v=>{v=v[0];var m=`${v.name}.${e}`;e.startsWith("@@")&&(e=Symbol[e.substring(2)]),l&&v.registeredClass.pureVirtualFunctions.push(e);function _(){It(`Cannot call ${m} due to unbound types`,d)}var T=v.registeredClass.instancePrototype,M=T[e];return M===void 0||M.overloadTable===void 0&&M.className!==v.name&&M.argCount===r-2?(_.argCount=r-2,_.className=v.name,T[e]=_):(we(T,e,m),T[e].overloadTable[r-2]=_),nt([],d,E=>{var D=Qt(m,E,v,c,h,p);return T[e].overloadTable===void 0?(D.argCount=r-2,T[e]=D):T[e].overloadTable[r-2]=D,[]}),[]})},Xt=[],Z=[];function Yt(t){t>>>=0,t>9&&--Z[t+1]===0&&(Z[t]=void 0,Xt.push(t))}var Fr=()=>Z.length/2-5-Xt.length,kr=()=>{Z.push(0,1,void 0,1,null,1,!0,1,!1,1),o.count_emval_handles=Fr},x={toValue:t=>(t||g("Cannot use deleted val. handle = "+t),Z[t]),toHandle:t=>{switch(t){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{const e=Xt.pop()||Z.length;return Z[e]=t,Z[e+1]=1,e}}}},Hr={name:"emscripten::val",fromWireType:t=>{var e=x.toValue(t);return Yt(t),e},toWireType:(t,e)=>x.toHandle(e),argPackAdvance:N,readValueFromPointer:mt,destructorFunction:null};function Ae(t){return t>>>=0,B(t,Hr)}var Wr=(t,e,r)=>{switch(e){case 1:return r?function(n){return this.fromWireType(k[n>>>0])}:function(n){return this.fromWireType(S[n>>>0])};case 2:return r?function(n){return this.fromWireType(Y[n>>>1>>>0])}:function(n){return this.fromWireType(vt[n>>>1>>>0])};case 4:return r?function(n){return this.fromWireType(tt[n>>>2>>>0])}:function(n){return this.fromWireType(w[n>>>2>>>0])};default:throw new TypeError(`invalid integer width (${e}): ${t}`)}};function Or(t,e,r,n){t>>>=0,e>>>=0,r>>>=0,e=A(e);function s(){}s.values={},B(t,{name:e,constructor:s,fromWireType:function(c){return this.constructor.values[c]},toWireType:(c,h)=>h.value,argPackAdvance:N,readValueFromPointer:Wr(e,r,n),destructorFunction:null}),Zt(e,s)}var Lt=(t,e)=>{var r=rt[t];return r===void 0&&g(`${e} has unknown type ${xe(t)}`),r};function Ir(t,e,r){t>>>=0,e>>>=0;var n=Lt(t,"enum");e=A(e);var s=n.constructor,c=Object.create(n.constructor.prototype,{value:{value:r},constructor:{value:wt(`${n.name}_${e}`,function(){})}});s.values[r]=c,s[e]=c}var te=t=>{if(t===null)return"null";var e=typeof t;return e==="object"||e==="array"||e==="function"?t.toString():""+t},Lr=(t,e)=>{switch(e){case 4:return function(r){return this.fromWireType(Tt[r>>>2>>>0])};case 8:return function(r){return this.fromWireType(At[r>>>3>>>0])};default:throw new TypeError(`invalid float width (${e}): ${t}`)}},Dr=function(t,e,r){t>>>=0,e>>>=0,r>>>=0,e=A(e),B(t,{name:e,fromWireType:n=>n,toWireType:(n,s)=>s,argPackAdvance:N,readValueFromPointer:Lr(e,r),destructorFunction:null})};function Ur(t,e,r,n,s,c,h){t>>>=0,r>>>=0,n>>>=0,s>>>=0,c>>>=0;var l=Kt(e,r);t=A(t),t=Te(t),s=I(n,s),Zt(t,function(){It(`Cannot call ${t} due to unbound types`,l)},e-1),nt([],l,p=>{var d=[p[0],null].concat(p.slice(1));return Pe(t,Qt(t,d,null,s,c,h),e-1),[]})}var jr=(t,e,r)=>{switch(e){case 1:return r?n=>k[n>>>0]:n=>S[n>>>0];case 2:return r?n=>Y[n>>>1>>>0]:n=>vt[n>>>1>>>0];case 4:return r?n=>tt[n>>>2>>>0]:n=>w[n>>>2>>>0];default:throw new TypeError(`invalid integer width (${e}): ${t}`)}};function zr(t,e,r,n,s){t>>>=0,e>>>=0,r>>>=0,e=A(e);var c=v=>v;if(n===0){var h=32-8*r;c=v=>v<<h>>>h}var l=e.includes("unsigned"),p=(v,m)=>{},d;l?d=function(v,m){return p(m,this.name),m>>>0}:d=function(v,m){return p(m,this.name),m},B(t,{name:e,fromWireType:c,toWireType:d,argPackAdvance:N,readValueFromPointer:jr(e,r,n!==0),destructorFunction:null})}function Br(t,e,r){t>>>=0,r>>>=0;var n=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],s=n[e];function c(h){var l=w[h>>>2>>>0],p=w[h+4>>>2>>>0];return new s(k.buffer,p,l)}r=A(r),B(t,{name:r,fromWireType:c,argPackAdvance:N,readValueFromPointer:c},{ignoreDuplicateRegistrations:!0})}function Nr(t,e){t>>>=0,Ae(t)}var Gr=(t,e,r,n)=>{if(r>>>=0,!(n>0))return 0;for(var s=r,c=r+n-1,h=0;h<t.length;++h){var l=t.charCodeAt(h);if(l>=55296&&l<=57343){var p=t.charCodeAt(++h);l=65536+((l&1023)<<10)|p&1023}if(l<=127){if(r>=c)break;e[r++>>>0]=l}else if(l<=2047){if(r+1>=c)break;e[r++>>>0]=192|l>>6,e[r++>>>0]=128|l&63}else if(l<=65535){if(r+2>=c)break;e[r++>>>0]=224|l>>12,e[r++>>>0]=128|l>>6&63,e[r++>>>0]=128|l&63}else{if(r+3>=c)break;e[r++>>>0]=240|l>>18,e[r++>>>0]=128|l>>12&63,e[r++>>>0]=128|l>>6&63,e[r++>>>0]=128|l&63}}return e[r>>>0]=0,r-s},qr=(t,e,r)=>Gr(t,S,e,r),Zr=t=>{for(var e=0,r=0;r<t.length;++r){var n=t.charCodeAt(r);n<=127?e++:n<=2047?e+=2:n>=55296&&n<=57343?(e+=4,++r):e+=3}return e},Se=typeof TextDecoder<"u"?new TextDecoder:void 0,Jr=(t,e,r)=>{e>>>=0;for(var n=e+r,s=e;t[s]&&!(s>=n);)++s;if(s-e>16&&t.buffer&&Se)return Se.decode(t.subarray(e,s));for(var c="";e<s;){var h=t[e++];if(!(h&128)){c+=String.fromCharCode(h);continue}var l=t[e++]&63;if((h&224)==192){c+=String.fromCharCode((h&31)<<6|l);continue}var p=t[e++]&63;if((h&240)==224?h=(h&15)<<12|l<<6|p:h=(h&7)<<18|l<<12|p<<6|t[e++]&63,h<65536)c+=String.fromCharCode(h);else{var d=h-65536;c+=String.fromCharCode(55296|d>>10,56320|d&1023)}}return c},Kr=(t,e)=>(t>>>=0,t?Jr(S,t,e):"");function Qr(t,e){t>>>=0,e>>>=0,e=A(e);var r=e==="std::string";B(t,{name:e,fromWireType(n){var s=w[n>>>2>>>0],c=n+4,h;if(r)for(var l=c,p=0;p<=s;++p){var d=c+p;if(p==s||S[d>>>0]==0){var v=d-l,m=Kr(l,v);h===void 0?h=m:(h+="\0",h+=m),l=d+1}}else{for(var _=new Array(s),p=0;p<s;++p)_[p]=String.fromCharCode(S[c+p>>>0]);h=_.join("")}return J(n),h},toWireType(n,s){s instanceof ArrayBuffer&&(s=new Uint8Array(s));var c,h=typeof s=="string";h||s instanceof Uint8Array||s instanceof Uint8ClampedArray||s instanceof Int8Array||g("Cannot pass non-string to std::string"),r&&h?c=Zr(s):c=s.length;var l=ae(4+c+1),p=l+4;if(w[l>>>2>>>0]=c,r&&h)qr(s,p,c+1);else if(h)for(var d=0;d<c;++d){var v=s.charCodeAt(d);v>255&&(J(p),g("String has UTF-16 code units that do not fit in 8 bits")),S[p+d>>>0]=v}else for(var d=0;d<c;++d)S[p+d>>>0]=s[d];return n!==null&&n.push(J,l),l},argPackAdvance:N,readValueFromPointer:mt,destructorFunction(n){J(n)}})}var Ve=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Xr=(t,e)=>{for(var r=t,n=r>>1,s=n+e/2;!(n>=s)&&vt[n>>>0];)++n;if(r=n<<1,r-t>32&&Ve)return Ve.decode(S.subarray(t>>>0,r>>>0));for(var c="",h=0;!(h>=e/2);++h){var l=Y[t+h*2>>>1>>>0];if(l==0)break;c+=String.fromCharCode(l)}return c},Yr=(t,e,r)=>{if(r??(r=2147483647),r<2)return 0;r-=2;for(var n=e,s=r<t.length*2?r/2:t.length,c=0;c<s;++c){var h=t.charCodeAt(c);Y[e>>>1>>>0]=h,e+=2}return Y[e>>>1>>>0]=0,e-n},tn=t=>t.length*2,en=(t,e)=>{for(var r=0,n="";!(r>=e/4);){var s=tt[t+r*4>>>2>>>0];if(s==0)break;if(++r,s>=65536){var c=s-65536;n+=String.fromCharCode(55296|c>>10,56320|c&1023)}else n+=String.fromCharCode(s)}return n},rn=(t,e,r)=>{if(e>>>=0,r??(r=2147483647),r<4)return 0;for(var n=e,s=n+r-4,c=0;c<t.length;++c){var h=t.charCodeAt(c);if(h>=55296&&h<=57343){var l=t.charCodeAt(++c);h=65536+((h&1023)<<10)|l&1023}if(tt[e>>>2>>>0]=h,e+=4,e+4>s)break}return tt[e>>>2>>>0]=0,e-n},nn=t=>{for(var e=0,r=0;r<t.length;++r){var n=t.charCodeAt(r);n>=55296&&n<=57343&&++r,e+=4}return e},an=function(t,e,r){t>>>=0,e>>>=0,r>>>=0,r=A(r);var n,s,c,h;e===2?(n=Xr,s=Yr,h=tn,c=l=>vt[l>>>1>>>0]):e===4&&(n=en,s=rn,h=nn,c=l=>w[l>>>2>>>0]),B(t,{name:r,fromWireType:l=>{for(var p=w[l>>>2>>>0],d,v=l+4,m=0;m<=p;++m){var _=l+4+m*e;if(m==p||c(_)==0){var T=_-v,M=n(v,T);d===void 0?d=M:(d+="\0",d+=M),v=_+e}}return J(l),d},toWireType:(l,p)=>{typeof p!="string"&&g(`Cannot pass non-string to C++ string type ${r}`);var d=h(p),v=ae(4+d+e);return w[v>>>2>>>0]=d/e,s(p,v+4,d+e),l!==null&&l.push(J,v),v},argPackAdvance:N,readValueFromPointer:mt,destructorFunction(l){J(l)}})};function on(t,e,r,n,s,c){t>>>=0,e>>>=0,r>>>=0,n>>>=0,s>>>=0,c>>>=0,Et[t]={name:A(e),rawConstructor:I(r,n),rawDestructor:I(s,c),fields:[]}}function sn(t,e,r,n,s,c,h,l,p,d){t>>>=0,e>>>=0,r>>>=0,n>>>=0,s>>>=0,c>>>=0,h>>>=0,l>>>=0,p>>>=0,d>>>=0,Et[t].fields.push({fieldName:A(e),getterReturnType:r,getter:I(n,s),getterContext:c,setterArgumentType:h,setter:I(l,p),setterContext:d})}var cn=function(t,e){t>>>=0,e>>>=0,e=A(e),B(t,{isVoid:!0,name:e,argPackAdvance:0,fromWireType:()=>{},toWireType:(r,n)=>{}})};function ln(t,e,r){return t>>>=0,e>>>=0,r>>>=0,S.copyWithin(t>>>0,e>>>0,e+r>>>0)}var Ee=(t,e,r)=>{var n=[],s=t.toWireType(n,r);return n.length&&(w[e>>>2>>>0]=x.toHandle(n)),s};function un(t,e,r){return t>>>=0,e>>>=0,r>>>=0,t=x.toValue(t),e=Lt(e,"emval::as"),Ee(e,r,t)}var hn={},Re=t=>{var e=hn[t];return e===void 0?A(t):e},ee=[];function fn(t,e,r,n,s){return t>>>=0,e>>>=0,r>>>=0,n>>>=0,s>>>=0,t=ee[t],e=x.toValue(e),r=Re(r),t(e,e[r],n,s)}function dn(t,e){return t>>>=0,e>>>=0,t=x.toValue(t),e=x.toValue(e),t==e}var pn=t=>{var e=ee.length;return ee.push(t),e},vn=(t,e)=>{for(var r=new Array(t),n=0;n<t;++n)r[n]=Lt(w[e+n*4>>>2>>>0],"parameter "+n);return r};function yn(t,e){return t>>>=0,e>>>=0,t=x.toValue(t),e=x.toValue(e),x.toHandle(t[e])}function mn(t){t>>>=0,t>9&&(Z[t+1]+=1)}function gn(t){return t>>>=0,x.toHandle(Re(t))}function _n(){return x.toHandle({})}function Mn(t){t>>>=0;var e=x.toValue(t);Bt(e),Yt(t)}function bn(t,e,r){t>>>=0,e>>>=0,r>>>=0,t=x.toValue(t),e=x.toValue(e),r=x.toValue(r),t[e]=r}function wn(t,e){t>>>=0,e>>>=0,t=Lt(t,"_emval_take_value");var r=t.readValueFromPointer(e);return x.toHandle(r)}var Pn=()=>4294901760,Cn=t=>{var e=xt.buffer,r=(t-e.byteLength+65535)/65536;try{return xt.grow(r),ce(),1}catch{}};function $n(t){t>>>=0;var e=S.length,r=Pn();if(t>r)return!1;for(var n=(p,d)=>p+(d-p%d)%d,s=1;s<=4;s*=2){var c=e*(1+.2/s);c=Math.min(c,t+100663296);var h=Math.min(r,n(Math.max(t,c),65536)),l=Cn(h);if(l)return!0}return!1}var Fe=(t,e)=>{t<128?e.push(t):e.push(t%128|128,t>>7)},xn=t=>{for(var e={i:"i32",j:"i64",f:"f32",d:"f64",e:"externref",p:"i32"},r={parameters:[],results:t[0]=="v"?[]:[e[t[0]]]},n=1;n<t.length;++n)r.parameters.push(e[t[n]]);return r},Tn=(t,e)=>{var r=t.slice(0,1),n=t.slice(1),s={i:127,p:127,j:126,f:125,d:124,e:111};e.push(96),Fe(n.length,e);for(var c=0;c<n.length;++c)e.push(s[n[c]]);r=="v"?e.push(0):e.push(1,s[r])},An=(t,e)=>{if(typeof WebAssembly.Function=="function")return new WebAssembly.Function(xn(e),t);var r=[1];Tn(e,r);var n=[0,97,115,109,1,0,0,0,1];Fe(r.length,n),n.push(...r),n.push(2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0);var s=new WebAssembly.Module(new Uint8Array(n)),c=new WebAssembly.Instance(s,{e:{f:t}}),h=c.exports.f;return h},Sn=(t,e)=>{if(at)for(var r=t;r<t+e;r++){var n=Ot(r);n&&at.set(n,r)}},at,Vn=t=>(at||(at=new WeakMap,Sn(0,ut.length)),at.get(t)||0),re=[],En=()=>{if(re.length)return re.pop();try{ut.grow(1)}catch(t){throw t instanceof RangeError?"Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.":t}return ut.length-1},ne=(t,e)=>ut.set(t,e),Pt=(t,e)=>{var r=Vn(t);if(r)return r;var n=En();try{ne(n,t)}catch(c){if(!(c instanceof TypeError))throw c;var s=An(t,e);ne(n,s)}return at.set(t,n),n},Ct=t=>{at.delete(Ot(t)),ne(t,null),re.push(t)};ye=o.InternalError=class extends Error{constructor(e){super(e),this.name="InternalError"}},ar(),lt=o.BindingError=class extends Error{constructor(e){super(e),this.name="BindingError"}},yr(),fr(),Cr(),$e=o.UnboundTypeError=Tr(Error,"UnboundTypeError"),kr();var Rn={i:tr,D:er,n:rr,C:nr,H:ir,h:Ar,g:Er,a:Rr,G:Ae,t:Or,e:Ir,x:Dr,c:Ur,j:zr,f:Br,k:Nr,w:Qr,s:an,o:on,l:sn,I:cn,F:ln,v:un,z:fn,b:Yt,m:dn,y:Vr,B:yn,u:mn,q:gn,A:_n,p:Mn,r:bn,d:wn,E:$n},L=Xe(),ke=t=>(ke=L.L)(t),ae=t=>(ae=L.N)(t),J=t=>(J=L.O)(t),He=t=>(He=L.P)(t);function Fn(t){t=Object.assign({},t);var e=n=>s=>n(s)>>>0,r=n=>()=>n()>>>0;return t.L=e(t.L),t.N=e(t.N),t._emscripten_stack_alloc=e(t._emscripten_stack_alloc),t.emscripten_stack_get_current=r(t.emscripten_stack_get_current),t}o.addFunction=Pt,o.removeFunction=Ct;var Dt;yt=function t(){Dt||We(),Dt||(yt=t)};function We(){if(et>0||(Le(),et>0))return;function t(){Dt||(Dt=!0,o.calledRun=!0,!se&&(De(),j(o),o.onRuntimeInitialized?.(),Ue()))}o.setStatus?(o.setStatus("Running..."),setTimeout(function(){setTimeout(function(){o.setStatus("")},1),t()},1)):t()}if(o.preInit)for(typeof o.preInit=="function"&&(o.preInit=[o.preInit]);o.preInit.length>0;)o.preInit.pop()();return We(),U=Q,U})})();const Ho=Object.freeze(Object.defineProperty({__proto__:null,default:In},Symbol.toStringTag,{value:"Module"})),Ln="/generated/manifold-D9yvTBHx.wasm",Wo=Object.freeze(Object.defineProperty({__proto__:null,default:Ln},Symbol.toStringTag,{value:"Module"}));export{vo as $,jn as A,Gn as B,ia as C,Za as D,_a as E,ba as F,Va as G,Ea as H,ka as I,Na as J,Kn as K,za as L,Qa as M,qn as N,Da as O,ro as P,xa as Q,Ua as R,mo as S,Po as T,Pa as U,Ao as V,wo as W,Vo as X,Mo as Y,Ro as Z,_o as _,oa as a,po as a0,uo as a1,co as a2,ao as a3,Ka as a4,qa as a5,Ga as a6,La as a7,Oa as a8,Ha as a9,So as aA,Wn as aB,lo as aC,Wa as aD,sa as aE,da as aF,ga as aG,so as aH,ma as aI,To as aJ,Ho as aK,Wo as aL,Fa as aa,Ra as ab,Sa as ac,Aa as ad,$a as ae,ya as af,ca as ag,aa as ah,na as ai,ra as aj,Xn as ak,Qn as al,Jn as am,Zn as an,Nn as ao,Bn as ap,zn as aq,eo as ar,ha as as,fa as at,Ia as au,io as av,xo as aw,va as ax,Ca as ay,Yn as az,ja as b,Un as c,pa as d,la as e,ua as f,oo as g,Ya as h,$o as i,bo as j,go as k,wa as l,Ma as m,Co as n,yo as o,Ba as p,Ja as q,Xa as r,ea as s,to as t,no as u,Ta as v,ta as w,Eo as x,ho as y,fo as z};

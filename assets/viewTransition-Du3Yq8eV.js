import{c,r as u,g as d,j as f,L as m,ag as p}from"./index-D-WZDbpp.js";/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],l=c("play",y);function w(s){const a=document;if(!a.startViewTransition||window.matchMedia("(prefers-reduced-motion: reduce)").matches){s();return}a.startViewTransition(()=>{p.flushSync(s)})}const x=u.forwardRef(function({to:a,onClick:r,...i},n){const o=d(),e=t=>{r==null||r(t),!(t.defaultPrevented||t.button!==0||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey)&&(t.preventDefault(),w(()=>o(a)))};return f.jsx(m,{ref:n,to:a,onClick:e,...i})});export{l as P,x as T,w};

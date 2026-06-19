import{r as c}from"./index.CVf8TyFT.js";var _={exports:{}},a={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b=c,j=Symbol.for("react.element"),M=Symbol.for("react.fragment"),k=Object.prototype.hasOwnProperty,I=b.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,T={key:!0,ref:!0,__self:!0,__source:!0};function h(t,e,o){var r,n={},s=null,u=null;o!==void 0&&(s=""+o),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(u=e.ref);for(r in e)k.call(e,r)&&!T.hasOwnProperty(r)&&(n[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)n[r]===void 0&&(n[r]=e[r]);return{$$typeof:j,type:t,key:s,ref:u,props:n,_owner:I.current}}a.Fragment=M;a.jsx=h;a.jsxs=h;_.exports=a;var $=_.exports;function F({target:t,suffix:e="",prefix:o="",duration:r=2e3,delay:n=0}){const[s,u]=c.useState(0),[f,v]=c.useState(!1),i=c.useRef(null);return c.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){u(t);return}const p=new IntersectionObserver(R=>{R.forEach(x=>{x.isIntersecting&&!f&&(v(!0),setTimeout(()=>{const y=performance.now(),d=0;function m(E){const w=E-y,l=Math.min(w/r,1),O=1-Math.pow(1-l,3),S=Math.round(d+(t-d)*O);u(S),l<1&&requestAnimationFrame(m)}requestAnimationFrame(m)},n))})},{threshold:.5});return i.current&&p.observe(i.current),()=>p.disconnect()},[t,r,n,f]),$.jsxs("span",{ref:i,"aria-label":`${o}${t}${e}`,children:[o,s,e]})}export{F as default};

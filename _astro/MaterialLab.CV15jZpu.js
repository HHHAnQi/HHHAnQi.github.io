import{r as d}from"./index.RH_Wq4ov.js";var x={exports:{}},n={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p;function h(){if(p)return n;p=1;var i=Symbol.for("react.transitional.element"),u=Symbol.for("react.fragment");function a(l,e,r){var s=null;if(r!==void 0&&(s=""+r),e.key!==void 0&&(s=""+e.key),"key"in e){r={};for(var o in e)o!=="key"&&(r[o]=e[o])}else r=e;return e=r.ref,{$$typeof:i,type:l,key:s,ref:e!==void 0?e:null,props:r}}return n.Fragment=u,n.jsx=a,n.jsxs=a,n}var m;function c(){return m||(m=1,x.exports=h()),x.exports}var t=c();function j(){const[i,u]=d.useState(265),[a,l]=d.useState(8),[e,r]=d.useState(!1);return t.jsxs("div",{className:"experiment",children:[t.jsx("div",{id:"material",style:{"--hue":i,"--speed":a+"s"},children:t.jsx("div",{className:"sample",style:{animationPlayState:e?"paused":"running"}})}),t.jsxs("div",{className:"controls",children:[t.jsx("h3",{children:"Chromatic flow"}),t.jsx("p",{children:"Change the color and motion of this digital material."}),t.jsxs("label",{htmlFor:"hue",children:["Color ",t.jsxs("output",{id:"hueValue",children:[i,"°"]})]}),t.jsx("input",{type:"range",id:"hue",min:"0",max:"360",value:i,onChange:s=>u(Number(s.target.value))}),t.jsxs("label",{htmlFor:"speed",children:["Motion period ",t.jsxs("output",{id:"speedValue",children:[a,"s"]})]}),t.jsx("input",{type:"range",id:"speed",min:"2",max:"18",value:a,onChange:s=>l(Number(s.target.value))}),t.jsx("button",{id:"pause",className:"simple","aria-pressed":e,onClick:()=>r(s=>!s),children:e?"Resume motion":"Pause motion"})]})]})}export{j as default};

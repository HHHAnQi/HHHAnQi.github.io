/* Procedural fluid color field: WebGL 1, no external dependency. */
(() => {
 const canvas=document.getElementById('fluid'); if(!canvas)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false,powerPreference:'low-power'});
 const root=document.documentElement;
 if(!gl){canvas.dataset.renderer='css'; return;}
 const vertex='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
 const fragment=`
 precision mediump float;
 uniform vec2 u_res,u_pointer;
 uniform float u_time,u_dark;
 vec2 warp(vec2 p,float t){
  p+=.115*vec2(sin(4.2*p.y+1.4*t),cos(3.7*p.x-1.2*t));
  p+=.045*vec2(cos(8.3*p.y-t),sin(6.1*p.x+t));
  return p;
 }
 float blob(vec2 p,vec2 c,float s){vec2 d=p-c;return exp(-dot(d,d)/s);}
 void main(){
  vec2 uv=gl_FragCoord.xy/u_res;
  float t=u_time*.15;
  vec2 d=uv-u_pointer;
  vec2 p=warp(uv+.095*d*exp(-dot(d,d)*10.),t);
  vec3 paper=vec3(.992,.957,.965);
  vec3 lilac=vec3(.79,.63,1.);
  vec3 pink=vec3(1.,.68,.82);
  vec3 peach=vec3(1.,.78,.61);
  vec3 lime=vec3(.89,.99,.58);
  vec3 col=paper;
  col=mix(col,lilac,.43*blob(p,vec2(.82,.15),.17));
  col=mix(col,pink,.38*blob(p,vec2(.89,.7),.12));
  col=mix(col,peach,.37*blob(p,vec2(.14,.13),.12));
  col=mix(col,lime,.47*blob(p,vec2(.72,-.1),.07));
  float wave=p.y-.16-.14*sin(p.x*5.4+t)-.05*sin(p.x*12.-t);
  float ribbon=exp(-abs(wave)*18.);
  vec3 spectral=.5+.5*cos(vec3(0.,2.1,4.2)+p.x*6.+wave*13.);
  col=mix(col,mix(lilac,spectral,.4),ribbon*.22);
  float edge=exp(-abs(wave-.025)*100.);
  col=mix(col,vec3(1.),edge*.30);
  float glow=blob(p,u_pointer,.055);
  col=mix(col,vec3(1.,.98,.94),glow*.12);
  vec3 darkcol=mix(vec3(.13,.10,.19),col*.53,.56);
  col=mix(col,darkcol,u_dark);
  gl_FragColor=vec4(col,1.);
 }`;
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);throw new Error('Shader compilation failed')}return s;}
 let program,buffer,loc;
 try{program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Shader link failed');gl.useProgram(program);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);loc=['u_res','u_pointer','u_time','u_dark'].map(n=>gl.getUniformLocation(program,n));}catch(e){canvas.dataset.renderer='css';canvas.style.visibility='hidden';return;}
 canvas.dataset.renderer='webgl';let x=.55,y=.4,tx=x,ty=y,raf=0,lost=false,last=0;
 function draw(t){if(lost)return;x+=(tx-x)*.06;y+=(ty-y)*.06;gl.uniform2f(loc[0],canvas.width,canvas.height);gl.uniform2f(loc[1],x,y);gl.uniform1f(loc[2],motion.matches?0:t*.001);gl.uniform1f(loc[3],root.dataset.theme==='dark'?1:0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
 function resize(){const scale=Math.min(devicePixelRatio||1,1,1100/Math.max(innerWidth,innerHeight));canvas.width=Math.max(1,Math.round(innerWidth*scale));canvas.height=Math.max(1,Math.round(innerHeight*scale));gl.viewport(0,0,canvas.width,canvas.height);draw(last);}
 function tick(t){last=t;draw(t);raf=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(raf);if(!lost&&!document.hidden&&!motion.matches&&scrollY<innerHeight*1.5)raf=requestAnimationFrame(tick);else draw(last)}
 window.addEventListener('pointermove',e=>{if(!motion.matches){tx=e.clientX/innerWidth;ty=1-e.clientY/innerHeight}},{passive:true});
 window.addEventListener('resize',resize);let active=true;window.addEventListener('scroll',()=>{const next=scrollY<innerHeight*1.5;if(next!==active){active=next;sync()}},{passive:true});document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);canvas.style.visibility='hidden'});
 window.fluidThemeChanged=()=>draw(last);resize();sync();
})();
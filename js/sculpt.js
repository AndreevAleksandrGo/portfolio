"use strict";(()=>{const n=document.querySelector("#sculpt"),y=n?.querySelector("canvas"),b=n?.querySelector("img");if(!y||!b)return;const t=y.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!t){n.removeAttribute("tabindex"),n.setAttribute("aria-hidden","true"),n.style.pointerEvents="none",document.querySelector(".hint").style.display="none";return}const ie=`#version 300 es
layout(location=0)in vec3 pos;
layout(location=1)in vec3 normal;
layout(location=2)in vec3 tangent;
layout(location=3)in vec3 uv;
uniform mat3 turn;
uniform float scale;
out vec3 P,N,T,U;
void main(){
 P=turn*pos;N=turn*normal;T=turn*tangent;U=uv;
 float w=1.-P.z/16.;
 gl_Position=vec4(P.xy*scale,-P.z*.13,w);
}`,ce=`#version 300 es
precision highp float;
in vec3 P,N,T,U;
uniform float time,tone;
out vec4 frag;
float panel(float a,float w,float blur){return 1.-smoothstep(w,w+blur,abs(a));}
float spec(float a,float b){return exp(-a*a*b);}
void main(){
 vec3 n=normalize(N),t=normalize(T);
 vec3 v=normalize(vec3(0.,0.,16.)-P);
 float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
 float ring=U.x*320.;
 float aa=1.-smoothstep(.15,.6,fwidth(ring));
 float phase=U.y*3.+U.x*2.+.13;
 float a=abs(fract(phase+.5)-.5);
 float grad=min(fwidth(phase)*.55,.09)+.002;
 float electric=1.-smoothstep(.078-grad,.078+grad,a);
 float rail=1.-smoothstep(.116-grad,.116+grad,a);
 float ridge=panel(a-.102,.004,grad+.002);
 float groove=aa*max(0.,1.-abs(fract(ring)-.5)*5.);
 vec3 k=normalize(n+t*(.019*aa*sin(6.283*ring)*(1.-rail)) + normalize(cross(n,t))*.08*ridge);
 vec3 r=normalize(reflect(-v,k)+P*.105);
 float y=r.y+r.x*.27;
 float x=r.x-r.z*.3;
 float key=panel(y-.58,.15,.145)*(.5+.5*max(0.,-r.x));
 float strip=panel(y-.3,.018,.036);
 float soft=spec(y-.8,4.);
 float fill=spec(x+.68,11.);
 float foot=panel(y+.71,.085,.12);
 float blade=panel(x-.84,.046,.09);
 float mid=spec(y-.04,55.);
 float rim=panel(r.z+.56,.09,.16);
 float ao=U.z;
 vec3 steel=vec3(.111,.132,.18)*(.68+.3*n.y)
   +vec3(.87,.916,1.)*(.92*key+.52*strip+.34*soft+.72*fill+.15*mid)
   +vec3(.5,.63,.94)*(.61*foot+blade+.85*rim)
   +vec3(.09,.18,.72)*spec(y+.51,100.);
 steel*=.82;steel*=1.-.42*groove*(1.-rail);
 float glint=spec(a-.087,2700.);
 vec3 blue=vec3(.012,.063,.95)+vec3(.05,.18,.16)*(.5+.5*sin(a*40.))
  +vec3(.23,.44,.3)*glint+.115*steel;
 float trace=pow(.5+.5*cos(U.x*18.85-time*1.6),28.);
 blue+=vec3(.18,.32,.16)*trace;
 vec3 col=mix(steel,.045+.09*steel,rail);
 col+=vec3(.06,.17,.62)*glint;
 col+=ridge*vec3(.75,.85,1.);
 col=mix(col,blue,electric);
 col*=mix(ao,1.,electric*.55);
 col+=edge*vec3(.35,.52,.9);
 col=min(col,vec3(.78))+.22*(1.-exp(-max(vec3(0.),col-.78)*4.5));if(tone>.5) col=tone<1.5 ? vec3(col.b,col.g*.69+col.b*.31,col.r*.82+col.g*.18) : vec3(col.r,col.b,col.g*.36+col.b*.64);
 frag=vec4(col,1.);
}`,{sin:i,cos:u,PI:le}=Math,z=le*2,W=(e,o,s=1)=>e.map((a,d)=>a+o[d]*s),se=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],X=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],G=e=>{const o=1/Math.sqrt(se(e,e));return e.map(s=>o*s)};function U(e){const o=e*z;return[i(o)+2*i(2*o),u(o)-2*u(2*o),-1.11*i(3*o)]}function de(){const e=[],o=[],d=Array.from({length:48},(r,m)=>U(m/48));for(let r=0;r<=320;r++){const m=r/320,F=U(m),x=G(W(U(m+.001),U(m-.001),-1)),L=G(X(x,[0,0,1])),_=X(x,L);for(let g=0;g<=52;g++){const R=g/52,T=L.map((f,p)=>f*u(R*z)+_[p]*i(R*z)),k=W(F,T,.67);let re=0;for(const f of d){const p=f[0]-k[0],Y=f[1]-k[1],O=f[2]-k[2],ae=p*p+Y*Y+O*O;re+=Math.max(0,p*T[0]+Y*T[1]+O*T[2])/(ae*ae+.01)}if(e.push(...k,...T,...x,m,R,Math.max(.115,Math.exp(-re*.52))),r<320&&g<52){const f=r*53+g,p=f+52+1;o.push(f,f+1,p,p,f+1,p+1)}}}return[new Float32Array(e),new Uint16Array(o)]}const P=matchMedia("(prefers-reduced-motion: reduce)");let c,M,B,V,j,K,J,v=0,I=!1,q=!1,h=null,Q=0,S=0,D=0,N=0,w=0,E=0;function Z(){const e=(a,d)=>{const r=t.createShader(a);t.shaderSource(r,d),t.compileShader(r),t.attachShader(c,r),t.deleteShader(r)};if(c=t.createProgram(),e(t.VERTEX_SHADER,ie),e(t.FRAGMENT_SHADER,ce),t.linkProgram(c),!t.getProgramParameter(c,t.LINK_STATUS))return;t.useProgram(c),j=t.getUniformLocation(c,"turn"),K=t.getUniformLocation(c,"time"),J=t.getUniformLocation(c,"scale");const[o,s]=de();V=s.length,M=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,M),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),B=t.createBuffer(),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,B),t.bufferData(t.ELEMENT_ARRAY_BUFFER,s,t.STATIC_DRAW);for(let a=0;a<4;a++)t.enableVertexAttribArray(a),t.vertexAttribPointer(a,3,t.FLOAT,!1,48,12*a);t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE),$=t.getUniformLocation(c,"tone"),q=!0,l()}let C=0,A=!P.matches,$;const ee=document.querySelector("#motion");function H(){ee.setAttribute("aria-pressed",String(A)),l()}ee.onclick=()=>{A=!A,H()};const te=document.querySelectorAll("[data-tone]");te.forEach(e=>e.onclick=()=>{C=Number(e.dataset.tone),te.forEach(o=>o.setAttribute("aria-pressed",String(e===o))),document.querySelector("#hero").dataset.toneId=C,l()}),H();function l(){!v&&q&&I&&!document.hidden&&(v=requestAnimationFrame(fe))}function fe(e){v=0;const o=Math.min(.05,(e-Q)*.001);Q=e,A&&(S+=o);const s=!A||P.matches?1:1-Math.exp(-o*12);D+=(w-D)*s,N+=(E-N)*s;const a=N+.33+.12*i(S*.54),d=D-.28+.21*i(S*.37),r=.29+.085*i(S*.44),m=[];for(const[F,x,L]of[[1,0,0],[0,1,0],[0,0,1]]){const _=x*u(a)-L*i(a),g=x*i(a)+L*u(a),R=F*u(d)+g*i(d);m.push(R*u(r)-_*i(r),_*u(r)+R*i(r),g*u(d)-F*i(d))}t.uniformMatrix3fv(j,!1,m),t.uniform1f($,C),t.uniform1f(K,S),t.uniform1f(J,.254),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.drawElements(t.TRIANGLES,V,t.UNSIGNED_SHORT,0),b.hidden||(document.querySelector(".studio").hidden=!1,b.hidden=!0,b.style.display="none"),A&&l()}function ue(){const e=Math.min(1350,Math.round(n.clientWidth*Math.min(devicePixelRatio,1.8)));e&&y.width!==e&&(y.width=y.height=e,t.viewport(0,0,e,e),l())}const oe=new IntersectionObserver(([e])=>{I=e.isIntersecting,I?(c||Z(),l()):(cancelAnimationFrame(v),v=0)}),ne=new ResizeObserver(ue);ne.observe(n),oe.observe(n),n.style.touchAction="pan-y pinch-zoom",n.addEventListener("pointerdown",e=>{!e.isPrimary||e.button!==0||(n.setPointerCapture(e.pointerId),h={id:e.pointerId,x:e.clientX,y:e.clientY,a:w,b:E})}),n.addEventListener("pointermove",e=>{h&&h.id===e.pointerId&&(w=h.a+(e.clientX-h.x)*5/n.clientWidth,e.pointerType==="mouse"&&(E=h.b-(e.clientY-h.y)*4/n.clientWidth),l())}),n.addEventListener("lostpointercapture",()=>h=null),n.addEventListener("dblclick",()=>{w=E=0,l()}),n.addEventListener("keydown",e=>{["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key)&&(e.preventDefault(),e.key==="Home"?w=E=0:e.key==="ArrowLeft"||e.key==="ArrowRight"?w+=e.key==="ArrowLeft"?-.25:.25:E+=e.key==="ArrowUp"?-.25:.25,l())}),y.addEventListener("webglcontextlost",e=>{e.preventDefault(),cancelAnimationFrame(v),v=0,q=!1,document.querySelector(".studio").hidden=!0,b.hidden=!1,b.style.display=""}),y.addEventListener("webglcontextrestored",Z),P.addEventListener("change",()=>{A=!P.matches,H()}),document.addEventListener("visibilitychange",l),window.addEventListener("pagehide",e=>{e.persisted||(cancelAnimationFrame(v),oe.disconnect(),ne.disconnect(),t.deleteProgram(c),t.deleteBuffer(M),t.deleteBuffer(B))})})();

"use strict";(()=>{const n=document.querySelector("#sculpt"),y=n?.querySelector("canvas"),A=n?.querySelector("img");if(!y||!A)return;const t=y.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!t){n.removeAttribute("tabindex"),n.setAttribute("aria-hidden","true"),n.style.pointerEvents="none",document.querySelector(".hint").style.display="none";return}const ee=`#version 300 es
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
}`,te=`#version 300 es
precision highp float;
in vec3 P,N,T,U;
uniform float time;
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
 col=min(col,vec3(.78))+.22*(1.-exp(-max(vec3(0.),col-.78)*4.5));frag=vec4(col,1.);
}`,{sin:i,cos:d,PI:oe}=Math,z=oe*2,H=(e,o,c=1)=>e.map((a,l)=>a+o[l]*c),ne=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],Y=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],O=e=>{const o=1/Math.sqrt(ne(e,e));return e.map(c=>o*c)};function P(e){const o=e*z;return[i(o)+2*i(2*o),d(o)-2*d(2*o),-1.11*i(3*o)]}function re(){const e=[],o=[],l=Array.from({length:48},(r,m)=>P(m/48));for(let r=0;r<=320;r++){const m=r/320,F=P(m),E=O(H(P(m+.001),P(m-.001),-1)),L=O(Y(E,[0,0,1])),_=Y(E,L);for(let g=0;g<=52;g++){const b=g/52,T=L.map((f,p)=>f*d(b*z)+_[p]*i(b*z)),S=H(F,T,.67);let Z=0;for(const f of l){const p=f[0]-S[0],q=f[1]-S[1],C=f[2]-S[2],$=p*p+q*q+C*C;Z+=Math.max(0,p*T[0]+q*T[1]+C*T[2])/($*$+.01)}if(e.push(...S,...T,...E,m,b,Math.max(.115,Math.exp(-Z*.52))),r<320&&g<52){const f=r*53+g,p=f+52+1;o.push(f,f+1,p,p,f+1,p+1)}}}return[new Float32Array(e),new Uint16Array(o)]}const U=matchMedia("(prefers-reduced-motion: reduce)");let s,k,M,W,X,G,V,v=0,B=!1,I=!1,h=null,j=0,R=0,D=0,N=0,w=0,x=0;function K(){const e=(a,l)=>{const r=t.createShader(a);t.shaderSource(r,l),t.compileShader(r),t.attachShader(s,r),t.deleteShader(r)};if(s=t.createProgram(),e(t.VERTEX_SHADER,ee),e(t.FRAGMENT_SHADER,te),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS))return;t.useProgram(s),X=t.getUniformLocation(s,"turn"),G=t.getUniformLocation(s,"time"),V=t.getUniformLocation(s,"scale");const[o,c]=re();W=c.length,k=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,k),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),M=t.createBuffer(),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,M),t.bufferData(t.ELEMENT_ARRAY_BUFFER,c,t.STATIC_DRAW);for(let a=0;a<4;a++)t.enableVertexAttribArray(a),t.vertexAttribPointer(a,3,t.FLOAT,!1,48,12*a);t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE),I=!0,u()}function u(){!v&&I&&B&&!document.hidden&&(v=requestAnimationFrame(ae))}function ae(e){v=0;const o=Math.min(.05,(e-j)*.001);j=e,U.matches||(R+=o);const c=U.matches?1:1-Math.exp(-o*12);D+=(w-D)*c,N+=(x-N)*c;const a=N+.33+.12*i(R*.54),l=D-.28+.21*i(R*.37),r=.29+.085*i(R*.44),m=[];for(const[F,E,L]of[[1,0,0],[0,1,0],[0,0,1]]){const _=E*d(a)-L*i(a),g=E*i(a)+L*d(a),b=F*d(l)+g*i(l);m.push(b*d(r)-_*i(r),_*d(r)+b*i(r),g*d(l)-F*i(l))}t.uniformMatrix3fv(X,!1,m),t.uniform1f(G,R),t.uniform1f(V,.254),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.drawElements(t.TRIANGLES,W,t.UNSIGNED_SHORT,0),A.hidden||(A.hidden=!0,A.style.display="none"),U.matches||u()}function ie(){const e=Math.min(1350,Math.round(n.clientWidth*Math.min(devicePixelRatio,1.8)));e&&y.width!==e&&(y.width=y.height=e,t.viewport(0,0,e,e),u())}const J=new IntersectionObserver(([e])=>{B=e.isIntersecting,B?(s||K(),u()):(cancelAnimationFrame(v),v=0)}),Q=new ResizeObserver(ie);Q.observe(n),J.observe(n),n.style.touchAction="pan-y pinch-zoom",n.addEventListener("pointerdown",e=>{!e.isPrimary||e.button!==0||(n.setPointerCapture(e.pointerId),h={id:e.pointerId,x:e.clientX,y:e.clientY,a:w,b:x})}),n.addEventListener("pointermove",e=>{h&&h.id===e.pointerId&&(w=h.a+(e.clientX-h.x)*5/n.clientWidth,e.pointerType==="mouse"&&(x=h.b-(e.clientY-h.y)*4/n.clientWidth),u())}),n.addEventListener("lostpointercapture",()=>h=null),n.addEventListener("dblclick",()=>{w=x=0,u()}),n.addEventListener("keydown",e=>{["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key)&&(e.preventDefault(),e.key==="Home"?w=x=0:e.key==="ArrowLeft"||e.key==="ArrowRight"?w+=e.key==="ArrowLeft"?-.25:.25:x+=e.key==="ArrowUp"?-.25:.25,u())}),y.addEventListener("webglcontextlost",e=>{e.preventDefault(),cancelAnimationFrame(v),v=0,I=!1,A.hidden=!1,A.style.display=""}),y.addEventListener("webglcontextrestored",K),U.addEventListener("change",u),document.addEventListener("visibilitychange",u),window.addEventListener("pagehide",e=>{e.persisted||(cancelAnimationFrame(v),J.disconnect(),Q.disconnect(),t.deleteProgram(s),t.deleteBuffer(k),t.deleteBuffer(M))})})();

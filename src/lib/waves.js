// WebGL wave background, unchanged from the original site
export function startWaves(){
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
(()=>{const c=$('#fx'),g=c.getContext('webgl');if(!g)return;
const sh=(t,src)=>{const o=g.createShader(t);g.shaderSource(o,src);g.compileShader(o);return o},p=g.createProgram();
g.attachShader(p,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
g.attachShader(p,sh(35632,`precision mediump float;uniform vec2 r,m;uniform float t,d,e;
void main(){vec2 u=gl_FragCoord.xy/r.y,q=u-m/r.y;float f=exp(-dot(q,q)*9.)*(.5+e);
u+=f*.18*vec2(sin(q.y*18.-t*3.),cos(q.x*18.-t*3.));
for(int i=1;i<4;i++){float k=float(i);u+=.22/k*vec2(sin(u.y*2.4*k+t*.4),cos(u.x*2.1*k-t*.3));}
float w=.5+.5*sin(u.x*4.+u.y*3.),l=pow(.5+.5*sin((u.y+u.x*.4)*22.),8.),lv=pow(.5+.5*sin(u.x*1.7+u.y*.9+t*.18+f*3.),4.)*.28;
vec3 base=mix(vec3(.961),vec3(.0314),d),grey=mix(mix(vec3(.56),vec3(.467),d),mix(vec3(.42),vec3(.69),d),w*.65+l*.35),lav=mix(vec3(.431,.38,.545),vec3(.663,.608,.796),d),col=mix(grey,lav,lv);
gl_FragColor=vec4(mix(base,col,((w*.14+l*.1+f*.22)*mix(1.,.55,d))*mix(1.,.6,d)),1.);}`));
g.linkProgram(p);g.useProgram(p);g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);
const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,5126,false,0,0);
const U=x=>g.getUniformLocation(p,x),R=U('r'),M=U('m'),T=U('t'),D=U('d'),E=U('e');
let x=innerWidth*.7,y=innerHeight*.3,tx=x,ty=y,energy=0,last=0;
const move=v=>{energy=Math.min(1,energy+Math.hypot(v.clientX-tx,v.clientY-ty)/600);tx=v.clientX;ty=v.clientY};
addEventListener('pointermove',move,{passive:true});addEventListener('touchmove',v=>move(v.touches[0]),{passive:true});
const draw=now=>{if(!calm)requestAnimationFrame(draw);if(now&&now-last<32)return;last=now;
const w=innerWidth>>1,h=c.clientHeight>>1;if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h)}
x+=(tx-x)*.08;y+=(ty-y)*.08;energy*=.94;g.uniform2f(R,w,h);g.uniform2f(M,x/2,(c.clientHeight-y)/2);g.uniform1f(T,(now||0)/1000);g.uniform1f(D,document.documentElement.dataset.theme==='dark'?1:0);g.uniform1f(E,energy);g.drawArrays(4,0,3)};
draw(0);if(calm){addEventListener('resize',()=>draw(0));$('#theme').addEventListener('click',()=>draw(0))}})();
}

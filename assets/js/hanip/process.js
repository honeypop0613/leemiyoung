// 조청에서 잣까지: 스크롤한 만큼 과정이 진행되는 장면. 사진(A), 비운 사진(B), 마스크(M)를 겹쳐 그린다.
(()=>{
const pin=document.getElementById('pin');if(!pin||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const W=1122,H=1402,dir=pin.querySelector('.s1').getAttribute('src').replace(/[^/]*$/,'');
const cl=t=>Math.min(1,Math.max(0,t)),es=t=>(t=cl(t),t*t*(3-2*t)),mix=(a,b,t)=>a+(b-a)*t;
const HEAD=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D A,B,M;uniform vec4 V;uniform vec3 I;uniform float p;uniform vec2 R;
const vec2 Z=vec2(1122.,1402.);
vec3 a(vec2 q){return texture(A,q/Z).rgb;}vec3 al(vec2 q,float l){return textureLod(A,q/Z,l).rgb;}vec3 b(vec2 q){return texture(B,q/Z).rgb;}vec3 m(vec2 q){return texture(M,q/Z).rgb;}
float S(float x,float y,float t){return smoothstep(x,y,t);}
float h1(vec2 c){return fract(sin(dot(c,vec2(127.1,311.7)))*43758.5453);}
vec2 rot(vec2 d,float g){float c=cos(g),s=sin(g);return vec2(c*d.x-s*d.y,s*d.x+c*d.y);}
vec3 scene(vec2 q);
void main(){vec2 q=V.xy+v*V.zw;vec2 d=(v-I.xy)*vec2(R.x/R.y,1.);float e=I.z>=2.?1.:S(I.z,I.z-.3,length(d));if(e<=0.){o=vec4(0);return;}o=vec4(scene(q)*e,e);}
`;
const SC=[
// 0 조청: 숟가락에서 줄기가 내려와 그릇을 채운다
`vec3 scene(vec2 q){vec3 c=b(q);float f=S(.36,1.,p),k=mix(.1,1.,f);vec2 L=vec2(624.,866.),s=L+(q-L)/k;
if(p>.355){float w=m(s).r*S(.355,.385,p);vec3 y=mix(al(s,0.),al(s,2.5)*.96,S(.5,.1,k)*.6);float ed=w*(1.-w)*4.;c=mix(c,y,w);c*=1.-ed*.22*(1.-S(.93,1.,f));}
c=mix(c,a(q),S(.94,1.,f)*S(700.,770.,q.y));
float u=cl0(p/.36),T=mix(392.,868.,u*u*.75+u*.25);
float x=q.x-626.-sin(q.y*.018-p*26.)*2.2*S(420.,600.,q.y)*S(850.,700.,q.y)*(1.-S(.94,1.,p)),d=T-q.y;
vec2 g=vec2(626.+x,q.y);float w=m(g).g;
if(p<.36){float hb=d<20.?sqrt(max(0.,400.-(20.-d)*(20.-d))):mix(20.,9.,S(20.,95.,d));float real=mix(34.,10.,S(396.,500.,q.y));float big=S(470.,520.,q.y);hb=mix(max(hb,real)*S(0.,18.,d),hb,big);
if(d<=0.)w=0.;else{float n=x/max(hb,.5);g=vec2(626.+n*mix(real,9.,big),min(q.y,690.));w=mix(m(g).g*step(0.,d),S(1.05,.9,abs(n)),big);}}
if(p>=.36){float lo=S(640.,700.,q.y);float n=x/mix(10.,8.+7.*S(840.,866.,q.y),lo);w=mix(w,S(1.05,.85,abs(n))*S(870.,860.,q.y),lo*(1.-S(.94,1.,f)));g=mix(g,vec2(626.+n*9.,min(q.y,680.)),lo*(1.-S(.94,1.,f)));}
return mix(c,a(g),w);}`,
// 1 반죽: 손이 움직일 때마다 한 알씩 접시에 놓인다
`vec3 scene(vec2 q){float cy=p*3.;vec2 C=vec2(712.,850.);vec2 d=q-C;float r=length(d),w=S(360.,130.,r);float sn=sin(cy*6.2832)*.17;float sq=(1.-cos(cy*6.2832))*.5;
d=rot(d,-sn*w);d/=mix(vec2(1.),vec2(1.+.07*sq,1.-.06*sq)*mix(.9,1.,S(0.,.12,p)),w);vec3 c=b(C+d);
vec2 K[3];K[0]=vec2(361.,487.);K[1]=vec2(272.,246.);K[2]=vec2(102.,424.);
for(int i=0;i<3;i++){float t=S(float(i)+.42,float(i)+.98,cy);if(t<=0.)continue;vec2 k=K[i];float sh=S(1.75,.95,length((q-k-vec2(6.,14.))/vec2(140.,122.)))*S(.55,1.,t);c*=1.-.3*sh;}
for(int i=0;i<3;i++){float t=S(float(i)+.42,float(i)+.98,cy);if(t<=0.)continue;vec2 k=K[i];vec2 f=(vec2(690.,740.)-k)*(1.-t)+vec2(0.,-190.*sin(t*3.1416));float z=mix(1.2,1.,t);vec2 s=k+rot((q-k-f)/z,(1.-t)*1.4);vec3 n=m(s);float e=(i==0?n.b:i==1?n.r:n.g);
vec2 s2=k+(q-k-f*vec2(1.,.55)-vec2(16.,46.)*(1.-t))/(z*1.05);float hs=S(1.25,.7,length((s2-k)/vec2(140.,120.)));c*=1.-.28*hs*(1.-t)*S(0.,.25,t)*S(700.,560.,q.x);
c=mix(c,a(s),e*S(0.,.16,t));}
return c;}`,
// 2 튀기기: 가라앉았던 반죽이 떠오르며 노릇해진다
`vec3 scene(vec2 q){vec2 K[5];K[0]=vec2(712.,366.);K[1]=vec2(275.,532.);K[2]=vec2(700.,664.);K[3]=vec2(330.,878.);K[4]=vec2(840.,938.);
int j=0;float bd=9.;for(int i=0;i<5;i++){float e=length((q-K[i])/vec2(178.,138.));if(e<bd){bd=e;j=i;}}
float fi=float(j==2?0:j==1?1:j==4?2:j==0?3:4);vec2 k=K[j];float up=S(.02+fi*.055,.3+fi*.055,p),t=clamp((p-.12-fi*.045)/.68,0.,1.);
vec2 d=q-k;float w=S(1.08,.9,bd);vec2 s=q;float bob=sin(p*22.+fi*2.)*.018;d=rot(d,(bob+(j==2?sin(p*15.)*.04:0.))*w);d/=mix(1.,mix(.95,1.,up),w);s=k+d;
float ph=p*7.;vec2 n=vec2(sin(q.y*.045+ph*2.1)+sin(q.x*.031-ph*1.7),cos(q.x*.05+ph*1.9)+sin(q.y*.037+ph));
vec3 mm=m(s);float oil=m(q).g;vec3 c=a(s+n*2.6*oil*(1.-mm.r));
c=mix(c,al(s,3.)*.92,oil*(1.-S(.0,.3,p))*.75);
float l=dot(c,vec3(.35,.5,.15));vec3 raw=vec3(1.,.93,.78)*pow(l,.40)*1.0;vec3 br=c*vec3(.93,.77,.60);
vec3 g=t<.62?mix(raw,c,S(0.,.62,t)):mix(c,br,S(.62,1.,t));vec3 un=mix(g*vec3(.98,.82,.58),vec3(.58,.34,.10),.20);g=mix(un,g,up);
c=mix(c,g,mm.r);
for(int y=0;y<2;y++){float cs=y==0?74.:112.;vec2 cell=floor(q/cs);for(int i=-1;i<=1;i++)for(int e=-1;e<=1;e++){vec2 cc=cell+vec2(i,e);float r0=h1(cc+float(y)*17.),r1=h1(cc+9.3+float(y));float life=ph*(.7+r1*.5)+r0*9.;float f=fract(life);float id=floor(life);vec2 o2=(cc+.5+.36*(vec2(h1(cc+id*1.7),h1(cc+id*2.3+4.))*2.-1.))*cs;if(h1(cc+id*3.1)>.25+.55*S(.05,.5,p))continue;
float rr=mix(5.,y==0?15.:24.,f*(.5+.5*r1));vec2 z=(q-o2)/rr;float zz=length(z);if(zz>1.)continue;float g2=m(o2).g;vec2 sp=r0<.5?vec2(476.,1126.):vec2(735.,1148.);vec3 bb=a(sp+z*(r0<.5?20.:21.));float e2=S(1.,.8,zz)*g2*S(0.,.12,f)*S(1.,.86,f);c=mix(c,max(bb*1.05,c*.6),e2*.92);}}
return c;}`,
// 3 조청 입히기: 위에서부터 윤기가 흘러내려 감싼다
`vec3 scene(vec2 q){vec3 c=b(q),mm=m(q);vec3 A1=a(q);
float t=S(.04,.74,p);float F=mix(150.,720.,t)+sin(q.x*.0125+1.)*34.+sin(q.x*.029+p*4.)*12.;
vec3 dry=c;float g=S(F+5.,F-7.,q.y);vec3 j=mix(dry,A1,g);float bd=S(34.,6.,abs(F-14.-q.y));j+=(A1*.16+vec3(.07,.045,.02))*bd*S(1.,.93,t)*S(0.,.05,t);float un=S(26.,0.,q.y-F)*step(F,q.y);j*=1.-.28*un*S(1.,.95,t);
c=mix(c,j,mm.r);
float u=cl0((p-.68)/.24),T=mix(655.,868.,u*u);float x=q.x-553.,d=T-q.y;float w=mm.g*(1.-mm.r);vec2 s=q;
if(u<1.){if(d<=0.||u<=0.)w=0.;else{float hb=d<17.?sqrt(max(0.,289.-(17.-d)*(17.-d))):mix(17.,10.,S(17.,80.,d));float big=S(690.,730.,q.y);float n=x/hb;s=mix(q,vec2(553.+n*9.,min(q.y,780.)),big);w=mix(w*S(0.,14.,d),S(1.05,.88,abs(n))*(1.-mm.r),big);}}
return mix(c,a(s),w);}`];
const cv=document.createElement('canvas');cv.className='pc';cv.setAttribute('aria-hidden','true');
const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
const N=['syrup','dough','fry','glaze'];
// 보는 위치: 기본 화면(PC, 휴대폰)과 다음 장면으로 이어지는 둥근 자리(중심, 반지름)
const BASE=[[[.56,.4],[.6,0]],[[.62,.5],[.66,0]],[[.5,.5],[.46,0]],[[.52,.4],[.46,0]]],FO=[[640,888,330],[712,850,170],[700,664,168],[598,425,274]];
// 시간표: 장면 i의 시작, 끝. 사이 구간에서 같은 자리의 둥근 모양으로 이어진다
const T=[[-.35,1.45],[1.85,3.55],[3.95,5.65],[6.05,7.55]],END=10.3;
let P=[],ready=false,sc=[...pin.querySelectorAll('.sc')],s2=pin.querySelector('.s2'),cur=null,tgt=0,raf=0,near=false;
function prog(fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,`#version 300 es
out vec2 v;void main(){vec2 c=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(c.x,1.-c.y);gl_Position=vec4(c*2.-1.,0,1);}`],[gl.FRAGMENT_SHADER,HEAD+'float cl0(float x){return clamp(x,0.,1.);}\n'+fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(const n of['A','B','M','V','I','p','R'])u[n]=gl.getUniformLocation(p,n);return{p,u}}
async function tex(n){const im=new Image();im.src=dir+n+'.webp';await im.decode();const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t}
async function load(){if(!gl)return;try{const ts=await Promise.all(N.map((n,i)=>Promise.all([tex(n),i==2?null:tex(n+'_b'),tex(n+'_m')])));P=N.map((n,i)=>({...prog(SC[i]),t:ts[i]}));
pin.querySelector('.stg').prepend(cv);ready=true;pin.classList.add('gl');size();cur=null;ask()}catch(e){console.warn('process',e)}}
function size(){if(!ready)return;const r=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight,k=Math.min(1,1500/(h*r));cv.width=Math.max(1,w*r*k);cv.height=Math.max(1,h*r*k)}
function view(i,z){const as=cv.width/cv.height,mob=innerWidth<=760?1:0;let w=Math.min(W,H*as),h=w/as;const b=BASE[i][mob],x=(W-w)*b[0],y=(H-h)*b[1],f=FO[i];let w2=Math.min(f[2]/.34,w),h2=w2/as;let x2=Math.min(W-w2,Math.max(0,f[0]-w2/2)),y2=Math.min(H-h2,Math.max(0,f[1]-h2*(mob?.42:.5)));const vw=w*Math.pow(w2/w,z),q=w===w2?z:(w-vw)/(w-w2);return[mix(x,x2,q),mix(y,y2,q),vw,vw/as]}
function draw(i,x,V,ir,p){const g=P[i];gl.useProgram(g.p);g.t.forEach((t,k)=>{if(!t)return;gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(g.u[['A','B','M'][k]],k)});gl.uniform4f(g.u.V,...V);const f=FO[i];gl.uniform3f(g.u.I,(f[0]-V[0])/V[2],(f[1]-V[1])/V[3],ir);gl.uniform1f(g.u.p,p);gl.uniform2f(g.u.R,cv.width,cv.height);gl.drawArrays(gl.TRIANGLES,0,3)}
function paint(x){const lp=i=>cl((x-T[i][0])/(T[i][1]-T[i][0]));
if(ready&&x<8.6){gl.viewport(0,0,cv.width,cv.height);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);let i=0;while(i<3&&x>T[i+1][0])i++;
const a=T[i][1]-.12,b=i<3?T[i+1][0]+.12:99,t=cl((x-a)/(b-a)),pi=i&&cl((x-(T[i-1][1]-.12))/(T[i][0]+.12-(T[i-1][1]-.12)));
if(i&&pi<1){draw(i-1,x,view(i-1,es(pi/.62)),9,1);draw(i,x,view(i,1-es((pi-.38)/.62)),Math.max(0,(pi-.34)/.42)*1.9,lp(i))}
else{draw(i,x,view(i,i<3?es(t/.62):0),9,lp(i));if(i<3&&t>.34)draw(i+1,x,view(i+1,1-es((t-.38)/.62)),(t-.34)/.42*1.9,0)}}
sc.forEach((e,i)=>{const s=i?T[i][0]-.08:-1,z=T[i][1]+.02;e.style.setProperty('--k',Math.min(i?es((x-s)/.25):1,i<3?1-es((x-z+.12)/.22):1).toFixed(3));if(!ready)e.style.setProperty('--w',i?es((x-T[i][0]+.4)/.5).toFixed(3):1)});
const S=pin.style;S.setProperty('--a',es((x-7.6)/.45).toFixed(3));S.setProperty('--o',es((x-8.15)/.8).toFixed(3));S.setProperty('--z',(1.16-.16*es((x-8.15)/1.2)).toFixed(3));
const n=cl((x-8.75)/.85),d=n*n*(1.6-.6*n);S.setProperty('--n',d.toFixed(4));S.setProperty('--nv',n>0?1:0);S.setProperty('--ns',es((n-.94)/.06).toFixed(3));S.setProperty('--t',es((x-9.6)/.3).toFixed(3))}
function tick(){raf=0;if(cur===null)cur=tgt;const d=tgt-cur;cur=Math.abs(d)<.002?tgt:cur+d*.22;paint(cur);if(cur!==tgt)raf=requestAnimationFrame(tick)}
function ask(){const b=pin.getBoundingClientRect();if(b.top<innerHeight*3&&!near){near=true;load()}if(b.bottom<-innerHeight||b.top>innerHeight*1.5){return}tgt=(-b.top/(b.height-innerHeight))*END;tgt=Math.min(END,Math.max(-.35,tgt));if(cur!==null&&Math.abs(tgt-cur)>3)cur=tgt;if(!raf)raf=requestAnimationFrame(tick)}
cv.addEventListener('webglcontextlost',()=>{ready=false;pin.classList.remove('gl')});
pin.classList.add('mv');addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{size();cur=null;ask()});ask();
window.__proc=()=>ready;
})();

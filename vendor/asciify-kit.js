var ql=Object.defineProperty;var gn=(e,n)=>()=>(e&&(n=e(e=0)),n);var Yl=(e,n)=>{for(var t in n)ql(e,t,{get:n[t],enumerable:!0})};var us={};Yl(us,{default:()=>Kl});var Kl,fs=gn(()=>{Kl=`"use strict";(()=>{var $e=self,ke={width:0,height:0,left:0,top:0,hidden:!1,reducedMotion:!1,darkScheme:!1};for(let e of["HTMLElement","HTMLImageElement","HTMLVideoElement","HTMLCanvasElement","Element"])typeof $e[e]!="function"&&($e[e]=class{});var xo=e=>({addEventListener(t,r){e.has(t)||e.set(t,new Set),e.get(t).add(r)},removeEventListener(t,r){e.get(t)?.delete(r)}}),da=(e,t,r)=>{for(let o of[...e.get(t)??[]])o(r)},Jn=new Map,bo={...xo(Jn),load:()=>Promise.resolve([]),check:()=>!0,ready:Promise.resolve(),announce(e){da(Jn,"loadingdone",Object.assign(new Event("loadingdone"),{fontfaces:[{family:e}]}))}},yo=new Map;$e.document={...xo(yo),get hidden(){return ke.hidden},fonts:bo,documentElement:null,body:null,createElement(e){if(e==="canvas")return new OffscreenCanvas(1,1);throw new Error(\`A glyph field in a worker cannot create a <\${e}>.\`)}};var Eo=e=>{ke.hidden=e,da(yo,"visibilitychange",new Event("visibilitychange"))};$e.window=self;typeof $e.devicePixelRatio!="number"&&($e.devicePixelRatio=1);var vo=new Map,Zn=e=>/reduced-motion/.test(e)?ke.reducedMotion:/color-scheme:\\s*dark/.test(e)?ke.darkScheme:!1;$e.matchMedia=e=>{let t=vo.get(e);t||vo.set(e,t={matches:Zn(e),events:new Map});let r=t;return{media:e,get matches(){return r.matches},...xo(r.events)}};var Mo=(e,t)=>{ke.reducedMotion=e,ke.darkScheme=t;for(let[r,o]of vo){let s=Zn(r);s!==o.matches&&(o.matches=s,da(o.events,"change",Object.assign(new Event("change"),{matches:s,media:r})))}},ua=new Set;$e.ResizeObserver=class{constructor(e){this.callback=e}observe(){ua.add(this.callback)}unobserve(){ua.delete(this.callback)}disconnect(){ua.delete(this.callback)}};var fa=new Set,wo=null,$n=!0;$e.IntersectionObserver=class{constructor(e){this.callback=e}observe(e){wo=e,fa.add(this.callback),queueMicrotask(()=>this.callback([{target:e,isIntersecting:$n}]))}unobserve(){fa.delete(this.callback)}disconnect(){fa.delete(this.callback)}};var Ao=(e,t,r,o)=>{let s=e!==ke.width||t!==ke.height;if(Object.assign(ke,{width:e,height:t,left:r,top:o}),s)for(let i of[...ua])i([{target:wo}])},To=e=>{$n=e;for(let t of[...fa])t([{target:wo,isIntersecting:e}])},es=(e,t)=>{if(e==="pointerleave"){da(yo,"pointerleave",new Event("pointerleave"));return}let r=Object.assign(new Event(e),t,{composedPath:()=>[]});$e.dispatchEvent(r)};typeof $e.requestAnimationFrame!="function"&&($e.requestAnimationFrame=e=>setTimeout(()=>e(performance.now()),16),$e.cancelAnimationFrame=e=>clearTimeout(e));function ts(e){let t=e;return Object.defineProperties(t,{clientWidth:{get:()=>ke.width,configurable:!0},clientHeight:{get:()=>ke.height,configurable:!0},ownerDocument:{value:void 0,configurable:!0}}),t.getBoundingClientRect=()=>({left:ke.left,top:ke.top,x:ke.left,y:ke.top,width:ke.width,height:ke.height,right:ke.left+ke.width,bottom:ke.top+ke.height}),t.setAttribute=()=>{},t.removeAttribute=()=>{},t.dataset={},t.style={},e}var ji=/^[A-Za-z_][A-Za-z0-9_]*$/,Ki=new Set(["in","out","inout","uniform","float","int","bool","vec2","vec3","vec4","if","else","for","while","return","struct","const","discard","break","continue","true","false","void","main","mat2","mat3","mat4","highp","mediump","lowp","precision","sampler2D","layout","switch","case","default","do"]);function ir(e){let t=String(e.name??"").trim();if(!/^[\\w-]+$/.test(t))throw new Error(\`A field effect needs a name of letters, digits and dashes (got "\${e.name}").\`);let r={...e.params??{}},o=Object.keys(r);if(o.length>8)throw new Error(\`Field effect "\${t}" has \${o.length} params; the limit is 8.\`);for(let f of o){if(!ji.test(f)||Ki.has(f))throw new Error(\`Field effect "\${t}": "\${f}" cannot be a param name; use a plain identifier.\`);if(typeof r[f]!="number"||!Number.isFinite(r[f]))throw new Error(\`Field effect "\${t}": param "\${f}" must be a finite number.\`)}let s=e.displace?.trim()??"",i=e.shade?.trim()??"";if(!s&&!i)throw new Error(\`Field effect "\${t}" needs a displace or a shade snippet.\`);for(let f of[s,i]){let d=0;for(let h of f)if(h==="{")d++;else if(h==="}"&&--d<0)break;if(d!==0)throw new Error(\`Field effect "\${t}" has unbalanced braces.\`);if(/#\\s*version|\\bvoid\\s+main\\b/.test(f))throw new Error(\`Field effect "\${t}": a snippet is statements, not a whole shader.\`)}let c=new Set,n=()=>c.forEach(f=>f()),u=new Proxy(r,{set(f,d,h){if(typeof d!="string"||!o.includes(d))return Reflect.set(f,d,h);let w=Number(h);return Number.isFinite(w)&&f[d]!==w&&(f[d]=w,n()),!0},deleteProperty(){return!1}});return{name:t,params:u,displace:s,shade:i,animate:!!e.animate,depth:!!e.depth,subscribe(f){return c.add(f),()=>{c.delete(f)}}}}var Fo=e=>Object.keys(e.params),Lr=4,qi=\`uniform vec4 uFxTaps[\${Lr}];
uniform vec4 uFxMotion;
vec4 tapAt(int i){return uFxTaps[clamp(i,0,\${Lr-1})];}
float tapWave(int i,vec2 p,float speed,float width){
  vec4 t=tapAt(i);if(t.w<=0.)return 0.;
  float d=length((p-t.xy)*vec2(uResolution.x/uResolution.y,1.));
  return exp(-pow((d-t.z*speed)/max(width,1e-3),2.))*t.w*exp(-t.z*1.1);
}
vec3 sourceBlur(vec2 p,float blur){
  if(uScene!=0)return generated(p,uResolution.x/uResolution.y);
  vec2 s=p*uSourceMap.xy+uSourceMap.zw;
  return (s.x<0.||s.y<0.||s.x>1.||s.y>1.)?vec3(0.):textureLod(uSource,s,uLod+max(0.,blur)).rgb;
}
vec3 source(vec2 p){return sourceBlur(p,0.);}\`;function rs(e){if(!e.length)return null;let t=e.map((i,c)=>{let n=Fo(i);return\`struct Fx\${c}Params{\${n.length?n.map(u=>\`float \${u};\`).join(""):"float unused;"}};\`}).join(\`
\`),r=(i,c)=>{let n=Fo(i),u=n.length?n.map((f,d)=>\`uFx[\${c*2+(d>>2)}].\${"xyzw"[d&3]}\`).join(","):"0.";return\`Fx\${c}Params params=Fx\${c}Params(\${u});\`},o={displace:["vec2 at=sampleAt;","sampleAt=at;"],shade:["vec3 color=rgb;vec3 ink=fxInk;float inkAmount=fxInkAmount;float glyph=fxGlyph;","fxInk=ink;fxInkAmount=inkAmount;fxGlyph=glyph;"]},s=i=>e.map((c,n)=>c[i]?\`{// effect "\${c.name}"
\${r(c,n)}\${o[i][0]}
\${c[i]}
\${o[i][1]}}\`:"").filter(Boolean).join(\`
\`);return{declarations:\`uniform vec4 uFx[8];
uniform vec4 uFxPointer;
uniform float uFxTime;
\${qi}
\${t}\`,displace:s("displace"),shade:s("shade")}}function as(e,t=new Float32Array(32)){return t.fill(0),e.slice(0,4).forEach((r,o)=>{Fo(r).forEach((s,i)=>{t[o*8+i]=r.params[s]})}),t}var Yi={none:3,flow:1,orb:2,drift:4,swell:5,caustics:6,contour:7,aurora:8,ripple:9,halo:10,interference:11,mesh:12,cascade:13,constellation:14,topographic:15,ribbon:16,zine:17},So=e=>Yi[e]??3,ns=\`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}\`,ss=e=>e?\`
const float VSCALE=6.;
vec4 decodeFluid(vec4 t){return vec4((t.xy*2.-1.)*VSCALE,t.z,t.w);}
vec4 encodeFluid(vec4 v){return vec4(clamp(v.xy/VSCALE*.5+.5,0.,1.),clamp(v.z,0.,1.),1.);}\`:\`
vec4 decodeFluid(vec4 t){return t;}
vec4 encodeFluid(vec4 v){return vec4(v.xyz,1.);}\`,is=e=>\`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPrevious;
uniform vec2 uSize;
uniform float uAspect, uDt, uDecay, uEnergyDecay, uRadius, uSplat;
uniform vec2 uFrom, uTo, uForce;
out vec4 outColor;
\${ss(e)}
float segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 uv=gl_FragCoord.xy/uSize;
  vec4 here=decodeFluid(texture(uPrevious,uv));
  vec4 state=decodeFluid(texture(uPrevious,uv-uDt*here.xy*vec2(1./uAspect,1.)));
  state.xy*=exp(-uDt*uDecay);
  state.z*=exp(-uDt*uEnergyDecay);
  if(uSplat>.5){
    vec2 scale=vec2(uAspect,1.);
    float d=segment(uv*scale,uFrom*scale,uTo*scale);
    float g=exp(-d*d/(uRadius*uRadius));
    state.xy+=uForce*g;
    state.z=min(1.,state.z+g*min(1.,length(uForce)*.5+.08));
  }
  float speed=length(state.xy);
  if(speed>5.)state.xy*=5./speed;
  outColor=encodeFluid(state);
}\`,Wi=e=>\`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uSource, uFluid;
uniform vec2 uResolution, uCell;
uniform float uCount, uBlend;
const float BAYER[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
uniform vec3 uRamp[6];
uniform float uRampCount;
// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.
vec3 rampAt(float t){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  vec3 a=uRamp[0],b=uRamp[1];
  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}
  return mix(a,b,clamp(x-float(i),0.,1.));
}
uniform vec4 uSourceMap;
uniform int uScene;
uniform vec3 uInk, uHighlight;
uniform vec4 uBackground;
uniform float uBrightness, uContrast, uGamma, uInvert, uVignette, uSourceColor;
uniform float uRefraction, uGlow, uTime, uDrift, uFluidOn, uLod, uSaturation, uBackdrop, uShade, uHighlightAuto, uFluidMode;
uniform vec2 uFluidTexel;
uniform int uHoverMode;
uniform vec3 uLight;
uniform vec3 uTrail[12];
uniform float uLightRadius, uLightGain, uClock, uFlicker, uTrailAmount;
uniform sampler2D uTrailMap, uScope;
uniform float uScopeMode;
uniform vec2 uLevels;
// A moving source's levels, measured on the GPU (field-measure.ts), when uLevelsFromMap is set.
uniform sampler2D uLevelMap;
uniform float uLevelsFromMap;
// Shape sampling: each cell read in 3 by 5 parts and matched to the glyphs' own ink in those parts (see GlyphFieldOptions.sample).
uniform float uShapeOn, uShapeLod, uShapeTone, uShapeWindow, uShapeGate;
uniform sampler2D uShapes;
uniform int uMark;
uniform float uScale, uClearFeather, uClearShape, uOrder, uClearPointer;
// Text order by rows: each word's first glyph index and length, and how many words there are (0 reads the charset as one stream).
uniform vec2 uWords[8];
uniform float uWordCount;
uniform vec4 uClear;
uniform vec4 uPulse[4];
uniform sampler2D uTapMap;
uniform float uTapOn;
uniform sampler2D uDepthMap;
uniform float uDepthOn;
uniform sampler2D uClearMap;
uniform float uClearMapOn, uClearBend;
uniform vec2 uClearTexel;
uniform float uStoreTone;
layout(location=0) out vec4 outInk;
layout(location=1) out vec4 outUnder;
// The cell's light for bloom: its ink weighted by its tone, empty where the cell is blank. Only kept when bloom is on.
layout(location=2) out vec4 outGlow;
\${ss(e)}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
vec3 generated(vec2 uv,float aspect){
  vec2 p=(uv-.5)*vec2(aspect,1.)*uScale;
  if(uScene==1){
    float t=uTime*.08;
    vec2 q=vec2(fbm(p*1.6+t),fbm(p*1.6-t+3.1));
    return vec3(smoothstep(.28,.86,fbm(p*1.8+q*1.6+vec2(t*.6,-t*.4))));
  }
  if(uScene==2){
    float r=.36,d=length(p),a=uTime*.25;
    vec3 l=normalize(vec3(cos(a)*.8,.55,sin(a)*.6+.6));
    if(d<r){
      vec3 n=normalize(vec3(p.x,-p.y,sqrt(r*r-d*d)));
      float diffuse=max(dot(n,l),0.),rim=pow(1.-n.z,2.5);
      float lon=atan(n.x,n.z)+uTime*.35,lat=asin(clamp(n.y,-1.,1.));
      float bands=.5+.25*sin(lat*14.)+.25*sin(lon*6.);
      return vec3(clamp(diffuse*.85+rim*.5+bands*.12,0.,1.));
    }
    return vec3(exp(-pow((d-r)*9.,2.))*.35);
  }
  if(uScene==4){
    // Drift: a few broad lobes that wander slowly. Built for halftone, where large soft shapes read best.
    float t=uTime*.045;
    vec2 q=p*1.15;
    vec2 w=vec2(fbm(q*.7+vec2(t,-t*.7)),fbm(q*.7+vec2(4.3-t*.8,t+1.7)));
    float n=fbm(q+w*1.3+vec2(t*.4,t*.25));
    return vec3(smoothstep(.36,.74,n));
  }
  if(uScene==5){
    // Swell: three crossing swells, the second bent by the first, so crests roll diagonally instead of pooling.
    float t=uTime;
    float s=sin((dot(p,vec2(.94,.33))/.95-t/9.)*6.2831853);
    float c=sin((dot(p,vec2(.6,-.8))/.58-t/13.)*6.2831853+s*.9);
    float k=sin((dot(p,vec2(-.29,.96))/.36+t/17.)*6.2831853);
    return vec3(smoothstep(.3,.9,.5+.5*(s*.5+c*.35+k*.15)));
  }
  // The kit's background scenes. Each starts a little way in, so a reduced-motion still is already composed.
  float t=uTime+40.,px=uCell.y/uResolution.y*uScale;
  if(uScene==6){
    // Caustics: light focused by a moving water surface. Two layers of warped sine waves drift against each other; each draws
    // smooth filaments along its zero line, about a character wide. Where they cross the light lifts a little, never to a blot.
    float tt=t*.12,a=0.,b=0.;
    for(int l=0;l<2;l++){
      float f=float(l),sc=5.4+f*2.4;
      vec2 q=(l==0?p:mat2(.8,-.6,.6,.8)*p)*sc;
      q+=vec2(sin(q.y*.45+tt*(1.+f*.3)),cos(q.x*.4-tt*(.8+f*.4)))*1.3;
      float v=sin(q.x+1.4*sin(q.y*.7+tt))+sin(q.y*1.1+1.2*sin(q.x*.8-tt*1.3))*.9;
      float wv=max(fwidth(v),1e-4);
      float line=(1.-smoothstep(.2,1.5,abs(v)/wv))*(l==0?.78:.62)+exp(-abs(v)/(wv*5.))*.16;
      if(l==0)a=line;else b=line;
    }
    float pulse=.85+.15*sin(tt*3.+p.x*1.7-p.y*1.1);
    float light=max(a,b)+.3*min(a,b);
    return vec3(clamp(light*light*pulse,0.,.78));
  }
  if(uScene==7){
    // Contour: a slow terrain read as survey lines about a character wide at any size; every fifth is an index line.
    float tt=t*.02;
    vec2 q=p*1.15+vec2(tt,-tt*.6);
    float h=noise(q)*.62+noise(q*2.07+3.1)*.27+noise(q*4.3-tt+7.)*.11;
    h+=.08*sin(tt*2.+p.x*.8);
    float k=h*13.,w=max(fwidth(k),1e-4),d=abs(fract(k+.5)-.5)/w;
    float major=mod(floor(k+.5),5.)<.5?1.:0.;
    return vec3((1.-smoothstep(.35,1.25-major*.25,d))*mix(.55,1.,major));
  }
  if(uScene==8){
    // Aurora: three curtains at different distances hang from the top. Far ones sit higher and dimmer; the nearest is tallest
    // and brightest. Each folds slowly and is brightest along its lower hem, fading upward. The rays are set per character
    // column, so the curtains read as vertical strokes at any stage size, from a small card to a phone.
    float tt=t*.05,a=0.,cw=uCell.x/uResolution.x;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n),near=f/2.;
      float x=p.x*(1.3-near*.4)+f*3.7;
      float hem=-.28+near*.3+.16*sin(x*1.3+tt*(.9+f*.25)+f*2.)+.045*sin(x*3.4-tt*1.5+f);
      float d=hem-p.y;
      float body=d>0.?exp(-d/(.14+near*.26))*(.45+.55*exp(-d/.03)):exp(-d*d/.0002);
      float fold=.5+.5*sin(x*2.1+tt*.9+f*1.7+.7*sin(x*.8-tt*.6));
      float ray=mix(hash(vec2(col,f*7.1)),noise(vec2(col*.18+f*9.,tt*.7+f)),.55);
      float layer=clamp(body*(.1+.9*fold*fold)*(.2+.8*ray)*(.4+near*.6)*4.2,0.,1.);
      a=1.-(1.-a)*(1.-layer);
    }
    return vec3(smoothstep(.12,.9,a));
  }
  if(uScene==9){
    // Ripple: still water. Drops land here and there, each a few rings that widen and fade; the pointer drops its own.
    float tone=0.,g=.72;
    vec2 q=p/g,id=floor(q);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j),h=vec2(hash(c),hash(c+7.3));
      float period=5.+h.x*5.,age=fract(t*.3/period*4.+h.y);
      vec2 at=(c+.2+.6*h)*g;
      float d=length(p-at),r=age*.62;
      float rings=max(0.,cos((d-r)*34.))*exp(-pow((d-r)/.11,2.));
      tone+=rings*pow(1.-age,1.8)*smoothstep(0.,.06,age)*(.7+.3*h.x);
    }
    return vec3(clamp(tone*1.25,0.,1.));
  }
  if(uScene==10){
    // Halo: a slow breathing corona that frames the content, its rays turning seamlessly 360 degrees (no atan seam).
    vec2 r=vec2(min(.46,aspect*.4),min(.34,.36/max(aspect,.01)*.5+.2));
    vec2 e=p/r;
    float d=length(e),tt=t*.07,k=min(r.x,r.y);
    float breathe=1.+.04*sin(tt*3.1);
    vec2 dir=normalize(e+vec2(1e-5,0.));
    float c1=cos(tt),s1=sin(tt),c2=cos(-tt*1.35),s2=sin(-tt*1.35);
    vec2 d1=mat2(c1,-s1,s1,c1)*dir,d2=mat2(c2,-s2,s2,c2)*dir;
    float rays=.5+.5*noise(d1*2.4+vec2(3.1,1.7))*(.6+.4*noise(d2*5.2+vec2(7.3,4.9)));
    float s=(d-breathe)*k;
    float rim=exp(-pow(s/.03,2.));
    float corona=exp(-max(0.,s)/(.1+.08*rays))*smoothstep(-.04,.015,s)*rays*smoothstep(.36,.12,s);
    return vec3(clamp(rim*(.55+.45*rays)+corona*.85,0.,1.));
  }
  if(uScene==11){
    // Interference: two ring grids from slowly orbiting centres. Where they cross, broad moire bands open and close.
    float tt=t*.05;
    vec2 a=vec2(-.3+.12*sin(tt),.07*cos(tt*1.3)),b=vec2(.3+.1*cos(tt*.8),-.06*sin(tt*1.1));
    float f=6.2831853/max(px*4.6,.004);
    float m=cos(length(p-a)*f)+cos(length(p-b)*f);
    return vec3(smoothstep(.7,2.,m));
  }
  if(uScene==12){
    // Mesh: four soft lights on slow Lissajous paths, a gradient mesh written in characters.
    float tt=t*.07,m=0.;
    for(int n=0;n<4;n++){
      float f=float(n)*1.7;
      vec2 c=vec2(.66*sin(tt*(.7+f*.13)+f),.34*cos(tt*(.9-f*.07)+f*1.3));
      float s=.3+.07*sin(tt+f);
      m+=exp(-dot(p-c,p-c)/(s*s))*(.8-float(n)*.1);
    }
    return vec3(smoothstep(.06,1.1,m));
  }
  if(uScene==13){
    // Cascade: streaks fall in three depths. Far ones are frequent, faint, short and slow; near ones rare, long, bright and
    // quick. Each has a bright head and a tail that fades behind it, and a column can carry two streaks at once.
    float tone=0.,cw=uCell.x/uResolution.x,ch=uCell.y/uResolution.y;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n);
      for(int k=0;k<2;k++){
        float seed=f*13.1+float(k)*41.7,h=hash(vec2(col,seed));
        if(h<1.-(.5-f*.15))continue;
        float speed=(.045+f*.07)*(.75+.5*hash(vec2(col,seed+2.)));
        float tail=.12+f*.16,y=fract(t*speed+hash(vec2(col,seed+5.)))*(1.+tail*2.)-tail;
        float d=y-uv.y;
        if(d<0.||d>tail)continue;
        float head=d<ch*1.2?1.:0.;
        tone=max(tone,max(head*(.55+f*.22),pow(1.-d/tail,1.7)*(.28+f*.3)));
      }
    }
    return vec3(clamp(tone,0.,1.));
  }
  if(uScene==14){
    // Constellation: points wander in their own cells; neighbours close enough are linked by fine lines. Each point is a
    // bright core in a soft halo, so it reads at card size as well as full width.
    float g=.23,tt=t*.18;
    vec2 q=p/g,id=floor(q);
    vec2 pts[9];
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j);
      float h=hash(c),k=hash(c+3.7);
      pts[(j+1)*3+i+1]=c+.5+.36*vec2(sin(tt*(.6+h)+h*6.28),cos(tt*(.5+k)+k*6.28));
    }
    float line=0.,star=0.,lw=max(px/g,.02);
    for(int n=0;n<9;n++){
      vec2 e=q-pts[n];
      float d2=dot(e,e),tw=.8+.2*sin(tt*3.+float(n)*1.7);
      star=max(star,max(exp(-d2/(lw*lw*1.6)),.38*exp(-d2/(lw*lw*7.)))*tw);
      for(int m=n+1;m<9;m++){
        vec2 a=pts[n],ba=pts[m]-a;
        float len=length(ba);
        if(len>1.35)continue;
        float hh=clamp(dot(q-a,ba)/dot(ba,ba),0.,1.);
        float d=length(q-a-ba*hh);
        line=max(line,(1.-smoothstep(lw*.3,lw*.75,d))*smoothstep(1.35,.6,len)*.72);
      }
    }
    return vec3(clamp(max(line,star),0.,1.));
  }
  if(uScene==15){
    // Topographic: domain-warped seismic elevation contours + heavier every-4th index isoline.
    float tt=t*.16;
    vec2 q=p*1.22;
    vec2 w=vec2(noise(q*.78+vec2(tt*.45,-tt*.32)+11.7),noise(q*.78+vec2(-tt*.35+7.1,tt*.42+11.7)))*.88;
    float elev=clamp(fbm(q+w)*1.24-.08,0.,1.);
    float band=elev*8.5,wb=max(fwidth(band),1e-4),dLine=abs(fract(band+.5)-.5)/wb;
    float contour=1.-smoothstep(.3,1.35,dLine);
    float idxBand=elev*2.125,wi=max(fwidth(idxBand),1e-4),dIdx=abs(fract(idxBand+.5)-.5)/wi;
    float indexLine=1.-smoothstep(.35,1.45,dIdx);
    float terrace=smoothstep(.26,.92,elev)*.22;
    return vec3(clamp(terrace+contour*.54+indexLine*.42,0.,1.));
  }
  if(uScene==16){
    // Ribbon: sweeping domain-warped silk ribbon folds with luminous crests and clean troughs.
    float tt=t*.22;
    vec2 q=p*1.12;
    vec2 w=vec2(fbm(q*.92+vec2(tt*.35,-tt*.22)+17.3),fbm(q*.92+vec2(-tt*.25+4.8,tt*.31+17.3)));
    float flow=q.x*1.48+q.y*.86+w.x*2.35+w.y*1.65-tt*.62;
    float fold=sin(flow*2.6)*.65+cos((q.x*.92-q.y*1.28+w.y*2.25)*2.2+tt*.48)*.35;
    float body=smoothstep(-.22,.76,fold)*.56;
    float crest=exp(-pow((fold-.62)/.18,2.))*.58;
    return vec3(clamp(body+crest,0.,1.));
  }
  if(uScene==17){
    // Zine: kinetic orbiting concentric ring grids with editorial 45-degree halftone moire.
    float tt=t*.30;
    vec2 ca=vec2(-.24+.16*cos(tt*.42+1.9),-.06+.16*sin(tt*.34+1.9));
    vec2 cb=vec2(.24+.18*sin(tt*.31+3.2),.06+.16*cos(tt*.39+2.5));
    float dA=length(p-ca),dB=length(p-cb);
    float rA=.5+.5*cos(dA*19.-tt*1.5),rB=.5+.5*cos(dB*16.+tt*1.2);
    float moire=abs(rA-rB);
    float carrier=(rA*.55+rB*.45)*.45+moire*.64;
    float c45=.70710678;
    vec2 rp=mat2(c45,-c45,c45,c45)*p;
    float screen=.88+.12*cos(rp.x*36.)*cos(rp.y*36.);
    float env=smoothstep(1.35,.22,min(dA,dB));
    return vec3(clamp(smoothstep(.16,.92,carrier*screen)*(.38+.62*env),0.,1.));
  }
  return vec3(0.);
}
// The source's brightness to the field's tone: levels, contrast and brightness, gamma, invert.
float transfer(float tone){
  vec2 levels=uLevelsFromMap>.5?texelFetch(uLevelMap,ivec2(0),0).rg:uLevels;
  tone=clamp((tone-levels.x)/max(levels.y-levels.x,.01),0.,1.);
  tone=clamp((tone-.5)*uContrast+.5+uBrightness,0.,1.);
  tone=pow(tone,1./uGamma);
  return uInvert>.5?1.-tone:tone;
}
// Hover scope: 1 where the pointer response may act. The map holds the source's soft subject coverage in alpha.
float hoverScope(vec2 uv){
  if(uScopeMode<.5||uScene!=0)return 1.;
  vec2 s=uv*uSourceMap.xy+uSourceMap.zw;
  vec4 scope=texture(uScope,clamp(s,0.,1.));
  // Red set: a source with no subject to key (measured on the GPU), where every scope acts everywhere.
  if(scope.r>.5)return 1.;
  float c=(s.x<0.||s.y<0.||s.x>1.||s.y>1.)?0.:scope.a;
  return uScopeMode<1.5?c:1.-c;
}
vec4 depthAt(vec2 p){
  if(uDepthOn<.5)return vec4(.5,.5,.5,1.);
  vec2 s=p*uSourceMap.xy+uSourceMap.zw;
  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.)return vec4(0.,.5,.5,0.);
  return texture(uDepthMap,clamp(s,0.,1.));
}
void main(){
  vec2 cell=floor(gl_FragCoord.xy);
  vec2 uv=(cell+.5)*uCell/uResolution;
  float aspect=uResolution.x/uResolution.y;
  vec4 dCell=depthAt(uv);
  float depth=dCell.r,subject=dCell.a;
  vec2 dNormXY=dCell.gb*2.-1.;
  vec3 normal=normalize(vec3(dNormXY,sqrt(max(.06,1.-dot(dNormXY,dNormXY)))));
  float hs=hoverScope(uv);
  vec4 fluid=vec4(0.);
  // lift: signed tone change. The solver's flow brightens one side of each eddy and opens the other into gaps.
  float lift=0.,wake=0.,bend=1.,swirl=0.,speed=0.;
  if(uFluidOn>.5){
    vec4 raw=texture(uFluid,vec2(uv.x,1.-uv.y));
    if(uFluidMode>.5){
      vec2 v=raw.xy*uFluidTexel*vec2(aspect,1.)*hs;
      fluid=vec4(v,0.,1.);
      swirl=clamp(dot(v,vec2(.4,.65))*uGlow*.32,-.65,.65);
      speed=clamp(length(v)*uGlow*.055,0.,.38);
      bend=.4;
    } else {
      fluid=decodeFluid(raw);
      fluid.xyz*=hs;
      wake=clamp(fluid.z*uGlow,0.,1.);
      lift=wake*.55;
    }
  }
  vec2 drift=uDrift*.006*vec2(sin(uv.y*5.3+uTime*.6),cos(uv.x*4.1-uTime*.5));
  vec2 sampleAt=uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend+drift;
  float keep=0.;
  if(uClearMapOn>0.){
    // Text-shaped clear map: quiet right behind the content, and the field leans away from its edges so it flows round them.
    keep=texture(uClearMap,uv).r;
    vec2 t=uClearTexel*1.5;
    vec2 g=vec2(texture(uClearMap,uv+vec2(t.x,0.)).r-texture(uClearMap,uv-vec2(t.x,0.)).r,texture(uClearMap,uv+vec2(0.,t.y)).r-texture(uClearMap,uv-vec2(0.,t.y)).r);
    sampleAt+=g*vec2(1./aspect,1.)*uClearBend;
  }
  float spot=0.;
  float ptrPlane=1.;
  if(uDepthOn>.5&&uLight.z>.005){
    vec4 ptrD=depthAt(uLight.xy);
    float dGap=abs(depth-ptrD.r);
    float sGap=abs(subject-ptrD.a);
    ptrPlane=mix(.28,1.,exp(-dGap*3.4)*(.45+.55*(1.-sGap)));
  }
  if(uHoverMode==4||uHoverMode==5){
    vec2 d=(uv-uLight.xy)*vec2(aspect,1.);
    float q2=dot(d,d)/(uLightRadius*uLightRadius*2.2);
    // Loupe: flat-topped zoom with a soft rim. Reveal: a soft spot in the source's colours.
    if(uHoverMode==4) sampleAt-=(uv-uLight.xy)*exp(-q2*q2)*.45*uLight.z*min(1.,uLightGain*1.6)*hs*ptrPlane;
    else spot=exp(-q2*1.6)*uLight.z*min(1.,uLightGain*1.6)*hs*ptrPlane;
  }
  vec3 rgb,glow=vec3(0.);
  float sub[15];float subMean=-1.,subLo=0.,subHi=0.;
  if(uScene==0){
    vec2 s=sampleAt*uSourceMap.xy+uSourceMap.zw;
    bool inside=!(s.x<0.||s.y<0.||s.x>1.||s.y>1.);
    rgb=inside?textureLod(uSource,s,uLod).rgb:vec3(0.);
    if(uShapeOn>.5){
      vec2 cu=uCell/uResolution;
      subMean=0.;subLo=1.;subHi=0.;
      for(int j=0;j<5;j++)for(int i=0;i<3;i++){
        vec2 o=(vec2((float(i)+.5)/3.,(float(j)+.5)/5.)-.5)*cu,ss=(sampleAt+o)*uSourceMap.xy+uSourceMap.zw;
        float v=(ss.x<0.||ss.y<0.||ss.x>1.||ss.y>1.)?transfer(0.):transfer(dot(textureLod(uSource,ss,uShapeLod).rgb,vec3(.2126,.7152,.0722)));
        sub[j*3+i]=v;subMean+=v;subLo=min(subLo,v);subHi=max(subHi,v);
      }
      subMean/=15.;
    }
    if(uBackdrop>0.){
      vec2 b=(uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend*.5)*uSourceMap.xy+uSourceMap.zw;
      glow=(b.x<0.||b.y<0.||b.x>1.||b.y>1.)?vec3(0.):textureLod(uSource,b,uLod+3.).rgb*uBackdrop;
    }
  } else rgb=generated(sampleAt,aspect);
  float tone=transfer(dot(rgb,vec3(.2126,.7152,.0722)));
  // Shape sampling takes its tone from its parts, so the character's ink matches the cell's.
  if(subMean>=0.)tone=subMean;
  float flick=0.,trailFold=0.;
  // Reveal: under the spot the characters take the source's own colour and a little more ink.
  if(spot>0.)lift=spot*.22;
  if(uHoverMode==2){
    // Lantern: a soft light and its fading tail lift the characters they pass. With depth enabled, relights 3D surface normals & depth plane!
    vec2 ap=vec2(aspect,1.),d=(uv-uLight.xy)*ap;
    float r2=uLightRadius*uLightRadius,glowL=uLight.z*exp(-dot(d,d)/r2);
    for(int i=0;i<12;i++){vec2 e=(uv-uTrail[i].xy)*ap;glowL+=uTrail[i].z*exp(-dot(e,e)/(r2*.55));}
    glowL=min(glowL,1.)*hs*ptrPlane;
    float normRelight=1.;
    if(uDepthOn>.5){
      vec3 lDir=normalize(vec3(-d*1.8,.55+(depth-.5)*.45));
      float ndl=max(dot(normal,lDir),0.);
      float fres=pow(1.-clamp(normal.z,0.,1.),1.8)*subject;
      normRelight=.52+.72*ndl+.38*fres;
    }
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=glowL*uLightGain*normRelight*(.7+.6*grain);
    wake=glowL*.4*normRelight;
    // A few letters at the light's rim step up the ramp and back, as if being retyped.
    flick=uFlicker*step(.9,fract(grain*13.7+floor(uClock*7.+grain*5.)*.37))*glowL*(1.-glowL)*4.;
  }
  if(uHoverMode==3){
    // Trail: the studio's ink field, as a 16-bit density. Sparse marks fill in, dense marks open up.
    vec4 ink=texture(uTrailMap,uv);
    float density=(ink.r*65280.+ink.g*255.)/65535.*uTrailAmount;
    float t=clamp(density/.38,0.,1.);
    trailFold=t*t*(3.-2.*t)*hs;
  }
  if(uFluidMode>.5&&uHoverMode==1){
    // Dark ground: any motion lights the characters. Lit ground: the flow lights one side of each eddy and opens the other.
    // A little cell-to-cell grain keeps the lit area a shimmer of letters rather than a solid block.
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=mix(abs(swirl)*.5+speed,swirl+speed*.35,smoothstep(.12,.55,tone))*(.65+.7*grain);
    wake=clamp(lift*1.6,0.,1.);
  }
  // The resting tone, before the pointer's response: a clear zone may quiet the one and keep part of the other.
  float calm=tone;
  tone=clamp(tone+lift,0.,1.);
  tone+=(1.-2.*tone)*trailFold;
  float hoverWake=clamp(max(wake,max(0.,tone-calm)),0.,1.);
  // Pulses: rings sent by the interface (field.pulse()), or 3D geodesic depth-plane shockwaves when depth is active!
  for(int i=0;i<4;i++){
    if(uPulse[i].w<=0.)continue;
    vec2 pVec=(uv-uPulse[i].xy)*vec2(aspect,1.);
    float dist2d=length(pVec);
    float dist=dist2d;
    float crestBoost=1.;
    if(uDepthOn>.5){
      vec4 pD=depthAt(uPulse[i].xy);
      // True 3D geodesic relief distance: hugs clicked subject & depth plane FIRST before spilling across depth cliffs!
      dist=dist2d*.46+abs(depth-pD.r)*1.42+abs(subject-pD.a)*.68;
      vec3 pDir=normalize(vec3(-pVec*1.6,.52+(depth-pD.r)*.5));
      float ndl=max(dot(normal,pDir),0.);
      float fres=pow(1.-clamp(normal.z,0.,1.),1.8)*subject;
      crestBoost=.65+.55*ndl+.45*fres;
    }
    float front=uPulse[i].z*.95;
    float ring=exp(-pow((dist-front)/(uDepthOn>.5?.085:.1),2.))*uPulse[i].w*exp(-uPulse[i].z*.85)*crestBoost;
    tone=clamp(tone+ring*.85,0.,1.);
  }
  if(uTapOn>0.){
    // A surface tap: a signed lift (16 bits) and a glint, worked out on the CPU over the photo's own medium.
    vec4 tap=texture(uTapMap,uv);
    float lift=(tap.r*65280.+tap.g*255.)/65535.*2.-1.;
    tone=clamp(tone+(lift*1.25+tap.b)*uTapOn,0.,1.);
  }
  float rawTone=tone;
  tone*=1.-uVignette*smoothstep(.35,1.05,length((uv-.5)*vec2(min(aspect,1.8),1.)*2.));
  if(uClearMapOn>0.)tone*=1.-uClearMapOn*smoothstep(0.,1.,keep);
  if(uClear.z>0.){
    // Clear zone: the field fades out around content so text above it stays readable.
    vec2 half_=uClear.zw*.5*vec2(aspect,1.),q=(uv-uClear.xy-uClear.zw*.5)*vec2(aspect,1.);
    float dz;
    if(uClearShape>.5){vec2 e=abs(q)-half_;dz=length(max(e,0.))+min(max(e.x,e.y),0.);}
    else dz=(length(q/max(half_,vec2(1e-4)))-1.)*min(half_.x,half_.y);
    float keepZone=smoothstep(0.,uClearFeather,dz);
    tone=calm*keepZone+(tone-calm)*mix(keepZone,1.,uClearPointer);
  }
  // Blend: a shade between two characters takes the upper one in the share of cells a 4x4 Bayer pattern gives it.
  float level=tone*(uCount-1.),upper=fract(level)>=.5?1.:0.;
  if(uBlend>.5&&tone>.02&&tone<.98){
    ivec2 q=ivec2(mod(gl_FragCoord.xy,4.));
    upper=fract(level)>(BAYER[q.y*4+q.x]+.5)/16.?1.:0.;
  }
  if(subMean>=0.&&uOrder<.5&&tone>.008){
    // Shape: among the characters near the cell's tone, the one whose ink in each part best matches the cell's parts after the
    // hovers' lift. Each glyph's ink is scaled to its place on the ramp, so shape decides among glyphs and the ramp keeps the tone.
    float n=uCount-1.,d=tone-subMean,best=1e9,c0=floor(tone*n+.5);
    upper=0.;
    level=c0;
    // A cell without an edge in it keeps the character its tone gives: shape only decides where there is shape to follow.
    if(subHi-subLo>=uShapeGate){
      float subP[15], peakC=1e-4;
      for(int i=0;i<15;i++){float v=clamp(sub[i]+d,0.,1.);subP[i]=v;peakC=max(peakC,v);}
      for(int i=0;i<15;i++)subP[i]=pow(subP[i]/peakC,1.4);
      for(int k=-6;k<=6;k++){
        float g=c0+float(k);
        if(abs(float(k))>uShapeWindow||g<1.||g>n)continue;
        float r=g/n,invPeak=1./max(texelFetch(uShapes,ivec2(15,int(g)),0).r,.004),e=0.;
        for(int i=0;i<15;i++){float q=subP[i]-texelFetch(uShapes,ivec2(i,int(g)),0).r*invPeak;e+=q*q;}
        e=e/15.+uShapeTone*(tone-r)*(tone-r);
        if(e<best){best=e;level=g;}
      }
    }
  }
  float index=min(uCount-1.,floor(level)+upper+(flick>.5&&tone>.02?1.:0.));
  if(uOrder>1.5){
    // Scatter order: each cell keeps one character picked from the charset by a hash of its place, and the tone sets how
    // strongly it shows rather than which character it is, so a field of letters brightens and fades like a lit screen.
    index=tone>.008?1.+min(uCount-2.,floor(hash(cell*.731+vec2(19.17,3.71))*(uCount-1.))):0.;
  } else if(uOrder>.5){
    // Text order: the charset after its blank is read in sequence along each row, each row a few letters on, so words stay
    // legible. Every letter is there; the tone sets how strongly it shows, so the words fade out toward the field's quiet edges.
    float n=max(1.,uCount-1.);
    index=tone>.015?1.+mod(cell.x+cell.y*(floor(n*.38)+1.),n):0.;
    if(uWordCount>.5&&tone>.015){
      // One word a row, repeated with a space between, rows taking the words in turn and each a few letters along.
      int k=int(mod(cell.y,uWordCount));
      vec2 word=uWords[0];
      for(int i=1;i<8;i++)if(i==k)word=uWords[i];
      float at=mod(cell.x+cell.y*3.,word.y+1.);
      index=at<word.y?word.x+at:0.;
    }
  }
  vec3 hue=rgb/max(max(rgb.r,rgb.g),max(rgb.b,.03));
  hue=mix(vec3(dot(hue,vec3(.2126,.7152,.0722))),hue,uSaturation);
  vec3 base=uRampCount>1.5?rampAt(tone):uInk;
  vec3 ink=mix(base*mix(1.,.3+.7*tone,uRampCount>1.5?0.:uShade),clamp(hue*(.38+.62*tone),0.,1.),uSourceColor);
  // Scatter, text and inlay carry the tone in the ink's strength, which the pixel pass reads back as opacity or tile shade.
  if(uOrder>1.5||(uOrder>.5&&uMark==0)||uMark==17)ink=mix(base,hue,uSourceColor)*tone;
  vec3 lifted=uHighlightAuto>.5?ink/max(max(ink.r,ink.g),max(ink.b,.06)):uHighlight;
  ink=mix(ink,lifted,wake*.7);
  if(spot>0.)ink=mix(ink,clamp(rgb/max(max(rgb.r,rgb.g),max(rgb.b,.08))*(.45+.55*tone),0.,1.),spot);
  float underAlpha=max(uBackground.a,min(1.,max(glow.r,max(glow.g,glow.b))));
  vec3 under=min(uBackground.rgb*uBackground.a+glow,vec3(underAlpha));
  // Glyphs keep their atlas index, exact in 8 bits; the other marks keep the tone, and empty where the charset is blank.
  outInk=vec4(ink,uMark==0||uMark==17?index/255.:uMark==1?(tone>.003?tone:0.):index>0.?max(tone,1./255.):0.);
  outUnder=uStoreTone>.5?vec4(tone,rawTone,hoverWake,1.):vec4(under,underAlpha);
  // Highlights carry most of the light, as a lens blooms: the tone squared, so mid tones glow a little and shadows not at all.
  float lit=outInk.a>0.?tone*tone:0.;
  outGlow=vec4(ink*lit,lit);
}\`,ha=(e,t=[])=>{let r=Wi(e),o=rs(t);if(!o)return r;let s=(c,n,u,f=!1)=>{let d=c.indexOf(n);if(d<0||c.indexOf(n,d+1)>=0)throw new Error(\`The cell pass lost its effect anchor: \${n}\`);return f?c.slice(0,d)+u+c.slice(d):c.slice(0,d+n.length)+u+c.slice(d+n.length)},i=s(r,"void main(){",\`\${o.declarations}
\`,!0);return i=s(i,"float aspect=uResolution.x/uResolution.y;",\`
  vec2 pointer=uFxPointer.xy;float pointerOn=uFxPointer.z,motion=uFxPointer.w,time=uFxTime;
  vec2 cellUv=uCell/uResolution,velocity=uFxMotion.xy;float pointerSpeed=length(velocity),pressed=uFxMotion.z;int tapCount=int(uFxMotion.w+.5);
  vec3 fxInk=vec3(0.);float fxInkAmount=0.,fxGlyph=0.;\`),i=s(i,\`+drift;
\`,\`\${o.displace}
\`),i=s(i,"  tone*=1.-uVignette*",\`\${o.shade}
  tone=clamp(tone,0.,1.);
\`,!0),i=s(i,"+(flick>.5&&tone>.02?1.:0.));",\`
  if(tone>.008)index=clamp(index+floor(fxGlyph+.5),tone>.008?1.:0.,uCount-1.);\`),i=s(i,"ink=mix(ink,lifted,wake*.7);",\`
  ink=mix(ink,clamp(fxInk,0.,1.),clamp(fxInkAmount,0.,1.));\`),i},Vi=\`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uAtlas, uCells, uUnder;
uniform vec2 uResolution, uCell, uPitch;
uniform float uColumns, uDotScale, uSourceColor;
uniform vec2 uDir;
uniform int uMark;
uniform int uSurface;
uniform vec2 uSurfaceInfo;
// Inlay accents: share of tiles, letter shuffle span, a seed that steps a few times a second, charset length.
uniform vec4 uInlay;
// Line marks: pitch in cell heights, weight, the share of cells that sparkle.
uniform vec4 uLine;
uniform vec4 uFade;
// Finishing passes: bloom amount and radius in cells, scanlines, grain; chromatic split, curvature, time, rows per scanline pair.
uniform vec4 uPost, uPost2;
// Vignette, glitch, dust, tint amount; the tint's colour and blend (0 colour, 1 multiply, 2 screen, 3 overlay).
uniform vec4 uPost3, uTint;
uniform sampler2D uGlow, uBlueNoise;
out vec4 outColor;
// Exact 64-level 8x8 ordered Bayer threshold (bit-interleave recurrence, zero texture overhead) and Jimenez Interleaved Gradient Noise (pattern-free blue-noise spectrum).
float bayer8(ivec2 p){
  int x=p.x&7,y=p.y&7;
  int q0=(((x&1)^(y&1))<<1)|(y&1);
  int q1=((((x>>1)&1)^((y>>1)&1))<<1)|((y>>1)&1);
  int q2=((((x>>2)&1)^((y>>2)&1))<<1)|((y>>2)&1);
  return (float((q0<<4)|(q1<<2)|q2)+.5)/64.;
}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
uint pcg(uint v){
  uint s=v*747796405u+2891336453u;
  uint w=((s>>((s>>28u)+4u))^s)*277803737u;
  return (w>>22u)^w;
}
float randU(uvec2 p,uint seed){return float(pcg(p.x^pcg(p.y^pcg(seed))))*(1./4294967295.);}
// 24fps monochrome silver-halide film grain at native Retina + CSS pixels (matches thermal camera darkroom craft).
vec3 surfThermalGrain(vec3 col,vec2 fc,float dpr,float timeSec,float strength){
  uvec2 px=uvec2(fc),cssPx=uvec2(fc/max(1.,dpr));
  uint fr=uint(floor(timeSec*24.))+29u;
  float fine=(randU(px,fr)+randU(px,fr+1013u))-1.;
  float tooth=(randU(cssPx,fr+2027u)+randU(cssPx,fr+3041u))-1.;
  float mono=fine*.58+tooth*.42;
  return clamp(col+vec3(mono*strength),0.,1.);
}
uniform vec3 uRamp[6];
uniform float uRampCount;
// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.
vec3 rampAt(float t){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  vec3 a=uRamp[0],b=uRamp[1];
  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}
  return mix(a,b,clamp(x-float(i),0.,1.));
}
vec3 rampQuant(float t,float th){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  int pick=fract(x)>th?min(int(uRampCount)-1,i+1):i;
  vec3 col=uRamp[0];
  for(int k=1;k<6;k++)if(k==pick)col=uRamp[k];
  return col;
}
// The Studio's print defaults: roughness .35, seed 7, registration .2 and its coral second ink. The screen angle is uDir (-35deg).
const float ROUGH=.35,SEED=7.;
const vec3 SECOND=vec3(.925,.404,.322);
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/*__SURFACE_DECLS__*/
// Coverage of a signed distance given in device pixels.
float cover(float d){return clamp(.5-d,0.,1.);}
float box(vec2 p,vec2 lo,vec2 hi){vec2 a=clamp(p-lo,0.,1.)*clamp(hi-p,0.,1.);return a.x*a.y;}
float disc(vec2 p,vec2 c,float r){return r>.05?cover(length(p-c)-r):0.;}
float ellipse(vec2 p,vec2 c,vec2 r,float a){vec2 d=p-c;d=vec2(cos(a)*d.x+sin(a)*d.y,-sin(a)*d.x+cos(a)*d.y);float k=length(d/r);return cover((k-1.)*min(r.x,r.y));}
// World-anchored parallel cuts across direction d: period and width in cell heights, so lines run on from cell to cell.
float cuts(vec2 w,vec2 d,float period,float width,float px){
  if(width<=0.)return 0.;
  float proj=dot(vec2(-d.y,d.x),w);
  return cover((abs(fract(proj/period+.5)-.5)*period-width*.5)*px);
}
// Lays an ink over what is already down, multiplying where they overlap, as transparent inks do on paper.
void lay(inout vec3 rgb,inout float a,vec3 c,float k){
  float next=a+k*(1.-a);
  rgb=next>0.?(rgb*a*(1.-k)+mix(c,rgb*c,a)*k)/next:c;
  a=next;
}
vec4 drawAt(vec2 frag){
  vec2 DIR=uDir;
  // The pitch is the atlas cell, or a fractional one under cellFit 'fill', where each glyph sits centred in its stretched cell.
  vec2 cell=floor(frag/uPitch);
  vec4 ink=texelFetch(uCells,ivec2(cell),0),under=texelFetch(uUnder,ivec2(cell),0);
  vec2 local=frag-cell*uPitch;
  float coverage;
  vec3 rgb=ink.rgb;
  // Scatter and inlay: the cell's strength, read back from its ink, and the ink itself at full strength.
  float strength=1.;
  if(uFade.w>.5){
    float top=max(rgb.r,max(rgb.g,rgb.b));
    strength=uSourceColor>.5?top:clamp(top/max(max(uFade.r,max(uFade.g,uFade.b)),.004),0.,1.);
    rgb=uSourceColor>.5?rgb/max(top,.004):uFade.rgb;
  }
  if(uMark==0||uMark==17){
    float index=floor(ink.a*255.+.5);
    // Inlay shuffle: every tiled cell takes a letter from the upper charset, traded for a neighbour a few times a second, so a
    // tiled body flickers through its letters rather than banding by tone; the tile's shade still carries the tone.
    float hs=hash(cell*.917+uInlay.z*1.37);
    if(uMark==17&&uInlay.y>0.&&index>0.&&(index>=uInlay.w*.62||strength>=.2))index=clamp(max(index,ceil(uInlay.w*.62)+1.)+floor((hs-.5)*(2.*uInlay.y+1.)),ceil(uInlay.w*.62),uInlay.w-1.);
    ivec2 tile=ivec2(int(mod(index,uColumns)),int(floor(index/uColumns)));
    vec2 texel=floor(local-floor((uPitch-uCell)*.5));
    coverage=all(greaterThanEqual(texel,vec2(0.)))&&all(lessThan(texel,uCell))?texelFetch(uAtlas,tile*ivec2(uCell)+ivec2(texel),0).a:0.;
    if(uMark==17){
      // Inlay: a gapped tile in the ink, lighter the denser the cell, with its character set into it in a darker shade. Faint
      // cells keep only the character, so a shape's edge frays into specks; empty cells show a hairline grid.
      vec2 p=local+.5;
      float gap=max(1.,floor(min(uPitch.x,uPitch.y)*.08+.5));
      float plate=index>0.?smoothstep(.2,.32,strength)*box(p,vec2(0.),uPitch-gap):0.;
      // Tile and letter are the ink at two strengths over whatever ground lies below, so the inlay reads on light and dark pages:
      // the tile strengthens with the tone and the letter is cut back toward the ground.
      float face=(.18+.8*smoothstep(.05,.8,strength))*plate;
      // With shuffle on, tiles also vary a little in shade, as worn inlay does.
      if(uInlay.y>0.)face*=.8+.34*hs;
      float speck=coverage*min(1.,strength*6.)*(1.-plate);
      float grid=index>0.?0.:(1.-box(p,vec2(0.),uPitch-1.))*.035;
      float a=mix(face,face*.22,coverage*plate)+speck;
      // Accents: a few lit tiles carry a coloured letter, a tinted tile or a white glint, picked afresh with the seed.
      float ha=hash(cell*1.31+uInlay.z*.71+vec2(7.3,1.9));
      if(plate>0.&&ha<uInlay.x){
        float pick=hash(cell+uInlay.z*2.11+vec2(3.1,8.7));
        vec3 hue=pick<.16?vec3(.86,.27,.27):pick<.3?vec3(.92,.55,.2):pick<.42?vec3(.9,.78,.25):pick<.58?vec3(.35,.72,.38):pick<.72?vec3(.3,.72,.8):pick<.84?vec3(.32,.42,.92):vec3(.66,.42,.86);
        float kind=ha/uInlay.x;
        if(kind<.55){float k=coverage*plate;rgb=mix(rgb,hue,k);a=mix(a,1.,k);}
        else if(kind<.88){rgb=mix(rgb,hue,.55);}
        else{float k=coverage*plate;rgb=mix(rgb,vec3(1.),1.-k);a=mix(max(a,.96),face*.3,k);}
      }
      coverage=a>0.?a:grid;
    } else coverage*=strength;
  } else if(uMark==1){
    // Halftone: dot area follows tone, so midtones read true; edges are antialiased to one device pixel.
    float r=sqrt(ink.a)*min(uPitch.x,uPitch.y)*.5*uDotScale;
    coverage=ink.a>.003?clamp(r-length(local-uPitch*.5)+.5,0.,1.):0.;
  } else if(ink.a<=0.){
    coverage=0.;
  } else {
    float tone=ink.a,side=min(uPitch.x,uPitch.y);
    vec2 q=local/uPitch,c=uPitch*.5,p=local+.5;
    // Tiles fade with the tone in one ink, as the Studio's do; in source colour the colour already carries it.
    float fade=uSourceColor>.5?1.:tone,gap=max(.5,uPitch.x*.06),grain=hash(cell+SEED);
    vec2 w=(cell+q)*uPitch/uPitch.y;
    if(uMark==2)coverage=fade;
    else if(uMark==3)coverage=box(p,vec2(0.),uPitch-gap)*fade;
    else if(uMark==4){
      // Lego: a gapped brick, lit from above, with a raised stud ringed by its shadow.
      coverage=box(p,vec2(0.),uPitch-gap)*fade;
      rgb*=1.06-.14*q.y;
      float r=side*.28,d=length(local-c)-r,lit=clamp(dot(c-local,vec2(.6,.8))/r,-1.,1.);
      rgb=mix(rgb,mix(rgb,vec3(1.),.2+.12*lit),cover(d));
      rgb=mix(rgb,rgb*.72,cover(abs(d)-max(.5,side*.04)));
    } else if(uMark==5){
      // Voxel: an isometric cube; top, left and right faces at full, .72 and .42 strength.
      float h=.5*abs(q.x-.5);
      coverage=cover(-min(q.y-h,1.-h-q.y)*uPitch.y)*cover(-min(q.x,1.-q.x)*uPitch.x);
      coverage*=mix(q.x<.5?.72:.42,1.,cover((q.y-(.5-h))*uPitch.y))*fade;
    } else if(uMark==6){
      // Disco: a gapped mirror tile, its upper facet catching light and its lower in shade.
      coverage=box(p,vec2(0.),uPitch-gap)*fade;
      rgb=q.y<.35?mix(rgb,vec3(1.),.1+grain*.25):q.y>.65?rgb*.75:rgb;
    } else if(uMark==18){
      // Tick: a printed glow. A smooth wash carries the light; over it every cell holds one short upright tick whose strength
      // steps through four levels by a 64-level 8x8 ordered Bayer threshold, so mid tones read as a silky printed screen that melts into the core.
      float th=bayer8(ivec2(cell));
      float tw=max(1.,floor(uPitch.x*.28+.5)),tl=max(2.,floor(uPitch.y*.46+.5));
      vec2 lo=floor(c-vec2(tw,tl)*.5);
      float bar=box(p,lo,lo+vec2(tw,tl));
      float lvl=clamp(floor(tone*4.+th)/4.,0.,1.);
      float melt=1.-smoothstep(.7,.96,tone);
      float at=bar*melt*(.42+.58*lvl);
      bool ramped=uRampCount>1.5&&uSourceColor<.5;
      float aw=ramped?pow(smoothstep(.08,.88,tone),1.4):tone*tone*.92;
      vec3 W=ramped?rampAt(tone):rgb,T=ramped?rampAt(min(1.,lvl+.38)):rgb;
      float a=at+aw*(1.-at);
      rgb=a>0.?(T*at+W*aw*(1.-at))/a:W;
      coverage=a;
    } else if(uMark==19){
      // Bayer: one gapped square a cell, on or off by a 64-level 8x8 ordered threshold at two strengths, so a picture steps smoothly
      // through empty, half and full squares in the brand's tones without coarse 4x4 grid blocks.
      float th=bayer8(ivec2(cell)),g=max(1.,floor(min(uPitch.x,uPitch.y)*(1.-uDotScale)+.5));
      float lvl=tone>.5+th*.5?1.:tone>th*.5?.5:0.;
      // An empty cell keeps a small faint square, so the ground reads as a dot grid that the picture fills.
      vec2 d=floor(c-max(1.,floor(min(uPitch.x,uPitch.y)*.3))*.5);
      coverage=lvl>0.?box(p,vec2(0.),uPitch-g)*lvl:box(p,d,d+max(1.,floor(min(uPitch.x,uPitch.y)*.3)))*.35;
    } else if(uMark==20){
      // Blue noise: GPU-baked 128x128 isotropic toroidal Void-and-Cluster + radial FFT blue-noise threshold (zero 4K tiling or crosshatch).
      float th=texelFetch(uBlueNoise,ivec2(cell)&127,0).r;
      float g=uDotScale>=.98?0.:max(1.,floor(min(uPitch.x,uPitch.y)*(1.-uDotScale)+.5));
      coverage=tone>th?(g>0.?box(p,vec2(0.),uPitch-g):1.):0.;
    } else if(uMark==7){
      // Dither: a fine 64-level 8x8 Bayer screen at about five dots a cell, lit where the cell's tone passes the threshold.
      ivec2 b=ivec2(floor(frag/max(1.,floor(side/5.))));
      coverage=tone>bayer8(b)?1.:0.;
    } else if(uMark==8){
      // Hex: a flat-topped hexagon filling the cell.
      vec2 h=abs((local-c)/(uPitch*.49));
      coverage=cover(max(h.y-.866,h.x*.866+h.y*.5-.866)*side*.49)*fade;
    } else if(uMark==9){
      // LED: a round lamp with a soft halo and a specular glint, separated by an unlit matrix.
      float r=side*.39,d=length(local-c);
      coverage=max(cover(d-r),.3*exp(-pow(max(0.,d-r)/(side*.12),2.)))*fade;
      rgb=mix(rgb,vec3(1.),.35*disc(local,uPitch*vec2(.43,.4),side*.11));
    } else if(uMark==10){
      // CMYK: the cell's hue separated into offset cyan, magenta and yellow dots, each sized by its share of the tone. The
      // key screen carries the neutral share in the ink's own lightness, since a light ink on a dark page has no black.
      float top=max(rgb.r,max(rgb.g,rgb.b)),low=min(rgb.r,min(rgb.g,rgb.b));
      vec3 cmy=(top-rgb)/max(top,.001);
      float a=0.;vec3 col=vec3(1.);
      lay(col,a,vec3(top),disc(local,c,side*.48*sqrt(tone*low/max(top,.001))));
      lay(col,a,vec3(0.,1.,1.),disc(local,uPitch*vec2(.36,.36),side*.48*sqrt(tone*cmy.x)));
      lay(col,a,vec3(1.,0.,1.),disc(local,uPitch*vec2(.64,.36),side*.48*sqrt(tone*cmy.y)));
      lay(col,a,vec3(1.,1.,0.),disc(local,uPitch*vec2(.5,.66),side*.48*sqrt(tone*cmy.z)));
      rgb=col;coverage=a;
    } else if(uMark==11||uMark==16){
      // Stipple and pointillism: four jittered marks a cell, their size following the tone.
      coverage=0.;vec3 col=rgb;
      for(int m=0;m<4;m++){
        vec2 o=vec2(float(m%2),float(m/2));
        float j=hash(cell*2.+o+SEED),jy=hash(cell+o*11.+SEED+1.);
        vec2 at=((o+.5)/2.+(vec2(j,jy)-.5)*ROUGH*.28)*uPitch;
        float r=min(min(min(at.x,uPitch.x-at.x),min(at.y,uPitch.y-at.y)),side*min(.245,.21*sqrt(tone)*(1.-ROUGH*j*.35)));
        float k=uMark==11?disc(local,at,r):ellipse(local,at,vec2(r,r*.64),j*3.14159);
        if(uMark==16&&k>coverage)col=uSourceColor>.5?clamp(rgb+(j-.5)*ROUGH*.25*vec3(1.,-.4,-1.),0.,1.):rgb*(1.+(j-.5)*ROUGH*.5);
        coverage=max(coverage,k);
      }
      rgb=col;
    } else if(uMark==12||uMark==13){
      // Engraving and crosshatch: parallel cuts whose weight follows the tone; crossings join only in the darker tones.
      float cv=tone*(1.-ROUGH*grain*.3),px=uPitch.y,P=uLine.x,W=uLine.y*.72*P;
      coverage=cuts(w,DIR,P,min(.94*P,W*cv),px);
      if(uMark==13){
        coverage=max(coverage,cuts(w,vec2(-DIR.y,DIR.x),P,min(.94*P,W*max(0.,cv*1.5-.3)),px)*step(.2,cv));
        coverage=max(coverage,cuts(w,normalize(DIR+vec2(-DIR.y,DIR.x)),P,min(.94*P,W*max(0.,cv*2.-1.2)),px)*step(.6,cv));
      }
      // Sparkle: now and then a lit cell catches a small bright square, picked afresh a few times a second.
      if(uLine.z>0.&&tone>.2&&hash(cell*1.7+uInlay.z*.53)<uLine.z){float sq=max(1.,floor(side*.3+.5));vec2 lo=floor(c-sq*.5);float k=box(p,lo,lo+sq);coverage=max(coverage,k);rgb=mix(rgb,vec3(1.),k*.6);}
    } else if(uMark==14){
      // Woodblock: broad carved bands in five stepped weights, their edges wavering along the grain.
      float cv=ceil(tone*(1.-ROUGH*grain*.3)*5.)/5.,width=min(.94,.72*cv);
      float proj=dot(vec2(-DIR.y,DIR.x),w),line=floor(proj+.5),along=dot(DIR,w);
      float cut=sin(along*5.3+line*1.9+SEED)*.5+sin(along*13.1+line)*.25;
      coverage=cover((abs(proj-line)-width*.5*(1.+ROUGH*cut*.5))*uPitch.y);
    } else if(uMark==15){
      // Risograph: two offset screens, the main ink and the coral second ink, misregistered along the screen angle.
      float split=uSourceColor>.5?clamp(.5+(rgb.r-rgb.b)*.5,0.,1.):.5,r=side*min(.48,.44*sqrt(tone));
      float a=0.;vec3 col=rgb;
      lay(col,a,rgb,disc(local,c,r*sqrt(.35+(1.-split)*.65)));
      lay(col,a,SECOND,disc(local,c+DIR*.2*.38*side,r*sqrt(.3+split*.7)*(1.-ROUGH*hash(cell+SEED+13.)*.3)));
      rgb=col;coverage=a;
    } else coverage=0.;
  }
  if(uSurface>0)return vec4(rgb,coverage);
  return vec4(rgb*coverage+under.rgb*(1.-coverage),coverage+under.a*(1.-coverage));
}
void main(){
  vec2 frag=vec2(gl_FragCoord.x,uResolution.y-gl_FragCoord.y);
  if(uPost2.y>0.){
    // Curvature: the picture bows outward as on a tube, normalised so its corners stay near the frame; outside it is empty.
    vec2 q=frag/uResolution-.5;
    float k=uPost2.y*.5;
    q=q*(1.+k*dot(q,q)*vec2(1.,1.))/(1.+k*.5);
    frag=(q+.5)*uResolution;
    if(frag.x<0.||frag.y<0.||frag.x>=uResolution.x||frag.y>=uResolution.y){outColor=vec4(0.);return;}
  }
  // Glitch: a few bands of rows slip sideways, new ones a few times a second, each with its colour split apart.
  float slip=0.;
  if(uPost3.y>0.){
    float band=floor(frag.y/(uPitch.y*1.5)),step=floor(uPost2.z*6.);
    if(hash(vec2(band,step))>1.-uPost3.y*.3)slip=(hash(vec2(band,step+3.))-.5)*uResolution.x*.1*uPost3.y;
    frag.x=clamp(frag.x+slip,0.,uResolution.x-1.);
  }
  vec4 c=(uSurface<=2||uSurface>=7)?drawAt(frag):vec4(0.);
  /*__SURFACE_BODY__*/
  if(slip!=0.){
    vec2 o=vec2(max(2.,abs(slip)*.15),0.);
    vec4 r=drawAt(clamp(frag+o,vec2(0.),uResolution-1.)),b=drawAt(clamp(frag-o,vec2(0.),uResolution-1.));
    c=vec4(r.r,c.g,b.b,max(c.a,max(r.a,b.a)));
  }
  if(uPost2.x>0.){
    // Chromatic split: red and blue drawn a little apart, more toward the edges.
    vec2 q=frag/uResolution-.5,d=q*dot(q,q)*uPost2.x*uResolution.y*.08+normalize(q+1e-5)*uPost2.x*1.5;
    vec4 r=drawAt(clamp(frag+d,vec2(0.),uResolution-1.)),b=drawAt(clamp(frag-d,vec2(0.),uResolution-1.));
    c=vec4(r.r,c.g,b.b,max(c.a,max(r.a,b.a)));
  }
  if(uPost.x>0.){
    // Bloom: the cells' light, blurred through its mip chain at two radii, laid over in screen-like fashion.
    vec2 uv=frag/uPitch/vec2(textureSize(uGlow,0));
    float l=log2(max(uPost.y,.5));
    vec3 g=textureLod(uGlow,uv,l).rgb*.55+textureLod(uGlow,uv,l+1.5).rgb*.45;
    vec3 add=g*uPost.x;
    c.rgb=c.rgb+add*(1.-c.rgb*.5);
    c.a=max(c.a,min(1.,max(add.r,max(add.g,add.b))));
  }
  if(uPost.z>0.){
    // Scanlines: two thin dark bands a text row, as on a tube.
    float s=.5-.5*cos(frag.y*6.2831853*uPost2.w/uPitch.y);
    c.rgb*=1.-uPost.z*.45*s;
  }
  if(uPost.w>0.){
    // Film grain, new each frame, in the drawn light only so a transparent ground stays clear.
    float n=hash(floor(frag)+fract(uPost2.z*7.13)*vec2(91.7,37.3))-.5;
    c.rgb=clamp(c.rgb+n*uPost.w*.22*c.a,0.,1.);
  }
  if(uPost3.w>0.&&c.a>0.){
    // Tint, on the colour before its alpha: 'color' keeps each character's lightness and takes the tint's hue.
    vec3 rgb=c.rgb/c.a,t=uTint.rgb,m;
    float lum=dot(rgb,vec3(.299,.587,.114));
    if(uTint.w<.5)m=clamp(t+(lum-dot(t,vec3(.299,.587,.114))),0.,1.);
    else if(uTint.w<1.5)m=rgb*t;
    else if(uTint.w<2.5)m=1.-(1.-rgb)*(1.-t);
    else m=mix(2.*rgb*t,1.-2.*(1.-rgb)*(1.-t),step(.5,rgb));
    c.rgb=mix(rgb,m,uPost3.w)*c.a;
  }
  if(uPost3.z>0.){
    // Film dust: sparse specks and short hairs of the ink, drifting to new places twice a second.
    vec2 g=floor(frag/max(2.,uPitch.y*.2));float tt=floor(uPost2.z*2.);
    float speck=step(1.-uPost3.z*.004,hash(g+tt*vec2(17.,29.)));
    vec2 h=floor(frag/vec2(max(2.,uPitch.y*.15),uPitch.y*3.));
    float hair=step(1.-uPost3.z*.0015,hash(h+tt*vec2(5.,11.)+3.))*step(abs(fract(frag.x/max(2.,uPitch.y*.15))-.5),.18);
    float k=max(speck,hair)*.7;
    c=vec4(c.rgb+uFade.rgb*k*(1.-c.a),c.a+k*(1.-c.a));
  }
  if(uPost3.x>0.){
    // Vignette: the drawn layer fades toward the edges, so it works over a light page and a dark one alike.
    vec2 q=frag/uResolution-.5;
    c*=1.-uPost3.x*smoothstep(.18,.72,length(q*vec2(uResolution.x/uResolution.y,1.)*.75));
  }
  outColor=c;
}\`,Ji=\`
uniform sampler2D uSurfSource;
uniform vec4 uSurfSourceMap;
uniform int uSurfScene;
uniform float uSurfScale;
uniform vec4 uSurfClear, uSurfClearInfo;
uniform vec4 uSurfPulse[4];
float sNoise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float sFbm(vec2 p){float v=0.,a=.5;mat2 rot=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*sNoise(p);p=rot*p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
// Exact 4-tap hardware-bilinear cubic B-spline filter (C2 smooth, strictly non-negative weights -> zero ringing or stair-stepping).
vec4 sampleSurfCubic(sampler2D tex,vec2 uv){
  vec2 sz=vec2(textureSize(tex,0));
  vec2 p=uv*sz-.5,f=fract(p),i=p-f,f2=f*f,f3=f2*f;
  vec2 w0=(1./6.)*(-f3+3.*f2-3.*f+1.);
  vec2 w1=(1./6.)*(3.*f3-6.*f2+4.);
  vec2 w2=(1./6.)*(-3.*f3+3.*f2+3.*f+1.);
  vec2 w3=(1./6.)*f3;
  vec2 s0=w0+w1,s1=w2+w3;
  vec2 t0=clamp((i-.5+w1/s0)/sz,vec2(.5)/sz,vec2(1.)-.5/sz);
  vec2 t1=clamp((i+1.5+w3/s1)/sz,vec2(.5)/sz,vec2(1.)-.5/sz);
  return (textureLod(tex,vec2(t0.x,t0.y),0.)*s0.x+textureLod(tex,vec2(t1.x,t0.y),0.)*s1.x)*s0.y
       +(textureLod(tex,vec2(t0.x,t1.y),0.)*s0.x+textureLod(tex,vec2(t1.x,t1.y),0.)*s1.x)*s1.y;
}
// Smooth 3x3 B-spline hover wake read from uUnder.b (captures Lantern, Fluid, Trail, and custom hover effects cleanly).
float sampleSurfWake(vec2 frag){
  ivec2 sz=textureSize(uUnder,0);
  vec2 p=frag/uPitch-.5,i=floor(p),f=fract(p);
  vec2 w0=(1.-f)*(1.-f)*.5,w1=.5+f-f*f,w2=f*f*.5;
  float sum=0.;
  for(int dy=-1;dy<=1;dy++){
    float wy=dy==-1?w0.y:dy==0?w1.y:w2.y;
    for(int dx=-1;dx<=1;dx++){
      float wx=dx==-1?w0.x:dx==0?w1.x:w2.x;
      ivec2 cc=clamp(ivec2(i)+ivec2(dx,dy),ivec2(0),sz-1);
      sum+=texelFetch(uUnder,cc,0).b*(wx*wy);
    }
  }
  return clamp(sum,0.,1.);
}
float generatedSurf(vec2 uv,float aspect){
  vec2 p=(uv-.5)*vec2(aspect,1.)*uSurfScale;
  float uTime=uSurfaceInfo.x;
  float t=uTime+40.,px=uPitch.y/max(1.,uResolution.y)*uSurfScale;
  float fwScale=max(1.,uPitch.y*.32);
  if(uSurfScene==1){
    float tt=uTime*.08;
    vec2 q=vec2(sFbm(p*1.6+tt),sFbm(p*1.6-tt+3.1));
    return smoothstep(.24,.84,sFbm(p*1.8+q*1.6+vec2(tt*.6,-tt*.4)));
  }
  if(uSurfScene==2){
    float r=.36,d=length(p),a=uTime*.25;
    vec3 l=normalize(vec3(cos(a)*.8,.55,sin(a)*.6+.6));
    if(d<r){
      vec3 n=normalize(vec3(p.x,-p.y,sqrt(r*r-d*d)));
      float diffuse=max(dot(n,l),0.),rim=pow(1.-n.z,2.5);
      float lon=atan(n.x,n.z)+uTime*.35,lat=asin(clamp(n.y,-1.,1.));
      float bands=.5+.25*sin(lat*14.)+.25*sin(lon*6.);
      return clamp(diffuse*.85+rim*.5+bands*.12,0.,1.);
    }
    return exp(-pow((d-r)*9.,2.))*.42;
  }
  if(uSurfScene==4){
    float tt=uTime*.045;
    vec2 q=p*1.15;
    vec2 w=vec2(sFbm(q*.7+vec2(tt,-tt*.7)),sFbm(q*.7+vec2(4.3-tt*.8,tt+1.7)));
    float n=sFbm(q+w*1.3+vec2(tt*.4,tt*.25));
    return smoothstep(.34,.74,n);
  }
  if(uSurfScene==5){
    float s=sin((dot(p,vec2(.94,.33))/.95-uTime/9.)*6.2831853);
    float c=sin((dot(p,vec2(.6,-.8))/.58-uTime/13.)*6.2831853+s*.9);
    float k=sin((dot(p,vec2(-.29,.96))/.36+uTime/17.)*6.2831853);
    return smoothstep(.26,.90,.5+.5*(s*.5+c*.35+k*.15));
  }
  if(uSurfScene==6){
    float tt=t*.12,a=0.,b=0.;
    for(int l=0;l<2;l++){
      float f=float(l),sc=5.4+f*2.4;
      vec2 q=(l==0?p:mat2(.8,-.6,.6,.8)*p)*sc;
      q+=vec2(sin(q.y*.45+tt*(1.+f*.3)),cos(q.x*.4-tt*(.8+f*.4)))*1.3;
      float v=sin(q.x+1.4*sin(q.y*.7+tt))+sin(q.y*1.1+1.2*sin(q.x*.8-tt*1.3))*.9;
      float wv=max(fwidth(v),1e-4)*fwScale;
      float line=(1.-smoothstep(.25,1.6,abs(v)/wv))*(l==0?.84:.68)+exp(-abs(v)/(wv*3.8))*.34;
      if(l==0)a=line;else b=line;
    }
    float pulse=.88+.12*sin(tt*3.+p.x*1.7-p.y*1.1);
    float light=max(a,b)+.34*min(a,b);
    return clamp(pow(max(0.,light),1.25)*pulse*.94,0.,1.);
  }
  if(uSurfScene==7){
    float tt=t*.02;
    vec2 q=p*1.15+vec2(tt,-tt*.6);
    float h=sNoise(q)*.62+sNoise(q*2.07+3.1)*.27+sNoise(q*4.3-tt+7.)*.11;
    h+=.08*sin(tt*2.+p.x*.8);
    float k=h*13.,w=max(fwidth(k),1e-4)*fwScale,d=abs(fract(k+.5)-.5)/w;
    float major=mod(floor(k+.5),5.)<.5?1.:0.;
    float line=(1.-smoothstep(.35,1.45-major*.2,d))*mix(.60,1.,major);
    float glow=exp(-d*.52)*mix(.18,.36,major);
    float relief=smoothstep(.28,.88,h)*.18;
    return clamp(relief+line*.78+glow,0.,1.);
  }
  if(uSurfScene==8){
    float tt=t*.05,a=0.;
    for(int n=0;n<3;n++){
      float f=float(n),near=f/2.;
      float x=p.x*(1.3-near*.4)+f*3.7;
      float hem=-.28+near*.3+.16*sin(x*1.3+tt*(.9+f*.25)+f*2.)+.045*sin(x*3.4-tt*1.5+f);
      float d=hem-p.y;
      float body=d>0.?exp(-d/(.14+near*.26))*(.45+.55*exp(-d/.03)):exp(-d*d/.0004);
      float fold=.5+.5*sin(x*2.1+tt*.9+f*1.7+.7*sin(x*.8-tt*.6));
      float ray=.35+.65*sNoise(vec2(p.x*22.+f*9.,tt*.7+f))*(.65+.35*sNoise(vec2(p.x*64.-f*4.,tt*1.1)));
      float layer=clamp(body*(.12+.88*fold*fold)*(.25+.75*ray)*(.4+near*.6)*4.0,0.,1.);
      a=1.-(1.-a)*(1.-layer);
    }
    return smoothstep(.10,.90,a);
  }
  if(uSurfScene==9){
    float tone=0.,g=.72;
    vec2 q=p/g,id=floor(q);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j),h=vec2(hash(c),hash(c+7.3));
      float period=5.+h.x*5.,age=fract(t*.3/period*4.+h.y);
      vec2 at=(c+.2+.6*h)*g;
      float d=length(p-at),r=age*.62;
      float rings=max(0.,cos((d-r)*34.))*exp(-pow((d-r)/.11,2.));
      tone+=rings*pow(1.-age,1.8)*smoothstep(0.,.06,age)*(.7+.3*h.x);
    }
    return clamp(tone*1.32,0.,1.);
  }
  if(uSurfScene==10){
    vec2 r=vec2(min(.46,aspect*.4),min(.34,.36/max(aspect,.01)*.5+.2));
    vec2 e=p/r;
    float d=length(e),tt=t*.07,k=min(r.x,r.y);
    float breathe=1.+.04*sin(tt*3.1);
    vec2 dir=normalize(e+vec2(1e-5,0.));
    float c1=cos(tt),s1=sin(tt),c2=cos(-tt*1.35),s2=sin(-tt*1.35);
    vec2 d1=mat2(c1,-s1,s1,c1)*dir,d2=mat2(c2,-s2,s2,c2)*dir;
    float rays=.5+.5*sNoise(d1*2.4+vec2(3.1,1.7))*(.6+.4*sNoise(d2*5.2+vec2(7.3,4.9)));
    float s=(d-breathe)*k;
    float rim=exp(-pow(s/.024,2.));
    float corona=exp(-max(0.,s)/(.11+.08*rays))*smoothstep(-.045,.015,s)*rays*smoothstep(.38,.12,s);
    return clamp(rim*(.52+.40*rays)+corona*.74,0.,1.);
  }
  if(uSurfScene==11){
    float tt=t*.05;
    vec2 a=vec2(-.3+.12*sin(tt),.07*cos(tt*1.3)),b=vec2(.3+.1*cos(tt*.8),-.06*sin(tt*1.1));
    float f=6.2831853/max(px*4.6,.004);
    float m=cos(length(p-a)*f)+cos(length(p-b)*f);
    return smoothstep(.55,1.98,m);
  }
  if(uSurfScene==12){
    float tt=t*.07,m=0.;
    for(int n=0;n<4;n++){
      float f=float(n)*1.7;
      vec2 c=vec2(.66*sin(tt*(.7+f*.13)+f),.34*cos(tt*(.9-f*.07)+f*1.3));
      float s=.3+.07*sin(tt+f);
      m+=exp(-dot(p-c,p-c)/(s*s))*(.8-float(n)*.1);
    }
    return smoothstep(.05,1.08,m);
  }
  if(uSurfScene==13){
    float tone=0.,cw=uPitch.x/max(1.,uResolution.x),ch=uPitch.y/max(1.,uResolution.y);
    float col=floor(uv.x/cw);
    float xProf=exp(-pow((fract(uv.x/cw)-.5)*2.9,2.));
    for(int n=0;n<3;n++){
      float f=float(n);
      for(int k=0;k<2;k++){
        float seed=f*13.1+float(k)*41.7,h=hash(vec2(col,seed));
        if(h<1.-(.5-f*.15))continue;
        float speed=(.045+f*.07)*(.75+.5*hash(vec2(col,seed+2.)));
        float tail=.12+f*.16,y=fract(t*speed+hash(vec2(col,seed+5.)))*(1.+tail*2.)-tail;
        float d=y-uv.y;
        if(d<0.||d>tail)continue;
        float head=exp(-pow(d/(ch*1.1),2.));
        tone=max(tone,max(head*(.65+f*.18),pow(1.-d/tail,1.6)*(.32+f*.32))*xProf);
      }
    }
    return clamp(tone,0.,1.);
  }
  if(uSurfScene==14){
    float g=.23,tt=t*.18;
    vec2 q=p/g,id=floor(q);
    vec2 pts[9];
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j);
      float h=hash(c),k=hash(c+3.7);
      pts[(j+1)*3+i+1]=c+.5+.36*vec2(sin(tt*(.6+h)+h*6.28),cos(tt*(.5+k)+k*6.28));
    }
    float line=0.,star=0.,lw=max(px/g*.65,.016);
    for(int n=0;n<9;n++){
      vec2 e=q-pts[n];
      float d2=dot(e,e),tw=.82+.18*sin(tt*3.+float(n)*1.7);
      star=max(star,max(exp(-d2/(lw*lw*2.0)),.44*exp(-d2/(lw*lw*11.)))*tw);
      for(int m=n+1;m<9;m++){
        vec2 a=pts[n],ba=pts[m]-a;
        float len=length(ba);
        if(len>1.35)continue;
        float hh=clamp(dot(q-a,ba)/dot(ba,ba),0.,1.);
        float d=length(q-a-ba*hh);
        float seg=(1.-smoothstep(lw*.22,lw*.82,d))*.78+exp(-d/(lw*2.2))*.30;
        line=max(line,seg*smoothstep(1.35,.55,len));
      }
    }
    return clamp(max(line,star),0.,1.);
  }
  if(uSurfScene==15){
    float tt=t*.16;
    vec2 q=p*1.22;
    vec2 w=vec2(sNoise(q*.78+vec2(tt*.45,-tt*.32)+11.7),sNoise(q*.78+vec2(-tt*.35+7.1,tt*.42+11.7)))*.88;
    float elev=clamp(sFbm(q+w)*1.24-.08,0.,1.);
    float band=elev*8.5,wb=max(fwidth(band),.0028*uSurfScale)*fwScale,dLine=abs(fract(band+.5)-.5)/wb;
    float contour=1.-smoothstep(.32,1.4,dLine);
    float idxBand=elev*2.125,wi=max(fwidth(idxBand),.0008*uSurfScale)*fwScale,dIdx=abs(fract(idxBand+.5)-.5)/wi;
    float indexLine=1.-smoothstep(.36,1.5,dIdx);
    float terrace=smoothstep(.25,.92,elev)*.26;
    float halo=exp(-dLine*.55)*.18+exp(-dIdx*.48)*.26;
    return clamp(terrace+contour*.54+indexLine*.42+halo,0.,1.);
  }
  if(uSurfScene==16){
    float tt=t*.22;
    vec2 q=p*1.12;
    vec2 w=vec2(sFbm(q*.92+vec2(tt*.35,-tt*.22)+17.3),sFbm(q*.92+vec2(-tt*.25+4.8,tt*.31+17.3)));
    float flow=q.x*1.48+q.y*.86+w.x*2.35+w.y*1.65-tt*.62;
    float fold=sin(flow*2.6)*.65+cos((q.x*.92-q.y*1.28+w.y*2.25)*2.2+tt*.48)*.35;
    float body=smoothstep(-.22,.76,fold)*.58;
    float crest=exp(-pow((fold-.62)/.18,2.))*.58;
    return clamp(body+crest,0.,1.);
  }
  if(uSurfScene==17){
    float tt=t*.30;
    vec2 ca=vec2(-.24+.16*cos(tt*.42+1.9),-.06+.16*sin(tt*.34+1.9));
    vec2 cb=vec2(.24+.18*sin(tt*.31+3.2),.06+.16*cos(tt*.39+2.5));
    float dA=length(p-ca),dB=length(p-cb);
    float rA=.5+.5*cos(dA*19.-tt*1.5),rB=.5+.5*cos(dB*16.+tt*1.2);
    float moire=abs(rA-rB);
    float carrier=(rA*.55+rB*.45)*.45+moire*.64;
    float c45=.70710678;
    vec2 rp=mat2(c45,-c45,c45,c45)*p;
    float screen=.92+.08*cos(rp.x*42.)*cos(rp.y*42.);
    float env=smoothstep(1.35,.22,min(dA,dB));
    return clamp(smoothstep(.16,.92,carrier*screen)*(.38+.62*env),0.,1.);
  }
  return 0.;
}\`,Zi=\`
  {
    vec2 uv=frag/max(vec2(1.),uResolution);
    float aspect=uResolution.x/max(1.,uResolution.y);
    float rawVal=0.;
    if(uSurfScene==0){
      vec2 s=uv*uSurfSourceMap.xy+uSurfSourceMap.zw;
      bool inside=!(s.x<0.||s.y<0.||s.x>1.||s.y>1.);
      rawVal=inside?dot(sampleSurfCubic(uSurfSource,s).rgb,vec3(.2126,.7152,.0722)):0.;
    } else if(uSurfScene!=3){
      rawVal=generatedSurf(uv,aspect);
    }
    float wake=sampleSurfWake(frag);
    float pulseAdd=0.;
    for(int i=0;i<4;i++){
      if(uSurfPulse[i].w<=0.)continue;
      float dist=length((uv-uSurfPulse[i].xy)*vec2(aspect,1.)),front=uSurfPulse[i].z*.95;
      float ring=exp(-pow((dist-front)/.085,2.))*uSurfPulse[i].w*exp(-uSurfPulse[i].z*.9);
      pulseAdd+=ring*.82;
    }
    float calm=1.;
    if(uSurfClear.z>0.){
      vec2 half_=uSurfClear.zw*.5*vec2(aspect,1.),q=(uv-uSurfClear.xy-uSurfClear.zw*.5)*vec2(aspect,1.);
      float dz;
      if(uSurfClearInfo.y>.5){vec2 e=abs(q)-half_;dz=length(max(e,0.))+min(max(e.x,e.y),0.);}
      else dz=(length(q/max(half_,vec2(1e-4)))-1.)*min(half_.x,half_.y);
      calm=mix(.12,1.,smoothstep(-.04,max(.06,uSurfClearInfo.x),dz));
    }
    float val=clamp(rawVal*calm+(wake*.60+pulseAdd)*mix(calm,1.,uSurfClearInfo.z),0.,1.);
    float ridge=clamp(length(vec2(dFdx(val),dFdy(val)))*max(2.5,uPitch.y*.48),0.,1.);
    vec3 ground=uRampCount>1.5?uRamp[0]:vec3(.102,.102,.110);
    vec3 peak=uRampCount>1.5?rampAt(1.):vec3(.96);
    float tCol=clamp(val,0.,1.);
    vec3 palCol=uRampCount>1.5?rampAt(tCol):mix(ground,peak,tCol);
    if(uSurface==1){
      vec3 bg=surfThermalGrain(ground,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.042);
      vec3 gCol=uRampCount>1.5?mix(rampAt(clamp(tCol*1.06+.10,.14,1.)),peak,clamp(ridge*.24+wake*.35,0.,.55)):mix(c.rgb,peak,clamp(wake*.35,0.,.55));
      float vis=smoothstep(.02,.12,val+wake*.45+c.a*.25);
      c=vec4(mix(bg,gCol,clamp(c.a*1.15,0.,1.)*vis),1.);
    } else if(uSurface==2){
      vec3 base=mix(palCol,peak,clamp(ridge*.20+wake*.26,0.,.45)*smoothstep(.08,.55,val));
      base=surfThermalGrain(base,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.045);
      vec3 rInk=uRampCount>1.5?mix(rampAt(clamp(tCol+.22,.25,1.)),peak,smoothstep(.42,.92,tCol)*.62):peak;
      float mask=clamp(c.a*smoothstep(.09,.44,val+ridge*.28+wake*.42),0.,1.);
      c=vec4(mix(base,rInk,mask*.88),1.);
    } else if(uSurface==3){
      vec3 base=mix(palCol,peak,clamp(ridge*.18+wake*.24,0.,.42)*smoothstep(.10,.60,val));
      c=vec4(surfThermalGrain(base,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.082),1.);
    } else if(uSurface==4){
      vec3 base=mix(palCol,peak,clamp(ridge*.24+wake*.28,0.,.50)*smoothstep(.10,.62,val));
      c=vec4(surfThermalGrain(base,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.012),1.);
    } else if(uSurface==5){
      float pitch=max(1.5,uPitch.y/max(1.,uSurfaceInfo.y)*.22);
      vec2 px=gl_FragCoord.xy/max(1.,uSurfaceInfo.y);
      float b=bayer8(ivec2(floor(px/pitch)));
      vec3 col=uRampCount>1.5?rampQuant(tCol,b):mix(ground,peak,step(b,tCol));
      c=vec4(col,1.);
    } else if(uSurface==6){
      float pitch=max(4.,uPitch.y/max(1.,uSurfaceInfo.y)*.62);
      vec2 px=gl_FragCoord.xy/max(1.,uSurfaceInfo.y);
      float c45=.70710678;
      vec2 rot=mat2(c45,-c45,c45,c45)*px;
      float r=length(fract(rot/pitch)-.5);
      float rad=sqrt(clamp(tCol,0.,.96))*.50;
      float dotMask=smoothstep(rad+.06,rad-.06,r)*smoothstep(.03,.12,tCol);
      vec3 inkCol=uRampCount>1.5?rampAt(clamp(tCol*.92+.16,.18,1.)):peak;
      c=vec4(mix(ground,inkCol,dotMask),1.);
    } else if(uSurface>=7){
      // Unified Physically-Based Luxury Optical Materials across ALL 25 Backgrounds, GlyphFields & 3D Globes!
      // uSurface: 7=Liquid Mercury, 8=Prismatic Glass, 9=24K Gold Foil, 10=Kinetic Silk
      vec2 cellUv=fract(frag/max(vec2(1.),uPitch));
      vec2 pCell=cellUv*2.-1.;
      vec2 gVal=vec2(dFdx(val),dFdy(val))*max(4.5,uPitch.y*1.25);
      vec3 Nmacro=normalize(vec3(-gVal.x,-gVal.y,1.));
      vec2 capBox=abs(pCell)-vec2(.76,.80);
      float capSdf=length(max(capBox,0.))+min(max(capBox.x,capBox.y),0.)-.14;
      float pillMask=1.-smoothstep(-.08,.06,capSdf);
      float domeZ=sqrt(max(.08,1.-dot(pCell*.72,pCell*.72)));
      vec3 Ndome=normalize(vec3(pCell.x*.85,pCell.y*.85,domeZ));
      float lTime=uSurfaceInfo.x*.55;
      vec2 lightPos=vec2(.5+cos(lTime)*.28,.36+sin(lTime*.72)*.18);
      vec3 V=normalize(vec3((.5-uv.x)*.35,(.5-uv.y)*.35,1.));
      vec3 L1=normalize(vec3((lightPos.x-uv.x)*2.2,(lightPos.y-uv.y)*2.2,.68));
      vec3 L2=normalize(vec3(-.72,-.48,.50));
      float shaped=pow(clamp(val,0.,1.),.85);
      float gMask=clamp(c.a*1.15,0.,1.);
      vec3 basePal=uRampCount>1.5?palCol:mix(vec3(.22,.24,.28),vec3(.96,.97,1.),shaped);
      if(uSurface==7){
        // 7: Liquid Mercury Chrome \\u2014 molten sculpted silver capsules + studio softbox reflections + laser-etched glyphs
        float beadRad=mix(.36,.96,smoothstep(.04,.56,shaped));
        vec2 bp=pCell/max(.25,beadRad);
        float beadM=1.-smoothstep(.86,1.02,length(bp*vec2(1.,.88)));
        float molten=clamp(max(beadM,smoothstep(.20,.62,shaped)*.98),0.,1.);
        vec3 N=normalize(Nmacro*.85+normalize(vec3(bp*.78*beadM,1.))*mix(.65,.26,smoothstep(.35,.85,shaped)));
        vec3 R=reflect(-V,N);
        float fres=pow(1.-max(.02,dot(N,V)),3.4);
        float strip1=smoothstep(.58,.94,R.y)*smoothstep(.58,.08,abs(R.x-.16));
        float strip2=smoothstep(.50,.92,dot(normalize(R),normalize(vec3(-.68,.44,.58))));
        float horz=exp(-abs(R.y+.06)*12.)*(.45+.55*abs(R.x));
        vec3 chromeTint=mix(vec3(.90,.93,.99),basePal,.22);
        vec3 env=(mix(vec3(.04,.045,.058),vec3(.20,.22,.26),clamp(R.y*.5+.5,0.,1.))+vec3(1.25)*strip1*.95+vec3(1.08,1.05,1.)*strip2*.85+vec3(.94,.97,1.)*horz*.42)*chromeTint;
        float spec1=pow(max(0.,dot(N,normalize(V+L1))),42.)*1.55;
        float spec2=pow(max(0.,dot(N,normalize(V+L2))),22.)*.58;
        vec3 metal=env*(.35+1.25*shaped)+vec3(1.)*spec1*(.38+.85*shaped)+vec3(.74,.86,1.)*spec2+vec3(.96,.98,1.)*fres*.62*shaped;
        vec3 etched=mix(metal*.26,vec3(1.,.99,.98)*(.75+.50*shaped),smoothstep(.52,.92,shaped));
        vec3 body=mix(metal,etched,gMask*.65)+vec3(1.)*gMask*fres*.35;
        vec3 bg=vec3(.018,.020,.026)+env*.55*gMask*smoothstep(.02,.18,shaped+ridge*.25);
        c=vec4(clamp(mix(bg,body,molten),0.,1.),1.);
      } else if(uSurface==8){
        // 8: Prismatic Crystal Glass \\u2014 fluted optical crystal tiles + Cauchy spectral dispersion + frosted glyphs
        vec2 facet=sign(pCell)*smoothstep(.54,.96,abs(pCell));
        vec3 N=normalize(Nmacro*.65+vec3(facet*.92+pCell*.28,1.));
        float fres=pow(1.-max(.02,dot(N,V)),3.1);
        float bevel=smoothstep(.62,.94,max(abs(pCell.x),abs(pCell.y)));
        float phase=dot(facet,normalize(lightPos-uv+vec2(.001)))*3.14159+(uv.x-uv.y)*4.+uSurfaceInfo.x*.5;
        vec3 spectral=.5+.5*cos(phase+vec3(0.,2.094,4.188));
        vec3 core=mix(basePal,basePal*vec3(1.18,1.02,1.24),.32)*(.28+1.12*shaped);
        float dSpec=pow(max(0.,dot(N,normalize(V+L1))),58.)*1.65;
        float rSpec=pow(max(0.,dot(N,normalize(V+L2))),28.)*.65;
        vec3 frosted=mix(core*1.45+vec3(.18,.22,.28),vec3(1.,.99,1.),.35+.35*fres);
        vec3 tile=mix(core,frosted,gMask*(.45+.45*shaped))+spectral*(bevel*.45+gMask*.28)*(.28+.78*shaped)+vec3(1.)*(dSpec*(.30+.70*bevel+.45*gMask)+rSpec*.45);
        float pres=pillMask*smoothstep(.02,.20,shaped+ridge*.32+wake*.35);
        c=vec4(clamp(mix(vec3(.015,.018,.028)+core*.14,tile,pres),0.,1.),1.);
      } else if(uSurface==9){
        // 9: 24K Gold Foil \\u2014 blind-embossed obsidian cotton paper + anisotropic brushed 24K gold plates & intaglio glyphs
        float gr=hash(floor(frag*.8))*.024-.012;
        vec3 paper=vec3(.052,.046,.042)+gr;
        paper*=(.78+.42*clamp(dot(Nmacro,L1)*.5+.5,0.,1.));
        float brush=(hash(vec2(floor(frag.y*.8),floor(frag.x*.16)))-.5)*.22;
        vec3 N=normalize(Nmacro*.75+Ndome*.35+vec3(brush*.3,brush,0.));
        float fres=pow(1.-max(.02,dot(N,V)),3.2);
        vec3 H=normalize(V+L1);
        float specG=pow(max(0.,dot(N,H)),36.)*1.25+pow(max(0.,dot(N,normalize(V+L2))),18.)*.45;
        vec3 gDeep=vec3(.36,.24,.08),gRich=vec3(.90,.72,.34),gHot=vec3(1.,.95,.76);
        vec3 gold=mix(gDeep,gRich,clamp(.30+shaped*.68+max(0.,dot(N,L1))*.35,0.,1.));
        gold=mix(gold,gHot,clamp(specG*.58+fres*.35,0.,1.));
        float plateCov=pillMask*smoothstep(.34,.74,shaped);
        float glyphCov=gMask*smoothstep(.04,.22,shaped+ridge*.28+wake*.30);
        vec3 plateInt=mix(gold,gold*.42+gHot*.20,gMask*.56);
        vec3 stamped=mix(paper,plateInt,plateCov*.92);
        stamped=mix(stamped,gold,glyphCov*(1.-plateCov*.65));
        c=vec4(clamp(stamped,0.,1.),1.);
      } else {
        // 10: Kinetic Silk \\u2014 contour-flowing woven iridescent satin threads + engraved micro-typography
        float ang=atan(gVal.y,gVal.x)+1.5707963;
        float ca=cos(ang),sa=sin(ang);
        float wave=sin((uv.x*ca+uv.y*sa)*92.+sin((uv.x*-sa+uv.y*ca)*18.-uSurfaceInfo.x*1.2)*1.4)*.5+.5;
        float threads=pow(wave,1.55);
        vec3 tangV=normalize(vec3(ca,sa,.08));
        float tdh=dot(tangV,normalize(V+L1));
        float sinTH=sqrt(max(0.,1.-tdh*tdh));
        float sheen=pow(sinTH,14.)*1.25;
        float broad=pow(sinTH,3.2)*.55;
        vec3 pearl=.86+.14*cos(dot(Nmacro,V)*4.+ang*.7+uSurfaceInfo.x*.3+vec3(.2,1.1,2.3));
        vec3 tBase=mix(vec3(shaped),basePal,.72)*pearl;
        vec3 bed=tBase*(.22+.62*threads*(.4+.6*broad))*smoothstep(.03,.52,shaped)+pearl*sheen*threads*.42*shaped;
        vec3 glCol=tBase*(.58+.78*broad+.42*max(0.,dot(Nmacro,L1)))+mix(vec3(1.,.98,.95),pearl,.4)*sheen*(.42+.62*shaped);
        c=vec4(clamp(mix(vec3(.018,.020,.028)+bed,glCol,gMask*smoothstep(.02,.14,shaped+ridge*.25)),0.,1.),1.);
      }
    }
  }\`,os=new Map;function Cr(e,t=!1,r=0){let o=\`\${e}\${t?"p":""}s\${r}\`,s=os.get(o);return s||(s=Vi.replace("uniform int uMark;",\`const int uMark=\${e};\`).replace("uniform int uSurface;",\`const int uSurface=\${r};\`).replace("/*__SURFACE_DECLS__*/",r>0?Ji:"").replace("/*__SURFACE_BODY__*/",r>0?Zi:""),t||(s=s.replace("uniform vec4 uPost, uPost2;","const vec4 uPost=vec4(0.), uPost2=vec4(0.,0.,0.,2.);").replace("uniform vec4 uPost3, uTint;","const vec4 uPost3=vec4(0.), uTint=vec4(0.);")),os.set(o,s)),s}function $i(e={}){return ir({name:"hover-gravity",params:{radius:e.radius??.16,strength:e.strength??1},displace:\`
      vec2 away = (uv - pointer) * vec2(aspect, 1.);
      float r = length(away) + 1e-4, R = params.radius;
      // Light passing the well is pulled in, so each cell shows what lies nearer the pointer.
      at -= (away / r) / vec2(aspect, 1.) * R * .55 * params.strength * pointerOn * (R * R) / (r * r + R * R * .3);
    \`,shade:\`
      float r = length((uv - pointer) * vec2(aspect, 1.)), R = params.radius;
      float core = (1. - smoothstep(R * .3, R * .42, r)) * pointerOn;
      float rim = exp(-pow((r - R * .47) / (R * .085), 2.)) * pointerOn * params.strength;
      tone = max(tone * (1. - core), rim * .9);
    \`})}function e0(e={}){return ir({name:"hover-ripple",params:{radius:e.radius??.28,strength:e.strength??.7,speed:e.speed??5},animate:!0,displace:\`
      vec2 away = (uv - pointer) * vec2(aspect, 1.);
      float r = length(away) + 1e-4;
      float wave = sin(r * 52. - time * params.speed) * exp(-r / params.radius * 2.2) * pointerOn * motion;
      at += (away / r) / vec2(aspect, 1.) * wave * .012 * params.strength;
    \`,shade:\`
      float r = length((uv - pointer) * vec2(aspect, 1.));
      float wave = sin(r * 52. - time * params.speed) * exp(-r / params.radius * 2.2) * pointerOn;
      tone = clamp(tone + wave * .45 * params.strength, 0., 1.);
    \`})}function t0(e={}){return ir({name:"hover-scatter",params:{radius:e.radius??.2,strength:e.strength??1,steps:e.steps??5},animate:!0,shade:\`
      float r = length((uv - pointer) * vec2(aspect, 1.));
      float k = smoothstep(params.radius, 0., r) * pointerOn * params.strength;
      float roll = hash(cell + floor(time * 14.) * motion);
      glyph += floor((roll - .5) * 2. * params.steps * k + .5);
      tone = clamp(tone + k * (.18 + .3 * roll), 0., 1.);
    \`})}var ls={gravity:$i,ripple:e0,scatter:t0};var cs=\`
      vec2 e = cellUv * 1.25;
      const vec3 Y = vec3(.2126, .7152, .0722);
      float hl = dot(sourceBlur(uv - vec2(e.x, 0.), 1.), Y), hr = dot(sourceBlur(uv + vec2(e.x, 0.), 1.), Y);
      float hu = dot(sourceBlur(uv - vec2(0., e.y), 1.), Y), hd = dot(sourceBlur(uv + vec2(0., e.y), 1.), Y);
      vec3 n = normalize(vec3((hl - hr) * 2.6 * params.relief + normal.x * .9, (hu - hd) * 2.6 * params.relief + normal.y * .9, 1.));\`,r0={"liquid-glass":{params:{radius:.22,strength:1.42,dispersion:.41,tint:.27},displace:\`
      vec2 d = (uv - pointer) * vec2(aspect, 1.), v = velocity * vec2(aspect, 1.);
      float sp = length(v);
      vec2 dir = sp > 1e-3 ? v / sp : vec2(1., 0.);
      vec2 q = vec2(dot(d, dir) / (1. + min(sp * .5, .7)), dot(d, vec2(-dir.y, dir.x)));
      float r = length(q) / params.radius, dome = sqrt(max(0., 1. - r * r));
      at -= (uv - pointer) * (1. - smoothstep(.0, 1., r)) * (.3 + .3 * dome) * params.strength * pointerOn;\`,shade:\`
      vec2 d = (uv - pointer) * vec2(aspect, 1.), v = velocity * vec2(aspect, 1.);
      float sp = length(v);
      vec2 dir = sp > 1e-3 ? v / sp : vec2(1., 0.);
      vec2 q = vec2(dot(d, dir) / (1. + min(sp * .5, .7)), dot(d, vec2(-dir.y, dir.x)));
      float r = length(q) / params.radius, dome = sqrt(max(0., 1. - r * r));
      float inside = (1. - smoothstep(.86, 1., r)) * pointerOn, rim = exp(-pow((r - .93) / .085, 2.)) * pointerOn;
      vec3 nrm = normalize(vec3(r > 1e-4 ? q / length(q) * min(r, 1.) : vec2(0.), dome + .05));
      float spec = pow(max(0., dot(nrm, normalize(vec3(-.42, -.58, .7)))), 28.) * inside;
      // The rim splits light: red outside, blue inside, as a lens edge does.
      vec2 radial = uv - pointer;
      float off = params.dispersion * .05;
      vec3 split = vec3(source(uv + radial * off).r, source(uv).g, source(uv - radial * off).b);
      float hue = clamp(r * 1.6 - .9, 0., 1.);
      vec3 fringe = mix(vec3(.25, .55, 1.), vec3(1., .42, .62), hue);
      float shadow = exp(-pow((r - 1.12) / .1, 2.)) * pointerOn;
      tone = clamp(tone * (1. + .3 * inside) * (1. - .45 * shadow * params.strength) + (rim * .75 + spec * 1.5) * params.strength, 0., 1.);
      ink = mix(mix(split * 1.35, fringe, .6), vec3(1.), clamp(spec * 1.5, 0., 1.));
      inkAmount = clamp((rim + spec * 1.2) * params.tint * 1.6, 0., 1.);\`},"gold-burnish":{params:{radius:.24,strength:1,tint:.6,relief:.73},shade:\`\${cs}
      vec3 L = normalize(vec3((pointer - uv) * vec2(aspect, 1.), .28));
      float diff = max(0., dot(n, L)), spec = pow(max(0., dot(n, normalize(L + vec3(0., 0., 1.)))), 14.);
      float brush = .72 + .28 * noise(vec2(uv.y * 520., uv.x * 9.));
      float k = exp(-pow(length((uv - pointer) * vec2(aspect, 1.)) / params.radius, 2.)) * pointerOn * params.strength;
      tone = clamp(tone * (1. + .35 * k) + k * (spec * 1.3 * brush + (diff - .5) * .45), 0., 1.);
      ink = mix(vec3(.8, .55, .17), vec3(1., .93, .7), clamp(spec * 1.4, 0., 1.));
      inkAmount = clamp(k * params.tint * (.75 + .5 * spec) * 1.3, 0., 1.);\`},"studio-light":{params:{radius:.42,strength:.62,relief:.75,height:.57},shade:\`\${cs}
      vec3 L = normalize(vec3((pointer - uv) * vec2(aspect, 1.), params.height));
      float diff = dot(n, L), spec = pow(max(0., dot(n, normalize(L + vec3(0., 0., 1.)))), 48.);
      float k = smoothstep(params.radius * 1.6, 0., length((uv - pointer) * vec2(aspect, 1.))) * pointerOn * params.strength;
      tone = clamp(mix(tone, tone * (.3 + 1.25 * max(0., diff)) + spec * .9, k), 0., 1.);\`},"silk-fold":{params:{radius:.27,strength:.89,folds:.58,tint:.29},displace:\`
      vec2 d = (uv - pointer) * vec2(aspect, 1.);
      float k = exp(-dot(d, d) / (params.radius * params.radius)) * pointerOn;
      float sp = min(length(velocity), 3.);
      vec2 dir = sp > 1e-3 ? velocity / length(velocity) : vec2(0.), perp = vec2(-dir.y, dir.x);
      float fold = sin(dot(d, perp) * 42. * params.folds + time * 1.6 * motion);
      at -= (dir * min(sp, 1.5) * .012 + perp * fold * .005 * min(1., sp + .2)) * k * params.strength;\`,shade:\`
      vec2 d = (uv - pointer) * vec2(aspect, 1.);
      float k = exp(-dot(d, d) / (params.radius * params.radius)) * pointerOn;
      float sp = min(length(velocity), 3.);
      vec2 dir = sp > 1e-3 ? velocity / length(velocity) : vec2(0.), perp = vec2(-dir.y, dir.x);
      float fold = sin(dot(d, perp) * 42. * params.folds + time * 1.6 * motion);
      float sheen = pow(fold * .5 + .5, 3.) * k * min(1., sp * .8 + .15) * params.strength;
      tone = clamp(tone + sheen * .9 - (1. - fold) * .06 * k, 0., 1.);
      ink = mix(vec3(.78, .74, .92), vec3(1., .97, .93), fold * .5 + .5);
      inkAmount = clamp(sheen * params.tint * 2.4, 0., 1.);\`}},lr=e=>\`
      for (int i = 0; i < 4; i++) {
        vec4 t = tapAt(i);
        if (t.w <= 0.) continue;
        vec2 d = (uv - t.xy) * vec2(aspect, 1.);
        float r = length(d) + 1e-4;
        \${e}
      }\`,a0={"liquid-glass":{params:{speed:1.16,width:.04,strength:1.16,tint:.64},displace:lr(\`
        float x = (r - t.z * params.speed) / params.width;
        float w = -x * exp(-x * x) * t.w * exp(-t.z * 1.4);
        at += (d / r) / vec2(aspect, 1.) * w * params.width * .7 * params.strength * motion;\`),shade:\`
      float crestAll = 0., glint = 0., hueAll = 0.;\${lr(\`
        float x = (r - t.z * params.speed) / params.width;
        float fade = t.w * exp(-t.z * 1.4);
        float crest = exp(-x * x) * fade;
        crestAll += crest; hueAll += x * crest;
        glint += pow(max(0., dot(d / r, normalize(vec2(-.6, -.8)))), 3.) * crest * smoothstep(.4, 0., abs(x + .35));\`)}
      float h = clamp(hueAll / max(crestAll, 1e-3) * .5 + .5, 0., 1.);
      tone = clamp(tone + (crestAll * .8 + glint * 1.4) * params.strength, 0., 1.);
      ink = mix(mix(vec3(1., .45, .6), vec3(.3, .6, 1.), h), vec3(1.), clamp(glint, 0., 1.));
      inkAmount = clamp(crestAll * params.tint * 1.5 + glint * .6, 0., 1.);\`},"gold-bloom":{params:{speed:.46,width:.04,strength:.84,tint:1.06,depthBend:1.78},shade:\`
      float bloom = 0., crestAll = 0.;\${lr(\`
        vec4 td = depthAt(t.xy);
        float geo = r + abs(depth - td.r) * params.depthBend * .35 + abs(subject - td.a) * .12;
        float front = t.z * params.speed, fade = t.w * exp(-t.z * 1.25);
        float crest = exp(-pow((geo - front) / params.width, 2.)) * fade;
        crestAll += crest;
        bloom += crest + smoothstep(front, front - params.width * 4., geo) * exp(-t.z * 2.2) * t.w * .35;\`)}
      float spark = step(.86, hash(cell + floor(time * 18.))) * crestAll;
      tone = clamp(tone * (1. + bloom * .6) + (bloom * .85 + spark * .7) * params.strength, 0., 1.);
      glyph += floor(crestAll * 2. + .5);
      ink = mix(vec3(.74, .5, .16), vec3(1., .9, .6), clamp(crestAll + spark, 0., 1.));
      inkAmount = clamp(bloom * params.tint * 1.5, 0., 1.);\`},"ink-drop":{params:{size:.37,life:3.03,strength:.71,tint:.43},shade:\`
      float blot = 0., edge = 0.;\${lr(\`
        float grow = params.size * (1. - exp(-t.z * 2.6));
        float ragged = grow * (1. + (fbm(uv * 11. + t.xy * 17.) - .5) * .55);
        float fade = t.w * exp(-pow(t.z / params.life, 2.));
        float b = smoothstep(ragged, ragged - .025, r) * fade;
        blot = max(blot, b);
        edge = max(edge, exp(-pow((r - ragged) / .012, 2.)) * fade);\`)}
      tone = clamp(mix(tone, max(tone, .9), blot * params.strength) + edge * .25, 0., 1.);
      glyph += floor(blot * 2. + .5);
      ink = mix(vec3(.1, .2, .78), vec3(.04, .08, .4), edge);
      inkAmount = clamp(max(blot, edge) * params.tint, 0., 1.);\`},"silk-sweep":{params:{speed:.37,width:.18,strength:.63,tint:.45,depthBend:1.07},shade:\`
      float band = 0.;\${lr(\`
        vec4 td = depthAt(t.xy);
        float geo = r + abs(depth - td.r) * params.depthBend * .3;
        float x = (geo - t.z * params.speed) / params.width;
        band += exp(-x * x) * t.w * exp(-t.z * 1.1) * (x < 0. ? 1. : .6);\`)}
      float threads = .65 + .35 * sin((uv.x * aspect + uv.y) * 260. + noise(uv * 40.) * 6.);
      tone = clamp(tone * (1. + band * .5) + band * threads * 1. * params.strength, 0., 1.);
      ink = mix(vec3(.82, .8, .96), vec3(1., .98, .95), threads);
      inkAmount = clamp(band * params.tint * 1.8, 0., 1.);\`},"glyph-decode":{params:{speed:.38,width:.05,strength:.6,steps:9},shade:\`
      float ringAll = 0.;\${lr(\`
        float x = (r - t.z * params.speed) / params.width;
        ringAll += exp(-x * x * (x > 0. ? 3. : .6)) * t.w * exp(-t.z * 1.2);\`)}
      float roll = hash(cell + floor(time * 22.) * motion);
      glyph += floor((roll - .5) * 2. * params.steps * clamp(ringAll, 0., 1.) * params.strength + .5);
      tone = clamp(tone + ringAll * (.25 + .55 * roll) * params.strength, 0., 1.);\`}},o0=new Set(["hover-gold-burnish","hover-studio-light","tap-gold-bloom","tap-silk-sweep"]),cr=new Map,us=(e,t)=>(cr.has(e)||cr.set(e,ir({name:e,params:{...t.params},displace:t.displace,shade:t.shade,depth:o0.has(e)})),cr.get(e));function fs(e){let t=\`hover-\${e}\`;return e==="gravity"||e==="ripple"||e==="scatter"?(cr.has(t)||cr.set(t,ls[e]()),cr.get(t)):us(t,r0[e])}var ds=e=>us(\`tap-\${e}\`,a0[e]);var n0=["gravity","ripple","scatter","liquid-glass","gold-burnish","studio-light","silk-fold"],s0=["liquid-glass","gold-bloom","ink-drop","silk-sweep","glyph-decode"],ko=e=>n0.includes(e),ma=e=>s0.includes(e);var Rt=\`#version 300 es
precision highp float;
precision highp sampler2D;
uniform vec2 uTexel;
out vec4 outColor;
vec2 here(){return gl_FragCoord.xy*uTexel;}
\`,i0=Rt+\`
uniform sampler2D uVelocity;
uniform vec2 uFrom, uTo, uForce;
uniform float uAspect, uRadius;
float segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 uv=here(),scale=vec2(uAspect,1.);
  float d=segment(uv*scale,uFrom*scale,uTo*scale);
  outColor=vec4(texture(uVelocity,uv).xy+uForce*exp(-d*d/(uRadius*uRadius)),0.,1.);
}\`,l0=Rt+\`
uniform sampler2D uVelocity;
void main(){
  vec2 uv=here();
  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).y,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).y;
  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).x,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4(.5*(r-l-t+b),0.,0.,1.);
}\`,c0=Rt+\`
uniform sampler2D uVelocity, uCurl;
uniform float uStrength, uDt;
void main(){
  vec2 uv=here();
  float l=texture(uCurl,uv-vec2(uTexel.x,0.)).x,r=texture(uCurl,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uCurl,uv+vec2(0.,uTexel.y)).x,b=texture(uCurl,uv-vec2(0.,uTexel.y)).x,c=texture(uCurl,uv).x;
  vec2 force=.5*vec2(abs(t)-abs(b),abs(r)-abs(l));
  force=force/(length(force)+1e-4)*uStrength*c;
  force.y=-force.y;
  outColor=vec4(clamp(texture(uVelocity,uv).xy+force*uDt,-1000.,1000.),0.,1.);
}\`,u0=Rt+\`
uniform sampler2D uVelocity;
void main(){
  vec2 uv=here(),c=texture(uVelocity,uv).xy;
  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).x,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).y,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).y;
  if(uv.x-uTexel.x<0.)l=-c.x;
  if(uv.x+uTexel.x>1.)r=-c.x;
  if(uv.y+uTexel.y>1.)t=-c.y;
  if(uv.y-uTexel.y<0.)b=-c.y;
  outColor=vec4(.5*(r-l+t-b),0.,0.,1.);
}\`,f0=Rt+\`
uniform sampler2D uSource;
uniform float uAmount;
void main(){outColor=vec4(texture(uSource,here()).x*uAmount,0.,0.,1.);}\`,d0=Rt+\`
uniform sampler2D uPressure, uDivergence;
void main(){
  vec2 uv=here();
  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4((l+r+b+t-texture(uDivergence,uv).x)*.25,0.,0.,1.);
}\`,h0=Rt+\`
uniform sampler2D uPressure, uVelocity;
void main(){
  vec2 uv=here();
  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4(texture(uVelocity,uv).xy-vec2(r-l,t-b),0.,1.);
}\`,m0=Rt+\`
uniform sampler2D uVelocity;
uniform float uDt, uDissipation;
void main(){
  vec2 uv=here();
  vec2 back=uv-uDt*texture(uVelocity,uv).xy*uTexel;
  outColor=vec4(texture(uVelocity,back).xy/(1.+uDissipation*uDt),0.,1.);
}\`,p0=20;function hs(e,t,r){let o={splat:t(i0),curl:t(l0),vorticity:t(c0),divergence:t(u0),fade:t(f0),pressure:t(d0),gradient:t(h0),advect:t(m0)},s=Object.values(o),i=0,c=0,n=[],u=[],f=null,d=null,h=S=>{let a=e.createTexture();e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,S),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,S),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,i,c,0,e.RGBA,e.HALF_FLOAT,null);let T=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,T),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE?(e.deleteFramebuffer(T),e.deleteTexture(a),null):(e.viewport(0,0,i,c),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),{texture:a,buffer:T})},w=S=>{S&&(e.deleteTexture(S.texture),e.deleteFramebuffer(S.buffer))},v=()=>{[...n,...u,f,d].forEach(w),n=[],u=[],f=d=null},b=(S,a)=>{let T=S.locations;return e.useProgram(S.program),e.bindFramebuffer(e.FRAMEBUFFER,a.buffer),e.uniform2f(T.uTexel,1/i,1/c),T},A=(S,a,T,R)=>{e.activeTexture(e.TEXTURE0+T),e.bindTexture(e.TEXTURE_2D,R),e.uniform1i(S[a],T)},y=()=>e.drawArrays(e.TRIANGLES,0,3),M=S=>{let a=S[0];S[0]=S[1],S[1]=a};return{resize(S,a){v(),i=S,c=a;let T=[h(e.LINEAR),h(e.LINEAR),h(e.NEAREST),h(e.NEAREST),h(e.NEAREST),h(e.NEAREST)];return e.bindFramebuffer(e.FRAMEBUFFER,null),T.some(R=>!R)?(T.forEach(w),!1):(n=[T[0],T[1]],u=[T[2],T[3]],f=T[4],d=T[5],!0)},ready(){return s.every(r)},step(S,a){if(!n.length||!f||!d)return;e.viewport(0,0,i,c);let T;S&&(T=b(o.splat,n[1]),A(T,"uVelocity",0,n[0].texture),e.uniform2f(T.uFrom,S.from[0],S.from[1]),e.uniform2f(T.uTo,S.to[0],S.to[1]),e.uniform2f(T.uForce,S.force[0],S.force[1]),e.uniform1f(T.uAspect,a.aspect),e.uniform1f(T.uRadius,a.radius),y(),M(n)),a.curl>0&&(T=b(o.curl,d),A(T,"uVelocity",0,n[0].texture),y(),T=b(o.vorticity,n[1]),A(T,"uVelocity",0,n[0].texture),A(T,"uCurl",1,d.texture),e.uniform1f(T.uStrength,a.curl),e.uniform1f(T.uDt,a.dt),y(),M(n)),T=b(o.divergence,f),A(T,"uVelocity",0,n[0].texture),y(),T=b(o.fade,u[1]),A(T,"uSource",0,u[0].texture),e.uniform1f(T.uAmount,.8),y(),M(u);for(let R=0;R<p0;R++)T=b(o.pressure,u[1]),A(T,"uPressure",0,u[0].texture),A(T,"uDivergence",1,f.texture),y(),M(u);T=b(o.gradient,n[1]),A(T,"uPressure",0,u[0].texture),A(T,"uVelocity",1,n[0].texture),y(),M(n),T=b(o.advect,n[1]),A(T,"uVelocity",0,n[0].texture),e.uniform1f(T.uDt,a.dt),e.uniform1f(T.uDissipation,a.dissipation),y(),M(n),e.bindFramebuffer(e.FRAMEBUFFER,null)},get velocity(){return n[0]?.texture??null},get size(){return[i,c]},release:v,dispose(){v(),s.forEach(({program:S})=>e.deleteProgram(S))}}}function pa(e,t,r){let o=0;for(;Math.max(e>>o,t>>o)>r&&e>>o+1>=1&&t>>o+1>=1;)o++;return{level:o,width:Math.max(1,e>>o),height:Math.max(1,t>>o)}}function ms(e){let t=null,r=null,o=null,s=0,i=0,c=0,n=!1,u=null,f=-1;return{get pending(){return!!o},request(d,h,w,v){if(o||n||!h||!w)return!1;let b=pa(h,w,v);try{t??(t=e.createFramebuffer()),r??(r=e.createBuffer());let A=e.getParameter(e.FRAMEBUFFER_BINDING);if(e.bindFramebuffer(e.FRAMEBUFFER,t),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,d,b.level),u!==d||f!==b.level){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)return e.bindFramebuffer(e.FRAMEBUFFER,A),n=!0,!1;u=d,f=b.level}let y=b.width*b.height*4;return e.bindBuffer(e.PIXEL_PACK_BUFFER,r),y!==s&&(e.bufferData(e.PIXEL_PACK_BUFFER,y,e.STREAM_READ),s=y),e.pixelStorei(e.PACK_ALIGNMENT,4),e.readPixels(0,0,b.width,b.height,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,A),o=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),i=b.width,c=b.height,!!o}catch{return n=!0,!1}},poll(){if(!o)return null;let d=e.clientWaitSync(o,0,0);if(d!==e.ALREADY_SIGNALED&&d!==e.CONDITION_SATISFIED)return d===e.WAIT_FAILED&&(e.deleteSync(o),o=null,n=!0),null;e.deleteSync(o),o=null;let h=new Uint8Array(i*c*4);return e.bindBuffer(e.PIXEL_PACK_BUFFER,r),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,h),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),{data:h,width:i,height:c}},dispose(){o&&e.deleteSync(o),t&&e.deleteFramebuffer(t),r&&e.deleteBuffer(r),o=t=r=null}}}var g0=\`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}\`,ps=\`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uSource;
uniform int uLevel;
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
\`,v0=\`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uSource;
uniform int uLevel, uWidth;
void main(){
  vec4 c=texelFetch(uSource,ivec2(gl_VertexID%uWidth,gl_VertexID/uWidth),uLevel);
  float bin=floor(dot(c.rgb,vec3(.2126,.7152,.0722))*255.+.5);
  gl_Position=c.a*255.<8.?vec4(2.,2.,0.,1.):vec4((bin+.5)/128.-1.,0.,0.,1.);
  gl_PointSize=1.;
}\`,x0=\`#version 300 es
precision highp float;
out vec4 o;
void main(){ o=vec4(1.); }\`,b0=\`#version 300 es
precision highp float;
uniform sampler2D uHistogram;
out vec4 o;
void main(){
  float count=0.;
  for(int v=0;v<256;v++)count+=texelFetch(uHistogram,ivec2(v,0),0).r;
  if(count<.5){o=vec4(0.,1.,0.,1.);return;}
  float low=1.,high=1.,seen=0.;bool lowFound=false;
  for(int v=0;v<256;v++){
    seen+=texelFetch(uHistogram,ivec2(v,0),0).r;
    if(!lowFound&&seen>=count*.02){low=float(v)/255.;lowFound=true;}
    if(seen>=count*.98){high=float(v)/255.;break;}
  }
  o=high-low<.08?vec4(0.,1.,0.,1.):vec4(low,high,0.,1.);
}\`,y0=\`\${ps}
uniform ivec2 uSize;
out vec4 o;
void main(){
  int ring=max(1,int(floor(float(min(uSize.x,uSize.y))*.03+.5)));
  float clear=0.,sum=0.,square=0.,count=0.;
  for(int y=0;y<128;y++){
    if(y>=uSize.y)break;
    for(int x=0;x<128;x++){
      if(x>=uSize.x)break;
      vec4 c=texelFetch(uSource,ivec2(x,y),uLevel);
      if(c.a*255.<249.5)clear+=1.;
      if(x>=ring&&y>=ring&&x<uSize.x-ring&&y<uSize.y-ring)continue;
      float l=lum(c.rgb);sum+=l;square+=l*l;count+=1.;
    }
  }
  float ground=sum/max(1.,count);
  o=vec4(clear/float(uSize.x*uSize.y),ground,sqrt(max(0.,square/max(1.,count)-ground*ground)),1.);
}\`,E0=\`\${ps}
uniform sampler2D uStats;
out vec4 o;
void main(){
  vec4 stats=texelFetch(uStats,ivec2(0),0);
  vec4 c=texelFetch(uSource,ivec2(gl_FragCoord.xy),uLevel);
  if(stats.x>.01){o=vec4(0.,0.,0.,c.a);return;}
  if(stats.z>=.07){o=vec4(1.,0.,0.,1.);return;}
  float t=clamp((abs(lum(c.rgb)-stats.y)-.035)/.12,0.,1.);
  o=vec4(0.,0.,0.,t*t*(3.-2.*t));
}\`,M0=\`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uImage;
uniform ivec2 uStep;
uniform int uRadius;
out vec4 o;
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(uImage,0)-1;
  float sum=0.,total=0.;
  for(int k=-16;k<=16;k++){
    if(k<-2*uRadius||k>2*uRadius)continue;
    float w=float(2*uRadius+1-abs(k));
    sum+=texelFetch(uImage,clamp(at+uStep*k,ivec2(0),last),0).a*w;total+=w;
  }
  o=vec4(texelFetch(uImage,at,0).r,0.,0.,sum/total);
}\`,Ro=new WeakMap,gs=e=>{Ro.delete(e)};function vs(e){if(!e.getExtension("EXT_color_buffer_float")||!e.getExtension("EXT_float_blend"))return null;let t=(M,S=g0)=>{let a=(V,re)=>{let ae=e.createShader(V);return e.shaderSource(ae,re),e.compileShader(ae),ae},T=e.createProgram(),R=a(e.VERTEX_SHADER,S),N=a(e.FRAGMENT_SHADER,M);if(e.attachShader(T,R),e.attachShader(T,N),e.linkProgram(T),e.deleteShader(R),e.deleteShader(N),!e.getProgramParameter(T,e.LINK_STATUS))return e.deleteProgram(T),null;let z=new Map;return{program:T,at:V=>(z.has(V)||z.set(V,e.getUniformLocation(T,V)),z.get(V))}},r=Ro.get(e);r||Ro.set(e,r=new Map);let o=r,s=(M,S)=>{let a=o.get(M);if(a)return a;let T=S();if(!T)throw new Error("The glyph field could not build its GPU measure.");return o.set(M,T),T},i=[],c=(M,S,a,T)=>{let R=e.createTexture(),N=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,R);for(let[V,re]of[[e.TEXTURE_MIN_FILTER,T],[e.TEXTURE_MAG_FILTER,T],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,V,re);let z={texture:R,buffer:N,width:0,height:0,format:M,type:S,base:a};return i.push(z),z},n=(M,S,a)=>{let T=M;M.width===S&&M.height===a||(M.width=S,M.height=a,e.bindTexture(e.TEXTURE_2D,M.texture),e.texImage2D(e.TEXTURE_2D,0,T.format,S,a,0,T.base,T.type,null),e.bindFramebuffer(e.FRAMEBUFFER,M.buffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,M.texture,0))},u=null,f=null,d=null,h=null,w=null,v=null,b=e.createVertexArray(),A=(M,S)=>{e.bindFramebuffer(e.FRAMEBUFFER,S.buffer),e.viewport(0,0,S.width,S.height),e.useProgram(M.program)},y=(M,S,a)=>{e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,M),e.uniform1i(S.at(a),11)};return{get levels(){return f?.texture??null},get scope(){return v?.texture??null},measureLevels(M,S,a){let T=pa(S,a,128),R=s("histogram",()=>t(x0,v0)),N=s("levels",()=>t(b0));u??(u=c(e.R32F,e.FLOAT,e.RED,e.NEAREST)),f??(f=c(e.RGBA32F,e.FLOAT,e.RGBA,e.NEAREST)),n(u,256,1),n(f,1,1),A(R,u),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),y(M,R,"uSource"),e.uniform1i(R.at("uLevel"),T.level),e.uniform1i(R.at("uWidth"),T.width),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.bindVertexArray(b),e.drawArrays(e.POINTS,0,T.width*T.height),e.disable(e.BLEND),A(N,f),y(u.texture,N,"uHistogram"),e.drawArrays(e.TRIANGLES,0,3)},measureScope(M,S,a){let T=pa(S,a,128),R=Math.min(128,T.width),N=Math.min(128,T.height),z=s("stats",()=>t(y0)),V=s("subject",()=>t(E0)),re=s("blur",()=>t(M0));d??(d=c(e.RGBA32F,e.FLOAT,e.RGBA,e.NEAREST)),h??(h=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.NEAREST)),w??(w=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.NEAREST)),v??(v=c(e.RGBA8,e.UNSIGNED_BYTE,e.RGBA,e.LINEAR)),n(d,1,1),n(h,R,N),n(w,R,N),n(v,R,N),e.bindVertexArray(b),A(z,d),y(M,z,"uSource"),e.uniform1i(z.at("uLevel"),T.level),e.uniform2i(z.at("uSize"),R,N),e.drawArrays(e.TRIANGLES,0,3),A(V,h),y(M,V,"uSource"),e.uniform1i(V.at("uLevel"),T.level),e.activeTexture(e.TEXTURE12),e.bindTexture(e.TEXTURE_2D,d.texture),e.uniform1i(V.at("uStats"),12),e.drawArrays(e.TRIANGLES,0,3);let ae=Math.min(8,Math.max(1,Math.round(Math.min(R,N)*.02)));A(re,w),y(h.texture,re,"uImage"),e.uniform2i(re.at("uStep"),1,0),e.uniform1i(re.at("uRadius"),ae),e.drawArrays(e.TRIANGLES,0,3),A(re,v),y(w.texture,re,"uImage"),e.uniform2i(re.at("uStep"),0,1),e.drawArrays(e.TRIANGLES,0,3)},dispose(){for(let M of i)e.deleteTexture(M.texture),e.deleteFramebuffer(M.buffer);b&&e.deleteVertexArray(b),i.length=0,u=f=d=h=w=v=null}}}var w0=\`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}\`,dr=new Set,xs=new Set,Lt=0,Io=0,bs=null,ya=120,Ps=new Float64Array(ya),hr=0,Bs=(e=hr)=>{let t=Math.min(e,hr),r=new Array(t);for(let o=0;o<t;o++)r[o]=Ps[(Gr-t+o)%ya];return r},ur=0,Gr=0,Dr=1,ga=0,ys=0;function A0(e){Lt=0,ur&&e>ur&&(Ps[Gr%ya]=e-ur,Gr++,hr<ya&&hr++),ur=e,Io=performance.now();let t=dr;dr=xs,xs=t;for(let o of t)try{o(e)}catch(s){typeof console<"u"&&console.error(s)}t.clear(),Ct?.endFrame(e);let r=performance.now()-Io;if(ga=ga*.9+r*.1,e-ys>500){ys=e;let o=Is(),s=!!Ct?.overloaded;(ga>o*.5||s)&&Dr<3?Dr++:ga<o*.2&&!s&&Dr>1&&Dr--}dr.size||(ur=0)}var Ds=()=>Dr;function Uo(e){dr.add(e),Lt&&bs!==requestAnimationFrame&&(Lt=0),Lt||(bs=requestAnimationFrame,Lt=requestAnimationFrame(A0))}function No(e){dr.delete(e),!dr.size&&Lt&&(cancelAnimationFrame(Lt),Lt=0,ur=0)}var Es=1e3/60,Ms=-1/0;function Is(){if(hr<20)return 1e3/60;if(Gr-Ms<15)return Es;Ms=Gr;let e=Bs().sort((t,r)=>t-r);return Es=Math.min(1e3/60,Math.max(1e3/360,e[Math.floor(e.length*.2)]))}var Hr=new Set,Oo=new Set,zo=new Set,Gs=new Set,Qo=new Set,ba=new Map,Lo=!1,ws=null,Co=null,Po=null,va=null,As=e=>{let t=null;for(let r of Hr){if(r.target===window){(!r.near||r.near()||r.inside)&&r.move(e);continue}t??(t=e.composedPath()),t.includes(r.target)?(r.inside=!0,r.move(e)):r.inside&&(r.inside=!1,r.leave())}},T0=()=>{for(let e of Hr)e.inside=!1,e.leave()},F0=()=>{for(let e of[...Oo])e()},S0=()=>{for(let e of[...zo])e()},Ts=()=>{for(let e of[...Gs])e()},k0=e=>{for(let t of[...Qo])t(e)},Fs=e=>{Go=-1,queueMicrotask?.(Qs);let t=e.currentTarget??(typeof document>"u"?null:document);for(let r of[...(t&&ba.get(t))??[]])r()},R0=()=>typeof document>"u"?void 0:document.fonts;function Ss(){let e=Hr.size+Oo.size+zo.size+Gs.size+Qo.size>0;if(typeof document>"u"||(ws!==document&&(Lo=!1,ws=document,Co=Po=null,va=null),e===Lo))return;Lo=e;let t=e?"addEventListener":"removeEventListener";if(typeof window<"u"&&(window[t]?.("pointermove",As,{capture:!0,passive:!0}),window[t]?.("pointerdown",As,{capture:!0,passive:!0})),document[t]?.("pointerleave",T0),document[t]?.("visibilitychange",F0),R0()?.[t]?.("loadingdone",k0),Co??(Co=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null),Po??(Po=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null),Co?.[t]?.("change",S0),Po?.[t]?.("change",Ts),e){va??(va=typeof MutationObserver=="function"?new MutationObserver(Ts):null);for(let r of[document.documentElement,document.body])r&&va?.observe(r,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]})}else va?.disconnect()}var Ur=(e,t)=>(e.add(t),Ss(),()=>{e.delete(t)&&Ss()});function Hs(e){let t=e.target;if(typeof window>"u"||t===window||typeof document>"u")return Ur(Hr,e);let r=t,o=r.getRootNode?.();if(r.ownerDocument===document&&(!o||o===document))return Ur(Hr,e);let s=e.move,i=()=>e.leave();return r.addEventListener("pointermove",s,{passive:!0}),r.addEventListener("pointerdown",s,{passive:!0}),r.addEventListener("pointerleave",i),()=>{r.removeEventListener("pointermove",s),r.removeEventListener("pointerdown",s),r.removeEventListener("pointerleave",i)}}var Us=e=>Ur(Oo,e),Ns=e=>Ur(zo,e);var Os=e=>Ur(Qo,e);function zs(e){if(typeof document>"u")return()=>{};let t=document,r=ba.get(t);return r||(ba.set(t,r=new Set),t.addEventListener?.("close",Fs,!0)),r.add(e),()=>{!r.delete(e)||r.size||(ba.delete(t),t.removeEventListener?.("close",Fs,!0))}}var Go=-1,Bo=null;function L0(){if(typeof document>"u")return null;let e=typeof performance<"u"?Math.floor(performance.now()/8):0;if(e!==Go){Go=e;try{let t=document.querySelectorAll("dialog:modal");Bo=t.length?t[t.length-1]:null}catch{Bo=null}}return Bo}function Or(e){let t=L0();if(!t)return!1;for(let d=e;d;){if(t.contains(d))return!1;let h=d.getRootNode?.();d=h&&h!==d&&"host"in h?h.host:null}let r=t.getBoundingClientRect(),o=e.getBoundingClientRect(),s=typeof innerWidth=="number"?innerWidth:o.right,i=typeof innerHeight=="number"?innerHeight:o.bottom,c=Math.max(o.left,0),n=Math.max(o.top,0),u=Math.min(o.right,s),f=Math.min(o.bottom,i);return u<=c||f<=n?!0:r.left<=c+1&&r.top<=n+1&&r.right>=u-1&&r.bottom>=f-1}var fr=new Map,Ir=0;function Qs(){for(let[e,t]of[...fr]){if(e.isConnected===!1){fr.delete(e);continue}if(!Or(e)){fr.delete(e);for(let r of t)r()}}!fr.size&&Ir&&(clearInterval(Ir),Ir=0)}function Xo(e,t){let r=fr.get(e);r||fr.set(e,r=new Set),r.add(t),!Ir&&typeof setInterval=="function"&&(Ir=setInterval(Qs,250))}var Pr=new Map,Br=null,Do=new Map,Xs=e=>t=>{for(let r of t)for(let o of[...e.get(r.target)??[]])o(r)},_s=(e,t,r)=>{let o=e.get(t);return o?(o.add(r),!1):(e.set(t,new Set([r])),!0)},js=(e,t,r)=>{let o=e.get(t);return!o?.delete(r)||o.size?!1:(e.delete(t),!0)};function Ea(e,t){return typeof ResizeObserver!="function"?()=>{}:(Br??(Br=new ResizeObserver(Xs(Pr))),_s(Pr,e,t)?Br.observe(e):queueMicrotask(()=>{Pr.get(e)?.has(t)&&t({target:e})}),()=>{js(Pr,e,t)&&Br?.unobserve(e),Pr.size||(Br?.disconnect(),Br=null)})}function Ks(e,t,r){if(typeof IntersectionObserver!="function")return()=>{};let o=Do.get(t);if(!o){let c=new Map;o={observer:new IntersectionObserver(Xs(c),{rootMargin:t}),watch:c},Do.set(t,o)}let{observer:s,watch:i}=o;return _s(i,e,r)||s.unobserve(e),s.observe(e),()=>{js(i,e,r)&&s.unobserve(e),i.size||(s.disconnect(),Do.delete(t))}}var ks=new WeakMap;function _o(e){let t=ks.get(e);if(t)return t;let r={activeTexture:e.activeTexture.bind(e),bindTexture:e.bindTexture.bind(e),deleteTexture:e.deleteTexture.bind(e),useProgram:e.useProgram.bind(e),deleteProgram:e.deleteProgram.bind(e),bindFramebuffer:e.bindFramebuffer.bind(e),deleteFramebuffer:e.deleteFramebuffer.bind(e),viewport:e.viewport.bind(e),pixelStorei:e.pixelStorei.bind(e)},o=e.TEXTURE0,s=e.TEXTURE_2D,i=e.FRAMEBUFFER,c=[],n=-1,u,f,d="",h=new Map,w=()=>{c.length=0,n=-1,u=void 0,f=void 0,d="",h.clear()},v=e;return v.activeTexture=b=>{let A=b-o;A!==n&&(n=A,r.activeTexture(b))},v.bindTexture=(b,A)=>{if(b===s&&n>=0){if(c[n]===A)return;c[n]=A}else b===s&&(c.length=0);r.bindTexture(b,A)},v.deleteTexture=b=>{for(let A=0;A<c.length;A++)c[A]===b&&(c[A]=void 0);r.deleteTexture(b)},v.useProgram=b=>{b!==u&&(u=b,r.useProgram(b))},v.deleteProgram=b=>{b===u&&(u=void 0),r.deleteProgram(b)},v.bindFramebuffer=(b,A)=>{if(b===i){if(A===f)return;f=A}else f=void 0;r.bindFramebuffer(b,A)},v.deleteFramebuffer=b=>{b===f&&(f=void 0),r.deleteFramebuffer(b)},v.pixelStorei=(b,A)=>{h.get(b)!==A&&(h.set(b,A),r.pixelStorei(b,A))},v.viewport=(b,A,y,M)=>{let S=\`\${b},\${A},\${y},\${M}\`;S!==d&&(d=S,r.viewport(b,A,y,M))},ks.set(e,w),w}var C0=3e3,Rs=256*1024*1024,P0=32,xa=[1,.85,.7,.58,.5],Nr=class{constructor(t,r){this.gl=t;this.onChange=r;this.level=0;this.overloaded=!1;this.queries=[];this.open=null;this.drew=!1;this.gpuMs=[];this.cpuMs=[];this.changedAt=0;this.checkedAt=-1/0;this.frameNo=0;this.timer=t.getExtension("EXT_disjoint_timer_query_webgl2")}begin(){if(!this.drew&&(this.drew=!0,this.timer&&!this.open&&this.queries.length<4&&(this.frameNo++&7)===0)){let t=this.gl.createQuery();t&&(this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,t),this.open=t)}}end(t,r){let o=this.gl,s=this.timer;if(this.drew&&(this.cpuMs.push(r),this.cpuMs.length>60&&this.cpuMs.shift(),s&&this.open&&(o.endQuery(s.TIME_ELAPSED_EXT),this.queries.push({query:this.open,frame:t}),this.open=null)),this.drew=!1,s&&this.queries.length&&o.getQueryParameter(this.queries[0].query,o.QUERY_RESULT_AVAILABLE)){let i=o.getParameter(s.GPU_DISJOINT_EXT);for(;this.queries.length&&o.getQueryParameter(this.queries[0].query,o.QUERY_RESULT_AVAILABLE);){let{query:c}=this.queries.shift();i||(this.gpuMs.push(o.getQueryParameter(c,o.QUERY_RESULT)/1e6),this.gpuMs.length>60&&this.gpuMs.shift()),o.deleteQuery(c)}}this.adapt(t)}skip(){this.drew=!1}reset(){this.queries=[],this.open=null,this.gpuMs=[],this.cpuMs=[]}adapt(t){if(t-this.checkedAt<250)return;this.checkedAt=t;let r=Is(),o=this.gpuMs.length>=5&&Math.min(...this.gpuMs.slice(-5))>r*1.5,s=this.gpuMs.length>=10||o?this.gpuMs:null,i;if(s)i=s.slice().sort((n,u)=>n-u)[Math.floor(s.length*.75)]/r;else{if(hr<30||this.cpuMs.length<10)return;let n=Bs(30).sort((f,d)=>f-d),u=this.cpuMs.slice().sort((f,d)=>f-d)[this.cpuMs.length>>1];i=n[Math.floor(n.length*.75)]/r>1.6&&u<r*.5?1:.5}if(this.overloaded=i>.8&&this.atMinimum,t-this.changedAt<(i>.8?800:4e3))return;let c=this.level;i>2?c=xa.length-1:i>.8&&c<xa.length-1?c++:i<.3&&c>0&&c--,c!==this.level&&(this.level=c,this.changedAt=t,this.gpuMs=[],this.cpuMs=[],this.onChange())}get scale(){return xa[this.level]}get atMinimum(){return this.level===xa.length-1}},Ho=class{constructor(){this.lost=!1;this.programs=new Map;this.atlases=new Map;this.vertex=null;this.vao=null;this.clients=new Set;this.parallel=null;this.lostTimer=0;this.renderer="";this.forgetState=()=>{};this.onLost=t=>{t.preventDefault(),this.lost=!0,this.forgetState(),this.reset();for(let r of[...this.clients])r.lost();clearTimeout(this.lostTimer),this.lostTimer=setTimeout(()=>{if(this.lost){this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored);try{this.create()}catch{return}this.restored()}},1e3)};this.onRestored=()=>{clearTimeout(this.lostTimer),this.lost=!1,this.forgetState(),this.restored()};this.idleTimer=0;this.create()}create(){let t=null,r=null,o={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"};if(typeof document<"u"&&(t=document.createElement("canvas"),r=t.getContext("webgl2",o)),!r&&typeof OffscreenCanvas=="function")try{t=new OffscreenCanvas(1,1),r=t.getContext("webgl2",o)}catch{r=null}if(!r||!t)throw new Error("WebGL2 is not available for the glyph field.");this.canvas=t,this.gl=r,this.forgetState=_o(r),this.lost=!1,t.width=t.height=1,this.parallel=r.getExtension("KHR_parallel_shader_compile");let s=this.frames?.level??0;this.frames=new Nr(r,()=>{for(let n of[...this.clients])n.rescale()}),this.frames.level=s;let i=r.getExtension("WEBGL_debug_renderer_info");this.renderer=String(r.getParameter(i?i.UNMASKED_RENDERER_WEBGL:r.RENDERER)??""),t.addEventListener?.("webglcontextlost",this.onLost),t.addEventListener?.("webglcontextrestored",this.onRestored);let c=!r.getExtension("EXT_color_buffer_float")&&!r.getExtension("EXT_color_buffer_half_float");this.program(ha(c)),this.program(Cr(0))}restored(){for(let t of[...this.clients])t.restored()}reset(){this.programs.clear(),this.atlases.clear(),this.vertex=null,this.vao=null,this.frames.reset()}join(t){this.clients.add(t),clearTimeout(this.idleTimer)}leave(t){if(this.clients.delete(t),this.clients.size){this.fit();return}this.lost||(this.canvas.width=this.canvas.height=1,this.frames.level=0),clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.clients.size||this.dispose()},C0)}dispose(){if(clearTimeout(this.lostTimer),this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored),!this.lost)try{this.gl.getExtension("WEBGL_lose_context")?.loseContext()}catch{}this.reset(),Ct===this&&(Ct=null)}program(t){let r=this.programs.get(t);if(r)return r;let o=this.gl,s=(u,f)=>{let d=o.createShader(u);return o.shaderSource(d,f),o.compileShader(d),d};this.vertex??(this.vertex=s(o.VERTEX_SHADER,w0));let i=o.createProgram(),c=s(o.FRAGMENT_SHADER,t);o.attachShader(i,this.vertex),o.attachShader(i,c),o.linkProgram(i);let n={program:i,locations:null,fragment:c};return this.programs.set(t,n),n}linked(t,r=!1){if(t.locations)return!0;let o=this.gl;if(!r&&this.parallel&&!o.getProgramParameter(t.program,this.parallel.COMPLETION_STATUS_KHR))return!1;if(!o.getProgramParameter(t.program,o.LINK_STATUS)){if(o.isContextLost())return!1;throw new Error(t.fragment&&o.getShaderInfoLog(t.fragment)||o.getProgramInfoLog(t.program)||"Glyph field program failed to link.")}let s={};for(let i=o.getProgramParameter(t.program,o.ACTIVE_UNIFORMS)-1;i>=0;i--){let c=o.getActiveUniform(t.program,i).name.replace(/\\[0\\]$/,"");s[c]=o.getUniformLocation(t.program,c)}return t.locations=s,!0}get canCompileInParallel(){return!!this.parallel}vertexArray(){return this.vao??(this.vao=this.gl.createVertexArray())}atlas(t,r,o){let s=this.atlases.get(t);if(s)s.refs||(this.atlases.delete(t),this.atlases.set(t,s));else{let i=this.gl,c=i.createTexture();i.bindTexture(i.TEXTURE_2D,c);for(let[n,u]of[[i.TEXTURE_MIN_FILTER,i.NEAREST],[i.TEXTURE_MAG_FILTER,i.NEAREST],[i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE],[i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE]])i.texParameteri(i.TEXTURE_2D,n,u);s={key:t,texture:c,refs:0,final:!1,users:new Set,bytes:0},this.atlases.set(t,s),this.paintAtlas(s,r)}return s.refs++,s.users.add(o),s}hasAtlas(t){return this.atlases.has(t)}paintAtlas(t,r){let o=this.gl,{image:s,final:i}=r();o.bindTexture(o.TEXTURE_2D,t.texture),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA8,o.RGBA,o.UNSIGNED_BYTE,s),t.bytes=s.width*s.height*4,t.final=i;for(let c of[...t.users])c()}releaseAtlas(t,r){!t||!t.users.delete(r)||--t.refs>0||this.evictAtlases()}evictAtlases(){let t=[...this.atlases.values()].filter(o=>!o.refs),r=t.length-P0;for(let o of t){if(r<=0&&!this.overBudget)break;r--,this.atlases.delete(o.key),this.lost||this.gl.deleteTexture(o.texture)}}fit(){if(this.lost)return;let t=1,r=1;for(let i of this.clients){let[c,n]=i.size();t=Math.max(t,c),r=Math.max(r,n)}let o=this.canvas,s=i=>Math.ceil(i/256)*256;o.width*o.height>s(t)*s(r)*2&&(o.width=s(t),o.height=s(r))}get bytes(){let t=this.canvas.width*this.canvas.height*4*2;for(let r of this.clients)t+=r.bytes();for(let r of this.atlases.values())t+=r.bytes;return t}get overBudget(){return this.bytes>Rs}get roomy(){return this.bytes<Rs*.85}begin(t,r){let o=this.canvas;if(o.width<t||o.height<r){let s=i=>Math.ceil(i/256)*256;o.width=Math.max(o.width,s(t)),o.height=Math.max(o.height,s(r))}this.frames.begin()}present(t,r,o){t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(this.canvas,0,this.canvas.height-o,r,o,0,0,r,o)}endFrame(t){if(this.lost){this.frames.skip();return}this.frames.end(t,performance.now()-Io)}get level(){return this.frames.level}get overloaded(){return this.frames.overloaded}get scale(){return this.frames.scale}get atMinimum(){return this.frames.atMinimum}},Ct=null,Ls=!1;function qs(){if(Ct||Ls)return Ct;try{Ct=new Ho}catch{Ls=!0}return Ct}var Cs=new WeakSet,Ys=(e,t)=>{t?Cs.add(e):Cs.delete(e)};var B0=/^[\\u1100-\\u115f\\u2e80-\\ua4cf\\uac00-\\ud7a3\\uf900-\\ufaff\\ufe30-\\ufe4f\\uff00-\\uff60\\uffe0-\\uffe6]|^[\\u{20000}-\\u{3fffd}]/u,Ma=e=>B0.test(e),Ws='"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", YuGothic, "Noto Sans JP", "Noto Sans CJK JP", Meiryo, sans-serif';var wa=class{constructor(t,r,o){this.previous=null;this.peak=0;this.width=t,this.height=r,this.span=o??Math.min(t,r);let s=t*r;this.pixels=new Uint8Array(s*4),this.signal=new Float32Array(s),this.offsetX=new Float32Array(s),this.offsetY=new Float32Array(s),this.driftX=new Float32Array(s),this.driftY=new Float32Array(s),this.u=new Float32Array(s),this.v=new Float32Array(s),this.ink=new Float32Array(s),this.a=new Float32Array(s),this.b=new Float32Array(s),this.c=new Float32Array(s),this.pressure=new Float32Array(s),this.pressureNext=new Float32Array(s),this.divergence=new Float32Array(s),this.curl=new Float32Array(s)}get active(){return this.peak>2e-4}clear(){for(let t of[this.u,this.v,this.ink,this.a,this.b,this.c,this.pressure,this.pressureNext,this.divergence,this.curl,this.signal,this.pixels,this.offsetX,this.offsetY,this.driftX,this.driftY])t.fill(0);this.previous=null,this.peak=0}leave(){this.previous=null}move(t,r,o,s=performance.now()){if(!Number.isFinite(t+r+o+s))return;t=Math.max(0,Math.min(1,t)),r=Math.max(0,Math.min(1,r)),o=Math.max(.1,Math.min(1,o));let i=this.previous;if(this.previous={x:t,y:r,time:s},!i)return;let c=(t-i.x)*(this.width-1),n=(r-i.y)*(this.height-1),u=Math.hypot(c,n);if(u<.001)return;let f=this.span,d=s>i.time?Math.max(1/240,(s-i.time)/1e3):1/60,h=Math.min(12,u/f/d),w=1-Math.exp(-h/2.2),v=f*(.022+o*.075)*(.65+w*.95),b=Math.min(128,Math.max(1,Math.ceil(u/(v*.4)))),A=u/v*(.32+w*.22)/b,y=c/u,M=n/u,S=-M,a=y,T=u*(2+w*18)/b;for(let R=0;R<b;R++){let N=(R+.5)/b,z=(i.x+(t-i.x)*N)*(this.width-1),V=(i.y+(r-i.y)*N)*(this.height-1),re=Math.max(1,Math.floor(z-v*3)),ae=Math.min(this.width-2,Math.ceil(z+v*3)),D=Math.max(1,Math.floor(V-v*3)),Y=Math.min(this.height-2,Math.ceil(V+v*3));for(let O=D;O<=Y;O++)for(let k=re;k<=ae;k++){let I=((k-z)*y+(O-V)*M)/v,j=((k-z)*S+(O-V)*a)/v,Z=Math.exp(-I*I*.65-j*j*1.7),P=O*this.width+k;this.ink[P]=1-(1-this.ink[P])*Math.exp(-Z*A);let _=1-j*j*.55,J=I*j*.7;this.u[P]=Math.max(-80,Math.min(80,this.u[P]+(y*_+S*J)*Z*T)),this.v[P]=Math.max(-80,Math.min(80,this.v[P]+(M*_+a*J)*Z*T))}}this.peak=1}read(t,r,o){r=Math.max(.5,Math.min(this.width-1.5,r)),o=Math.max(.5,Math.min(this.height-1.5,o));let s=r|0,i=o|0,c=r-s,n=o-i,u=i*this.width+s;return(t[u]*(1-c)+t[u+1]*c)*(1-n)+(t[u+this.width]*(1-c)+t[u+this.width+1]*c)*n}sample(t,r){return this.read(this.signal,t*(this.width-1),r*(this.height-1))}displacement(t,r,o){o[0]=this.read(this.offsetX,t*(this.width-1),r*(this.height-1)),o[1]=this.read(this.offsetY,t*(this.width-1),r*(this.height-1))}step(t){if(!this.active||!Number.isFinite(t))return;let r=Math.max(0,Math.min(.05,t)),o=this.width,s=this.height;for(;r>1e-7;){let i=Math.min(.016666666666666666,r);r-=i;let c=Math.exp(-1.9*i),n=Math.exp(-3.2*i);for(let f=1;f<s-1;f++)for(let d=1;d<o-1;d++){let h=f*o+d,w=Math.max(.5,Math.min(o-1.5,d-this.u[h]*i)),v=Math.max(.5,Math.min(s-1.5,f-this.v[h]*i)),b=w|0,A=v|0,y=w-b,M=v-A,S=A*o+b,a=(1-y)*(1-M),T=y*(1-M),R=(1-y)*M,N=y*M;this.a[h]=(this.u[S]*a+this.u[S+1]*T+this.u[S+o]*R+this.u[S+o+1]*N)*c,this.b[h]=(this.v[S]*a+this.v[S+1]*T+this.v[S+o]*R+this.v[S+o+1]*N)*c,this.c[h]=(this.ink[S]*a+this.ink[S+1]*T+this.ink[S+o]*R+this.ink[S+o+1]*N)*n}[this.u,this.a]=[this.a,this.u],[this.v,this.b]=[this.b,this.v],[this.ink,this.c]=[this.c,this.ink];for(let f=1;f<s-1;f++)for(let d=1;d<o-1;d++){let h=f*o+d;this.curl[h]=(this.v[h+1]-this.v[h-1]-this.u[h+o]+this.u[h-o])*.5}for(let f=1;f<s-1;f++)for(let d=1;d<o-1;d++){let h=f*o+d,w=Math.abs(this.curl[h+1])-Math.abs(this.curl[h-1]),v=Math.abs(this.curl[h+o])-Math.abs(this.curl[h-o]),b=Math.hypot(w,v)+1e-4,A=this.curl[h]*i*10,y=Math.hypot(this.u[h],this.v[h]);this.u[h]+=v/b*A,this.v[h]-=w/b*A;let M=Math.min(1,y/(Math.hypot(this.u[h],this.v[h])+1e-6));this.u[h]*=M,this.v[h]*=M,this.divergence[h]=-.5*(this.u[h+1]-this.u[h-1]+this.v[h+o]-this.v[h-o])}this.pressure.fill(0);for(let f=0;f<4;f++){for(let d=1;d<s-1;d++)for(let h=1;h<o-1;h++){let w=d*o+h;this.pressureNext[w]=(this.divergence[w]+this.pressure[w-1]+this.pressure[w+1]+this.pressure[w-o]+this.pressure[w+o])*.25}[this.pressure,this.pressureNext]=[this.pressureNext,this.pressure]}let u=0;for(let f=1;f<s-1;f++)for(let d=1;d<o-1;d++){let h=f*o+d;this.u[h]=Math.max(-80,Math.min(80,this.u[h]-(this.pressure[h+1]-this.pressure[h-1])*.5)),this.v[h]=Math.max(-80,Math.min(80,this.v[h]-(this.pressure[h+o]-this.pressure[h-o])*.5)),this.driftX[h]+=(this.u[h]*3.6-58*this.offsetX[h]-12*this.driftX[h])*i,this.driftY[h]+=(this.v[h]*3.6-58*this.offsetY[h]-12*this.driftY[h])*i,this.offsetX[h]=Math.max(-2,Math.min(2,this.offsetX[h]+this.driftX[h]*i)),this.offsetY[h]=Math.max(-2,Math.min(2,this.offsetY[h]+this.driftY[h]*i)),this.signal[h]=1-Math.exp(-Math.hypot(this.u[h],this.v[h])*.06-this.ink[h]*.16),u=Math.max(u,this.signal[h])}this.peak=u}if(!this.active){this.clear();return}for(let i=0;i<this.ink.length;i++){let c=Math.round(Math.min(1,this.signal[i])*65535);this.pixels[i*4]=c>>>8,this.pixels[i*4+1]=c&255,this.pixels[i*4+2]=Math.round(128+this.offsetX[i]*63.5),this.pixels[i*4+3]=Math.round(128+this.offsetY[i]*63.5)}}};var Vs=e=>e==="subject"||e==="outside"?e:"all";function Fe(e,t,r,o,s){if(!(s<1))for(let i=0;i<2;i++){for(let c=0;c<o;c++){let n=0,u=c*r;for(let f=-s;f<=s;f++)n+=e[u+Math.max(0,Math.min(r-1,f))];for(let f=0;f<r;f++)t[u+f]=n/(s*2+1),n+=e[u+Math.min(r-1,f+s+1)]-e[u+Math.max(0,f-s)]}for(let c=0;c<r;c++){let n=0;for(let u=-s;u<=s;u++)n+=t[Math.max(0,Math.min(o-1,u))*r+c];for(let u=0;u<o;u++)e[u*r+c]=n/(s*2+1),n+=t[Math.min(o-1,u+s+1)*r+c]-t[Math.max(0,u-s)*r+c]}}}var jo=new Float32Array(0);function Aa(e,t,r,o,s){let i=t*r,c=s&&s.width===t&&s.height===r?s:{width:t,height:r,subject:new Float32Array(i),depth:new Float32Array(i),key:"none"},{subject:n,depth:u}=c,f=0;for(let b=0;b<i;b++)e[b*4+3]<250&&f++;let d=b=>(e[b*4]*.2126+e[b*4+1]*.7152+e[b*4+2]*.0722)/255,h="none",w=0;if(f>i*.01)h="alpha";else if(o)h="mask";else{let b=0,A=0,y=0,M=Math.max(1,Math.round(Math.min(t,r)*.03));for(let a=0;a<r;a++)for(let T=0;T<t;T++){if(T>=M&&a>=M&&T<t-M&&a<r-M)continue;let R=d(a*t+T);b+=R,A+=R*R,y++}w=b/Math.max(1,y),Math.sqrt(Math.max(0,A/Math.max(1,y)-w*w))<.07&&(h="ground")}for(let b=0;b<i;b++){let A=e[b*4+3]/255,y=d(b),M=1;if(h==="alpha")M=A;else if(h==="ground"){let S=Math.max(0,Math.min(1,(Math.abs(y-w)-.035)/.12));M=S*S*(3-2*S)}n[b]=M*(o?Math.max(0,Math.min(1,o[b])):1),u[b]=y*A}c.key=h,jo.length<i&&(jo=new Float32Array(i));let v=jo;return Fe(n,v,t,r,Math.max(1,Math.round(Math.min(t,r)*.02))),Fe(u,v,t,r,Math.max(1,Math.round(Math.min(t,r)*.035))),c}var Js=[24,32,48];var Zs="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",$s=[{name:"stem",shape:[24,16,1,1],dilation:1,groups:1,scale:[.007765,.004295,.003763,.004847,.00686,.002799,.004795,.003492,.004368,.009102,.006414,.006763,.003809,.004763,.003316,.005242,.003964,.003699,.007256,.003459,.005462,.005377,.004727,.008489],bias:[.07757,-.05202,-.14808,.11113,-.15176,-.02795,.07132,-.1519,-.07628,.11743,.28978,-.16471,-.02394,.06179,-.14768,-.22073,.24582,.01748,.02088,.04293,.06296,.10637,.29037,.1043]},{name:"e1a_dw",shape:[24,1,3,3],dilation:1,groups:24,scale:[.006644,.004447,.004214,.006014,.002715,.003442,.003953,.003874,.002584,.003785,.002883,.004843,.001788,.003154,.003895,.002611,.002268,.004237,.004561,.002901,.003318,.002519,.004052,.002615],bias:[.14448,.05706,-.25744,-.07782,.01574,.2411,.03124,-.08522,-.0978,.13706,-.34316,.14283,.29015,-.07471,.13334,-.03834,-.12367,-.17313,-.12263,-.14592,.27819,.18567,.10989,.09643]},{name:"e1a_pw",shape:[24,24,1,1],dilation:1,groups:1,scale:[.004254,.003997,.002767,.003074,.005351,.004644,.003354,.002467,.002318,.00295,.006597,.00179,.003085,.003113,.003134,.00343,.004729,.003949,.006176,.002813,.003946,.003652,.004187,.003145],bias:[-.13344,.11414,-.13276,-.04317,.04896,.16717,-.10642,.07118,-.01483,.09221,.10577,.11982,.10581,-.06335,-.03225,.04049,.17749,-.09142,-.12007,.22339,.05759,.19754,.19901,.1788]},{name:"e1b_dw",shape:[24,1,3,3],dilation:2,groups:24,scale:[.003873,.004529,.004993,.003272,.003508,.002865,.002538,.001889,.003025,.003064,.003077,.003047,.00289,.002472,.003815,.002402,.003089,.002815,.004366,.003214,.003728,.003881,.004977,.00471],bias:[-.01627,.30837,.15677,.11573,-.06566,-.06209,-.03645,.08037,.03971,.23503,-.15976,.00445,-.02163,.17573,.2761,-.29983,-.15149,-.26656,.16885,.0057,.14919,.0744,-.00912,-.18949]},{name:"e1b_pw",shape:[24,24,1,1],dilation:1,groups:1,scale:[.002628,.001773,.002199,.002083,.003535,.002831,.001868,.002393,.002649,.002779,.003698,.002834,.002166,.002386,.002484,.002517,.002848,.00391,.00422,.002144,.002324,.002376,.002285,.002613],bias:[.1415,-.08616,.14205,.17381,-.04634,.13491,.00585,-.04852,-.08988,.04516,.01819,.12005,.25348,.23555,-.0341,-.16466,.04223,.06673,-.08582,-.10698,-.1211,-.1053,.02842,-.02993]},{name:"e2_in",shape:[32,24,1,1],dilation:1,groups:1,scale:[.003598,.002244,.004868,.003334,.002446,.002793,.002423,.003592,.005041,.00418,.007695,.005171,.003682,.004872,.00492,.008483,.005573,.005612,.003156,.005195,.003772,.004395,.003171,.004017,.008266,.00678,.004368,.00369,.002394,.005223,.004835,.004368],bias:[.05102,.03841,.03142,-.09276,-.02637,-.03494,.1378,-.11551,-.07918,.22141,-.2028,-.22774,-.22785,.11842,.28534,.1213,.16104,.2609,-.05516,.13811,.25961,-.07656,-.08771,.20174,.03798,.15428,.22977,-.04939,-.14421,.07897,-.11298,-.01201]},{name:"e2a_dw",shape:[32,1,3,3],dilation:1,groups:32,scale:[.004076,.003943,.004306,.005085,.002855,.003194,.003986,.004939,.004703,.001447,.00519,.004915,.004482,.004243,.003487,.002993,.006397,.002561,.006313,.003389,.005043,.002983,.00539,.003096,.006824,.003816,.004743,.006589,.004802,.003781,.003664,.003909],bias:[-.05541,.04859,-.01119,-.23958,-.03571,.2553,-.02917,.15064,-.3318,.01435,-.1677,-.02175,-.35664,-.09117,-.2229,-.18878,.2418,-.1624,-.07989,.06058,.1337,-.03579,.21709,-.08658,-.03076,-.09491,.09531,-.03961,.08692,.05853,.14245,.18531]},{name:"e2a_pw",shape:[32,32,1,1],dilation:1,groups:1,scale:[.003333,.003126,.002922,.003807,.003611,.003051,.005515,.00238,.003194,.003866,.006246,.003626,.006136,.00897,.002802,.005,.002225,.00366,.003341,.006067,.00336,.002365,.004703,.003767,.003298,.004153,.004406,.006016,.004542,.003706,.003582,.003007],bias:[-.07518,-.0296,.02733,-.08779,-.09044,-.22462,.26394,-.22609,.21382,.06069,-.03138,-.23839,-.15425,-.00584,.1534,-.20814,.11698,.09847,.02707,.21811,.01805,.03061,-.16884,.12268,.08334,-.0489,-.08485,.27871,-.01874,.0159,.13112,.03938]},{name:"e2b_dw",shape:[32,1,3,3],dilation:2,groups:32,scale:[.002907,.002935,.004263,.003301,.00267,.00356,.00517,.00492,.003045,.003388,.00436,.003817,.003222,.005598,.00325,.003396,.004885,.003999,.004581,.003145,.003362,.003277,.003796,.004846,.004698,.00518,.005679,.003788,.004093,.004527,.003098,.00311],bias:[-.03622,.31436,.08037,-.21624,-.12411,.19116,.18681,-.00573,.06271,-.0212,-.02423,-.05382,.14671,.11713,-.23621,-.07943,-.25051,.17684,.2792,-.13581,.00532,.07016,-.02582,-.16394,-.05091,.32429,.09819,.11389,-.03308,-.02278,.27032,.20926]},{name:"e2b_pw",shape:[32,32,1,1],dilation:1,groups:1,scale:[.005448,.002651,.002368,.002388,.007671,.00337,.004468,.003777,.002954,.002414,.00391,.006704,.006867,.004026,.003579,.003391,.002967,.003017,.002844,.003532,.002487,.003587,.004044,.002786,.002137,.002609,.003259,.003076,.003775,.005955,.002324,.002653],bias:[-.12562,-.24188,.17423,.04511,.15417,-.24643,.03182,.06198,.1782,.00574,-.06319,.02282,.22582,.05119,.1349,.13347,-.02288,.12002,.11369,.0993,.17782,.09155,.12808,-.1065,.16899,.0704,-.07158,.02994,.07257,.08872,-.04909,.14953]},{name:"e3_in",shape:[48,32,1,1],dilation:1,groups:1,scale:[.003785,.004045,.004383,.008817,.007672,.005168,.003831,.003404,.004858,.005395,.003804,.003548,.00428,.005253,.006066,.005192,.004933,.003991,.003067,.004697,.007494,.00717,.004418,.006375,.004543,.002929,.003237,.002761,.004363,.005395,.003647,.004183,.005826,.004321,.00602,.008399,.004002,.004116,.006155,.002918,.003682,.004415,.004315,.004075,.003856,.004991,.005548,.004024],bias:[.10363,-.41785,-.08789,.155,-.28351,-.34131,.24065,-.28265,-.06466,.25696,.08988,-.10613,.20808,.16755,.07854,.07387,-.20564,.32803,.20251,.2635,97e-5,.25112,.23589,-.0297,-.03671,.26837,.03494,.10832,.08088,-.27892,-.11209,.17022,-.08353,.21962,-.11338,-.33432,-.07496,.26876,.01172,.37642,.25188,.22893,.27307,.34585,.3999,.04619,.29419,.19048]},{name:"e3a_dw",shape:[48,1,3,3],dilation:1,groups:48,scale:[.003717,.008694,.003469,.004372,.006512,.005353,.003364,.004819,.003119,.004579,.004229,.004929,.00512,.00583,.006826,.005101,.002949,.004553,.0051,.003427,.005426,.005291,.005682,.004533,.005749,.002999,.002416,.005001,.004379,.004637,.00401,.00388,.005427,.005701,.006113,.005009,.005066,.004957,.003319,.004719,.006124,.006048,.005356,.006143,.005398,.004003,.004573,.006055],bias:[-.23736,.38647,-.22337,-.19503,-.03131,.0713,-.29326,-.22156,-.11021,.15668,.32996,-.14944,-.00248,-.00771,-.12571,-.03913,-.22279,-.12525,-.30947,-.12603,.01912,.16545,-.28352,.14057,.09702,-.23822,.08652,-.07986,-.34145,.00548,-.2822,-.17641,-.228,-.18157,-.09357,.01897,.29555,.08973,.45213,-.13768,.05266,.16025,.16929,.31959,.24699,-.29309,.14815,-.06844]},{name:"e3a_pw",shape:[48,48,1,1],dilation:1,groups:1,scale:[.007195,.002925,.005859,.002863,.006356,.004179,.005436,.004578,.004964,.005963,.005273,.003488,.003397,.005601,.004373,.005867,.00579,.003217,.002619,.00466,.006652,.004045,.004308,.007007,.003381,.007718,.00267,.005652,.004985,.004653,.003012,.006121,.005832,.004268,.00348,.00548,.006796,.004816,.008008,.003994,.004184,.003208,.004541,.004964,.004387,.00916,.003425,.006812],bias:[-.05152,-.12378,.32124,.17445,.09203,-.14649,.17612,.38909,-.10911,.1122,.05626,-.18695,.18032,.08729,.15127,.10459,-.06508,-.09714,-.13344,.25764,-.06031,.12585,.15918,.09779,-.10279,.11547,.18705,.13477,-.0349,-.11371,-.04833,.08539,.01693,-.04711,-.03166,.13466,.3273,-.17755,-.04483,.31758,.19243,-.06991,.10121,.28983,-.00203,.15892,.06252,-.11827]},{name:"e3b_dw",shape:[48,1,3,3],dilation:2,groups:48,scale:[.007192,.003522,.004629,.004535,.005851,.003283,.004706,.01069,.002721,.00491,.006986,.005148,.004788,.004846,.007723,.006335,.004449,.005555,.004472,.006419,.004192,.004963,.004833,.003788,.004251,.005604,.003465,.003754,.004195,.004876,.004178,.006626,.010303,.003671,.004123,.006917,.003829,.004742,.005438,.002431,.00437,.004462,.003418,.003789,.00402,.005338,.00412,.004431],bias:[.12776,.28635,-.26663,-.17339,-.06901,-.04165,.14272,-.01068,-.35646,-.29674,.06804,.31862,.16586,.15053,.11613,.06145,-.15871,-.01344,.12708,.23879,-.0434,-.22441,-.15706,-.10276,-.00589,-.26849,.07285,.30399,-.13825,.38979,-.24651,.16308,.02501,-.05127,.03116,-.07848,-.39412,.03449,.20536,.22383,.09117,-.21728,.40187,-.06562,.00393,.11977,.30543,.08039]},{name:"e3b_pw",shape:[48,48,1,1],dilation:1,groups:1,scale:[.005942,.007376,.003457,.005646,.006436,.004128,.005775,.003297,.002833,.004067,.002718,.003384,.004277,.003543,.003195,.004405,.006722,.00825,.00747,.004413,.004381,.004764,.004803,.003862,.007979,.005869,.005402,.005953,.003233,.006444,.003283,.006756,.003794,.006579,.006078,.004086,.005836,.00388,.005603,.004979,.004289,.004382,.00626,.009454,.005414,.004498,.003899,.00374],bias:[-.00973,.25813,.06259,.17872,.05718,.04709,.14133,.21519,.10221,-.09694,.12567,.18749,-.07672,.23186,.14633,-.02703,-.04894,.09689,-.0511,.11704,-.17599,-.05699,-.09034,.04316,.53158,.26,-.07341,.08264,-.06529,-.29661,.20629,.17549,.2008,.02249,.1516,.02255,.21445,.10832,-.03232,.23255,.08008,.10077,-.09797,.09578,.09971,-.17926,.09374,.03127]},{name:"e3c_dw",shape:[48,1,3,3],dilation:1,groups:48,scale:[.003128,.004764,.004186,.002943,.003545,.00343,.003659,.002845,.005363,.004774,.003478,.003466,.003372,.003737,.004021,.004019,.002871,.003335,.005756,.003217,.004438,.00433,.004303,.002838,.003955,.003504,.005806,.003578,.005429,.003679,.00418,.003909,.003863,.005289,.005001,.004691,.003419,.003837,.004795,.004478,.002574,.005229,.006158,.002763,.006431,.005551,.003297,.002597],bias:[.2442,.1199,-.05775,-.37252,-.16397,-.13618,-.2191,.16509,-.09802,.21423,.17019,.00351,-.29631,.17257,-.27993,.24077,-.03934,-.14518,-.00811,.14238,.01712,-.02688,.02991,.06573,.14195,.05571,.08058,-.01618,-.01179,-.2937,.22942,.0574,-.07536,.05704,.11114,.04038,-.20409,.00487,-.04738,.1433,-.11569,.37427,.22374,.00956,.29648,.01487,-.18438,-.14358]},{name:"e3c_pw",shape:[48,48,1,1],dilation:1,groups:1,scale:[.007739,.003439,.003703,.004027,.006576,.004081,.006167,.003657,.003511,.002835,.003739,.003964,.004817,.003827,.004511,.005091,.011068,.004683,.005241,.004255,.004259,.004776,.005931,.0053,.004243,.003031,.005078,.007533,.004208,.007266,.003204,.004848,.006184,.005677,.003347,.006315,.005913,.003367,.004991,.00505,.004479,.003122,.007745,.004527,.0031,.004457,.004352,.004016],bias:[.03772,.11487,.17766,-.12246,-.06923,.15669,.14269,.11404,-.03893,.07078,.02289,.11917,-.10117,.15648,.16494,-.20724,.00103,-.04546,-.11409,-.04011,-.25254,.01845,-.13245,.03072,.064,.24112,.05499,-.08968,.12033,-.06171,.18269,-.03641,.02525,.02236,.10122,-.10707,.14344,-.05787,-.0963,.12378,.13764,.05868,-.09783,.04851,-.1076,-.15518,.14725,.03]},{name:"gctx",shape:[48,48,1,1],dilation:1,groups:1,scale:[.005308,.005234,.005462,.005578,.007774,.005991,.005631,.004387,.005023,.004702,.003543,.004264,.00453,.006054,.003957,.004097,.00556,.004306,.003157,.004538,.003828,.004775,.005327,.005634,.005192,.006902,.004084,.004864,.004469,.006002,.004693,.006044,.005921,.003296,.004209,.00482,.007879,.004889,.004927,.005117,.007477,.004556,.004882,.006955,.003864,.0045,.005856,.005348],bias:[-.10767,.058,-.03818,-.08934,-.16834,.05295,-.2566,.00594,-.00397,-.00459,.0846,.16282,.15246,-.05729,-.01846,.17752,.01048,.09491,-.11122,.16215,.05442,.04882,.08702,.11116,-.0135,.03376,.03301,.01106,-52e-5,.12873,.13324,.16452,.12721,-.04758,-.03084,-.07545,.21334,.01157,.17426,.17925,.07587,-.06175,.13217,-.11171,.08781,.11156,.09901,.00661]},{name:"d2_fuse",shape:[32,80,1,1],dilation:1,groups:1,scale:[.005133,.003314,.003839,.003557,.002491,.003656,.005982,.004575,.004972,.006699,.007154,.003308,.003028,.003805,.002984,.003664,.004657,.003622,.004533,.004467,.00498,.004115,.003762,.00408,.003442,.003065,.002793,.002744,.003444,.003802,.003375,.004425],bias:[-.17055,.01794,-.01668,.13904,.09919,.14984,.00951,-.12911,-.05613,-.08801,.07795,.02939,.12957,.00861,.04873,.04909,.15573,.02602,.17797,.0814,.15301,.1613,.0328,.14788,.13107,.15048,.09775,-.02714,-.04937,.11932,-.07437,.10359]},{name:"d2a_dw",shape:[32,1,3,3],dilation:1,groups:32,scale:[.003674,.00332,.002259,.003838,.00182,.003684,.003092,.004023,.002322,.005029,.003198,.004967,.002344,.002186,.004991,.002983,.003841,.003427,.003547,.005106,.002428,.003706,.00377,.00326,.002244,.002861,.003129,.003295,.00197,.003515,.00265,.001809],bias:[.02453,.05615,-.02896,.07139,.20972,.04092,.00534,.09301,-.19947,-.15463,.08699,-.08411,-.14859,-.03063,-.20011,-.05283,.14626,.06025,-.19422,-.24749,-.02669,-.13598,-.03231,.37293,15e-5,.25698,.10589,.09668,.03522,-.05388,-.04032,.04482]},{name:"d2a_pw",shape:[32,32,1,1],dilation:1,groups:1,scale:[.003738,.002132,.00347,.002049,.002295,.002087,.002336,.00383,.004264,.003797,.003809,.004714,.002591,.002385,.002587,.001814,.002224,.002985,.002765,.002879,.004336,.004815,.00339,.001858,.003681,.002409,.003536,.003244,.004614,.002725,.003374,.003014],bias:[.03046,.20776,-.15827,.12918,.11602,.1599,-.05816,-.15011,-.13,-.21567,-.20916,-.14316,-.09652,.08037,.08905,.04559,-.01916,.10469,-.13216,-.06894,.2754,.01613,.03792,-.2304,.14149,-.00565,-.01715,.136,-.0583,-.1171,-.08964,.18136]},{name:"d1_fuse",shape:[24,56,1,1],dilation:1,groups:1,scale:[.002128,.005551,.003587,.002766,.003689,.002173,.002901,.004151,.003415,.003024,.003626,.002664,.002142,.003203,.001841,.002631,.002284,.003598,.003806,.002747,.002192,.002764,.004531,.003365],bias:[-.05558,.1276,.09759,.10217,.01774,-.06891,.11566,.1649,.14342,.08935,.10462,.08003,.14262,.05725,.21212,.2001,.21223,.06323,.04646,.16307,.17148,.08749,.0606,-.03053]},{name:"d1a_dw",shape:[24,1,3,3],dilation:1,groups:24,scale:[.002178,.00517,.003573,.004729,.003163,.003355,.005029,.003642,.002147,.005269,.004426,.004493,.003015,.002462,.002473,.00273,.002972,.005267,.004466,.004236,.002926,.001974,.00351,.002678],bias:[.24187,-.03895,.0049,-.10859,.30438,-.05727,-.0321,-.21714,-.32109,-.24388,-.12278,.03533,-.02549,.2286,.18281,-.07692,-.13748,-.16589,-.03485,.0622,-.07408,.07335,-.05907,-.04874]},{name:"d1a_pw",shape:[24,24,1,1],dilation:1,groups:1,scale:[.001703,.008391,.002592,.003929,.001592,.002109,.004004,.003845,.003585,.002221,.009013,.008258,.004183,.005701,.003213,.003213,.002015,.003495,.004041,.003188,.002359,.002908,.002915,.003591],bias:[.00235,-.03882,-.04681,.11813,-.18147,.02038,.13552,-.02456,.09703,.06613,-.17722,.22164,-.07898,-.13797,.22706,-.11926,.02878,.15593,.12953,-.0689,38e-5,.08779,.09128,-.15096]},{name:"d1b_dw",shape:[24,1,3,3],dilation:1,groups:24,scale:[.002916,.003354,.004086,.002818,.00217,.002169,.003617,.002765,.002361,.002156,.004742,.002557,.002619,.002267,.003056,.002178,.00483,.002536,.002452,.003772,.00319,.002096,.002929,.003783],bias:[.12593,.06664,-.13338,-.05099,-.00818,.09714,-.10878,-.10655,-.05748,-.05218,-.13545,.01204,-.00264,-.07157,.30943,-.12172,.17554,-.27087,-.17885,-.28709,.22672,-.16545,.32684,.22807]},{name:"d1b_pw",shape:[24,24,1,1],dilation:1,groups:1,scale:[.002137,.001821,.00153,.001732,.002076,.001782,.002436,.002629,.002734,.001993,.001961,.002244,.001873,.002714,.003477,.001844,.003573,.002593,.003511,.00173,.002553,.001793,.002291,.001839],bias:[.06233,-.17166,.18818,-.09623,.0896,.05223,-.09244,.20984,-.00722,.10753,-.01685,-.00362,.18453,-.05506,.31707,-.14801,-.08606,.06342,-.0701,.19207,-.1721,-.05122,-.01394,.08744]},{name:"head",shape:[4,24,1,1],dilation:1,groups:1,scale:[.00356,.002173,.00141,.004108],bias:[-.38631,-.03548,.05935,-.18929]}];var Ta=e=>e<0?0:e>1?1:e,Ko=e=>e<=-3?0:e>=3?e:e*(e+3)/6;function D0(e){let t;if(typeof atob=="function"){let r=atob(e);t=new Uint8Array(r.length);for(let o=0;o<r.length;o++)t[o]=r.charCodeAt(o)}else{let r=globalThis.Buffer.from(e,"base64");t=new Uint8Array(r.buffer,r.byteOffset,r.byteLength)}return new Int8Array(t.buffer,t.byteOffset,t.byteLength)}var ei=new WeakMap;function I0(e){let t=ei.get(e);if(t)return t;let r=D0(e.weightsB64),o={},s=0;for(let i of e.layers){let c=i.shape[0],n=1;for(let d=1;d<i.shape.length;d++)n*=i.shape[d];let u=c*n,f=new Float32Array(u);for(let d=0;d<c;d++){let h=i.scale[d],w=d*n;for(let v=0;v<n;v++)f[w+v]=r[s+w+v]*h}s+=u,o[i.name]={spec:i,weights:f,bias:Float32Array.from(i.bias)}}return ei.set(e,o),o}function ht(e,t,r,o){let s=new Float32Array(t*r),i=new Float32Array(t*r);for(let c=0;c<r;c++){let n=c*t;for(let u=0;u<t;u++){let f=0,d=0,h=u-o<0?0:u-o,w=u+o>=t?t-1:u+o;for(let v=h;v<=w;v++)f+=e[n+v],d++;s[n+u]=f/d}}for(let c=0;c<t;c++)for(let n=0;n<r;n++){let u=0,f=0,d=n-o<0?0:n-o,h=n+o>=r?r-1:n+o;for(let w=d;w<=h;w++)u+=s[w*t+c],f++;i[n*t+c]=u/f}return i}function Qt(e,t,r,o,s,i){let c=new Float32Array(r*o),n=s.weights,u=s.bias;for(let f=0;f<r;f++){let d=f*o,h=f*t,w=u[f];for(let v=0;v<o;v++)c[d+v]=w;for(let v=0;v<t;v++){let b=n[h+v],A=v*o;for(let y=0;y<o;y++)c[d+y]+=e[A+y]*b}if(i)for(let v=0;v<o;v++)c[d+v]=Ko(c[d+v])}return c}function G0(e,t,r,o,s){let i=r*o,c=new Float32Array(t*i),n=s.spec.dilation,u=s.weights,f=s.bias;for(let d=0;d<t;d++){let h=d*i,w=d*9,v=u[w],b=u[w+1],A=u[w+2],y=u[w+3],M=u[w+4],S=u[w+5],a=u[w+6],T=u[w+7],R=u[w+8],N=f[d];for(let z=0;z<o;z++){let V=z-n,re=z+n,ae=V>=0?V*r:-1,D=z*r,Y=re<o?re*r:-1;for(let O=0;O<r;O++){let k=O-n,I=O+n,j=N;ae>=0&&(k>=0&&(j+=e[h+ae+k]*v),j+=e[h+ae+O]*b,I<r&&(j+=e[h+ae+I]*A)),k>=0&&(j+=e[h+D+k]*y),j+=e[h+D+O]*M,I<r&&(j+=e[h+D+I]*S),Y>=0&&(k>=0&&(j+=e[h+Y+k]*a),j+=e[h+Y+O]*T,I<r&&(j+=e[h+Y+I]*R)),c[h+D+O]=Ko(j)}}}return c}function H0(e,t){let r=new Float32Array(e.length);for(let o=0;o<e.length;o++)r[o]=Ko(e[o]+t[o]);return r}function ti(e,t,r,o,s,i){let c=r*o,n=s*i,u=new Float32Array(t*n);for(let f=0;f<i;f++){let d=(f+.5)*o/i-.5,h=Math.max(0,Math.min(o-1,Math.floor(d))),w=Math.min(o-1,h+1),v=Math.max(0,Math.min(1,d-h));for(let b=0;b<s;b++){let A=(b+.5)*r/s-.5,y=Math.max(0,Math.min(r-1,Math.floor(A))),M=Math.min(r-1,y+1),S=Math.max(0,Math.min(1,A-y)),a=(1-S)*(1-v),T=S*(1-v),R=(1-S)*v,N=S*v,z=f*s+b,V=h*r+y,re=h*r+M,ae=w*r+y,D=w*r+M;for(let Y=0;Y<t;Y++){let O=Y*c;u[Y*n+z]=e[O+V]*a+e[O+re]*T+e[O+ae]*R+e[O+D]*N}}}return u}function U0(e,t,r){let o=t*r,s=new Float32Array(16*o),i=s.subarray(0,o),c=s.subarray(o,2*o),n=s.subarray(2*o,3*o),u=s.subarray(3*o,4*o),f=s.subarray(4*o,5*o),d=s.subarray(5*o,6*o),h=s.subarray(6*o,7*o),w=Math.max(1,Math.min(4,Math.floor(Math.min(t,r)/8))),v=0,b=0,A=0,y=0,M=0,S=0,a=0,T=0;for(let B=0;B<r;B++)for(let pe=0;pe<t;pe++){let ce=B*t+pe,ue=ce*4,fe=(e[ue]??0)/255,me=(e[ue+1]??0)/255,Re=(e[ue+2]??0)/255;i[ce]=fe,c[ce]=me,n[ce]=Re,u[ce]=.2126*fe+.7152*me+.0722*Re,f[ce]=fe-me,d[ce]=.5*(fe+me)-Re,B<w&&(v+=fe,b+=me,A+=Re,y++),(pe<w||pe>=t-w)&&(M+=fe,S+=me,a+=Re,T++)}let R=.55*(v/Math.max(1,y))+.45*(M/Math.max(1,T)),N=.55*(b/Math.max(1,y))+.45*(S/Math.max(1,T)),z=.55*(A/Math.max(1,y))+.45*(a/Math.max(1,T));for(let B=0;B<o;B++){let pe=i[B]-R,ce=c[B]-N,ue=n[B]-z;h[B]=Ta(Math.sqrt(.3*pe*pe+.59*ce*ce+.11*ue*ue+1e-6)*1.45)}let V=Math.max(1,Math.min(4,Math.floor(Math.min(t,r)/10))),re=Math.max(1,Math.min(3,Math.floor(Math.min(t,r)/14))),ae=Math.max(2,Math.min(7,Math.floor(Math.min(t,r)/7)));s.set(ht(h,t,r,V),7*o);let D=ht(u,t,r,1),Y=ht(u,t,r,re),O=ht(u,t,r,ae),k=new Float32Array(o),I=new Float32Array(o);for(let B=0;B<o;B++)k[B]=Math.abs(u[B]-Y[B])+.6*Math.abs(D[B]-O[B]),I[B]=Math.abs(Y[B]-O[B]);let j=ht(k,t,r,V),Z=ht(I,t,r,V),P=s.subarray(8*o,9*o),_=s.subarray(9*o,10*o);for(let B=0;B<o;B++)P[B]=Ta(j[B]*4.5),_[B]=Ta(Z[B]*5);let J=s.subarray(10*o,11*o),ne=s.subarray(11*o,12*o),le=s.subarray(12*o,13*o),be=s.subarray(13*o,14*o),Ue=s.subarray(14*o,15*o),$=s.subarray(15*o,16*o);for(let B=0;B<r;B++){let pe=B>0?B-1:0,ce=B+1<r?B+1:r-1,ue=r>1?B/(r-1):.5;for(let fe=0;fe<t;fe++){let me=fe>0?fe-1:0,Re=fe+1<t?fe+1:t-1,Ie=B*t+fe,G=u[pe*t+me],Ee=u[pe*t+fe],Ne=u[pe*t+Re],Ke=u[B*t+me],ge=u[B*t+Re],qe=u[ce*t+me],ze=u[ce*t+fe],Ae=u[ce*t+Re],Ye=(-G+Ne-2*Ke+2*ge-qe+Ae)*.5,tt=(-G-2*Ee-Ne+qe+2*ze+Ae)*.5,We=Ye<-1?-1:Ye>1?1:Ye,rt=tt<-1?-1:tt>1?1:tt;J[Ie]=We,ne[Ie]=rt,le[Ie]=Ta(Math.sqrt(We*We+rt*rt+1e-6)*1.6);let at=t>1?fe/(t-1):.5;be[Ie]=at,Ue[Ie]=ue;let ot=(at-.5)/.48,Dt=(ue-.52)/.52;$[Ie]=Math.exp(-(ot*ot+Dt*Dt))}}return s}function ri(e,t,r,o){let s=Math.max(1,Math.floor(r/2)),i=Math.max(1,Math.floor(o/2)),c=s*i,n=r*o,u=new Float32Array(t*c);for(let f=0;f<t;f++){let d=f*n,h=f*c;for(let w=0;w<i;w++){let v=w*2,b=Math.min(o-1,v+1);for(let A=0;A<s;A++){let y=A*2,M=Math.min(r-1,y+1);u[h+w*s+A]=.25*(e[d+v*r+y]+e[d+v*r+M]+e[d+b*r+y]+e[d+b*r+M])}}}return{data:u,gw:s,gh:i}}function dt(e,t,r,o,s,i){return H0(e,Qt(G0(e,t,r,o,s),t,t,r*o,i,!1))}function N0(e,t,r,o){let s=new Float32Array(t),i=1/Math.max(1,r);for(let f=0;f<t;f++){let d=0,h=f*r;for(let w=0;w<r;w++)d+=e[h+w];s[f]=d*i}let c=o.weights,n=o.bias,u=new Float32Array(t*r);for(let f=0;f<t;f++){let d=n[f],h=f*t;for(let b=0;b<t;b++)d+=s[b]*c[h+b];let w=1/(1+Math.exp(-d)),v=f*r;for(let b=0;b<r;b++)u[v+b]=e[v+b]*w}return u}function ai(e,t,r,o){let[s,i,c]=e.channels,n=r*o,u=I0(e),f=U0(t,r,o),d=Qt(f,16,s,n,u.stem,!0);d=dt(d,s,r,o,u.e1a_dw,u.e1a_pw),d=dt(d,s,r,o,u.e1b_dw,u.e1b_pw);let h=ri(d,s,r,o),w=h.gw*h.gh,v=Qt(h.data,s,i,w,u.e2_in,!0);v=dt(v,i,h.gw,h.gh,u.e2a_dw,u.e2a_pw),v=dt(v,i,h.gw,h.gh,u.e2b_dw,u.e2b_pw);let b=ri(v,i,h.gw,h.gh),A=b.gw*b.gh,y=Qt(b.data,i,c,A,u.e3_in,!0);y=dt(y,c,b.gw,b.gh,u.e3a_dw,u.e3a_pw),y=dt(y,c,b.gw,b.gh,u.e3b_dw,u.e3b_pw),y=dt(y,c,b.gw,b.gh,u.e3c_dw,u.e3c_pw),y=N0(y,c,A,u.gctx);let M=ti(y,c,b.gw,b.gh,h.gw,h.gh),S=new Float32Array((c+i)*w);S.set(M,0),S.set(v,c*w);let a=Qt(S,c+i,i,w,u.d2_fuse,!0);a=dt(a,i,h.gw,h.gh,u.d2a_dw,u.d2a_pw);let T=ti(a,i,h.gw,h.gh,r,o),R=new Float32Array((i+s)*n);R.set(T,0),R.set(d,i*n);let N=Qt(R,i+s,s,n,u.d1_fuse,!0);N=dt(N,s,r,o,u.d1a_dw,u.d1a_pw),N=dt(N,s,r,o,u.d1b_dw,u.d1b_pw);let z=u.head.spec.shape[0];return{raw:Qt(N,s,z,n,u.head,!1),luma:f.subarray(3*n,4*n),outCh:z}}var O0=e=>e<0?0:e>1?1:e,oi=e=>1/(1+Math.exp(-e)),z0={channels:Js,weightsB64:Zs,layers:$s};function Q0(e,t,r,o,s){let i=o*s,c=new Float32Array(i),n=new Float32Array(i),u=new Float32Array(i);for(let y=0;y<s;y++){let M=y>0?y-1:0,S=y+1<s?y+1:s-1;for(let a=0;a<o;a++){let T=a>0?a-1:0,R=a+1<o?a+1:o-1,N=y*o+a,z=(e[y*o+R]-e[y*o+T])*.65-t[N]*.45,V=(e[S*o+a]-e[M*o+a])*.65-r[N]*.45;c[N]=z*z,n[N]=V*V,u[N]=z*V}}let f=Math.max(1,Math.min(3,Math.floor(Math.min(o,s)/14))),d=ht(c,o,s,f),h=ht(n,o,s,f),w=ht(u,o,s,f),v=new Float32Array(i),b=new Float32Array(i),A=new Float32Array(i);for(let y=0;y<i;y++){let M=d[y]+h[y],S=d[y]-h[y],a=Math.sqrt(Math.max(0,S*S+4*w[y]*w[y])),T=.5*Math.atan2(2*w[y],S)+Math.PI*.5;v[y]=Math.cos(T),b[y]=Math.sin(T),A[y]=M>1e-5?O0(a/(M+1e-4)):0}return{tangentX:v,tangentY:b,coherence:A}}function qo(e,t,r){let o=t*r,{raw:s,luma:i}=ai(z0,e,t,r),c=new Float32Array(o),n=new Float32Array(o),u=new Float32Array(o),f=new Float32Array(o);for(let v=0;v<o;v++)c[v]=oi(s[v]),n[v]=Math.tanh(s[o+v]),u[v]=Math.tanh(s[2*o+v]),f[v]=oi(s[3*o+v]);let{tangentX:d,tangentY:h,coherence:w}=Q0(i,n,u,t,r);return{width:t,height:r,depth:c,normalX:n,normalY:u,subjectMask:f,tangentX:d,tangentY:h,coherence:w}}var _t=11,et=e=>Math.max(0,Math.min(1,e)),X=(e,t,r)=>{let o=et((r-e)/(t-e));return o*o*(3-2*o)};function ut(e,t,r=256){let o=0;for(let n=0;n<e.length;n++)e[n]>o&&(o=e[n]);if(o<=0)return 0;let s=new Uint32Array(r);for(let n=0;n<e.length;n++)s[Math.min(r-1,Math.floor(Math.max(0,e[n])/o*r))]++;let i=0,c=e.length*t;for(let n=0;n<r;n++)if(i+=s[n],i>=c)return(n+1)/r*o;return o}var X0=12e3,Vo=class{constructor(t){this.n=t;this.arrays=[];this.next=0}take(t){this.next===this.arrays.length&&this.arrays.push(new Float32Array(this.n));let r=this.arrays[this.next++];return t?r.set(t):r.fill(0),r}reset(){this.next=0}},Fa=null;function _0(e,t,r,o,s,i,c,n,u){let f=s*i,d=u.take(),h=k=>(Xt(k,d,s,i,c),k),w=(k,I)=>{let j=u.take();for(let Z=0;Z<f;Z++)j[Z]=k[Z]*I[Z];return h(j)},v=h(u.take(t)),b=h(u.take(r)),A=h(u.take(o)),y=h(u.take(e)),M=w(t,t),S=w(t,r),a=w(t,o),T=w(r,r),R=w(r,o),N=w(o,o),z=w(t,e),V=w(r,e),re=w(o,e),ae=u.take(),D=u.take(),Y=u.take(),O=u.take();for(let k=0;k<f;k++){let I=z[k]-v[k]*y[k],j=V[k]-b[k]*y[k],Z=re[k]-A[k]*y[k],P=M[k]-v[k]*v[k]+n,_=S[k]-v[k]*b[k],J=a[k]-v[k]*A[k],ne=T[k]-b[k]*b[k]+n,le=R[k]-b[k]*A[k],be=N[k]-A[k]*A[k]+n,Ue=ne*be-le*le,$=J*le-_*be,B=_*le-J*ne,pe=P*be-J*J,ce=_*J-P*le,ue=P*ne-_*_,fe=P*Ue+_*$+J*B,me=Math.abs(fe)>1e-12?1/fe:0;ae[k]=(Ue*I+$*j+B*Z)*me,D[k]=($*I+pe*j+ce*Z)*me,Y[k]=(B*I+ce*j+ue*Z)*me,O[k]=y[k]-ae[k]*v[k]-D[k]*b[k]-Y[k]*A[k]}h(ae),h(D),h(Y),h(O);for(let k=0;k<f;k++)e[k]=ae[k]*t[k]+D[k]*r[k]+Y[k]*o[k]+O[k]}function Xt(e,t,r,o,s){let i=s*2+1;for(let c=0;c<o;c++){let n=c*r,u=0;for(let f=-s;f<=s;f++)u+=e[n+Math.max(0,Math.min(r-1,f))];for(let f=0;f<r;f++)t[n+f]=u/i,u+=e[n+Math.min(r-1,f+s+1)]-e[n+Math.max(0,f-s)]}for(let c=0;c<r;c++){let n=0;for(let u=-s;u<=s;u++)n+=t[Math.max(0,Math.min(o-1,u))*r+c];for(let u=0;u<o;u++)e[u*r+c]=n/i,n+=t[Math.min(o-1,u+s+1)*r+c]-t[Math.max(0,u-s)*r+c]}}function Yo(e,t,r,o,s,i,c){let n=r*o,u=c.take(),f=c.take(t),d=c.take(e),h=c.take(),w=c.take();for(let v=0;v<n;v++)h[v]=t[v]*t[v],w[v]=t[v]*e[v];Xt(f,u,r,o,s),Xt(d,u,r,o,s),Xt(h,u,r,o,s),Xt(w,u,r,o,s);for(let v=0;v<n;v++){let b=(w[v]-f[v]*d[v])/(h[v]-f[v]*f[v]+i);h[v]=b,w[v]=d[v]-b*f[v]}Xt(h,u,r,o,s),Xt(w,u,r,o,s);for(let v=0;v<n;v++)e[v]=h[v]*t[v]+w[v]}function Wo(e,t,r,o,s,i=2){for(let c=0;c<i;c++){for(let n=0;n<o;n++)for(let u=0;u<r;u++){let f=n*r+u,d=e[f];u>0&&(d=Math.max(d,Math.min(t[f],e[f-1]*s))),n>0&&(d=Math.max(d,Math.min(t[f],e[f-r]*s),u>0?Math.min(t[f],e[f-r-1]*s):0,u<r-1?Math.min(t[f],e[f-r+1]*s):0)),e[f]=d}for(let n=o-1;n>=0;n--)for(let u=r-1;u>=0;u--){let f=n*r+u,d=e[f];u<r-1&&(d=Math.max(d,Math.min(t[f],e[f+1]*s))),n<o-1&&(d=Math.max(d,Math.min(t[f],e[f+r]*s),u>0?Math.min(t[f],e[f+r-1]*s):0,u<r-1?Math.min(t[f],e[f+r+1]*s):0)),e[f]=d}}}function Sa(e,t,r,o,s){for(let i=0;i<o;i++)for(let c=0;c<r;c++){let n=1;for(let u=Math.max(0,c-s);u<=Math.min(r-1,c+s);u++)n=Math.min(n,e[i*r+u]);t[i*r+c]=n}for(let i=0;i<o;i++)for(let c=0;c<r;c++){let n=1;for(let u=Math.max(0,i-s);u<=Math.min(o-1,i+s);u++)n=Math.min(n,t[u*r+c]);e[i*r+c]=n}}function j0(e,t,r,o,s){let i=r*o,c=Math.min(r,o),n=s.take(),u=s.take(),f=s.take(),d=s.take(),h=s.take();for(let x=0;x<i;x++){let U=e[x*4+3]/255;h[x]=U,n[x]=t[x*4]/255*U,u[x]=t[x*4+1]/255*U,f[x]=t[x*4+2]/255*U,d[x]=(e[x*4]*.299+e[x*4+1]*.587+e[x*4+2]*.114)/255*U}let w=s.take(),v=(x,U)=>{let L=s.take(x);return Fe(L,w,r,o,U),L},b=Math.max(2,Math.round(c*.04)),A=Math.max(b+2,Math.round(c*.12)),y=Math.max(2,Math.round(c*.05)),M=v(d,1),S=v(d,b),a=v(d,A),T=s.take(),R=s.take(),N=s.take(),z=s.take(),V=s.take();for(let x=0;x<o;x++)for(let U=0;U<r;U++){let L=x*r+U;T[L]=Math.abs(d[L]-M[L]),R[L]=Math.abs(M[L]-S[L]),N[L]=Math.abs(S[L]-a[L]),z[L]=Math.abs(d[x*r+Math.min(r-1,U+1)]-d[x*r+Math.max(0,U-1)]),V[L]=Math.abs(d[Math.min(o-1,x+1)*r+U]-d[Math.max(0,x-1)*r+U])}Fe(T,w,r,o,y),Fe(R,w,r,o,y),Fe(N,w,r,o,y),Fe(z,w,r,o,2),Fe(V,w,r,o,2);let re=Math.max(.01,ut(T,.9)+ut(R,.9)),ae=v(n,1),D=v(u,1),Y=v(f,1),O=s.take(),k=s.take(),I=s.take(),j=0;for(let x=0;x<i;x++){let U=ae[x],L=D[x],Te=Y[x],oe=Math.max(U,L,Te),ve=Math.min(U,L,Te),Me=oe-ve;I[x]=oe,k[x]=oe>.001?Me/oe:0,j+=Me;let C=0;Me>1e-4&&(C=oe===U?((L-Te)/Me+6)%6:oe===L?(Te-U)/Me+2:(U-L)/Me+4),O[x]=C*60}let Z=X(.02,.07,j/i),P=Math.max(2,Math.round(o*.06)),_=new Float32Array(o);for(let x=0;x<o;x++){let U=0;for(let L=0;L<r;L++)U+=T[x*r+L]+R[x*r+L];_[x]=U/r}let J=.5,ne=0;for(let x=Math.max(P,Math.round(o*.12));x<=Math.min(o-P,Math.round(o*.88));x++){let U=0,L=0,Te=0,oe=0;for(let ee=0;ee<r;ee++){let de=0,ye=0,De=0,Ge=0,Ce=0,He=0;for(let Oe=1;Oe<=P;Oe++){let lt=(x-Oe)*r+ee,ct=(x+Oe-1)*r+ee;de+=ae[lt],ye+=D[lt],De+=Y[lt],Ge+=ae[ct],Ce+=D[ct],He+=Y[ct]}let nt=(Math.abs(de-Ge)+Math.abs(ye-Ce)+Math.abs(De-He))/P;U+=nt,L+=nt>.12?1:0}let ve=Math.max(2,Math.round(o*.15)),Me=Math.max(0,x-ve),C=Math.min(o,x+ve);for(let ee=Me;ee<x;ee++)Te+=_[ee];for(let ee=x;ee<C;ee++)oe+=_[ee];Te/=x-Me,oe/=C-x;let K=X(-.05,.3,(oe-Te)/(oe+Te+1e-4)),te=X(.08,.35,U/r)*(L/r)*K;te>ne&&(ne=te,J=x/o)}let le=X(.15,.45,ne),be=s.take(),Ue=s.take(),$=s.take();for(let x=0;x<i;x++)be[x]=Math.min(n[x],u[x],f[x]);Sa(be,w,r,o,1),Fe(be,w,r,o,b);for(let x=0;x<i;x++)Ue[x]=R[x]+N[x];let B=0,pe=0,ce=0;for(let x=0;x<i;x++)B+=ae[x],pe+=D[x],ce+=Y[x];B/=i,pe/=i,ce/=i;let ue=v(ae,b),fe=v(D,b),me=v(Y,b),Re=v(ae,A),Ie=v(D,A),G=v(Y,A);for(let x=0;x<i;x++){let U=Math.hypot(ue[x]-B,fe[x]-pe,me[x]-ce),L=Math.hypot(ue[x]-Re[x],fe[x]-Ie[x],me[x]-G[x]);$[x]=(U+L*1.5)*(.4+.6*k[x]*Z+.4*(1-Z))}let Ee=s.take(),Ne=s.take(),Ke=s.take(),ge=s.take(),qe=s.take(),ze=s.take(),Ae=s.take(),Ye=s.take(),tt=s.take(),We=s.take();for(let x=0;x<o;x++)for(let U=0;U<r;U++)We[x*r+U]=Math.abs(d[Math.min(o-1,x+1)*r+U]-d[Math.max(0,x-1)*r+U]);Fe(We,w,r,o,1);for(let x=0;x<o;x++)for(let U=0;U<r;U++){let L=x*r+U,Te=(x+.5)/o,oe=O[L],ve=k[L]*Z,Me=I[L],C=T[L]+R[L],K=X(175,200,oe)*(1-X(250,275,oe))*X(.08,.25,ve),te=(1-X(45,65,oe)+X(290,330,oe))*X(.2,.45,ve)*X(.3,.55,Me),ee=(1-X(.15,.35,ve))*X(.45,.7,Me)*le,de=(1-X(.08,.2,Me))*le,ye=le>.3?1-X(J,J+.1,Te):1-X(.4,.8,Te),De=1-X(.02,.06,C),Ge=1-X(.03,.09,C);Ne[L]=Math.max(K*De,de*.7*(1-X(.008,.025,C)),te*Ge*.9)*ye,Ke[L]=Math.max(Ne[L],ee*De*ye),Ee[L]=x===0?Ne[L]:0,ge[L]=X(150,172,oe)*(1-X(232,250,oe))*X(.25,.45,ve),Ae[L]=X(1.3,2.2,(z[L]+.004)/(V[L]+.004))*X(.35,.55,M[L])*(1-X(.1,.18,k[L]*Z))*X(.025,.07,C)*X(.025,.045,We[L]);let Ce=1-X(.18,.4,ve),He=X(.55,.8,Me)*X(.05,.12,C);qe[L]=Math.max(ge[L],Ce*.85,He*.8)}Wo(Ee,Ne,r,o,.995,1),Wo(Ee,Ke,r,o,.8,1);let rt=0;for(let x=0;x<i;x++)rt+=Ee[x];let at=rt>i*.04&&le>.3;if(at)for(let x=0;x<o;x++)for(let U=0;U<r;U++)ge[x*r+U]*=X(J,J+.05,(x+.5)/o);if(at){let x=s.take(),U=s.take(),L=s.take();for(let K=0;K<i;K++)x[K]=ue[K]*.299+fe[K]*.587+me[K]*.114;for(let K=0;K<o;K++)for(let te=0;te<r;te++)U[K*r+te]=M[Math.min(o-1,K+1)*r+te]-M[Math.max(0,K-1)*r+te];let Te=new Uint8Array(i);for(let K=1;K<o-1;K++)for(let te=0;te<r;te++){let ee=Math.abs(U[K*r+te]),de=ee>.03;for(let ye=-3;ye<=3&&de;ye++)ye&&K+ye>=0&&K+ye<o&&Math.abs(U[(K+ye)*r+te])>ee&&(de=!1);Te[K*r+te]=de?1:0}let oe=(K,te,ee,de=!0)=>{let ye=ue[te]+fe[te]+me[te]+.05,De=ue[ee]+fe[ee]+me[ee]+.05,Ge=Math.abs(ue[te]/ye-ue[ee]/De)+Math.abs(fe[te]/ye-fe[ee]/De)+Math.abs(me[te]/ye-me[ee]/De),Ce=Math.min(Math.abs(O[te]-O[ee]),360-Math.abs(O[te]-O[ee])),He=Math.max(1-X(.1,.25,Ge),(1-X(15,35,Ce))*X(.15,.3,Math.min(k[te],k[ee]))),nt=Math.max(X(2,3,(V[te]+.004)/(z[te]+.004))*X(.015,.04,T[te]+R[te])*X(.4,.55,T[te]/(T[te]+R[te]+1e-4)),1-X(.12,.25,x[te]));return He*(de?nt:1)*(1-X(x[ee]*.82+.02,x[ee]*1.02+.05,x[te]))},ve=0,Me=0;for(let K=Math.max(3,Math.round(o*Math.max(.25,J)));K<Math.round(o*.88);K++){let te=0;for(let de=0;de<r;de++)(Te[(K-1)*r+de]||Te[K*r+de]||Te[(K+1)*r+de])&&te++;if(te<r*.5)continue;let ee=0;for(let de=K+1;de<Math.min(o,2*K);de++)for(let ye=0;ye<r;ye++)ee+=oe(K,de*r+ye,(2*K-de)*r+ye);ee>Me&&(Me=ee,ve=K)}let C=X(.05,.1,Me/i);if(C>0)for(let K=ve+1;K<Math.min(o,2*ve);K++)for(let te=0;te<r;te++){let ee=K*r+te;Ye[ee]=oe(ve,ee,(2*ve-K)*r+te)*C,tt[ee]=oe(ve,ee,(2*ve-K)*r+te,!1)*C,L[ee]=Ye[ee]}Fe(L,w,r,o,1);for(let K=0;K<i;K++)Ye[K]=Math.max(Ye[K],L[K]),ge[K]=Math.max(ge[K],Ye[K])}let ot=v(ge,A);for(let x=0;x<i;x++)ge[x]*=X(.15,.35,ot[x]);let Dt=v(ge,b);for(let x=0;x<i;x++){ge[x]*=1-Ne[x]*.8;let U=Math.min(Math.abs(O[x]-200),360-Math.abs(O[x]-200));ze[x]=X(.28,.45,k[x]*Z)*X(55,80,U)*(1-X(.3,.6,tt[x]))}let Kr=v(ze,b);for(let x=0;x<i;x++)ze[x]=Math.max(ze[x]*(1-(1-X(.15,.3,Kr[x]))*X(.55,.7,I[x])*X(.5,.65,k[x])),1-h[x]),qe[x]=Math.min(Math.max(qe[x],tt[x]*.9),Math.max(ge[x],X(.25,.6,Dt[x])))*(1-Ee[x])*(1-ze[x]);Wo(ge,qe,r,o,.97);let qt=s.take(Ae),mt=Math.max(2,Math.round(o*.12));for(let x=0;x<r;x++){let U=0;for(let L=-mt;L<=mt;L++)U+=Ae[Math.max(0,Math.min(o-1,L))*r+x];for(let L=0;L<o;L++)qt[L*r+x]=U/(mt*2+1),U+=Ae[Math.min(o-1,L+mt+1)*r+x]-Ae[Math.max(0,L-mt)*r+x]}Fe(qt,w,r,o,1);for(let x=0;x<i;x++)Ae[x]=X(.2,.45,qt[x])*X(.2,.5,Ae[x]+qt[x]*.5)*(1-Ee[x]);Yo(Ee,d,r,o,Math.max(2,Math.round(c*.04)),.002,s),Yo(ge,d,r,o,Math.max(2,Math.round(c*.04)),.002,s),Yo(Ae,d,r,o,Math.max(2,Math.round(c*.03)),.002,s),Fe(ze,w,r,o,1);for(let x=0;x<i;x++)Ee[x]=X(.3,.7,Ee[x])*h[x],Ae[x]=X(.3,.7,Ae[x])*h[x]*(1-Ee[x]),ge[x]=X(.3,.7,ge[x])*(1-Ee[x])*(1-Ae[x])*(1-X(.15,.4,ze[x]));Sa(Ee,w,r,o,2),Sa(ge,w,r,o,2),Sa(Ae,w,r,o,1),Fe(Ee,w,r,o,1),Fe(ge,w,r,o,1),Fe(Ae,w,r,o,1);let ft=1/Math.max(.02,ut($,.97)),br=1/Math.max(.01,ut(Ue,.9)),pt=ut(be,.97),ie=ut(be,.1),Ve=X(.06,.25,pt-ie),Le=s.take();for(let x=0;x<o;x++)for(let U=0;U<r;U++){let L=x*r+U,Te=(U+.5)/r,oe=(x+.5)/o,ve=Math.max(Ee[L],ge[L]),Me=T[L]+R[L]+N[L],C=et(((T[L]+R[L]*.6)/(Me+.004)-.25)/.55)*.6+et((T[L]+R[L])/re)*.4,K=X(.04,.35,Me/re)*(1-ve),te=et((be[L]-ie)/Math.max(.05,pt-ie))*.55+(1-et(Ue[L]*br))*.25+et((Y[L]-ae[L])*2+.3)*.2*Z,ee=Ve*X(.12,.35,S[L])*(.4+.6*le),de=oe<J?.45:.45+.55*X(0,1,(oe-J)/Math.max(.15,1-J)),ye=le*de+(1-le)*(.5+(oe-.5)*.4),De=T[L]/(T[L]+R[L]+1e-4),Ge=X(.2,.7,(T[L]+R[L])/re)*(.35+.65*le)*(1-ve),Ce=1-et(Math.hypot((Te-.5)*1.2,oe-.52)*1.5),He=et($[L]*ft)*(.55+.45*Ce),nt=.3*K,Oe=.25*ee,lt=.12+.45*le,ct=.12*Ge,Gt=.35*(1-.4*le)*(1-ve);Le[L]=(nt*C+Oe*(1-te)+lt*ye+ct*et(1.6-De*1.6)+Gt*He+.08*.5)/(nt+Oe+lt+ct+Gt+.08)*(1-.85*Ee[L])*(1-.45*ge[L]*(1-le))}let It=Aa(e,r,o);if(It.key!=="none")for(let x=0;x<i;x++)Le[x]=It.subject[x]*.7+Le[x]*.3;return Fe(Le,w,r,o,Math.max(1,Math.round(c*.03))),_0(Le,ae,D,Y,r,o,Math.max(2,Math.round(c*.07)),.004,s),{depth:Le,water:ge,sky:Ee,falls:Ae}}function ka(e,t,r,o,s,i,c){if(t===i&&r===c)return e[s*i+o];let n=Math.max(0,Math.min(t-1,(o+.5)*t/i-.5)),u=Math.max(0,Math.min(r-1,(s+.5)*r/c-.5)),f=Math.min(t-2,Math.floor(n)),d=Math.min(r-2,Math.floor(u)),h=n-f,w=u-d;if(f<0||d<0)return e[Math.round(u)*t+Math.round(n)];let v=d*t+f,b=v+t;return(e[v]*(1-h)+e[v+1]*h)*(1-w)+(e[b]*(1-h)+e[b+1]*h)*w}function ni(e,t,r,o,s=e){let i=t*r,c=o?.length===i*_t?o:new Float32Array(i*_t);if(!i)return c;let n=Math.min(t,r),u=new Float32Array(i),f=new Float32Array(i),d=new Float32Array(i),h=new Float32Array(i),w=new Float32Array(i),v=new Float32Array(i);for(let P=0;P<i;P++){let _=e[P*4+3]/255;u[P]=(e[P*4]*.299+e[P*4+1]*.587+e[P*4+2]*.114)/255*_}f.set(u),Fe(f,v,t,r,Math.max(1,Math.round(n*.012))),d.set(u),Fe(d,v,t,r,Math.max(1,Math.round(n*.03)));for(let P=0;P<i;P++){h[P]=Math.abs(u[P]-f[P]);let _=Math.max(0,u[P]-.55)/.45;w[P]=_*_}Fe(h,v,t,r,Math.max(1,Math.round(n*.02)));let b=1/Math.max(.02,ut(h,.95));Fe(w,v,t,r,Math.max(1,Math.round(n*.05)));let A=1/Math.max(.03,ut(w,.98)),y=Math.max(1,Math.ceil(Math.sqrt(i/X0))),M=Math.max(1,Math.floor(t/y)),S=Math.max(1,Math.floor(r/y)),a=M*S,T=e,R=s;if(y>1){let P=new Uint8ClampedArray(a*4),_=s===e?P:new Uint8ClampedArray(a*4);for(let J=0;J<S;J++)for(let ne=0;ne<M;ne++){let le=[0,0,0,0,0,0,0];for(let $=J*y;$<(J+1)*y;$++)for(let B=ne*y;B<(ne+1)*y;B++){let pe=($*t+B)*4;for(let ce=0;ce<4;ce++)le[ce]+=e[pe+ce];if(_!==P)for(let ce=0;ce<3;ce++)le[4+ce]+=s[pe+ce]}let be=(J*M+ne)*4,Ue=y*y;for(let $=0;$<4;$++)P[be+$]=le[$]/Ue;if(_!==P){for(let $=0;$<3;$++)_[be+$]=le[4+$]/Ue;_[be+3]=P[be+3]}}T=P,R=_}Fa?.n!==a&&(Fa=new Vo(a)),Fa.reset();let{depth:N,water:z,sky:V,falls:re}=j0(T,R,M,S,Fa),ae=ut(N,.03),D=ut(N,.97),Y=Math.max(.05,D-ae),O=0,k=0,I=0,j=new Float32Array(i);for(let P=0;P<r;P++)for(let _=0;_<t;_++){let J=P*t+_,ne=J*_t,le=et((ka(N,M,S,_,P,t,r)-ae)/Y);c[ne+1]=le,c[ne+8]=et(ka(z,M,S,_,P,t,r)),c[ne+9]=et(ka(V,M,S,_,P,t,r)),c[ne+10]=et(ka(re,M,S,_,P,t,r));let be=le*le*le*(.25+u[J]);O+=(_+.5)/t*be,k+=(P+.5)/r*be,I+=be,j[J]=Math.hypot(d[P*t+Math.min(t-1,_+1)]-d[P*t+Math.max(0,_-1)],d[Math.min(r-1,P+1)*t+_]-d[Math.max(0,P-1)*t+_])}O=I>0?Math.max(.3,Math.min(.7,O/I)):.5,k=I>0?Math.max(.3,Math.min(.7,k/I)):.5;let Z=1/Math.max(.004,ut(j,.97));for(let P=0;P<r;P++)for(let _=0;_<t;_++){let J=P*t+_,ne=J*_t,le=(d[P*t+Math.min(t-1,_+1)]-d[P*t+Math.max(0,_-1)])*Z,be=(d[Math.min(r-1,P+1)*t+_]-d[Math.max(0,P-1)*t+_])*Z;c[ne]=d[J],c[ne+2]=Math.min(1,w[J]*A),c[ne+3]=Math.min(1,h[J]*b),c[ne+4]=Math.max(-1,Math.min(1,-le)),c[ne+5]=Math.max(-1,Math.min(1,-be)),c[ne+6]=O,c[ne+7]=k}return c}var mr=(e,t,r)=>{let o=Math.max(0,Math.min(1,(r-e)/(t-e)));return o*o*(3-2*o)},Ra=class{constructor(t,r){this.base=40;this.mass=0;this.calm=0;this.drift=[0,0];this.fade=3;this.age=0;this.peak=0;this.front=0;this.live=!1;this.bins=new Uint32Array(64);this.spare=new Float32Array(0);this.cols=Math.max(3,t|0),this.rows=Math.max(3,r|0);let o=this.cols*this.rows;this.h=new Float32Array(o),this.p=new Float32Array(o),this.speed=new Float32Array(o).fill(1),this.damp=new Float32Array(o).fill(1),this.wall=new Float32Array(o),this.trace=new Float32Array(o)}clear(){this.h.fill(0),this.p.fill(0),this.trace.fill(0),this.live=!1,this.peak=0}drop(t,r,o=1,s=3){let{cols:i,rows:c,h:n,p:u}=this,f=Math.max(1,s),d=Math.ceil(f*3);for(let h=Math.max(1,Math.floor(r-d));h<Math.min(c-1,Math.ceil(r+d));h++)for(let w=Math.max(1,Math.floor(t-d));w<Math.min(i-1,Math.ceil(t+d));w++){let v=w-t,b=h-r,A=(v*v+b*b)/(f*f),y=o*(1-A)*Math.exp(-A),M=h*i+w;n[M]+=y,u[M]+=y}this.age=0,this.live=!0,this.peak=Math.max(this.peak,o),this.front=Math.max(this.front,o)}step(t,r=1){if(!this.live||!(t>0))return this.live;t=Math.min(.05,t),this.age+=t;let{cols:o,rows:s,speed:i,damp:c,wall:n,trace:u}=this,f=Math.max(0,this.base*r),d=0;for(let D=0;D<i.length;D++)i[D]>d&&(d=i[D]);let h=Math.max(1,Math.min(8,Math.ceil(f*t*Math.sqrt(d)/.6))),w=this.calm,v=t/h,b=f*v*(f*v),A=this.mass*v*v,y=this.h,M=this.p;for(let D=0;D<h;D++){for(let O=1;O<s-1;O++)for(let k=1,I=O*o+1;k<o-1;k++,I++){let j=y[I],Z=y[I-1]+y[I+1]+y[I-o]+y[I+o]-4*j,P=u[I],_=P>.02?Math.max(0,1-Math.abs(j)/P):0,J=w*_*_*v,ne=1-Math.min(.5,c[I]*v+J);M[I]=(j+(j-M[I])*ne+b*i[I]*Z-A*j)*(1-n[I])*(1-Math.min(.5,J*.5))}let Y=y;y=M,M=Y}this.h=y,this.p=M;let S=this.drift[0]*t,a=this.drift[1]*t;(S||a)&&(this.carry(y,S,a),this.carry(M,S,a));for(let D=0;D<o;D++)y[D]=y[o+D]*.5,y[(s-1)*o+D]=y[(s-2)*o+D]*.5;for(let D=0;D<s;D++)y[D*o]=y[D*o+1]*.5,y[D*o+o-1]=y[D*o+o-2]*.5;let T=Math.exp(-t*this.fade),R=0;for(let D=0;D<y.length;D++){let Y=Math.abs(y[D]);Y>R&&(R=Y);let O=u[D]*T;u[D]=Y>=O?Y:O<1e-4?0:O}this.peak=R;let N=this.bins.fill(0),z=R*.05,V=0;for(let D=0;D<y.length;D++)y[D]>z&&(N[Math.min(63,y[D]/R*64|0)]++,V++);let re=0,ae=63;for(;ae>0&&(re+=N[ae],!(re>=V*.08));ae--);return this.front=Math.max(R*.15,(ae+1)/64*R),R<.004?(this.clear(),!1):!0}carry(t,r,o){let{cols:s,rows:i}=this;this.spare.length!==t.length&&(this.spare=new Float32Array(t.length));let c=this.spare;for(let n=0,u=0;n<i;n++){let f=Math.min(i-1.001,Math.max(0,n-o)),d=f|0,h=f-d;for(let w=0;w<s;w++,u++){let v=Math.min(s-1.001,Math.max(0,w-r)),b=v|0,A=v-b,y=d*s+b;c[u]=(t[y]*(1-A)+t[y+1]*A)*(1-h)+(t[y+s]*(1-A)+t[y+s+1]*A)*h}}t.set(c)}slope(t,r){let{h:o,cols:s}=this,i=o.length;return r[0]=(o[Math.min(i-1,t+1)]-o[Math.max(0,t-1)])*.5,r[1]=(o[Math.min(i-1,t+s)]-o[Math.max(0,t-s)])*.5,r}};function ii(e,t,r=[-.5,-.8],o=e.cols,s=e.rows){let{cols:i,rows:c,speed:n,damp:u,wall:f}=e,d=_t;if(t.length!==o*s*d)return r;let h=0,w=0,v=0;for(let b=0,A=0;b<c;b++){let y=Math.min(s-1,b*s/c|0);for(let M=0;M<i;M++,A++){let S=Math.min(o-1,M*o/i|0),a=(y*o+S)*d,T=t[a+3],R=t[a+8],N=t[a+9],z=t[a+2],V=t[a+1],re=S<o-1?d:0,ae=S>0?-d:0,D=y<s-1?o*d:0,Y=y>0?-o*d:0,O=Math.hypot(t[a+1+re]-t[a+1+ae],t[a+1+D]-t[a+1+Y]),k=Math.hypot(t[a+4],t[a+5]),I=Math.max(R,N*.9),j=1-mr(.2,.8,T),Z=Math.max(.12,Math.max(I,.2+.65*j)*(1-.45*mr(.55,.95,V)*(1-R)));n[A]=Z*Z;let P=Math.max(0,1-I);u[A]=.9*R+1.6*N*(1-R)+P*(1.4+6.5*mr(.25,.9,T)),f[A]=Math.min(.4,.35*mr(.12,.35,O)*(1-R*.6)+.1*mr(.6,1,k)*(1-I)),h+=(M/(i-1)-.5)*z,w+=(b/(c-1)-.5)*z,v+=z}}if(si(n,i,c,2),si(u,i,c,1),v>.5){let b=Math.hypot(h,w);b/v>.02&&(r[0]=h/b,r[1]=w/b)}return r}function si(e,t,r,o){let s=new Float32Array(e.length);for(let i=0;i<2;i++){let c=i?s:e,n=i?e:s;for(let u=0;u<r;u++)for(let f=0;f<t;f++){let d=0,h=0;for(let w=-o;w<=o;w++){let v=i?f:f+w,b=i?u+w:u;v<0||b<0||v>=t||b>=r||(d+=c[b*t+v],h++)}n[u*t+f]=d/h}}}function li(e,t,r,o,s=1,i=e.cols,c=e.rows){let{cols:n,rows:u,h:f,trace:d}=e,h=_t,w=s/Math.max(.01,e.front),v=r[0],b=r[1],A=t.length===i*c*h;for(let y=0,M=0;y<u;y++){let S=Math.min(c-1,y*c/u|0);for(let a=0;a<n;a++,M++){let T=f[M]*w,R=(S*i+Math.min(i-1,a*i/n|0))*h,N=A?t[R+9]:0,z=A?Math.max(t[R+8],.75*(1-mr(.1,.45,t[R+3]))*(1-N)):0,V=Math.max(0,1-Math.max(z,N)),re=(f[a<n-1?M+1:M]-f[a>0?M-1:M])*.5*w,ae=(f[y<u-1?M+n:M]-f[y>0?M-n:M])*.5*w,D=-re*6+(A?t[R+4]*.35:0),Y=-ae*6+(A?t[R+5]*.35:0),O=D*v+Y*b,k=Math.max(-1,Math.min(1,O)),I=T>0?T:T*.45,j=z*(I*.8+k*.4*Math.min(1,Math.abs(T)*4))+N*(Math.min(1,d[M]*w)*.3+I*.15)+V*(I*.55+k*.25*Math.min(1,Math.abs(T)*4)),Z=z*Math.max(0,k)**3*Math.min(1,Math.max(0,T)*3)*.9+V*Math.max(0,k)**4*Math.min(1,Math.max(0,T)*3)*.25;j=Math.max(-1,Math.min(1,j));let P=Math.round(j*32767+32768);o[M*4]=P>>>8,o[M*4+1]=P&255,o[M*4+2]=Math.round(Math.min(1,Z)*255),o[M*4+3]=255}}return o}var K0=["none","flow","orb","drift","swell","caustics","contour","aurora","ripple","halo","interference","mesh","cascade","constellation","topographic","ribbon","zine"],jt=["glyph","dot","pixel","mosaic","lego","voxel","disco","dither","hex","led","cmyk","stipple","engraving","crosshatch","woodblock","risograph","pointillism","inlay","tick","bayer","blue-noise"],Qr=["plain","ascii","hybrid","grain","gradient","bayer","halftone","mercury","prism","foil","silk"],q0=[{value:"fluid",label:"Fluid",description:"An ink-in-water wake that bends the image and swirls the characters."},{value:"lantern",label:"Lantern",description:"A soft light follows the pointer and lifts the characters it passes, without distortion."},{value:"trail",label:"Trail",description:"The Asciify Trail: in the wake, sparse characters fill in and dense ones open up, then settle. No distortion."},{value:"loupe",label:"Loupe",description:"A glass loupe glides after the pointer and magnifies the characters it covers."},{value:"reveal",label:"Reveal",description:"Under a soft spotlight the characters take the source image's own colours. Best over a photo or video in one ink."},{value:"liquid-glass",label:"Liquid glass",description:"A glass lens rides the pointer and stretches with its speed: it magnifies what it covers, splits light at the rim and catches a highlight."},{value:"gold-burnish",label:"Gold burnish",description:"A warm light under the pointer rakes across the picture's relief: high points catch a brushed-gold highlight, low points fall into shadow."},{value:"studio-light",label:"Studio light",description:"The pointer is a softbox over the surface: forms turn toward it and fall away into shadow, with a clean highlight on near edges."},{value:"silk-fold",label:"Silk fold",description:"The picture folds like silk along the pointer's path, its creases catching a pearl sheen, and smooths out when the hand stops."},{value:"gravity",label:"Gravity",description:"A gravity well under the pointer: the picture bends round a dark core with a bright rim."},{value:"ripple",label:"Ripple",description:"Rings travel out from the pointer and fade, lifting the characters as they pass."},{value:"scatter",label:"Scatter",description:"Characters near the pointer shuffle to other glyphs and settle back as it moves on."},{value:"none",label:"Off",description:"The field stays still under the pointer."}],Y0=[{value:"surface",label:"Surface",description:"A wave travels over the picture, fast over smooth areas and slow on detail, wrapping round the subject. Photos and video."},{value:"depth",label:"Depth",description:"A shockwave rolls across the picture's 3D depth, wrapping over the subject before it crosses depth edges. Photos and video."},{value:"ring",label:"Ring",description:"A plain ring spreads from the press."},{value:"liquid-glass",label:"Liquid glass",description:"A glass ripple runs out from the press, bending the picture under it and catching light on its crest."},{value:"gold-bloom",label:"Gold bloom",description:"Warm gold light blooms from the press and flows outward over the surface's depth."},{value:"ink-drop",label:"Ink drop",description:"A drop of ultramarine ink lands where you press, feathers out along the grain and slowly lifts away."},{value:"silk-sweep",label:"Silk sweep",description:"A band of pearl light sweeps out over the surface's depth, combed into fine silk threads."},{value:"glyph-decode",label:"Glyph decode",description:"A ring of characters scrambles outward and decodes back into the picture behind its front."},{value:"none",label:"Off",description:"Presses leave the field alone."}],W0={radius:.13,strength:.5,trail:.45,follow:12},V0={bloom:0,bloomRadius:2,scanlines:0,grain:0,chroma:0,curvature:0,vignette:0,glitch:0,dust:0,tint:"",tintAmount:0,tintBlend:"color"},J0={strength:.55,radius:.45},yt={radius:.075,force:1,dissipation:1.6,refraction:.03,glow:.55,resolution:128,curl:24},Z0={charset:" .,:-=+*#%@",cellSize:12,cellAspect:1,cellFit:"pixel",font:'ui-monospace, "SF Mono", Menlo, Consolas, monospace',fontWeight:500,glyphScale:.8,mark:"glyph",surface:"plain",dotScale:.9,markAngle:-35,accents:0,shuffle:0,sample:"area",linePitch:.5,lineWeight:1,sparkle:0,textRepeat:"flow",glyphOrder:"tone",color:"ink",ink:"#f3ba32",highlight:"auto",background:"transparent",brightness:0,contrast:1,gamma:1,invert:!1,levels:"auto",blend:"auto",saturation:1.1,ramp:[],shade:.5,backdrop:0,fit:"cover",focus:{x:.5,y:.5},vignette:0,drift:0,scene:"flow",scale:1,clear:!1,speed:1,hover:"fluid",fluid:yt,lantern:W0,trail:J0,post:V0,scope:"all",tap:"surface",depth:!1,maxPixelRatio:2,respectReducedMotion:!0},W=(e,t,r,o)=>typeof e=="number"&&Number.isFinite(e)?Math.min(r,Math.max(t,e)):o,Ca=(e,t)=>typeof e=="string"&&/^#([\\da-f]{3}|[\\da-f]{6})$/i.test(e.trim())?e.trim().toLowerCase():t,ci=/^[\\u0020-\\u007e\\u00a0-\\u02ff\\u0370-\\u0482\\u048a-\\u052f\\u2010-\\u20cf\\u2100-\\u2bff]*$/,La;function Pt(e){return Pa(e).slice()}var zr=new Map;function Pa(e){let t=zr.get(e);if(t)return t;let r=$0(e);return zr.size>=32&&zr.delete(zr.keys().next().value),zr.set(e,r),r}function $0(e){if(!ci.test(e)&&La===void 0){let r=Intl.Segmenter;La=r?new r(void 0,{granularity:"grapheme"}):null}return(La&&!ci.test(e)?Array.from(La.segment(e),r=>r.segment):Array.from(e)).filter(r=>r!==\`
\`&&r!=="\\r"&&r!=="	").slice(0,256)}function el(e){let t=Pt(e).filter(r=>r.trim());return t.length>0&&t.filter(Ma).length*2>t.length}var tl=(e,t,r)=>{let o=jt.includes(e)?e:t;return(o==="glyph"||o==="inlay")&&el(r)},rl=(e,t)=>{if(!Array.isArray(e))return t;let r=e.map(o=>Ca(o,"")).filter(Boolean).slice(0,6);return r.length>=2?r:[]};function Jo(e={},t=Z0){let r=typeof e.charset=="string"&&Pt(e.charset).length>=2?e.charset:t.charset,o=t.fluid||yt,s=e.fluid===void 0?t.fluid:e.fluid,i=s===!1?!1:(()=>{let d=s===!0||!s?o:{...o,...s};return{radius:W(d.radius,.005,.5,yt.radius),force:W(d.force,0,8,yt.force),dissipation:W(d.dissipation,.05,20,yt.dissipation),refraction:W(d.refraction,0,.5,yt.refraction),glow:W(d.glow,0,2,yt.glow),resolution:Math.round(W(d.resolution,16,512,yt.resolution)),curl:W(d.curl,0,80,yt.curl)}})(),c=K0.includes(e.scene)?e.scene:t.scene,n=!!e.clear&&typeof e.clear=="object"&&("element"in e.clear||"nodeType"in e.clear||"rects"in e.clear),u=e.clear===void 0||n?t.clear:e.clear,f=u?{x:W(u.x,-.5,1.5,.25),y:W(u.y,-.5,1.5,.3),width:W(u.width,0,2,.5),height:W(u.height,0,2,.4),feather:W(u.feather,.005,1,.12),shape:u.shape==="rect"?"rect":"ellipse",pointer:W(u.pointer,0,1,0)}:!1;return{charset:r,cellSize:W(e.cellSize,1,96,t.cellSize),cellAspect:tl(e.mark,t.mark,r)?Math.max(1,W(e.cellAspect,.3,2,t.cellAspect)):W(e.cellAspect,.3,2,t.cellAspect),cellFit:e.cellFit==="fill"||e.cellFit==="pixel"?e.cellFit:t.cellFit,font:typeof e.font=="string"&&e.font.trim()?e.font:t.font,fontWeight:Math.round(W(e.fontWeight,100,900,t.fontWeight)),glyphScale:W(e.glyphScale,.3,1.6,t.glyphScale),mark:jt.includes(e.mark)?e.mark:t.mark,surface:Qr.includes(e.surface)?e.surface:t.surface,dotScale:W(e.dotScale,.1,1.4,t.dotScale),markAngle:W(e.markAngle,-360,360,t.markAngle),accents:W(e.accents,0,.3,t.accents),shuffle:W(e.shuffle,0,4,t.shuffle),sample:e.sample==="point"||e.sample==="area"||e.sample==="shape"?e.sample:t.sample,linePitch:W(e.linePitch,.2,4,t.linePitch),lineWeight:W(e.lineWeight,.2,3,t.lineWeight),sparkle:W(e.sparkle,0,.05,t.sparkle),textRepeat:e.textRepeat==="row"||e.textRepeat==="flow"?e.textRepeat:t.textRepeat,glyphOrder:e.glyphOrder==="text"||e.glyphOrder==="tone"||e.glyphOrder==="scatter"?e.glyphOrder:t.glyphOrder,color:e.color==="source"||e.color==="ink"?e.color:t.color,ink:Ca(e.ink,t.ink),highlight:e.highlight==="auto"?"auto":Ca(e.highlight,t.highlight),ramp:rl(e.ramp,t.ramp),background:e.background==="transparent"?"transparent":Ca(e.background,t.background),brightness:W(e.brightness,-1,1,t.brightness),contrast:W(e.contrast,0,4,t.contrast),gamma:W(e.gamma,.2,5,t.gamma),invert:typeof e.invert=="boolean"?e.invert:t.invert,levels:e.levels==="none"||e.levels==="auto"?e.levels:t.levels,blend:e.blend==="auto"||e.blend==="coarse"||e.blend==="on"||e.blend==="off"?e.blend:t.blend,saturation:W(e.saturation,0,3,t.saturation),shade:W(e.shade,0,1,t.shade),backdrop:W(e.backdrop,0,1,t.backdrop),fit:e.fit==="contain"||e.fit==="cover"?e.fit:t.fit,focus:{x:W(e.focus?.x,0,1,t.focus.x),y:W(e.focus?.y,0,1,t.focus.y)},vignette:W(e.vignette,0,1,t.vignette),drift:W(e.drift,0,2,t.drift),scene:c,scale:W(e.scale,.2,6,t.scale),clear:f,speed:W(e.speed,0,5,t.speed),hover:q0.some(d=>d.value===e.hover)?e.hover:t.hover,fluid:i,lantern:{radius:W(e.lantern?.radius,.02,.6,t.lantern.radius),strength:W(e.lantern?.strength,0,1.5,t.lantern.strength),trail:W(e.lantern?.trail,0,3,t.lantern.trail),follow:W(e.lantern?.follow,1,60,t.lantern.follow)},trail:{strength:W(e.trail?.strength,0,1,t.trail.strength),radius:W(e.trail?.radius,.1,1,t.trail.radius)},post:{bloom:W(e.post?.bloom,0,2,t.post.bloom),bloomRadius:W(e.post?.bloomRadius,.5,8,t.post.bloomRadius),scanlines:W(e.post?.scanlines,0,1,t.post.scanlines),grain:W(e.post?.grain,0,1,t.post.grain),chroma:W(e.post?.chroma,0,1,t.post.chroma),curvature:W(e.post?.curvature,0,1,t.post.curvature),vignette:W(e.post?.vignette,0,1,t.post.vignette),glitch:W(e.post?.glitch,0,1,t.post.glitch),dust:W(e.post?.dust,0,1,t.post.dust),tint:typeof e.post?.tint=="string"?e.post.tint.trim():t.post.tint,tintAmount:W(e.post?.tintAmount,0,1,t.post.tintAmount),tintBlend:e.post?.tintBlend==="multiply"||e.post?.tintBlend==="screen"||e.post?.tintBlend==="overlay"||e.post?.tintBlend==="color"?e.post.tintBlend:t.post.tintBlend},scope:e.scope===void 0?t.scope:Vs(e.scope),tap:Y0.some(d=>d.value===e.tap)?e.tap:t.tap,depth:typeof e.depth=="boolean"?e.depth:t.depth,maxPixelRatio:W(e.maxPixelRatio,.5,4,t.maxPixelRatio),respectReducedMotion:typeof e.respectReducedMotion=="boolean"?e.respectReducedMotion:t.respectReducedMotion}}function Zo(e,t,r,o,s,i={x:.5,y:.5}){if(!(e>0&&t>0&&r>0&&o>0))return{scale:[1,1],offset:[0,0]};let c=e/t,n=r/o,u=n>c,f=s==="cover"?u?[c/n,1]:[1,n/c]:u?[1,n/c]:[c/n,1],d=s==="cover"?[(1-f[0])*i.x,(1-f[1])*i.y]:[(1-f[0])*.5,(1-f[1])*.5];return{scale:f,offset:d}}function ui(e,t,r,o,s,i,c=8){if(!(r>=16&&o>=16&&e>0&&t>0&&s>0))return 1;let n=i==="cover"?Math.min(e/r,t/o):Math.max(e/r,t/o),u=c/s/n;return u>.5?1:2**-Math.floor(Math.log2(1/u))}function fi(e,t,r,o,s,i,c){if(e!=="fill"||!(s>0&&i>0))return[c.width,c.height];let n=t*o,u=n*r;return[s/Math.max(1,Math.floor(s/u+1e-6)),i/Math.max(1,Math.floor(i/n+1e-6))]}function Ba(e,t,r,o){let s=Math.max(2,Math.round(e*r)),i=Math.max(2,Math.round(s*t)),c=Math.min(16,Math.max(1,o)),n=Math.ceil(o/c);return{width:i,height:s,columns:c,rows:n,atlasWidth:c*i,atlasHeight:n*s}}function pr(e){let t=e.replace("#",""),r=t.length===3?t.split("").map(s=>s+s).join(""):t,o=Number.parseInt(r,16);return Number.isFinite(o)&&r.length===6?[(o>>16&255)/255,(o>>8&255)/255,(o&255)/255]:[0,0,0]}function $o(e){let t=new Uint32Array(256),r=0;for(let c=0;c+3<e.length;c+=4)e[c+3]<8||(t[Math.round(.2126*e[c]+.7152*e[c+1]+.0722*e[c+2])]++,r++);if(!r)return[0,1];let o=c=>{let n=0;for(let u=0;u<256;u++)if(n+=t[u],n>=r*c)return u/255;return 1},s=o(.02),i=o(.98);return i-s<.08?[0,1]:[s,i]}var gr=e=>e.hover==="fluid"&&!e.fluid?"none":e.hover;function di(e,t,r=24,o=.12,s="ellipse"){return e.width>0&&e.height>0?{x:(t.left-r-e.left)/e.width,y:(t.top-r-e.top)/e.height,width:(t.width+r*2)/e.width,height:(t.height+r*2)/e.height,feather:o,shape:s}:!1}function hi(e){let t=Pt(e),r=[];for(let o=0;o<t.length&&r.length<16;){if(!t[o].trim()){o++;continue}let s=o;for(;o<t.length&&t[o].trim();)o++;r.push(s,o-s)}return r}function mi(e,t,r=256){let o=Math.min(.16666666666666666,r/Math.max(1,e,t));return[Math.max(2,Math.round(e*o)),Math.max(2,Math.round(t*o))]}function pi(e,t,r,o,s=8,i=28,c=new Uint8Array(r*o)){let n=r*o;if(c.length!==n&&(c=new Uint8Array(n)),c.fill(0),!(t.width>0&&t.height>0)||!e.length)return c;let u=r/t.width,f=o/t.height,d=Math.max(0,Math.round(i/2.56*u)),h=s+i*.5;for(let A of e){if(!(A.width>0&&A.height>0))continue;let y=Math.max(0,Math.round((A.left-h-t.left)*u)),M=Math.min(r,Math.round((A.left+A.width+h-t.left)*u)),S=Math.max(0,Math.round((A.top-h-t.top)*f)),a=Math.min(o,Math.round((A.top+A.height+h-t.top)*f));for(let T=S;T<a;T++)c.fill(255,(o-1-T)*r+y,(o-1-T)*r+Math.max(y,M))}if(!d)return c;let w=new Float32Array(Math.max(r,o)),v=new Float32Array(Math.max(r,o)+1),b=(A,y,M)=>{for(let S=0;S<3;S++){for(let a=0;a<A;a++)w[a]=c[M+a*y];v[0]=0;for(let a=0;a<A;a++)v[a+1]=v[a]+w[a];for(let a=0;a<A;a++){let T=Math.max(0,a-d),R=Math.min(A,a+d+1);c[M+a*y]=Math.round((v[R]-v[T])/(R-T))}}};for(let A=0;A<o;A++)b(r,1,A*r);for(let A=0;A<r;A++)b(o,r,A);return c}var gi=!1,al=6,ol=4,nl=.08,sl=/\\.(mp4|webm|mov|m4v|ogv)(\\?|#|$)/i;var il=()=>{let e=typeof navigator>"u"?void 0:navigator;return 1e3/(!!e&&(e.hardwareConcurrency>0&&e.hardwareConcurrency<=2||!!e.deviceMemory&&e.deviceMemory<=2||!!e.connection?.saveData)?30:60)-2},ll=3840*2160;var vi=new WeakMap;function Bt(e,t){let r=vi.get(e);(!r||r.length!==t.length)&&vi.set(e,r=new Float64Array(t.length).fill(NaN));let o=!1;for(let s=0;s<t.length;s++)r[s]!==t[s]&&(o=!0,r[s]=t[s]);return o}var cl=[new Float64Array(1),new Float64Array(2),new Float64Array(3),new Float64Array(4)],jr=(e,t,r,o)=>{let s=o!==void 0?4:r!==void 0?3:t!==void 0?2:1,i=cl[s-1];return i[0]=e,s>1&&(i[1]=t),s>2&&(i[2]=r),s>3&&(i[3]=o),i},q=(e,t,r)=>{t&&Bt(t,jr(r))&&e.uniform1f(t,r)},Se=(e,t,r)=>{t&&Bt(t,jr(r))&&e.uniform1i(t,r)},Xe=(e,t,r,o)=>{t&&Bt(t,jr(r,o))&&e.uniform2f(t,r,o)},ul=(e,t,r,o,s)=>{t&&Bt(t,jr(r,o,s))&&e.uniform3f(t,r,o,s)},_e=(e,t,r,o,s,i)=>{t&&Bt(t,jr(r,o,s,i))&&e.uniform4f(t,r,o,s,i)},fl=(e,t,r)=>{t&&Bt(t,r)&&e.uniform2fv(t,r)},Xr=(e,t,r)=>{t&&Bt(t,r)&&e.uniform3fv(t,r)},_r=(e,t,r)=>{t&&Bt(t,r)&&e.uniform4fv(t,r)},tn=0,dl=2,hl=1280*720,Da={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"},rn=(e,t)=>\`\${e.fontWeight} \${Math.max(1,t.height*e.glyphScale)}px \${e.font}\`,xi=(e,t)=>\`\${Pa(e.charset).join("")}\\0\${rn(e,t)}\\0\${t.width}x\${t.height}x\${t.columns}\`;function ml(e,t,r,o){let s=Math.min(globalThis.devicePixelRatio||1,e.maxPixelRatio,Math.sqrt(ll/Math.max(1,t*r)));return o<1&&s>1?Math.max(1,s*o):s}var Et={atlas:(e,t,r)=>yi(e,t,r),shapes:e=>pl(e),blueNoise:()=>null},bi=(e,t)=>xi(e,t);function yi(e,t,r){let o=Pt(e.charset),s=document.createElement("canvas");s.width=t.atlasWidth,s.height=t.atlasHeight;let i=s.getContext("2d");i.fillStyle="#fff",i.textAlign="center",i.textBaseline="alphabetic";let c=rn(e,t),n=Math.max(1,t.height*e.glyphScale),u=\`\${e.fontWeight} \${n}px \${Ws}, \${e.font}\`;i.font=c;let f=i.measureText("M"),d=f.actualBoundingBoxAscent||t.height*e.glyphScale*.7,h=f.actualBoundingBoxDescent||0,w=(t.height+d-h)/2;o.forEach((A,y)=>{let M=y%t.columns*t.width+t.width/2,S=Math.floor(y/t.columns)*t.height+w,a=Ma(A);if(i.save(),i.beginPath(),i.rect(M-t.width/2,S-w,t.width,t.height),i.clip(),a){i.font=u;let T=i.measureText(A),R=Math.max(T.width,(T.actualBoundingBoxLeft||0)+(T.actualBoundingBoxRight||0)),N=(T.actualBoundingBoxAscent||n*.88)+(T.actualBoundingBoxDescent||n*.12),z=Math.min(1,t.width*.94/Math.max(1,R),t.height*.94/Math.max(1,N));i.translate(M,Math.floor(y/t.columns)*t.height+t.height/2),i.scale(z,z),i.translate(((T.actualBoundingBoxLeft||0)-(T.actualBoundingBoxRight||0))/2,((T.actualBoundingBoxAscent||n*.88)-(T.actualBoundingBoxDescent||n*.12))/2),i.fillText(A,0,0),i.font=c}else{let T=i.measureText(A).width;i.translate(M,S),T>t.width*.96&&i.scale(t.width*.96/T,1),i.fillText(A,0,0)}i.restore()});let v=!0,b=document.fonts;try{v=b?.check?b.check(c,o.join("")):!0}catch{}return r&&queueMicrotask(()=>{s.width=s.height=1}),{image:s,final:v}}function pl(e){let t=Pt(e.charset),r=new Uint8Array(t.length*16),o=Ba(60,e.cellAspect,1,t.length);try{let{image:s}=yi(e,o,!1),i=s,c=i.width,n=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,i.width,i.height).data;i.width=i.height=1,t.forEach((u,f)=>{let d=f%o.columns*o.width,h=Math.floor(f/o.columns)*o.height,w=new Float64Array(15),v=new Float64Array(15),b=0;for(let y=0;y<o.height;y++)for(let M=0;M<o.width;M++){let S=n[((h+y)*c+d+M)*4+3]/255,a=Math.min(4,Math.floor(y*5/o.height))*3+Math.min(2,Math.floor(M*3/o.width));w[a]+=S,v[a]++,b+=S}let A=0;for(let y=0;y<15;y++){let M=w[y]/Math.max(1,v[y]);M>A&&(A=M),r[f*16+y]=Math.round(255*M)}r[f*16+15]=Math.round(255*Math.max(A,b/(o.width*o.height)))})}catch{}return r}var gl=(e,t)=>e.length===t.length&&e.every((r,o)=>r===t[o]);function Ei(e,t={}){let r=l=>typeof HTMLElement<"u"&&l instanceof HTMLElement,o=l=>{let m=l.clear;return s(m)?{element:null,rest:{...l,clear:!1}}:r(m)?{element:{element:m},rest:{...l,clear:void 0}}:m&&typeof m=="object"&&r(m.element)?{element:m,rest:{...l,clear:void 0}}:{element:null,rest:l}},s=l=>!!l&&typeof l=="object"&&"rects"in l,i=o(t).element,c=s(t.clear)?t.clear:null,n=Jo(o(t).rest),u=t.onError,f=e.ownerDocument,d=!f||typeof document>"u"||f===document,h=t.context??"auto",w=()=>{let l=e.clientWidth||0,m=e.clientHeight||0,p=Math.min(globalThis.devicePixelRatio||1,n.maxPixelRatio);return l*m*p*p},b=!d||h==="own"||h==="auto"&&tn<dl&&w()>=hl?e.getContext("webgl2",Da):null,A=!b&&d?qs():null,y=A?e.getContext("2d",{alpha:!0}):null,M=!!(A&&y),S=M?A.gl:b??e.getContext("webgl2",Da);if(!S)throw new Error("WebGL2 is not available for the glyph field.");let a=S;M||tn++;let T=_o(a),R=M?null:a.getContextAttributes(),N=!!R&&Object.keys(Da).every(l=>R[l]===Da[l]),z=M?null:new Nr(a,()=>{Ot()&&he()}),V=()=>M?A.frames:z;M&&Ys(e,!0),e.setAttribute("role","img"),e.setAttribute("aria-label",t.label??"ASCII artwork"),e.dataset.renderer="glyph-field";let re=!1,ae=M?null:a.getExtension("KHR_parallel_shader_compile"),D=null,Y=null,O=null,k,I,j=null,Z=null,P=[],_=[],J=null,ne=!1,le=null,be=null,Ue=[],$=0,B=0,pe=1,ce=0,ue=Ba(n.cellSize,n.cellAspect,1,2),fe=2,me=0,Re=0,Ie=0,G=null,Ee=!1,Ne=null,Ke=0,ge=0,qe=0,ze=null,Ae=0,Ye=0,tt=0,We=!0,rt=0,at=[0,1],ot=-1/0,Dt=-1/0,Kr=!1,qt=il(),mt=new Float32Array(16),ft=!1,br=0,pt=0,ie=!0,Ve=!1,Le=!1,It=!1,x=!1,U=!0,L=t.effects??[],Te=()=>[...ko(n.hover)?[fs(n.hover)]:[],...ma(n.tap)?[ds(n.tap)]:[],...L].slice(0,4),oe=Te(),ve=!!t.live,Me=[],C={target:null,at:[-1,-1],presence:0,data:new Float32Array(32),vel:[0,0],down:!1,pressed:0,taps:[],tapData:new Float32Array(Lr*4)},K=4e3;function te(l,m,p){if(!oe.length||Ve||x)return;let E=performance.now(),g=C.taps[C.taps.length-1];g&&E-g.born<60&&Math.abs(g.x-l)+Math.abs(g.y-m)<.02||(C.taps=[...C.taps,{x:l,y:m,born:E,strength:p}].slice(-Lr),he())}let ee=null,de=null,ye=1/60,De=0,Ge=0,Ce=[],He=new Float32Array(16),nt=()=>{if(!i)return;let{element:l,padding:m=32,feather:p=.16,shape:E="rect",pointer:g=0}=i,F=di(e.getBoundingClientRect(),l.getBoundingClientRect(),m,p,E),Q=F&&g>0?{...F,pointer:Math.min(1,Math.max(0,g))}:F,H=n.clear;JSON.stringify(H)!==JSON.stringify(Q)&&(n={...n,clear:Q},ie=!0)},Oe=null,lt=new Uint8Array(0),ct=0,Gt=0,Yt=!1,sn=null,Ga=new Float64Array(0),Wt=!0,Ti=()=>{if(!c){Yt&&(Yt=!1,ie=!0);return}let l=c.rects,m=typeof l=="function"?l():l;if(m===sn&&!Wt)return;sn=m;let p=e.getBoundingClientRect(),[E,g]=mi(p.width,p.height),F=new Float64Array(m.length*4+6);F[0]=p.left,F[1]=p.top,F[2]=p.width,F[3]=p.height,F[4]=c.padding??8,F[5]=c.softness??28,m.forEach((H,se)=>{F[6+se*4]=H.left,F[7+se*4]=H.top,F[8+se*4]=H.width,F[9+se*4]=H.height});let Q=!Wt&&F.length===Ga.length&&F.every((H,se)=>H===Ga[se]);Wt=!1,!(Q&&Yt)&&(Ga=F,lt=pi(m,p,E,g,F[4],F[5],lt),!Le&&(Oe??(Oe=st(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,Oe),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),E!==ct||g!==Gt?a.texImage2D(a.TEXTURE_2D,0,a.R8,E,g,0,a.RED,a.UNSIGNED_BYTE,lt):a.texSubImage2D(a.TEXTURE_2D,0,0,0,E,g,a.RED,a.UNSIGNED_BYTE,lt),a.pixelStorei(a.UNPACK_ALIGNMENT,4),ct=E,Gt=g,Yt=!0,ie=!0))},ln=()=>{i&&nt(),ie=!0,he()},cn=!1,yr=()=>{let l=(!!i||!!c&&typeof c.rects=="function")&&typeof window<"u"&&typeof window.addEventListener=="function";l!==cn&&(cn=l,l?window.addEventListener("scroll",ln,{passive:!0,capture:!0}):window.removeEventListener("scroll",ln,{capture:!0}))},Ha=l=>l==="lantern"||l==="loupe"||l==="reveal",Pe={target:null,at:null,strength:0,trail:[]},Er=new Float32Array(36),Je=null,wt=null,qr=!1,un=()=>{if(!$||!B)return null;let l=$/B,m=Math.round(l>=1?128:128*l),p=Math.round(l>=1?128/l:128);return(!Je||Je.width!==m||Je.height!==p)&&(Je=new wa(m,p),wt||(wt=st(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,wt),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,m,p,0,a.RGBA,a.UNSIGNED_BYTE,Je.pixels),qr=!0),Je},Fi=l=>{let m=un();return!m||!m.active?!1:(m.step(l),a.bindTexture(a.TEXTURE_2D,wt),a.texSubImage2D(a.TEXTURE_2D,0,0,0,m.width,m.height,a.RGBA,a.UNSIGNED_BYTE,m.pixels),qr=!0,!0)},we=null,Vt=null,Ua=new Uint8Array(0),At=!1,Mr=null,Jt=null,Na=-1,fn=[-.5,-.8],Yr=[0,0],dn=()=>{if(!(!we||!G))try{if(Jt??(Jt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!Jt)return;let l=G instanceof HTMLVideoElement,m=l?we.cols>>1:we.cols,p=l?we.rows>>1:we.rows,E=Jt.canvas;E.width!==m||E.height!==p?(E.width=m,E.height=p):Jt.clearRect(0,0,m,p);let g=Ke||1,F=ge||1;Jt.drawImage(G,Qe.offset[0]*g,Qe.offset[1]*F,Qe.scale[0]*g,Qe.scale[1]*F,0,0,m,p),Mr=ni(Jt.getImageData(0,0,m,p).data,m,p,Mr),Yr[0]=m,Yr[1]=p,ii(we,Mr,fn,m,p)}catch{}},hn=(l,m,p)=>{if(!$||!B)return;let E=$/B,g=Math.round(E>=1?128:128*E),F=Math.round(E>=1?128/E:128);(!we||we.cols!==g||we.rows!==F)&&(we=new Ra(g,F),Mr=null,Ua=new Uint8Array(g*F*4),Vt??(Vt=st(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,Vt),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,g,F,0,a.RGBA,a.UNSIGNED_BYTE,null)),we.base=Math.min(g,F)*1.1,we.mass=0,we.calm=7,we.fade=1.6,dn(),Na=tt,we.drop(l*(g-1),m*(F-1),p,2.2),he()},Si=l=>{if(!we?.live||!Vt)return At?(At=!1,!0):!1;G instanceof HTMLVideoElement&&Na!==tt&&(dn(),Na=tt),we.step(l,.45+.55*Math.exp(-we.age/.7));let m=Math.min(1,Math.exp(-(we.age-.9)/.5));return m<.02?(we.clear(),At=!1,!0):(li(we,Mr??new Float32Array(0),fn,Ua,m,Yr[0],Yr[1]),a.bindTexture(a.TEXTURE_2D,Vt),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texSubImage2D(a.TEXTURE_2D,0,0,0,we.cols,we.rows,a.RGBA,a.UNSIGNED_BYTE,Ua),At=!0,!0)},ki=(l,m)=>{let p=n.lantern,E=Pe.target;if(E){let F=Pe.at;if(!F)Pe.at=[E[0],E[1]];else if(Tt())F[0]=E[0],F[1]=E[1];else{let se=1-Math.exp(-p.follow*l);F[0]+=(E[0]-F[0])*se,F[1]+=(E[1]-F[1])*se}let Q=Pe.at,H=Pe.trail[Pe.trail.length-1];p.trail>0&&(!H||m-H.born>28&&Math.hypot(Q[0]-H.x,Q[1]-H.y)>.004)&&(Pe.trail.push({x:Q[0],y:Q[1],born:m}),Pe.trail.length>12&&Pe.trail.shift())}Pe.strength+=((E?1:0)-Pe.strength)*(1-Math.exp(-l*(E?9:5)));let g=Pe.trail;for(let F=g.length-1;F>=0;F--)p.trail>0&&m-g[F].born<p.trail*4e3||g.splice(F,1);Er.fill(0);for(let F=0;F<g.length;F++){let Q=g[F];Er[F*3]=Q.x,Er[F*3+1]=Q.y,Er[F*3+2]=.55*Math.exp(-(m-Q.born)/1e3/Math.max(.01,p.trail))}return Pe.strength>.003||g.length>0},Oa=0,mn=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null,pn=!!mn?.matches,Tt=()=>n.respectReducedMotion&&pn,za,Ri=new Promise(l=>{za=l}),gt=!0,Zt=l=>u?.(l instanceof Error?l:new Error(String(l))),gn=(l,m)=>{let p=a.createShader(l);return Ue.push(p),a.shaderSource(p,m),a.compileShader(p),p},wr=l=>{if(M)return A.program(l);be??(be=gn(a.VERTEX_SHADER,ns));let m=a.createProgram(),p=gn(a.FRAGMENT_SHADER,l);return a.attachShader(m,be),a.attachShader(m,p),a.linkProgram(m),{program:m,locations:null,fragment:p}},Wr=(l,m=!1)=>{if(l.locations)return!0;if(M)return A.linked(l,m);let{program:p,fragment:E}=l;if(!m&&ae&&!a.getProgramParameter(p,ae.COMPLETION_STATUS_KHR))return!1;if(!a.getProgramParameter(p,a.LINK_STATUS)){if(a.isContextLost())return!1;throw new Error(a.getShaderInfoLog(E)||a.getProgramInfoLog(p)||"Glyph field program failed to link.")}let g={};for(let F=a.getProgramParameter(p,a.ACTIVE_UNIFORMS)-1;F>=0;F--){let Q=a.getActiveUniform(p,F).name.replace(/\\[0\\]$/,"");g[Q]=a.getUniformLocation(p,Q)}return l.locations=g,!0},Qa=(l=!1)=>{if(!D||!Y)return!1;try{if(!Wr(D,l))return!1}catch(m){if(!oe.length)throw m;let p=oe.map(E=>E.name).join(", ");return no([]),Zr(),Zt(new Error(\`Field effects (\${p}) did not compile, so the field draws without them. \${m instanceof Error?m.message:String(m)}\`)),!1}return Wr(Y,l)},st=l=>{let m=a.createTexture();return a.bindTexture(a.TEXTURE_2D,m),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,l),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,l===a.LINEAR_MIPMAP_LINEAR?a.LINEAR:l),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),m},Xa=()=>{Z&&(a.deleteTexture(Z.ink),a.deleteTexture(Z.under),a.deleteFramebuffer(Z.buffer),Z.glow&&a.deleteTexture(Z.glow),Z=null)},vn=()=>fi(n.cellFit,n.cellSize,n.cellAspect,pe,$,B,ue),Li=()=>{let[l,m]=vn(),p=Math.ceil($/l-1e-4),E=Math.ceil(B/m-1e-4),g=n.post.bloom>0;if(Z&&Z.columns===p&&Z.rows===E&&!!Z.glow===g)return Z;Xa();let F=()=>{let bt=st(a.NEAREST);return a.texStorage2D(a.TEXTURE_2D,1,re?a.RGBA8:a.RGBA16F,p,E),bt},Q=F(),H=F(),se=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,se),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Q,0),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT1,a.TEXTURE_2D,H,0);let it=null;return g&&(it=st(a.LINEAR_MIPMAP_LINEAR),a.texStorage2D(a.TEXTURE_2D,Math.floor(Math.log2(Math.max(p,E)))+1,a.RGBA8,p,E),a.bindFramebuffer(a.FRAMEBUFFER,se),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT2,a.TEXTURE_2D,it,0)),a.drawBuffers(it?[a.COLOR_ATTACHMENT0,a.COLOR_ATTACHMENT1,a.COLOR_ATTACHMENT2]:[a.COLOR_ATTACHMENT0,a.COLOR_ATTACHMENT1]),Z={ink:Q,under:H,glow:it,buffer:se,columns:p,rows:E}},_a=()=>!!n.fluid&&gr(n)==="fluid",ja=()=>{J?.release(),ne=!1,P.forEach(l=>a.deleteTexture(l)),_.forEach(l=>a.deleteFramebuffer(l)),P=[],_=[]};function xn(){O&&!M&&a.deleteProgram(O.program),O=wr(is(re)),M?J?.release():J?.dispose(),J=re?null:hs(a,wr,l=>Wr(l))}let bn=()=>{ja();let l=n.fluid;if(!l||!_a()||!$||!B)return;O||xn();let m=l.resolution,p=$/B;if(me=p>=1?m:Math.max(8,Math.round(m*p)),Re=p>=1?Math.max(8,Math.round(m/p)):m,ne=!!J&&J.resize(me,Re),ne){Ie=0;return}let E=()=>{ja();for(let g=0;g<2;g++){let F=st(a.LINEAR);a.texImage2D(a.TEXTURE_2D,0,re?a.RGBA8:a.RGBA16F,me,Re,0,a.RGBA,re?a.UNSIGNED_BYTE:a.HALF_FLOAT,null);let Q=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,Q),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,F,0),P.push(F),_.push(Q)}return a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE};if(!E()){if(re)throw new Error("The glyph field could not allocate its fluid buffers.");re=!0,Zr(),xn(),E()}for(let g of _)a.bindFramebuffer(a.FRAMEBUFFER,g),a.viewport(0,0,me,Re),a.clearColor(re?.5:0,re?.5:0,0,1),a.clear(a.COLOR_BUFFER_BIT);a.bindFramebuffer(a.FRAMEBUFFER,null),Ie=0},Vr=-1,Ar=!1,Jr=-1,Ka=l=>l.post.bloom>0||l.post.scanlines>0||l.post.grain>0||l.post.chroma>0||l.post.curvature>0||l.post.vignette>0||l.post.glitch>0||l.post.dust>0||l.post.tintAmount>0&&!!l.post.tint;function Zr(){D&&!M&&a.deleteProgram(D.program),Y&&!M&&a.deleteProgram(Y.program),Xa(),D=wr(ha(re,oe)),Vr=jt.indexOf(n.mark),Ar=Ka(n),Jr=Qr.indexOf(n.surface),Y=wr(Cr(Vr,Ar,Jr)),(M?!A.canCompileInParallel:!ae)&&Qa(!0)}let yn=()=>rn(n,ue),qa=()=>{ie=!0,he()},Ya=()=>xi(n,ue),Wa=()=>{if(fe=Pt(n.charset).length,ue=Ba(n.cellSize,n.cellAspect,pe,fe),ce=pe,M){let p=Ya();if(j?.key!==p){let E=j;j=A.atlas(p,Va,qa),A.releaseAtlas(E,qa),k=j.texture}ie=!0;return}let{image:m}=Va();a.bindTexture(a.TEXTURE_2D,k),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,m),typeof m.getContext=="function"&&(m.width=m.height=1),ie=!0};function Va(){return Et.atlas(n,ue,M)}let En=typeof document>"u"?void 0:document.fonts,Ja=()=>{if(!En?.load)return;let l=yn();En.load(l,Pt(n.charset).join("")).then(()=>{if(!(Ve||Le||yn()!==l)){if(ta++,!M){Wa(),he();return}j&&!j.final&&j.key===Ya()&&A.paintAtlas(j,Va)}},()=>{})},Mn=l=>l.trim().replace(/^["']|["']$/g,"").toLowerCase(),Ci=l=>{let m=l.fontfaces??[],p=n.font.split(",").map(Mn);m.some(E=>p.includes(Mn(E.family)))&&Ja()},Za=()=>{if(at=[0,1],aa=!1,!(!G||n.levels==="none"))try{let l=document.createElement("canvas");l.width=l.height=64;let m=l.getContext("2d",{willReadFrequently:!0});G===ze&&(m.imageSmoothingQuality="medium"),m.drawImage(G,0,0,64,64),at=$o(m.getImageData(0,0,64,64).data)}catch{at=[0,1]}},$t=null,Ft=null,er=!1,St=-1/0,$r=new Uint8Array(0),tr=null,rr=null,ar=!1,ea=null,Ht=new Uint8Array(0),or=null,wn=-1/0,$a=()=>n.depth||n.tap==="depth"||oe.some(l=>l.depth),eo=()=>{if(!G||!$a()){ar=!1,ea=null;return}if(ar&&ea===G&&!(G instanceof HTMLVideoElement)&&!ve)return;let l=Ke||1,m=ge||1,p=Math.max(16,Math.round(l>=m?64:64*l/m)),E=Math.max(16,Math.round(m>=l?64:64*m/l));try{if(or??(or=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!or)return;let g=or.canvas;g.width!==p||g.height!==E?(g.width=p,g.height=E):or.clearRect(0,0,p,E),or.drawImage(G,0,0,p,E);let F=or.getImageData(0,0,p,E).data,Q=qo(F,p,E);Ht.length!==p*E*4&&(Ht=new Uint8Array(p*E*4));for(let H=0;H<p*E;H++){let se=H*4;Ht[se]=Math.max(0,Math.min(255,Math.round(Q.depth[H]*255))),Ht[se+1]=Math.max(0,Math.min(255,Math.round((Q.normalX[H]*.5+.5)*255))),Ht[se+2]=Math.max(0,Math.min(255,Math.round((Q.normalY[H]*.5+.5)*255))),Ht[se+3]=Math.max(0,Math.min(255,Math.round(Q.subjectMask[H]*255)))}rr??(rr=st(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,rr),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,p,E,0,a.RGBA,a.UNSIGNED_BYTE,Ht),ar=!0,ea=G}catch{ar=!1}},to=()=>{if(er=!1,Fr=!1,!G||n.scope==="all")return;let l=Ke||1,m=ge||1,p=Math.max(8,Math.round(l>=m?96:96*l/m)),E=Math.max(8,Math.round(m>=l?96:96*m/l));try{if(tr??(tr=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!tr)return;let g=tr.canvas;g.width!==p||g.height!==E?(g.width=p,g.height=E):tr.clearRect(0,0,p,E),tr.drawImage(G,0,0,p,E),An(tr.getImageData(0,0,p,E).data,p,E)}catch{return}},An=(l,m,p)=>{if(er=!1,Fr=!1,!(!G||n.scope==="all")){if(Ft=Aa(l,m,p,null,Ft),Ft.key==="none"&&m>=24&&p>=24){let E=qo(l instanceof Uint8ClampedArray?l:Uint8ClampedArray.from(l),m,p);Ft.subject.set(E.subjectMask),Ft.depth.set(E.depth),Ft.key="ground"}if(Ft.key!=="none"){$r.length!==m*p*4&&($r=new Uint8Array(m*p*4));for(let E=0;E<m*p;E++)$r[E*4+3]=Math.round(Ft.subject[E]*255);$t??($t=st(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,$t),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,m,p,0,a.RGBA,a.UNSIGNED_BYTE,$r),er=!0}}},Ut=null,ro="",ta=0,Nt=null,Tn="",Fn=null,Sn=null,kn=-1,kt=!1,nr=null,Tr={levels:!1,scope:!1},ra=0,ao=-1/0,vt,aa=!1,Fr=!1,Pi=()=>{let l=nr?.poll();l&&(Tr.levels&&n.levels!=="none"&&(at=$o(l.data)),Tr.scope&&An(l.data,l.width,l.height),(Tr.levels||Tr.scope)&&(ie=!0))},Rn=null,Ln=0,Cn=0,Sr=()=>{if(!G)return;let l=performance.now(),m=G instanceof HTMLVideoElement||ve;m&&vt===void 0&&(vt=vs(a));let p=m&&!!vt;m&&!p&&Pi(),ra++;let E=ra-ao>=8,g=!m||ot===-1/0?"now":l-ot>1500&&E&&n.levels!=="none"?"later":null,F=!m||St===-1/0?"now":l-St>160&&E&&n.scope!=="all"&&n.hover!=="none"?"later":null;!p&&g==="now"&&(Za(),ot=l),!p&&F==="now"&&(to(),St=l),$a()&&(!m||l-wn>350)&&(eo(),wn=l),a.bindTexture(a.TEXTURE_2D,I),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);try{let Q=G,H=Q.videoWidth||Q.naturalWidth||Q.width,se=Q.videoHeight||Q.naturalHeight||Q.height;if(Rn===I&&Ln===H&&Cn===se&&H&&se?a.texSubImage2D(a.TEXTURE_2D,0,0,0,a.RGBA,a.UNSIGNED_BYTE,G):(a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,G),Rn=I,Ln=H,Cn=se),m?kt=!0:(a.generateMipmap(a.TEXTURE_2D),kt=!1),Ye=H*se*4*4/3,p){let sr=!!g&&n.levels!=="none",Rr=!!F&&n.scope!=="all"&&n.hover!=="none";(sr||Rr)&&(kt&&(a.generateMipmap(a.TEXTURE_2D),kt=!1),sr&&(vt.measureLevels(I,H,se),aa=!0),Rr&&(vt.measureScope(I,H,se),Fr=!0,er=!0),ao=ra,ie=!0),g&&(ot=l),F&&(St=l);return}let it=g==="later",bt=F==="later";(it||bt)&&!nr?.pending&&(nr??(nr=ms(a)),kt&&(a.generateMipmap(a.TEXTURE_2D),kt=!1),nr.request(I,H,se,128)?(Tr={levels:it,scope:bt},ao=ra,it&&(ot=l),bt&&(St=l)):(it&&(Za(),ot=l),bt&&(to(),St=l)))}catch(Q){Zt(Q)}},Pn=()=>{nr=null,Ut=null,ro="",Nt=null,re=!a.getExtension("EXT_color_buffer_float")&&!a.getExtension("EXT_color_buffer_half_float"),Zr(),le=M?A.vertexArray():a.createVertexArray(),M||(k=st(a.NEAREST)),I=st(a.LINEAR_MIPMAP_LINEAR),a.bindTexture(a.TEXTURE_2D,I),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),a.generateMipmap(a.TEXTURE_2D),$=B=0,ce=0,Ot(),Ja(),G&&Sr()};function Ot(){let l=e.clientWidth||e.clientHeight?{width:e.clientWidth,height:e.clientHeight}:e.getBoundingClientRect();Kr=!l.width||!l.height;let m=ml(n,l.width,l.height,V().scale),p=Math.max(1,Math.round(l.width*m)),E=Math.max(1,Math.round(l.height*m));if(p===$&&E===B&&m===pe)return!1;let g=!$||Math.abs(p/E-$/B)>.01;return pe=m,$=p,B=E,e.width=$,e.height=B,ce!==pe&&Wa(),(g||_a()&&!P.length&&!ne)&&bn(),ie=!0,!0}let Bi=()=>x||Ge>=2&&!(G instanceof HTMLVideoElement)?!1:G instanceof HTMLVideoElement&&!G.paused&&!G.ended?!0:Tt()?!1:!G&&n.scene!=="none"||n.drift>0||n.surface==="grain"||n.post.grain>0||n.post.glitch>0||n.post.dust>0||oe.some(m=>m.animate),Di=(l,m)=>{let p=n.fluid;if(!p||!_.length&&!ne||(ne?!J?.ready():!O||!Wr(O)))return;let E=$/B,g=de;if(de=null,ne&&J){let se=5200*p.force*(Tt()?.35:1);g&&(Oa=m+Math.min(9,6/Math.max(.3,p.dissipation))*1e3),J.step(g?{from:g.from,to:g.to,force:[(g.to[0]-g.from[0])*se,(g.to[1]-g.from[1])*se]}:null,{dt:Math.min(l,1/60),radius:p.radius*1.1,curl:p.curl,dissipation:p.dissipation,aspect:E});return}let F=0,Q=0;if(g){let se=(Tt()?1:3)*p.force;F=(g.to[0]-g.from[0])*E*se*4,Q=(g.to[1]-g.from[1])*se*4,Oa=m+7/Math.min(p.dissipation,p.dissipation*1.1)*1e3}let H=O.locations;a.bindFramebuffer(a.FRAMEBUFFER,_[1-Ie]),a.viewport(0,0,me,Re),a.useProgram(O.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,P[Ie]),Se(a,H.uPrevious,0),Xe(a,H.uSize,me,Re),q(a,H.uAspect,E),q(a,H.uDt,l),q(a,H.uDecay,p.dissipation),q(a,H.uEnergyDecay,p.dissipation*1.1),q(a,H.uRadius,p.radius),q(a,H.uSplat,g?1:0),Xe(a,H.uFrom,g?.from[0]??0,g?.from[1]??0),Xe(a,H.uTo,g?.to[0]??0,g?.to[1]??0),Xe(a,H.uForce,F,Q),a.drawArrays(a.TRIANGLES,0,3),Ie=1-Ie},Bn=null,oa=new Float32Array(18),kr=[0,0,0],Dn=[1,1,1],In=[0,0,0,0],Qe=Zo(1,1,1,1,"cover"),Gn=null,Hn=0,Un=0,Nn=0,On=0,Ii=()=>{Bn!==n&&(Bn=n,kr=pr(n.ink),Dn=pr(n.highlight==="auto"?"#ffffff":n.highlight),In=n.background==="transparent"?[0,0,0,0]:[...pr(n.background),1],oa.fill(0),n.ramp.forEach((l,m)=>oa.set(pr(l),m*3))),(Gn!==n||Hn!==$||Un!==B||Nn!==Ke||On!==ge)&&(Gn=n,Hn=$,Un=B,Nn=Ke,On=ge,Qe=Zo($,B,Ke||1,ge||1,n.fit,n.focus))},zn=()=>{Ii(),M?A.begin($,B):z.begin();let l=n.fluid,m=G&&Ae?ue.height/B*Ae*Qe.scale[1]:1,p=n.sample==="point"?0:Math.max(0,Math.log2(Math.max(1,m))-.5);kt&&G&&(p>0||n.backdrop>0)&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,I),a.generateMipmap(a.TEXTURE_2D),kt=!1);let E=Li(),g=D.locations,F=Y.locations,Q=gr(n),H=!Tt();a.bindFramebuffer(a.FRAMEBUFFER,E.buffer),a.viewport(0,0,E.columns,E.rows),a.useProgram(D.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,I),Se(a,g.uSource,0),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,(ne?J?.velocity:P[Ie])??I),Se(a,g.uFluid,2),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,wt??I),Se(a,g.uTrailMap,3),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,(Fr?vt?.scope:$t)??I),Se(a,g.uScope,6);let se=aa&&G&&n.levels==="auto"?vt?.levels??null:null;a.activeTexture(a.TEXTURE11),a.bindTexture(a.TEXTURE_2D,se??I),Se(a,g.uLevelMap,11),q(a,g.uLevelsFromMap,se?1:0),a.activeTexture(a.TEXTURE7),a.bindTexture(a.TEXTURE_2D,Vt??I),Se(a,g.uTapMap,7),q(a,g.uTapOn,At&&G&&Ee?1:0),a.activeTexture(a.TEXTURE12),a.bindTexture(a.TEXTURE_2D,rr??I),Se(a,g.uDepthMap,12),q(a,g.uDepthOn,ar&&$a()&&G?1:0),q(a,g.uScopeMode,er&&n.scope!=="all"?n.scope==="subject"?1:2:0),q(a,g.uFluidMode,ne?1:0),Se(a,g.uHoverMode,Q==="fluid"?1:Q==="lantern"?2:Q==="trail"&&qr?3:Q==="loupe"?4:Q==="reveal"?5:0),q(a,g.uTrailAmount,n.trail.strength),ul(a,g.uLight,Pe.at?.[0]??-1,Pe.at?.[1]??-1,Ha(Q)?Pe.strength:0),Xr(a,g.uTrail,Er),q(a,g.uLightRadius,n.lantern.radius),q(a,g.uLightGain,n.lantern.strength),q(a,g.uClock,performance.now()/1e3),q(a,g.uFlicker,H?1:0),Xe(a,g.uFluidTexel,1/Math.max(1,me),1/Math.max(1,Re)),Xe(a,g.uResolution,$,B);let[it,bt]=vn();Xe(a,g.uCell,it,bt),q(a,g.uCount,fe),q(a,g.uBlend,n.blend==="on"||fe<=9&&(n.blend==="coarse"||n.blend==="auto"&&Ee)?1:0),_e(a,g.uSourceMap,Qe.scale[0],Qe.scale[1],Qe.offset[0],Qe.offset[1]),Se(a,g.uScene,G?0:So(n.scene)),Se(a,g.uMark,jt.indexOf(n.mark)),q(a,g.uOrder,n.glyphOrder==="text"?1:n.glyphOrder==="scatter"&&n.mark==="glyph"?2:0);let sr=n.sample==="shape"&&!!G&&n.mark==="glyph"&&n.glyphOrder!=="text"&&n.glyphOrder!=="scatter"&&ue.height>=8;if(sr){(Fn!==n||Sn!==ue||kn!==ta)&&(Fn=n,Sn=ue,kn=ta,Tn=\`\${Ya()}|\${ta}\`);let Be=Tn;if(ro!==Be||!Ut){ro=Be;let zt=Et.shapes(n);a.activeTexture(a.TEXTURE9),Ut??(Ut=st(a.NEAREST)),a.bindTexture(a.TEXTURE_2D,Ut),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.texImage2D(a.TEXTURE_2D,0,a.R8,16,Math.max(1,zt.length/16),0,a.RED,a.UNSIGNED_BYTE,zt),a.pixelStorei(a.UNPACK_ALIGNMENT,4)}}a.activeTexture(a.TEXTURE9),a.bindTexture(a.TEXTURE_2D,sr&&Ut||I),Se(a,g.uShapes,9),q(a,g.uShapeOn,sr?1:0),q(a,g.uShapeLod,Math.max(0,Math.log2(Math.max(1,m/5))-.5)),q(a,g.uShapeTone,al),q(a,g.uShapeWindow,ol),q(a,g.uShapeGate,nl);let Rr=n.glyphOrder==="text"&&n.textRepeat==="row"?hi(n.charset):[];mt.fill(0),mt.set(Rr),fl(a,g.uWords,mt),q(a,g.uWordCount,Rr.length/2),q(a,g.uScale,n.scale);let xe=n.clear;_e(a,g.uClear,xe?xe.x:0,xe?xe.y:0,xe?xe.width:0,xe?xe.height:0),q(a,g.uClearFeather,xe?xe.feather:.1),q(a,g.uClearShape,xe&&xe.shape==="rect"?1:0),q(a,g.uClearPointer,xe?xe.pointer??0:0),a.activeTexture(a.TEXTURE8),a.bindTexture(a.TEXTURE_2D,Oe??I),Se(a,g.uClearMap,8);let Vn=Yt&&!!c&&!!Oe;q(a,g.uClearMapOn,Vn?Math.min(1,Math.max(0,c.strength??.85)):0),q(a,g.uClearBend,Vn?Math.min(1,Math.max(0,c.bend??.5))*.035:0),Xe(a,g.uClearTexel,1/Math.max(1,ct),1/Math.max(1,Gt)),q(a,g.uStoreTone,n.surface!=="plain"?1:0);let _i=performance.now();He.fill(0);for(let Be=0;Be<Ce.length;Be++){let zt=Ce[Be],ca=Be*4;He[ca]=zt.x,He[ca+1]=zt.y,He[ca+2]=(_i-zt.born)/1e3,He[ca+3]=zt.strength}_r(a,g.uPulse,He),Xr(a,g.uInk,kr),Xr(a,g.uRamp,oa),q(a,g.uRampCount,n.color==="source"?0:n.ramp.length),Xr(a,g.uHighlight,Dn),q(a,g.uHighlightAuto,n.highlight==="auto"?1:0),_r(a,g.uBackground,In),q(a,g.uBrightness,n.brightness),q(a,g.uContrast,n.contrast),q(a,g.uGamma,n.gamma),q(a,g.uInvert,n.invert?1:0),q(a,g.uVignette,n.vignette),q(a,g.uSourceColor,n.color==="source"?1:0),q(a,g.uRefraction,l?l.refraction*(H?1:.25):0),q(a,g.uGlow,l?l.glow:0),q(a,g.uTime,pt),q(a,g.uDrift,H?n.drift:0),q(a,g.uFluidOn,l&&Q==="fluid"&&(P.length||ne)?1:0),q(a,g.uLod,p),q(a,g.uSaturation,n.saturation),q(a,g.uShade,n.shade),q(a,g.uBackdrop,G?n.backdrop:0),Xe(a,g.uLevels,G&&n.levels==="auto"?at[0]:0,G&&n.levels==="auto"?at[1]:1),oe.length&&Hi(D.locations),a.bindVertexArray(le),a.drawArrays(a.TRIANGLES,0,3),E.glow&&(a.activeTexture(a.TEXTURE10),a.bindTexture(a.TEXTURE_2D,E.glow),a.generateMipmap(a.TEXTURE_2D)),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,$,B),a.useProgram(Y.program),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,k),Se(a,F.uAtlas,1),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,E.ink),Se(a,F.uCells,4),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,E.under),Se(a,F.uUnder,5),Xe(a,F.uResolution,$,B),Xe(a,F.uCell,ue.width,ue.height),Xe(a,F.uPitch,it,bt),q(a,F.uColumns,ue.columns),q(a,F.uDotScale,n.dotScale),Xe(a,F.uDir,Math.cos(n.markAngle*Math.PI/180),Math.sin(n.markAngle*Math.PI/180)),Se(a,F.uMark,jt.indexOf(n.mark)),Se(a,F.uSurface,Qr.indexOf(n.surface)),Xe(a,F.uSurfaceInfo,pt,pe),_e(a,F.uLine,n.linePitch,n.lineWeight,n.sparkle,0),_e(a,F.uInlay,n.accents,n.shuffle,Math.floor(pt*7),Pa(n.charset).length),q(a,F.uSourceColor,n.color==="source"?1:0),Xr(a,F.uRamp,oa),q(a,F.uRampCount,n.color==="source"?0:n.ramp.length),_e(a,F.uFade,kr[0],kr[1],kr[2],n.mark==="inlay"||n.glyphOrder!=="tone"&&n.mark==="glyph"?1:0);let Ze=n.post;if(a.activeTexture(a.TEXTURE10),a.bindTexture(a.TEXTURE_2D,E.glow??I),Se(a,F.uGlow,10),n.mark==="blue-noise"&&!Nt){let Be=Et.blueNoise();Be&&(Nt=st(a.NEAREST),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Nt),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.texImage2D(a.TEXTURE_2D,0,a.R8,Be.size,Be.size,0,a.RED,a.UNSIGNED_BYTE,Be.data),a.pixelStorei(a.UNPACK_ALIGNMENT,4))}a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Nt??I),Se(a,F.uBlueNoise,3),_e(a,F.uPost,E.glow?Ze.bloom:0,Ze.bloomRadius,Ze.scanlines,Ze.grain),_e(a,F.uPost2,Ze.chroma,Ze.curvature,pt,2);let la=Ze.tint?pr(Ze.tint):null;if(_e(a,F.uPost3,Ze.vignette,Ze.glitch,Ze.dust,la?Ze.tintAmount:0),_e(a,F.uTint,la?.[0]??0,la?.[1]??0,la?.[2]??0,["color","multiply","screen","overlay"].indexOf(Ze.tintBlend)),n.surface!=="plain"){let Be=F;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,I),Se(a,Be.uSurfSource,0),_e(a,Be.uSurfSourceMap,Qe.scale[0],Qe.scale[1],Qe.offset[0],Qe.offset[1]),Se(a,Be.uSurfScene,G?0:So(n.scene)),q(a,Be.uSurfScale,n.scale),_e(a,Be.uSurfClear,xe?xe.x:0,xe?xe.y:0,xe?xe.width:0,xe?xe.height:0),_e(a,Be.uSurfClearInfo,xe?xe.feather:.1,xe&&xe.shape==="rect"?1:0,xe?xe.pointer??0:0,0),_r(a,Be.uSurfPulse,He)}a.drawArrays(a.TRIANGLES,0,3),M&&A.present(y,$,B)},oo=typeof document<"u"&&document.hidden,Qn=()=>!Ve&&!Le&&!It&&!Kr&&(U&&!Or(e)||gt)&&!oo;function no(l){Me.forEach(p=>p()),oe=l.slice(0,4);let m=()=>{ie=!0,he()};Me=oe.map(p=>p.subscribe(m)),oe.length||(C.target=null,C.presence=0,C.taps=[],C.vel=[0,0],C.down=!1,C.pressed=0)}function Gi(l){let m=C.target&&!x?1:0,p=!1;if(C.target){C.presence===0&&(C.at=[...C.target]);let g=1-Math.exp(-l/.035),F=C.target[0]-C.at[0],Q=C.target[1]-C.at[1];Math.abs(F)+Math.abs(Q)>1e-4&&(C.at=[C.at[0]+F*g,C.at[1]+Q*g],p=!0);let H=1-Math.exp(-l/.08);C.vel=[C.vel[0]+(F*g/l-C.vel[0])*H,C.vel[1]+(Q*g/l-C.vel[1])*H]}else{let g=Math.exp(-l/.12);C.vel=[C.vel[0]*g,C.vel[1]*g]}Math.abs(C.vel[0])+Math.abs(C.vel[1])>.002?p=!0:C.vel=[0,0];let E=C.down?1:0;if(C.pressed!==E){let g=l/.12;C.pressed=E>C.pressed?Math.min(1,C.pressed+g):Math.max(0,C.pressed-g),p=!0}if(C.taps.length){let g=performance.now();C.taps=C.taps.filter(F=>g-F.born<K),C.taps.length&&(p=!0)}if(C.presence!==m){let g=l/.15;C.presence=m>C.presence?Math.min(m,C.presence+g):Math.max(m,C.presence-g),p=!0}return p}function Hi(l){_r(a,l.uFx,as(oe,C.data)),_e(a,l.uFxPointer,C.at[0],C.at[1],C.presence,Tt()?0:1),q(a,l.uFxTime,pt);let m=performance.now(),p=C.tapData;p.fill(0),C.taps.forEach((E,g)=>{p[g*4]=E.x,p[g*4+1]=E.y,p[g*4+2]=(m-E.born)/1e3,p[g*4+3]=E.strength}),_r(a,l.uFxTaps,p),_e(a,l.uFxMotion,C.vel[0],C.vel[1],C.pressed,C.taps.length)}no(oe);let Xn=()=>{ie=!0,he()},na=l=>{if(ft=!1,!Qn()){U&&!gt&&!Ve&&Or(e)&&Xo(e,Xn);return}let m=performance.now(),p=(l-br)/1e3,E=Math.min(1/30,Math.max(1/480,p));br=l,ye=ye*.9+Math.min(p,.25)*.1,De=ye>1/24?De+1:0;try{V().overloaded&&Ge<2&&De>10&&(Ge=2),De>45&&Ge<2&&V().atMinimum&&(De=0,Ge++,Ge===1&&pe>1?(n={...n,maxPixelRatio:1},Ot()):Ge=2);let g=Qa(),F=Bi();F&&(pt+=E*n.speed),ve&&G&&!(G instanceof HTMLVideoElement)&&!x&&(Sr(),ie=!0),G instanceof HTMLVideoElement&&G.readyState>=2&&We&&("requestVideoFrameCallback"in G?We=!1:We=!0,Sr(),tt++,ie=!0);let Q=gr(n),H=Q==="fluid"&&(de!==null||l<Oa);if(H?Di(E,l):de=null,Ha(Q)&&(H=ki(E,l)||H),Q==="trail"){let se=!!Je?.active;H=Fi(E)||H,se&&!Je?.active&&(ie=!0)}if((we?.live||At)&&(H=Si(E)||H,At||(ie=!0)),oe.length&&Gi(E)&&(H=!0),Ce.length){for(let se=Ce.length-1;se>=0;se--)l-Ce[se].born>=2400&&Ce.splice(se,1);H=!0,Ce.length||(ie=!0)}c&&Ti(),g&&(H||ie||F&&l-Dt>=qt*Ds())&&(zn(),Dt=l,ie=!1,gt&&(!qe||G)&&(gt=!1,za())),(F||H||de||!g||ve&&G&&!x)&&(ft=!0,Uo(na)),z&&!Le&&z.end(l,performance.now()-m)}catch(g){It=!0,Zt(g)}};function he(){ft||!Qn()||(br=performance.now(),ft=!0,Uo(na))}let sa=(l,m)=>{let p=e.getBoundingClientRect();if(!p.width||!p.height)return null;let E=(l-p.left)/p.width,g=(m-p.top)/p.height;return E<-.05||E>1.05||g<-.05||g>1.05?null:[E,1-g]},so=l=>{oe.length&&!x&&(C.target=l?[l[0],1-l[1]]:null,he());let m=gr(n);if(m==="none"||ko(m)||x){ee=null,Pe.target=null;return}if(Ha(m)){Pe.target=l?[l[0],1-l[1]]:null,ee=null,he();return}if(m==="trail"){let p=un();if(!p)return;l?p.move(l[0],1-l[1],n.trail.radius,performance.now()):p.leave(),ee=null,he();return}if(!l){ee=null;return}ee&&(de=de?{from:de.from,to:l}:{from:ee,to:l}),ee=l,he()},Ui=l=>{l.type==="pointerdown"&&Oi(l);let m=sa(l.clientX,l.clientY);_n===window&&(jn.inside=!!m),so(m)},Ni=()=>{ee=null,Je?.leave(),C.target&&(C.target=null,he()),Pe.target&&(Pe.target=null,he())},_n=t.interactionTarget??window,jn={target:_n,move:Ui,leave:Ni,near:()=>U},xt=[Hs(jn)];function Oi(l){if(oe.length&&l.button===0&&!(typeof Element<"u"&&l.target instanceof Element&&l.target.closest("button, a, input, select, summary, textarea, label"))){let p=sa(l.clientX,l.clientY);p&&p[0]>=0&&p[0]<=1&&p[1]>=0&&p[1]<=1&&(C.down=!0,te(p[0],1-p[1],1))}if(n.tap==="none"||ma(n.tap)||!G||!Ee||x||Ve||Tt()||l.button!==0||typeof Element<"u"&&l.target instanceof Element&&l.target.closest("button, a, input, select, summary, textarea, label"))return;let m=sa(l.clientX,l.clientY);!m||m[0]<0||m[0]>1||m[1]<0||m[1]>1||(n.tap==="surface"?hn(m[0],1-m[1],1):(Ce=[...Ce,{x:m[0],y:1-m[1],born:performance.now(),strength:1}].slice(-4),he()))}let io=()=>{let l=Ot();nt(),c&&(Wt=!0,ie=!0),(l||ie)&&he()},lo=i?Ea(i.element,io):()=>{};xt.push(Ea(e,io),()=>lo());let ia=()=>{C.down&&(C.down=!1,he())};typeof addEventListener=="function"&&(addEventListener("pointerup",ia,{passive:!0}),addEventListener("pointercancel",ia,{passive:!0}),xt.push(()=>{removeEventListener("pointerup",ia),removeEventListener("pointercancel",ia)})),xt.push(Ks(e,"25% 0px",l=>{U=l.isIntersecting,U&&(ie=!0,he())})),xt.push(Us(()=>{oo=document.hidden,oo||(ie=!0,he())})),xt.push(Ns(()=>{pn=!!mn?.matches,ie=!0,he()})),xt.push(Os(Ci)),xt.push(zs(()=>{U&&(ie=!0,he())})),yr(),xt.push(()=>{i=null,c=null,yr()});let co=l=>{l?.preventDefault(),Le=!0,M||T(),ft&&No(na),ft=!1},uo=()=>{Le=!1,M?a=A.gl:T(),z?.reset(),Ue.length=0,be=null,j=null,D=Y=O=null,Z=null,P=[],_=[],J=null,ne=!1,wt=null,Je=null,qr=!1,$t=null,er=!1,rr=null,ar=!1,ea=null,Vt=null,we=null,At=!1,gs(a),vt=void 0,aa=Fr=!1,Oe=null,Yt=!1,ct=Gt=0,Wt=!0;try{Pn(),ie=!0,he()}catch(l){Zt(l)}},Kn={lost:()=>co(),restored:uo,rescale:()=>{Ot()&&he()},size:()=>[$,B],bytes:()=>{let l=re?4:8;return $*B*4+Ye+(Z?Z.columns*Z.rows*(l*2+(Z.glow?16/3:0)):0)+me*Re*l*(ne?6:P.length)+(Je?Je.width*Je.height*4:0)}};M?A.join(Kn):(e.addEventListener("webglcontextlost",co),e.addEventListener("webglcontextrestored",uo));let fo=()=>{Ne&&(Ne.pause(),Ne.removeAttribute("src"),Ne.load(),Ne=null),rt&&G instanceof HTMLVideoElement&&"cancelVideoFrameCallback"in G&&G.cancelVideoFrameCallback(rt),rt=0},ho=()=>{ze?.close(),ze=null},zi=l=>{let m=l;if(!m.requestVideoFrameCallback)return;let p=()=>{Ve||G!==l||(We=!0,he(),rt=m.requestVideoFrameCallback(p))};rt=m.requestVideoFrameCallback(p)},mo=async(l,m=!1)=>{let p=await createImageBitmap(l,{premultiplyAlpha:"none"}),E=[p.width,p.height];if(m)return{element:p,owned:!0,natural:E};let g=ui(p.width,p.height,$,B,ue.height,n.fit);if(g===1)return{element:p,owned:!0,natural:E};try{return{element:await createImageBitmap(p,{resizeWidth:Math.max(1,Math.round(p.width*g)),resizeHeight:Math.max(1,Math.round(p.height*g)),resizeQuality:"medium",premultiplyAlpha:"none"}),owned:!0,natural:E}}finally{p.close()}},po=l=>new Promise((m,p)=>{let E=new Image;E.crossOrigin="anonymous",E.decoding="async",E.onload=()=>m({element:E,owned:!1}),E.onerror=()=>p(new Error("The glyph field could not load this image.")),E.src=l}),Qi=async l=>{if(typeof l!="string"){if(l instanceof HTMLImageElement){l.complete||await l.decode();let E=l.currentSrc||l.src,g=(()=>{try{return typeof location<"u"&&new URL(E,location.href).origin===location.origin}catch{return!1}})();if(E&&g&&!gi&&typeof fetch=="function"&&typeof createImageBitmap=="function"&&!/\\.svgz?(\\?|#|$)/i.test(E)){let F=null;try{let Q=await fetch(E);Q.ok&&(F=await Q.blob())}catch{gi=!0}if(F?.size&&!/svg/i.test(F.type))try{return await mo(F,!0)}catch{}}if(await l.decode().catch(()=>{}),typeof createImageBitmap=="function"&&l.naturalWidth)try{return await mo(l,!0)}catch{}return{element:l,owned:!1}}return l instanceof HTMLVideoElement&&l.readyState<2?new Promise((E,g)=>{l.addEventListener("loadeddata",()=>E({element:l,owned:!1}),{once:!0}),l.addEventListener("error",()=>g(new Error("The glyph field could not load this video.")),{once:!0})}):{element:l,owned:!1}}if(sl.test(l))return new Promise((E,g)=>{let F=document.createElement("video");F.crossOrigin="anonymous",F.muted=!0,F.loop=!0,F.playsInline=!0,F.preload="auto",F.addEventListener("loadeddata",()=>{F.play().catch(()=>{}),E({element:F,owned:!0})},{once:!0}),F.addEventListener("error",()=>g(new Error("The glyph field could not load this video.")),{once:!0}),F.src=l});if(typeof createImageBitmap!="function"||typeof fetch!="function")return po(l);let m;try{m=await(await fetch(l).then(E=>{if(!E.ok)throw new Error("The glyph field could not load this image.");return E})).blob()}catch(E){if(E instanceof Error&&E.message.startsWith("The glyph field"))throw E;return po(l)}if(!/svg/i.test(m.type))try{return await mo(m)}catch{}let p=URL.createObjectURL(m);try{return await po(p)}finally{URL.revokeObjectURL(p)}},qn=(l,m,p)=>{let{element:E,owned:g}=l;if(Ve||p!==qe){g&&E instanceof HTMLVideoElement?(E.pause(),E.removeAttribute("src"),E.load()):g&&E.close();return}E!==G&&(fo(),ho()),Ne=g&&E instanceof HTMLVideoElement?E:null,g&&!(E instanceof HTMLVideoElement)&&(ze=E);let F=E!==G;G=E,Ee=typeof m=="string"||m instanceof HTMLImageElement||m instanceof HTMLVideoElement,Ae=E instanceof HTMLVideoElement?E.videoHeight:E instanceof HTMLImageElement?E.naturalHeight:E.height,Ke=l.natural?.[0]??(E instanceof HTMLVideoElement?E.videoWidth:E instanceof HTMLImageElement?E.naturalWidth:E.width),ge=l.natural?.[1]??Ae,We=!0,F&&(ot=St=-1/0),E instanceof HTMLVideoElement&&F&&zi(E),Le||Sr(),ie=!0,he()},Yn=(l,m)=>{gt&&l===qe&&(gt=!1,za()),Zt(m)},Xi=l=>typeof l!="string"&&!(typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement)&&!(l instanceof HTMLVideoElement&&l.readyState<2),go=l=>{let m=++qe;if(!l)return fo(),ho(),G=null,Ke=ge=Ae=Ye=0,Ee=!1,ie=!0,he(),Promise.resolve();if(Xi(l)){try{qn({element:l,owned:!1},l,m)}catch(p){Yn(m,p)}return Promise.resolve()}return Qi(l).then(p=>qn(p,l,m),p=>Yn(m,p))};Pn(),nt();let Wn=t.source??null;return Wn?(qe=1,go(Wn)):he(),{canvas:e,ready:Ri,get settings(){return n},update(l){let m=n,{element:p,rest:E}=o(l);if("clear"in l&&i?.element!==p?.element?(lo(),i=p,lo=p?Ea(p.element,io):()=>{},yr()):"clear"in l&&(i=p,yr()),"clear"in l){let H=s(l.clear)?l.clear:null;H!==c&&(c=H,Wt=!0,ie=!0,yr(),he())}n=Jo(p?{...E,clear:n.clear}:E,n),nt(),l.label&&e.setAttribute("aria-label",l.label),n.maxPixelRatio!==m.maxPixelRatio&&Ot(),(n.charset!==m.charset||n.cellSize!==m.cellSize||n.cellAspect!==m.cellAspect||n.font!==m.font||n.fontWeight!==m.fontWeight||n.glyphScale!==m.glyphScale)&&(Wa(),Ja()),n.levels!==m.levels&&Za(),n.scope!==m.scope&&!Le&&(to(),St=performance.now()),(n.depth!==m.depth||n.tap!==m.tap)&&!Le&&eo(),((!!m.fluid&&gr(m)==="fluid")!==_a()||n.fluid&&m.fluid&&n.fluid.resolution!==m.fluid.resolution)&&bn(),"source"in l&&go(l.source??null),"live"in l&&(ve=!!l.live),"effects"in l&&(L=l.effects??[]);let Q=Te();gl(Q,oe)?(n.mark!==m.mark||n.surface!==m.surface||Ka(n)!==Ar)&&!Le&&(Y&&!M&&a.deleteProgram(Y.program),Vr=jt.indexOf(n.mark),Ar=Ka(n),Jr=Qr.indexOf(n.surface),Y=wr(Cr(Vr,Ar,Jr))):(no(Q),Le||(Zr(),eo())),ie=!0,he()},setSource:go,pointer(l,m=0){if(l===null){so(null);return}let p=e.getBoundingClientRect();so(sa(p.left+l,p.top+m))},redraw(){if(!(Ve||Le||It||!$)){if(!gt&&Or(e)){ie=!0,Xo(e,Xn);return}try{Qa(!(gt&&(M?A.canCompileInParallel:ae)))&&(ve&&G&&!(G instanceof HTMLVideoElement)&&Sr(),zn(),gt||(ie=!1))}catch(l){It=!0,Zt(l)}}},pulse(l={}){if(Ve||Tt())return;let m=e.getBoundingClientRect();if(!m.width||!m.height)return;let p=l.x??m.width/2,E=l.y??m.height/2;if(l.element){let F=l.element.getBoundingClientRect();p=F.left+F.width/2-m.left,E=F.top+F.height/2-m.top}let g=Math.max(0,Math.min(2,l.strength??1));if(te(p/m.width,E/m.height,g),!ma(n.tap)){if(n.tap==="surface"&&G&&Ee){hn(p/m.width,E/m.height,g);return}Ce=[...Ce,{x:p/m.width,y:E/m.height,born:performance.now(),strength:g}].slice(-4),he()}},play(){x=!1,G instanceof HTMLVideoElement&&G.play().catch(()=>{}),ie=!0,he()},pause(){x=!0,G instanceof HTMLVideoElement&&G.pause()},resize(){Ot()&&he()},destroy(){if(!Ve){if(Ve=!0,M||tn--,ft&&No(na),ft=!1,xt.forEach(l=>l()),Me.forEach(l=>l()),M?A.leave(Kn):(e.removeEventListener("webglcontextlost",co),e.removeEventListener("webglcontextrestored",uo)),fo(),ho(),G=null,!Le)if(ja(),Xa(),a.deleteTexture(I),wt&&a.deleteTexture(wt),$t&&a.deleteTexture($t),rr&&a.deleteTexture(rr),nr?.dispose(),vt?.dispose(),Ut&&a.deleteTexture(Ut),Nt&&a.deleteTexture(Nt),Oe&&a.deleteTexture(Oe),M)A.releaseAtlas(j,qa),J?.release();else{a.deleteTexture(k);for(let l of[D,Y,O])l&&a.deleteProgram(l.program);J?.dispose(),Ue.forEach(l=>a.deleteShader(l)),le&&a.deleteVertexArray(le),N&&a.getExtension("WEBGL_lose_context")?.loseContext()}j=null}}}}var Mt=(e,t=[])=>self.postMessage(e,t),je=null,Kt=null,Mi=null,vr=!1,Ia=new Map,Ai=new Map,xr=new Set,nn=null,vl=e=>\`\${e.charset}\\0\${e.fontWeight} \${e.font}\\0\${e.glyphScale}\`,xl=Et.atlas,bl=Et.shapes;Et.atlas=(e,t,r)=>{let o=bi(e,t),s=Ia.get(o);return s?{image:s,final:!0}:(xr.has(o)||(xr.add(o),Mt({type:"atlas",key:o,settings:e,layout:t})),{...xl(e,t,r),final:!1})};Et.shapes=e=>{let t=vl(e),r=Ai.get(t);return r||(xr.has(\`shapes:\${t}\`)||(xr.add(\`shapes:\${t}\`),Mt({type:"shapes",key:t,settings:e})),bl(e))};Et.blueNoise=()=>nn||(xr.has("blue-noise")||(xr.add("blue-noise"),Mt({type:"blue-noise"})),null);var wi=()=>{let e=je?.settings.font.split(",")[0]?.trim().replace(/^["']|["']$/g,"");e&&bo.announce(e)},yl=e=>{let t="displayWidth"in e?e.displayWidth:e.width,r="displayHeight"in e?e.displayHeight:e.height;Kt??(Kt=new OffscreenCanvas(t,r)),(Kt.width!==t||Kt.height!==r)&&(Kt.width=t,Kt.height=r),Mi??(Mi=Kt.getContext("2d")),Mi?.drawImage(e,0,0),e.close()};self.onmessage=({data:e})=>{try{switch(e.type){case"init":{self.devicePixelRatio=e.ratio,Ao(...e.box),Eo(e.hidden),Mo(e.reducedMotion,e.darkScheme),To(e.visible),vr=e.streaming;let t=ts(e.canvas);je=Ei(t,{...e.options,context:"own",live:vr,source:e.url??null,onError:r=>Mt({type:"error",message:r.message})}),je.ready.then(()=>Mt({type:"ready"}),r=>Mt({type:"error",message:String(r?.message??r)}));break}case"box":Ao(...e.box);break;case"visible":To(e.value);break;case"hidden":Eo(e.value);break;case"media":Mo(e.reducedMotion,e.darkScheme);break;case"ratio":self.devicePixelRatio=e.value,je?.resize();break;case"pointer":es(e.event,{clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType,buttons:e.buttons});break;case"frame":{if(yl(e.frame),on||(on=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>{on=!1,Mt({type:"took"})}))),!je)break;e.streaming!==vr&&(vr=e.streaming,je.update({live:vr})),(!vr||!an)&&(je.setSource(Kt),an=!0);break}case"url":an=!1,je?.setSource(e.url);break;case"update":je?.update(e.options);break;case"call":{je?.[e.method]?.apply(je,e.args);break}case"atlas":Ia.set(e.key,e.image),wi();break;case"shapes":Ai.set(e.key,e.data),wi();break;case"blue-noise":nn={size:e.size,data:e.data},je?.redraw();break;case"destroy":je?.destroy(),je=null;for(let t of Ia.values())t.close();Ia.clear(),self.close();break}}catch(t){Mt({type:"error",message:String(t?.message??t)})}};var an=!1,on=!1;Mt({type:"loaded"});})();
`});function Ka(e){let n=String(e.name??"").trim();if(!/^[\w-]+$/.test(n))throw new Error(`A field effect needs a name of letters, digits and dashes (got "${e.name}").`);let t={...e.params??{}},r=Object.keys(t);if(r.length>8)throw new Error(`Field effect "${n}" has ${r.length} params; the limit is 8.`);for(let i of r){if(!Jl.test(i)||Wl.has(i))throw new Error(`Field effect "${n}": "${i}" cannot be a param name; use a plain identifier.`);if(typeof t[i]!="number"||!Number.isFinite(t[i]))throw new Error(`Field effect "${n}": param "${i}" must be a finite number.`)}let o=e.displace?.trim()??"",s=e.shade?.trim()??"";if(!o&&!s)throw new Error(`Field effect "${n}" needs a displace or a shade snippet.`);for(let i of[o,s]){let l=0;for(let h of i)if(h==="{")l++;else if(h==="}"&&--l<0)break;if(l!==0)throw new Error(`Field effect "${n}" has unbalanced braces.`);if(/#\s*version|\bvoid\s+main\b/.test(i))throw new Error(`Field effect "${n}": a snippet is statements, not a whole shader.`)}let u=new Set;return{name:n,params:new Proxy(t,{set(i,l,h){if(typeof l!="string"||!r.includes(l))return Reflect.set(i,l,h);let f=Number(h);return!Number.isFinite(f)||(i[l]!==f&&(i[l]=f,u.forEach(m=>m())),!0)},deleteProperty:()=>!1}),displace:o,shade:s,animate:!!e.animate,depth:!!e.depth,subscribe:i=>(u.add(i),()=>{u.delete(i)})}}function Vl(e){if(!e.length)return null;let n=e.map((o,s)=>{let u=qo(o);return`struct Fx${s}Params{${u.length?u.map(i=>`float ${i};`).join(""):"float unused;"}};`}).join(`
`),t={displace:["vec2 at=sampleAt;","sampleAt=at;"],shade:["vec3 color=rgb;vec3 ink=fxInk;float inkAmount=fxInkAmount;float glyph=fxGlyph;","fxInk=ink;fxInkAmount=inkAmount;fxGlyph=glyph;"]},r=o=>e.map((s,u)=>s[o]?`{// effect "${s.name}"
${((i,l)=>{let h=qo(i),f=h.length?h.map((m,A)=>`uFx[${2*l+(A>>2)}].${"xyzw"[3&A]}`).join(","):"0.";return`Fx${l}Params params=Fx${l}Params(${f});`})(s,u)}${t[o][0]}
${s[o]}
${t[o][1]}}`:"").filter(Boolean).join(`
`);return{declarations:`uniform vec4 uFx[8];
uniform vec4 uFxPointer;
uniform float uFxTime;
uniform vec4 uFxTaps[4];
uniform vec4 uFxMotion;
vec4 tapAt(int i){return uFxTaps[clamp(i,0,3)];}
float tapWave(int i,vec2 p,float speed,float width){
  vec4 t=tapAt(i);if(t.w<=0.)return 0.;
  float d=length((p-t.xy)*vec2(uResolution.x/uResolution.y,1.));
  return exp(-pow((d-t.z*speed)/max(width,1e-3),2.))*t.w*exp(-t.z*1.1);
}
vec3 sourceBlur(vec2 p,float blur){
  if(uScene!=0)return generated(p,uResolution.x/uResolution.y);
  vec2 s=p*uSourceMap.xy+uSourceMap.zw;
  return (s.x<0.||s.y<0.||s.x>1.||s.y>1.)?vec3(0.):textureLod(uSource,s,uLod+max(0.,blur)).rgb;
}
vec3 source(vec2 p){return sourceBlur(p,0.);}
${n}`,displace:r("displace"),shade:r("shade")}}function Yo(e,n=!1,t=0){let r=`${e}${n?"p":""}s${t}`,o=ds.get(r);return o||(o=_l.replace("uniform int uMark;",`const int uMark=${e};`).replace("uniform int uSurface;",`const int uSurface=${t};`).replace("/*__SURFACE_DECLS__*/",t>0?`
uniform sampler2D uSurfSource;
uniform vec4 uSurfSourceMap;
uniform int uSurfScene;
uniform float uSurfScale;
uniform vec4 uSurfClear, uSurfClearInfo;
uniform vec4 uSurfPulse[4];
float sNoise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float sFbm(vec2 p){float v=0.,a=.5;mat2 rot=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*sNoise(p);p=rot*p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
// Exact 4-tap hardware-bilinear cubic B-spline filter (C2 smooth, strictly non-negative weights -> zero ringing or stair-stepping).
vec4 sampleSurfCubic(sampler2D tex,vec2 uv){
  vec2 sz=vec2(textureSize(tex,0));
  vec2 p=uv*sz-.5,f=fract(p),i=p-f,f2=f*f,f3=f2*f;
  vec2 w0=(1./6.)*(-f3+3.*f2-3.*f+1.);
  vec2 w1=(1./6.)*(3.*f3-6.*f2+4.);
  vec2 w2=(1./6.)*(-3.*f3+3.*f2+3.*f+1.);
  vec2 w3=(1./6.)*f3;
  vec2 s0=w0+w1,s1=w2+w3;
  vec2 t0=clamp((i-.5+w1/s0)/sz,vec2(.5)/sz,vec2(1.)-.5/sz);
  vec2 t1=clamp((i+1.5+w3/s1)/sz,vec2(.5)/sz,vec2(1.)-.5/sz);
  return (textureLod(tex,vec2(t0.x,t0.y),0.)*s0.x+textureLod(tex,vec2(t1.x,t0.y),0.)*s1.x)*s0.y
       +(textureLod(tex,vec2(t0.x,t1.y),0.)*s0.x+textureLod(tex,vec2(t1.x,t1.y),0.)*s1.x)*s1.y;
}
// Smooth 3x3 B-spline hover wake read from uUnder.b (captures Lantern, Fluid, Trail, and custom hover effects cleanly).
float sampleSurfWake(vec2 frag){
  ivec2 sz=textureSize(uUnder,0);
  vec2 p=frag/uPitch-.5,i=floor(p),f=fract(p);
  vec2 w0=(1.-f)*(1.-f)*.5,w1=.5+f-f*f,w2=f*f*.5;
  float sum=0.;
  for(int dy=-1;dy<=1;dy++){
    float wy=dy==-1?w0.y:dy==0?w1.y:w2.y;
    for(int dx=-1;dx<=1;dx++){
      float wx=dx==-1?w0.x:dx==0?w1.x:w2.x;
      ivec2 cc=clamp(ivec2(i)+ivec2(dx,dy),ivec2(0),sz-1);
      sum+=texelFetch(uUnder,cc,0).b*(wx*wy);
    }
  }
  return clamp(sum,0.,1.);
}
float generatedSurf(vec2 uv,float aspect){
  vec2 p=(uv-.5)*vec2(aspect,1.)*uSurfScale;
  float uTime=uSurfaceInfo.x;
  float t=uTime+40.,px=uPitch.y/max(1.,uResolution.y)*uSurfScale;
  float fwScale=max(1.,uPitch.y*.32);
  if(uSurfScene==1){
    float tt=uTime*.08;
    vec2 q=vec2(sFbm(p*1.6+tt),sFbm(p*1.6-tt+3.1));
    return smoothstep(.24,.84,sFbm(p*1.8+q*1.6+vec2(tt*.6,-tt*.4)));
  }
  if(uSurfScene==2){
    float r=.36,d=length(p),a=uTime*.25;
    vec3 l=normalize(vec3(cos(a)*.8,.55,sin(a)*.6+.6));
    if(d<r){
      vec3 n=normalize(vec3(p.x,-p.y,sqrt(r*r-d*d)));
      float diffuse=max(dot(n,l),0.),rim=pow(1.-n.z,2.5);
      float lon=atan(n.x,n.z)+uTime*.35,lat=asin(clamp(n.y,-1.,1.));
      float bands=.5+.25*sin(lat*14.)+.25*sin(lon*6.);
      return clamp(diffuse*.85+rim*.5+bands*.12,0.,1.);
    }
    return exp(-pow((d-r)*9.,2.))*.42;
  }
  if(uSurfScene==4){
    float tt=uTime*.045;
    vec2 q=p*1.15;
    vec2 w=vec2(sFbm(q*.7+vec2(tt,-tt*.7)),sFbm(q*.7+vec2(4.3-tt*.8,tt+1.7)));
    float n=sFbm(q+w*1.3+vec2(tt*.4,tt*.25));
    return smoothstep(.34,.74,n);
  }
  if(uSurfScene==5){
    float s=sin((dot(p,vec2(.94,.33))/.95-uTime/9.)*6.2831853);
    float c=sin((dot(p,vec2(.6,-.8))/.58-uTime/13.)*6.2831853+s*.9);
    float k=sin((dot(p,vec2(-.29,.96))/.36+uTime/17.)*6.2831853);
    return smoothstep(.26,.90,.5+.5*(s*.5+c*.35+k*.15));
  }
  if(uSurfScene==6){
    float tt=t*.12,a=0.,b=0.;
    for(int l=0;l<2;l++){
      float f=float(l),sc=5.4+f*2.4;
      vec2 q=(l==0?p:mat2(.8,-.6,.6,.8)*p)*sc;
      q+=vec2(sin(q.y*.45+tt*(1.+f*.3)),cos(q.x*.4-tt*(.8+f*.4)))*1.3;
      float v=sin(q.x+1.4*sin(q.y*.7+tt))+sin(q.y*1.1+1.2*sin(q.x*.8-tt*1.3))*.9;
      float wv=max(fwidth(v),1e-4)*fwScale;
      float line=(1.-smoothstep(.25,1.6,abs(v)/wv))*(l==0?.84:.68)+exp(-abs(v)/(wv*3.8))*.34;
      if(l==0)a=line;else b=line;
    }
    float pulse=.88+.12*sin(tt*3.+p.x*1.7-p.y*1.1);
    float light=max(a,b)+.34*min(a,b);
    return clamp(pow(max(0.,light),1.25)*pulse*.94,0.,1.);
  }
  if(uSurfScene==7){
    float tt=t*.02;
    vec2 q=p*1.15+vec2(tt,-tt*.6);
    float h=sNoise(q)*.62+sNoise(q*2.07+3.1)*.27+sNoise(q*4.3-tt+7.)*.11;
    h+=.08*sin(tt*2.+p.x*.8);
    float k=h*13.,w=max(fwidth(k),1e-4)*fwScale,d=abs(fract(k+.5)-.5)/w;
    float major=mod(floor(k+.5),5.)<.5?1.:0.;
    float line=(1.-smoothstep(.35,1.45-major*.2,d))*mix(.60,1.,major);
    float glow=exp(-d*.52)*mix(.18,.36,major);
    float relief=smoothstep(.28,.88,h)*.18;
    return clamp(relief+line*.78+glow,0.,1.);
  }
  if(uSurfScene==8){
    float tt=t*.05,a=0.;
    for(int n=0;n<3;n++){
      float f=float(n),near=f/2.;
      float x=p.x*(1.3-near*.4)+f*3.7;
      float hem=-.28+near*.3+.16*sin(x*1.3+tt*(.9+f*.25)+f*2.)+.045*sin(x*3.4-tt*1.5+f);
      float d=hem-p.y;
      float body=d>0.?exp(-d/(.14+near*.26))*(.45+.55*exp(-d/.03)):exp(-d*d/.0004);
      float fold=.5+.5*sin(x*2.1+tt*.9+f*1.7+.7*sin(x*.8-tt*.6));
      float ray=.35+.65*sNoise(vec2(p.x*22.+f*9.,tt*.7+f))*(.65+.35*sNoise(vec2(p.x*64.-f*4.,tt*1.1)));
      float layer=clamp(body*(.12+.88*fold*fold)*(.25+.75*ray)*(.4+near*.6)*4.0,0.,1.);
      a=1.-(1.-a)*(1.-layer);
    }
    return smoothstep(.10,.90,a);
  }
  if(uSurfScene==9){
    float tone=0.,g=.72;
    vec2 q=p/g,id=floor(q);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j),h=vec2(hash(c),hash(c+7.3));
      float period=5.+h.x*5.,age=fract(t*.3/period*4.+h.y);
      vec2 at=(c+.2+.6*h)*g;
      float d=length(p-at),r=age*.62;
      float rings=max(0.,cos((d-r)*34.))*exp(-pow((d-r)/.11,2.));
      tone+=rings*pow(1.-age,1.8)*smoothstep(0.,.06,age)*(.7+.3*h.x);
    }
    return clamp(tone*1.32,0.,1.);
  }
  if(uSurfScene==10){
    vec2 r=vec2(min(.46,aspect*.4),min(.34,.36/max(aspect,.01)*.5+.2));
    vec2 e=p/r;
    float d=length(e),tt=t*.07,k=min(r.x,r.y);
    float breathe=1.+.04*sin(tt*3.1);
    vec2 dir=normalize(e+vec2(1e-5,0.));
    float c1=cos(tt),s1=sin(tt),c2=cos(-tt*1.35),s2=sin(-tt*1.35);
    vec2 d1=mat2(c1,-s1,s1,c1)*dir,d2=mat2(c2,-s2,s2,c2)*dir;
    float rays=.5+.5*sNoise(d1*2.4+vec2(3.1,1.7))*(.6+.4*sNoise(d2*5.2+vec2(7.3,4.9)));
    float s=(d-breathe)*k;
    float rim=exp(-pow(s/.024,2.));
    float corona=exp(-max(0.,s)/(.11+.08*rays))*smoothstep(-.045,.015,s)*rays*smoothstep(.38,.12,s);
    return clamp(rim*(.52+.40*rays)+corona*.74,0.,1.);
  }
  if(uSurfScene==11){
    float tt=t*.05;
    vec2 a=vec2(-.3+.12*sin(tt),.07*cos(tt*1.3)),b=vec2(.3+.1*cos(tt*.8),-.06*sin(tt*1.1));
    float f=6.2831853/max(px*4.6,.004);
    float m=cos(length(p-a)*f)+cos(length(p-b)*f);
    return smoothstep(.55,1.98,m);
  }
  if(uSurfScene==12){
    float tt=t*.07,m=0.;
    for(int n=0;n<4;n++){
      float f=float(n)*1.7;
      vec2 c=vec2(.66*sin(tt*(.7+f*.13)+f),.34*cos(tt*(.9-f*.07)+f*1.3));
      float s=.3+.07*sin(tt+f);
      m+=exp(-dot(p-c,p-c)/(s*s))*(.8-float(n)*.1);
    }
    return smoothstep(.05,1.08,m);
  }
  if(uSurfScene==13){
    float tone=0.,cw=uPitch.x/max(1.,uResolution.x),ch=uPitch.y/max(1.,uResolution.y);
    float col=floor(uv.x/cw);
    float xProf=exp(-pow((fract(uv.x/cw)-.5)*2.9,2.));
    for(int n=0;n<3;n++){
      float f=float(n);
      for(int k=0;k<2;k++){
        float seed=f*13.1+float(k)*41.7,h=hash(vec2(col,seed));
        if(h<1.-(.5-f*.15))continue;
        float speed=(.045+f*.07)*(.75+.5*hash(vec2(col,seed+2.)));
        float tail=.12+f*.16,y=fract(t*speed+hash(vec2(col,seed+5.)))*(1.+tail*2.)-tail;
        float d=y-uv.y;
        if(d<0.||d>tail)continue;
        float head=exp(-pow(d/(ch*1.1),2.));
        tone=max(tone,max(head*(.65+f*.18),pow(1.-d/tail,1.6)*(.32+f*.32))*xProf);
      }
    }
    return clamp(tone,0.,1.);
  }
  if(uSurfScene==14){
    float g=.23,tt=t*.18;
    vec2 q=p/g,id=floor(q);
    vec2 pts[9];
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j);
      float h=hash(c),k=hash(c+3.7);
      pts[(j+1)*3+i+1]=c+.5+.36*vec2(sin(tt*(.6+h)+h*6.28),cos(tt*(.5+k)+k*6.28));
    }
    float line=0.,star=0.,lw=max(px/g*.65,.016);
    for(int n=0;n<9;n++){
      vec2 e=q-pts[n];
      float d2=dot(e,e),tw=.82+.18*sin(tt*3.+float(n)*1.7);
      star=max(star,max(exp(-d2/(lw*lw*2.0)),.44*exp(-d2/(lw*lw*11.)))*tw);
      for(int m=n+1;m<9;m++){
        vec2 a=pts[n],ba=pts[m]-a;
        float len=length(ba);
        if(len>1.35)continue;
        float hh=clamp(dot(q-a,ba)/dot(ba,ba),0.,1.);
        float d=length(q-a-ba*hh);
        float seg=(1.-smoothstep(lw*.22,lw*.82,d))*.78+exp(-d/(lw*2.2))*.30;
        line=max(line,seg*smoothstep(1.35,.55,len));
      }
    }
    return clamp(max(line,star),0.,1.);
  }
  if(uSurfScene==15){
    float tt=t*.16;
    vec2 q=p*1.22;
    vec2 w=vec2(sNoise(q*.78+vec2(tt*.45,-tt*.32)+11.7),sNoise(q*.78+vec2(-tt*.35+7.1,tt*.42+11.7)))*.88;
    float elev=clamp(sFbm(q+w)*1.24-.08,0.,1.);
    float band=elev*8.5,wb=max(fwidth(band),.0028*uSurfScale)*fwScale,dLine=abs(fract(band+.5)-.5)/wb;
    float contour=1.-smoothstep(.32,1.4,dLine);
    float idxBand=elev*2.125,wi=max(fwidth(idxBand),.0008*uSurfScale)*fwScale,dIdx=abs(fract(idxBand+.5)-.5)/wi;
    float indexLine=1.-smoothstep(.36,1.5,dIdx);
    float terrace=smoothstep(.25,.92,elev)*.26;
    float halo=exp(-dLine*.55)*.18+exp(-dIdx*.48)*.26;
    return clamp(terrace+contour*.54+indexLine*.42+halo,0.,1.);
  }
  if(uSurfScene==16){
    float tt=t*.22;
    vec2 q=p*1.12;
    vec2 w=vec2(sFbm(q*.92+vec2(tt*.35,-tt*.22)+17.3),sFbm(q*.92+vec2(-tt*.25+4.8,tt*.31+17.3)));
    float flow=q.x*1.48+q.y*.86+w.x*2.35+w.y*1.65-tt*.62;
    float fold=sin(flow*2.6)*.65+cos((q.x*.92-q.y*1.28+w.y*2.25)*2.2+tt*.48)*.35;
    float body=smoothstep(-.22,.76,fold)*.58;
    float crest=exp(-pow((fold-.62)/.18,2.))*.58;
    return clamp(body+crest,0.,1.);
  }
  if(uSurfScene==17){
    float tt=t*.30;
    vec2 ca=vec2(-.24+.16*cos(tt*.42+1.9),-.06+.16*sin(tt*.34+1.9));
    vec2 cb=vec2(.24+.18*sin(tt*.31+3.2),.06+.16*cos(tt*.39+2.5));
    float dA=length(p-ca),dB=length(p-cb);
    float rA=.5+.5*cos(dA*19.-tt*1.5),rB=.5+.5*cos(dB*16.+tt*1.2);
    float moire=abs(rA-rB);
    float carrier=(rA*.55+rB*.45)*.45+moire*.64;
    float c45=.70710678;
    vec2 rp=mat2(c45,-c45,c45,c45)*p;
    float screen=.92+.08*cos(rp.x*42.)*cos(rp.y*42.);
    float env=smoothstep(1.35,.22,min(dA,dB));
    return clamp(smoothstep(.16,.92,carrier*screen)*(.38+.62*env),0.,1.);
  }
  return 0.;
}`:"").replace("/*__SURFACE_BODY__*/",t>0?`
  {
    vec2 uv=frag/max(vec2(1.),uResolution);
    float aspect=uResolution.x/max(1.,uResolution.y);
    float rawVal=0.;
    if(uSurfScene==0){
      vec2 s=uv*uSurfSourceMap.xy+uSurfSourceMap.zw;
      bool inside=!(s.x<0.||s.y<0.||s.x>1.||s.y>1.);
      rawVal=inside?dot(sampleSurfCubic(uSurfSource,s).rgb,vec3(.2126,.7152,.0722)):0.;
    } else if(uSurfScene!=3){
      rawVal=generatedSurf(uv,aspect);
    }
    float wake=sampleSurfWake(frag);
    float pulseAdd=0.;
    for(int i=0;i<4;i++){
      if(uSurfPulse[i].w<=0.)continue;
      float dist=length((uv-uSurfPulse[i].xy)*vec2(aspect,1.)),front=uSurfPulse[i].z*.95;
      float ring=exp(-pow((dist-front)/.085,2.))*uSurfPulse[i].w*exp(-uSurfPulse[i].z*.9);
      pulseAdd+=ring*.82;
    }
    float calm=1.;
    if(uSurfClear.z>0.){
      vec2 half_=uSurfClear.zw*.5*vec2(aspect,1.),q=(uv-uSurfClear.xy-uSurfClear.zw*.5)*vec2(aspect,1.);
      float dz;
      if(uSurfClearInfo.y>.5){vec2 e=abs(q)-half_;dz=length(max(e,0.))+min(max(e.x,e.y),0.);}
      else dz=(length(q/max(half_,vec2(1e-4)))-1.)*min(half_.x,half_.y);
      calm=mix(.12,1.,smoothstep(-.04,max(.06,uSurfClearInfo.x),dz));
    }
    float val=clamp(rawVal*calm+(wake*.60+pulseAdd)*mix(calm,1.,uSurfClearInfo.z),0.,1.);
    float ridge=clamp(length(vec2(dFdx(val),dFdy(val)))*max(2.5,uPitch.y*.48),0.,1.);
    vec3 ground=uRampCount>1.5?uRamp[0]:vec3(.102,.102,.110);
    vec3 peak=uRampCount>1.5?rampAt(1.):vec3(.96);
    float tCol=clamp(val,0.,1.);
    vec3 palCol=uRampCount>1.5?rampAt(tCol):mix(ground,peak,tCol);
    if(uSurface==1){
      vec3 bg=surfThermalGrain(ground,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.042);
      vec3 gCol=uRampCount>1.5?mix(rampAt(clamp(tCol*1.06+.10,.14,1.)),peak,clamp(ridge*.24+wake*.35,0.,.55)):mix(c.rgb,peak,clamp(wake*.35,0.,.55));
      float vis=smoothstep(.02,.12,val+wake*.45+c.a*.25);
      c=vec4(mix(bg,gCol,clamp(c.a*1.15,0.,1.)*vis),1.);
    } else if(uSurface==2){
      vec3 base=mix(palCol,peak,clamp(ridge*.20+wake*.26,0.,.45)*smoothstep(.08,.55,val));
      base=surfThermalGrain(base,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.045);
      vec3 rInk=uRampCount>1.5?mix(rampAt(clamp(tCol+.22,.25,1.)),peak,smoothstep(.42,.92,tCol)*.62):peak;
      float mask=clamp(c.a*smoothstep(.09,.44,val+ridge*.28+wake*.42),0.,1.);
      c=vec4(mix(base,rInk,mask*.88),1.);
    } else if(uSurface==3){
      vec3 base=mix(palCol,peak,clamp(ridge*.18+wake*.24,0.,.42)*smoothstep(.10,.60,val));
      c=vec4(surfThermalGrain(base,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.082),1.);
    } else if(uSurface==4){
      vec3 base=mix(palCol,peak,clamp(ridge*.24+wake*.28,0.,.50)*smoothstep(.10,.62,val));
      c=vec4(surfThermalGrain(base,gl_FragCoord.xy,uSurfaceInfo.y,uSurfaceInfo.x,.012),1.);
    } else if(uSurface==5){
      float pitch=max(1.5,uPitch.y/max(1.,uSurfaceInfo.y)*.22);
      vec2 px=gl_FragCoord.xy/max(1.,uSurfaceInfo.y);
      float b=bayer8(ivec2(floor(px/pitch)));
      vec3 col=uRampCount>1.5?rampQuant(tCol,b):mix(ground,peak,step(b,tCol));
      c=vec4(col,1.);
    } else if(uSurface==6){
      float pitch=max(4.,uPitch.y/max(1.,uSurfaceInfo.y)*.62);
      vec2 px=gl_FragCoord.xy/max(1.,uSurfaceInfo.y);
      float c45=.70710678;
      vec2 rot=mat2(c45,-c45,c45,c45)*px;
      float r=length(fract(rot/pitch)-.5);
      float rad=sqrt(clamp(tCol,0.,.96))*.50;
      float dotMask=smoothstep(rad+.06,rad-.06,r)*smoothstep(.03,.12,tCol);
      vec3 inkCol=uRampCount>1.5?rampAt(clamp(tCol*.92+.16,.18,1.)):peak;
      c=vec4(mix(ground,inkCol,dotMask),1.);
    } else if(uSurface>=7){
      // Unified Physically-Based Luxury Optical Materials across ALL 25 Backgrounds, GlyphFields & 3D Globes!
      // uSurface: 7=Liquid Mercury, 8=Prismatic Glass, 9=24K Gold Foil, 10=Kinetic Silk
      vec2 cellUv=fract(frag/max(vec2(1.),uPitch));
      vec2 pCell=cellUv*2.-1.;
      vec2 gVal=vec2(dFdx(val),dFdy(val))*max(4.5,uPitch.y*1.25);
      vec3 Nmacro=normalize(vec3(-gVal.x,-gVal.y,1.));
      vec2 capBox=abs(pCell)-vec2(.76,.80);
      float capSdf=length(max(capBox,0.))+min(max(capBox.x,capBox.y),0.)-.14;
      float pillMask=1.-smoothstep(-.08,.06,capSdf);
      float domeZ=sqrt(max(.08,1.-dot(pCell*.72,pCell*.72)));
      vec3 Ndome=normalize(vec3(pCell.x*.85,pCell.y*.85,domeZ));
      float lTime=uSurfaceInfo.x*.55;
      vec2 lightPos=vec2(.5+cos(lTime)*.28,.36+sin(lTime*.72)*.18);
      vec3 V=normalize(vec3((.5-uv.x)*.35,(.5-uv.y)*.35,1.));
      vec3 L1=normalize(vec3((lightPos.x-uv.x)*2.2,(lightPos.y-uv.y)*2.2,.68));
      vec3 L2=normalize(vec3(-.72,-.48,.50));
      float shaped=pow(clamp(val,0.,1.),.85);
      float gMask=clamp(c.a*1.15,0.,1.);
      vec3 basePal=uRampCount>1.5?palCol:mix(vec3(.22,.24,.28),vec3(.96,.97,1.),shaped);
      if(uSurface==7){
        // 7: Liquid Mercury Chrome \u2014 molten sculpted silver capsules + studio softbox reflections + laser-etched glyphs
        float beadRad=mix(.36,.96,smoothstep(.04,.56,shaped));
        vec2 bp=pCell/max(.25,beadRad);
        float beadM=1.-smoothstep(.86,1.02,length(bp*vec2(1.,.88)));
        float molten=clamp(max(beadM,smoothstep(.20,.62,shaped)*.98),0.,1.);
        vec3 N=normalize(Nmacro*.85+normalize(vec3(bp*.78*beadM,1.))*mix(.65,.26,smoothstep(.35,.85,shaped)));
        vec3 R=reflect(-V,N);
        float fres=pow(1.-max(.02,dot(N,V)),3.4);
        float strip1=smoothstep(.58,.94,R.y)*smoothstep(.58,.08,abs(R.x-.16));
        float strip2=smoothstep(.50,.92,dot(normalize(R),normalize(vec3(-.68,.44,.58))));
        float horz=exp(-abs(R.y+.06)*12.)*(.45+.55*abs(R.x));
        vec3 chromeTint=mix(vec3(.90,.93,.99),basePal,.22);
        vec3 env=(mix(vec3(.04,.045,.058),vec3(.20,.22,.26),clamp(R.y*.5+.5,0.,1.))+vec3(1.25)*strip1*.95+vec3(1.08,1.05,1.)*strip2*.85+vec3(.94,.97,1.)*horz*.42)*chromeTint;
        float spec1=pow(max(0.,dot(N,normalize(V+L1))),42.)*1.55;
        float spec2=pow(max(0.,dot(N,normalize(V+L2))),22.)*.58;
        vec3 metal=env*(.35+1.25*shaped)+vec3(1.)*spec1*(.38+.85*shaped)+vec3(.74,.86,1.)*spec2+vec3(.96,.98,1.)*fres*.62*shaped;
        vec3 etched=mix(metal*.26,vec3(1.,.99,.98)*(.75+.50*shaped),smoothstep(.52,.92,shaped));
        vec3 body=mix(metal,etched,gMask*.65)+vec3(1.)*gMask*fres*.35;
        vec3 bg=vec3(.018,.020,.026)+env*.55*gMask*smoothstep(.02,.18,shaped+ridge*.25);
        c=vec4(clamp(mix(bg,body,molten),0.,1.),1.);
      } else if(uSurface==8){
        // 8: Prismatic Crystal Glass \u2014 fluted optical crystal tiles + Cauchy spectral dispersion + frosted glyphs
        vec2 facet=sign(pCell)*smoothstep(.54,.96,abs(pCell));
        vec3 N=normalize(Nmacro*.65+vec3(facet*.92+pCell*.28,1.));
        float fres=pow(1.-max(.02,dot(N,V)),3.1);
        float bevel=smoothstep(.62,.94,max(abs(pCell.x),abs(pCell.y)));
        float phase=dot(facet,normalize(lightPos-uv+vec2(.001)))*3.14159+(uv.x-uv.y)*4.+uSurfaceInfo.x*.5;
        vec3 spectral=.5+.5*cos(phase+vec3(0.,2.094,4.188));
        vec3 core=mix(basePal,basePal*vec3(1.18,1.02,1.24),.32)*(.28+1.12*shaped);
        float dSpec=pow(max(0.,dot(N,normalize(V+L1))),58.)*1.65;
        float rSpec=pow(max(0.,dot(N,normalize(V+L2))),28.)*.65;
        vec3 frosted=mix(core*1.45+vec3(.18,.22,.28),vec3(1.,.99,1.),.35+.35*fres);
        vec3 tile=mix(core,frosted,gMask*(.45+.45*shaped))+spectral*(bevel*.45+gMask*.28)*(.28+.78*shaped)+vec3(1.)*(dSpec*(.30+.70*bevel+.45*gMask)+rSpec*.45);
        float pres=pillMask*smoothstep(.02,.20,shaped+ridge*.32+wake*.35);
        c=vec4(clamp(mix(vec3(.015,.018,.028)+core*.14,tile,pres),0.,1.),1.);
      } else if(uSurface==9){
        // 9: 24K Gold Foil \u2014 blind-embossed obsidian cotton paper + anisotropic brushed 24K gold plates & intaglio glyphs
        float gr=hash(floor(frag*.8))*.024-.012;
        vec3 paper=vec3(.052,.046,.042)+gr;
        paper*=(.78+.42*clamp(dot(Nmacro,L1)*.5+.5,0.,1.));
        float brush=(hash(vec2(floor(frag.y*.8),floor(frag.x*.16)))-.5)*.22;
        vec3 N=normalize(Nmacro*.75+Ndome*.35+vec3(brush*.3,brush,0.));
        float fres=pow(1.-max(.02,dot(N,V)),3.2);
        vec3 H=normalize(V+L1);
        float specG=pow(max(0.,dot(N,H)),36.)*1.25+pow(max(0.,dot(N,normalize(V+L2))),18.)*.45;
        vec3 gDeep=vec3(.36,.24,.08),gRich=vec3(.90,.72,.34),gHot=vec3(1.,.95,.76);
        vec3 gold=mix(gDeep,gRich,clamp(.30+shaped*.68+max(0.,dot(N,L1))*.35,0.,1.));
        gold=mix(gold,gHot,clamp(specG*.58+fres*.35,0.,1.));
        float plateCov=pillMask*smoothstep(.34,.74,shaped);
        float glyphCov=gMask*smoothstep(.04,.22,shaped+ridge*.28+wake*.30);
        vec3 plateInt=mix(gold,gold*.42+gHot*.20,gMask*.56);
        vec3 stamped=mix(paper,plateInt,plateCov*.92);
        stamped=mix(stamped,gold,glyphCov*(1.-plateCov*.65));
        c=vec4(clamp(stamped,0.,1.),1.);
      } else {
        // 10: Kinetic Silk \u2014 contour-flowing woven iridescent satin threads + engraved micro-typography
        float ang=atan(gVal.y,gVal.x)+1.5707963;
        float ca=cos(ang),sa=sin(ang);
        float wave=sin((uv.x*ca+uv.y*sa)*92.+sin((uv.x*-sa+uv.y*ca)*18.-uSurfaceInfo.x*1.2)*1.4)*.5+.5;
        float threads=pow(wave,1.55);
        vec3 tangV=normalize(vec3(ca,sa,.08));
        float tdh=dot(tangV,normalize(V+L1));
        float sinTH=sqrt(max(0.,1.-tdh*tdh));
        float sheen=pow(sinTH,14.)*1.25;
        float broad=pow(sinTH,3.2)*.55;
        vec3 pearl=.86+.14*cos(dot(Nmacro,V)*4.+ang*.7+uSurfaceInfo.x*.3+vec3(.2,1.1,2.3));
        vec3 tBase=mix(vec3(shaped),basePal,.72)*pearl;
        vec3 bed=tBase*(.22+.62*threads*(.4+.6*broad))*smoothstep(.03,.52,shaped)+pearl*sheen*threads*.42*shaped;
        vec3 glCol=tBase*(.58+.78*broad+.42*max(0.,dot(Nmacro,L1)))+mix(vec3(1.,.98,.95),pearl,.4)*sheen*(.42+.62*shaped);
        c=vec4(clamp(mix(vec3(.018,.020,.028)+bed,glCol,gMask*smoothstep(.02,.14,shaped+ridge*.25)),0.,1.),1.);
      }
    }
  }`:""),n||(o=o.replace("uniform vec4 uPost, uPost2;","const vec4 uPost=vec4(0.), uPost2=vec4(0.,0.,0.,2.);").replace("uniform vec4 uPost3, uTint;","const vec4 uPost3=vec4(0.), uTint=vec4(0.);")),ds.set(r,o)),o}function $l(e={}){return Ka({name:"hover-gravity",params:{radius:e.radius??.16,strength:e.strength??1},displace:`
      vec2 away = (uv - pointer) * vec2(aspect, 1.);
      float r = length(away) + 1e-4, R = params.radius;
      // Light passing the well is pulled in, so each cell shows what lies nearer the pointer.
      at -= (away / r) / vec2(aspect, 1.) * R * .55 * params.strength * pointerOn * (R * R) / (r * r + R * R * .3);
    `,shade:`
      float r = length((uv - pointer) * vec2(aspect, 1.)), R = params.radius;
      float core = (1. - smoothstep(R * .3, R * .42, r)) * pointerOn;
      float rim = exp(-pow((r - R * .47) / (R * .085), 2.)) * pointerOn * params.strength;
      tone = max(tone * (1. - core), rim * .9);
    `})}function e0(e={}){return Ka({name:"hover-ripple",params:{radius:e.radius??.28,strength:e.strength??.7,speed:e.speed??5},animate:!0,displace:`
      vec2 away = (uv - pointer) * vec2(aspect, 1.);
      float r = length(away) + 1e-4;
      float wave = sin(r * 52. - time * params.speed) * exp(-r / params.radius * 2.2) * pointerOn * motion;
      at += (away / r) / vec2(aspect, 1.) * wave * .012 * params.strength;
    `,shade:`
      float r = length((uv - pointer) * vec2(aspect, 1.));
      float wave = sin(r * 52. - time * params.speed) * exp(-r / params.radius * 2.2) * pointerOn;
      tone = clamp(tone + wave * .45 * params.strength, 0., 1.);
    `})}function t0(e={}){return Ka({name:"hover-scatter",params:{radius:e.radius??.2,strength:e.strength??1,steps:e.steps??5},animate:!0,shade:`
      float r = length((uv - pointer) * vec2(aspect, 1.));
      float k = smoothstep(params.radius, 0., r) * pointerOn * params.strength;
      float roll = hash(cell + floor(time * 14.) * motion);
      glyph += floor((roll - .5) * 2. * params.steps * k + .5);
      tone = clamp(tone + k * (.18 + .3 * roll), 0., 1.);
    `})}function i0(e){let n=`hover-${e}`;return e==="gravity"||e==="ripple"||e==="scatter"?(ha.has(n)||ha.set(n,n0[e]()),ha.get(n)):js(n,a0[e])}function Io(e,n,t){let r=0;for(;Math.max(e>>r,n>>r)>t&&e>>r+1>=1&&n>>r+1>=1;)r++;return{level:r,width:Math.max(1,e>>r),height:Math.max(1,n>>r)}}function w0(e){Cn=0,ca&&e>ca&&(Ys[Ga%Dr]=e-ca,Ga++,pa<Dr&&pa++),ca=e,Jo=performance.now();let n=da;da=ms,ms=n;for(let r of n)try{r(e)}catch(o){typeof console<"u"&&console.error(o)}n.clear(),wn?.endFrame(e);let t=performance.now()-Jo;if(xr=.9*xr+.1*t,e-vs>500){vs=e;let r=Ws(),o=!!wn?.overloaded;(xr>.5*r||o)&&Na<3?Na++:xr<.2*r&&!o&&Na>1&&Na--}da.size||(ca=0)}function Xa(e){da.add(e),Cn&&gs!==requestAnimationFrame&&(Cn=0),Cn||(gs=requestAnimationFrame,Cn=requestAnimationFrame(w0))}function ja(e){da.delete(e),!da.size&&Cn&&(cancelAnimationFrame(Cn),Cn=0,ca=0)}function Ws(){if(pa<20)return 1e3/60;if(Ga-ws<15)return xs;ws=Ga;let e=Ks().sort((n,t)=>n-t);return xs=Math.min(1e3/60,Math.max(1e3/360,e[Math.floor(.2*e.length)]))}function As(){let e=qa.size+_o.size+$o.size+ei.size+ti.size>0;if(typeof document>"u"||(ys!==document&&(No=!1,ys=document,wr=yr=null,Ra=null),e===No))return;No=e;let n=e?"addEventListener":"removeEventListener";if(typeof window<"u"&&(window[n]?.("pointermove",Ms,{capture:!0,passive:!0}),window[n]?.("pointerdown",Ms,{capture:!0,passive:!0})),document[n]?.("pointerleave",y0),document[n]?.("visibilitychange",M0),(typeof document>"u"?void 0:document.fonts)?.[n]?.("loadingdone",E0),wr??(wr=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null),yr??(yr=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null),wr?.[n]?.("change",b0),yr?.[n]?.("change",bs),e){Ra??(Ra=typeof MutationObserver=="function"?new MutationObserver(bs):null);for(let t of[document.documentElement,document.body])t&&Ra?.observe(t,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]})}else Ra?.disconnect()}function Vs(e){let n=e.target;if(typeof window>"u"||n===window||typeof document>"u")return ma(qa,e);let t=n,r=t.getRootNode?.();if(t.ownerDocument===document&&(!r||r===document))return ma(qa,e);let o=e.move,s=()=>e.leave();return t.addEventListener("pointermove",o,{passive:!0}),t.addEventListener("pointerdown",o,{passive:!0}),t.addEventListener("pointerleave",s),()=>{t.removeEventListener("pointermove",o),t.removeEventListener("pointerdown",o),t.removeEventListener("pointerleave",s)}}function Zs(e){if(typeof document>"u")return()=>{};let n=document,t=Br.get(n);return t||(Br.set(n,t=new Set),n.addEventListener?.("close",Es,!0)),t.add(e),()=>{t.delete(e)&&!t.size&&(Br.delete(n),n.removeEventListener?.("close",Es,!0))}}function Ua(e){let n=(function(){if(typeof document>"u")return null;let f=typeof performance<"u"?Math.floor(performance.now()/8):0;if(f!==Wo){Wo=f;try{let m=document.querySelectorAll("dialog:modal");Ho=m.length?m[m.length-1]:null}catch{Ho=null}}return Ho})();if(!n)return!1;for(let f=e;f;){if(n.contains(f))return!1;let m=f.getRootNode?.();f=m&&m!==f&&"host"in m?m.host:null}let t=n.getBoundingClientRect(),r=e.getBoundingClientRect(),o=typeof innerWidth=="number"?innerWidth:r.right,s=typeof innerHeight=="number"?innerHeight:r.bottom,u=Math.max(r.left,0),i=Math.max(r.top,0),l=Math.min(r.right,o),h=Math.min(r.bottom,s);return l<=u||h<=i||t.left<=u+1&&t.top<=i+1&&t.right>=l-1&&t.bottom>=h-1}function _s(){for(let[e,n]of[...ua])if(e.isConnected!==!1){if(!Ua(e)){ua.delete(e);for(let t of n)t()}}else ua.delete(e);!ua.size&&Oa&&(clearInterval(Oa),Oa=0)}function Vo(e,n){let t=ua.get(e);t||ua.set(e,t=new Set),t.add(n),Oa||typeof setInterval!="function"||(Oa=setInterval(_s,250))}function Cr(e,n){return typeof ResizeObserver!="function"?()=>{}:(sa??(sa=new ResizeObserver($s(Pa))),el(Pa,e,n)?sa.observe(e):queueMicrotask(()=>{Pa.get(e)?.has(n)&&n({target:e})}),()=>{tl(Pa,e,n)&&sa?.unobserve(e),Pa.size||(sa?.disconnect(),sa=null)})}function nl(e,n,t){if(typeof IntersectionObserver!="function")return()=>{};let r=Uo.get(n);if(!r){let u=new Map;r={observer:new IntersectionObserver($s(u),{rootMargin:n}),watch:u},Uo.set(n,r)}let{observer:o,watch:s}=r;return el(s,e,t)||o.unobserve(e),o.observe(e),()=>{tl(s,e,t)&&o.unobserve(e),s.size||(o.disconnect(),Uo.delete(n))}}function al(e){let n=Ts.get(e);if(n)return n;let t={activeTexture:e.activeTexture.bind(e),bindTexture:e.bindTexture.bind(e),deleteTexture:e.deleteTexture.bind(e),useProgram:e.useProgram.bind(e),deleteProgram:e.deleteProgram.bind(e),bindFramebuffer:e.bindFramebuffer.bind(e),deleteFramebuffer:e.deleteFramebuffer.bind(e),viewport:e.viewport.bind(e),pixelStorei:e.pixelStorei.bind(e)},r=e.TEXTURE0,o=e.TEXTURE_2D,s=e.FRAMEBUFFER,u=[],i,l,h=-1,f="",m=new Map,A=()=>{u.length=0,h=-1,i=void 0,l=void 0,f="",m.clear()},p=e;return p.activeTexture=d=>{let w=d-r;w!==h&&(h=w,t.activeTexture(d))},p.bindTexture=(d,w)=>{if(d===o&&h>=0){if(u[h]===w)return;u[h]=w}else d===o&&(u.length=0);t.bindTexture(d,w)},p.deleteTexture=d=>{for(let w=0;w<u.length;w++)u[w]===d&&(u[w]=void 0);t.deleteTexture(d)},p.useProgram=d=>{d!==i&&(i=d,t.useProgram(d))},p.deleteProgram=d=>{d===i&&(i=void 0),t.deleteProgram(d)},p.bindFramebuffer=(d,w)=>{if(d===s){if(w===l)return;l=w}else l=void 0;t.bindFramebuffer(d,w)},p.deleteFramebuffer=d=>{d===l&&(l=void 0),t.deleteFramebuffer(d)},p.pixelStorei=(d,w)=>{m.get(d)!==w&&(m.set(d,w),t.pixelStorei(d,w))},p.viewport=(d,w,S,a)=>{let N=`${d},${w},${S},${a}`;N!==f&&(f=N,t.viewport(d,w,S,a))},Ts.set(e,A),A}function ri(){if(wn||ks)return wn;try{wn=new T0}catch{ks=!0}return wn}function Bt(e,n,t,r,o){if(!(o<1))for(let s=0;s<2;s++){for(let u=0;u<r;u++){let i=0,l=u*t;for(let h=-o;h<=o;h++)i+=e[l+Math.max(0,Math.min(t-1,h))];for(let h=0;h<t;h++)n[l+h]=i/(2*o+1),i+=e[l+Math.min(t-1,h+o+1)]-e[l+Math.max(0,h-o)]}for(let u=0;u<t;u++){let i=0;for(let l=-o;l<=o;l++)i+=n[Math.max(0,Math.min(r-1,l))*t+u];for(let l=0;l<r;l++)e[l*t+u]=i/(2*o+1),i+=n[Math.min(r-1,l+o+1)*t+u]-n[Math.max(0,l-o)*t+u]}}}function cl(e,n,t,r,o){let s=n*t,u=o&&o.width===n&&o.height===t?o:{width:n,height:t,subject:new Float32Array(s),depth:new Float32Array(s),key:"none"},{subject:i,depth:l}=u,h=0;for(let d=0;d<s;d++)e[4*d+3]<250&&h++;let f=d=>(.2126*e[4*d]+.7152*e[4*d+1]+.0722*e[4*d+2])/255,m="none",A=0;if(h>.01*s)m="alpha";else if(r)m="mask";else{let d=0,w=0,S=0,a=Math.max(1,Math.round(.03*Math.min(n,t)));for(let N=0;N<t;N++)for(let ne=0;ne<n;ne++){if(ne>=a&&N>=a&&ne<n-a&&N<t-a)continue;let J=f(N*n+ne);d+=J,w+=J*J,S++}A=d/Math.max(1,S),Math.sqrt(Math.max(0,w/Math.max(1,S)-A*A))<.07&&(m="ground")}for(let d=0;d<s;d++){let w=e[4*d+3]/255,S=f(d),a=1;if(m==="alpha")a=w;else if(m==="ground"){let N=Math.max(0,Math.min(1,(Math.abs(S-A)-.035)/.12));a=N*N*(3-2*N)}i[d]=a*(r?Math.max(0,Math.min(1,r[d])):1),l[d]=S*w}u.key=m,Oo.length<s&&(Oo=new Float32Array(s));let p=Oo;return Bt(i,p,n,t,Math.max(1,Math.round(.02*Math.min(n,t)))),Bt(l,p,n,t,Math.max(1,Math.round(.035*Math.min(n,t)))),u}function R0(e){let n=Ss.get(e);if(n)return n;let t=(function(s){let u;if(typeof atob=="function"){let i=atob(s);u=new Uint8Array(i.length);for(let l=0;l<i.length;l++)u[l]=i.charCodeAt(l)}else{let i=globalThis.Buffer.from(s,"base64");u=new Uint8Array(i.buffer,i.byteOffset,i.byteLength)}return new Int8Array(u.buffer,u.byteOffset,u.byteLength)})(e.weightsB64),r={},o=0;for(let s of e.layers){let u=s.shape[0],i=1;for(let f=1;f<s.shape.length;f++)i*=s.shape[f];let l=u*i,h=new Float32Array(l);for(let f=0;f<u;f++){let m=s.scale[f],A=f*i;for(let p=0;p<i;p++)h[A+p]=t[o+A+p]*m}o+=l,r[s.name]={spec:s,weights:h,bias:Float32Array.from(s.bias)}}return Ss.set(e,r),r}function xn(e,n,t,r){let o=new Float32Array(n*t),s=new Float32Array(n*t);for(let u=0;u<t;u++){let i=u*n;for(let l=0;l<n;l++){let h=0,f=0,m=l+r>=n?n-1:l+r;for(let A=l-r<0?0:l-r;A<=m;A++)h+=e[i+A],f++;o[i+l]=h/f}}for(let u=0;u<n;u++)for(let i=0;i<t;i++){let l=0,h=0,f=i+r>=t?t-1:i+r;for(let m=i-r<0?0:i-r;m<=f;m++)l+=o[m*n+u],h++;s[i*n+u]=l/h}return s}function Yn(e,n,t,r,o,s){let u=new Float32Array(t*r),i=o.weights,l=o.bias;for(let h=0;h<t;h++){let f=h*r,m=h*n,A=l[h];for(let p=0;p<r;p++)u[f+p]=A;for(let p=0;p<n;p++){let d=i[m+p],w=p*r;for(let S=0;S<r;S++)u[f+S]+=e[w+S]*d}if(s)for(let p=0;p<r;p++)u[f+p]=Zo(u[f+p])}return u}function Rs(e,n,t,r,o,s){let u=t*r,i=o*s,l=new Float32Array(n*i);for(let h=0;h<s;h++){let f=(h+.5)*r/s-.5,m=Math.max(0,Math.min(r-1,Math.floor(f))),A=Math.min(r-1,m+1),p=Math.max(0,Math.min(1,f-m));for(let d=0;d<o;d++){let w=(d+.5)*t/o-.5,S=Math.max(0,Math.min(t-1,Math.floor(w))),a=Math.min(t-1,S+1),N=Math.max(0,Math.min(1,w-S)),ne=(1-N)*(1-p),J=N*(1-p),me=(1-N)*p,Ue=N*p,Fe=h*o+d,Ie=m*t+S,E=m*t+a,T=A*t+S,L=A*t+a;for(let W=0;W<n;W++){let R=W*u;l[W*i+Fe]=e[R+Ie]*ne+e[R+E]*J+e[R+T]*me+e[R+L]*Ue}}}return l}function Ps(e,n,t,r){let o=Math.max(1,Math.floor(t/2)),s=Math.max(1,Math.floor(r/2)),u=o*s,i=t*r,l=new Float32Array(n*u);for(let h=0;h<n;h++){let f=h*i,m=h*u;for(let A=0;A<s;A++){let p=2*A,d=Math.min(r-1,p+1);for(let w=0;w<o;w++){let S=2*w,a=Math.min(t-1,S+1);l[m+A*o+w]=.25*(e[f+p*t+S]+e[f+p*t+a]+e[f+d*t+S]+e[f+d*t+a])}}}return{data:l,gw:o,gh:s}}function un(e,n,t,r,o,s){return(function(u,i){let l=new Float32Array(u.length);for(let h=0;h<u.length;h++)l[h]=Zo(u[h]+i[h]);return l})(e,Yn((function(u,i,l,h,f){let m=l*h,A=new Float32Array(i*m),p=f.spec.dilation,d=f.weights,w=f.bias;for(let S=0;S<i;S++){let a=S*m,N=9*S,ne=d[N],J=d[N+1],me=d[N+2],Ue=d[N+3],Fe=d[N+4],Ie=d[N+5],E=d[N+6],T=d[N+7],L=d[N+8],W=w[S];for(let R=0;R<h;R++){let Q=R-p,ae=R+p,le=Q>=0?Q*l:-1,ie=R*l,Me=ae<h?ae*l:-1;for(let ke=0;ke<l;ke++){let re=ke-p,et=ke+p,Xe=W;le>=0&&(re>=0&&(Xe+=u[a+le+re]*ne),Xe+=u[a+le+ke]*J,et<l&&(Xe+=u[a+le+et]*me)),re>=0&&(Xe+=u[a+ie+re]*Ue),Xe+=u[a+ie+ke]*Fe,et<l&&(Xe+=u[a+ie+et]*Ie),Me>=0&&(re>=0&&(Xe+=u[a+Me+re]*E),Xe+=u[a+Me+ke]*T,et<l&&(Xe+=u[a+Me+et]*L)),A[a+ie+ke]=Zo(Xe)}}}return A})(e,n,t,r,o),n,n,t*r,s,!1))}function P0(e,n,t,r){let[o,s,u]=e.channels,i=t*r,l=R0(e),h=(function(Ie,E,T){let L=E*T,W=new Float32Array(16*L),R=W.subarray(0,L),Q=W.subarray(L,2*L),ae=W.subarray(2*L,3*L),le=W.subarray(3*L,4*L),ie=W.subarray(4*L,5*L),Me=W.subarray(5*L,6*L),ke=W.subarray(6*L,7*L),re=Math.max(1,Math.min(4,Math.floor(Math.min(E,T)/8))),et=0,Xe=0,je=0,P=0,xe=0,Ve=0,ze=0,Ze=0;for(let be=0;be<T;be++)for(let dt=0;dt<E;dt++){let ct=be*E+dt,Qe=4*ct,at=(Ie[Qe]??0)/255,it=(Ie[Qe+1]??0)/255,Et=(Ie[Qe+2]??0)/255;R[ct]=at,Q[ct]=it,ae[ct]=Et,le[ct]=.2126*at+.7152*it+.0722*Et,ie[ct]=at-it,Me[ct]=.5*(at+it)-Et,be<re&&(et+=at,Xe+=it,je+=Et,P++),(dt<re||dt>=E-re)&&(xe+=at,Ve+=it,ze+=Et,Ze++)}let ot=et/Math.max(1,P)*.55+xe/Math.max(1,Ze)*.45,lt=Xe/Math.max(1,P)*.55+Ve/Math.max(1,Ze)*.45,vt=je/Math.max(1,P)*.55+ze/Math.max(1,Ze)*.45;for(let be=0;be<L;be++){let dt=R[be]-ot,ct=Q[be]-lt,Qe=ae[be]-vt;ke[be]=br(1.45*Math.sqrt(.3*dt*dt+.59*ct*ct+.11*Qe*Qe+1e-6))}let se=Math.max(1,Math.min(4,Math.floor(Math.min(E,T)/10))),Zt=Math.max(1,Math.min(3,Math.floor(Math.min(E,T)/14))),Gt=Math.max(2,Math.min(7,Math.floor(Math.min(E,T)/7)));W.set(xn(ke,E,T,se),7*L);let mt=xn(le,E,T,1),Rt=xn(le,E,T,Zt),qt=xn(le,E,T,Gt),gt=new Float32Array(L),Ht=new Float32Array(L);for(let be=0;be<L;be++)gt[be]=Math.abs(le[be]-Rt[be])+.6*Math.abs(mt[be]-qt[be]),Ht[be]=Math.abs(Rt[be]-qt[be]);let Ut=xn(gt,E,T,se),Mt=xn(Ht,E,T,se),nt=W.subarray(8*L,9*L),wt=W.subarray(9*L,10*L);for(let be=0;be<L;be++)nt[be]=br(4.5*Ut[be]),wt[be]=br(5*Mt[be]);let st=W.subarray(10*L,11*L),Ft=W.subarray(11*L,12*L),At=W.subarray(12*L,13*L),Lt=W.subarray(13*L,14*L),_t=W.subarray(14*L,15*L),It=W.subarray(15*L,16*L);for(let be=0;be<T;be++){let dt=be>0?be-1:0,ct=be+1<T?be+1:T-1,Qe=T>1?be/(T-1):.5;for(let at=0;at<E;at++){let it=at>0?at-1:0,Et=at+1<E?at+1:E-1,ut=be*E+at,Ot=le[dt*E+it],v=le[dt*E+at],ee=le[dt*E+Et],D=le[be*E+it],V=le[be*E+Et],we=le[ct*E+it],F=le[ct*E+at],ue=le[ct*E+Et],Z=.5*(-Ot+ee-2*D+2*V-we+ue),B=.5*(-Ot-2*v-ee+we+2*F+ue),_=Z<-1?-1:Z>1?1:Z,de=B<-1?-1:B>1?1:B;st[ut]=_,Ft[ut]=de,At[ut]=br(1.6*Math.sqrt(_*_+de*de+1e-6));let Ee=E>1?at/(E-1):.5;Lt[ut]=Ee,_t[ut]=Qe;let fe=(Ee-.5)/.48,Pe=(Qe-.52)/.52;It[ut]=Math.exp(-(fe*fe+Pe*Pe))}}return W})(n,t,r),f=Yn(h,16,o,i,l.stem,!0);f=un(f,o,t,r,l.e1a_dw,l.e1a_pw),f=un(f,o,t,r,l.e1b_dw,l.e1b_pw);let m=Ps(f,o,t,r),A=m.gw*m.gh,p=Yn(m.data,o,s,A,l.e2_in,!0);p=un(p,s,m.gw,m.gh,l.e2a_dw,l.e2a_pw),p=un(p,s,m.gw,m.gh,l.e2b_dw,l.e2b_pw);let d=Ps(p,s,m.gw,m.gh),w=d.gw*d.gh,S=Yn(d.data,s,u,w,l.e3_in,!0);S=un(S,u,d.gw,d.gh,l.e3a_dw,l.e3a_pw),S=un(S,u,d.gw,d.gh,l.e3b_dw,l.e3b_pw),S=un(S,u,d.gw,d.gh,l.e3c_dw,l.e3c_pw),S=(function(Ie,E,T,L){let W=new Float32Array(E),R=1/Math.max(1,T);for(let ie=0;ie<E;ie++){let Me=0,ke=ie*T;for(let re=0;re<T;re++)Me+=Ie[ke+re];W[ie]=Me*R}let Q=L.weights,ae=L.bias,le=new Float32Array(E*T);for(let ie=0;ie<E;ie++){let Me=ae[ie],ke=ie*E;for(let Xe=0;Xe<E;Xe++)Me+=W[Xe]*Q[ke+Xe];let re=1/(1+Math.exp(-Me)),et=ie*T;for(let Xe=0;Xe<T;Xe++)le[et+Xe]=Ie[et+Xe]*re}return le})(S,u,w,l.gctx);let a=Rs(S,u,d.gw,d.gh,m.gw,m.gh),N=new Float32Array((u+s)*A);N.set(a,0),N.set(p,u*A);let ne=Yn(N,u+s,s,A,l.d2_fuse,!0);ne=un(ne,s,m.gw,m.gh,l.d2a_dw,l.d2a_pw);let J=Rs(ne,s,m.gw,m.gh,t,r),me=new Float32Array((s+o)*i);me.set(J,0),me.set(f,s*i);let Ue=Yn(me,s+o,o,i,l.d1_fuse,!0);Ue=un(Ue,o,t,r,l.d1a_dw,l.d1a_pw),Ue=un(Ue,o,t,r,l.d1b_dw,l.d1b_pw);let Fe=l.head.spec.shape[0];return{raw:Yn(Ue,o,Fe,i,l.head,!1),luma:h.subarray(3*i,4*i),outCh:Fe}}function Cs(e,n,t){let r=n*t,{raw:o,luma:s}=P0(C0,e,n,t),u=new Float32Array(r),i=new Float32Array(r),l=new Float32Array(r),h=new Float32Array(r);for(let p=0;p<r;p++)u[p]=Bs(o[p]),i[p]=Math.tanh(o[r+p]),l[p]=Math.tanh(o[2*r+p]),h[p]=Bs(o[3*r+p]);let{tangentX:f,tangentY:m,coherence:A}=(function(p,d,w,S,a){let N=S*a,ne=new Float32Array(N),J=new Float32Array(N),me=new Float32Array(N);for(let R=0;R<a;R++){let Q=R>0?R-1:0,ae=R+1<a?R+1:a-1;for(let le=0;le<S;le++){let ie=le>0?le-1:0,Me=R*S+le,ke=.65*(p[R*S+(le+1<S?le+1:S-1)]-p[R*S+ie])-.45*d[Me],re=.65*(p[ae*S+le]-p[Q*S+le])-.45*w[Me];ne[Me]=ke*ke,J[Me]=re*re,me[Me]=ke*re}}let Ue=Math.max(1,Math.min(3,Math.floor(Math.min(S,a)/14))),Fe=xn(ne,S,a,Ue),Ie=xn(J,S,a,Ue),E=xn(me,S,a,Ue),T=new Float32Array(N),L=new Float32Array(N),W=new Float32Array(N);for(let R=0;R<N;R++){let Q=Fe[R]+Ie[R],ae=Fe[R]-Ie[R],le=Math.sqrt(Math.max(0,ae*ae+4*E[R]*E[R])),ie=.5*Math.atan2(2*E[R],ae)+.5*Math.PI;T[R]=Math.cos(ie),L[R]=Math.sin(ie),W[R]=Q>1e-5?B0(le/(Q+1e-4)):0}return{tangentX:T,tangentY:L,coherence:W}})(s,i,l,n,t);return{width:n,height:t,depth:u,normalX:i,normalY:l,subjectMask:h,tangentX:f,tangentY:m,coherence:A}}function ln(e,n,t=256){let r=0;for(let i=0;i<e.length;i++)e[i]>r&&(r=e[i]);if(r<=0)return 0;let o=new Uint32Array(t);for(let i=0;i<e.length;i++)o[Math.min(t-1,Math.floor(Math.max(0,e[i])/r*t))]++;let s=0,u=e.length*n;for(let i=0;i<t;i++)if(s+=o[i],s>=u)return(i+1)/t*r;return r}function Kn(e,n,t,r,o){let s=2*o+1;for(let u=0;u<r;u++){let i=u*t,l=0;for(let h=-o;h<=o;h++)l+=e[i+Math.max(0,Math.min(t-1,h))];for(let h=0;h<t;h++)n[i+h]=l/s,l+=e[i+Math.min(t-1,h+o+1)]-e[i+Math.max(0,h-o)]}for(let u=0;u<t;u++){let i=0;for(let l=-o;l<=o;l++)i+=n[Math.max(0,Math.min(r-1,l))*t+u];for(let l=0;l<r;l++)e[l*t+u]=i/s,i+=n[Math.min(r-1,l+o+1)*t+u]-n[Math.max(0,l-o)*t+u]}}function Qo(e,n,t,r,o,s,u){let i=t*r,l=u.take(),h=u.take(n),f=u.take(e),m=u.take(),A=u.take();for(let p=0;p<i;p++)m[p]=n[p]*n[p],A[p]=n[p]*e[p];Kn(h,l,t,r,o),Kn(f,l,t,r,o),Kn(m,l,t,r,o),Kn(A,l,t,r,o);for(let p=0;p<i;p++){let d=(A[p]-h[p]*f[p])/(m[p]-h[p]*h[p]+s);m[p]=d,A[p]=f[p]-d*h[p]}Kn(m,l,t,r,o),Kn(A,l,t,r,o);for(let p=0;p<i;p++)e[p]=m[p]*n[p]+A[p]}function Go(e,n,t,r,o,s=2){for(let u=0;u<s;u++){for(let i=0;i<r;i++)for(let l=0;l<t;l++){let h=i*t+l,f=e[h];l>0&&(f=Math.max(f,Math.min(n[h],e[h-1]*o))),i>0&&(f=Math.max(f,Math.min(n[h],e[h-t]*o),l>0?Math.min(n[h],e[h-t-1]*o):0,l<t-1?Math.min(n[h],e[h-t+1]*o):0)),e[h]=f}for(let i=r-1;i>=0;i--)for(let l=t-1;l>=0;l--){let h=i*t+l,f=e[h];l<t-1&&(f=Math.max(f,Math.min(n[h],e[h+1]*o))),i<r-1&&(f=Math.max(f,Math.min(n[h],e[h+t]*o),l>0?Math.min(n[h],e[h+t-1]*o):0,l<t-1?Math.min(n[h],e[h+t+1]*o):0)),e[h]=f}}}function Ar(e,n,t,r,o){for(let s=0;s<r;s++)for(let u=0;u<t;u++){let i=1;for(let l=Math.max(0,u-o);l<=Math.min(t-1,u+o);l++)i=Math.min(i,e[s*t+l]);n[s*t+u]=i}for(let s=0;s<r;s++)for(let u=0;u<t;u++){let i=1;for(let l=Math.max(0,s-o);l<=Math.min(r-1,s+o);l++)i=Math.min(i,n[l*t+u]);e[s*t+u]=i}}function L0(e,n,t,r,o){let s=t*r,u=Math.min(t,r),i=o.take(),l=o.take(),h=o.take(),f=o.take(),m=o.take();for(let v=0;v<s;v++){let ee=e[4*v+3]/255;m[v]=ee,i[v]=n[4*v]/255*ee,l[v]=n[4*v+1]/255*ee,h[v]=n[4*v+2]/255*ee,f[v]=(.299*e[4*v]+.587*e[4*v+1]+.114*e[4*v+2])/255*ee}let A=o.take(),p=(v,ee)=>{let D=o.take(v);return Bt(D,A,t,r,ee),D},d=Math.max(2,Math.round(.04*u)),w=Math.max(d+2,Math.round(.12*u)),S=Math.max(2,Math.round(.05*u)),a=p(f,1),N=p(f,d),ne=p(f,w),J=o.take(),me=o.take(),Ue=o.take(),Fe=o.take(),Ie=o.take();for(let v=0;v<r;v++)for(let ee=0;ee<t;ee++){let D=v*t+ee;J[D]=Math.abs(f[D]-a[D]),me[D]=Math.abs(a[D]-N[D]),Ue[D]=Math.abs(N[D]-ne[D]),Fe[D]=Math.abs(f[v*t+Math.min(t-1,ee+1)]-f[v*t+Math.max(0,ee-1)]),Ie[D]=Math.abs(f[Math.min(r-1,v+1)*t+ee]-f[Math.max(0,v-1)*t+ee])}Bt(J,A,t,r,S),Bt(me,A,t,r,S),Bt(Ue,A,t,r,S),Bt(Fe,A,t,r,2),Bt(Ie,A,t,r,2);let E=Math.max(.01,ln(J,.9)+ln(me,.9)),T=p(i,1),L=p(l,1),W=p(h,1),R=o.take(),Q=o.take(),ae=o.take(),le=0;for(let v=0;v<s;v++){let ee=T[v],D=L[v],V=W[v],we=Math.max(ee,D,V),F=we-Math.min(ee,D,V);ae[v]=we,Q[v]=we>.001?F/we:0,le+=F;let ue=0;F>1e-4&&(ue=we===ee?((D-V)/F+6)%6:we===D?(V-ee)/F+2:(ee-D)/F+4),R[v]=60*ue}let ie=Ce(.02,.07,le/s),Me=Math.max(2,Math.round(.06*r)),ke=new Float32Array(r);for(let v=0;v<r;v++){let ee=0;for(let D=0;D<t;D++)ee+=J[v*t+D]+me[v*t+D];ke[v]=ee/t}let re=.5,et=0;for(let v=Math.max(Me,Math.round(.12*r));v<=Math.min(r-Me,Math.round(.88*r));v++){let ee=0,D=0,V=0,we=0;for(let de=0;de<t;de++){let Ee=0,fe=0,Pe=0,z=0,X=0,j=0;for(let oe=1;oe<=Me;oe++){let te=(v-oe)*t+de,he=(v+oe-1)*t+de;Ee+=T[te],fe+=L[te],Pe+=W[te],z+=T[he],X+=L[he],j+=W[he]}let Y=(Math.abs(Ee-z)+Math.abs(fe-X)+Math.abs(Pe-j))/Me;ee+=Y,D+=Y>.12?1:0}let F=Math.max(2,Math.round(.15*r)),ue=Math.max(0,v-F),Z=Math.min(r,v+F);for(let de=ue;de<v;de++)V+=ke[de];for(let de=v;de<Z;de++)we+=ke[de];V/=v-ue,we/=Z-v;let B=Ce(-.05,.3,(we-V)/(we+V+1e-4)),_=Ce(.08,.35,ee/t)*(D/t)*B;_>et&&(et=_,re=v/r)}let Xe=Ce(.15,.45,et),je=o.take(),P=o.take(),xe=o.take();for(let v=0;v<s;v++)je[v]=Math.min(i[v],l[v],h[v]);Ar(je,A,t,r,1),Bt(je,A,t,r,d);for(let v=0;v<s;v++)P[v]=me[v]+Ue[v];let Ve=0,ze=0,Ze=0;for(let v=0;v<s;v++)Ve+=T[v],ze+=L[v],Ze+=W[v];Ve/=s,ze/=s,Ze/=s;let ot=p(T,d),lt=p(L,d),vt=p(W,d),se=p(T,w),Zt=p(L,w),Gt=p(W,w);for(let v=0;v<s;v++){let ee=Math.hypot(ot[v]-Ve,lt[v]-ze,vt[v]-Ze),D=Math.hypot(ot[v]-se[v],lt[v]-Zt[v],vt[v]-Gt[v]);xe[v]=(ee+1.5*D)*(.4+.6*Q[v]*ie+.4*(1-ie))}let mt=o.take(),Rt=o.take(),qt=o.take(),gt=o.take(),Ht=o.take(),Ut=o.take(),Mt=o.take(),nt=o.take(),wt=o.take(),st=o.take();for(let v=0;v<r;v++)for(let ee=0;ee<t;ee++)st[v*t+ee]=Math.abs(f[Math.min(r-1,v+1)*t+ee]-f[Math.max(0,v-1)*t+ee]);Bt(st,A,t,r,1);for(let v=0;v<r;v++)for(let ee=0;ee<t;ee++){let D=v*t+ee,V=(v+.5)/r,we=R[D],F=Q[D]*ie,ue=ae[D],Z=J[D]+me[D],B=Ce(175,200,we)*(1-Ce(250,275,we))*Ce(.08,.25,F),_=(1-Ce(45,65,we)+Ce(290,330,we))*Ce(.2,.45,F)*Ce(.3,.55,ue),de=(1-Ce(.15,.35,F))*Ce(.45,.7,ue)*Xe,Ee=(1-Ce(.08,.2,ue))*Xe,fe=Xe>.3?1-Ce(re,re+.1,V):1-Ce(.4,.8,V),Pe=1-Ce(.02,.06,Z),z=1-Ce(.03,.09,Z);Rt[D]=Math.max(B*Pe,.7*Ee*(1-Ce(.008,.025,Z)),_*z*.9)*fe,qt[D]=Math.max(Rt[D],de*Pe*fe),mt[D]=v===0?Rt[D]:0,gt[D]=Ce(150,172,we)*(1-Ce(232,250,we))*Ce(.25,.45,F),Mt[D]=Ce(1.3,2.2,(Fe[D]+.004)/(Ie[D]+.004))*Ce(.35,.55,a[D])*(1-Ce(.1,.18,Q[D]*ie))*Ce(.025,.07,Z)*Ce(.025,.045,st[D]);let X=1-Ce(.18,.4,F),j=Ce(.55,.8,ue)*Ce(.05,.12,Z);Ht[D]=Math.max(gt[D],.85*X,.8*j)}Go(mt,Rt,t,r,.995,1),Go(mt,qt,t,r,.8,1);let Ft=0;for(let v=0;v<s;v++)Ft+=mt[v];let At=Ft>.04*s&&Xe>.3;if(At)for(let v=0;v<r;v++)for(let ee=0;ee<t;ee++)gt[v*t+ee]*=Ce(re,re+.05,(v+.5)/r);if(At){let v=o.take(),ee=o.take(),D=o.take();for(let B=0;B<s;B++)v[B]=.299*ot[B]+.587*lt[B]+.114*vt[B];for(let B=0;B<r;B++)for(let _=0;_<t;_++)ee[B*t+_]=a[Math.min(r-1,B+1)*t+_]-a[Math.max(0,B-1)*t+_];let V=new Uint8Array(s);for(let B=1;B<r-1;B++)for(let _=0;_<t;_++){let de=Math.abs(ee[B*t+_]),Ee=de>.03;for(let fe=-3;fe<=3&&Ee;fe++)fe&&B+fe>=0&&B+fe<r&&Math.abs(ee[(B+fe)*t+_])>de&&(Ee=!1);V[B*t+_]=Ee?1:0}let we=(B,_,de,Ee=!0)=>{let fe=ot[_]+lt[_]+vt[_]+.05,Pe=ot[de]+lt[de]+vt[de]+.05,z=Math.abs(ot[_]/fe-ot[de]/Pe)+Math.abs(lt[_]/fe-lt[de]/Pe)+Math.abs(vt[_]/fe-vt[de]/Pe),X=Math.min(Math.abs(R[_]-R[de]),360-Math.abs(R[_]-R[de])),j=Math.max(1-Ce(.1,.25,z),(1-Ce(15,35,X))*Ce(.15,.3,Math.min(Q[_],Q[de]))),Y=Math.max(Ce(2,3,(Ie[_]+.004)/(Fe[_]+.004))*Ce(.015,.04,J[_]+me[_])*Ce(.4,.55,J[_]/(J[_]+me[_]+1e-4)),1-Ce(.12,.25,v[_]));return j*(Ee?Y:1)*(1-Ce(.82*v[de]+.02,1.02*v[de]+.05,v[_]))},F=0,ue=0;for(let B=Math.max(3,Math.round(r*Math.max(.25,re)));B<Math.round(.88*r);B++){let _=0;for(let Ee=0;Ee<t;Ee++)(V[(B-1)*t+Ee]||V[B*t+Ee]||V[(B+1)*t+Ee])&&_++;if(_<.5*t)continue;let de=0;for(let Ee=B+1;Ee<Math.min(r,2*B);Ee++)for(let fe=0;fe<t;fe++)de+=we(B,Ee*t+fe,(2*B-Ee)*t+fe);de>ue&&(ue=de,F=B)}let Z=Ce(.05,.1,ue/s);if(Z>0)for(let B=F+1;B<Math.min(r,2*F);B++)for(let _=0;_<t;_++){let de=B*t+_;nt[de]=we(F,de,(2*F-B)*t+_)*Z,wt[de]=we(F,de,(2*F-B)*t+_,!1)*Z,D[de]=nt[de]}Bt(D,A,t,r,1);for(let B=0;B<s;B++)nt[B]=Math.max(nt[B],D[B]),gt[B]=Math.max(gt[B],nt[B])}let Lt=p(gt,w);for(let v=0;v<s;v++)gt[v]*=Ce(.15,.35,Lt[v]);let _t=p(gt,d);for(let v=0;v<s;v++){gt[v]*=1-.8*Rt[v];let ee=Math.min(Math.abs(R[v]-200),360-Math.abs(R[v]-200));Ut[v]=Ce(.28,.45,Q[v]*ie)*Ce(55,80,ee)*(1-Ce(.3,.6,wt[v]))}let It=p(Ut,d);for(let v=0;v<s;v++)Ut[v]=Math.max(Ut[v]*(1-(1-Ce(.15,.3,It[v]))*Ce(.55,.7,ae[v])*Ce(.5,.65,Q[v])),1-m[v]),Ht[v]=Math.min(Math.max(Ht[v],.9*wt[v]),Math.max(gt[v],Ce(.25,.6,_t[v])))*(1-mt[v])*(1-Ut[v]);Go(gt,Ht,t,r,.97);let be=o.take(Mt),dt=Math.max(2,Math.round(.12*r));for(let v=0;v<t;v++){let ee=0;for(let D=-dt;D<=dt;D++)ee+=Mt[Math.max(0,Math.min(r-1,D))*t+v];for(let D=0;D<r;D++)be[D*t+v]=ee/(2*dt+1),ee+=Mt[Math.min(r-1,D+dt+1)*t+v]-Mt[Math.max(0,D-dt)*t+v]}Bt(be,A,t,r,1);for(let v=0;v<s;v++)Mt[v]=Ce(.2,.45,be[v])*Ce(.2,.5,Mt[v]+.5*be[v])*(1-mt[v]);Qo(mt,f,t,r,Math.max(2,Math.round(.04*u)),.002,o),Qo(gt,f,t,r,Math.max(2,Math.round(.04*u)),.002,o),Qo(Mt,f,t,r,Math.max(2,Math.round(.03*u)),.002,o),Bt(Ut,A,t,r,1);for(let v=0;v<s;v++)mt[v]=Ce(.3,.7,mt[v])*m[v],Mt[v]=Ce(.3,.7,Mt[v])*m[v]*(1-mt[v]),gt[v]=Ce(.3,.7,gt[v])*(1-mt[v])*(1-Mt[v])*(1-Ce(.15,.4,Ut[v]));Ar(mt,A,t,r,2),Ar(gt,A,t,r,2),Ar(Mt,A,t,r,1),Bt(mt,A,t,r,1),Bt(gt,A,t,r,1),Bt(Mt,A,t,r,1);let ct=1/Math.max(.02,ln(xe,.97)),Qe=1/Math.max(.01,ln(P,.9)),at=ln(je,.97),it=ln(je,.1),Et=Ce(.06,.25,at-it),ut=o.take();for(let v=0;v<r;v++)for(let ee=0;ee<t;ee++){let D=v*t+ee,V=(ee+.5)/t,we=(v+.5)/r,F=Math.max(mt[D],gt[D]),ue=J[D]+me[D]+Ue[D],Z=.6*tn(((J[D]+.6*me[D])/(ue+.004)-.25)/.55)+.4*tn((J[D]+me[D])/E),B=Ce(.04,.35,ue/E)*(1-F),_=.55*tn((je[D]-it)/Math.max(.05,at-it))+.25*(1-tn(P[D]*Qe))+.2*tn(2*(W[D]-T[D])+.3)*ie,de=Et*Ce(.12,.35,N[D])*(.4+.6*Xe),Ee=Xe*(we<re?.45:.45+.55*Ce(0,1,(we-re)/Math.max(.15,1-re)))+(1-Xe)*(.5+.4*(we-.5)),fe=J[D]/(J[D]+me[D]+1e-4),Pe=Ce(.2,.7,(J[D]+me[D])/E)*(.35+.65*Xe)*(1-F),z=1-tn(1.5*Math.hypot(1.2*(V-.5),we-.52)),X=tn(xe[D]*ct)*(.55+.45*z),j=.3*B,Y=.25*de,oe=.12+.45*Xe,te=.12*Pe,he=.35*(1-.4*Xe)*(1-F);ut[D]=(j*Z+Y*(1-_)+oe*Ee+te*tn(1.6-1.6*fe)+he*X+.04)/(j+Y+oe+te+he+.08)*(1-.85*mt[D])*(1-.45*gt[D]*(1-Xe))}let Ot=cl(e,t,r);if(Ot.key!=="none")for(let v=0;v<s;v++)ut[v]=.7*Ot.subject[v]+.3*ut[v];return Bt(ut,A,t,r,Math.max(1,Math.round(.03*u))),(function(v,ee,D,V,we,F,ue,Z,B){let _=we*F,de=B.take(),Ee=q=>(Kn(q,de,we,F,ue),q),fe=(q,yt)=>{let zt=B.take();for(let bt=0;bt<_;bt++)zt[bt]=q[bt]*yt[bt];return Ee(zt)},Pe=Ee(B.take(ee)),z=Ee(B.take(D)),X=Ee(B.take(V)),j=Ee(B.take(v)),Y=fe(ee,ee),oe=fe(ee,D),te=fe(ee,V),he=fe(D,D),pe=fe(D,V),Se=fe(V,V),Ge=fe(ee,v),qe=fe(D,v),Ke=fe(V,v),Je=B.take(),rt=B.take(),Le=B.take(),ft=B.take();for(let q=0;q<_;q++){let yt=Ge[q]-Pe[q]*j[q],zt=qe[q]-z[q]*j[q],bt=Ke[q]-X[q]*j[q],_e=Y[q]-Pe[q]*Pe[q]+Z,Tt=oe[q]-Pe[q]*z[q],Xt=te[q]-Pe[q]*X[q],jt=he[q]-z[q]*z[q]+Z,$t=pe[q]-z[q]*X[q],on=Se[q]-X[q]*X[q]+Z,Vn=jt*on-$t*$t,Zn=Xt*$t-Tt*on,Tn=Tt*$t-Xt*jt,ar=_e*on-Xt*Xt,ya=Tt*Xt-_e*$t,to=_e*jt-Tt*Tt,_n=_e*Vn+Tt*Zn+Xt*Tn,$n=Math.abs(_n)>1e-12?1/_n:0;Je[q]=(Vn*yt+Zn*zt+Tn*bt)*$n,rt[q]=(Zn*yt+ar*zt+ya*bt)*$n,Le[q]=(Tn*yt+ya*zt+to*bt)*$n,ft[q]=j[q]-Je[q]*Pe[q]-rt[q]*z[q]-Le[q]*X[q]}Ee(Je),Ee(rt),Ee(Le),Ee(ft);for(let q=0;q<_;q++)v[q]=Je[q]*ee[q]+rt[q]*D[q]+Le[q]*V[q]+ft[q]})(ut,T,L,W,t,r,Math.max(2,Math.round(.07*u)),.004,o),{depth:ut,water:gt,sky:mt,falls:Mt}}function Tr(e,n,t,r,o,s,u){if(n===s&&t===u)return e[o*s+r];let i=Math.max(0,Math.min(n-1,(r+.5)*n/s-.5)),l=Math.max(0,Math.min(t-1,(o+.5)*t/u-.5)),h=Math.min(n-2,Math.floor(i)),f=Math.min(t-2,Math.floor(l)),m=i-h,A=l-f;if(h<0||f<0)return e[Math.round(l)*n+Math.round(i)];let p=f*n+h,d=p+n;return(e[p]*(1-m)+e[p+1]*m)*(1-A)+(e[d]*(1-m)+e[d+1]*m)*A}function Fs(e,n,t,r){let o=new Float32Array(e.length);for(let s=0;s<2;s++){let u=s?o:e,i=s?e:o;for(let l=0;l<t;l++)for(let h=0;h<n;h++){let f=0,m=0;for(let A=-r;A<=r;A++){let p=s?h:h+A,d=s?l+A:l;p<0||d<0||p>=n||d>=t||(f+=u[d*n+p],m++)}i[l*n+h]=f/m}}}function Fn(e){return oi(e).slice()}function oi(e){let n=Ca.get(e);if(n)return n;let t=(function(r){if(!Ls.test(r)&&kr===void 0){let s=Intl.Segmenter;kr=s?new s(void 0,{granularity:"grapheme"}):null}return(kr&&!Ls.test(r)?Array.from(kr.segment(r),s=>s.segment):Array.from(r)).filter(s=>s!==`
`&&s!=="\r"&&s!=="	").slice(0,256)})(e);return Ca.size>=32&&Ca.delete(Ca.keys().next().value),Ca.set(e,t),t}function G0(e){let n=Fn(e).filter(t=>t.trim());return n.length>0&&2*n.filter(ll).length>n.length}function Ya(e={},n=Q0){let t=typeof e.charset=="string"&&Fn(e.charset).length>=2?e.charset:n.charset,r=n.fluid||vn,o=e.fluid===void 0?n.fluid:e.fluid,s=o!==!1&&(()=>{let m=o!==!0&&o?{...r,...o}:r;return{radius:Oe(m.radius,.005,.5,vn.radius),force:Oe(m.force,0,8,vn.force),dissipation:Oe(m.dissipation,.05,20,vn.dissipation),refraction:Oe(m.refraction,0,.5,vn.refraction),glow:Oe(m.glow,0,2,vn.glow),resolution:Math.round(Oe(m.resolution,16,512,vn.resolution)),curl:Oe(m.curl,0,80,vn.curl)}})(),u=I0.includes(e.scene)?e.scene:n.scene,i=!!e.clear&&typeof e.clear=="object"&&("element"in e.clear||"nodeType"in e.clear||"rects"in e.clear),l=e.clear===void 0||i?n.clear:e.clear,h=!!l&&{x:Oe(l.x,-.5,1.5,.25),y:Oe(l.y,-.5,1.5,.3),width:Oe(l.width,0,2,.5),height:Oe(l.height,0,2,.4),feather:Oe(l.feather,.005,1,.12),shape:l.shape==="rect"?"rect":"ellipse",pointer:Oe(l.pointer,0,1,0)};return{charset:t,cellSize:Oe(e.cellSize,1,96,n.cellSize),cellAspect:X0(e.mark,n.mark,t)?Math.max(1,Oe(e.cellAspect,.3,2,n.cellAspect)):Oe(e.cellAspect,.3,2,n.cellAspect),cellFit:e.cellFit==="fill"||e.cellFit==="pixel"?e.cellFit:n.cellFit,font:typeof e.font=="string"&&e.font.trim()?e.font:n.font,fontWeight:Math.round(Oe(e.fontWeight,100,900,n.fontWeight)),glyphScale:Oe(e.glyphScale,.3,1.6,n.glyphScale),mark:fa.includes(e.mark)?e.mark:n.mark,surface:Fr.includes(e.surface)?e.surface:n.surface,dotScale:Oe(e.dotScale,.1,1.4,n.dotScale),markAngle:Oe(e.markAngle,-360,360,n.markAngle),accents:Oe(e.accents,0,.3,n.accents),shuffle:Oe(e.shuffle,0,4,n.shuffle),sample:e.sample==="point"||e.sample==="area"||e.sample==="shape"?e.sample:n.sample,linePitch:Oe(e.linePitch,.2,4,n.linePitch),lineWeight:Oe(e.lineWeight,.2,3,n.lineWeight),sparkle:Oe(e.sparkle,0,.05,n.sparkle),textRepeat:e.textRepeat==="row"||e.textRepeat==="flow"?e.textRepeat:n.textRepeat,glyphOrder:e.glyphOrder==="text"||e.glyphOrder==="tone"||e.glyphOrder==="scatter"?e.glyphOrder:n.glyphOrder,color:e.color==="source"||e.color==="ink"?e.color:n.color,ink:Lr(e.ink,n.ink),highlight:e.highlight==="auto"?"auto":Lr(e.highlight,n.highlight),ramp:j0(e.ramp,n.ramp),background:e.background==="transparent"?"transparent":Lr(e.background,n.background),brightness:Oe(e.brightness,-1,1,n.brightness),contrast:Oe(e.contrast,0,4,n.contrast),gamma:Oe(e.gamma,.2,5,n.gamma),invert:typeof e.invert=="boolean"?e.invert:n.invert,levels:e.levels==="none"||e.levels==="auto"?e.levels:n.levels,blend:e.blend==="auto"||e.blend==="coarse"||e.blend==="on"||e.blend==="off"?e.blend:n.blend,saturation:Oe(e.saturation,0,3,n.saturation),shade:Oe(e.shade,0,1,n.shade),backdrop:Oe(e.backdrop,0,1,n.backdrop),fit:e.fit==="contain"||e.fit==="cover"?e.fit:n.fit,focus:{x:Oe(e.focus?.x,0,1,n.focus.x),y:Oe(e.focus?.y,0,1,n.focus.y)},vignette:Oe(e.vignette,0,1,n.vignette),drift:Oe(e.drift,0,2,n.drift),scene:u,scale:Oe(e.scale,.2,6,n.scale),clear:h,speed:Oe(e.speed,0,5,n.speed),hover:z0.some(m=>m.value===e.hover)?e.hover:n.hover,fluid:s,lantern:{radius:Oe(e.lantern?.radius,.02,.6,n.lantern.radius),strength:Oe(e.lantern?.strength,0,1.5,n.lantern.strength),trail:Oe(e.lantern?.trail,0,3,n.lantern.trail),follow:Oe(e.lantern?.follow,1,60,n.lantern.follow)},trail:{strength:Oe(e.trail?.strength,0,1,n.trail.strength),radius:Oe(e.trail?.radius,.1,1,n.trail.radius)},post:{bloom:Oe(e.post?.bloom,0,2,n.post.bloom),bloomRadius:Oe(e.post?.bloomRadius,.5,8,n.post.bloomRadius),scanlines:Oe(e.post?.scanlines,0,1,n.post.scanlines),grain:Oe(e.post?.grain,0,1,n.post.grain),chroma:Oe(e.post?.chroma,0,1,n.post.chroma),curvature:Oe(e.post?.curvature,0,1,n.post.curvature),vignette:Oe(e.post?.vignette,0,1,n.post.vignette),glitch:Oe(e.post?.glitch,0,1,n.post.glitch),dust:Oe(e.post?.dust,0,1,n.post.dust),tint:typeof e.post?.tint=="string"?e.post.tint.trim():n.post.tint,tintAmount:Oe(e.post?.tintAmount,0,1,n.post.tintAmount),tintBlend:e.post?.tintBlend==="multiply"||e.post?.tintBlend==="screen"||e.post?.tintBlend==="overlay"||e.post?.tintBlend==="color"?e.post.tintBlend:n.post.tintBlend},scope:e.scope===void 0?n.scope:(f=e.scope,f==="subject"||f==="outside"?f:"all"),tap:N0.some(m=>m.value===e.tap)?e.tap:n.tap,depth:typeof e.depth=="boolean"?e.depth:n.depth,maxPixelRatio:Oe(e.maxPixelRatio,.5,4,n.maxPixelRatio),respectReducedMotion:typeof e.respectReducedMotion=="boolean"?e.respectReducedMotion:n.respectReducedMotion};var f}function Ds(e,n,t,r,o,s={x:.5,y:.5}){if(!(e>0&&n>0&&t>0&&r>0))return{scale:[1,1],offset:[0,0]};let u=e/n,i=t/r,l=i>u,h=o==="cover"?l?[u/i,1]:[1,i/u]:l?[1,i/u]:[u/i,1];return{scale:h,offset:o==="cover"?[(1-h[0])*s.x,(1-h[1])*s.y]:[.5*(1-h[0]),.5*(1-h[1])]}}function Ir(e,n,t,r){let o=Math.max(2,Math.round(e*t)),s=Math.max(2,Math.round(o*n)),u=Math.min(16,Math.max(1,r)),i=Math.ceil(r/u);return{width:s,height:o,columns:u,rows:i,atlasWidth:u*s,atlasHeight:i*o}}function Fa(e){let n=e.replace("#",""),t=n.length===3?n.split("").map(o=>o+o).join(""):n,r=Number.parseInt(t,16);return Number.isFinite(r)&&t.length===6?[(r>>16&255)/255,(r>>8&255)/255,(255&r)/255]:[0,0,0]}function Is(e){let n=new Uint32Array(256),t=0;for(let u=0;u+3<e.length;u+=4)e[u+3]<8||(n[Math.round(.2126*e[u]+.7152*e[u+1]+.0722*e[u+2])]++,t++);if(!t)return[0,1];let r=u=>{let i=0;for(let l=0;l<256;l++)if(i+=n[l],i>=t*u)return l/255;return 1},o=r(.02),s=r(.98);return s-o<.08?[0,1]:[o,s]}function q0(e,n,t=24,r=.12,o="ellipse"){return e.width>0&&e.height>0&&{x:(n.left-t-e.left)/e.width,y:(n.top-t-e.top)/e.height,width:(n.width+2*t)/e.width,height:(n.height+2*t)/e.height,feather:r,shape:o}}function K0(){if(qn)return qn;if(typeof document>"u"||globalThis.WebGL2RenderingContext===void 0)return qn="none";try{let e=ri();if(e)return qn=Ns.test(e.renderer)?"software":"gpu";let n=document.createElement("canvas").getContext("webgl2");if(!n)return qn="none";let t=n.getExtension("WEBGL_debug_renderer_info"),r=String(n.getParameter(t?t.UNMASKED_RENDERER_WEBGL:n.RENDERER)??"");return n.getExtension("WEBGL_lose_context")?.loseContext(),qn=Ns.test(r)?"software":"gpu"}catch{return qn="none"}}function Ln(e,n){let t=Hs.get(e);t&&t.length===n.length||Hs.set(e,t=new Float64Array(n.length).fill(NaN));let r=!1;for(let o=0;o<n.length;o++)t[o]!==n[o]&&(r=!0,t[o]=n[o]);return r}function fl(e,n,t,r){let o=Math.min(globalThis.devicePixelRatio||1,e.maxPixelRatio,Math.sqrt(8294400/Math.max(1,n*t)));return r<1&&o>1?Math.max(1,o*r):o}function Nr(e,n,t){let r=Fn(e.charset),o=document.createElement("canvas");o.width=n.atlasWidth,o.height=n.atlasHeight;let s=o.getContext("2d");s.fillStyle="#fff",s.textAlign="center",s.textBaseline="alphabetic";let u=ii(e,n),i=Math.max(1,n.height*e.glyphScale),l=`${e.fontWeight} ${i}px "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", YuGothic, "Noto Sans JP", "Noto Sans CJK JP", Meiryo, sans-serif, ${e.font}`;s.font=u;let h=s.measureText("M"),f=h.actualBoundingBoxAscent||n.height*e.glyphScale*.7,m=h.actualBoundingBoxDescent||0,A=(n.height+f-m)/2;r.forEach((w,S)=>{let a=S%n.columns*n.width+n.width/2,N=Math.floor(S/n.columns)*n.height+A,ne=ll(w);if(s.save(),s.beginPath(),s.rect(a-n.width/2,N-A,n.width,n.height),s.clip(),ne){s.font=l;let J=s.measureText(w),me=Math.max(J.width,(J.actualBoundingBoxLeft||0)+(J.actualBoundingBoxRight||0)),Ue=(J.actualBoundingBoxAscent||.88*i)+(J.actualBoundingBoxDescent||.12*i),Fe=Math.min(1,.94*n.width/Math.max(1,me),.94*n.height/Math.max(1,Ue));s.translate(a,Math.floor(S/n.columns)*n.height+n.height/2),s.scale(Fe,Fe),s.translate(((J.actualBoundingBoxLeft||0)-(J.actualBoundingBoxRight||0))/2,((J.actualBoundingBoxAscent||.88*i)-(J.actualBoundingBoxDescent||.12*i))/2),s.fillText(w,0,0),s.font=u}else{let J=s.measureText(w).width;s.translate(a,N),J>.96*n.width&&s.scale(.96*n.width/J,1),s.fillText(w,0,0)}s.restore()});let p=!0,d=document.fonts;try{p=!d?.check||d.check(u,r.join(""))}catch{}return t&&queueMicrotask(()=>{o.width=o.height=1}),{image:o,final:p}}function hl(e){let n=Fn(e.charset),t=new Uint8Array(16*n.length),r=Ir(60,e.cellAspect,1,n.length);try{let{image:o}=Nr(e,r,!1),s=o,u=s.width,i=s.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,s.width,s.height).data;s.width=s.height=1,n.forEach((l,h)=>{let f=h%r.columns*r.width,m=Math.floor(h/r.columns)*r.height,A=new Float64Array(15),p=new Float64Array(15),d=0;for(let S=0;S<r.height;S++)for(let a=0;a<r.width;a++){let N=i[4*((m+S)*u+f+a)+3]/255,ne=3*Math.min(4,Math.floor(5*S/r.height))+Math.min(2,Math.floor(3*a/r.width));A[ne]+=N,p[ne]++,d+=N}let w=0;for(let S=0;S<15;S++){let a=A[S]/Math.max(1,p[S]);a>w&&(w=a),t[16*h+S]=Math.round(255*a)}t[16*h+15]=Math.round(255*Math.max(w,d/(r.width*r.height)))})}catch{}return t}function dl(e,n={}){if(typeof document>"u"||e.ownerDocument!==document)return!1;let t=e.clientWidth,r=e.clientHeight;if(!t||!r)return!1;let o=ri();if(!o||o.lost)return!1;let{clear:s,source:u,interactionTarget:i,onError:l,label:h,...f}=n,m=Ya(f),A=Ir(m.cellSize,m.cellAspect,fl(m,t,r,o.scale),Fn(m.charset).length),p=ul(m,A);if(o.hasAtlas(p))return!1;try{o.releaseAtlas(o.atlas(p,()=>Nr(m,A,!0),Us),Us)}catch{return!1}return!0}function Hr(e={}){let n=K0();return n==="gpu"||n==="software"&&!!e.allowSoftware}function pl(e,n={}){let t=c=>typeof HTMLElement<"u"&&c instanceof HTMLElement,r=c=>{let y=c.clear;return o(y)?{element:null,rest:{...c,clear:!1}}:t(y)?{element:{element:y},rest:{...c,clear:void 0}}:y&&typeof y=="object"&&t(y.element)?{element:y,rest:{...c,clear:void 0}}:{element:null,rest:c}},o=c=>!!c&&typeof c=="object"&&"rects"in c,s=r(n).element,u=o(n.clear)?n.clear:null,i=Ya(r(n).rest),l=n.onError,h=e.ownerDocument,f=!h||typeof document>"u"||h===document,m=n.context??"auto",A=!f||m==="own"||m==="auto"&&Xo<2&&(()=>{let c=e.clientWidth||0,y=e.clientHeight||0,x=Math.min(globalThis.devicePixelRatio||1,i.maxPixelRatio);return c*y*x*x})()>=921600?e.getContext("webgl2",Sr):null,p=!A&&f?ri():null,d=p?e.getContext("2d",{alpha:!0}):null,w=!(!p||!d),S=w?p.gl:A??e.getContext("webgl2",Sr);if(!S)throw new Error("WebGL2 is not available for the glyph field.");let a=S;w||Xo++;let N=al(a),ne=w?null:a.getContextAttributes(),J=!!ne&&Object.keys(Sr).every(c=>ne[c]===Sr[c]),me=w?null:new rl(a,()=>{jn()&&ht()}),Ue=()=>w?p.frames:me;w&&(c=>{il.add(c)})(e),e.setAttribute("role","img"),e.setAttribute("aria-label",n.label??"ASCII artwork"),e.dataset.renderer="glyph-field";let Fe=!1,Ie=w?null:a.getExtension("KHR_parallel_shader_compile"),E,T,L=null,W=null,R=null,Q=null,ae=null,le=[],ie=[],Me=null,ke=!1,re=null,et=null,Xe=[],je=0,P=0,xe=1,Ve=0,ze=Ir(i.cellSize,i.cellAspect,1,2),Ze=2,ot=0,lt=0,vt=0,se=null,Zt=!1,Gt=null,mt=0,Rt=0,qt=0,gt=null,Ht=0,Ut=0,Mt=0,nt=!0,wt=0,st=[0,1],Ft=-1/0,At=-1/0,Lt=!1,_t=(()=>{let c=typeof navigator>"u"?void 0:navigator;return 1e3/(c&&(c.hardwareConcurrency>0&&c.hardwareConcurrency<=2||c.deviceMemory&&c.deviceMemory<=2||c.connection?.saveData)?30:60)-2})(),It=new Float32Array(16),be=!1,dt=0,ct=0,Qe=!0,at=!1,it=!1,Et=!1,ut=!1,Ot=!0,v=n.effects??[],ee=()=>{return[...Ko(i.hover)?[i0(i.hover)]:[],...Pr(i.tap)?[(c=i.tap,js(`tap-${c}`,r0[c]))]:[],...v].slice(0,4);var c},D=ee(),V=!!n.live,we=[],F={target:null,at:[-1,-1],presence:0,data:new Float32Array(32),vel:[0,0],down:!1,pressed:0,taps:[],tapData:new Float32Array(16)};function ue(c,y,x){if(!D.length||at||ut)return;let b=performance.now(),M=F.taps[F.taps.length-1];M&&b-M.born<60&&Math.abs(M.x-c)+Math.abs(M.y-y)<.02||(F.taps=[...F.taps,{x:c,y,born:b,strength:x}].slice(-4),ht())}let Z=null,B=null,_=1/60,de=0,Ee=0,fe=[],Pe=new Float32Array(16),z=()=>{if(!s)return;let{element:c,padding:y=32,feather:x=.16,shape:b="rect",pointer:M=0}=s,C=q0(e.getBoundingClientRect(),c.getBoundingClientRect(),y,x,b),g=C&&M>0?{...C,pointer:Math.min(1,Math.max(0,M))}:C,k=i.clear;JSON.stringify(k)!==JSON.stringify(g)&&(i={...i,clear:g},Qe=!0)},X=null,j=new Uint8Array(0),Y=0,oe=0,te=!1,he=null,pe=new Float64Array(0),Se=!0,Ge=()=>{if(!u)return void(te&&(te=!1,Qe=!0));let c=u.rects,y=typeof c=="function"?c():c;if(y===he&&!Se)return;he=y;let x=e.getBoundingClientRect(),[b,M]=(function(k,O,ye=256){let $=Math.min(.16666666666666666,ye/Math.max(1,k,O));return[Math.max(2,Math.round(k*$)),Math.max(2,Math.round(O*$))]})(x.width,x.height),C=new Float64Array(4*y.length+6);C[0]=x.left,C[1]=x.top,C[2]=x.width,C[3]=x.height,C[4]=u.padding??8,C[5]=u.softness??28,y.forEach((k,O)=>{C[6+4*O]=k.left,C[7+4*O]=k.top,C[8+4*O]=k.width,C[9+4*O]=k.height});let g=!Se&&C.length===pe.length&&C.every((k,O)=>k===pe[O]);Se=!1,g&&te||(pe=C,j=(function(k,O,ye,$,I=8,K=28,G=new Uint8Array(ye*$)){let Re=ye*$;if(G.length!==Re&&(G=new Uint8Array(Re)),G.fill(0),!(O.width>0&&O.height>0&&k.length))return G;let Ne=ye/O.width,ge=$/O.height,tt=Math.max(0,Math.round(K/2.56*Ne)),H=I+.5*K;for(let ce of k){if(!(ce.width>0&&ce.height>0))continue;let Be=Math.max(0,Math.round((ce.left-H-O.left)*Ne)),Ye=Math.min(ye,Math.round((ce.left+ce.width+H-O.left)*Ne)),De=Math.max(0,Math.round((ce.top-H-O.top)*ge)),Te=Math.min($,Math.round((ce.top+ce.height+H-O.top)*ge));for(let $e=De;$e<Te;$e++)G.fill(255,($-1-$e)*ye+Be,($-1-$e)*ye+Math.max(Be,Ye))}if(!tt)return G;let ve=new Float32Array(Math.max(ye,$)),U=new Float32Array(Math.max(ye,$)+1),Ae=(ce,Be,Ye)=>{for(let De=0;De<3;De++){for(let Te=0;Te<ce;Te++)ve[Te]=G[Ye+Te*Be];U[0]=0;for(let Te=0;Te<ce;Te++)U[Te+1]=U[Te]+ve[Te];for(let Te=0;Te<ce;Te++){let $e=Math.max(0,Te-tt),xt=Math.min(ce,Te+tt+1);G[Ye+Te*Be]=Math.round((U[xt]-U[$e])/(xt-$e))}}};for(let ce=0;ce<$;ce++)Ae(ye,1,ce*ye);for(let ce=0;ce<ye;ce++)Ae($,ye,ce);return G})(y,x,b,M,C[4],C[5],j),it||(X??(X=nn(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,X),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),b!==Y||M!==oe?a.texImage2D(a.TEXTURE_2D,0,a.R8,b,M,0,a.RED,a.UNSIGNED_BYTE,j):a.texSubImage2D(a.TEXTURE_2D,0,0,0,b,M,a.RED,a.UNSIGNED_BYTE,j),a.pixelStorei(a.UNPACK_ALIGNMENT,4),Y=b,oe=M,te=!0,Qe=!0))},qe=()=>{s&&z(),Qe=!0,ht()},Ke=!1,Je=()=>{let c=(!!s||!!u&&typeof u.rects=="function")&&typeof window<"u"&&typeof window.addEventListener=="function";c!==Ke&&(Ke=c,c?window.addEventListener("scroll",qe,{passive:!0,capture:!0}):window.removeEventListener("scroll",qe,{capture:!0}))},rt=c=>c==="lantern"||c==="loupe"||c==="reveal",Le={target:null,at:null,strength:0,trail:[]},ft=new Float32Array(36),q=null,yt=null,zt=!1,bt=()=>{if(!je||!P)return null;let c=je/P,y=Math.round(c>=1?128:128*c),x=Math.round(c>=1?128/c:128);return q&&q.width===y&&q.height===x||(q=new S0(y,x),yt||(yt=nn(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,yt),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,y,x,0,a.RGBA,a.UNSIGNED_BYTE,q.pixels),zt=!0),q},_e=null,Tt=null,Xt=new Uint8Array(0),jt=!1,$t=null,on=null,Vn=-1,Zn=[-.5,-.8],Tn=[0,0],ar=()=>{if(_e&&se)try{if(on??(on=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!on)return;let c=se instanceof HTMLVideoElement,y=c?_e.cols>>1:_e.cols,x=c?_e.rows>>1:_e.rows,b=on.canvas;b.width!==y||b.height!==x?(b.width=y,b.height=x):on.clearRect(0,0,y,x);let M=mt||1,C=Rt||1;on.drawImage(se,Yt.offset[0]*M,Yt.offset[1]*C,Yt.scale[0]*M,Yt.scale[1]*C,0,0,y,x),$t=(function(g,k,O,ye,$=g){let I=k*O,K=ye?.length===I*Ba?ye:new Float32Array(I*Ba);if(!I)return K;let G=Math.min(k,O),Re=new Float32Array(I),Ne=new Float32Array(I),ge=new Float32Array(I),tt=new Float32Array(I),H=new Float32Array(I),ve=new Float32Array(I);for(let We=0;We<I;We++){let pt=g[4*We+3]/255;Re[We]=(.299*g[4*We]+.587*g[4*We+1]+.114*g[4*We+2])/255*pt}Ne.set(Re),Bt(Ne,ve,k,O,Math.max(1,Math.round(.012*G))),ge.set(Re),Bt(ge,ve,k,O,Math.max(1,Math.round(.03*G)));for(let We=0;We<I;We++){tt[We]=Math.abs(Re[We]-Ne[We]);let pt=Math.max(0,Re[We]-.55)/.45;H[We]=pt*pt}Bt(tt,ve,k,O,Math.max(1,Math.round(.02*G)));let U=1/Math.max(.02,ln(tt,.95));Bt(H,ve,k,O,Math.max(1,Math.round(.05*G)));let Ae=1/Math.max(.03,ln(H,.98)),ce=Math.max(1,Math.ceil(Math.sqrt(I/12e3))),Be=Math.max(1,Math.floor(k/ce)),Ye=Math.max(1,Math.floor(O/ce)),De=Be*Ye,Te=g,$e=$;if(ce>1){let We=new Uint8ClampedArray(4*De),pt=$===g?We:new Uint8ClampedArray(4*De);for(let Kt=0;Kt<Ye;Kt++)for(let Nt=0;Nt<Be;Nt++){let sn=[0,0,0,0,0,0,0];for(let en=Kt*ce;en<(Kt+1)*ce;en++)for(let Do=Nt*ce;Do<(Nt+1)*ce;Do++){let cs=4*(en*k+Do);for(let mn=0;mn<4;mn++)sn[mn]+=g[cs+mn];if(pt!==We)for(let mn=0;mn<3;mn++)sn[4+mn]+=$[cs+mn]}let cn=4*(Kt*Be+Nt),ls=ce*ce;for(let en=0;en<4;en++)We[cn+en]=sn[en]/ls;if(pt!==We){for(let en=0;en<3;en++)pt[cn+en]=sn[4+en]/ls;pt[cn+3]=We[cn+3]}}Te=We,$e=pt}Er?.n!==De&&(Er=new F0(De)),Er.reset();let{depth:xt,water:kt,sky:Pt,falls:Dt}=L0(Te,$e,Be,Ye,Er),an=ln(xt,.03),aa=ln(xt,.97),Lo=Math.max(.05,aa-an),ra=0,oa=0,pn=0,vr=new Float32Array(I);for(let We=0;We<O;We++)for(let pt=0;pt<k;pt++){let Kt=We*k+pt,Nt=Kt*Ba,sn=tn((Tr(xt,Be,Ye,pt,We,k,O)-an)/Lo);K[Nt+1]=sn,K[Nt+8]=tn(Tr(kt,Be,Ye,pt,We,k,O)),K[Nt+9]=tn(Tr(Pt,Be,Ye,pt,We,k,O)),K[Nt+10]=tn(Tr(Dt,Be,Ye,pt,We,k,O));let cn=sn*sn*sn*(.25+Re[Kt]);ra+=(pt+.5)/k*cn,oa+=(We+.5)/O*cn,pn+=cn,vr[Kt]=Math.hypot(ge[We*k+Math.min(k-1,pt+1)]-ge[We*k+Math.max(0,pt-1)],ge[Math.min(O-1,We+1)*k+pt]-ge[Math.max(0,We-1)*k+pt])}ra=pn>0?Math.max(.3,Math.min(.7,ra/pn)):.5,oa=pn>0?Math.max(.3,Math.min(.7,oa/pn)):.5;let Sa=1/Math.max(.004,ln(vr,.97));for(let We=0;We<O;We++)for(let pt=0;pt<k;pt++){let Kt=We*k+pt,Nt=Kt*Ba,sn=(ge[We*k+Math.min(k-1,pt+1)]-ge[We*k+Math.max(0,pt-1)])*Sa,cn=(ge[Math.min(O-1,We+1)*k+pt]-ge[Math.max(0,We-1)*k+pt])*Sa;K[Nt]=ge[Kt],K[Nt+2]=Math.min(1,H[Kt]*Ae),K[Nt+3]=Math.min(1,tt[Kt]*U),K[Nt+4]=Math.max(-1,Math.min(1,-sn)),K[Nt+5]=Math.max(-1,Math.min(1,-cn)),K[Nt+6]=ra,K[Nt+7]=oa}return K})(on.getImageData(0,0,y,x).data,y,x,$t),Tn[0]=y,Tn[1]=x,(function(g,k,O=[-.5,-.8],ye=g.cols,$=g.rows){let{cols:I,rows:K,speed:G,damp:Re,wall:Ne}=g,ge=Ba;if(k.length!==ye*$*ge)return O;let tt=0,H=0,ve=0;for(let U=0,Ae=0;U<K;U++){let ce=Math.min($-1,U*$/K|0);for(let Be=0;Be<I;Be++,Ae++){let Ye=Math.min(ye-1,Be*ye/I|0),De=(ce*ye+Ye)*ge,Te=k[De+3],$e=k[De+8],xt=k[De+9],kt=k[De+2],Pt=k[De+1],Dt=Ye<ye-1?ge:0,an=Ye>0?-ge:0,aa=ce<$-1?ye*ge:0,Lo=ce>0?-ye*ge:0,ra=Math.hypot(k[De+1+Dt]-k[De+1+an],k[De+1+aa]-k[De+1+Lo]),oa=Math.hypot(k[De+4],k[De+5]),pn=Math.max($e,.9*xt),vr=1-la(.2,.8,Te),Sa=Math.max(.12,Math.max(pn,.2+.65*vr)*(1-.45*la(.55,.95,Pt)*(1-$e)));G[Ae]=Sa*Sa;let We=Math.max(0,1-pn);Re[Ae]=.9*$e+1.6*xt*(1-$e)+We*(1.4+6.5*la(.25,.9,Te)),Ne[Ae]=Math.min(.4,.35*la(.12,.35,ra)*(1-.6*$e)+.1*la(.6,1,oa)*(1-pn)),tt+=(Be/(I-1)-.5)*kt,H+=(U/(K-1)-.5)*kt,ve+=kt}}if(Fs(G,I,K,2),Fs(Re,I,K,1),ve>.5){let U=Math.hypot(tt,H);U/ve>.02&&(O[0]=tt/U,O[1]=H/U)}})(_e,$t,Zn,y,x)}catch{}},ya=(c,y,x)=>{if(!je||!P)return;let b=je/P,M=Math.round(b>=1?128:128*b),C=Math.round(b>=1?128/b:128);_e&&_e.cols===M&&_e.rows===C||(_e=new D0(M,C),$t=null,Xt=new Uint8Array(M*C*4),Tt??(Tt=nn(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,Tt),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,M,C,0,a.RGBA,a.UNSIGNED_BYTE,null)),_e.base=1.1*Math.min(M,C),_e.mass=0,_e.calm=7,_e.fade=1.6,ar(),Vn=Mt,_e.drop(c*(M-1),y*(C-1),x,2.2),ht()},to=c=>{if(!_e?.live||!Tt)return!!jt&&(jt=!1,!0);se instanceof HTMLVideoElement&&Vn!==Mt&&(ar(),Vn=Mt),_e.step(c,.45+.55*Math.exp(-_e.age/.7));let y=Math.min(1,Math.exp(-(_e.age-.9)/.5));return y<.02?(_e.clear(),jt=!1,!0):((function(x,b,M,C,g=1,k=x.cols,O=x.rows){let{cols:ye,rows:$,h:I,trace:K}=x,G=g/Math.max(.01,x.front),Re=M[0],Ne=M[1],ge=b.length===k*O*11;for(let tt=0,H=0;tt<$;tt++){let ve=Math.min(O-1,tt*O/$|0);for(let U=0;U<ye;U++,H++){let Ae=I[H]*G,ce=11*(ve*k+Math.min(k-1,U*k/ye|0)),Be=ge?b[ce+9]:0,Ye=ge?Math.max(b[ce+8],.75*(1-la(.1,.45,b[ce+3]))*(1-Be)):0,De=Math.max(0,1-Math.max(Ye,Be)),Te=.5*(I[U<ye-1?H+1:H]-I[U>0?H-1:H])*G,$e=.5*(I[tt<$-1?H+ye:H]-I[tt>0?H-ye:H])*G,xt=(6*-Te+(ge?.35*b[ce+4]:0))*Re+(6*-$e+(ge?.35*b[ce+5]:0))*Ne,kt=Math.max(-1,Math.min(1,xt)),Pt=Ae>0?Ae:.45*Ae,Dt=Ye*(.8*Pt+.4*kt*Math.min(1,4*Math.abs(Ae)))+Be*(.3*Math.min(1,K[H]*G)+.15*Pt)+De*(.55*Pt+.25*kt*Math.min(1,4*Math.abs(Ae))),an=Ye*Math.max(0,kt)**3*Math.min(1,3*Math.max(0,Ae))*.9+De*Math.max(0,kt)**4*Math.min(1,3*Math.max(0,Ae))*.25;Dt=Math.max(-1,Math.min(1,Dt));let aa=Math.round(32767*Dt+32768);C[4*H]=aa>>>8,C[4*H+1]=255&aa,C[4*H+2]=Math.round(255*Math.min(1,an)),C[4*H+3]=255}}})(_e,$t??new Float32Array(0),Zn,Xt,y,Tn[0],Tn[1]),a.bindTexture(a.TEXTURE_2D,Tt),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texSubImage2D(a.TEXTURE_2D,0,0,0,_e.cols,_e.rows,a.RGBA,a.UNSIGNED_BYTE,Xt),jt=!0,!0)},_n=0,$n=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null,Ri=!!$n?.matches,kn=()=>i.respectReducedMotion&&Ri,no,jl=new Promise(c=>{no=c}),fn=!0,ea=c=>l?.(c instanceof Error?c:new Error(String(c))),Pi=(c,y)=>{let x=a.createShader(c);return Xe.push(x),a.shaderSource(x,y),a.compileShader(x),x},Ma=c=>{if(w)return p.program(c);et??(et=Pi(a.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`));let y=a.createProgram(),x=Pi(a.FRAGMENT_SHADER,c);return a.attachShader(y,et),a.attachShader(y,x),a.linkProgram(y),{program:y,locations:null,fragment:x}},rr=(c,y=!1)=>{if(c.locations)return!0;if(w)return p.linked(c,y);let{program:x,fragment:b}=c;if(!y&&Ie&&!a.getProgramParameter(x,Ie.COMPLETION_STATUS_KHR))return!1;if(!a.getProgramParameter(x,a.LINK_STATUS)){if(a.isContextLost())return!1;throw new Error(a.getShaderInfoLog(b)||a.getProgramInfoLog(x)||"Glyph field program failed to link.")}let M={};for(let C=a.getProgramParameter(x,a.ACTIVE_UNIFORMS)-1;C>=0;C--){let g=a.getActiveUniform(x,C).name.replace(/\[0\]$/,"");M[g]=a.getUniformLocation(x,g)}return c.locations=M,!0},ao=(c=!1)=>{if(!L||!W)return!1;try{if(!rr(L,c))return!1}catch(y){if(!D.length)throw y;let x=D.map(b=>b.name).join(", ");return bo([]),sr(),ea(new Error(`Field effects (${x}) did not compile, so the field draws without them. ${y instanceof Error?y.message:String(y)}`)),!1}return rr(W,c)},nn=c=>{let y=a.createTexture();return a.bindTexture(a.TEXTURE_2D,y),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,c===a.LINEAR_MIPMAP_LINEAR?a.LINEAR:c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),y},ro=()=>{ae&&(a.deleteTexture(ae.ink),a.deleteTexture(ae.under),a.deleteFramebuffer(ae.buffer),ae.glow&&a.deleteTexture(ae.glow),ae=null)},Bi=()=>(function(c,y,x,b,M,C,g){if(c!=="fill"||!(M>0&&C>0))return[g.width,g.height];let k=y*b,O=k*x;return[M/Math.max(1,Math.floor(M/O+1e-6)),C/Math.max(1,Math.floor(C/k+1e-6))]})(i.cellFit,i.cellSize,i.cellAspect,xe,je,P,ze),oo=()=>!!i.fluid&&La(i)==="fluid",io=()=>{Me?.release(),ke=!1,le.forEach(c=>a.deleteTexture(c)),ie.forEach(c=>a.deleteFramebuffer(c)),le=[],ie=[]};function Ci(){R&&!w&&a.deleteProgram(R.program),R=Ma((c=>`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPrevious;
uniform vec2 uSize;
uniform float uAspect, uDt, uDecay, uEnergyDecay, uRadius, uSplat;
uniform vec2 uFrom, uTo, uForce;
out vec4 outColor;
${Gs(c)}
float segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 uv=gl_FragCoord.xy/uSize;
  vec4 here=decodeFluid(texture(uPrevious,uv));
  vec4 state=decodeFluid(texture(uPrevious,uv-uDt*here.xy*vec2(1./uAspect,1.)));
  state.xy*=exp(-uDt*uDecay);
  state.z*=exp(-uDt*uEnergyDecay);
  if(uSplat>.5){
    vec2 scale=vec2(uAspect,1.);
    float d=segment(uv*scale,uFrom*scale,uTo*scale);
    float g=exp(-d*d/(uRadius*uRadius));
    state.xy+=uForce*g;
    state.z=min(1.,state.z+g*min(1.,length(uForce)*.5+.08));
  }
  float speed=length(state.xy);
  if(speed>5.)state.xy*=5./speed;
  outColor=encodeFluid(state);
}`)(Fe)),w?Me?.release():Me?.dispose(),Me=Fe?null:(function(c,y,x){let b={splat:y(c0),curl:y(u0),vorticity:y(f0),divergence:y(h0),fade:y(d0),pressure:y(p0),gradient:y(m0),advect:y(g0)},M=Object.values(b),C=0,g=0,k=[],O=[],ye=null,$=null,I=H=>{let ve=c.createTexture();c.bindTexture(c.TEXTURE_2D,ve),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,H),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,H),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.texImage2D(c.TEXTURE_2D,0,c.RGBA16F,C,g,0,c.RGBA,c.HALF_FLOAT,null);let U=c.createFramebuffer();return c.bindFramebuffer(c.FRAMEBUFFER,U),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,ve,0),c.checkFramebufferStatus(c.FRAMEBUFFER)!==c.FRAMEBUFFER_COMPLETE?(c.deleteFramebuffer(U),c.deleteTexture(ve),null):(c.viewport(0,0,C,g),c.clearColor(0,0,0,1),c.clear(c.COLOR_BUFFER_BIT),{texture:ve,buffer:U})},K=H=>{H&&(c.deleteTexture(H.texture),c.deleteFramebuffer(H.buffer))},G=()=>{[...k,...O,ye,$].forEach(K),k=[],O=[],ye=$=null},Re=(H,ve)=>{let U=H.locations;return c.useProgram(H.program),c.bindFramebuffer(c.FRAMEBUFFER,ve.buffer),c.uniform2f(U.uTexel,1/C,1/g),U},Ne=(H,ve,U,Ae)=>{c.activeTexture(c.TEXTURE0+U),c.bindTexture(c.TEXTURE_2D,Ae),c.uniform1i(H[ve],U)},ge=()=>c.drawArrays(c.TRIANGLES,0,3),tt=H=>{let ve=H[0];H[0]=H[1],H[1]=ve};return{resize(H,ve){G(),C=H,g=ve;let U=[I(c.LINEAR),I(c.LINEAR),I(c.NEAREST),I(c.NEAREST),I(c.NEAREST),I(c.NEAREST)];return c.bindFramebuffer(c.FRAMEBUFFER,null),U.some(Ae=>!Ae)?(U.forEach(K),!1):(k=[U[0],U[1]],O=[U[2],U[3]],ye=U[4],$=U[5],!0)},ready:()=>M.every(x),step(H,ve){if(!k.length||!ye||!$)return;let U;c.viewport(0,0,C,g),H&&(U=Re(b.splat,k[1]),Ne(U,"uVelocity",0,k[0].texture),c.uniform2f(U.uFrom,H.from[0],H.from[1]),c.uniform2f(U.uTo,H.to[0],H.to[1]),c.uniform2f(U.uForce,H.force[0],H.force[1]),c.uniform1f(U.uAspect,ve.aspect),c.uniform1f(U.uRadius,ve.radius),ge(),tt(k)),ve.curl>0&&(U=Re(b.curl,$),Ne(U,"uVelocity",0,k[0].texture),ge(),U=Re(b.vorticity,k[1]),Ne(U,"uVelocity",0,k[0].texture),Ne(U,"uCurl",1,$.texture),c.uniform1f(U.uStrength,ve.curl),c.uniform1f(U.uDt,ve.dt),ge(),tt(k)),U=Re(b.divergence,ye),Ne(U,"uVelocity",0,k[0].texture),ge(),U=Re(b.fade,O[1]),Ne(U,"uSource",0,O[0].texture),c.uniform1f(U.uAmount,.8),ge(),tt(O);for(let Ae=0;Ae<20;Ae++)U=Re(b.pressure,O[1]),Ne(U,"uPressure",0,O[0].texture),Ne(U,"uDivergence",1,ye.texture),ge(),tt(O);U=Re(b.gradient,k[1]),Ne(U,"uPressure",0,O[0].texture),Ne(U,"uVelocity",1,k[0].texture),ge(),tt(k),U=Re(b.advect,k[1]),Ne(U,"uVelocity",0,k[0].texture),c.uniform1f(U.uDt,ve.dt),c.uniform1f(U.uDissipation,ve.dissipation),ge(),tt(k),c.bindFramebuffer(c.FRAMEBUFFER,null)},get velocity(){return k[0]?.texture??null},get size(){return[C,g]},release:G,dispose(){G(),M.forEach(({program:H})=>c.deleteProgram(H))}}})(a,Ma,c=>rr(c))}let Fi=()=>{io();let c=i.fluid;if(!(c&&oo()&&je&&P))return;R||Ci();let y=c.resolution,x=je/P;if(ot=x>=1?y:Math.max(8,Math.round(y*x)),lt=x>=1?Math.max(8,Math.round(y/x)):y,ke=!!Me&&Me.resize(ot,lt),ke)return void(vt=0);let b=()=>{io();for(let M=0;M<2;M++){let C=nn(a.LINEAR);a.texImage2D(a.TEXTURE_2D,0,Fe?a.RGBA8:a.RGBA16F,ot,lt,0,a.RGBA,Fe?a.UNSIGNED_BYTE:a.HALF_FLOAT,null);let g=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,g),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,C,0),le.push(C),ie.push(g)}return a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE};if(!b()){if(Fe)throw new Error("The glyph field could not allocate its fluid buffers.");Fe=!0,sr(),Ci(),b()}for(let M of ie)a.bindFramebuffer(a.FRAMEBUFFER,M),a.viewport(0,0,ot,lt),a.clearColor(Fe?.5:0,Fe?.5:0,0,1),a.clear(a.COLOR_BUFFER_BIT);a.bindFramebuffer(a.FRAMEBUFFER,null),vt=0},or=-1,ba=!1,ir=-1,so=c=>c.post.bloom>0||c.post.scanlines>0||c.post.grain>0||c.post.chroma>0||c.post.curvature>0||c.post.vignette>0||c.post.glitch>0||c.post.dust>0||c.post.tintAmount>0&&!!c.post.tint;function sr(){L&&!w&&a.deleteProgram(L.program),W&&!w&&a.deleteProgram(W.program),ro(),L=Ma(Xs(Fe,D)),or=fa.indexOf(i.mark),ba=so(i),ir=Fr.indexOf(i.surface),W=Ma(Yo(or,ba,ir)),(w?p.canCompileInParallel:Ie)||ao(!0)}let Li=()=>ii(i,ze),lo=()=>{Qe=!0,ht()},co=()=>ul(i,ze),uo=()=>{if(Ze=Fn(i.charset).length,ze=Ir(i.cellSize,i.cellAspect,xe,Ze),Ve=xe,w){let x=co();if(Q?.key!==x){let b=Q;Q=p.atlas(x,fo,lo),p.releaseAtlas(b,lo),E=Q.texture}return void(Qe=!0)}let{image:y}=fo();a.bindTexture(a.TEXTURE_2D,E),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,y),typeof y.getContext=="function"&&(y.width=y.height=1),Qe=!0};function fo(){return Qa.atlas(i,ze,w)}let Di=typeof document>"u"?void 0:document.fonts,ho=()=>{if(!Di?.load)return;let c=Li();Di.load(c,Fn(i.charset).join("")).then(()=>{if(!at&&!it&&Li()===c){if(ur++,!w)return uo(),void ht();Q&&!Q.final&&Q.key===co()&&p.paintAtlas(Q,fo)}},()=>{})},Ii=c=>c.trim().replace(/^["']|["']$/g,"").toLowerCase(),po=()=>{if(st=[0,1],hr=!1,se&&i.levels!=="none")try{let c=document.createElement("canvas");c.width=c.height=64;let y=c.getContext("2d",{willReadFrequently:!0});se===gt&&(y.imageSmoothingQuality="medium"),y.drawImage(se,0,0,64,64),st=Is(y.getImageData(0,0,64,64).data)}catch{st=[0,1]}},Nn=null,Sn=null,ta=!1,Rn=-1/0,lr=new Uint8Array(0),Hn=null,Un=null,na=!1,cr=null,On=new Uint8Array(0),Qn=null,zi=-1/0,mo=()=>i.depth||i.tap==="depth"||D.some(c=>c.depth),go=()=>{if(!se||!mo())return na=!1,void(cr=null);if(na&&cr===se&&!(se instanceof HTMLVideoElement)&&!V)return;let c=mt||1,y=Rt||1,x=Math.max(16,Math.round(c>=y?64:64*c/y)),b=Math.max(16,Math.round(y>=c?64:64*y/c));try{if(Qn??(Qn=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!Qn)return;let M=Qn.canvas;M.width!==x||M.height!==b?(M.width=x,M.height=b):Qn.clearRect(0,0,x,b),Qn.drawImage(se,0,0,x,b);let C=Cs(Qn.getImageData(0,0,x,b).data,x,b);On.length!==x*b*4&&(On=new Uint8Array(x*b*4));for(let g=0;g<x*b;g++){let k=4*g;On[k]=Math.max(0,Math.min(255,Math.round(255*C.depth[g]))),On[k+1]=Math.max(0,Math.min(255,Math.round(255*(.5*C.normalX[g]+.5)))),On[k+2]=Math.max(0,Math.min(255,Math.round(255*(.5*C.normalY[g]+.5)))),On[k+3]=Math.max(0,Math.min(255,Math.round(255*C.subjectMask[g])))}Un??(Un=nn(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,Un),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,x,b,0,a.RGBA,a.UNSIGNED_BYTE,On),na=!0,cr=se}catch{na=!1}},vo=()=>{if(ta=!1,Aa=!1,!se||i.scope==="all")return;let c=mt||1,y=Rt||1,x=Math.max(8,Math.round(c>=y?96:96*c/y)),b=Math.max(8,Math.round(y>=c?96:96*y/c));try{if(Hn??(Hn=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!Hn)return;let M=Hn.canvas;M.width!==x||M.height!==b?(M.width=x,M.height=b):Hn.clearRect(0,0,x,b),Hn.drawImage(se,0,0,x,b),Ni(Hn.getImageData(0,0,x,b).data,x,b)}catch{return}},Ni=(c,y,x)=>{if(ta=!1,Aa=!1,se&&i.scope!=="all"){if(Sn=cl(c,y,x,null,Sn),Sn.key==="none"&&y>=24&&x>=24){let b=Cs(c instanceof Uint8ClampedArray?c:Uint8ClampedArray.from(c),y,x);Sn.subject.set(b.subjectMask),Sn.depth.set(b.depth),Sn.key="ground"}if(Sn.key!=="none"){lr.length!==y*x*4&&(lr=new Uint8Array(y*x*4));for(let b=0;b<y*x;b++)lr[4*b+3]=Math.round(255*Sn.subject[b]);Nn??(Nn=nn(a.LINEAR)),a.bindTexture(a.TEXTURE_2D,Nn),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,y,x,0,a.RGBA,a.UNSIGNED_BYTE,lr),ta=!0}}},hn,Pn=null,xo="",ur=0,Gn=null,wo="",Hi=null,Ui=null,Oi=-1,Bn=!1,Xn=null,Ea={levels:!1,scope:!1},fr=0,yo=-1/0,hr=!1,Aa=!1,Qi=null,Gi=0,Xi=0,Ta=()=>{if(!se)return;let c=performance.now(),y=se instanceof HTMLVideoElement||V;y&&hn===void 0&&(hn=(function(g){if(!g.getExtension("EXT_color_buffer_float")||!g.getExtension("EXT_float_blend"))return null;let k=(Be,Ye=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`)=>{let De=(Pt,Dt)=>{let an=g.createShader(Pt);return g.shaderSource(an,Dt),g.compileShader(an),an},Te=g.createProgram(),$e=De(g.VERTEX_SHADER,Ye),xt=De(g.FRAGMENT_SHADER,Be);if(g.attachShader(Te,$e),g.attachShader(Te,xt),g.linkProgram(Te),g.deleteShader($e),g.deleteShader(xt),!g.getProgramParameter(Te,g.LINK_STATUS))return g.deleteProgram(Te),null;let kt=new Map;return{program:Te,at:Pt=>(kt.has(Pt)||kt.set(Pt,g.getUniformLocation(Te,Pt)),kt.get(Pt))}},O=zo.get(g);O||zo.set(g,O=new Map);let ye=O,$=(Be,Ye)=>{let De=ye.get(Be);if(De)return De;let Te=Ye();if(!Te)throw new Error("The glyph field could not build its GPU measure.");return ye.set(Be,Te),Te},I=[],K=(Be,Ye,De,Te)=>{let $e=g.createTexture(),xt=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,$e);for(let[Pt,Dt]of[[g.TEXTURE_MIN_FILTER,Te],[g.TEXTURE_MAG_FILTER,Te],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,Pt,Dt);let kt={texture:$e,buffer:xt,width:0,height:0,format:Be,type:Ye,base:De};return I.push(kt),kt},G=(Be,Ye,De)=>{let Te=Be;Be.width===Ye&&Be.height===De||(Be.width=Ye,Be.height=De,g.bindTexture(g.TEXTURE_2D,Be.texture),g.texImage2D(g.TEXTURE_2D,0,Te.format,Ye,De,0,Te.base,Te.type,null),g.bindFramebuffer(g.FRAMEBUFFER,Be.buffer),g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,Be.texture,0))},Re=null,Ne=null,ge=null,tt=null,H=null,ve=null,U=g.createVertexArray(),Ae=(Be,Ye)=>{g.bindFramebuffer(g.FRAMEBUFFER,Ye.buffer),g.viewport(0,0,Ye.width,Ye.height),g.useProgram(Be.program)},ce=(Be,Ye,De)=>{g.activeTexture(g.TEXTURE11),g.bindTexture(g.TEXTURE_2D,Be),g.uniform1i(Ye.at(De),11)};return{get levels(){return Ne?.texture??null},get scope(){return ve?.texture??null},measureLevels(Be,Ye,De){let Te=Io(Ye,De,128),$e=$("histogram",()=>k(`#version 300 es
precision highp float;
out vec4 o;
void main(){ o=vec4(1.); }`,`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uSource;
uniform int uLevel, uWidth;
void main(){
  vec4 c=texelFetch(uSource,ivec2(gl_VertexID%uWidth,gl_VertexID/uWidth),uLevel);
  float bin=floor(dot(c.rgb,vec3(.2126,.7152,.0722))*255.+.5);
  gl_Position=c.a*255.<8.?vec4(2.,2.,0.,1.):vec4((bin+.5)/128.-1.,0.,0.,1.);
  gl_PointSize=1.;
}`)),xt=$("levels",()=>k(`#version 300 es
precision highp float;
uniform sampler2D uHistogram;
out vec4 o;
void main(){
  float count=0.;
  for(int v=0;v<256;v++)count+=texelFetch(uHistogram,ivec2(v,0),0).r;
  if(count<.5){o=vec4(0.,1.,0.,1.);return;}
  float low=1.,high=1.,seen=0.;bool lowFound=false;
  for(int v=0;v<256;v++){
    seen+=texelFetch(uHistogram,ivec2(v,0),0).r;
    if(!lowFound&&seen>=count*.02){low=float(v)/255.;lowFound=true;}
    if(seen>=count*.98){high=float(v)/255.;break;}
  }
  o=high-low<.08?vec4(0.,1.,0.,1.):vec4(low,high,0.,1.);
}`));Re??(Re=K(g.R32F,g.FLOAT,g.RED,g.NEAREST)),Ne??(Ne=K(g.RGBA32F,g.FLOAT,g.RGBA,g.NEAREST)),G(Re,256,1),G(Ne,1,1),Ae($e,Re),g.clearColor(0,0,0,0),g.clear(g.COLOR_BUFFER_BIT),ce(Be,$e,"uSource"),g.uniform1i($e.at("uLevel"),Te.level),g.uniform1i($e.at("uWidth"),Te.width),g.enable(g.BLEND),g.blendFunc(g.ONE,g.ONE),g.bindVertexArray(U),g.drawArrays(g.POINTS,0,Te.width*Te.height),g.disable(g.BLEND),Ae(xt,Ne),ce(Re.texture,xt,"uHistogram"),g.drawArrays(g.TRIANGLES,0,3)},measureScope(Be,Ye,De){let Te=Io(Ye,De,128),$e=Math.min(128,Te.width),xt=Math.min(128,Te.height),kt=$("stats",()=>k(v0)),Pt=$("subject",()=>k(x0)),Dt=$("blur",()=>k(`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uImage;
uniform ivec2 uStep;
uniform int uRadius;
out vec4 o;
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(uImage,0)-1;
  float sum=0.,total=0.;
  for(int k=-16;k<=16;k++){
    if(k<-2*uRadius||k>2*uRadius)continue;
    float w=float(2*uRadius+1-abs(k));
    sum+=texelFetch(uImage,clamp(at+uStep*k,ivec2(0),last),0).a*w;total+=w;
  }
  o=vec4(texelFetch(uImage,at,0).r,0.,0.,sum/total);
}`));ge??(ge=K(g.RGBA32F,g.FLOAT,g.RGBA,g.NEAREST)),tt??(tt=K(g.RGBA8,g.UNSIGNED_BYTE,g.RGBA,g.NEAREST)),H??(H=K(g.RGBA8,g.UNSIGNED_BYTE,g.RGBA,g.NEAREST)),ve??(ve=K(g.RGBA8,g.UNSIGNED_BYTE,g.RGBA,g.LINEAR)),G(ge,1,1),G(tt,$e,xt),G(H,$e,xt),G(ve,$e,xt),g.bindVertexArray(U),Ae(kt,ge),ce(Be,kt,"uSource"),g.uniform1i(kt.at("uLevel"),Te.level),g.uniform2i(kt.at("uSize"),$e,xt),g.drawArrays(g.TRIANGLES,0,3),Ae(Pt,tt),ce(Be,Pt,"uSource"),g.uniform1i(Pt.at("uLevel"),Te.level),g.activeTexture(g.TEXTURE12),g.bindTexture(g.TEXTURE_2D,ge.texture),g.uniform1i(Pt.at("uStats"),12),g.drawArrays(g.TRIANGLES,0,3);let an=Math.min(8,Math.max(1,Math.round(.02*Math.min($e,xt))));Ae(Dt,H),ce(tt.texture,Dt,"uImage"),g.uniform2i(Dt.at("uStep"),1,0),g.uniform1i(Dt.at("uRadius"),an),g.drawArrays(g.TRIANGLES,0,3),Ae(Dt,ve),ce(H.texture,Dt,"uImage"),g.uniform2i(Dt.at("uStep"),0,1),g.drawArrays(g.TRIANGLES,0,3)},dispose(){for(let Be of I)g.deleteTexture(Be.texture),g.deleteFramebuffer(Be.buffer);U&&g.deleteVertexArray(U),I.length=0,Re=Ne=ge=tt=H=ve=null}}})(a));let x=y&&!!hn;y&&!x&&(()=>{let g=Xn?.poll();g&&(Ea.levels&&i.levels!=="none"&&(st=Is(g.data)),Ea.scope&&Ni(g.data,g.width,g.height),(Ea.levels||Ea.scope)&&(Qe=!0))})(),fr++;let b=fr-yo>=8,M=y&&Ft!==-1/0?c-Ft>1500&&b&&i.levels!=="none"?"later":null:"now",C=y&&Rn!==-1/0?c-Rn>160&&b&&i.scope!=="all"&&i.hover!=="none"?"later":null:"now";x||M!=="now"||(po(),Ft=c),x||C!=="now"||(vo(),Rn=c),mo()&&(!y||c-zi>350)&&(go(),zi=c),a.bindTexture(a.TEXTURE_2D,T),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);try{let g=se,k=g.videoWidth||g.naturalWidth||g.width,O=g.videoHeight||g.naturalHeight||g.height;if(Qi===T&&Gi===k&&Xi===O&&k&&O?a.texSubImage2D(a.TEXTURE_2D,0,0,0,a.RGBA,a.UNSIGNED_BYTE,se):(a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,se),Qi=T,Gi=k,Xi=O),y?Bn=!0:(a.generateMipmap(a.TEXTURE_2D),Bn=!1),Ut=k*O*4*4/3,x){let I=!!M&&i.levels!=="none",K=!!C&&i.scope!=="all"&&i.hover!=="none";return(I||K)&&(Bn&&(a.generateMipmap(a.TEXTURE_2D),Bn=!1),I&&(hn.measureLevels(T,k,O),hr=!0),K&&(hn.measureScope(T,k,O),Aa=!0,ta=!0),yo=fr,Qe=!0),M&&(Ft=c),void(C&&(Rn=c))}let ye=M==="later",$=C==="later";!ye&&!$||Xn?.pending||(Xn??(Xn=(function(I){let K=null,G=null,Re=null,Ne=0,ge=0,tt=0,H=!1,ve=null,U=-1;return{get pending(){return!!Re},request(Ae,ce,Be,Ye){if(Re||H||!ce||!Be)return!1;let De=Io(ce,Be,Ye);try{K??(K=I.createFramebuffer()),G??(G=I.createBuffer());let Te=I.getParameter(I.FRAMEBUFFER_BINDING);if(I.bindFramebuffer(I.FRAMEBUFFER,K),I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ae,De.level),ve!==Ae||U!==De.level){if(I.checkFramebufferStatus(I.FRAMEBUFFER)!==I.FRAMEBUFFER_COMPLETE)return I.bindFramebuffer(I.FRAMEBUFFER,Te),H=!0,!1;ve=Ae,U=De.level}let $e=De.width*De.height*4;return I.bindBuffer(I.PIXEL_PACK_BUFFER,G),$e!==Ne&&(I.bufferData(I.PIXEL_PACK_BUFFER,$e,I.STREAM_READ),Ne=$e),I.pixelStorei(I.PACK_ALIGNMENT,4),I.readPixels(0,0,De.width,De.height,I.RGBA,I.UNSIGNED_BYTE,0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,null,0),I.bindFramebuffer(I.FRAMEBUFFER,Te),Re=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0),I.flush(),ge=De.width,tt=De.height,!!Re}catch{return H=!0,!1}},poll(){if(!Re)return null;let Ae=I.clientWaitSync(Re,0,0);if(Ae!==I.ALREADY_SIGNALED&&Ae!==I.CONDITION_SATISFIED)return Ae===I.WAIT_FAILED&&(I.deleteSync(Re),Re=null,H=!0),null;I.deleteSync(Re),Re=null;let ce=new Uint8Array(ge*tt*4);return I.bindBuffer(I.PIXEL_PACK_BUFFER,G),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ce),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),{data:ce,width:ge,height:tt}},dispose(){Re&&I.deleteSync(Re),K&&I.deleteFramebuffer(K),G&&I.deleteBuffer(G),Re=K=G=null}}})(a)),Bn&&(a.generateMipmap(a.TEXTURE_2D),Bn=!1),Xn.request(T,k,O,128)?(Ea={levels:ye,scope:$},yo=fr,ye&&(Ft=c),$&&(Rn=c)):(ye&&(po(),Ft=c),$&&(vo(),Rn=c)))}catch(g){ea(g)}},ji=()=>{Xn=null,Pn=null,xo="",Gn=null,Fe=!a.getExtension("EXT_color_buffer_float")&&!a.getExtension("EXT_color_buffer_half_float"),sr(),re=w?p.vertexArray():a.createVertexArray(),w||(E=nn(a.NEAREST)),T=nn(a.LINEAR_MIPMAP_LINEAR),a.bindTexture(a.TEXTURE_2D,T),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),a.generateMipmap(a.TEXTURE_2D),je=P=0,Ve=0,jn(),ho(),se&&Ta()};function jn(){let c=e.clientWidth||e.clientHeight?{width:e.clientWidth,height:e.clientHeight}:e.getBoundingClientRect();Lt=!c.width||!c.height;let y=fl(i,c.width,c.height,Ue().scale),x=Math.max(1,Math.round(c.width*y)),b=Math.max(1,Math.round(c.height*y));if(x===je&&b===P&&y===xe)return!1;let M=!je||Math.abs(x/b-je/P)>.01;return xe=y,je=x,P=b,e.width=je,e.height=P,Ve!==xe&&uo(),(M||oo()&&!le.length&&!ke)&&Fi(),Qe=!0,!0}let qi=null,dr=new Float32Array(18),ka=[0,0,0],Yi=[1,1,1],Ki=[0,0,0,0],Yt=Ds(1,1,1,1,"cover"),Ji=null,Wi=0,Vi=0,Zi=0,_i=0,$i=()=>{qi!==i&&(qi=i,ka=Fa(i.ink),Yi=Fa(i.highlight==="auto"?"#ffffff":i.highlight),Ki=i.background==="transparent"?[0,0,0,0]:[...Fa(i.background),1],dr.fill(0),i.ramp.forEach((H,ve)=>dr.set(Fa(H),3*ve))),Ji===i&&Wi===je&&Vi===P&&Zi===mt&&_i===Rt||(Ji=i,Wi=je,Vi=P,Zi=mt,_i=Rt,Yt=Ds(je,P,mt||1,Rt||1,i.fit,i.focus)),w?p.begin(je,P):me.begin();let c=i.fluid,y=se&&Ht?ze.height/P*Ht*Yt.scale[1]:1,x=i.sample==="point"?0:Math.max(0,Math.log2(Math.max(1,y))-.5);Bn&&se&&(x>0||i.backdrop>0)&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,T),a.generateMipmap(a.TEXTURE_2D),Bn=!1);let b=(()=>{let[H,ve]=Bi(),U=Math.ceil(je/H-1e-4),Ae=Math.ceil(P/ve-1e-4),ce=i.post.bloom>0;if(ae&&ae.columns===U&&ae.rows===Ae&&!!ae.glow===ce)return ae;ro();let Be=()=>{let xt=nn(a.NEAREST);return a.texStorage2D(a.TEXTURE_2D,1,Fe?a.RGBA8:a.RGBA16F,U,Ae),xt},Ye=Be(),De=Be(),Te=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,Te),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Ye,0),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT1,a.TEXTURE_2D,De,0);let $e=null;return ce&&($e=nn(a.LINEAR_MIPMAP_LINEAR),a.texStorage2D(a.TEXTURE_2D,Math.floor(Math.log2(Math.max(U,Ae)))+1,a.RGBA8,U,Ae),a.bindFramebuffer(a.FRAMEBUFFER,Te),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT2,a.TEXTURE_2D,$e,0)),a.drawBuffers($e?[a.COLOR_ATTACHMENT0,a.COLOR_ATTACHMENT1,a.COLOR_ATTACHMENT2]:[a.COLOR_ATTACHMENT0,a.COLOR_ATTACHMENT1]),ae={ink:Ye,under:De,glow:$e,buffer:Te,columns:U,rows:Ae}})(),M=L.locations,C=W.locations,g=La(i),k=!kn();a.bindFramebuffer(a.FRAMEBUFFER,b.buffer),a.viewport(0,0,b.columns,b.rows),a.useProgram(L.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,T),St(a,M.uSource,0),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,(ke?Me?.velocity:le[vt])??T),St(a,M.uFluid,2),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,yt??T),St(a,M.uTrailMap,3),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,(Aa?hn?.scope:Nn)??T),St(a,M.uScope,6);let O=hr&&se&&i.levels==="auto"?hn?.levels??null:null;a.activeTexture(a.TEXTURE11),a.bindTexture(a.TEXTURE_2D,O??T),St(a,M.uLevelMap,11),He(a,M.uLevelsFromMap,O?1:0),a.activeTexture(a.TEXTURE7),a.bindTexture(a.TEXTURE_2D,Tt??T),St(a,M.uTapMap,7),He(a,M.uTapOn,jt&&se&&Zt?1:0),a.activeTexture(a.TEXTURE12),a.bindTexture(a.TEXTURE_2D,Un??T),St(a,M.uDepthMap,12),He(a,M.uDepthOn,na&&mo()&&se?1:0),He(a,M.uScopeMode,ta&&i.scope!=="all"?i.scope==="subject"?1:2:0),He(a,M.uFluidMode,ke?1:0),St(a,M.uHoverMode,g==="fluid"?1:g==="lantern"?2:g==="trail"&&zt?3:g==="loupe"?4:g==="reveal"?5:0),He(a,M.uTrailAmount,i.trail.strength),((H,ve,U,Ae,ce)=>{ve&&Ln(ve,Ja(U,Ae,ce))&&H.uniform3f(ve,U,Ae,ce)})(a,M.uLight,Le.at?.[0]??-1,Le.at?.[1]??-1,rt(g)?Le.strength:0),Da(a,M.uTrail,ft),He(a,M.uLightRadius,i.lantern.radius),He(a,M.uLightGain,i.lantern.strength),He(a,M.uClock,performance.now()/1e3),He(a,M.uFlicker,k?1:0),Jt(a,M.uFluidTexel,1/Math.max(1,ot),1/Math.max(1,lt)),Jt(a,M.uResolution,je,P);let[ye,$]=Bi();Jt(a,M.uCell,ye,$),He(a,M.uCount,Ze),He(a,M.uBlend,i.blend==="on"||Ze<=9&&(i.blend==="coarse"||i.blend==="auto"&&Zt)?1:0),Wt(a,M.uSourceMap,Yt.scale[0],Yt.scale[1],Yt.offset[0],Yt.offset[1]),St(a,M.uScene,se?0:hs(i.scene)),St(a,M.uMark,fa.indexOf(i.mark)),He(a,M.uOrder,i.glyphOrder==="text"?1:i.glyphOrder==="scatter"&&i.mark==="glyph"?2:0);let I=i.sample==="shape"&&!!se&&i.mark==="glyph"&&i.glyphOrder!=="text"&&i.glyphOrder!=="scatter"&&ze.height>=8;if(I&&(Hi===i&&Ui===ze&&Oi===ur||(Hi=i,Ui=ze,Oi=ur,wo=`${co()}|${ur}`),xo!==wo||!Pn)){xo=wo;let H=Qa.shapes(i);a.activeTexture(a.TEXTURE9),Pn??(Pn=nn(a.NEAREST)),a.bindTexture(a.TEXTURE_2D,Pn),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.texImage2D(a.TEXTURE_2D,0,a.R8,16,Math.max(1,H.length/16),0,a.RED,a.UNSIGNED_BYTE,H),a.pixelStorei(a.UNPACK_ALIGNMENT,4)}a.activeTexture(a.TEXTURE9),a.bindTexture(a.TEXTURE_2D,I&&Pn||T),St(a,M.uShapes,9),He(a,M.uShapeOn,I?1:0),He(a,M.uShapeLod,Math.max(0,Math.log2(Math.max(1,y/5))-.5)),He(a,M.uShapeTone,6),He(a,M.uShapeWindow,4),He(a,M.uShapeGate,.08);let K=i.glyphOrder==="text"&&i.textRepeat==="row"?(function(H){let ve=Fn(H),U=[];for(let Ae=0;Ae<ve.length&&U.length<16;){if(!ve[Ae].trim()){Ae++;continue}let ce=Ae;for(;Ae<ve.length&&ve[Ae].trim();)Ae++;U.push(ce,Ae-ce)}return U})(i.charset):[];It.fill(0),It.set(K),((H,ve,U)=>{ve&&Ln(ve,U)&&H.uniform2fv(ve,U)})(a,M.uWords,It),He(a,M.uWordCount,K.length/2),He(a,M.uScale,i.scale);let G=i.clear;Wt(a,M.uClear,G?G.x:0,G?G.y:0,G?G.width:0,G?G.height:0),He(a,M.uClearFeather,G?G.feather:.1),He(a,M.uClearShape,G&&G.shape==="rect"?1:0),He(a,M.uClearPointer,G?G.pointer??0:0),a.activeTexture(a.TEXTURE8),a.bindTexture(a.TEXTURE_2D,X??T),St(a,M.uClearMap,8);let Re=te&&!!u&&!!X;He(a,M.uClearMapOn,Re?Math.min(1,Math.max(0,u.strength??.85)):0),He(a,M.uClearBend,Re?.035*Math.min(1,Math.max(0,u.bend??.5)):0),Jt(a,M.uClearTexel,1/Math.max(1,Y),1/Math.max(1,oe)),He(a,M.uStoreTone,i.surface!=="plain"?1:0);let Ne=performance.now();Pe.fill(0);for(let H=0;H<fe.length;H++){let ve=fe[H],U=4*H;Pe[U]=ve.x,Pe[U+1]=ve.y,Pe[U+2]=(Ne-ve.born)/1e3,Pe[U+3]=ve.strength}Ia(a,M.uPulse,Pe),Da(a,M.uInk,ka),Da(a,M.uRamp,dr),He(a,M.uRampCount,i.color==="source"?0:i.ramp.length),Da(a,M.uHighlight,Yi),He(a,M.uHighlightAuto,i.highlight==="auto"?1:0),Ia(a,M.uBackground,Ki),He(a,M.uBrightness,i.brightness),He(a,M.uContrast,i.contrast),He(a,M.uGamma,i.gamma),He(a,M.uInvert,i.invert?1:0),He(a,M.uVignette,i.vignette),He(a,M.uSourceColor,i.color==="source"?1:0),He(a,M.uRefraction,c?c.refraction*(k?1:.25):0),He(a,M.uGlow,c?c.glow:0),He(a,M.uTime,ct),He(a,M.uDrift,k?i.drift:0),He(a,M.uFluidOn,c&&g==="fluid"&&(le.length||ke)?1:0),He(a,M.uLod,x),He(a,M.uSaturation,i.saturation),He(a,M.uShade,i.shade),He(a,M.uBackdrop,se?i.backdrop:0),Jt(a,M.uLevels,se&&i.levels==="auto"?st[0]:0,se&&i.levels==="auto"?st[1]:1),D.length&&(function(H){Ia(a,H.uFx,(function(Ae,ce=new Float32Array(32)){return ce.fill(0),Ae.slice(0,4).forEach((Be,Ye)=>{qo(Be).forEach((De,Te)=>{ce[8*Ye+Te]=Be.params[De]})}),ce})(D,F.data)),Wt(a,H.uFxPointer,F.at[0],F.at[1],F.presence,kn()?0:1),He(a,H.uFxTime,ct);let ve=performance.now(),U=F.tapData;U.fill(0),F.taps.forEach((Ae,ce)=>{U[4*ce]=Ae.x,U[4*ce+1]=Ae.y,U[4*ce+2]=(ve-Ae.born)/1e3,U[4*ce+3]=Ae.strength}),Ia(a,H.uFxTaps,U),Wt(a,H.uFxMotion,F.vel[0],F.vel[1],F.pressed,F.taps.length)})(L.locations),a.bindVertexArray(re),a.drawArrays(a.TRIANGLES,0,3),b.glow&&(a.activeTexture(a.TEXTURE10),a.bindTexture(a.TEXTURE_2D,b.glow),a.generateMipmap(a.TEXTURE_2D)),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,je,P),a.useProgram(W.program),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,E),St(a,C.uAtlas,1),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,b.ink),St(a,C.uCells,4),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,b.under),St(a,C.uUnder,5),Jt(a,C.uResolution,je,P),Jt(a,C.uCell,ze.width,ze.height),Jt(a,C.uPitch,ye,$),He(a,C.uColumns,ze.columns),He(a,C.uDotScale,i.dotScale),Jt(a,C.uDir,Math.cos(i.markAngle*Math.PI/180),Math.sin(i.markAngle*Math.PI/180)),St(a,C.uMark,fa.indexOf(i.mark)),St(a,C.uSurface,Fr.indexOf(i.surface)),Jt(a,C.uSurfaceInfo,ct,xe),Wt(a,C.uLine,i.linePitch,i.lineWeight,i.sparkle,0),Wt(a,C.uInlay,i.accents,i.shuffle,Math.floor(7*ct),oi(i.charset).length),He(a,C.uSourceColor,i.color==="source"?1:0),Da(a,C.uRamp,dr),He(a,C.uRampCount,i.color==="source"?0:i.ramp.length),Wt(a,C.uFade,ka[0],ka[1],ka[2],i.mark==="inlay"||i.glyphOrder!=="tone"&&i.mark==="glyph"?1:0);let ge=i.post;if(a.activeTexture(a.TEXTURE10),a.bindTexture(a.TEXTURE_2D,b.glow??T),St(a,C.uGlow,10),i.mark==="blue-noise"&&!Gn){let H=Qa.blueNoise();H&&(Gn=nn(a.NEAREST),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Gn),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.texImage2D(a.TEXTURE_2D,0,a.R8,H.size,H.size,0,a.RED,a.UNSIGNED_BYTE,H.data),a.pixelStorei(a.UNPACK_ALIGNMENT,4))}a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Gn??T),St(a,C.uBlueNoise,3),Wt(a,C.uPost,b.glow?ge.bloom:0,ge.bloomRadius,ge.scanlines,ge.grain),Wt(a,C.uPost2,ge.chroma,ge.curvature,ct,2);let tt=ge.tint?Fa(ge.tint):null;if(Wt(a,C.uPost3,ge.vignette,ge.glitch,ge.dust,tt?ge.tintAmount:0),Wt(a,C.uTint,tt?.[0]??0,tt?.[1]??0,tt?.[2]??0,["color","multiply","screen","overlay"].indexOf(ge.tintBlend)),i.surface!=="plain"){let H=C;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,T),St(a,H.uSurfSource,0),Wt(a,H.uSurfSourceMap,Yt.scale[0],Yt.scale[1],Yt.offset[0],Yt.offset[1]),St(a,H.uSurfScene,se?0:hs(i.scene)),He(a,H.uSurfScale,i.scale),Wt(a,H.uSurfClear,G?G.x:0,G?G.y:0,G?G.width:0,G?G.height:0),Wt(a,H.uSurfClearInfo,G?G.feather:.1,G&&G.shape==="rect"?1:0,G?G.pointer??0:0,0),Ia(a,H.uSurfPulse,Pe)}a.drawArrays(a.TRIANGLES,0,3),w&&p.present(d,je,P)},Mo=typeof document<"u"&&document.hidden,es=()=>!at&&!it&&!Et&&!Lt&&(Ot&&!Ua(e)||fn)&&!Mo;function bo(c){we.forEach(x=>x()),D=c.slice(0,4);let y=()=>{Qe=!0,ht()};we=D.map(x=>x.subscribe(y)),D.length||(F.target=null,F.presence=0,F.taps=[],F.vel=[0,0],F.down=!1,F.pressed=0)}bo(D);let ts=()=>{Qe=!0,ht()},pr=c=>{if(be=!1,!es())return void(Ot&&!fn&&!at&&Ua(e)&&Vo(e,ts));let y=performance.now(),x=(c-dt)/1e3,b=Math.min(1/30,Math.max(1/480,x));dt=c,_=.9*_+.1*Math.min(x,.25),de=_>1/24?de+1:0;try{Ue().overloaded&&Ee<2&&de>10&&(Ee=2),de>45&&Ee<2&&Ue().atMinimum&&(de=0,Ee++,Ee===1&&xe>1?(i={...i,maxPixelRatio:1},jn()):Ee=2);let M=ao(),C=!ut&&(!(Ee>=2)||se instanceof HTMLVideoElement)&&(!(!(se instanceof HTMLVideoElement)||se.paused||se.ended)||!kn()&&(!se&&i.scene!=="none"||i.drift>0||i.surface==="grain"||i.post.grain>0||i.post.glitch>0||i.post.dust>0||D.some(O=>O.animate)));C&&(ct+=b*i.speed),!V||!se||se instanceof HTMLVideoElement||ut||(Ta(),Qe=!0),se instanceof HTMLVideoElement&&se.readyState>=2&&nt&&(nt=!("requestVideoFrameCallback"in se),Ta(),Mt++,Qe=!0);let g=La(i),k=g==="fluid"&&(B!==null||c<_n);if(k?((O,ye)=>{let $=i.fluid;if(!$||!ie.length&&!ke||(ke?!Me?.ready():!R||!rr(R)))return;let I=je/P,K=B;if(B=null,ke&&Me){let ge=5200*$.force*(kn()?.35:1);return K&&(_n=ye+1e3*Math.min(9,6/Math.max(.3,$.dissipation))),void Me.step(K?{from:K.from,to:K.to,force:[(K.to[0]-K.from[0])*ge,(K.to[1]-K.from[1])*ge]}:null,{dt:Math.min(O,1/60),radius:1.1*$.radius,curl:$.curl,dissipation:$.dissipation,aspect:I})}let G=0,Re=0;if(K){let ge=(kn()?1:3)*$.force;G=(K.to[0]-K.from[0])*I*ge*4,Re=(K.to[1]-K.from[1])*ge*4,_n=ye+7/Math.min($.dissipation,1.1*$.dissipation)*1e3}let Ne=R.locations;a.bindFramebuffer(a.FRAMEBUFFER,ie[1-vt]),a.viewport(0,0,ot,lt),a.useProgram(R.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,le[vt]),St(a,Ne.uPrevious,0),Jt(a,Ne.uSize,ot,lt),He(a,Ne.uAspect,I),He(a,Ne.uDt,O),He(a,Ne.uDecay,$.dissipation),He(a,Ne.uEnergyDecay,1.1*$.dissipation),He(a,Ne.uRadius,$.radius),He(a,Ne.uSplat,K?1:0),Jt(a,Ne.uFrom,K?.from[0]??0,K?.from[1]??0),Jt(a,Ne.uTo,K?.to[0]??0,K?.to[1]??0),Jt(a,Ne.uForce,G,Re),a.drawArrays(a.TRIANGLES,0,3),vt=1-vt})(b,c):B=null,rt(g)&&(k=((O,ye)=>{let $=i.lantern,I=Le.target;if(I){let G=Le.at;if(G)if(kn())G[0]=I[0],G[1]=I[1];else{let ge=1-Math.exp(-$.follow*O);G[0]+=(I[0]-G[0])*ge,G[1]+=(I[1]-G[1])*ge}else Le.at=[I[0],I[1]];let Re=Le.at,Ne=Le.trail[Le.trail.length-1];$.trail>0&&(!Ne||ye-Ne.born>28&&Math.hypot(Re[0]-Ne.x,Re[1]-Ne.y)>.004)&&(Le.trail.push({x:Re[0],y:Re[1],born:ye}),Le.trail.length>12&&Le.trail.shift())}Le.strength+=((I?1:0)-Le.strength)*(1-Math.exp(-O*(I?9:5)));let K=Le.trail;for(let G=K.length-1;G>=0;G--)$.trail>0&&ye-K[G].born<4e3*$.trail||K.splice(G,1);ft.fill(0);for(let G=0;G<K.length;G++){let Re=K[G];ft[3*G]=Re.x,ft[3*G+1]=Re.y,ft[3*G+2]=.55*Math.exp(-(ye-Re.born)/1e3/Math.max(.01,$.trail))}return Le.strength>.003||K.length>0})(b,c)||k),g==="trail"){let O=!!q?.active;k=(ye=>{let $=bt();return!(!$||!$.active||($.step(ye),a.bindTexture(a.TEXTURE_2D,yt),a.texSubImage2D(a.TEXTURE_2D,0,0,0,$.width,$.height,a.RGBA,a.UNSIGNED_BYTE,$.pixels),zt=!0,0))})(b)||k,O&&!q?.active&&(Qe=!0)}if((_e?.live||jt)&&(k=to(b)||k,jt||(Qe=!0)),D.length&&(function(O){let ye=F.target&&!ut?1:0,$=!1;if(F.target){F.presence===0&&(F.at=[...F.target]);let K=1-Math.exp(-O/.035),G=F.target[0]-F.at[0],Re=F.target[1]-F.at[1];Math.abs(G)+Math.abs(Re)>1e-4&&(F.at=[F.at[0]+G*K,F.at[1]+Re*K],$=!0);let Ne=1-Math.exp(-O/.08);F.vel=[F.vel[0]+(G*K/O-F.vel[0])*Ne,F.vel[1]+(Re*K/O-F.vel[1])*Ne]}else{let K=Math.exp(-O/.12);F.vel=[F.vel[0]*K,F.vel[1]*K]}Math.abs(F.vel[0])+Math.abs(F.vel[1])>.002?$=!0:F.vel=[0,0];let I=F.down?1:0;if(F.pressed!==I){let K=O/.12;F.pressed=I>F.pressed?Math.min(1,F.pressed+K):Math.max(0,F.pressed-K),$=!0}if(F.taps.length){let K=performance.now();F.taps=F.taps.filter(G=>K-G.born<4e3),F.taps.length&&($=!0)}if(F.presence!==ye){let K=O/.15;F.presence=ye>F.presence?Math.min(ye,F.presence+K):Math.max(ye,F.presence-K),$=!0}return $})(b)&&(k=!0),fe.length){for(let O=fe.length-1;O>=0;O--)c-fe[O].born>=2400&&fe.splice(O,1);k=!0,fe.length||(Qe=!0)}u&&Ge(),M&&(k||Qe||C&&c-At>=_t*Js())&&($i(),At=c,Qe=!1,!fn||qt&&!se||(fn=!1,no())),(C||k||B||!M||V&&se&&!ut)&&(be=!0,Xa(pr)),me&&!it&&me.end(c,performance.now()-y)}catch(M){Et=!0,ea(M)}};function ht(){!be&&es()&&(dt=performance.now(),be=!0,Xa(pr))}let mr=(c,y)=>{let x=e.getBoundingClientRect();if(!x.width||!x.height)return null;let b=(c-x.left)/x.width,M=(y-x.top)/x.height;return b<-.05||b>1.05||M<-.05||M>1.05?null:[b,1-M]},Eo=c=>{D.length&&!ut&&(F.target=c?[c[0],1-c[1]]:null,ht());let y=La(i);if(y==="none"||Ko(y)||ut)return Z=null,void(Le.target=null);if(rt(y))return Le.target=c?[c[0],1-c[1]]:null,Z=null,void ht();if(y==="trail"){let x=bt();return x?(c?x.move(c[0],1-c[1],i.trail.radius,performance.now()):x.leave(),Z=null,void ht()):void 0}c?(Z&&(B=B?{from:B.from,to:c}:{from:Z,to:c}),Z=c,ht()):Z=null},ns=n.interactionTarget??window,as={target:ns,move:c=>{c.type==="pointerdown"&&(function(x){if(D.length&&x.button===0&&!(typeof Element<"u"&&x.target instanceof Element&&x.target.closest("button, a, input, select, summary, textarea, label"))){let M=mr(x.clientX,x.clientY);M&&M[0]>=0&&M[0]<=1&&M[1]>=0&&M[1]<=1&&(F.down=!0,ue(M[0],1-M[1],1))}if(i.tap==="none"||Pr(i.tap)||!se||!Zt||ut||at||kn()||x.button!==0||typeof Element<"u"&&x.target instanceof Element&&x.target.closest("button, a, input, select, summary, textarea, label"))return;let b=mr(x.clientX,x.clientY);!b||b[0]<0||b[0]>1||b[1]<0||b[1]>1||(i.tap==="surface"?ya(b[0],1-b[1],1):(fe=[...fe,{x:b[0],y:1-b[1],born:performance.now(),strength:1}].slice(-4),ht()))})(c);let y=mr(c.clientX,c.clientY);ns===window&&(as.inside=!!y),Eo(y)},leave:()=>{Z=null,q?.leave(),F.target&&(F.target=null,ht()),Le.target&&(Le.target=null,ht())},near:()=>Ot},dn=[Vs(as)],Ao=()=>{let c=jn();z(),u&&(Se=!0,Qe=!0),(c||Qe)&&ht()},To=s?Cr(s.element,Ao):()=>{};dn.push(Cr(e,Ao),()=>To());let gr=()=>{F.down&&(F.down=!1,ht())};typeof addEventListener=="function"&&(addEventListener("pointerup",gr,{passive:!0}),addEventListener("pointercancel",gr,{passive:!0}),dn.push(()=>{removeEventListener("pointerup",gr),removeEventListener("pointercancel",gr)})),dn.push(nl(e,"25% 0px",c=>{Ot=c.isIntersecting,Ot&&(Qe=!0,ht())})),dn.push(ni(()=>{Mo=document.hidden,Mo||(Qe=!0,ht())})),dn.push(ai(()=>{Ri=!!$n?.matches,Qe=!0,ht()})),dn.push(ma(ti,c=>{let y=c.fontfaces??[],x=i.font.split(",").map(Ii);y.some(b=>x.includes(Ii(b.family)))&&ho()})),dn.push(Zs(()=>{Ot&&(Qe=!0,ht())})),Je(),dn.push(()=>{s=null,u=null,Je()});let ko=c=>{c?.preventDefault(),it=!0,w||N(),be&&ja(pr),be=!1},So=()=>{it=!1,w?a=p.gl:N(),me?.reset(),Xe.length=0,et=null,Q=null,L=W=R=null,ae=null,le=[],ie=[],Me=null,ke=!1,yt=null,q=null,zt=!1,Nn=null,ta=!1,Un=null,na=!1,cr=null,Tt=null,_e=null,jt=!1,(c=>{zo.delete(c)})(a),hn=void 0,hr=Aa=!1,X=null,te=!1,Y=oe=0,Se=!0;try{ji(),Qe=!0,ht()}catch(c){ea(c)}},rs={lost:()=>ko(),restored:So,rescale:()=>{jn()&&ht()},size:()=>[je,P],bytes:()=>{let c=Fe?4:8;return je*P*4+Ut+(ae?ae.columns*ae.rows*(2*c+(ae.glow?16/3:0)):0)+ot*lt*c*(ke?6:le.length)+(q?q.width*q.height*4:0)}};w?p.join(rs):(e.addEventListener("webglcontextlost",ko),e.addEventListener("webglcontextrestored",So));let Ro=()=>{Gt&&(Gt.pause(),Gt.removeAttribute("src"),Gt.load(),Gt=null),wt&&se instanceof HTMLVideoElement&&"cancelVideoFrameCallback"in se&&se.cancelVideoFrameCallback(wt),wt=0},Po=()=>{gt?.close(),gt=null},Bo=async(c,y=!1)=>{let x=await createImageBitmap(c,{premultiplyAlpha:"none"}),b=[x.width,x.height];if(y)return{element:x,owned:!0,natural:b};let M=(function(C,g,k,O,ye,$,I=8){if(!(k>=16&&O>=16&&C>0&&g>0&&ye>0))return 1;let K=I/ye/($==="cover"?Math.min(C/k,g/O):Math.max(C/k,g/O));return K>.5?1:2**-Math.floor(Math.log2(1/K))})(x.width,x.height,je,P,ze.height,i.fit);if(M===1)return{element:x,owned:!0,natural:b};try{return{element:await createImageBitmap(x,{resizeWidth:Math.max(1,Math.round(x.width*M)),resizeHeight:Math.max(1,Math.round(x.height*M)),resizeQuality:"medium",premultiplyAlpha:"none"}),owned:!0,natural:b}}finally{x.close()}},Co=c=>new Promise((y,x)=>{let b=new Image;b.crossOrigin="anonymous",b.decoding="async",b.onload=()=>y({element:b,owned:!1}),b.onerror=()=>x(new Error("The glyph field could not load this image.")),b.src=c}),os=(c,y,x)=>{let{element:b,owned:M}=c;if(at||x!==qt)return void(M&&b instanceof HTMLVideoElement?(b.pause(),b.removeAttribute("src"),b.load()):M&&b.close());b!==se&&(Ro(),Po()),Gt=M&&b instanceof HTMLVideoElement?b:null,!M||b instanceof HTMLVideoElement||(gt=b);let C=b!==se;se=b,Zt=typeof y=="string"||y instanceof HTMLImageElement||y instanceof HTMLVideoElement,Ht=b instanceof HTMLVideoElement?b.videoHeight:b instanceof HTMLImageElement?b.naturalHeight:b.height,mt=c.natural?.[0]??(b instanceof HTMLVideoElement?b.videoWidth:b instanceof HTMLImageElement?b.naturalWidth:b.width),Rt=c.natural?.[1]??Ht,nt=!0,C&&(Ft=Rn=-1/0),b instanceof HTMLVideoElement&&C&&(g=>{let k=g;if(!k.requestVideoFrameCallback)return;let O=()=>{at||se!==g||(nt=!0,ht(),wt=k.requestVideoFrameCallback(O))};wt=k.requestVideoFrameCallback(O)})(b),it||Ta(),Qe=!0,ht()},is=(c,y)=>{fn&&c===qt&&(fn=!1,no()),ea(y)},Fo=c=>{let y=++qt;if(!c)return Ro(),Po(),se=null,mt=Rt=Ht=Ut=0,Zt=!1,Qe=!0,ht(),Promise.resolve();if((x=>!(typeof x=="string"||typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||x instanceof HTMLVideoElement&&x.readyState<2))(c)){try{os({element:c,owned:!1},c,y)}catch(x){is(y,x)}return Promise.resolve()}return(async x=>{if(typeof x!="string"){if(x instanceof HTMLImageElement){x.complete||await x.decode();let C=x.currentSrc||x.src,g=(()=>{try{return typeof location<"u"&&new URL(C,location.href).origin===location.origin}catch{return!1}})();if(C&&g&&!zs&&typeof fetch=="function"&&typeof createImageBitmap=="function"&&!/\.svgz?(\?|#|$)/i.test(C)){let k=null;try{let O=await fetch(C);O.ok&&(k=await O.blob())}catch{zs=!0}if(k?.size&&!/svg/i.test(k.type))try{return await Bo(k,!0)}catch{}}if(await x.decode().catch(()=>{}),typeof createImageBitmap=="function"&&x.naturalWidth)try{return await Bo(x,!0)}catch{}return{element:x,owned:!1}}return x instanceof HTMLVideoElement&&x.readyState<2?new Promise((C,g)=>{x.addEventListener("loadeddata",()=>C({element:x,owned:!1}),{once:!0}),x.addEventListener("error",()=>g(new Error("The glyph field could not load this video.")),{once:!0})}):{element:x,owned:!1}}if(Y0.test(x))return new Promise((C,g)=>{let k=document.createElement("video");k.crossOrigin="anonymous",k.muted=!0,k.loop=!0,k.playsInline=!0,k.preload="auto",k.addEventListener("loadeddata",()=>{k.play().catch(()=>{}),C({element:k,owned:!0})},{once:!0}),k.addEventListener("error",()=>g(new Error("The glyph field could not load this video.")),{once:!0}),k.src=x});if(typeof createImageBitmap!="function"||typeof fetch!="function")return Co(x);let b;try{b=await(await fetch(x).then(C=>{if(!C.ok)throw new Error("The glyph field could not load this image.");return C})).blob()}catch(C){if(C instanceof Error&&C.message.startsWith("The glyph field"))throw C;return Co(x)}if(!/svg/i.test(b.type))try{return await Bo(b)}catch{}let M=URL.createObjectURL(b);try{return await Co(M)}finally{URL.revokeObjectURL(M)}})(c).then(x=>os(x,c,y),x=>is(y,x))};ji(),z();let ss=n.source??null;return ss?(qt=1,Fo(ss)):ht(),{canvas:e,ready:jl,get settings(){return i},update(c){let y=i,{element:x,rest:b}=r(c);if("clear"in c&&s?.element!==x?.element?(To(),s=x,To=x?Cr(x.element,Ao):()=>{},Je()):"clear"in c&&(s=x,Je()),"clear"in c){let k=o(c.clear)?c.clear:null;k!==u&&(u=k,Se=!0,Qe=!0,Je(),ht())}i=Ya(x?{...b,clear:i.clear}:b,i),z(),c.label&&e.setAttribute("aria-label",c.label),i.maxPixelRatio!==y.maxPixelRatio&&jn(),i.charset===y.charset&&i.cellSize===y.cellSize&&i.cellAspect===y.cellAspect&&i.font===y.font&&i.fontWeight===y.fontWeight&&i.glyphScale===y.glyphScale||(uo(),ho()),i.levels!==y.levels&&po(),i.scope===y.scope||it||(vo(),Rn=performance.now()),i.depth===y.depth&&i.tap===y.tap||it||go(),((!!y.fluid&&La(y)==="fluid")!==oo()||i.fluid&&y.fluid&&i.fluid.resolution!==y.fluid.resolution)&&Fi(),"source"in c&&Fo(c.source??null),"live"in c&&(V=!!c.live),"effects"in c&&(v=c.effects??[]);let M=ee();var C,g;g=D,(C=M).length===g.length&&C.every((k,O)=>k===g[O])?i.mark===y.mark&&i.surface===y.surface&&so(i)===ba||it||(W&&!w&&a.deleteProgram(W.program),or=fa.indexOf(i.mark),ba=so(i),ir=Fr.indexOf(i.surface),W=Ma(Yo(or,ba,ir))):(bo(M),it||(sr(),go())),Qe=!0,ht()},setSource:Fo,pointer(c,y=0){if(c===null)return void Eo(null);let x=e.getBoundingClientRect();Eo(mr(x.left+c,x.top+y))},redraw(){if(!(at||it||Et)&&je){if(!fn&&Ua(e))return Qe=!0,void Vo(e,ts);try{ao(!(fn&&(w?p.canCompileInParallel:Ie)))&&(!V||!se||se instanceof HTMLVideoElement||Ta(),$i(),fn||(Qe=!1))}catch(c){Et=!0,ea(c)}}},pulse(c={}){if(at||kn())return;let y=e.getBoundingClientRect();if(!y.width||!y.height)return;let x=c.x??y.width/2,b=c.y??y.height/2;if(c.element){let C=c.element.getBoundingClientRect();x=C.left+C.width/2-y.left,b=C.top+C.height/2-y.top}let M=Math.max(0,Math.min(2,c.strength??1));ue(x/y.width,b/y.height,M),Pr(i.tap)||(i.tap==="surface"&&se&&Zt?ya(x/y.width,b/y.height,M):(fe=[...fe,{x:x/y.width,y:b/y.height,born:performance.now(),strength:M}].slice(-4),ht()))},play(){ut=!1,se instanceof HTMLVideoElement&&se.play().catch(()=>{}),Qe=!0,ht()},pause(){ut=!0,se instanceof HTMLVideoElement&&se.pause()},resize(){jn()&&ht()},destroy(){if(!at){if(at=!0,w||Xo--,be&&ja(pr),be=!1,dn.forEach(c=>c()),we.forEach(c=>c()),w?p.leave(rs):(e.removeEventListener("webglcontextlost",ko),e.removeEventListener("webglcontextrestored",So)),Ro(),Po(),se=null,!it)if(io(),ro(),a.deleteTexture(T),yt&&a.deleteTexture(yt),Nn&&a.deleteTexture(Nn),Un&&a.deleteTexture(Un),Xn?.dispose(),hn?.dispose(),Pn&&a.deleteTexture(Pn),Gn&&a.deleteTexture(Gn),X&&a.deleteTexture(X),w)p.releaseAtlas(Q,lo),Me?.release();else{a.deleteTexture(E);for(let c of[L,W,R])c&&a.deleteProgram(c.program);Me?.dispose(),Xe.forEach(c=>a.deleteShader(c)),re&&a.deleteVertexArray(re),J&&a.getExtension("WEBGL_lose_context")?.loseContext()}Q=null}}}}function Z0(){if(za!==void 0)return za;try{let e=typeof OffscreenCanvas=="function"?new OffscreenCanvas(1,1).getContext("webgl2"):null;za=typeof Worker=="function"&&typeof HTMLCanvasElement=="function"&&"transferControlToOffscreen"in HTMLCanvasElement.prototype&&typeof createImageBitmap=="function"&&typeof URL.createObjectURL=="function"&&!!e,e?.getExtension("WEBGL_lose_context")?.loseContext()}catch{za=!1}return za}function Qs(e){let n=e.clear,t=typeof HTMLElement=="function"&&(n instanceof HTMLElement||!!n&&typeof n=="object"&&n.element instanceof HTMLElement),r=!!n&&typeof n=="object"&&typeof n.rects=="function",o=e.interactionTarget;return!(e.effects?.length||Ko(e.hover)||Pr(e.tap)||t||r||o!=null&&o!==window)}function _0(e,n){if(!Z0()||!Qs(n))return null;let t={...n},r=Ya(Rr(t)),o=null,s="",u=!1,i=!1,l=null,h=[],f=(P,xe=[])=>{if(l||u)for(let Ve of xe)Ve.close?.();else o&&i?o.postMessage(P,xe):h.push({message:P,transfer:xe})},m,A,p=new Promise((P,xe)=>{m=P,A=xe});p.catch(()=>{});let d=P=>{t.onError?t.onError(P):typeof console<"u"&&console.error(P)};e.setAttribute("role","img"),e.setAttribute("aria-label",t.label??"ASCII artwork"),e.dataset.renderer="glyph-field";let w=()=>{let P=e.getBoundingClientRect();return[e.clientWidth||P.width,e.clientHeight||P.height,P.left,P.top]},S=!0,a=()=>({reducedMotion:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,darkScheme:typeof matchMedia=="function"&&matchMedia("(prefers-color-scheme: dark)").matches}),N=!1,ne=()=>{N||(N=!0,requestAnimationFrame(()=>{N=!1,f({type:"box",box:w()})}))},J=[Cr(e,ne),nl(e,"25% 0px",P=>{S=P.isIntersecting,f({type:"visible",value:S})}),ni(()=>f({type:"hidden",value:document.hidden})),ai(()=>f({type:"media",...a()})),zr(()=>f({type:"media",...a()}))],me=()=>ne(),Ue=P=>f({type:"pointer",event:P.type,clientX:P.clientX,clientY:P.clientY,pointerType:P.pointerType,buttons:P.buttons}),Fe=()=>f({type:"pointer",event:"pointerleave",clientX:0,clientY:0});addEventListener("scroll",me,{passive:!0,capture:!0}),addEventListener("resize",me,{passive:!0}),addEventListener("pointermove",Ue,{passive:!0,capture:!0}),addEventListener("pointerdown",Ue,{passive:!0,capture:!0}),document.addEventListener("pointerleave",Fe),J.push(()=>{removeEventListener("scroll",me,{capture:!0}),removeEventListener("resize",me),removeEventListener("pointermove",Ue,{capture:!0}),removeEventListener("pointerdown",Ue,{capture:!0}),document.removeEventListener("pointerleave",Fe)});let Ie,E=null,T=0,L=!1,W=!1,R=0,Q=async(P,xe,Ve)=>{let ze=await P;Ve!==T||u?ze.close():(xe&&i&&!l&&(W=!0,R=performance.now()),f({type:"frame",frame:ze,streaming:xe},[ze]))},ae=(P,xe)=>{if(L||xe!==T||W&&performance.now()-R<500||P instanceof HTMLVideoElement&&P.readyState<2)return;let Ve;L=!0;try{Ve=P instanceof HTMLVideoElement&&typeof VideoFrame=="function"?new VideoFrame(P):createImageBitmap(P)}catch{return void(L=!1)}Q(Ve,!0,xe).finally(()=>{L=!1})},le=()=>{E?.(),E=null},ie=(P,xe)=>{let Ve=0,ze=!1,Ze=()=>{ze||(ae(P,xe),ot())},ot=()=>{Ve="requestVideoFrameCallback"in P?P.requestVideoFrameCallback(Ze):requestAnimationFrame(Ze)};ot(),E=()=>{ze=!0,"cancelVideoFrameCallback"in P?P.cancelVideoFrameCallback(Ve):cancelAnimationFrame(Ve)}},Me=null,ke=()=>{Me&&(Me.pause(),Me.removeAttribute("src"),Me.load(),Me=null)},re=null,et=async P=>{if(l)return l.setSource(P);let xe=++T;if(le(),ke(),re=null,!P)return Ie=void 0,void f({type:"url",url:null});if(typeof P=="string"&&!V0.test(P))return Ie=new URL(P,document.baseURI).href,void f({type:"url",url:Ie});if(Ie=void 0,typeof P=="string"){let Ve=document.createElement("video");return Object.assign(Ve,{crossOrigin:"anonymous",muted:!0,loop:!0,playsInline:!0,preload:"auto"}),await new Promise((ze,Ze)=>{Ve.addEventListener("loadeddata",()=>ze(),{once:!0}),Ve.addEventListener("error",()=>Ze(new Error("The glyph field could not load this video.")),{once:!0}),Ve.src=P}).catch(ze=>{d(ze)}),xe!==T?(Ve.removeAttribute("src"),void Ve.load()):(Me=Ve,Ve.play().catch(()=>{}),void ie(Ve,xe))}if(P instanceof HTMLVideoElement)ie(P,xe);else if(P instanceof HTMLCanvasElement)t.live?(re=P,((Ve,ze)=>{let Ze=0,ot=()=>{Ze=requestAnimationFrame(ot),S&&!document.hidden&&ae(Ve,ze)};Ze=requestAnimationFrame(ot),E=()=>cancelAnimationFrame(Ze)})(P,xe)):await Q(createImageBitmap(P),!1,xe);else if(P instanceof HTMLImageElement){try{await P.decode()}catch{}await Q(createImageBitmap(P),!1,xe)}else await Q(createImageBitmap(P),!1,xe)},Xe=()=>{if(!u&&!l){for(let{transfer:P}of h)for(let xe of P)xe.close?.();h.length=0;try{l=pl(e,{...t,worker:!1}),l.ready.then(m,A)}catch(P){A(P),d(P)}}};(Os??(Os=Promise.resolve().then(()=>(fs(),us)).then(({default:P})=>P||null,()=>null))).then(P=>{if(u)return;if(!P)return void Xe();try{s=URL.createObjectURL(new Blob([P],{type:"text/javascript"})),o=new Worker(s)}catch{return void Xe()}let xe=o,Ve=setTimeout(()=>{i||(xe.terminate(),o=null,Xe())},1e4);xe.onerror=ze=>{ze.preventDefault(),i?d(new Error("The glyph field worker stopped.")):(clearTimeout(Ve),xe.terminate(),o=null,Xe())},xe.onmessage=({data:ze})=>{if(ze.type==="loaded"){if(clearTimeout(Ve),u)return;let Ze;try{Ze=e.transferControlToOffscreen()}catch{return xe.terminate(),o=null,void Xe()}i=!0,xe.postMessage({type:"init",canvas:Ze,options:Rr(t),ratio:globalThis.devicePixelRatio||1,box:w(),hidden:document.hidden,visible:S,...a(),streaming:!!re||!!E,url:Ie},[Ze]);for(let{message:ot,transfer:lt}of h.splice(0))xe.postMessage(ot,lt)}else if(ze.type==="took")W=!1;else if(ze.type==="ready")m();else if(ze.type==="error")d(new Error(String(ze.message)));else if(ze.type==="atlas"||ze.type==="shapes")(async Ze=>{let ot=document.fonts,lt=Ze.settings;try{await ot?.load(`${lt.fontWeight} 16px ${lt.font}`,lt.charset)}catch{}if(!u&&!l)if(Ze.type==="atlas"&&Ze.layout){let{image:vt}=Nr(lt,Ze.layout,!1),se=await createImageBitmap(vt);vt.width=vt.height=1,f({type:"atlas",key:Ze.key,image:se},[se])}else{let vt=hl(lt);f({type:"shapes",key:Ze.key,data:vt},[vt.buffer])}})(ze);else if(ze.type==="blue-noise"){let Ze=Qa.blueNoise();if(Ze){let ot=Ze.data.slice();f({type:"blue-noise",size:Ze.size,data:ot},[ot.buffer])}}}}),t.source!=null&&et(t.source);let je=(P,...xe)=>{l?l[P](...xe):f({type:"call",method:P,args:xe})};return{canvas:e,ready:p,get settings(){return l?l.settings:r},update(P){if(l)return void l.update(P);Qs({...t,...P})||d(new Error("This change needs the page (effects, an element clear zone or another interaction target); the field in a worker leaves it out.")),t={...t,...P},r=Ya(Rr(t));let xe=Rr(P);f({type:"update",options:xe}),"source"in P?et(P.source??null):"live"in P&&re===null&&t.live&&et(t.source??null)},setSource:P=>(t={...t,source:P},et(P)),pointer(P,xe){je("pointer",P,xe)},redraw(){re&&(L=!1,W=!1,ae(re,T)),je("redraw")},pulse(P={}){let{element:xe,...Ve}=P;if(xe){let ze=xe.getBoundingClientRect(),Ze=e.getBoundingClientRect();je("pulse",{...Ve,x:ze.left+ze.width/2-Ze.left,y:ze.top+ze.height/2-Ze.top})}else je("pulse",Ve)},play(){je("play")},pause(){je("pause")},resize(){l?l.resize():f({type:"box",box:w()})},destroy(){if(u)return;l&&l.destroy(),f({type:"destroy"}),u=!0,T++,le(),ke(),J.forEach(xe=>xe());let P=o;P&&setTimeout(()=>P.terminate(),1e3),s&&URL.revokeObjectURL(s)}}}function ml(e,n={}){if(n.worker){let t=_0(e,n);if(t)return t}return pl(e,n)}var Jl,Wl,qo,Zl,hs,Gs,Xs,_l,ds,n0,ps,a0,ia,r0,o0,ha,js,s0,l0,Ko,Pr,Dn,c0,u0,f0,h0,d0,p0,m0,g0,qs,v0,x0,zo,da,ms,Cn,Jo,gs,Dr,Ys,pa,Ks,ca,Ga,Na,xr,vs,Js,xs,ws,qa,_o,$o,ei,ti,Br,No,ys,wr,yr,Ra,Ms,y0,M0,b0,bs,E0,Es,ma,ni,ai,zr,Wo,Ho,ua,Oa,Pa,sa,Uo,$s,el,tl,Ts,A0,Mr,rl,T0,wn,ks,ol,il,sl,k0,ll,S0,Oo,br,Zo,Ss,B0,Bs,C0,Ba,tn,Ce,F0,Er,la,D0,kr,I0,fa,Fr,z0,N0,H0,U0,O0,vn,Q0,Oe,Lr,Ls,Ca,X0,j0,La,qn,zs,Y0,Ns,Hs,J0,Ja,He,St,Jt,Wt,Da,Ia,Xo,Sr,ii,ul,Qa,Us,W0,Ha,za,V0,Os,Rr,jo,Ur=gn(()=>{Jl=/^[A-Za-z_][A-Za-z0-9_]*$/,Wl=new Set(["in","out","inout","uniform","float","int","bool","vec2","vec3","vec4","if","else","for","while","return","struct","const","discard","break","continue","true","false","void","main","mat2","mat3","mat4","highp","mediump","lowp","precision","sampler2D","layout","switch","case","default","do"]);qo=e=>Object.keys(e.params);Zl={none:3,flow:1,orb:2,drift:4,swell:5,caustics:6,contour:7,aurora:8,ripple:9,halo:10,interference:11,mesh:12,cascade:13,constellation:14,topographic:15,ribbon:16,zine:17},hs=e=>Zl[e]??3,Gs=e=>e?`
const float VSCALE=6.;
vec4 decodeFluid(vec4 t){return vec4((t.xy*2.-1.)*VSCALE,t.z,t.w);}
vec4 encodeFluid(vec4 v){return vec4(clamp(v.xy/VSCALE*.5+.5,0.,1.),clamp(v.z,0.,1.),1.);}`:`
vec4 decodeFluid(vec4 t){return t;}
vec4 encodeFluid(vec4 v){return vec4(v.xyz,1.);}`,Xs=(e,n=[])=>{let t=(u=>`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uSource, uFluid;
uniform vec2 uResolution, uCell;
uniform float uCount, uBlend;
const float BAYER[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
uniform vec3 uRamp[6];
uniform float uRampCount;
// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.
vec3 rampAt(float t){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  vec3 a=uRamp[0],b=uRamp[1];
  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}
  return mix(a,b,clamp(x-float(i),0.,1.));
}
uniform vec4 uSourceMap;
uniform int uScene;
uniform vec3 uInk, uHighlight;
uniform vec4 uBackground;
uniform float uBrightness, uContrast, uGamma, uInvert, uVignette, uSourceColor;
uniform float uRefraction, uGlow, uTime, uDrift, uFluidOn, uLod, uSaturation, uBackdrop, uShade, uHighlightAuto, uFluidMode;
uniform vec2 uFluidTexel;
uniform int uHoverMode;
uniform vec3 uLight;
uniform vec3 uTrail[12];
uniform float uLightRadius, uLightGain, uClock, uFlicker, uTrailAmount;
uniform sampler2D uTrailMap, uScope;
uniform float uScopeMode;
uniform vec2 uLevels;
// A moving source's levels, measured on the GPU (field-measure.ts), when uLevelsFromMap is set.
uniform sampler2D uLevelMap;
uniform float uLevelsFromMap;
// Shape sampling: each cell read in 3 by 5 parts and matched to the glyphs' own ink in those parts (see GlyphFieldOptions.sample).
uniform float uShapeOn, uShapeLod, uShapeTone, uShapeWindow, uShapeGate;
uniform sampler2D uShapes;
uniform int uMark;
uniform float uScale, uClearFeather, uClearShape, uOrder, uClearPointer;
// Text order by rows: each word's first glyph index and length, and how many words there are (0 reads the charset as one stream).
uniform vec2 uWords[8];
uniform float uWordCount;
uniform vec4 uClear;
uniform vec4 uPulse[4];
uniform sampler2D uTapMap;
uniform float uTapOn;
uniform sampler2D uDepthMap;
uniform float uDepthOn;
uniform sampler2D uClearMap;
uniform float uClearMapOn, uClearBend;
uniform vec2 uClearTexel;
uniform float uStoreTone;
layout(location=0) out vec4 outInk;
layout(location=1) out vec4 outUnder;
// The cell's light for bloom: its ink weighted by its tone, empty where the cell is blank. Only kept when bloom is on.
layout(location=2) out vec4 outGlow;
${Gs(u)}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
vec3 generated(vec2 uv,float aspect){
  vec2 p=(uv-.5)*vec2(aspect,1.)*uScale;
  if(uScene==1){
    float t=uTime*.08;
    vec2 q=vec2(fbm(p*1.6+t),fbm(p*1.6-t+3.1));
    return vec3(smoothstep(.28,.86,fbm(p*1.8+q*1.6+vec2(t*.6,-t*.4))));
  }
  if(uScene==2){
    float r=.36,d=length(p),a=uTime*.25;
    vec3 l=normalize(vec3(cos(a)*.8,.55,sin(a)*.6+.6));
    if(d<r){
      vec3 n=normalize(vec3(p.x,-p.y,sqrt(r*r-d*d)));
      float diffuse=max(dot(n,l),0.),rim=pow(1.-n.z,2.5);
      float lon=atan(n.x,n.z)+uTime*.35,lat=asin(clamp(n.y,-1.,1.));
      float bands=.5+.25*sin(lat*14.)+.25*sin(lon*6.);
      return vec3(clamp(diffuse*.85+rim*.5+bands*.12,0.,1.));
    }
    return vec3(exp(-pow((d-r)*9.,2.))*.35);
  }
  if(uScene==4){
    // Drift: a few broad lobes that wander slowly. Built for halftone, where large soft shapes read best.
    float t=uTime*.045;
    vec2 q=p*1.15;
    vec2 w=vec2(fbm(q*.7+vec2(t,-t*.7)),fbm(q*.7+vec2(4.3-t*.8,t+1.7)));
    float n=fbm(q+w*1.3+vec2(t*.4,t*.25));
    return vec3(smoothstep(.36,.74,n));
  }
  if(uScene==5){
    // Swell: three crossing swells, the second bent by the first, so crests roll diagonally instead of pooling.
    float t=uTime;
    float s=sin((dot(p,vec2(.94,.33))/.95-t/9.)*6.2831853);
    float c=sin((dot(p,vec2(.6,-.8))/.58-t/13.)*6.2831853+s*.9);
    float k=sin((dot(p,vec2(-.29,.96))/.36+t/17.)*6.2831853);
    return vec3(smoothstep(.3,.9,.5+.5*(s*.5+c*.35+k*.15)));
  }
  // The kit's background scenes. Each starts a little way in, so a reduced-motion still is already composed.
  float t=uTime+40.,px=uCell.y/uResolution.y*uScale;
  if(uScene==6){
    // Caustics: light focused by a moving water surface. Two layers of warped sine waves drift against each other; each draws
    // smooth filaments along its zero line, about a character wide. Where they cross the light lifts a little, never to a blot.
    float tt=t*.12,a=0.,b=0.;
    for(int l=0;l<2;l++){
      float f=float(l),sc=5.4+f*2.4;
      vec2 q=(l==0?p:mat2(.8,-.6,.6,.8)*p)*sc;
      q+=vec2(sin(q.y*.45+tt*(1.+f*.3)),cos(q.x*.4-tt*(.8+f*.4)))*1.3;
      float v=sin(q.x+1.4*sin(q.y*.7+tt))+sin(q.y*1.1+1.2*sin(q.x*.8-tt*1.3))*.9;
      float wv=max(fwidth(v),1e-4);
      float line=(1.-smoothstep(.2,1.5,abs(v)/wv))*(l==0?.78:.62)+exp(-abs(v)/(wv*5.))*.16;
      if(l==0)a=line;else b=line;
    }
    float pulse=.85+.15*sin(tt*3.+p.x*1.7-p.y*1.1);
    float light=max(a,b)+.3*min(a,b);
    return vec3(clamp(light*light*pulse,0.,.78));
  }
  if(uScene==7){
    // Contour: a slow terrain read as survey lines about a character wide at any size; every fifth is an index line.
    float tt=t*.02;
    vec2 q=p*1.15+vec2(tt,-tt*.6);
    float h=noise(q)*.62+noise(q*2.07+3.1)*.27+noise(q*4.3-tt+7.)*.11;
    h+=.08*sin(tt*2.+p.x*.8);
    float k=h*13.,w=max(fwidth(k),1e-4),d=abs(fract(k+.5)-.5)/w;
    float major=mod(floor(k+.5),5.)<.5?1.:0.;
    return vec3((1.-smoothstep(.35,1.25-major*.25,d))*mix(.55,1.,major));
  }
  if(uScene==8){
    // Aurora: three curtains at different distances hang from the top. Far ones sit higher and dimmer; the nearest is tallest
    // and brightest. Each folds slowly and is brightest along its lower hem, fading upward. The rays are set per character
    // column, so the curtains read as vertical strokes at any stage size, from a small card to a phone.
    float tt=t*.05,a=0.,cw=uCell.x/uResolution.x;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n),near=f/2.;
      float x=p.x*(1.3-near*.4)+f*3.7;
      float hem=-.28+near*.3+.16*sin(x*1.3+tt*(.9+f*.25)+f*2.)+.045*sin(x*3.4-tt*1.5+f);
      float d=hem-p.y;
      float body=d>0.?exp(-d/(.14+near*.26))*(.45+.55*exp(-d/.03)):exp(-d*d/.0002);
      float fold=.5+.5*sin(x*2.1+tt*.9+f*1.7+.7*sin(x*.8-tt*.6));
      float ray=mix(hash(vec2(col,f*7.1)),noise(vec2(col*.18+f*9.,tt*.7+f)),.55);
      float layer=clamp(body*(.1+.9*fold*fold)*(.2+.8*ray)*(.4+near*.6)*4.2,0.,1.);
      a=1.-(1.-a)*(1.-layer);
    }
    return vec3(smoothstep(.12,.9,a));
  }
  if(uScene==9){
    // Ripple: still water. Drops land here and there, each a few rings that widen and fade; the pointer drops its own.
    float tone=0.,g=.72;
    vec2 q=p/g,id=floor(q);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j),h=vec2(hash(c),hash(c+7.3));
      float period=5.+h.x*5.,age=fract(t*.3/period*4.+h.y);
      vec2 at=(c+.2+.6*h)*g;
      float d=length(p-at),r=age*.62;
      float rings=max(0.,cos((d-r)*34.))*exp(-pow((d-r)/.11,2.));
      tone+=rings*pow(1.-age,1.8)*smoothstep(0.,.06,age)*(.7+.3*h.x);
    }
    return vec3(clamp(tone*1.25,0.,1.));
  }
  if(uScene==10){
    // Halo: a slow breathing corona that frames the content, its rays turning seamlessly 360 degrees (no atan seam).
    vec2 r=vec2(min(.46,aspect*.4),min(.34,.36/max(aspect,.01)*.5+.2));
    vec2 e=p/r;
    float d=length(e),tt=t*.07,k=min(r.x,r.y);
    float breathe=1.+.04*sin(tt*3.1);
    vec2 dir=normalize(e+vec2(1e-5,0.));
    float c1=cos(tt),s1=sin(tt),c2=cos(-tt*1.35),s2=sin(-tt*1.35);
    vec2 d1=mat2(c1,-s1,s1,c1)*dir,d2=mat2(c2,-s2,s2,c2)*dir;
    float rays=.5+.5*noise(d1*2.4+vec2(3.1,1.7))*(.6+.4*noise(d2*5.2+vec2(7.3,4.9)));
    float s=(d-breathe)*k;
    float rim=exp(-pow(s/.03,2.));
    float corona=exp(-max(0.,s)/(.1+.08*rays))*smoothstep(-.04,.015,s)*rays*smoothstep(.36,.12,s);
    return vec3(clamp(rim*(.55+.45*rays)+corona*.85,0.,1.));
  }
  if(uScene==11){
    // Interference: two ring grids from slowly orbiting centres. Where they cross, broad moire bands open and close.
    float tt=t*.05;
    vec2 a=vec2(-.3+.12*sin(tt),.07*cos(tt*1.3)),b=vec2(.3+.1*cos(tt*.8),-.06*sin(tt*1.1));
    float f=6.2831853/max(px*4.6,.004);
    float m=cos(length(p-a)*f)+cos(length(p-b)*f);
    return vec3(smoothstep(.7,2.,m));
  }
  if(uScene==12){
    // Mesh: four soft lights on slow Lissajous paths, a gradient mesh written in characters.
    float tt=t*.07,m=0.;
    for(int n=0;n<4;n++){
      float f=float(n)*1.7;
      vec2 c=vec2(.66*sin(tt*(.7+f*.13)+f),.34*cos(tt*(.9-f*.07)+f*1.3));
      float s=.3+.07*sin(tt+f);
      m+=exp(-dot(p-c,p-c)/(s*s))*(.8-float(n)*.1);
    }
    return vec3(smoothstep(.06,1.1,m));
  }
  if(uScene==13){
    // Cascade: streaks fall in three depths. Far ones are frequent, faint, short and slow; near ones rare, long, bright and
    // quick. Each has a bright head and a tail that fades behind it, and a column can carry two streaks at once.
    float tone=0.,cw=uCell.x/uResolution.x,ch=uCell.y/uResolution.y;
    float col=floor(uv.x/cw+.5);
    for(int n=0;n<3;n++){
      float f=float(n);
      for(int k=0;k<2;k++){
        float seed=f*13.1+float(k)*41.7,h=hash(vec2(col,seed));
        if(h<1.-(.5-f*.15))continue;
        float speed=(.045+f*.07)*(.75+.5*hash(vec2(col,seed+2.)));
        float tail=.12+f*.16,y=fract(t*speed+hash(vec2(col,seed+5.)))*(1.+tail*2.)-tail;
        float d=y-uv.y;
        if(d<0.||d>tail)continue;
        float head=d<ch*1.2?1.:0.;
        tone=max(tone,max(head*(.55+f*.22),pow(1.-d/tail,1.7)*(.28+f*.3)));
      }
    }
    return vec3(clamp(tone,0.,1.));
  }
  if(uScene==14){
    // Constellation: points wander in their own cells; neighbours close enough are linked by fine lines. Each point is a
    // bright core in a soft halo, so it reads at card size as well as full width.
    float g=.23,tt=t*.18;
    vec2 q=p/g,id=floor(q);
    vec2 pts[9];
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 c=id+vec2(i,j);
      float h=hash(c),k=hash(c+3.7);
      pts[(j+1)*3+i+1]=c+.5+.36*vec2(sin(tt*(.6+h)+h*6.28),cos(tt*(.5+k)+k*6.28));
    }
    float line=0.,star=0.,lw=max(px/g,.02);
    for(int n=0;n<9;n++){
      vec2 e=q-pts[n];
      float d2=dot(e,e),tw=.8+.2*sin(tt*3.+float(n)*1.7);
      star=max(star,max(exp(-d2/(lw*lw*1.6)),.38*exp(-d2/(lw*lw*7.)))*tw);
      for(int m=n+1;m<9;m++){
        vec2 a=pts[n],ba=pts[m]-a;
        float len=length(ba);
        if(len>1.35)continue;
        float hh=clamp(dot(q-a,ba)/dot(ba,ba),0.,1.);
        float d=length(q-a-ba*hh);
        line=max(line,(1.-smoothstep(lw*.3,lw*.75,d))*smoothstep(1.35,.6,len)*.72);
      }
    }
    return vec3(clamp(max(line,star),0.,1.));
  }
  if(uScene==15){
    // Topographic: domain-warped seismic elevation contours + heavier every-4th index isoline.
    float tt=t*.16;
    vec2 q=p*1.22;
    vec2 w=vec2(noise(q*.78+vec2(tt*.45,-tt*.32)+11.7),noise(q*.78+vec2(-tt*.35+7.1,tt*.42+11.7)))*.88;
    float elev=clamp(fbm(q+w)*1.24-.08,0.,1.);
    float band=elev*8.5,wb=max(fwidth(band),1e-4),dLine=abs(fract(band+.5)-.5)/wb;
    float contour=1.-smoothstep(.3,1.35,dLine);
    float idxBand=elev*2.125,wi=max(fwidth(idxBand),1e-4),dIdx=abs(fract(idxBand+.5)-.5)/wi;
    float indexLine=1.-smoothstep(.35,1.45,dIdx);
    float terrace=smoothstep(.26,.92,elev)*.22;
    return vec3(clamp(terrace+contour*.54+indexLine*.42,0.,1.));
  }
  if(uScene==16){
    // Ribbon: sweeping domain-warped silk ribbon folds with luminous crests and clean troughs.
    float tt=t*.22;
    vec2 q=p*1.12;
    vec2 w=vec2(fbm(q*.92+vec2(tt*.35,-tt*.22)+17.3),fbm(q*.92+vec2(-tt*.25+4.8,tt*.31+17.3)));
    float flow=q.x*1.48+q.y*.86+w.x*2.35+w.y*1.65-tt*.62;
    float fold=sin(flow*2.6)*.65+cos((q.x*.92-q.y*1.28+w.y*2.25)*2.2+tt*.48)*.35;
    float body=smoothstep(-.22,.76,fold)*.56;
    float crest=exp(-pow((fold-.62)/.18,2.))*.58;
    return vec3(clamp(body+crest,0.,1.));
  }
  if(uScene==17){
    // Zine: kinetic orbiting concentric ring grids with editorial 45-degree halftone moire.
    float tt=t*.30;
    vec2 ca=vec2(-.24+.16*cos(tt*.42+1.9),-.06+.16*sin(tt*.34+1.9));
    vec2 cb=vec2(.24+.18*sin(tt*.31+3.2),.06+.16*cos(tt*.39+2.5));
    float dA=length(p-ca),dB=length(p-cb);
    float rA=.5+.5*cos(dA*19.-tt*1.5),rB=.5+.5*cos(dB*16.+tt*1.2);
    float moire=abs(rA-rB);
    float carrier=(rA*.55+rB*.45)*.45+moire*.64;
    float c45=.70710678;
    vec2 rp=mat2(c45,-c45,c45,c45)*p;
    float screen=.88+.12*cos(rp.x*36.)*cos(rp.y*36.);
    float env=smoothstep(1.35,.22,min(dA,dB));
    return vec3(clamp(smoothstep(.16,.92,carrier*screen)*(.38+.62*env),0.,1.));
  }
  return vec3(0.);
}
// The source's brightness to the field's tone: levels, contrast and brightness, gamma, invert.
float transfer(float tone){
  vec2 levels=uLevelsFromMap>.5?texelFetch(uLevelMap,ivec2(0),0).rg:uLevels;
  tone=clamp((tone-levels.x)/max(levels.y-levels.x,.01),0.,1.);
  tone=clamp((tone-.5)*uContrast+.5+uBrightness,0.,1.);
  tone=pow(tone,1./uGamma);
  return uInvert>.5?1.-tone:tone;
}
// Hover scope: 1 where the pointer response may act. The map holds the source's soft subject coverage in alpha.
float hoverScope(vec2 uv){
  if(uScopeMode<.5||uScene!=0)return 1.;
  vec2 s=uv*uSourceMap.xy+uSourceMap.zw;
  vec4 scope=texture(uScope,clamp(s,0.,1.));
  // Red set: a source with no subject to key (measured on the GPU), where every scope acts everywhere.
  if(scope.r>.5)return 1.;
  float c=(s.x<0.||s.y<0.||s.x>1.||s.y>1.)?0.:scope.a;
  return uScopeMode<1.5?c:1.-c;
}
vec4 depthAt(vec2 p){
  if(uDepthOn<.5)return vec4(.5,.5,.5,1.);
  vec2 s=p*uSourceMap.xy+uSourceMap.zw;
  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.)return vec4(0.,.5,.5,0.);
  return texture(uDepthMap,clamp(s,0.,1.));
}
void main(){
  vec2 cell=floor(gl_FragCoord.xy);
  vec2 uv=(cell+.5)*uCell/uResolution;
  float aspect=uResolution.x/uResolution.y;
  vec4 dCell=depthAt(uv);
  float depth=dCell.r,subject=dCell.a;
  vec2 dNormXY=dCell.gb*2.-1.;
  vec3 normal=normalize(vec3(dNormXY,sqrt(max(.06,1.-dot(dNormXY,dNormXY)))));
  float hs=hoverScope(uv);
  vec4 fluid=vec4(0.);
  // lift: signed tone change. The solver's flow brightens one side of each eddy and opens the other into gaps.
  float lift=0.,wake=0.,bend=1.,swirl=0.,speed=0.;
  if(uFluidOn>.5){
    vec4 raw=texture(uFluid,vec2(uv.x,1.-uv.y));
    if(uFluidMode>.5){
      vec2 v=raw.xy*uFluidTexel*vec2(aspect,1.)*hs;
      fluid=vec4(v,0.,1.);
      swirl=clamp(dot(v,vec2(.4,.65))*uGlow*.32,-.65,.65);
      speed=clamp(length(v)*uGlow*.055,0.,.38);
      bend=.4;
    } else {
      fluid=decodeFluid(raw);
      fluid.xyz*=hs;
      wake=clamp(fluid.z*uGlow,0.,1.);
      lift=wake*.55;
    }
  }
  vec2 drift=uDrift*.006*vec2(sin(uv.y*5.3+uTime*.6),cos(uv.x*4.1-uTime*.5));
  vec2 sampleAt=uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend+drift;
  float keep=0.;
  if(uClearMapOn>0.){
    // Text-shaped clear map: quiet right behind the content, and the field leans away from its edges so it flows round them.
    keep=texture(uClearMap,uv).r;
    vec2 t=uClearTexel*1.5;
    vec2 g=vec2(texture(uClearMap,uv+vec2(t.x,0.)).r-texture(uClearMap,uv-vec2(t.x,0.)).r,texture(uClearMap,uv+vec2(0.,t.y)).r-texture(uClearMap,uv-vec2(0.,t.y)).r);
    sampleAt+=g*vec2(1./aspect,1.)*uClearBend;
  }
  float spot=0.;
  float ptrPlane=1.;
  if(uDepthOn>.5&&uLight.z>.005){
    vec4 ptrD=depthAt(uLight.xy);
    float dGap=abs(depth-ptrD.r);
    float sGap=abs(subject-ptrD.a);
    ptrPlane=mix(.28,1.,exp(-dGap*3.4)*(.45+.55*(1.-sGap)));
  }
  if(uHoverMode==4||uHoverMode==5){
    vec2 d=(uv-uLight.xy)*vec2(aspect,1.);
    float q2=dot(d,d)/(uLightRadius*uLightRadius*2.2);
    // Loupe: flat-topped zoom with a soft rim. Reveal: a soft spot in the source's colours.
    if(uHoverMode==4) sampleAt-=(uv-uLight.xy)*exp(-q2*q2)*.45*uLight.z*min(1.,uLightGain*1.6)*hs*ptrPlane;
    else spot=exp(-q2*1.6)*uLight.z*min(1.,uLightGain*1.6)*hs*ptrPlane;
  }
  vec3 rgb,glow=vec3(0.);
  float sub[15];float subMean=-1.,subLo=0.,subHi=0.;
  if(uScene==0){
    vec2 s=sampleAt*uSourceMap.xy+uSourceMap.zw;
    bool inside=!(s.x<0.||s.y<0.||s.x>1.||s.y>1.);
    rgb=inside?textureLod(uSource,s,uLod).rgb:vec3(0.);
    if(uShapeOn>.5){
      vec2 cu=uCell/uResolution;
      subMean=0.;subLo=1.;subHi=0.;
      for(int j=0;j<5;j++)for(int i=0;i<3;i++){
        vec2 o=(vec2((float(i)+.5)/3.,(float(j)+.5)/5.)-.5)*cu,ss=(sampleAt+o)*uSourceMap.xy+uSourceMap.zw;
        float v=(ss.x<0.||ss.y<0.||ss.x>1.||ss.y>1.)?transfer(0.):transfer(dot(textureLod(uSource,ss,uShapeLod).rgb,vec3(.2126,.7152,.0722)));
        sub[j*3+i]=v;subMean+=v;subLo=min(subLo,v);subHi=max(subHi,v);
      }
      subMean/=15.;
    }
    if(uBackdrop>0.){
      vec2 b=(uv-vec2(fluid.x/aspect,-fluid.y)*uRefraction*bend*.5)*uSourceMap.xy+uSourceMap.zw;
      glow=(b.x<0.||b.y<0.||b.x>1.||b.y>1.)?vec3(0.):textureLod(uSource,b,uLod+3.).rgb*uBackdrop;
    }
  } else rgb=generated(sampleAt,aspect);
  float tone=transfer(dot(rgb,vec3(.2126,.7152,.0722)));
  // Shape sampling takes its tone from its parts, so the character's ink matches the cell's.
  if(subMean>=0.)tone=subMean;
  float flick=0.,trailFold=0.;
  // Reveal: under the spot the characters take the source's own colour and a little more ink.
  if(spot>0.)lift=spot*.22;
  if(uHoverMode==2){
    // Lantern: a soft light and its fading tail lift the characters they pass. With depth enabled, relights 3D surface normals & depth plane!
    vec2 ap=vec2(aspect,1.),d=(uv-uLight.xy)*ap;
    float r2=uLightRadius*uLightRadius,glowL=uLight.z*exp(-dot(d,d)/r2);
    for(int i=0;i<12;i++){vec2 e=(uv-uTrail[i].xy)*ap;glowL+=uTrail[i].z*exp(-dot(e,e)/(r2*.55));}
    glowL=min(glowL,1.)*hs*ptrPlane;
    float normRelight=1.;
    if(uDepthOn>.5){
      vec3 lDir=normalize(vec3(-d*1.8,.55+(depth-.5)*.45));
      float ndl=max(dot(normal,lDir),0.);
      float fres=pow(1.-clamp(normal.z,0.,1.),1.8)*subject;
      normRelight=.52+.72*ndl+.38*fres;
    }
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=glowL*uLightGain*normRelight*(.7+.6*grain);
    wake=glowL*.4*normRelight;
    // A few letters at the light's rim step up the ramp and back, as if being retyped.
    flick=uFlicker*step(.9,fract(grain*13.7+floor(uClock*7.+grain*5.)*.37))*glowL*(1.-glowL)*4.;
  }
  if(uHoverMode==3){
    // Trail: the studio's ink field, as a 16-bit density. Sparse marks fill in, dense marks open up.
    vec4 ink=texture(uTrailMap,uv);
    float density=(ink.r*65280.+ink.g*255.)/65535.*uTrailAmount;
    float t=clamp(density/.38,0.,1.);
    trailFold=t*t*(3.-2.*t)*hs;
  }
  if(uFluidMode>.5&&uHoverMode==1){
    // Dark ground: any motion lights the characters. Lit ground: the flow lights one side of each eddy and opens the other.
    // A little cell-to-cell grain keeps the lit area a shimmer of letters rather than a solid block.
    float grain=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453);
    lift=mix(abs(swirl)*.5+speed,swirl+speed*.35,smoothstep(.12,.55,tone))*(.65+.7*grain);
    wake=clamp(lift*1.6,0.,1.);
  }
  // The resting tone, before the pointer's response: a clear zone may quiet the one and keep part of the other.
  float calm=tone;
  tone=clamp(tone+lift,0.,1.);
  tone+=(1.-2.*tone)*trailFold;
  float hoverWake=clamp(max(wake,max(0.,tone-calm)),0.,1.);
  // Pulses: rings sent by the interface (field.pulse()), or 3D geodesic depth-plane shockwaves when depth is active!
  for(int i=0;i<4;i++){
    if(uPulse[i].w<=0.)continue;
    vec2 pVec=(uv-uPulse[i].xy)*vec2(aspect,1.);
    float dist2d=length(pVec);
    float dist=dist2d;
    float crestBoost=1.;
    if(uDepthOn>.5){
      vec4 pD=depthAt(uPulse[i].xy);
      // True 3D geodesic relief distance: hugs clicked subject & depth plane FIRST before spilling across depth cliffs!
      dist=dist2d*.46+abs(depth-pD.r)*1.42+abs(subject-pD.a)*.68;
      vec3 pDir=normalize(vec3(-pVec*1.6,.52+(depth-pD.r)*.5));
      float ndl=max(dot(normal,pDir),0.);
      float fres=pow(1.-clamp(normal.z,0.,1.),1.8)*subject;
      crestBoost=.65+.55*ndl+.45*fres;
    }
    float front=uPulse[i].z*.95;
    float ring=exp(-pow((dist-front)/(uDepthOn>.5?.085:.1),2.))*uPulse[i].w*exp(-uPulse[i].z*.85)*crestBoost;
    tone=clamp(tone+ring*.85,0.,1.);
  }
  if(uTapOn>0.){
    // A surface tap: a signed lift (16 bits) and a glint, worked out on the CPU over the photo's own medium.
    vec4 tap=texture(uTapMap,uv);
    float lift=(tap.r*65280.+tap.g*255.)/65535.*2.-1.;
    tone=clamp(tone+(lift*1.25+tap.b)*uTapOn,0.,1.);
  }
  float rawTone=tone;
  tone*=1.-uVignette*smoothstep(.35,1.05,length((uv-.5)*vec2(min(aspect,1.8),1.)*2.));
  if(uClearMapOn>0.)tone*=1.-uClearMapOn*smoothstep(0.,1.,keep);
  if(uClear.z>0.){
    // Clear zone: the field fades out around content so text above it stays readable.
    vec2 half_=uClear.zw*.5*vec2(aspect,1.),q=(uv-uClear.xy-uClear.zw*.5)*vec2(aspect,1.);
    float dz;
    if(uClearShape>.5){vec2 e=abs(q)-half_;dz=length(max(e,0.))+min(max(e.x,e.y),0.);}
    else dz=(length(q/max(half_,vec2(1e-4)))-1.)*min(half_.x,half_.y);
    float keepZone=smoothstep(0.,uClearFeather,dz);
    tone=calm*keepZone+(tone-calm)*mix(keepZone,1.,uClearPointer);
  }
  // Blend: a shade between two characters takes the upper one in the share of cells a 4x4 Bayer pattern gives it.
  float level=tone*(uCount-1.),upper=fract(level)>=.5?1.:0.;
  if(uBlend>.5&&tone>.02&&tone<.98){
    ivec2 q=ivec2(mod(gl_FragCoord.xy,4.));
    upper=fract(level)>(BAYER[q.y*4+q.x]+.5)/16.?1.:0.;
  }
  if(subMean>=0.&&uOrder<.5&&tone>.008){
    // Shape: among the characters near the cell's tone, the one whose ink in each part best matches the cell's parts after the
    // hovers' lift. Each glyph's ink is scaled to its place on the ramp, so shape decides among glyphs and the ramp keeps the tone.
    float n=uCount-1.,d=tone-subMean,best=1e9,c0=floor(tone*n+.5);
    upper=0.;
    level=c0;
    // A cell without an edge in it keeps the character its tone gives: shape only decides where there is shape to follow.
    if(subHi-subLo>=uShapeGate){
      float subP[15], peakC=1e-4;
      for(int i=0;i<15;i++){float v=clamp(sub[i]+d,0.,1.);subP[i]=v;peakC=max(peakC,v);}
      for(int i=0;i<15;i++)subP[i]=pow(subP[i]/peakC,1.4);
      for(int k=-6;k<=6;k++){
        float g=c0+float(k);
        if(abs(float(k))>uShapeWindow||g<1.||g>n)continue;
        float r=g/n,invPeak=1./max(texelFetch(uShapes,ivec2(15,int(g)),0).r,.004),e=0.;
        for(int i=0;i<15;i++){float q=subP[i]-texelFetch(uShapes,ivec2(i,int(g)),0).r*invPeak;e+=q*q;}
        e=e/15.+uShapeTone*(tone-r)*(tone-r);
        if(e<best){best=e;level=g;}
      }
    }
  }
  float index=min(uCount-1.,floor(level)+upper+(flick>.5&&tone>.02?1.:0.));
  if(uOrder>1.5){
    // Scatter order: each cell keeps one character picked from the charset by a hash of its place, and the tone sets how
    // strongly it shows rather than which character it is, so a field of letters brightens and fades like a lit screen.
    index=tone>.008?1.+min(uCount-2.,floor(hash(cell*.731+vec2(19.17,3.71))*(uCount-1.))):0.;
  } else if(uOrder>.5){
    // Text order: the charset after its blank is read in sequence along each row, each row a few letters on, so words stay
    // legible. Every letter is there; the tone sets how strongly it shows, so the words fade out toward the field's quiet edges.
    float n=max(1.,uCount-1.);
    index=tone>.015?1.+mod(cell.x+cell.y*(floor(n*.38)+1.),n):0.;
    if(uWordCount>.5&&tone>.015){
      // One word a row, repeated with a space between, rows taking the words in turn and each a few letters along.
      int k=int(mod(cell.y,uWordCount));
      vec2 word=uWords[0];
      for(int i=1;i<8;i++)if(i==k)word=uWords[i];
      float at=mod(cell.x+cell.y*3.,word.y+1.);
      index=at<word.y?word.x+at:0.;
    }
  }
  vec3 hue=rgb/max(max(rgb.r,rgb.g),max(rgb.b,.03));
  hue=mix(vec3(dot(hue,vec3(.2126,.7152,.0722))),hue,uSaturation);
  vec3 base=uRampCount>1.5?rampAt(tone):uInk;
  vec3 ink=mix(base*mix(1.,.3+.7*tone,uRampCount>1.5?0.:uShade),clamp(hue*(.38+.62*tone),0.,1.),uSourceColor);
  // Scatter, text and inlay carry the tone in the ink's strength, which the pixel pass reads back as opacity or tile shade.
  if(uOrder>1.5||(uOrder>.5&&uMark==0)||uMark==17)ink=mix(base,hue,uSourceColor)*tone;
  vec3 lifted=uHighlightAuto>.5?ink/max(max(ink.r,ink.g),max(ink.b,.06)):uHighlight;
  ink=mix(ink,lifted,wake*.7);
  if(spot>0.)ink=mix(ink,clamp(rgb/max(max(rgb.r,rgb.g),max(rgb.b,.08))*(.45+.55*tone),0.,1.),spot);
  float underAlpha=max(uBackground.a,min(1.,max(glow.r,max(glow.g,glow.b))));
  vec3 under=min(uBackground.rgb*uBackground.a+glow,vec3(underAlpha));
  // Glyphs keep their atlas index, exact in 8 bits; the other marks keep the tone, and empty where the charset is blank.
  outInk=vec4(ink,uMark==0||uMark==17?index/255.:uMark==1?(tone>.003?tone:0.):index>0.?max(tone,1./255.):0.);
  outUnder=uStoreTone>.5?vec4(tone,rawTone,hoverWake,1.):vec4(under,underAlpha);
  // Highlights carry most of the light, as a lens blooms: the tone squared, so mid tones glow a little and shadows not at all.
  float lit=outInk.a>0.?tone*tone:0.;
  outGlow=vec4(ink*lit,lit);
}`)(e),r=Vl(n);if(!r)return t;let o=(u,i,l,h=!1)=>{let f=u.indexOf(i);if(f<0||u.indexOf(i,f+1)>=0)throw new Error(`The cell pass lost its effect anchor: ${i}`);return h?u.slice(0,f)+l+u.slice(f):u.slice(0,f+i.length)+l+u.slice(f+i.length)},s=o(t,"void main(){",`${r.declarations}
`,!0);return s=o(s,"float aspect=uResolution.x/uResolution.y;",`
  vec2 pointer=uFxPointer.xy;float pointerOn=uFxPointer.z,motion=uFxPointer.w,time=uFxTime;
  vec2 cellUv=uCell/uResolution,velocity=uFxMotion.xy;float pointerSpeed=length(velocity),pressed=uFxMotion.z;int tapCount=int(uFxMotion.w+.5);
  vec3 fxInk=vec3(0.);float fxInkAmount=0.,fxGlyph=0.;`),s=o(s,`+drift;
`,`${r.displace}
`),s=o(s,"  tone*=1.-uVignette*",`${r.shade}
  tone=clamp(tone,0.,1.);
`,!0),s=o(s,"+(flick>.5&&tone>.02?1.:0.));",`
  if(tone>.008)index=clamp(index+floor(fxGlyph+.5),tone>.008?1.:0.,uCount-1.);`),s=o(s,"ink=mix(ink,lifted,wake*.7);",`
  ink=mix(ink,clamp(fxInk,0.,1.),clamp(fxInkAmount,0.,1.));`),s},_l=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uAtlas, uCells, uUnder;
uniform vec2 uResolution, uCell, uPitch;
uniform float uColumns, uDotScale, uSourceColor;
uniform vec2 uDir;
uniform int uMark;
uniform int uSurface;
uniform vec2 uSurfaceInfo;
// Inlay accents: share of tiles, letter shuffle span, a seed that steps a few times a second, charset length.
uniform vec4 uInlay;
// Line marks: pitch in cell heights, weight, the share of cells that sparkle.
uniform vec4 uLine;
uniform vec4 uFade;
// Finishing passes: bloom amount and radius in cells, scanlines, grain; chromatic split, curvature, time, rows per scanline pair.
uniform vec4 uPost, uPost2;
// Vignette, glitch, dust, tint amount; the tint's colour and blend (0 colour, 1 multiply, 2 screen, 3 overlay).
uniform vec4 uPost3, uTint;
uniform sampler2D uGlow, uBlueNoise;
out vec4 outColor;
// Exact 64-level 8x8 ordered Bayer threshold (bit-interleave recurrence, zero texture overhead) and Jimenez Interleaved Gradient Noise (pattern-free blue-noise spectrum).
float bayer8(ivec2 p){
  int x=p.x&7,y=p.y&7;
  int q0=(((x&1)^(y&1))<<1)|(y&1);
  int q1=((((x>>1)&1)^((y>>1)&1))<<1)|((y>>1)&1);
  int q2=((((x>>2)&1)^((y>>2)&1))<<1)|((y>>2)&1);
  return (float((q0<<4)|(q1<<2)|q2)+.5)/64.;
}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
uint pcg(uint v){
  uint s=v*747796405u+2891336453u;
  uint w=((s>>((s>>28u)+4u))^s)*277803737u;
  return (w>>22u)^w;
}
float randU(uvec2 p,uint seed){return float(pcg(p.x^pcg(p.y^pcg(seed))))*(1./4294967295.);}
// 24fps monochrome silver-halide film grain at native Retina + CSS pixels (matches thermal camera darkroom craft).
vec3 surfThermalGrain(vec3 col,vec2 fc,float dpr,float timeSec,float strength){
  uvec2 px=uvec2(fc),cssPx=uvec2(fc/max(1.,dpr));
  uint fr=uint(floor(timeSec*24.))+29u;
  float fine=(randU(px,fr)+randU(px,fr+1013u))-1.;
  float tooth=(randU(cssPx,fr+2027u)+randU(cssPx,fr+3041u))-1.;
  float mono=fine*.58+tooth*.42;
  return clamp(col+vec3(mono*strength),0.,1.);
}
uniform vec3 uRamp[6];
uniform float uRampCount;
// The gradient map: the tone run through the ramp's stops, evenly spaced, faintest first.
vec3 rampAt(float t){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  vec3 a=uRamp[0],b=uRamp[1];
  for(int k=1;k<5;k++)if(k==i){a=uRamp[k];b=uRamp[k+1];}
  return mix(a,b,clamp(x-float(i),0.,1.));
}
vec3 rampQuant(float t,float th){
  float x=clamp(t,0.,1.)*(uRampCount-1.);
  int i=int(min(floor(x),uRampCount-2.));
  int pick=fract(x)>th?min(int(uRampCount)-1,i+1):i;
  vec3 col=uRamp[0];
  for(int k=1;k<6;k++)if(k==pick)col=uRamp[k];
  return col;
}
// The Studio's print defaults: roughness .35, seed 7, registration .2 and its coral second ink. The screen angle is uDir (-35deg).
const float ROUGH=.35,SEED=7.;
const vec3 SECOND=vec3(.925,.404,.322);
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/*__SURFACE_DECLS__*/
// Coverage of a signed distance given in device pixels.
float cover(float d){return clamp(.5-d,0.,1.);}
float box(vec2 p,vec2 lo,vec2 hi){vec2 a=clamp(p-lo,0.,1.)*clamp(hi-p,0.,1.);return a.x*a.y;}
float disc(vec2 p,vec2 c,float r){return r>.05?cover(length(p-c)-r):0.;}
float ellipse(vec2 p,vec2 c,vec2 r,float a){vec2 d=p-c;d=vec2(cos(a)*d.x+sin(a)*d.y,-sin(a)*d.x+cos(a)*d.y);float k=length(d/r);return cover((k-1.)*min(r.x,r.y));}
// World-anchored parallel cuts across direction d: period and width in cell heights, so lines run on from cell to cell.
float cuts(vec2 w,vec2 d,float period,float width,float px){
  if(width<=0.)return 0.;
  float proj=dot(vec2(-d.y,d.x),w);
  return cover((abs(fract(proj/period+.5)-.5)*period-width*.5)*px);
}
// Lays an ink over what is already down, multiplying where they overlap, as transparent inks do on paper.
void lay(inout vec3 rgb,inout float a,vec3 c,float k){
  float next=a+k*(1.-a);
  rgb=next>0.?(rgb*a*(1.-k)+mix(c,rgb*c,a)*k)/next:c;
  a=next;
}
vec4 drawAt(vec2 frag){
  vec2 DIR=uDir;
  // The pitch is the atlas cell, or a fractional one under cellFit 'fill', where each glyph sits centred in its stretched cell.
  vec2 cell=floor(frag/uPitch);
  vec4 ink=texelFetch(uCells,ivec2(cell),0),under=texelFetch(uUnder,ivec2(cell),0);
  vec2 local=frag-cell*uPitch;
  float coverage;
  vec3 rgb=ink.rgb;
  // Scatter and inlay: the cell's strength, read back from its ink, and the ink itself at full strength.
  float strength=1.;
  if(uFade.w>.5){
    float top=max(rgb.r,max(rgb.g,rgb.b));
    strength=uSourceColor>.5?top:clamp(top/max(max(uFade.r,max(uFade.g,uFade.b)),.004),0.,1.);
    rgb=uSourceColor>.5?rgb/max(top,.004):uFade.rgb;
  }
  if(uMark==0||uMark==17){
    float index=floor(ink.a*255.+.5);
    // Inlay shuffle: every tiled cell takes a letter from the upper charset, traded for a neighbour a few times a second, so a
    // tiled body flickers through its letters rather than banding by tone; the tile's shade still carries the tone.
    float hs=hash(cell*.917+uInlay.z*1.37);
    if(uMark==17&&uInlay.y>0.&&index>0.&&(index>=uInlay.w*.62||strength>=.2))index=clamp(max(index,ceil(uInlay.w*.62)+1.)+floor((hs-.5)*(2.*uInlay.y+1.)),ceil(uInlay.w*.62),uInlay.w-1.);
    ivec2 tile=ivec2(int(mod(index,uColumns)),int(floor(index/uColumns)));
    vec2 texel=floor(local-floor((uPitch-uCell)*.5));
    coverage=all(greaterThanEqual(texel,vec2(0.)))&&all(lessThan(texel,uCell))?texelFetch(uAtlas,tile*ivec2(uCell)+ivec2(texel),0).a:0.;
    if(uMark==17){
      // Inlay: a gapped tile in the ink, lighter the denser the cell, with its character set into it in a darker shade. Faint
      // cells keep only the character, so a shape's edge frays into specks; empty cells show a hairline grid.
      vec2 p=local+.5;
      float gap=max(1.,floor(min(uPitch.x,uPitch.y)*.08+.5));
      float plate=index>0.?smoothstep(.2,.32,strength)*box(p,vec2(0.),uPitch-gap):0.;
      // Tile and letter are the ink at two strengths over whatever ground lies below, so the inlay reads on light and dark pages:
      // the tile strengthens with the tone and the letter is cut back toward the ground.
      float face=(.18+.8*smoothstep(.05,.8,strength))*plate;
      // With shuffle on, tiles also vary a little in shade, as worn inlay does.
      if(uInlay.y>0.)face*=.8+.34*hs;
      float speck=coverage*min(1.,strength*6.)*(1.-plate);
      float grid=index>0.?0.:(1.-box(p,vec2(0.),uPitch-1.))*.035;
      float a=mix(face,face*.22,coverage*plate)+speck;
      // Accents: a few lit tiles carry a coloured letter, a tinted tile or a white glint, picked afresh with the seed.
      float ha=hash(cell*1.31+uInlay.z*.71+vec2(7.3,1.9));
      if(plate>0.&&ha<uInlay.x){
        float pick=hash(cell+uInlay.z*2.11+vec2(3.1,8.7));
        vec3 hue=pick<.16?vec3(.86,.27,.27):pick<.3?vec3(.92,.55,.2):pick<.42?vec3(.9,.78,.25):pick<.58?vec3(.35,.72,.38):pick<.72?vec3(.3,.72,.8):pick<.84?vec3(.32,.42,.92):vec3(.66,.42,.86);
        float kind=ha/uInlay.x;
        if(kind<.55){float k=coverage*plate;rgb=mix(rgb,hue,k);a=mix(a,1.,k);}
        else if(kind<.88){rgb=mix(rgb,hue,.55);}
        else{float k=coverage*plate;rgb=mix(rgb,vec3(1.),1.-k);a=mix(max(a,.96),face*.3,k);}
      }
      coverage=a>0.?a:grid;
    } else coverage*=strength;
  } else if(uMark==1){
    // Halftone: dot area follows tone, so midtones read true; edges are antialiased to one device pixel.
    float r=sqrt(ink.a)*min(uPitch.x,uPitch.y)*.5*uDotScale;
    coverage=ink.a>.003?clamp(r-length(local-uPitch*.5)+.5,0.,1.):0.;
  } else if(ink.a<=0.){
    coverage=0.;
  } else {
    float tone=ink.a,side=min(uPitch.x,uPitch.y);
    vec2 q=local/uPitch,c=uPitch*.5,p=local+.5;
    // Tiles fade with the tone in one ink, as the Studio's do; in source colour the colour already carries it.
    float fade=uSourceColor>.5?1.:tone,gap=max(.5,uPitch.x*.06),grain=hash(cell+SEED);
    vec2 w=(cell+q)*uPitch/uPitch.y;
    if(uMark==2)coverage=fade;
    else if(uMark==3)coverage=box(p,vec2(0.),uPitch-gap)*fade;
    else if(uMark==4){
      // Lego: a gapped brick, lit from above, with a raised stud ringed by its shadow.
      coverage=box(p,vec2(0.),uPitch-gap)*fade;
      rgb*=1.06-.14*q.y;
      float r=side*.28,d=length(local-c)-r,lit=clamp(dot(c-local,vec2(.6,.8))/r,-1.,1.);
      rgb=mix(rgb,mix(rgb,vec3(1.),.2+.12*lit),cover(d));
      rgb=mix(rgb,rgb*.72,cover(abs(d)-max(.5,side*.04)));
    } else if(uMark==5){
      // Voxel: an isometric cube; top, left and right faces at full, .72 and .42 strength.
      float h=.5*abs(q.x-.5);
      coverage=cover(-min(q.y-h,1.-h-q.y)*uPitch.y)*cover(-min(q.x,1.-q.x)*uPitch.x);
      coverage*=mix(q.x<.5?.72:.42,1.,cover((q.y-(.5-h))*uPitch.y))*fade;
    } else if(uMark==6){
      // Disco: a gapped mirror tile, its upper facet catching light and its lower in shade.
      coverage=box(p,vec2(0.),uPitch-gap)*fade;
      rgb=q.y<.35?mix(rgb,vec3(1.),.1+grain*.25):q.y>.65?rgb*.75:rgb;
    } else if(uMark==18){
      // Tick: a printed glow. A smooth wash carries the light; over it every cell holds one short upright tick whose strength
      // steps through four levels by a 64-level 8x8 ordered Bayer threshold, so mid tones read as a silky printed screen that melts into the core.
      float th=bayer8(ivec2(cell));
      float tw=max(1.,floor(uPitch.x*.28+.5)),tl=max(2.,floor(uPitch.y*.46+.5));
      vec2 lo=floor(c-vec2(tw,tl)*.5);
      float bar=box(p,lo,lo+vec2(tw,tl));
      float lvl=clamp(floor(tone*4.+th)/4.,0.,1.);
      float melt=1.-smoothstep(.7,.96,tone);
      float at=bar*melt*(.42+.58*lvl);
      bool ramped=uRampCount>1.5&&uSourceColor<.5;
      float aw=ramped?pow(smoothstep(.08,.88,tone),1.4):tone*tone*.92;
      vec3 W=ramped?rampAt(tone):rgb,T=ramped?rampAt(min(1.,lvl+.38)):rgb;
      float a=at+aw*(1.-at);
      rgb=a>0.?(T*at+W*aw*(1.-at))/a:W;
      coverage=a;
    } else if(uMark==19){
      // Bayer: one gapped square a cell, on or off by a 64-level 8x8 ordered threshold at two strengths, so a picture steps smoothly
      // through empty, half and full squares in the brand's tones without coarse 4x4 grid blocks.
      float th=bayer8(ivec2(cell)),g=max(1.,floor(min(uPitch.x,uPitch.y)*(1.-uDotScale)+.5));
      float lvl=tone>.5+th*.5?1.:tone>th*.5?.5:0.;
      // An empty cell keeps a small faint square, so the ground reads as a dot grid that the picture fills.
      vec2 d=floor(c-max(1.,floor(min(uPitch.x,uPitch.y)*.3))*.5);
      coverage=lvl>0.?box(p,vec2(0.),uPitch-g)*lvl:box(p,d,d+max(1.,floor(min(uPitch.x,uPitch.y)*.3)))*.35;
    } else if(uMark==20){
      // Blue noise: GPU-baked 128x128 isotropic toroidal Void-and-Cluster + radial FFT blue-noise threshold (zero 4K tiling or crosshatch).
      float th=texelFetch(uBlueNoise,ivec2(cell)&127,0).r;
      float g=uDotScale>=.98?0.:max(1.,floor(min(uPitch.x,uPitch.y)*(1.-uDotScale)+.5));
      coverage=tone>th?(g>0.?box(p,vec2(0.),uPitch-g):1.):0.;
    } else if(uMark==7){
      // Dither: a fine 64-level 8x8 Bayer screen at about five dots a cell, lit where the cell's tone passes the threshold.
      ivec2 b=ivec2(floor(frag/max(1.,floor(side/5.))));
      coverage=tone>bayer8(b)?1.:0.;
    } else if(uMark==8){
      // Hex: a flat-topped hexagon filling the cell.
      vec2 h=abs((local-c)/(uPitch*.49));
      coverage=cover(max(h.y-.866,h.x*.866+h.y*.5-.866)*side*.49)*fade;
    } else if(uMark==9){
      // LED: a round lamp with a soft halo and a specular glint, separated by an unlit matrix.
      float r=side*.39,d=length(local-c);
      coverage=max(cover(d-r),.3*exp(-pow(max(0.,d-r)/(side*.12),2.)))*fade;
      rgb=mix(rgb,vec3(1.),.35*disc(local,uPitch*vec2(.43,.4),side*.11));
    } else if(uMark==10){
      // CMYK: the cell's hue separated into offset cyan, magenta and yellow dots, each sized by its share of the tone. The
      // key screen carries the neutral share in the ink's own lightness, since a light ink on a dark page has no black.
      float top=max(rgb.r,max(rgb.g,rgb.b)),low=min(rgb.r,min(rgb.g,rgb.b));
      vec3 cmy=(top-rgb)/max(top,.001);
      float a=0.;vec3 col=vec3(1.);
      lay(col,a,vec3(top),disc(local,c,side*.48*sqrt(tone*low/max(top,.001))));
      lay(col,a,vec3(0.,1.,1.),disc(local,uPitch*vec2(.36,.36),side*.48*sqrt(tone*cmy.x)));
      lay(col,a,vec3(1.,0.,1.),disc(local,uPitch*vec2(.64,.36),side*.48*sqrt(tone*cmy.y)));
      lay(col,a,vec3(1.,1.,0.),disc(local,uPitch*vec2(.5,.66),side*.48*sqrt(tone*cmy.z)));
      rgb=col;coverage=a;
    } else if(uMark==11||uMark==16){
      // Stipple and pointillism: four jittered marks a cell, their size following the tone.
      coverage=0.;vec3 col=rgb;
      for(int m=0;m<4;m++){
        vec2 o=vec2(float(m%2),float(m/2));
        float j=hash(cell*2.+o+SEED),jy=hash(cell+o*11.+SEED+1.);
        vec2 at=((o+.5)/2.+(vec2(j,jy)-.5)*ROUGH*.28)*uPitch;
        float r=min(min(min(at.x,uPitch.x-at.x),min(at.y,uPitch.y-at.y)),side*min(.245,.21*sqrt(tone)*(1.-ROUGH*j*.35)));
        float k=uMark==11?disc(local,at,r):ellipse(local,at,vec2(r,r*.64),j*3.14159);
        if(uMark==16&&k>coverage)col=uSourceColor>.5?clamp(rgb+(j-.5)*ROUGH*.25*vec3(1.,-.4,-1.),0.,1.):rgb*(1.+(j-.5)*ROUGH*.5);
        coverage=max(coverage,k);
      }
      rgb=col;
    } else if(uMark==12||uMark==13){
      // Engraving and crosshatch: parallel cuts whose weight follows the tone; crossings join only in the darker tones.
      float cv=tone*(1.-ROUGH*grain*.3),px=uPitch.y,P=uLine.x,W=uLine.y*.72*P;
      coverage=cuts(w,DIR,P,min(.94*P,W*cv),px);
      if(uMark==13){
        coverage=max(coverage,cuts(w,vec2(-DIR.y,DIR.x),P,min(.94*P,W*max(0.,cv*1.5-.3)),px)*step(.2,cv));
        coverage=max(coverage,cuts(w,normalize(DIR+vec2(-DIR.y,DIR.x)),P,min(.94*P,W*max(0.,cv*2.-1.2)),px)*step(.6,cv));
      }
      // Sparkle: now and then a lit cell catches a small bright square, picked afresh a few times a second.
      if(uLine.z>0.&&tone>.2&&hash(cell*1.7+uInlay.z*.53)<uLine.z){float sq=max(1.,floor(side*.3+.5));vec2 lo=floor(c-sq*.5);float k=box(p,lo,lo+sq);coverage=max(coverage,k);rgb=mix(rgb,vec3(1.),k*.6);}
    } else if(uMark==14){
      // Woodblock: broad carved bands in five stepped weights, their edges wavering along the grain.
      float cv=ceil(tone*(1.-ROUGH*grain*.3)*5.)/5.,width=min(.94,.72*cv);
      float proj=dot(vec2(-DIR.y,DIR.x),w),line=floor(proj+.5),along=dot(DIR,w);
      float cut=sin(along*5.3+line*1.9+SEED)*.5+sin(along*13.1+line)*.25;
      coverage=cover((abs(proj-line)-width*.5*(1.+ROUGH*cut*.5))*uPitch.y);
    } else if(uMark==15){
      // Risograph: two offset screens, the main ink and the coral second ink, misregistered along the screen angle.
      float split=uSourceColor>.5?clamp(.5+(rgb.r-rgb.b)*.5,0.,1.):.5,r=side*min(.48,.44*sqrt(tone));
      float a=0.;vec3 col=rgb;
      lay(col,a,rgb,disc(local,c,r*sqrt(.35+(1.-split)*.65)));
      lay(col,a,SECOND,disc(local,c+DIR*.2*.38*side,r*sqrt(.3+split*.7)*(1.-ROUGH*hash(cell+SEED+13.)*.3)));
      rgb=col;coverage=a;
    } else coverage=0.;
  }
  if(uSurface>0)return vec4(rgb,coverage);
  return vec4(rgb*coverage+under.rgb*(1.-coverage),coverage+under.a*(1.-coverage));
}
void main(){
  vec2 frag=vec2(gl_FragCoord.x,uResolution.y-gl_FragCoord.y);
  if(uPost2.y>0.){
    // Curvature: the picture bows outward as on a tube, normalised so its corners stay near the frame; outside it is empty.
    vec2 q=frag/uResolution-.5;
    float k=uPost2.y*.5;
    q=q*(1.+k*dot(q,q)*vec2(1.,1.))/(1.+k*.5);
    frag=(q+.5)*uResolution;
    if(frag.x<0.||frag.y<0.||frag.x>=uResolution.x||frag.y>=uResolution.y){outColor=vec4(0.);return;}
  }
  // Glitch: a few bands of rows slip sideways, new ones a few times a second, each with its colour split apart.
  float slip=0.;
  if(uPost3.y>0.){
    float band=floor(frag.y/(uPitch.y*1.5)),step=floor(uPost2.z*6.);
    if(hash(vec2(band,step))>1.-uPost3.y*.3)slip=(hash(vec2(band,step+3.))-.5)*uResolution.x*.1*uPost3.y;
    frag.x=clamp(frag.x+slip,0.,uResolution.x-1.);
  }
  vec4 c=(uSurface<=2||uSurface>=7)?drawAt(frag):vec4(0.);
  /*__SURFACE_BODY__*/
  if(slip!=0.){
    vec2 o=vec2(max(2.,abs(slip)*.15),0.);
    vec4 r=drawAt(clamp(frag+o,vec2(0.),uResolution-1.)),b=drawAt(clamp(frag-o,vec2(0.),uResolution-1.));
    c=vec4(r.r,c.g,b.b,max(c.a,max(r.a,b.a)));
  }
  if(uPost2.x>0.){
    // Chromatic split: red and blue drawn a little apart, more toward the edges.
    vec2 q=frag/uResolution-.5,d=q*dot(q,q)*uPost2.x*uResolution.y*.08+normalize(q+1e-5)*uPost2.x*1.5;
    vec4 r=drawAt(clamp(frag+d,vec2(0.),uResolution-1.)),b=drawAt(clamp(frag-d,vec2(0.),uResolution-1.));
    c=vec4(r.r,c.g,b.b,max(c.a,max(r.a,b.a)));
  }
  if(uPost.x>0.){
    // Bloom: the cells' light, blurred through its mip chain at two radii, laid over in screen-like fashion.
    vec2 uv=frag/uPitch/vec2(textureSize(uGlow,0));
    float l=log2(max(uPost.y,.5));
    vec3 g=textureLod(uGlow,uv,l).rgb*.55+textureLod(uGlow,uv,l+1.5).rgb*.45;
    vec3 add=g*uPost.x;
    c.rgb=c.rgb+add*(1.-c.rgb*.5);
    c.a=max(c.a,min(1.,max(add.r,max(add.g,add.b))));
  }
  if(uPost.z>0.){
    // Scanlines: two thin dark bands a text row, as on a tube.
    float s=.5-.5*cos(frag.y*6.2831853*uPost2.w/uPitch.y);
    c.rgb*=1.-uPost.z*.45*s;
  }
  if(uPost.w>0.){
    // Film grain, new each frame, in the drawn light only so a transparent ground stays clear.
    float n=hash(floor(frag)+fract(uPost2.z*7.13)*vec2(91.7,37.3))-.5;
    c.rgb=clamp(c.rgb+n*uPost.w*.22*c.a,0.,1.);
  }
  if(uPost3.w>0.&&c.a>0.){
    // Tint, on the colour before its alpha: 'color' keeps each character's lightness and takes the tint's hue.
    vec3 rgb=c.rgb/c.a,t=uTint.rgb,m;
    float lum=dot(rgb,vec3(.299,.587,.114));
    if(uTint.w<.5)m=clamp(t+(lum-dot(t,vec3(.299,.587,.114))),0.,1.);
    else if(uTint.w<1.5)m=rgb*t;
    else if(uTint.w<2.5)m=1.-(1.-rgb)*(1.-t);
    else m=mix(2.*rgb*t,1.-2.*(1.-rgb)*(1.-t),step(.5,rgb));
    c.rgb=mix(rgb,m,uPost3.w)*c.a;
  }
  if(uPost3.z>0.){
    // Film dust: sparse specks and short hairs of the ink, drifting to new places twice a second.
    vec2 g=floor(frag/max(2.,uPitch.y*.2));float tt=floor(uPost2.z*2.);
    float speck=step(1.-uPost3.z*.004,hash(g+tt*vec2(17.,29.)));
    vec2 h=floor(frag/vec2(max(2.,uPitch.y*.15),uPitch.y*3.));
    float hair=step(1.-uPost3.z*.0015,hash(h+tt*vec2(5.,11.)+3.))*step(abs(fract(frag.x/max(2.,uPitch.y*.15))-.5),.18);
    float k=max(speck,hair)*.7;
    c=vec4(c.rgb+uFade.rgb*k*(1.-c.a),c.a+k*(1.-c.a));
  }
  if(uPost3.x>0.){
    // Vignette: the drawn layer fades toward the edges, so it works over a light page and a dark one alike.
    vec2 q=frag/uResolution-.5;
    c*=1.-uPost3.x*smoothstep(.18,.72,length(q*vec2(uResolution.x/uResolution.y,1.)*.75));
  }
  outColor=c;
}`,ds=new Map;n0={gravity:$l,ripple:e0,scatter:t0},ps=`
      vec2 e = cellUv * 1.25;
      const vec3 Y = vec3(.2126, .7152, .0722);
      float hl = dot(sourceBlur(uv - vec2(e.x, 0.), 1.), Y), hr = dot(sourceBlur(uv + vec2(e.x, 0.), 1.), Y);
      float hu = dot(sourceBlur(uv - vec2(0., e.y), 1.), Y), hd = dot(sourceBlur(uv + vec2(0., e.y), 1.), Y);
      vec3 n = normalize(vec3((hl - hr) * 2.6 * params.relief + normal.x * .9, (hu - hd) * 2.6 * params.relief + normal.y * .9, 1.));`,a0={"liquid-glass":{params:{radius:.22,strength:1.42,dispersion:.41,tint:.27},displace:`
      vec2 d = (uv - pointer) * vec2(aspect, 1.), v = velocity * vec2(aspect, 1.);
      float sp = length(v);
      vec2 dir = sp > 1e-3 ? v / sp : vec2(1., 0.);
      vec2 q = vec2(dot(d, dir) / (1. + min(sp * .5, .7)), dot(d, vec2(-dir.y, dir.x)));
      float r = length(q) / params.radius, dome = sqrt(max(0., 1. - r * r));
      at -= (uv - pointer) * (1. - smoothstep(.0, 1., r)) * (.3 + .3 * dome) * params.strength * pointerOn;`,shade:`
      vec2 d = (uv - pointer) * vec2(aspect, 1.), v = velocity * vec2(aspect, 1.);
      float sp = length(v);
      vec2 dir = sp > 1e-3 ? v / sp : vec2(1., 0.);
      vec2 q = vec2(dot(d, dir) / (1. + min(sp * .5, .7)), dot(d, vec2(-dir.y, dir.x)));
      float r = length(q) / params.radius, dome = sqrt(max(0., 1. - r * r));
      float inside = (1. - smoothstep(.86, 1., r)) * pointerOn, rim = exp(-pow((r - .93) / .085, 2.)) * pointerOn;
      vec3 nrm = normalize(vec3(r > 1e-4 ? q / length(q) * min(r, 1.) : vec2(0.), dome + .05));
      float spec = pow(max(0., dot(nrm, normalize(vec3(-.42, -.58, .7)))), 28.) * inside;
      // The rim splits light: red outside, blue inside, as a lens edge does.
      vec2 radial = uv - pointer;
      float off = params.dispersion * .05;
      vec3 split = vec3(source(uv + radial * off).r, source(uv).g, source(uv - radial * off).b);
      float hue = clamp(r * 1.6 - .9, 0., 1.);
      vec3 fringe = mix(vec3(.25, .55, 1.), vec3(1., .42, .62), hue);
      float shadow = exp(-pow((r - 1.12) / .1, 2.)) * pointerOn;
      tone = clamp(tone * (1. + .3 * inside) * (1. - .45 * shadow * params.strength) + (rim * .75 + spec * 1.5) * params.strength, 0., 1.);
      ink = mix(mix(split * 1.35, fringe, .6), vec3(1.), clamp(spec * 1.5, 0., 1.));
      inkAmount = clamp((rim + spec * 1.2) * params.tint * 1.6, 0., 1.);`},"gold-burnish":{params:{radius:.24,strength:1,tint:.6,relief:.73},shade:`${ps}
      vec3 L = normalize(vec3((pointer - uv) * vec2(aspect, 1.), .28));
      float diff = max(0., dot(n, L)), spec = pow(max(0., dot(n, normalize(L + vec3(0., 0., 1.)))), 14.);
      float brush = .72 + .28 * noise(vec2(uv.y * 520., uv.x * 9.));
      float k = exp(-pow(length((uv - pointer) * vec2(aspect, 1.)) / params.radius, 2.)) * pointerOn * params.strength;
      tone = clamp(tone * (1. + .35 * k) + k * (spec * 1.3 * brush + (diff - .5) * .45), 0., 1.);
      ink = mix(vec3(.8, .55, .17), vec3(1., .93, .7), clamp(spec * 1.4, 0., 1.));
      inkAmount = clamp(k * params.tint * (.75 + .5 * spec) * 1.3, 0., 1.);`},"studio-light":{params:{radius:.42,strength:.62,relief:.75,height:.57},shade:`${ps}
      vec3 L = normalize(vec3((pointer - uv) * vec2(aspect, 1.), params.height));
      float diff = dot(n, L), spec = pow(max(0., dot(n, normalize(L + vec3(0., 0., 1.)))), 48.);
      float k = smoothstep(params.radius * 1.6, 0., length((uv - pointer) * vec2(aspect, 1.))) * pointerOn * params.strength;
      tone = clamp(mix(tone, tone * (.3 + 1.25 * max(0., diff)) + spec * .9, k), 0., 1.);`},"silk-fold":{params:{radius:.27,strength:.89,folds:.58,tint:.29},displace:`
      vec2 d = (uv - pointer) * vec2(aspect, 1.);
      float k = exp(-dot(d, d) / (params.radius * params.radius)) * pointerOn;
      float sp = min(length(velocity), 3.);
      vec2 dir = sp > 1e-3 ? velocity / length(velocity) : vec2(0.), perp = vec2(-dir.y, dir.x);
      float fold = sin(dot(d, perp) * 42. * params.folds + time * 1.6 * motion);
      at -= (dir * min(sp, 1.5) * .012 + perp * fold * .005 * min(1., sp + .2)) * k * params.strength;`,shade:`
      vec2 d = (uv - pointer) * vec2(aspect, 1.);
      float k = exp(-dot(d, d) / (params.radius * params.radius)) * pointerOn;
      float sp = min(length(velocity), 3.);
      vec2 dir = sp > 1e-3 ? velocity / length(velocity) : vec2(0.), perp = vec2(-dir.y, dir.x);
      float fold = sin(dot(d, perp) * 42. * params.folds + time * 1.6 * motion);
      float sheen = pow(fold * .5 + .5, 3.) * k * min(1., sp * .8 + .15) * params.strength;
      tone = clamp(tone + sheen * .9 - (1. - fold) * .06 * k, 0., 1.);
      ink = mix(vec3(.78, .74, .92), vec3(1., .97, .93), fold * .5 + .5);
      inkAmount = clamp(sheen * params.tint * 2.4, 0., 1.);`}},ia=e=>`
      for (int i = 0; i < 4; i++) {
        vec4 t = tapAt(i);
        if (t.w <= 0.) continue;
        vec2 d = (uv - t.xy) * vec2(aspect, 1.);
        float r = length(d) + 1e-4;
        ${e}
      }`,r0={"liquid-glass":{params:{speed:1.16,width:.04,strength:1.16,tint:.64},displace:ia(`
        float x = (r - t.z * params.speed) / params.width;
        float w = -x * exp(-x * x) * t.w * exp(-t.z * 1.4);
        at += (d / r) / vec2(aspect, 1.) * w * params.width * .7 * params.strength * motion;`),shade:`
      float crestAll = 0., glint = 0., hueAll = 0.;${ia(`
        float x = (r - t.z * params.speed) / params.width;
        float fade = t.w * exp(-t.z * 1.4);
        float crest = exp(-x * x) * fade;
        crestAll += crest; hueAll += x * crest;
        glint += pow(max(0., dot(d / r, normalize(vec2(-.6, -.8)))), 3.) * crest * smoothstep(.4, 0., abs(x + .35));`)}
      float h = clamp(hueAll / max(crestAll, 1e-3) * .5 + .5, 0., 1.);
      tone = clamp(tone + (crestAll * .8 + glint * 1.4) * params.strength, 0., 1.);
      ink = mix(mix(vec3(1., .45, .6), vec3(.3, .6, 1.), h), vec3(1.), clamp(glint, 0., 1.));
      inkAmount = clamp(crestAll * params.tint * 1.5 + glint * .6, 0., 1.);`},"gold-bloom":{params:{speed:.46,width:.04,strength:.84,tint:1.06,depthBend:1.78},shade:`
      float bloom = 0., crestAll = 0.;${ia(`
        vec4 td = depthAt(t.xy);
        float geo = r + abs(depth - td.r) * params.depthBend * .35 + abs(subject - td.a) * .12;
        float front = t.z * params.speed, fade = t.w * exp(-t.z * 1.25);
        float crest = exp(-pow((geo - front) / params.width, 2.)) * fade;
        crestAll += crest;
        bloom += crest + smoothstep(front, front - params.width * 4., geo) * exp(-t.z * 2.2) * t.w * .35;`)}
      float spark = step(.86, hash(cell + floor(time * 18.))) * crestAll;
      tone = clamp(tone * (1. + bloom * .6) + (bloom * .85 + spark * .7) * params.strength, 0., 1.);
      glyph += floor(crestAll * 2. + .5);
      ink = mix(vec3(.74, .5, .16), vec3(1., .9, .6), clamp(crestAll + spark, 0., 1.));
      inkAmount = clamp(bloom * params.tint * 1.5, 0., 1.);`},"ink-drop":{params:{size:.37,life:3.03,strength:.71,tint:.43},shade:`
      float blot = 0., edge = 0.;${ia(`
        float grow = params.size * (1. - exp(-t.z * 2.6));
        float ragged = grow * (1. + (fbm(uv * 11. + t.xy * 17.) - .5) * .55);
        float fade = t.w * exp(-pow(t.z / params.life, 2.));
        float b = smoothstep(ragged, ragged - .025, r) * fade;
        blot = max(blot, b);
        edge = max(edge, exp(-pow((r - ragged) / .012, 2.)) * fade);`)}
      tone = clamp(mix(tone, max(tone, .9), blot * params.strength) + edge * .25, 0., 1.);
      glyph += floor(blot * 2. + .5);
      ink = mix(vec3(.1, .2, .78), vec3(.04, .08, .4), edge);
      inkAmount = clamp(max(blot, edge) * params.tint, 0., 1.);`},"silk-sweep":{params:{speed:.37,width:.18,strength:.63,tint:.45,depthBend:1.07},shade:`
      float band = 0.;${ia(`
        vec4 td = depthAt(t.xy);
        float geo = r + abs(depth - td.r) * params.depthBend * .3;
        float x = (geo - t.z * params.speed) / params.width;
        band += exp(-x * x) * t.w * exp(-t.z * 1.1) * (x < 0. ? 1. : .6);`)}
      float threads = .65 + .35 * sin((uv.x * aspect + uv.y) * 260. + noise(uv * 40.) * 6.);
      tone = clamp(tone * (1. + band * .5) + band * threads * 1. * params.strength, 0., 1.);
      ink = mix(vec3(.82, .8, .96), vec3(1., .98, .95), threads);
      inkAmount = clamp(band * params.tint * 1.8, 0., 1.);`},"glyph-decode":{params:{speed:.38,width:.05,strength:.6,steps:9},shade:`
      float ringAll = 0.;${ia(`
        float x = (r - t.z * params.speed) / params.width;
        ringAll += exp(-x * x * (x > 0. ? 3. : .6)) * t.w * exp(-t.z * 1.2);`)}
      float roll = hash(cell + floor(time * 22.) * motion);
      glyph += floor((roll - .5) * 2. * params.steps * clamp(ringAll, 0., 1.) * params.strength + .5);
      tone = clamp(tone + ringAll * (.25 + .55 * roll) * params.strength, 0., 1.);`}},o0=new Set(["hover-gold-burnish","hover-studio-light","tap-gold-bloom","tap-silk-sweep"]),ha=new Map,js=(e,n)=>(ha.has(e)||ha.set(e,Ka({name:e,params:{...n.params},displace:n.displace,shade:n.shade,depth:o0.has(e)})),ha.get(e));s0=["gravity","ripple","scatter","liquid-glass","gold-burnish","studio-light","silk-fold"],l0=["liquid-glass","gold-bloom","ink-drop","silk-sweep","glyph-decode"],Ko=e=>s0.includes(e),Pr=e=>l0.includes(e),Dn=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform vec2 uTexel;
out vec4 outColor;
vec2 here(){return gl_FragCoord.xy*uTexel;}
`,c0=Dn+`
uniform sampler2D uVelocity;
uniform vec2 uFrom, uTo, uForce;
uniform float uAspect, uRadius;
float segment(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-8),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 uv=here(),scale=vec2(uAspect,1.);
  float d=segment(uv*scale,uFrom*scale,uTo*scale);
  outColor=vec4(texture(uVelocity,uv).xy+uForce*exp(-d*d/(uRadius*uRadius)),0.,1.);
}`,u0=Dn+`
uniform sampler2D uVelocity;
void main(){
  vec2 uv=here();
  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).y,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).y;
  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).x,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4(.5*(r-l-t+b),0.,0.,1.);
}`,f0=Dn+`
uniform sampler2D uVelocity, uCurl;
uniform float uStrength, uDt;
void main(){
  vec2 uv=here();
  float l=texture(uCurl,uv-vec2(uTexel.x,0.)).x,r=texture(uCurl,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uCurl,uv+vec2(0.,uTexel.y)).x,b=texture(uCurl,uv-vec2(0.,uTexel.y)).x,c=texture(uCurl,uv).x;
  vec2 force=.5*vec2(abs(t)-abs(b),abs(r)-abs(l));
  force=force/(length(force)+1e-4)*uStrength*c;
  force.y=-force.y;
  outColor=vec4(clamp(texture(uVelocity,uv).xy+force*uDt,-1000.,1000.),0.,1.);
}`,h0=Dn+`
uniform sampler2D uVelocity;
void main(){
  vec2 uv=here(),c=texture(uVelocity,uv).xy;
  float l=texture(uVelocity,uv-vec2(uTexel.x,0.)).x,r=texture(uVelocity,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uVelocity,uv+vec2(0.,uTexel.y)).y,b=texture(uVelocity,uv-vec2(0.,uTexel.y)).y;
  if(uv.x-uTexel.x<0.)l=-c.x;
  if(uv.x+uTexel.x>1.)r=-c.x;
  if(uv.y+uTexel.y>1.)t=-c.y;
  if(uv.y-uTexel.y<0.)b=-c.y;
  outColor=vec4(.5*(r-l+t-b),0.,0.,1.);
}`,d0=Dn+`
uniform sampler2D uSource;
uniform float uAmount;
void main(){outColor=vec4(texture(uSource,here()).x*uAmount,0.,0.,1.);}`,p0=Dn+`
uniform sampler2D uPressure, uDivergence;
void main(){
  vec2 uv=here();
  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4((l+r+b+t-texture(uDivergence,uv).x)*.25,0.,0.,1.);
}`,m0=Dn+`
uniform sampler2D uPressure, uVelocity;
void main(){
  vec2 uv=here();
  float l=texture(uPressure,uv-vec2(uTexel.x,0.)).x,r=texture(uPressure,uv+vec2(uTexel.x,0.)).x;
  float t=texture(uPressure,uv+vec2(0.,uTexel.y)).x,b=texture(uPressure,uv-vec2(0.,uTexel.y)).x;
  outColor=vec4(texture(uVelocity,uv).xy-vec2(r-l,t-b),0.,1.);
}`,g0=Dn+`
uniform sampler2D uVelocity;
uniform float uDt, uDissipation;
void main(){
  vec2 uv=here();
  vec2 back=uv-uDt*texture(uVelocity,uv).xy*uTexel;
  outColor=vec4(texture(uVelocity,back).xy/(1.+uDissipation*uDt),0.,1.);
}`;qs=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uSource;
uniform int uLevel;
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
`,v0=`${qs}
uniform ivec2 uSize;
out vec4 o;
void main(){
  int ring=max(1,int(floor(float(min(uSize.x,uSize.y))*.03+.5)));
  float clear=0.,sum=0.,square=0.,count=0.;
  for(int y=0;y<128;y++){
    if(y>=uSize.y)break;
    for(int x=0;x<128;x++){
      if(x>=uSize.x)break;
      vec4 c=texelFetch(uSource,ivec2(x,y),uLevel);
      if(c.a*255.<249.5)clear+=1.;
      if(x>=ring&&y>=ring&&x<uSize.x-ring&&y<uSize.y-ring)continue;
      float l=lum(c.rgb);sum+=l;square+=l*l;count+=1.;
    }
  }
  float ground=sum/max(1.,count);
  o=vec4(clear/float(uSize.x*uSize.y),ground,sqrt(max(0.,square/max(1.,count)-ground*ground)),1.);
}`,x0=`${qs}
uniform sampler2D uStats;
out vec4 o;
void main(){
  vec4 stats=texelFetch(uStats,ivec2(0),0);
  vec4 c=texelFetch(uSource,ivec2(gl_FragCoord.xy),uLevel);
  if(stats.x>.01){o=vec4(0.,0.,0.,c.a);return;}
  if(stats.z>=.07){o=vec4(1.,0.,0.,1.);return;}
  float t=clamp((abs(lum(c.rgb)-stats.y)-.035)/.12,0.,1.);
  o=vec4(0.,0.,0.,t*t*(3.-2.*t));
}`,zo=new WeakMap,da=new Set,ms=new Set,Cn=0,Jo=0,gs=null,Dr=120,Ys=new Float64Array(Dr),pa=0,Ks=(e=pa)=>{let n=Math.min(e,pa),t=new Array(n);for(let r=0;r<n;r++)t[r]=Ys[(Ga-n+r)%Dr];return t},ca=0,Ga=0,Na=1,xr=0,vs=0;Js=()=>Na;xs=1e3/60,ws=-1/0;qa=new Set,_o=new Set,$o=new Set,ei=new Set,ti=new Set,Br=new Map,No=!1,ys=null,wr=null,yr=null,Ra=null,Ms=e=>{let n=null;for(let t of qa){if(t.target===window){(!t.near||t.near()||t.inside)&&t.move(e);continue}n??(n=e.composedPath()),n.includes(t.target)?(t.inside=!0,t.move(e)):t.inside&&(t.inside=!1,t.leave())}},y0=()=>{for(let e of qa)e.inside=!1,e.leave()},M0=()=>{for(let e of[..._o])e()},b0=()=>{for(let e of[...$o])e()},bs=()=>{for(let e of[...ei])e()},E0=e=>{for(let n of[...ti])n(e)},Es=e=>{Wo=-1,queueMicrotask?.(_s);let n=e.currentTarget??(typeof document>"u"?null:document);for(let t of[...(n&&Br.get(n))??[]])t()};ma=(e,n)=>(e.add(n),As(),()=>{e.delete(n)&&As()});ni=e=>ma(_o,e),ai=e=>ma($o,e),zr=e=>ma(ei,e);Wo=-1,Ho=null;ua=new Map,Oa=0;Pa=new Map,sa=null,Uo=new Map,$s=e=>n=>{for(let t of n)for(let r of[...e.get(t.target)??[]])r(t)},el=(e,n,t)=>{let r=e.get(n);return r?(r.add(t),!1):(e.set(n,new Set([t])),!0)},tl=(e,n,t)=>{let r=e.get(n);return!(!r?.delete(t)||r.size)&&(e.delete(n),!0)};Ts=new WeakMap;A0=268435456,Mr=[1,.85,.7,.58,.5],rl=class{constructor(e,n){this.gl=e,this.onChange=n,this.level=0,this.overloaded=!1,this.queries=[],this.open=null,this.drew=!1,this.gpuMs=[],this.cpuMs=[],this.changedAt=0,this.checkedAt=-1/0,this.frameNo=0,this.timer=e.getExtension("EXT_disjoint_timer_query_webgl2")}begin(){if(!this.drew&&(this.drew=!0,this.timer&&!this.open&&this.queries.length<4&&!(7&this.frameNo++))){let e=this.gl.createQuery();e&&(this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,e),this.open=e)}}end(e,n){let t=this.gl,r=this.timer;if(this.drew&&(this.cpuMs.push(n),this.cpuMs.length>60&&this.cpuMs.shift(),r&&this.open&&(t.endQuery(r.TIME_ELAPSED_EXT),this.queries.push({query:this.open,frame:e}),this.open=null)),this.drew=!1,r&&this.queries.length&&t.getQueryParameter(this.queries[0].query,t.QUERY_RESULT_AVAILABLE)){let o=t.getParameter(r.GPU_DISJOINT_EXT);for(;this.queries.length&&t.getQueryParameter(this.queries[0].query,t.QUERY_RESULT_AVAILABLE);){let{query:s}=this.queries.shift();o||(this.gpuMs.push(t.getQueryParameter(s,t.QUERY_RESULT)/1e6),this.gpuMs.length>60&&this.gpuMs.shift()),t.deleteQuery(s)}}this.adapt(e)}skip(){this.drew=!1}reset(){this.queries=[],this.open=null,this.gpuMs=[],this.cpuMs=[]}adapt(e){if(e-this.checkedAt<250)return;this.checkedAt=e;let n=Ws(),t=this.gpuMs.length>=5&&Math.min(...this.gpuMs.slice(-5))>1.5*n,r=this.gpuMs.length>=10||t?this.gpuMs:null,o;if(r)o=r.slice().sort((u,i)=>u-i)[Math.floor(.75*r.length)]/n;else{if(pa<30||this.cpuMs.length<10)return;let u=Ks(30).sort((l,h)=>l-h),i=this.cpuMs.slice().sort((l,h)=>l-h)[this.cpuMs.length>>1];o=u[Math.floor(.75*u.length)]/n>1.6&&i<.5*n?1:.5}if(this.overloaded=o>.8&&this.atMinimum,e-this.changedAt<(o>.8?800:4e3))return;let s=this.level;o>2?s=Mr.length-1:o>.8&&s<Mr.length-1?s++:o<.3&&s>0&&s--,s!==this.level&&(this.level=s,this.changedAt=e,this.gpuMs=[],this.cpuMs=[],this.onChange())}get scale(){return Mr[this.level]}get atMinimum(){return this.level===Mr.length-1}},T0=class{constructor(){this.lost=!1,this.programs=new Map,this.atlases=new Map,this.vertex=null,this.vao=null,this.clients=new Set,this.parallel=null,this.lostTimer=0,this.renderer="",this.forgetState=()=>{},this.onLost=e=>{e.preventDefault(),this.lost=!0,this.forgetState(),this.reset();for(let n of[...this.clients])n.lost();clearTimeout(this.lostTimer),this.lostTimer=setTimeout(()=>{if(this.lost){this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored);try{this.create()}catch{return}this.restored()}},1e3)},this.onRestored=()=>{clearTimeout(this.lostTimer),this.lost=!1,this.forgetState(),this.restored()},this.idleTimer=0,this.create()}create(){let e=null,n=null,t={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"};if(typeof document<"u"&&(e=document.createElement("canvas"),n=e.getContext("webgl2",t)),!n&&typeof OffscreenCanvas=="function")try{e=new OffscreenCanvas(1,1),n=e.getContext("webgl2",t)}catch{n=null}if(!n||!e)throw new Error("WebGL2 is not available for the glyph field.");this.canvas=e,this.gl=n,this.forgetState=al(n),this.lost=!1,e.width=e.height=1,this.parallel=n.getExtension("KHR_parallel_shader_compile");let r=this.frames?.level??0;this.frames=new rl(n,()=>{for(let u of[...this.clients])u.rescale()}),this.frames.level=r;let o=n.getExtension("WEBGL_debug_renderer_info");this.renderer=String(n.getParameter(o?o.UNMASKED_RENDERER_WEBGL:n.RENDERER)??""),e.addEventListener?.("webglcontextlost",this.onLost),e.addEventListener?.("webglcontextrestored",this.onRestored);let s=!n.getExtension("EXT_color_buffer_float")&&!n.getExtension("EXT_color_buffer_half_float");this.program(Xs(s)),this.program(Yo(0))}restored(){for(let e of[...this.clients])e.restored()}reset(){this.programs.clear(),this.atlases.clear(),this.vertex=null,this.vao=null,this.frames.reset()}join(e){this.clients.add(e),clearTimeout(this.idleTimer)}leave(e){this.clients.delete(e),this.clients.size?this.fit():(this.lost||(this.canvas.width=this.canvas.height=1,this.frames.level=0),clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.clients.size||this.dispose()},3e3))}dispose(){if(clearTimeout(this.lostTimer),this.canvas.removeEventListener?.("webglcontextlost",this.onLost),this.canvas.removeEventListener?.("webglcontextrestored",this.onRestored),!this.lost)try{this.gl.getExtension("WEBGL_lose_context")?.loseContext()}catch{}this.reset(),wn===this&&(wn=null)}program(e){let n=this.programs.get(e);if(n)return n;let t=this.gl,r=(i,l)=>{let h=t.createShader(i);return t.shaderSource(h,l),t.compileShader(h),h};this.vertex??(this.vertex=r(t.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`));let o=t.createProgram(),s=r(t.FRAGMENT_SHADER,e);t.attachShader(o,this.vertex),t.attachShader(o,s),t.linkProgram(o);let u={program:o,locations:null,fragment:s};return this.programs.set(e,u),u}linked(e,n=!1){if(e.locations)return!0;let t=this.gl;if(!n&&this.parallel&&!t.getProgramParameter(e.program,this.parallel.COMPLETION_STATUS_KHR))return!1;if(!t.getProgramParameter(e.program,t.LINK_STATUS)){if(t.isContextLost())return!1;throw new Error(e.fragment&&t.getShaderInfoLog(e.fragment)||t.getProgramInfoLog(e.program)||"Glyph field program failed to link.")}let r={};for(let o=t.getProgramParameter(e.program,t.ACTIVE_UNIFORMS)-1;o>=0;o--){let s=t.getActiveUniform(e.program,o).name.replace(/\[0\]$/,"");r[s]=t.getUniformLocation(e.program,s)}return e.locations=r,!0}get canCompileInParallel(){return!!this.parallel}vertexArray(){return this.vao??(this.vao=this.gl.createVertexArray())}atlas(e,n,t){let r=this.atlases.get(e);if(r)r.refs||(this.atlases.delete(e),this.atlases.set(e,r));else{let o=this.gl,s=o.createTexture();o.bindTexture(o.TEXTURE_2D,s);for(let[u,i]of[[o.TEXTURE_MIN_FILTER,o.NEAREST],[o.TEXTURE_MAG_FILTER,o.NEAREST],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]])o.texParameteri(o.TEXTURE_2D,u,i);r={key:e,texture:s,refs:0,final:!1,users:new Set,bytes:0},this.atlases.set(e,r),this.paintAtlas(r,n)}return r.refs++,r.users.add(t),r}hasAtlas(e){return this.atlases.has(e)}paintAtlas(e,n){let t=this.gl,{image:r,final:o}=n();t.bindTexture(t.TEXTURE_2D,e.texture),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,r),e.bytes=r.width*r.height*4,e.final=o;for(let s of[...e.users])s()}releaseAtlas(e,n){e&&e.users.delete(n)&&(--e.refs>0||this.evictAtlases())}evictAtlases(){let e=[...this.atlases.values()].filter(t=>!t.refs),n=e.length-32;for(let t of e){if(n<=0&&!this.overBudget)break;n--,this.atlases.delete(t.key),this.lost||this.gl.deleteTexture(t.texture)}}fit(){if(this.lost)return;let e=1,n=1;for(let o of this.clients){let[s,u]=o.size();e=Math.max(e,s),n=Math.max(n,u)}let t=this.canvas,r=o=>256*Math.ceil(o/256);t.width*t.height>r(e)*r(n)*2&&(t.width=r(e),t.height=r(n))}get bytes(){let e=this.canvas.width*this.canvas.height*4*2;for(let n of this.clients)e+=n.bytes();for(let n of this.atlases.values())e+=n.bytes;return e}get overBudget(){return this.bytes>A0}get roomy(){return this.bytes<2281701376e-1}begin(e,n){let t=this.canvas;if(t.width<e||t.height<n){let r=o=>256*Math.ceil(o/256);t.width=Math.max(t.width,r(e)),t.height=Math.max(t.height,r(n))}this.frames.begin()}present(e,n,t){e.globalCompositeOperation="copy",e.imageSmoothingEnabled=!1,e.drawImage(this.canvas,0,this.canvas.height-t,n,t,0,0,n,t)}endFrame(e){this.lost?this.frames.skip():this.frames.end(e,performance.now()-Jo)}get level(){return this.frames.level}get overloaded(){return this.frames.overloaded}get scale(){return this.frames.scale}get atMinimum(){return this.frames.atMinimum}},wn=null,ks=!1;ol=()=>wn,il=new WeakSet,sl=e=>il.has(e),k0=/^[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]|^[\u{20000}-\u{3fffd}]/u,ll=e=>k0.test(e),S0=class{constructor(e,n,t){this.previous=null,this.peak=0,this.width=e,this.height=n,this.span=t??Math.min(e,n);let r=e*n;this.pixels=new Uint8Array(4*r),this.signal=new Float32Array(r),this.offsetX=new Float32Array(r),this.offsetY=new Float32Array(r),this.driftX=new Float32Array(r),this.driftY=new Float32Array(r),this.u=new Float32Array(r),this.v=new Float32Array(r),this.ink=new Float32Array(r),this.a=new Float32Array(r),this.b=new Float32Array(r),this.c=new Float32Array(r),this.pressure=new Float32Array(r),this.pressureNext=new Float32Array(r),this.divergence=new Float32Array(r),this.curl=new Float32Array(r)}get active(){return this.peak>2e-4}clear(){for(let e of[this.u,this.v,this.ink,this.a,this.b,this.c,this.pressure,this.pressureNext,this.divergence,this.curl,this.signal,this.pixels,this.offsetX,this.offsetY,this.driftX,this.driftY])e.fill(0);this.previous=null,this.peak=0}leave(){this.previous=null}move(e,n,t,r=performance.now()){if(!Number.isFinite(e+n+t+r))return;e=Math.max(0,Math.min(1,e)),n=Math.max(0,Math.min(1,n)),t=Math.max(.1,Math.min(1,t));let o=this.previous;if(this.previous={x:e,y:n,time:r},!o)return;let s=(e-o.x)*(this.width-1),u=(n-o.y)*(this.height-1),i=Math.hypot(s,u);if(i<.001)return;let l=this.span,h=r>o.time?Math.max(1/240,(r-o.time)/1e3):1/60,f=Math.min(12,i/l/h),m=1-Math.exp(-f/2.2),A=l*(.022+.075*t)*(.65+.95*m),p=Math.min(128,Math.max(1,Math.ceil(i/(.4*A)))),d=i/A*(.32+.22*m)/p,w=s/i,S=u/i,a=-S,N=w,ne=i*(2+18*m)/p;for(let J=0;J<p;J++){let me=(J+.5)/p,Ue=(o.x+(e-o.x)*me)*(this.width-1),Fe=(o.y+(n-o.y)*me)*(this.height-1),Ie=Math.max(1,Math.floor(Ue-3*A)),E=Math.min(this.width-2,Math.ceil(Ue+3*A)),T=Math.max(1,Math.floor(Fe-3*A)),L=Math.min(this.height-2,Math.ceil(Fe+3*A));for(let W=T;W<=L;W++)for(let R=Ie;R<=E;R++){let Q=((R-Ue)*w+(W-Fe)*S)/A,ae=((R-Ue)*a+(W-Fe)*N)/A,le=Math.exp(-Q*Q*.65-ae*ae*1.7),ie=W*this.width+R;this.ink[ie]=1-(1-this.ink[ie])*Math.exp(-le*d);let Me=1-ae*ae*.55,ke=Q*ae*.7;this.u[ie]=Math.max(-80,Math.min(80,this.u[ie]+(w*Me+a*ke)*le*ne)),this.v[ie]=Math.max(-80,Math.min(80,this.v[ie]+(S*Me+N*ke)*le*ne))}}this.peak=1}read(e,n,t){let r=0|(n=Math.max(.5,Math.min(this.width-1.5,n))),o=0|(t=Math.max(.5,Math.min(this.height-1.5,t))),s=n-r,u=t-o,i=o*this.width+r;return(e[i]*(1-s)+e[i+1]*s)*(1-u)+(e[i+this.width]*(1-s)+e[i+this.width+1]*s)*u}sample(e,n){return this.read(this.signal,e*(this.width-1),n*(this.height-1))}displacement(e,n,t){t[0]=this.read(this.offsetX,e*(this.width-1),n*(this.height-1)),t[1]=this.read(this.offsetY,e*(this.width-1),n*(this.height-1))}step(e){if(!this.active||!Number.isFinite(e))return;let n=Math.max(0,Math.min(.05,e)),t=this.width,r=this.height;for(;n>1e-7;){let o=Math.min(.016666666666666666,n);n-=o;let s=Math.exp(-1.9*o),u=Math.exp(-3.2*o);for(let l=1;l<r-1;l++)for(let h=1;h<t-1;h++){let f=l*t+h,m=Math.max(.5,Math.min(t-1.5,h-this.u[f]*o)),A=Math.max(.5,Math.min(r-1.5,l-this.v[f]*o)),p=0|m,d=0|A,w=m-p,S=A-d,a=d*t+p,N=(1-w)*(1-S),ne=w*(1-S),J=(1-w)*S,me=w*S;this.a[f]=(this.u[a]*N+this.u[a+1]*ne+this.u[a+t]*J+this.u[a+t+1]*me)*s,this.b[f]=(this.v[a]*N+this.v[a+1]*ne+this.v[a+t]*J+this.v[a+t+1]*me)*s,this.c[f]=(this.ink[a]*N+this.ink[a+1]*ne+this.ink[a+t]*J+this.ink[a+t+1]*me)*u}[this.u,this.a]=[this.a,this.u],[this.v,this.b]=[this.b,this.v],[this.ink,this.c]=[this.c,this.ink];for(let l=1;l<r-1;l++)for(let h=1;h<t-1;h++){let f=l*t+h;this.curl[f]=.5*(this.v[f+1]-this.v[f-1]-this.u[f+t]+this.u[f-t])}for(let l=1;l<r-1;l++)for(let h=1;h<t-1;h++){let f=l*t+h,m=Math.abs(this.curl[f+1])-Math.abs(this.curl[f-1]),A=Math.abs(this.curl[f+t])-Math.abs(this.curl[f-t]),p=Math.hypot(m,A)+1e-4,d=this.curl[f]*o*10,w=Math.hypot(this.u[f],this.v[f]);this.u[f]+=A/p*d,this.v[f]-=m/p*d;let S=Math.min(1,w/(Math.hypot(this.u[f],this.v[f])+1e-6));this.u[f]*=S,this.v[f]*=S,this.divergence[f]=-.5*(this.u[f+1]-this.u[f-1]+this.v[f+t]-this.v[f-t])}this.pressure.fill(0);for(let l=0;l<4;l++){for(let h=1;h<r-1;h++)for(let f=1;f<t-1;f++){let m=h*t+f;this.pressureNext[m]=.25*(this.divergence[m]+this.pressure[m-1]+this.pressure[m+1]+this.pressure[m-t]+this.pressure[m+t])}[this.pressure,this.pressureNext]=[this.pressureNext,this.pressure]}let i=0;for(let l=1;l<r-1;l++)for(let h=1;h<t-1;h++){let f=l*t+h;this.u[f]=Math.max(-80,Math.min(80,this.u[f]-.5*(this.pressure[f+1]-this.pressure[f-1]))),this.v[f]=Math.max(-80,Math.min(80,this.v[f]-.5*(this.pressure[f+t]-this.pressure[f-t]))),this.driftX[f]+=(3.6*this.u[f]-58*this.offsetX[f]-12*this.driftX[f])*o,this.driftY[f]+=(3.6*this.v[f]-58*this.offsetY[f]-12*this.driftY[f])*o,this.offsetX[f]=Math.max(-2,Math.min(2,this.offsetX[f]+this.driftX[f]*o)),this.offsetY[f]=Math.max(-2,Math.min(2,this.offsetY[f]+this.driftY[f]*o)),this.signal[f]=1-Math.exp(.06*-Math.hypot(this.u[f],this.v[f])-.16*this.ink[f]),i=Math.max(i,this.signal[f])}this.peak=i}if(this.active)for(let o=0;o<this.ink.length;o++){let s=Math.round(65535*Math.min(1,this.signal[o]));this.pixels[4*o]=s>>>8,this.pixels[4*o+1]=255&s,this.pixels[4*o+2]=Math.round(128+63.5*this.offsetX[o]),this.pixels[4*o+3]=Math.round(128+63.5*this.offsetY[o])}else this.clear()}};Oo=new Float32Array(0);br=e=>e<0?0:e>1?1:e,Zo=e=>e<=-3?0:e>=3?e:e*(e+3)/6,Ss=new WeakMap;B0=e=>e<0?0:e>1?1:e,Bs=e=>1/(1+Math.exp(-e)),C0={channels:[24,32,48],weightsB64:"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",layers:[{name:"stem",shape:[24,16,1,1],dilation:1,groups:1,scale:[.007765,.004295,.003763,.004847,.00686,.002799,.004795,.003492,.004368,.009102,.006414,.006763,.003809,.004763,.003316,.005242,.003964,.003699,.007256,.003459,.005462,.005377,.004727,.008489],bias:[.07757,-.05202,-.14808,.11113,-.15176,-.02795,.07132,-.1519,-.07628,.11743,.28978,-.16471,-.02394,.06179,-.14768,-.22073,.24582,.01748,.02088,.04293,.06296,.10637,.29037,.1043]},{name:"e1a_dw",shape:[24,1,3,3],dilation:1,groups:24,scale:[.006644,.004447,.004214,.006014,.002715,.003442,.003953,.003874,.002584,.003785,.002883,.004843,.001788,.003154,.003895,.002611,.002268,.004237,.004561,.002901,.003318,.002519,.004052,.002615],bias:[.14448,.05706,-.25744,-.07782,.01574,.2411,.03124,-.08522,-.0978,.13706,-.34316,.14283,.29015,-.07471,.13334,-.03834,-.12367,-.17313,-.12263,-.14592,.27819,.18567,.10989,.09643]},{name:"e1a_pw",shape:[24,24,1,1],dilation:1,groups:1,scale:[.004254,.003997,.002767,.003074,.005351,.004644,.003354,.002467,.002318,.00295,.006597,.00179,.003085,.003113,.003134,.00343,.004729,.003949,.006176,.002813,.003946,.003652,.004187,.003145],bias:[-.13344,.11414,-.13276,-.04317,.04896,.16717,-.10642,.07118,-.01483,.09221,.10577,.11982,.10581,-.06335,-.03225,.04049,.17749,-.09142,-.12007,.22339,.05759,.19754,.19901,.1788]},{name:"e1b_dw",shape:[24,1,3,3],dilation:2,groups:24,scale:[.003873,.004529,.004993,.003272,.003508,.002865,.002538,.001889,.003025,.003064,.003077,.003047,.00289,.002472,.003815,.002402,.003089,.002815,.004366,.003214,.003728,.003881,.004977,.00471],bias:[-.01627,.30837,.15677,.11573,-.06566,-.06209,-.03645,.08037,.03971,.23503,-.15976,.00445,-.02163,.17573,.2761,-.29983,-.15149,-.26656,.16885,.0057,.14919,.0744,-.00912,-.18949]},{name:"e1b_pw",shape:[24,24,1,1],dilation:1,groups:1,scale:[.002628,.001773,.002199,.002083,.003535,.002831,.001868,.002393,.002649,.002779,.003698,.002834,.002166,.002386,.002484,.002517,.002848,.00391,.00422,.002144,.002324,.002376,.002285,.002613],bias:[.1415,-.08616,.14205,.17381,-.04634,.13491,.00585,-.04852,-.08988,.04516,.01819,.12005,.25348,.23555,-.0341,-.16466,.04223,.06673,-.08582,-.10698,-.1211,-.1053,.02842,-.02993]},{name:"e2_in",shape:[32,24,1,1],dilation:1,groups:1,scale:[.003598,.002244,.004868,.003334,.002446,.002793,.002423,.003592,.005041,.00418,.007695,.005171,.003682,.004872,.00492,.008483,.005573,.005612,.003156,.005195,.003772,.004395,.003171,.004017,.008266,.00678,.004368,.00369,.002394,.005223,.004835,.004368],bias:[.05102,.03841,.03142,-.09276,-.02637,-.03494,.1378,-.11551,-.07918,.22141,-.2028,-.22774,-.22785,.11842,.28534,.1213,.16104,.2609,-.05516,.13811,.25961,-.07656,-.08771,.20174,.03798,.15428,.22977,-.04939,-.14421,.07897,-.11298,-.01201]},{name:"e2a_dw",shape:[32,1,3,3],dilation:1,groups:32,scale:[.004076,.003943,.004306,.005085,.002855,.003194,.003986,.004939,.004703,.001447,.00519,.004915,.004482,.004243,.003487,.002993,.006397,.002561,.006313,.003389,.005043,.002983,.00539,.003096,.006824,.003816,.004743,.006589,.004802,.003781,.003664,.003909],bias:[-.05541,.04859,-.01119,-.23958,-.03571,.2553,-.02917,.15064,-.3318,.01435,-.1677,-.02175,-.35664,-.09117,-.2229,-.18878,.2418,-.1624,-.07989,.06058,.1337,-.03579,.21709,-.08658,-.03076,-.09491,.09531,-.03961,.08692,.05853,.14245,.18531]},{name:"e2a_pw",shape:[32,32,1,1],dilation:1,groups:1,scale:[.003333,.003126,.002922,.003807,.003611,.003051,.005515,.00238,.003194,.003866,.006246,.003626,.006136,.00897,.002802,.005,.002225,.00366,.003341,.006067,.00336,.002365,.004703,.003767,.003298,.004153,.004406,.006016,.004542,.003706,.003582,.003007],bias:[-.07518,-.0296,.02733,-.08779,-.09044,-.22462,.26394,-.22609,.21382,.06069,-.03138,-.23839,-.15425,-.00584,.1534,-.20814,.11698,.09847,.02707,.21811,.01805,.03061,-.16884,.12268,.08334,-.0489,-.08485,.27871,-.01874,.0159,.13112,.03938]},{name:"e2b_dw",shape:[32,1,3,3],dilation:2,groups:32,scale:[.002907,.002935,.004263,.003301,.00267,.00356,.00517,.00492,.003045,.003388,.00436,.003817,.003222,.005598,.00325,.003396,.004885,.003999,.004581,.003145,.003362,.003277,.003796,.004846,.004698,.00518,.005679,.003788,.004093,.004527,.003098,.00311],bias:[-.03622,.31436,.08037,-.21624,-.12411,.19116,.18681,-.00573,.06271,-.0212,-.02423,-.05382,.14671,.11713,-.23621,-.07943,-.25051,.17684,.2792,-.13581,.00532,.07016,-.02582,-.16394,-.05091,.32429,.09819,.11389,-.03308,-.02278,.27032,.20926]},{name:"e2b_pw",shape:[32,32,1,1],dilation:1,groups:1,scale:[.005448,.002651,.002368,.002388,.007671,.00337,.004468,.003777,.002954,.002414,.00391,.006704,.006867,.004026,.003579,.003391,.002967,.003017,.002844,.003532,.002487,.003587,.004044,.002786,.002137,.002609,.003259,.003076,.003775,.005955,.002324,.002653],bias:[-.12562,-.24188,.17423,.04511,.15417,-.24643,.03182,.06198,.1782,.00574,-.06319,.02282,.22582,.05119,.1349,.13347,-.02288,.12002,.11369,.0993,.17782,.09155,.12808,-.1065,.16899,.0704,-.07158,.02994,.07257,.08872,-.04909,.14953]},{name:"e3_in",shape:[48,32,1,1],dilation:1,groups:1,scale:[.003785,.004045,.004383,.008817,.007672,.005168,.003831,.003404,.004858,.005395,.003804,.003548,.00428,.005253,.006066,.005192,.004933,.003991,.003067,.004697,.007494,.00717,.004418,.006375,.004543,.002929,.003237,.002761,.004363,.005395,.003647,.004183,.005826,.004321,.00602,.008399,.004002,.004116,.006155,.002918,.003682,.004415,.004315,.004075,.003856,.004991,.005548,.004024],bias:[.10363,-.41785,-.08789,.155,-.28351,-.34131,.24065,-.28265,-.06466,.25696,.08988,-.10613,.20808,.16755,.07854,.07387,-.20564,.32803,.20251,.2635,97e-5,.25112,.23589,-.0297,-.03671,.26837,.03494,.10832,.08088,-.27892,-.11209,.17022,-.08353,.21962,-.11338,-.33432,-.07496,.26876,.01172,.37642,.25188,.22893,.27307,.34585,.3999,.04619,.29419,.19048]},{name:"e3a_dw",shape:[48,1,3,3],dilation:1,groups:48,scale:[.003717,.008694,.003469,.004372,.006512,.005353,.003364,.004819,.003119,.004579,.004229,.004929,.00512,.00583,.006826,.005101,.002949,.004553,.0051,.003427,.005426,.005291,.005682,.004533,.005749,.002999,.002416,.005001,.004379,.004637,.00401,.00388,.005427,.005701,.006113,.005009,.005066,.004957,.003319,.004719,.006124,.006048,.005356,.006143,.005398,.004003,.004573,.006055],bias:[-.23736,.38647,-.22337,-.19503,-.03131,.0713,-.29326,-.22156,-.11021,.15668,.32996,-.14944,-.00248,-.00771,-.12571,-.03913,-.22279,-.12525,-.30947,-.12603,.01912,.16545,-.28352,.14057,.09702,-.23822,.08652,-.07986,-.34145,.00548,-.2822,-.17641,-.228,-.18157,-.09357,.01897,.29555,.08973,.45213,-.13768,.05266,.16025,.16929,.31959,.24699,-.29309,.14815,-.06844]},{name:"e3a_pw",shape:[48,48,1,1],dilation:1,groups:1,scale:[.007195,.002925,.005859,.002863,.006356,.004179,.005436,.004578,.004964,.005963,.005273,.003488,.003397,.005601,.004373,.005867,.00579,.003217,.002619,.00466,.006652,.004045,.004308,.007007,.003381,.007718,.00267,.005652,.004985,.004653,.003012,.006121,.005832,.004268,.00348,.00548,.006796,.004816,.008008,.003994,.004184,.003208,.004541,.004964,.004387,.00916,.003425,.006812],bias:[-.05152,-.12378,.32124,.17445,.09203,-.14649,.17612,.38909,-.10911,.1122,.05626,-.18695,.18032,.08729,.15127,.10459,-.06508,-.09714,-.13344,.25764,-.06031,.12585,.15918,.09779,-.10279,.11547,.18705,.13477,-.0349,-.11371,-.04833,.08539,.01693,-.04711,-.03166,.13466,.3273,-.17755,-.04483,.31758,.19243,-.06991,.10121,.28983,-.00203,.15892,.06252,-.11827]},{name:"e3b_dw",shape:[48,1,3,3],dilation:2,groups:48,scale:[.007192,.003522,.004629,.004535,.005851,.003283,.004706,.01069,.002721,.00491,.006986,.005148,.004788,.004846,.007723,.006335,.004449,.005555,.004472,.006419,.004192,.004963,.004833,.003788,.004251,.005604,.003465,.003754,.004195,.004876,.004178,.006626,.010303,.003671,.004123,.006917,.003829,.004742,.005438,.002431,.00437,.004462,.003418,.003789,.00402,.005338,.00412,.004431],bias:[.12776,.28635,-.26663,-.17339,-.06901,-.04165,.14272,-.01068,-.35646,-.29674,.06804,.31862,.16586,.15053,.11613,.06145,-.15871,-.01344,.12708,.23879,-.0434,-.22441,-.15706,-.10276,-.00589,-.26849,.07285,.30399,-.13825,.38979,-.24651,.16308,.02501,-.05127,.03116,-.07848,-.39412,.03449,.20536,.22383,.09117,-.21728,.40187,-.06562,.00393,.11977,.30543,.08039]},{name:"e3b_pw",shape:[48,48,1,1],dilation:1,groups:1,scale:[.005942,.007376,.003457,.005646,.006436,.004128,.005775,.003297,.002833,.004067,.002718,.003384,.004277,.003543,.003195,.004405,.006722,.00825,.00747,.004413,.004381,.004764,.004803,.003862,.007979,.005869,.005402,.005953,.003233,.006444,.003283,.006756,.003794,.006579,.006078,.004086,.005836,.00388,.005603,.004979,.004289,.004382,.00626,.009454,.005414,.004498,.003899,.00374],bias:[-.00973,.25813,.06259,.17872,.05718,.04709,.14133,.21519,.10221,-.09694,.12567,.18749,-.07672,.23186,.14633,-.02703,-.04894,.09689,-.0511,.11704,-.17599,-.05699,-.09034,.04316,.53158,.26,-.07341,.08264,-.06529,-.29661,.20629,.17549,.2008,.02249,.1516,.02255,.21445,.10832,-.03232,.23255,.08008,.10077,-.09797,.09578,.09971,-.17926,.09374,.03127]},{name:"e3c_dw",shape:[48,1,3,3],dilation:1,groups:48,scale:[.003128,.004764,.004186,.002943,.003545,.00343,.003659,.002845,.005363,.004774,.003478,.003466,.003372,.003737,.004021,.004019,.002871,.003335,.005756,.003217,.004438,.00433,.004303,.002838,.003955,.003504,.005806,.003578,.005429,.003679,.00418,.003909,.003863,.005289,.005001,.004691,.003419,.003837,.004795,.004478,.002574,.005229,.006158,.002763,.006431,.005551,.003297,.002597],bias:[.2442,.1199,-.05775,-.37252,-.16397,-.13618,-.2191,.16509,-.09802,.21423,.17019,.00351,-.29631,.17257,-.27993,.24077,-.03934,-.14518,-.00811,.14238,.01712,-.02688,.02991,.06573,.14195,.05571,.08058,-.01618,-.01179,-.2937,.22942,.0574,-.07536,.05704,.11114,.04038,-.20409,.00487,-.04738,.1433,-.11569,.37427,.22374,.00956,.29648,.01487,-.18438,-.14358]},{name:"e3c_pw",shape:[48,48,1,1],dilation:1,groups:1,scale:[.007739,.003439,.003703,.004027,.006576,.004081,.006167,.003657,.003511,.002835,.003739,.003964,.004817,.003827,.004511,.005091,.011068,.004683,.005241,.004255,.004259,.004776,.005931,.0053,.004243,.003031,.005078,.007533,.004208,.007266,.003204,.004848,.006184,.005677,.003347,.006315,.005913,.003367,.004991,.00505,.004479,.003122,.007745,.004527,.0031,.004457,.004352,.004016],bias:[.03772,.11487,.17766,-.12246,-.06923,.15669,.14269,.11404,-.03893,.07078,.02289,.11917,-.10117,.15648,.16494,-.20724,.00103,-.04546,-.11409,-.04011,-.25254,.01845,-.13245,.03072,.064,.24112,.05499,-.08968,.12033,-.06171,.18269,-.03641,.02525,.02236,.10122,-.10707,.14344,-.05787,-.0963,.12378,.13764,.05868,-.09783,.04851,-.1076,-.15518,.14725,.03]},{name:"gctx",shape:[48,48,1,1],dilation:1,groups:1,scale:[.005308,.005234,.005462,.005578,.007774,.005991,.005631,.004387,.005023,.004702,.003543,.004264,.00453,.006054,.003957,.004097,.00556,.004306,.003157,.004538,.003828,.004775,.005327,.005634,.005192,.006902,.004084,.004864,.004469,.006002,.004693,.006044,.005921,.003296,.004209,.00482,.007879,.004889,.004927,.005117,.007477,.004556,.004882,.006955,.003864,.0045,.005856,.005348],bias:[-.10767,.058,-.03818,-.08934,-.16834,.05295,-.2566,.00594,-.00397,-.00459,.0846,.16282,.15246,-.05729,-.01846,.17752,.01048,.09491,-.11122,.16215,.05442,.04882,.08702,.11116,-.0135,.03376,.03301,.01106,-52e-5,.12873,.13324,.16452,.12721,-.04758,-.03084,-.07545,.21334,.01157,.17426,.17925,.07587,-.06175,.13217,-.11171,.08781,.11156,.09901,.00661]},{name:"d2_fuse",shape:[32,80,1,1],dilation:1,groups:1,scale:[.005133,.003314,.003839,.003557,.002491,.003656,.005982,.004575,.004972,.006699,.007154,.003308,.003028,.003805,.002984,.003664,.004657,.003622,.004533,.004467,.00498,.004115,.003762,.00408,.003442,.003065,.002793,.002744,.003444,.003802,.003375,.004425],bias:[-.17055,.01794,-.01668,.13904,.09919,.14984,.00951,-.12911,-.05613,-.08801,.07795,.02939,.12957,.00861,.04873,.04909,.15573,.02602,.17797,.0814,.15301,.1613,.0328,.14788,.13107,.15048,.09775,-.02714,-.04937,.11932,-.07437,.10359]},{name:"d2a_dw",shape:[32,1,3,3],dilation:1,groups:32,scale:[.003674,.00332,.002259,.003838,.00182,.003684,.003092,.004023,.002322,.005029,.003198,.004967,.002344,.002186,.004991,.002983,.003841,.003427,.003547,.005106,.002428,.003706,.00377,.00326,.002244,.002861,.003129,.003295,.00197,.003515,.00265,.001809],bias:[.02453,.05615,-.02896,.07139,.20972,.04092,.00534,.09301,-.19947,-.15463,.08699,-.08411,-.14859,-.03063,-.20011,-.05283,.14626,.06025,-.19422,-.24749,-.02669,-.13598,-.03231,.37293,15e-5,.25698,.10589,.09668,.03522,-.05388,-.04032,.04482]},{name:"d2a_pw",shape:[32,32,1,1],dilation:1,groups:1,scale:[.003738,.002132,.00347,.002049,.002295,.002087,.002336,.00383,.004264,.003797,.003809,.004714,.002591,.002385,.002587,.001814,.002224,.002985,.002765,.002879,.004336,.004815,.00339,.001858,.003681,.002409,.003536,.003244,.004614,.002725,.003374,.003014],bias:[.03046,.20776,-.15827,.12918,.11602,.1599,-.05816,-.15011,-.13,-.21567,-.20916,-.14316,-.09652,.08037,.08905,.04559,-.01916,.10469,-.13216,-.06894,.2754,.01613,.03792,-.2304,.14149,-.00565,-.01715,.136,-.0583,-.1171,-.08964,.18136]},{name:"d1_fuse",shape:[24,56,1,1],dilation:1,groups:1,scale:[.002128,.005551,.003587,.002766,.003689,.002173,.002901,.004151,.003415,.003024,.003626,.002664,.002142,.003203,.001841,.002631,.002284,.003598,.003806,.002747,.002192,.002764,.004531,.003365],bias:[-.05558,.1276,.09759,.10217,.01774,-.06891,.11566,.1649,.14342,.08935,.10462,.08003,.14262,.05725,.21212,.2001,.21223,.06323,.04646,.16307,.17148,.08749,.0606,-.03053]},{name:"d1a_dw",shape:[24,1,3,3],dilation:1,groups:24,scale:[.002178,.00517,.003573,.004729,.003163,.003355,.005029,.003642,.002147,.005269,.004426,.004493,.003015,.002462,.002473,.00273,.002972,.005267,.004466,.004236,.002926,.001974,.00351,.002678],bias:[.24187,-.03895,.0049,-.10859,.30438,-.05727,-.0321,-.21714,-.32109,-.24388,-.12278,.03533,-.02549,.2286,.18281,-.07692,-.13748,-.16589,-.03485,.0622,-.07408,.07335,-.05907,-.04874]},{name:"d1a_pw",shape:[24,24,1,1],dilation:1,groups:1,scale:[.001703,.008391,.002592,.003929,.001592,.002109,.004004,.003845,.003585,.002221,.009013,.008258,.004183,.005701,.003213,.003213,.002015,.003495,.004041,.003188,.002359,.002908,.002915,.003591],bias:[.00235,-.03882,-.04681,.11813,-.18147,.02038,.13552,-.02456,.09703,.06613,-.17722,.22164,-.07898,-.13797,.22706,-.11926,.02878,.15593,.12953,-.0689,38e-5,.08779,.09128,-.15096]},{name:"d1b_dw",shape:[24,1,3,3],dilation:1,groups:24,scale:[.002916,.003354,.004086,.002818,.00217,.002169,.003617,.002765,.002361,.002156,.004742,.002557,.002619,.002267,.003056,.002178,.00483,.002536,.002452,.003772,.00319,.002096,.002929,.003783],bias:[.12593,.06664,-.13338,-.05099,-.00818,.09714,-.10878,-.10655,-.05748,-.05218,-.13545,.01204,-.00264,-.07157,.30943,-.12172,.17554,-.27087,-.17885,-.28709,.22672,-.16545,.32684,.22807]},{name:"d1b_pw",shape:[24,24,1,1],dilation:1,groups:1,scale:[.002137,.001821,.00153,.001732,.002076,.001782,.002436,.002629,.002734,.001993,.001961,.002244,.001873,.002714,.003477,.001844,.003573,.002593,.003511,.00173,.002553,.001793,.002291,.001839],bias:[.06233,-.17166,.18818,-.09623,.0896,.05223,-.09244,.20984,-.00722,.10753,-.01685,-.00362,.18453,-.05506,.31707,-.14801,-.08606,.06342,-.0701,.19207,-.1721,-.05122,-.01394,.08744]},{name:"head",shape:[4,24,1,1],dilation:1,groups:1,scale:[.00356,.002173,.00141,.004108],bias:[-.38631,-.03548,.05935,-.18929]}]};Ba=11,tn=e=>Math.max(0,Math.min(1,e)),Ce=(e,n,t)=>{let r=tn((t-e)/(n-e));return r*r*(3-2*r)};F0=class{constructor(e){this.n=e,this.arrays=[],this.next=0}take(e){this.next===this.arrays.length&&this.arrays.push(new Float32Array(this.n));let n=this.arrays[this.next++];return e?n.set(e):n.fill(0),n}reset(){this.next=0}},Er=null;la=(e,n,t)=>{let r=Math.max(0,Math.min(1,(t-e)/(n-e)));return r*r*(3-2*r)},D0=class{constructor(e,n){this.base=40,this.mass=0,this.calm=0,this.drift=[0,0],this.fade=3,this.age=0,this.peak=0,this.front=0,this.live=!1,this.bins=new Uint32Array(64),this.spare=new Float32Array(0),this.cols=Math.max(3,0|e),this.rows=Math.max(3,0|n);let t=this.cols*this.rows;this.h=new Float32Array(t),this.p=new Float32Array(t),this.speed=new Float32Array(t).fill(1),this.damp=new Float32Array(t).fill(1),this.wall=new Float32Array(t),this.trace=new Float32Array(t)}clear(){this.h.fill(0),this.p.fill(0),this.trace.fill(0),this.live=!1,this.peak=0}drop(e,n,t=1,r=3){let{cols:o,rows:s,h:u,p:i}=this,l=Math.max(1,r),h=Math.ceil(3*l);for(let f=Math.max(1,Math.floor(n-h));f<Math.min(s-1,Math.ceil(n+h));f++)for(let m=Math.max(1,Math.floor(e-h));m<Math.min(o-1,Math.ceil(e+h));m++){let A=m-e,p=f-n,d=(A*A+p*p)/(l*l),w=t*(1-d)*Math.exp(-d),S=f*o+m;u[S]+=w,i[S]+=w}this.age=0,this.live=!0,this.peak=Math.max(this.peak,t),this.front=Math.max(this.front,t)}step(e,n=1){if(!(this.live&&e>0))return this.live;e=Math.min(.05,e),this.age+=e;let{cols:t,rows:r,speed:o,damp:s,wall:u,trace:i}=this,l=Math.max(0,this.base*n),h=0;for(let T=0;T<o.length;T++)o[T]>h&&(h=o[T]);let f=Math.max(1,Math.min(8,Math.ceil(l*e*Math.sqrt(h)/.6))),m=this.calm,A=e/f,p=l*A*(l*A),d=this.mass*A*A,w=this.h,S=this.p;for(let T=0;T<f;T++){for(let W=1;W<r-1;W++)for(let R=1,Q=W*t+1;R<t-1;R++,Q++){let ae=w[Q],le=w[Q-1]+w[Q+1]+w[Q-t]+w[Q+t]-4*ae,ie=i[Q],Me=ie>.02?Math.max(0,1-Math.abs(ae)/ie):0,ke=m*Me*Me*A,re=1-Math.min(.5,s[Q]*A+ke);S[Q]=(ae+(ae-S[Q])*re+p*o[Q]*le-d*ae)*(1-u[Q])*(1-Math.min(.5,.5*ke))}let L=w;w=S,S=L}this.h=w,this.p=S;let a=this.drift[0]*e,N=this.drift[1]*e;(a||N)&&(this.carry(w,a,N),this.carry(S,a,N));for(let T=0;T<t;T++)w[T]=.5*w[t+T],w[(r-1)*t+T]=.5*w[(r-2)*t+T];for(let T=0;T<r;T++)w[T*t]=.5*w[T*t+1],w[T*t+t-1]=.5*w[T*t+t-2];let ne=Math.exp(-e*this.fade),J=0;for(let T=0;T<w.length;T++){let L=Math.abs(w[T]);L>J&&(J=L);let W=i[T]*ne;i[T]=L>=W?L:W<1e-4?0:W}this.peak=J;let me=this.bins.fill(0),Ue=.05*J,Fe=0;for(let T=0;T<w.length;T++)w[T]>Ue&&(me[Math.min(63,w[T]/J*64|0)]++,Fe++);let Ie=0,E=63;for(;E>0&&(Ie+=me[E],!(Ie>=.08*Fe));E--);return this.front=Math.max(.15*J,(E+1)/64*J),!(J<.004)||(this.clear(),!1)}carry(e,n,t){let{cols:r,rows:o}=this;this.spare.length!==e.length&&(this.spare=new Float32Array(e.length));let s=this.spare;for(let u=0,i=0;u<o;u++){let l=Math.min(o-1.001,Math.max(0,u-t)),h=0|l,f=l-h;for(let m=0;m<r;m++,i++){let A=Math.min(r-1.001,Math.max(0,m-n)),p=0|A,d=A-p,w=h*r+p;s[i]=(e[w]*(1-d)+e[w+1]*d)*(1-f)+(e[w+r]*(1-d)+e[w+r+1]*d)*f}}e.set(s)}slope(e,n){let{h:t,cols:r}=this,o=t.length;return n[0]=.5*(t[Math.min(o-1,e+1)]-t[Math.max(0,e-1)]),n[1]=.5*(t[Math.min(o-1,e+r)]-t[Math.max(0,e-r)]),n}};I0=["none","flow","orb","drift","swell","caustics","contour","aurora","ripple","halo","interference","mesh","cascade","constellation","topographic","ribbon","zine"],fa=["glyph","dot","pixel","mosaic","lego","voxel","disco","dither","hex","led","cmyk","stipple","engraving","crosshatch","woodblock","risograph","pointillism","inlay","tick","bayer","blue-noise"],Fr=["plain","ascii","hybrid","grain","gradient","bayer","halftone","mercury","prism","foil","silk"],z0=[{value:"fluid",label:"Fluid",description:"An ink-in-water wake that bends the image and swirls the characters."},{value:"lantern",label:"Lantern",description:"A soft light follows the pointer and lifts the characters it passes, without distortion."},{value:"trail",label:"Trail",description:"The Asciify Trail: in the wake, sparse characters fill in and dense ones open up, then settle. No distortion."},{value:"loupe",label:"Loupe",description:"A glass loupe glides after the pointer and magnifies the characters it covers."},{value:"reveal",label:"Reveal",description:"Under a soft spotlight the characters take the source image's own colours. Best over a photo or video in one ink."},{value:"liquid-glass",label:"Liquid glass",description:"A glass lens rides the pointer and stretches with its speed: it magnifies what it covers, splits light at the rim and catches a highlight."},{value:"gold-burnish",label:"Gold burnish",description:"A warm light under the pointer rakes across the picture's relief: high points catch a brushed-gold highlight, low points fall into shadow."},{value:"studio-light",label:"Studio light",description:"The pointer is a softbox over the surface: forms turn toward it and fall away into shadow, with a clean highlight on near edges."},{value:"silk-fold",label:"Silk fold",description:"The picture folds like silk along the pointer's path, its creases catching a pearl sheen, and smooths out when the hand stops."},{value:"gravity",label:"Gravity",description:"A gravity well under the pointer: the picture bends round a dark core with a bright rim."},{value:"ripple",label:"Ripple",description:"Rings travel out from the pointer and fade, lifting the characters as they pass."},{value:"scatter",label:"Scatter",description:"Characters near the pointer shuffle to other glyphs and settle back as it moves on."},{value:"none",label:"Off",description:"The field stays still under the pointer."}],N0=[{value:"surface",label:"Surface",description:"A wave travels over the picture, fast over smooth areas and slow on detail, wrapping round the subject. Photos and video."},{value:"depth",label:"Depth",description:"A shockwave rolls across the picture's 3D depth, wrapping over the subject before it crosses depth edges. Photos and video."},{value:"ring",label:"Ring",description:"A plain ring spreads from the press."},{value:"liquid-glass",label:"Liquid glass",description:"A glass ripple runs out from the press, bending the picture under it and catching light on its crest."},{value:"gold-bloom",label:"Gold bloom",description:"Warm gold light blooms from the press and flows outward over the surface's depth."},{value:"ink-drop",label:"Ink drop",description:"A drop of ultramarine ink lands where you press, feathers out along the grain and slowly lifts away."},{value:"silk-sweep",label:"Silk sweep",description:"A band of pearl light sweeps out over the surface's depth, combed into fine silk threads."},{value:"glyph-decode",label:"Glyph decode",description:"A ring of characters scrambles outward and decodes back into the picture behind its front."},{value:"none",label:"Off",description:"Presses leave the field alone."}],H0={radius:.13,strength:.5,trail:.45,follow:12},U0={bloom:0,bloomRadius:2,scanlines:0,grain:0,chroma:0,curvature:0,vignette:0,glitch:0,dust:0,tint:"",tintAmount:0,tintBlend:"color"},O0={strength:.55,radius:.45},vn={radius:.075,force:1,dissipation:1.6,refraction:.03,glow:.55,resolution:128,curl:24},Q0={charset:" .,:-=+*#%@",cellSize:12,cellAspect:1,cellFit:"pixel",font:'ui-monospace, "SF Mono", Menlo, Consolas, monospace',fontWeight:500,glyphScale:.8,mark:"glyph",surface:"plain",dotScale:.9,markAngle:-35,accents:0,shuffle:0,sample:"area",linePitch:.5,lineWeight:1,sparkle:0,textRepeat:"flow",glyphOrder:"tone",color:"ink",ink:"#f3ba32",highlight:"auto",background:"transparent",brightness:0,contrast:1,gamma:1,invert:!1,levels:"auto",blend:"auto",saturation:1.1,ramp:[],shade:.5,backdrop:0,fit:"cover",focus:{x:.5,y:.5},vignette:0,drift:0,scene:"flow",scale:1,clear:!1,speed:1,hover:"fluid",fluid:vn,lantern:H0,trail:O0,post:U0,scope:"all",tap:"surface",depth:!1,maxPixelRatio:2,respectReducedMotion:!0},Oe=(e,n,t,r)=>typeof e=="number"&&Number.isFinite(e)?Math.min(t,Math.max(n,e)):r,Lr=(e,n)=>typeof e=="string"&&/^#([\da-f]{3}|[\da-f]{6})$/i.test(e.trim())?e.trim().toLowerCase():n,Ls=/^[\u0020-\u007e\u00a0-\u02ff\u0370-\u0482\u048a-\u052f\u2010-\u20cf\u2100-\u2bff]*$/;Ca=new Map;X0=(e,n,t)=>{let r=fa.includes(e)?e:n;return(r==="glyph"||r==="inlay")&&G0(t)},j0=(e,n)=>{if(!Array.isArray(e))return n;let t=e.map(r=>Lr(r,"")).filter(Boolean).slice(0,6);return t.length>=2?t:[]};La=e=>e.hover!=="fluid"||e.fluid?e.hover:"none";zs=!1,Y0=/\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i,Ns=/swiftshader|llvmpipe|softpipe|software|basic render/i;Hs=new WeakMap;J0=[new Float64Array(1),new Float64Array(2),new Float64Array(3),new Float64Array(4)],Ja=(e,n,t,r)=>{let o=r!==void 0?4:t!==void 0?3:n!==void 0?2:1,s=J0[o-1];return s[0]=e,o>1&&(s[1]=n),o>2&&(s[2]=t),o>3&&(s[3]=r),s},He=(e,n,t)=>{n&&Ln(n,Ja(t))&&e.uniform1f(n,t)},St=(e,n,t)=>{n&&Ln(n,Ja(t))&&e.uniform1i(n,t)},Jt=(e,n,t,r)=>{n&&Ln(n,Ja(t,r))&&e.uniform2f(n,t,r)},Wt=(e,n,t,r,o,s)=>{n&&Ln(n,Ja(t,r,o,s))&&e.uniform4f(n,t,r,o,s)},Da=(e,n,t)=>{n&&Ln(n,t)&&e.uniform3fv(n,t)},Ia=(e,n,t)=>{n&&Ln(n,t)&&e.uniform4fv(n,t)},Xo=0,Sr={alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"},ii=(e,n)=>`${e.fontWeight} ${Math.max(1,n.height*e.glyphScale)}px ${e.font}`,ul=(e,n)=>`${oi(e.charset).join("")}\0${ii(e,n)}\0${n.width}x${n.height}x${n.columns}`;Qa={atlas:(e,n,t)=>Nr(e,n,t),shapes:e=>hl(e),blueNoise:()=>null};Us=()=>{};W0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ha=(function(e,n){let t=new Int8Array(128).fill(-1);for(let l=0;l<64;l++)t[W0.charCodeAt(l)]=l;let r=Math.ceil(14*n/8),o=new Uint8Array(r),s=0;for(let l=0;l<e.length&&s<r;l+=4){let h=63&t[e.charCodeAt(l)],f=63&t[e.charCodeAt(l+1)],m=l+2<e.length&&e.charCodeAt(l+2)!==61?63&t[e.charCodeAt(l+2)]:0,A=l+3<e.length&&e.charCodeAt(l+3)!==61?63&t[e.charCodeAt(l+3)]:0;o[s++]=h<<2|f>>>4,s<r&&(o[s++]=(15&f)<<4|m>>>2),s<r&&(o[s++]=(3&m)<<6|A)}let u=new Uint16Array(n),i=0;for(let l=0;l<n;l++){let h=i>>3,f=7&i,m=o[h]>>>f|o[h+1]<<8-f;f>2&&(m|=o[h+2]<<16-f),u[l]=16383&m,i+=14}return u})("CvtVdzjP3YQTQmzviL+xynVlqD6AWwOXir+8JttoAJ0Y6GF4MvGaSPs97HjucfzigxR7LLquXX/E8slUu1QGt33W4cDmSHmMYNFAXgfuN2JqIQtUQia2I2QjHHzQTZ1dXgSH291XYQ2RLMssZEUoPa1nvWbVk4kpt+v0N6eSbRlbHnvMQWty+DSo5Y080v8H7tIKEhwf+a1/WVl2GTNCHR5q7350KQZz/TkgvQd/mpvq6kz6gJjqupz9Ot4rS5I/cNpC30RUCA/S4bVgCR96BDCYzv37uyxslif/3f0dMEq2mcjEJAC7o+RyyJT06gJBcm0VxWAVdVkOW02Ekr9doRMBikmkmtHm97ZPXxazfWVKm8k6IX5TJmpEZdpbdzeR+EVl/p4MTH9smj8HVLheadSuyO94X9Qqhr7zwslQpz4968n39uJLzMxRLzIapVaOoIgC3DxkZHCkoyHlPPDuVfmbXNp4zXguun008yPI0zVlh8aRjE006cYCDl03nDoUk9fb4f0P/F69Ja7zkDzgWCG7r/JZA1EHG/s6KfiJ9TXqeAkapukSaSUJNJR6w11Gg3Y4ClpE6opuMk4R9p7gtlzHHssu/jSzfRahSrltoSV68rvvGhpwhMkm5GbQjEjH4cr39Ip+BIcxBX0iyUn0C9Kk7dn4oDJA8f81+O7qe99mBN3Y0IBf3Tl1Bpc2S/6fSizq181EG2SFK1rIr9a2YuSKx+gjzyyhh1fIkH9+/X6wuLJzWm3oOEvnquGJxXGE6rLrCwkSCg7G73TJmTi+KIFmHGs7RHiDYjqPv/codTHkiepq4tbbvgcHzOqpdV+ZxUo08jZxRPJ2KNeodVmy6uOZV3WJivclPdDF+lmR+G6Up7pTFg4DWiREnsAMPCrge2iOJck86OLXIvrgzvjdqqU3E7o1z5vw+x/Nx8D1r8pf6t9h3MoJO+MTyPeoxLhRBdsdQn90cTXfYxv2nxMiBIT8aHt53XQoOfKe5xF22uWFaQQ7QJzjux/0KYXmr7+3xjeILUWEVT5ubDpFoFUF08QBJXtHksla0O3vwtG1YBA/aqTNq/g0WDscShJY6ut25ARPRCzcxXZzHwTagFrJ8M6/nVEFDyszBGCXnTlt8rALAXtn+dT6iS0/LBCy3QSSdU/C/CTwQ+1teveMgfPk3Rb+8BYSYWru6B8qY5RG3PWc3K7MPLtzvgUQ1F1DPS5DSiyNB1NaPmKyQ1Lxe4OQtZLQAwqPBs+bCnykiTh8pv4gS016FUkzGzwwSUBJGUoCa4r/n80e360gRBdioShmPF4R56eIfjfGSLaGrjShlTcY19gYhkAW+7ARTnUdG/JF7j4y59SuhHkA97xIcIA3SVmobJtLaQ5r//ypR2RzM3D9D20aeaKQJ67XUm6X1MU7CLlPTIpaamEAvrug/i53cnD+aEQg6A7StYmF+d3B2gxC244LSU/MpruqRjrfebnKnJ16NjNMz2zxYMYVzADuPGOoAXAcIZBeKka8uVyI65irhGtqDIWpCrN3GXS6eYPTl1WtrPE3WFqNkC97HCZUy4R7etsZ/9pwrnsieVxXf07xflISOdbiu2rAdAnBCUwUQFgJhCiJ5V1gcOg3zhNCE7HahR9mgvujTUkFa0u7KKOLxa3FhNg9xJkl+kg14DW9TMxwUQExJhHSnV+fp9T0Ut/ekqeFPvcV0SqZFEshF8K8wIeefkkEQbtmjfn0eALPN+t5zSxscqJ/Wwd9eTrrBT8sTXrklLJ4VNDUt7pg0sgFTHPAPAmzTWKcS2OZdvdZ8wiELvbeZhp/xOHgHebVheDLcMtm3aDxmj0jBUJnZqwoeuSJBahUdhA7BW/dNDYMk3LuYJH9JS7Taq8T6dIT0Xszyg2gihyqinVLZ/qLEcvrTfeTpwyG1BKLdsvoRmxLUmohutIIhQZeAV0puSN3Zqg57dxx/t7se2Zbz9Rh7SWvsfeN7m7cbLwdIGW8t4In8ajTvuglLKpK97fzzgmc6f5XluYHJi8iN7PDVYSfMLTiDkXmP7ZkASktd4j0lwtCfYLqHvy4mw+xrFXLK8s1NHvyGKMcZezmflu1C7Qy1PlvoEGFq6DhisI25WgO7B8lVqJbobzwBX5cLfl+S24VVNcvXNHczb38D6EdQBY35XMqQ1l2pCt85HfTQChwyGN9oVglhQtsxsqqE8UKhmaJnmfCOey5ltJp6n4K8NlC7/5WUrPDmkIJNx5JuSZfJrF+6w2SqjcsTzkKdXguOwwqUtpK9ySmlm8a5cEokkn+6/p8bEO9uXjCex2SWEF+9w1nJoFl+HqDl2gHrSLYdizModxBnZGEXfSJUs5IlZVMw43oEItlmG1eSfYMCkRxpPg9ALzjBwEj6cMGKakJe6F1uq1qOPEb14EV2dvrDT2p4wzCV+KfQve5RWPvKx9HmsXSHeSTCe7G0qiFhP+zyqoUCd7UZpVPRpNpz9ay/2nrLYCvVQnYmP6yL1Gney0VkjzR0zFcrGOE3F84vYmuzxcDCuTwXys5dG5niLzOJdBVJyb34hNF00N86rNn0cGdpIH1Sr6q2A0w9rGoqBJC3UW0HCpmmUrWPQEimvGOVAMb+7TbSFA6pjy0OTKd6mT1h6LA0vtgqpbtmx8+2rxJw4mXK+TqoAOSrG79/onejqe+780oXFonmhx2W4TBRgl+8ExRArURTz8CP/dfr21KwM1WGsS8Awifh5z1uH+hrzt8Qb1hVcqC52SAIodgFbksQvQFWcYxOPNY7q5ngz4sc15DcLVjEWtsyazme9Cep6D/LA8pcsN1BvGX1nP84AA0APZuJn5ctN3W60ZZeabaupd5DDvvB7ytxZJGkeJL2N951sjzVVEC+8WXX0K4s9HUXCf2DfT5Z5zsDZLYu1GOhnZXYLdfoTyw1+vFwzsbUx8UvkhcnuMDrtU45skTkrSsTHdFh6K/kLvL0sUZXkrOhp6GMwHoQWsRxL/QWrLUsK8+dipz2AEkamScw0x93yhqXChH9YN/W4e8i9hwQyXLl0XF6O3AcRSI/V5BfTo2haJZ0vIF2cZzpyF6I//PObkXCHpUfZAapbVaIxDJ/cXJQXw1ZBWZhENzL8hSYk6wQiBovHOQO5JiG3I/JPpDCwvniC73SjiEI3+AsNJAz9XerOtj045L3bXDAxLgVyvMn12UXU7IAMrTJ4KUw5bSukQg/s/LTQ41ThotgY9UKkwGYx7ZfjuEbF69FLtSwGwn2Pg7xbjZ7kdQsJsQgbITMw5uRGJb+5HG3H0w9inNh2wg0RRThLu3z3bcv8QarmTQEx2h279pOczKXk71Z8uK15aVCsUZaUPruVH3SGBrgSj+XgQ4YtmDvA2FbKe9lbjw3rilKLTUHZi1W7bwiiVpUUyvfstlBpZbhg29EuYW7O63UtZrRWH4OK5eKiNF6TzlAAwBPVCNnbjJuLjZgTpibHciEBIlagQEfKL/Rkx7pbncCg4ZEuGyhbXBo/dKiZW24DAGRjLFCwrmF1+00tSIf6hStElSCtvYCED/xKx496uHVjigbILNkhqutUcceSbiTWzS5x63ERKWPU67f5KyW6B0hX4EesgI2zx5fisNlPWIO4PUMe4CU9kTJfsm+huldR/Afppu6b/ShIHnuL4q97ApR6VjYi7K80kI3F39i31XzfrN3ag5seyoflW1Yw/W+IW1P07wlfYWwlQG/eeocHMI7NCHE4+ciSLm3bHYwIEV02anFRZiNuH4r12dUF1oyCktRXYqD7W25AsOTP8IYro9Zrbnnz7u6Exerqiw/RqAxEmFwD0WWx8/niZWlhIKfOYrfJgXDP7sznl8WaYCSoJF1Cn/DPlcZxysOMQnqmMYwFF/92Qs2XUZm15EKZcxa9PAe7ggzMBcLnSOVrXJVtGqIrSELZcM83XCjTLCr5XYgj/W1JdElxePTa12Sl4PwIvToApAtCFbG/sLSmgplNFJGTpr5JSuJScA/GcDlW5cwAKmJYdbM7bSnehZx7rQdN0KuhEJBSyxQQ5WuKX+Vy3ouxezNpcD7elGgcxIn2oqZM6+ly94pXRVgzSjVZvwD9r/dnWIEReLcTaUquGsznKKRW6zsDxfbqCBA7pDGlaOJ1SoXah3o3GInzINcp3XlgR99s11xk93WzleoLNcTUjp2fVKEoTs0FjqpaVA8rasodQFZEYm7AMk3ubARex5QyM7p6QFn3ltnE3+S3gqOMqKzzWeDXL1DUOlVqPbGU2t4d1A5MMr39+gP+OOYRsoDOPb2sUI2GYrrWGTZTsHgoO3ORfE5OdMIKU7JWFa4eqR5Erb8iuAJxrnivIEtPuU2rEBW40wSj3q73Ry91VVruQrnrAetCRG+K/eJIA3I5NKlULnDCY2pSY10ge5fxzPSrRm4N8OtWQFPP+wHQanlMg4PTEe9tLm1G9OQTr70WqWcNdsEJJKpKLGVSl8+PNz8TV1EZ5ft8//HdDkdoAg/U7a0P3kxkTwP7+aYfcJAv8rvXVLuBrbArjbJRK6KkXmYFtq9pG+1cJm1TxIBN37DB0nGVFh8wSIpjbdAOG6SWK4HPkJD+OyCzmHLAN8glQaYyqsxLj+TGbC+FkZaL0sCWxw2MS2zM93yRSvLrGG2T4qDbyxR06A1E5cSxadr3JJ5Lwc2+xz/KXzbhrPl6Gvx6W77IS2/EQvPkTvRfXyS5jirJslZS2jOupEFAJf2knfHteSGNb1fZg4WK+ecGBGGi74OA2RxFvKiGfN3aGbIoV4TRBciX0iuN3I43lx0NTUQmgoGNP8bGsHT+nIEkFB6KlCGhuUASMUKboOxvfipVtPbeHy8Ntinb2J1p1Beb0oY63TcCLFILo0KGkdqgFDSQyBhrCm1lKH+usV32600KZ9iqTqqkdlgd1vzoJb6WNMJdhqQYU2ZgQF8/ZgcwWUStyq3kTq5B9ZZjnWMqnCxy2hmUjnonqC9mcIj+8abreCYt4L6P2q8703aYBJHpDZBrg3ypjB0SjfO2T7A65h9HvD6alpdrAjogDJftPkxPAEceOFXa080EvcvW94dq7nkgE3rqAwTagOptNNaMYQaQtb7G99S/7KpPFUb235DaRbe1H8g+gnTB7y0upZbhdtf7M/Sma9ExXuE3Fc4ZwaJ0B2zPB+RUwtDPGrY6XZYXzkspUJ9ilEXnOctk2jIVZKf0tAPv4hrQfUptTG2+lYHm8zrMMtslN/2GpBudZqfeVWa/lPTMijK1XF55/DL2plN1nJy5QDfS1vwZm5FWW4lHhFJeTogeXZUpH9owasqIawk4jRK+yl1C7fGCIEcTU3xaQFFPkQ1IlJbWfu5Av520rMTc3pvjLAgQv11sO0OnQmrtX5e8HR8K3CXlWfu7MkCHm6uZOQeBrlaQ+J97f353hEmydHgb13z7OTu1WtMc5DOnBfrb+PnTfw30P5AxBujHwH+1pw3cWnYjDyIZWUBpdnNRHiHIjXyJ1Pw5uZTwODDMFzxU6Wu/x3I3/CRYZTJYmi4DP9YizsUok+YZjD/L1qRXafg+9KAnJ1nkkm45bOieT41iic12bgrc0NtXwMvPgaNdJJMQw7STJv5KLK+0fdpfz4uPcuyAqTCMcS9ddfmkE25z8qxBNuxXpo833WOz+aR/ByAf00vct6hxrltaHMvbY4odjMLqyB0+yFaD/9vrbRCNuaenWLruh+f0gw8SPx5iSb+MTccBQecztKCSCk/Vu9AL+mH2lgjTume1cZHvDSSadwTqLHH1PwzY0QaFsZvqBGMqNWKF0LvTSbBc+/fBXPgFmxjkf572BQ2XTMS0OAZSf6AfsxVaMU9jyxiDBqER1ngLPhEMPdtzGGzwNFsq0h3E3ljUuEqrZ8RtItvsuVhvwlhmR4eQ2wP9NdqYZ3Wh8WcbFVXXxp9u/VIOrrZkhzoUrL2yRsGzRs46+BHIUkO/+VOyqE08kfzUy7OaUXZyxyMJy11tiCX5uLxdDvKVMkgezXvXwFRJ82LGAFIa65t6nAfZJ86M1rMwjSTNK5Lh3pfjXfi5D3f/UYxm7ozdRFprUil8gzE0Ode5iFnwzs2JRP8suGch5pe/DI496dj9V/Db5DgvWz/aRmUqyQPuPsoonj5b6PNk1Jr4/5J6cNGLbPPg6+Z4XfL0JfO1RzMAuBIXTN1yv8RFSpv288OYTZ8r767DeklyFnTjSH9rxuHrHV1t8Int3wYYSJbUMn60kq9KEo5aufvNOOgy3RcWa1deDlG6Kk09sApGmtmIC1biqhex6+hiH1RgOS+SUlKiMLGRLJ6NEnY+T0wwfMox9o2Dvq+WJymVHatY4LUVTG1h6pDNHpA6p5zBRk3Uc+3tk7JT+DwH6y8SqZ65AlYHR3eMz39RHuT9orA8MlcQYt+mnCNRCIC0e8xreHenZWA1R2NhyzKKVLJ6yVa3wI8zKesaZRDanUjItwPovFii2JBnKAa4vOWzfwnAS7pngZuCvHBYUijZ/qq8atUJyu1hJCcgROBvAqYzl2r7Zryut7EivaG+QSE1zTth94EIC/Oow2ddud2ZuH3Jj9P3bNiPErw/mMtLFfKo25lB6Lo4rKI368KmnRO73g+I2IbKJABsC04yMwygelf4OSWxeKu9Aux3FiwAwa8xodSNXt4VLgCBmoQJRpPCwW5lyJJKkKI/43Q9Itx8/BRABfXgUuZuhyHQe2hl8pefajtuAXsqW8YjyofxMZN2Rt/xx29I8HMItZ5YdnF7ruKGtd4zkcfeGbI7dxrknRjgKaLrdIG/En/V8Qi1uXDwwfU8uLIwO4eZgV6L/vCMN4nvVrQkLpNf2A8Ocn/o24EfLkpmuMMeAxpX8s5pywnLkxFB0rNKAhG54SHQ9AzOueCcF0UnOuITUuMu37jBqaNSGXgyh6AhpN5Pyxh2BQVzkxGgrpLQgsMosPlIx/3RQZGdoN9cat6QZwgnN2boiDDNB3Yjc2pGkKb9ypGhmUTGuyjX/nRtMdI2bCROo4wzUozQub0tgzep3bLQf29Gzf8hMeTYMXkCD6vC8lNdeOPfDC23P+YbmrDTRT/T/hUHTMYckajm1S0CTZ6xs02wbraHIk1RMkfujH8czXCxy9mEGUvhQYcdQmN+kSjC2mzV2rIzWsYpPi9wUEyTqZJG/9wP+VYPq24hQ7qj2zcz+VO00mmLU2v7v1nk3VoKNqgz4XtVplKa+ofa4nsP/oiCcyKO6AhnnwsDfWeAlQ6D5PPFWuzfRCMrJrEnrTZaG7JL0K3bXMmJHiqT9PD0062jDd0Z0pxG9JrbMQPEB9R1j641XRFwkMRSmiEgdg+T7fc2MIozOth7GE/8kS4xZatVkNmWMkotnzXKqqiMrXjGaGVxQJdc8HC9EXBC1T7eVotMbc6M0ea3+3ZAUEGx5/ls6v/KjS64hg92Pkq9mAt/voN0apjeNOrEUbIV+UpBxe11XvrmfLqPGsgm4x6UPCZQ3oGQfi4shNEMHwOkPlwaHV78d491KLtYj/NmcJQPasFvAEkg5Z2zM4pLY/lvou2aYA5euDFJyMlWZhnC8UWCTsMZnK/wjC+8wHMsEKx0u+I/hUzePiQLZoo5mINgii2HPMQWv8w0H2jskam1UklSWAwTYz0DV7phanCOGVUIFgC5u/T7h9GlDWlnbk2jwsF6Tqn+5YgbElSU3yvhg/peF+qN2PBwck+iV9+reMjkdtIAS4PZnBOFW4vnc+b+T1rDXtmCtCwmdIuTN05lLOhRX2NWepEZFzajfsAJY4SiamGZFaaQBPwZ9YOpd4gUc5SdGRpi5Ir0pgTY4SgTNWVAA0gCAVBlE9b6cyEDW4uHSdG1u11Sz2+lNmBcfzmMCMyPC2K045+ZOsGjkcYOWfoZ/4roL+9gmWB2NAHJtii0OSsEr3OZM05s4/UR6qiNNjUD/YWRxjWJTf6fFi34K6liGzv+4eazexhSkfS188bBgqGV/pZN9ngho7ErrFaryrNaLBePft3GJFgIwvFSoVP7vr6Qo8zKuUhRrLUc0Jy/s2bzCs87KrWFb3t852YGAfOz9mhEUlYTuVQY2flPyVuVf7yV24jMNVXKhPeAPHRiuOVhPCyvIG4N2LtnDxPm84dobUfK3NF6Yw6G/FRwf3m+FNUI3BaA+BbcFPncBugY1r5dWCJ8F/I+r+/G49dXWKRrzEFrIrqE/jgQPg+JmV9U9GFsj4/lYFv7YBwPe0RLewkEpSa+PwskwAUXW7UTX/LbLxaY8caOgmvTDjVkMBMsnC3i/MrARwswL4VvzhsWGZXK4JBVi7eYZvdxS8IdrgsQIz8BHrRksTwRa5nX+TQA8Crunclzixi6b76wldxT2ONKvZtmoe3iNlOvjtf44H6BC0JSh6shnBl/lifT9HddVUzQzug1hQ5ffW6ZNNABaxdPM0BLAFOSprZ3EuRYPsjhtqMXUNeyrMXszOW7UvsP5BlHhuGHvL0UZXKiLoYInqPpGSJY7RxhDNqjb0dxGFNmMEJw+nTQCFmnHhlcSrgbZj8jPZ6mRWJv3bh+IzB6oPHFvTP2DEDjyUBJUZFRlKsTnI0UOamv6TeLCjPz2tmMzIWGERi8MtrXpWeuKUCutc+2UvXbomRzVP3mbcvAJTiwiRJTF42cKhFRcBUP2XtULqnbHMH3wtAoRxwdLALdXDBOSf4yjQ8Bgsk1BEdzeHLMnbSwkdXp5KpEQWBF7Aiy0zl3XNwhrLa6ApA7G7R9MOsdk8P9ZGP3aZ1gtsUI1SMkYAzN34wlPSoHG7S2B/THAg2+xliVvcP5rvoA+hiCO8xkZPU53HOk5xOU3CNpMQFXKKQNVNjA8RVC8AqGac+k8ht5lYWjmFH8AaftJ13j/NaGc6fGHljqC1q60wseN/Rh+nxR4NnpWox8jqPdtOTKTEn3aiTyGjt3bluZL4ToQM8omdV5HDywWyjuc033aQvh5Qi0klY+IY3i9DP1ZRK+klTReVlkraO5rbCSbnWMrym2sycxMzFlQ14mtbtsTQkOBu87hm5Gus3HqZ9HO/u36QShG6QXcLf9DN6HgXaeUEl821bnZzM2nqD595SA5GapIFfvP3HnFe0ZtZSme3VPHgHh3R8unjFS4OdHmgaake1XM/PIMX/1aMvDDmemeRh6m/WLzeILfkl4kBcFLHuwdiDKV1z/kjzjXXmovlEII/hYCCCh3hbJpERdXbB4OICKsLQXsJv/MeDpEYXnkFf/6rYQEZdscq1u86qbHtvg+oi7u26YscmaSHXs7kHVKv1zfcOweiFQJJL1xnDl2Xc7bUOoTh4TNgEugf4fxQKwsxtlDDHKHMHwIyy9KBOaxmy0eQlydb/OZrqxasjqBWax+MC96UInuhWCSrC2YmAjq+8JpDrCIqsULbZEz+2Tr4zu7lRuoo0jqkiVi1/wIpHt13qHnQUKseSWftwKypxXebgNHnnaHO3bAsu5iPGcXRg2ZPmh5lk2OY4sqzDtp7K8ccHdTcy0jblW9aLOJxL9n4hbHK+TdnYBt7CA33xGj6Kj25/Mec9KFKJFR8SMz7Tilft0S7V8uncfL1plAM/zx3GTHQTh3kSONqU+9LanNyuzjAFFsJlL6AHP6gO9Ov7UGw/yWuDEDe4b12eMU2p7gAVZa+zUouaBag5m/9rPAq6XnUgSeT2Jb1a3UEcNxrDklygGlXL/eJt8jMwlDvsTw+Dm7XneYcqQNadqdo1zYr5djCVzPR5v7ak1tUQR40MOslPwt0PQhxqraP3oLMfLudQyLpcQ0r6AtIClyMYLNkkSoURM+AAkJt12Hwa0pykay4ZGBi8baJUGxEhQYztYLIzMQr/y5VmW+d5oMd23nlCPlWZEfDKc8k/c3iWJoDHq688kJFw3D161gk8skEJXwnK56Z+/dpw2vp5Bsh3QLczuyePzZRMkrl9XAjSCHya4Dkq+deMKkg1Zf2kMOwiHV0MFZxYP/wgkSKwGz1AVR7gjuzNPc/WqelhwA2YucWeMdK6iqmj1ijeWawJVHQVfE5c2GAM6qgfT/DEBmG6+rQici+Xlh7NnWmJeI8Nx5Hn6CVjVg3BMASplr9Zh8io77rBNkW4Zasg99+dP6k4D4jdzrgK8NcU8egKzliZVudLqxY9J4AOTFEUNOtMSHLAEuH4M/pu/bHsgU7f8Xl8aWeC1GgWdBnX87C081ajRgVIbdTREoaBB3RXZnVy4f7cDIJMmGgJf+DohIOglf73M56XeSytgmwXLUDtTqq9KJyM0ERC7S0yCJar+hfn5YMMAnIr5cNEuTjhVMxuqn4r2OGKsy6DNOYgjQ5zBRUvsOgl6GvZlMTOxSm195DYm5of3hlgbyYAbP/OetSERg8AoB8Pq1DS89rrcc4tsWy4r9T8XhARWcbL87KEJtY8WIuzWmVQU/tkZsgWtDvNrDquko71MjfWz3iZhAbfyv2URosmrUsBNU3wR62T9HzQGujoQ9+8lwrLtoncbJoyaOa0DbJMUUfx+jBygBpESBXjWxM1NdzFfCbxZ2vmytSaLPUzSQc21msoPcs9l5lyMWYew/O1fw+Bu7ck1Jx9UmAPPcd/LW6akyPseZSVMCqtaNlolPNC7z6hRdv256pIESEyGIdYVZG36KQ5SIS7rtGiyjGmQhqI8+YHZKTUotClWC25PoEVhMU6cl+qAmPT0MPJE5zwN3SMo7L8jhUFASr+XphfyGJCjQkQJs2gijkBIVztv0qVZrJ85oBRXUC/biFAi/vkR7X7ix/mZOaNZB0args31JWnidhVDcRezZ3qGxgQfhg6h+sSOM1wTThD6Pz2wwJHcTCdpMwqEG7eifWmd5kMnimdE7uKZYXSVVKBw7d2ObnMYnSvHP9LuOK5ysllPk7uxKQcLm3LtrnJfS/Gc7M+e+DrdshwW3NpmN/crCjDdPJHo9WpGKG5537GhEU+NasUgWz74C4WCssrDdr49ACwvKfeCJuvwE1eTpleMMoygCipgmgllVDBJ6olwS6qx7IiagzoYfCA9UCcz+ns+wVI3DvsBO7dDpCQUpuQpd2qe7oi5cplYSnlHVeh0pYr5c6mGRjgEIHorsT/nHO07mEhGU/t7F3ly+Yag5CETwLC12Mn65eTevR1boH4LIryzz49zpTfarMicvW8VEDa1T0yi3y5F5MIbR4G4CDlmHPcImBwxTzCyK1M0bDBZAR2cHMHk9ci0GLLwHRo8odzLrfm/SO7iBDE1O9Rnke3WyPQRIX0XEbd4VHddDW+zXvllGcqmDh6pcnKed98EurQ/YUlHth5t3ubbkr2bfb5x2k2EWdVStTDmtHQiVqiWkfsFyjz+9RqlN96SOGc7uWAPlNxirRr8K3DYXlwAR9SrBEDcWdqsCPnKXlH28h+QViRlgfK1tUijPqw7gVlbjpA9mPS9a5Wgh7qjmE8T1dYDQSLibEtks+tIwlAVZ6taoRjiv1GOJq7ZfASyPFI78lgHjQ26hV82NDLbwBV6nqSvDbF2nuzUv8XYpgSh7OFMAmQOIjhHZROu6nL4blV4xxOX+Fbioi4rCnrzOuGyG+e+N35ijjWkJrQVjNHXchooWau9/73JKOXchJXMhzv+AoQwWmaf3K5GSDIIe+HkvAH7zFSuHpP3tG/VZvaGxcsj0L2UTSVzR5nDWYjLSuaZtcXVU2XqNGJaT/8TJXmUYAU8c5KLFLwhH2zbC/0YkOa9vc1MkBLXIxJfMCwZPT/D3aKR1stQcQOPZZ+8Img/3vKKgxxHOCUPcntWZF1htdpDOnCP/ihIkKfzqJxhoAcjMVJvI1Thw7zpraXQuQ9mPehqPlFgS7Fy6E0wZuWonhfsX9FZU1m0nrU15EjMxEmFoXBkHl7np0ojJVp0/FSkWUYxInOA0dfTLC5PuSbbSIFSScNhVgMfHlAAyJX5/nExrJCs7jzH1cxCgmbSFNWS16WDJKt4QhGRJwdW5BFg7kDTjq7ikxn3vy3GLqE98yBreKslNK+7fVk58arlTex9F0kwRPcG8CXKWa0p5XQcosI+eU5N7CaAD73wEKUo+t0++w7aTfFDoTikmg7+Fh0SFrfQV0igCcS4TkuJLYz3ui3Uucs2Kf64wsiIGEFiZkb3XXGqpbiRwzZWc+sgto8LmJA92uiLkYtxF6DoasMt5gzTtuqx1Wy3XBaeJOAMkAXWm0Mvx3+ujTQqn6T2Z29vQ6Y6qnbtJKpLOgSt5I06wWUKfmo2DRJBgXeHK6Y4AqEe3CuCyRUtKrgBQHlJv6+p4Vw1ySGwl9HBB7R925ecmID2+3DMcl7+ObBkZMLusWJaSolxzWjMKibEB3o2tficFGxYb/6MSXmN353PCk239bUN0auYv4HtpiNuu6PkwAfPMk3Cjt3GfkGJcmhJAmLKsB0ZVkv+6CdbbxpJrVjLZcJm9RwdBNzHxKcYDrSy8gms1XgSu8Qfp0Cld3MjwEqbvl+WTw7C0h4SYvNKRm4vHiBwS4g510e2oYhvPW9xU9lCSa846D+vgVKdAK//iDH+yAtg/cWbE61sxkrKg/+aqBMjrpRLIunvp2s29S39XZF41/sSbpu8xgnYGBYzyGoZY3s8opSi6ipiGI13xKMk63Z4H7yGf1nMOH8cxIwiJQ1uVhFBJ3Uw/z08CKEpnCAYYbb8Tuu5/GdQlWzUZkaao3bCppyCIyb2Gl1uTs1rXfYBmzqyHtE4kL9Cijb6Dg4YIBaxR5u2s77KRinWLwBQ0E4f8jgHlxTurQlEBKAs5R2HYrVV4EcWQe59ePPY/kPpvbIv6vwCqVKLaWZpFztWOAeq2R9RDNlHW3AMElAAxjiW79O+XIy2/T4gBX/e8B3fKuNRl4hF0bP4EA7KlsrLdVWzzYtxL6atd3Qsd7sMERQ6ZeGE4SM0BY3S+mtKkKNmB4mm0uc/ITBxXQY6QPoz5h5l82miDfiupK2w8YFHMPZ6PyUsUA+hcArN73bAdCVN7h7xa60jJgHwqkZEpxPhbHis5mkNeTjda0RZfltUGKWl0KD4ASHuOkqVM842EuW5Qp8WJ3uAZF71za3fazSsYv8tduD+glMh6uP9RAqV1AIx4YuKQnjL41Vk5yGv2H/96qv15KLI07NIxXk2POq+jOPr+4u3g26RLd1/7g0IR528mxwaSO4Qpzihl2ji56VY01YMmNJEQotetmLbSgILSDfjga8LXVH+GSkTKNZBc0n13NJb/vAHGJc3FQ02yiifEwkiAgpAthia46uIrvWyltPUdERvylM1uzDBITA/Qbtsv0xROrq80S2RtqNodHP8HvYMr/AWpZNpuksu6uXsvbT/Gr8elNYu0cxykGBXbsTuJXqzNFGcE7lthuUiexikKRAGM7vmtpwMccAmY6GOXmwvG2/ey9GIe8m6kybyrR1pfjfsivCFWNUIGCijMcMNAncYVSnpYBgvZyQgqWs9qpGFFhPTWifH9IcixLRaz20RgCAKV3ms4epPxZ+lcnSBPw8iSi3a1kfX/M6lhxJ/CNE3oXE0ZJfQvxfO6iaHlYKxps9US1YTUs6uqxShI/cnsDQnvvZkKG8mqp45djaywE3lEiEeUdtv1O/QpkkTDkOG1q+U8r/oPNyeDawDfFI0bYDJEbl/TlA5INDyn0B3M8RUOORrU6UsdjwQ0kP6hTiw97SmhLRP5DX45LUb3BHVIGjfIpHT44rzijAI3SbwK8NkvaPeMqYH678rQXfnp5mTZRLBC2qwBkscvl6gn/X6Zl+z+OCkwQ8UMIpMWDDj6Xyg7u081QL8350M+2eHDw0G+fHStgnnf5Molr6O8fBb8gitjPxsrBmS8vwfizEDeX5y13H06jFKY7TEQL+wobdi7DF2a/jtEtN5sQI/fURTsZ0tAbfB8jwikLZ1hEakG7qpZDGCSLZm/O6smrxlTNfH8lKd4sKoLWeC59Eh0vHtxZQyTuswDVmkcOSj5xSxEaRs3ASH0G/9p5dLhPCKo29WtAOy1eQbn4mChIMnHbGzJ5ETm3cjIMnb+ImdlpCUEs25+as9gtD/vp4BJE9DsX8dTzDc5JRzuOOw0MlGRPy+HgngsGoxkHP9IdvmxJbWByKoFfQoZB5X34wKKuoeePyeLY1QIilTJbVTTpFU5tdTieHtlgW7pTAR8GTb3JsfoVU+oxqQl1aU72LlOirbfoDx60V1BFkxpEucoTLksS7BFVemPCvBG0Mb2SIc7oYY4ZgP7Ja+9nzWoBaJSMU7NLBC7bFmryyyctiOcvDS0G1qZQkzUVEsssKJlpjVWi8a4cFZ4jWauE+8bIsipRID8gpZyQC3WgzAc298CuSkcnfnfrJB0GbxZr1JAkx2PHlRk4cIOJ21tIPWineL06xsEKQOOY0Z4tW/uqILm3sz3Os8q1Zgz4FNdDnMzTDSMF21f/BJ6+h/v+AZrYtUS/Z/2fZkerXXIVy5t3jqEyKdoRivl7N92LqBg22z7xMQMx2d2Y91ibcZ5fvvi8hU08QYSQE/lwjqwo5KnyHUfr9d2HWD0viMTtwcsgw2FJ0+LNqn/V1Q+qy3wpJDd3XO7S3uEZ0zfL5o3mvk8Iwsz7lgWIIa03O7BWNUDBLB2DveYjVjlh6jXxN02BMry+DvyWX+/PFhmE2jmiG9SkOUzLpj2s1sOFRnhBYeR9Bko/W5mb1O3a0lKPaUpES7RTIJJ1n5zCWLnr4oZQXuK6Xg0qa7amBSmFwfaaXnsH+Y7lCpiu0vIHnXb5E5NnY8j6vOv+D5rmhzPm65QmNUObWMpgSQk2x4GzZ8BUmoyNSACUQ+edkbdtFL81z/V5g1MUZXhADPdwh4mP+MkjHZhV9m7XmEnqoadA45gjbpPsyVmpQGozNFEUMHHYdicTLWpDJVv5GTvQy3XRqt1LbeLrjxEpyoUuajp/WtPqhsHLr4UiQeZwjDF/syZOFzpQqSIT/+x2q+GnBE2q7K28bpW2pqLNUYwRuKTNPWpeqyHeIu2bzMklQLJKg1ElLSGnJxJDV49VajbPT4YLQV+hj1hMYQAqGnRsvIZjmjFV6WITMh4XwEn5QJwgJlw014zQWTkr5nepiVtoepzQRe3rRdKm+1yEHbYS7yqpaEwMEs+OyNoneCrusNc2BCl+6CC0ICcB50lDFEdsYNf3AvlCt9AQ8ZaIP9fz6lb1uLsWU9i0qtToBnROM0o0Vt0Hskjmo1AZLCDmZprnRg0+0OQMd3V42v0lE91xXQJn+XNwSgIhASxkx90pK6+N5sZktiO52yrwzHaNL+98YJb/NkdU6bfMYiWeduHFvYrGW5vrOcAmFPU9cqvuT8Ker9ZVTFyDlK/LYOaB1T0voRK9MWNeOoxeiCMLToOizjfKwsVjqhLUP177+BQvIkS1nJ91YGUAsEalM8V/3cxEyY5NqKRUv0n1fEuLdBwC51EUMkmd/NIlggNmo5cvX+hA3pE9kiGN2Re2fyZtNEluTjocCrqvafoUXf12rwe4IPecs5BrEgYyPAZOzQl1wHSQgKeUcZAzsDefp721xZJRmHvC+4ctGF3JkjxsysPrBfUBe2fNUWiXZo3okWUMbLH3+L2RFc+St54I70+ERcVowadTCLU90/v/hFc4FcB8VRJ2W3bqOerJfQKgffEi+oXF+oVtvjUtyvb90NNBIm3IhYjQj1F4BwmYMIbJzZT3rTsVZGDYfTwd2KrE9ODC0HJrXbo9Wl4HRBg03+3l9bsOH2y+15t1+TyiLdLefcry1UAwWbsY4FYhu00CCFbb5gO+gMMy353Q/HcvKq4wMKIOWLtYg5DGK7vEuZjW9FOAOoRX2l4LTBYHTPNRPZXRN4zQOv8zshEYeIuzVPDltrzld3zvGIVUAcK7Erzn6MiE+FMi2HOn3kaHVxb9oLyLZZaWQxja3ABc0qtVGKbHMZ53Tug06bARkl/NiMJt9bbdnAlAGNAaAWls8meZAmuF7+wx/KgQGdl6Z8t8+P2Ukcg/2uPQyu+hUIOp4Z0DkxQ79zwPjR736/+or/dllS2CNGiAMaGyep7a71L7i+NY/kjkvzamrOhjzj5cIwH+b6gkSLkzQ2vbeREHc1TTZTmnKEPVq8TBCBRhUbupRbehRNGlKx/fDtjpGF79+TTPK3BZ1O5juhYPl9BYyY3wVENV2FlM1M3uZw8wRKfvhfunJQ2gCEOAxmlz/RtAYotWbsPGAZlukuyW7um/MkF1i8A3vIrtp1mDNpQZpodESkTBXbNnwcljv4JUi3UsRCv+1DY9ghWRmxBW9R9NtRurHy8pE7evuWUXv6uwImzg8iiCfImlyyq0JjwYYYngT5tfqzgppc06czEPhQFgrMM3tBoatJAcCOGmpiOe5j2KhRtd0yuMTPSw6CdXrQsmNf06vPSFXJygOS73s7zemuWEoO2IVArYknLEvbn4YX2x+H8L9s/aK9dFVUD9ZWAE3yG+dqOV2WimUctR5S9uJVEZx70Tn1w/s5hCfvIfNd66Y3pPbeE80Roup2Fq9WWH0+NljwtiJGgy7F6Bohcp+yi2KQbZR42FQykPzxLs18iSAPvqqQzo3JCOn5QVQttv9TGSA5fWe6sSTaLjuGqXbXtl/t8N109fXBYw1SEJWc0dylvAAqc+PGYf9r4r2fFVBUFPotpAWeIMu1cfeuStcLc802ydefuIteFdpv+E1/urlQSeHQLyTEONsIox239ph8h8gcrjFh/5GI78Q5131xUJD64IXPHqj5jL8HUvi7oUtKJQGdqyiZCXuKns8nTNXDqTQzPUthC7chc1vb6yYdiqfxhPyB0qwyKZCzyH0+PZpgbxst+RA5Yz3Oz0oX3t/c6IyOuCTT7CBwVn/0aHawk+X2yaHcT0KbZ4as6kQjl0zPeuTLVZl7x/Daqj5yQgA6dwSOaS4q5NiXygpvejkBFdFm8oNjI/t/1m1HaFKQ1bn6g16l+CJxMuJVeNZkAP8h6p12JKkiXEO13Mz7d/xHGKFynsraz8sG6VEdTLSxFYgP/fEhnQMmqvoobA6tVxo0t2Tnr5nNhI+EuT20Ta/xhlvnrKl+8PIHSBCQZvDncYVN1ZCvIi29t7P940xwIRq8+Gbc27ww9Z5BblQukzWLXTlqcqtAZdDdhobDL1mT2hfjQ91yj89hmR791hcZF9Tx8cVumIf3/k06KmkSB52SvroSqqMeMBQDnXrYsm5qwnF9e00U92RhKkK7ZQjZo0ZIQ5HnDFmXkB+wR9UJINLgCiR2WgGOGzvOE9s35DyOS9OTsju+0s6htvdG+77A6UQeUtU0lh1GjMJw/2BwiTrUqxZgtlhcWCaWN8ChT1u8GA4s0ZcXSMQ83zJrygfH58JInY8/9w+4ZCK2LvLsZ2GuU/OjtHtkCQVHqgWyLi4gGh5rOMoLAwKBf3t2SCFAJcR9RGIHaE//HMj44DCh8cdjxdxT4eME61B7HOiYL5Bep5wZYULcE3QeXC+QVdgojU9G/yEL8hupNf2t4Jo4QgvJ46bKAetJxZlOFO7AdrR7kc07oafXjRlX9iDJ2c5YcdEv0Dma4aDCTw1FPO06BCDpYRBEaWv1kWDYJ+WJpeh4bcpLyR2FC3RZ8eGxkTb9xhamwuiixacDeZtL6B0mEhS9rgy7Mol8UZzq7bzWQ8gCNDcXvqrZJIJaXhNhpnJ0Erj0CWZmyT5mtwuIqOZRii4y9bQDvtKYcGBCeaKm3NDK3jUVo/DEDQigLgsIguXbhaymVVA5qt5GcohGri7Mev895/IdEy34xoY4Udc/pSYD4dgHNen3/3qvxyJBlQeG95ilGW3TGMD0TmFHRMNcmYZTaxW2ms7UF53daKJy2kL5lBASc78m1fEJq0NTNVSFJcWoa7DOLF4S+nqvbF0egQiSsKFqQA2jjlo0js/vboEYyiuAs893iGp2d8erEy+4+n3Kt5KNgRtcDYnWNFUevvVD0z3LyFsKxV6DaMCiEZ39bRn3SlylgTbd1juls3c+x6WiTZBIiglbodCgiorponzpP4sXH66Jf+2loL3dViHYkDxh+XfyKF2OMcMtjSfMxkjA/PdskjmVynvj6gNxwGQSsEcSuTGgPVFLh2mSkg3KURDWQ1Pf+6wLOm2gUiy3uFb8BoX6TYiitvTxAzjj1+frOQnOnU/kzedYj7leMuhZL7xw+gGffttCBQrD9ns0AncmBf7bobm1HmqXZd5o1ZyEyIREcMmcb+sAHCx46O1ee7aGDkSSbpTg5TFpprAiqAnJn6dNBo4yrLM5dQSSde9GbqOkxILvJHicETVw0ucq0cFzTUleVXCgslh/RRhWiYbXY2HKa7zGRQTwb/h/tL5u8uVwUy59aNofm1vZUqUQclsABXQq/UkLS49waUz5lZ+i9cyc4kS49HR178e91iNCLnxU0mapA1SsMjXM919hcyNZUjpedRRgYAn3VvWmCuD5kIzlFMxzgLTihJSt5DxWkaNzEqsG7uqQexrSsxigui4odcj0vyamfBrNKUjf6g7AQXjVtT6Qo+uwBQ45Xf3HCDTddkYZZ1x+jO84x2F4mN5YzfjGR0AH2XawDC21hkbpG7EeqCX2g0gIj5F8wOyHpeth7Wugiltyd5mT/WsNvwM02hQiC3DPWEo+f4EKah33rhuArbeBcwlgrQlvRf7vgyjQHiOc586HFp32Rxe4GVKfboQ58A8dRcgf7HVCRgu1B+yCzIsTIIDTI2Y+16eFBXKSv0faS4sYJWPm4g2gpuym+vQD5n2C+2qtguwt+uuNHPDAl2SRkLaMHnt1iI0becDqYFNaDb96xnKPSylFFBDNxtFj2wYOUmJumoRebmv9v4ncdrGbCo4d4eYPMuKKzHD0x22u1g/SJAC191OuaSAuS3jlZEqIMQWgWYRcVZosnObP09sJkitG8Jt4/el2w83EtlFH/bztvYBoja8uhQ+AI1HWRaZW4sFO8lEr7dnLfBU/nG4iyckHL2RU1MY97/miFyEgW7cNrisnH7hwT0pqTvE8eIDx4k9se2Dw1P6Ca7YWq7R3hDVBOj+eZvEyTdYmh76bp/4gbObKn20+EhlsXzEkhW+DTXFxExf1dVJLL0sc4r7XVZ/Qa0XWjmy81Kl9ijCpCvaW5t5SI+c0jBvxVHPm/Is+kzpqBQhVs+9WdnRePNJupcJXRHpK5pv5HUmM/PWMMsu/Om88aQJnhN0UZJBzBj12aPmtbVK0amuJDEOtoewvQI0MaW4I4IR5zl+JBC3x9IzjHmFs2czmQRN8rjmzHJWqDVNjszhKrRpwhEYXm1tKapILcW1Ddqjfn9ROMYFMpvVB0ijboaYOpWNPTmxxSHDj/0fH6qwavfYT+ZEQub8uaVlZSOGU/YOZeJ8oNAasHmo6Tni9e3B+yPlWoqU47CzMuLmals9dfX1DgSPMNi5SKzPXdWwnhPlsgtg/HwwdTXaVUeIKsBMTXuzA997CRwlip1MLwnUtCuE0s7CXITZgZgwPJVc1qY4JGXTgu705YvpHeIzhbSh28c6syrlRNaHECNVp4I41FUaRIgoIXo3cWAxEsnmrTmAcIv5pkCETLkqXf0o4TPhUitQpo7p27Af0HNCl+7ycN5exXhCeEcOjg46961H6D8lawvJg8z2LYra+7VTlxJHkEx01N6nTmPvPo/eeGirlPkxhSwHeU26M/SXw8Hpd0Mn/9ymuhAKn5YOsCpzp9NgSbue5nB3i4fE9zBHsTzzF8otaMiLQa6ErlYg8QgG49y99c5417eKkPI5R3mLzPZJ9PCoQbRqHoGfpCGnnmQP//9P/y1kKRYPlM+AcaRLDp3sEn4SpLvRdjPf2VMUgv7+htBOa3BEcfI4Wun5aTtM4/ZbbykKtbe1PqWE6BOwbSXZLTOC6AfRZHHM9qEVUeoJtkCdr4Y+Hn2ipdlcMnFuu4Qu48dJU6OIS0dQBOQ/7WCaYyFgm+5YbakF2YwyHP+AzHj2dUPuSM3PCjnR+WENZ9eQPdc6JzsljwZHzc8tfoyGcPBVMfzxBldoyNQImsGLs7wUqZiJm9HUbN4UC74DOh53rQ2SL4smUFDua2KcIRROulZ0a5co1jhI4JLeFoFLyu6dEoAZjaNJmDz7ia5a3DHgqLedQ/YcaUjuw32FtACn4Wrt5NqP34IPasOJkFHFzyyz4fJhMwNRT+VkDAEM7uh6ajcgMgzi3KR98Q3ES2b6qsswdCiTp8JHt42gnKV73Ql44N0awvoXtSzMdEni3FbmGyIWEDTBPJevK2KDlVX6p7hItGUcsM0c0jM7YvyMdCdSRO0Acfv3dej6VHxJ2FcOfSHYTCaYe3anzX10L/LIN6RVNPxW6Vka3J28voUQB95WhEfbqDEZ1fmN2uHh5rI69H6EdaJJQ8/3JQmO2ICnOJ+OebaXV0oG1LdbGfKp9UEe+yo28ykQISb2AuZBVnmI2cUgs+knUN2fCfy9bSNvhVa74q0YyqnTku8RdfH1Vn7tknrJFVagHUhn7X0LMEcb5n0Akut10VGBEAVBVTDmovHh5ySUaXIshn4Ob8pKAPFx+wLhSPZbNPHuizBwDa9Nr7BclHI73s6imWcR73SP4lZOQJWyIyipdoQdD0cvUxnxHNLsWi4Q/XdsPJJNOLB7tEwVazg2f/VvpU9BjwNGS/oOc03eQR+p6NZGPKdH4Z/Lk35ljI1vCyeiPupFkS2x/OAtII2Z1fU/RfJ9TedEc6khmUk2doR4zaxmgqrxf9lE4DtM1vLxbnhgGf00mybwGuKeJtAcyxgqN1fOzYl+YE2TEKbsepaxKcnSp/co1f5soXh6T7L7pLAPVJbpk0l4L+Hqgpwlx9EhGRwGZsqe6UDw1obznSZ6agPSQT4wkPU56j6QXHHe4yyXwSik89amGwJwYzHTgl9kyjcOI9LNSKU/aYXxX9gDsKNRQC+3ekpBTut+wIqjo6YOUJZxwi+HSiefovLZyjO68rxzzMcUL2LaT97/dOowDF+ugiXHnqaC0y5wPs0TCE/AJfWngo/9FYD8AjJdfPrdNehRJ5g3Mc532ULs1yU2AXxTY6aLDm6ezn7tQsUmiQuxtR752t43HXfiQcc+LFiK2dxZYKwjUNu78/acmVgWQhoirMeysCk0F2Hwrj2pZuIjbXSF0f3+DTxLp8fl31QG8ejsxshiGLEWif6o0tKBS2BPOEF20URAg+5KL2Z9VljCqi8NyaAHErAqYYtJg4zqsdPye+HHAbi0xRApAUjsqHcuWzIUKZ2UEb0Mnf8WLIllPLYEI8G+7f2N1yow1hcXwUkicfGgj+KPeUqZrsbJiz2S4MMuzZcM6T9+KNEVbsJxW3F0g21jqUn1U+bdWFoAhWU0iNOZzN2w/wa8njRZiFPZweKkTjm9usz6OlyuSMFOegucd9+1iPOLNk1Fc9/fLhGob5rCpMWNB7RelnWSc1z7JpbC2U9cMexK9v9ZdPchSCIbwjVMHMyjSPR9hEf3+yjb80yXevZsTzVDJHj+YXocpGSV5lswWHk813To/8byQktl7WQZN/wf5h09MRyFsip/TS0fLSP6ecf5hC45OdSn+nFBaoMmxnEOXrxbQNgattrIy0aZNfjVwzWG3Q6g2eko3C8QED5cm2LSFyICh3MEz9PdIHX3cMSRM486UHy3SpnJYiBwxBHT3Us/u4E+YqN6GXiiluekFEB/AxgICbguFadGuCxTXb2vH8ctNSmTN8WoapNbmTQTFbEoJ15Hgj62zhXH6AuHweBb/cB+zOd1cl/V+CMjnWztl5zC40AqCHNGmm0mRz1hqBnxs5kDqh7+9Hj8kzgGFefdiQDlQ9KAakL5E3u5HG2dVaAPgSYcxAWLuiGj7dlxr+krVOKMAkiv1C/Ns8tDt2reEqzHfBbMNqolhZEU0yDhPIugsNwoFNGNwApp7b33kStqJAB7xwloPcj86/2Bxiulp64biPo0un18poG4UpeO4VJ3W3clwI41Zo4OjqMepx1jHuOUMM/xMyCSPMVwKIaWhCtjhHZ+dP64tyBip+ovo3ETp1pMHBSzBhJ8wluMELPY4R2WxQqVOAIRgbl7J4Gwqro56DfmvCSBMFmdX9kx6S+Iena+v0gJF1XP9Wk1u5AFLaVseRYgc4uuXEX/KFSf0B0dWiZz495XJwI/Qhdh72+Rsk9xeqV+dVRj8czPwL+q/X27VHmBNIue8QqZ+SUHJHGDO4PdDzQaFHYnLQrXnkF8OSqz8lVMMsBPRJibCdcgWprR+BzYE+ds/BIdPpDA5X50mJ9vPnOQR6OD6c6+patdoCi++lRwzdaFjzU+e2GgYyxg35hTXngf608bTT1oCL/d5U0UExnZNUAG7D/NWFEyL4Fv5OZ+asaIsskPuU/KFFxF73yHY/e0g8xoACDkInzkqWsNDKjnqXDBtiNXGw+KGHOeGEOczv6hvr80EVIKFi0gr6gPPKQmSFavU1Y0KE5gqEM+6sUZOi6ozcAg0HES4xhJhlGRaRD3xmHr1SXSc2HJOCbjKEpP5ZJztb5m5Fpu8io4ALu8souD3vEPAp02/f9Vekt8FetCXkWXi4YfhevyNsWVAylNF0yEZXg+cDxvOCP9y5X9spzAnNxLTa6UHkq1eToDLhiyKzqIOcvti+XNJlWo/MzzvR2QI9a+e4zKmCtcIIO08c2xL1CXIHdKURfMDmBZVCm0B4WXOxXcLdJ1p/xuBqD9I0o7iMDsF4MOIgLO83m6lYJVSnJT6Hy5mJLZTGTkihqVrGsZcrOOSGhaT8+dCfbmZo2VMfmAO4/55vw9j/KDQtE97952pWr/WWwL73tm7V8iTxGt+OLxub2R9uEiC5axZtfRYgZG+2CN8zpBuCq41Z7ETj89NVJ6EkEZztp/asrA13YgYrrso1gOX0Egvedxg5QTmAjHcP3DiY5RPrWHMmsHgwqOzeNRcyN2vkFxmKidqB6o49Wn/9Cb/cCmDVHVuHXN6BTl56wWsIhXmiDgJScbZyOXtR0lSY7w7fFtPHwMyzBXdH4I4JsV2nNJ1LQXxfMdykYxU4v/JwLfImYrnhvRYgyhyJz+xgG9MA2RtGE/8j3WqcpFGE5LYdWnZENsPtDAdD1K7HSADMdMCBBSbWc3qJaQbVC9r9ZMKdvKCq90w2YX5/E2lsvcHuaBiUPJR4waz6puhd7ajI0CPUazvLH+Ob3yZBsgDpP8tOO08lpNCn46WGEbdLEPkdO1PWnlWHJ9dQc4HD0kB8vuXwY8NGJ+shEHsM/cGTALlj6hj37KX2eXaKS4tkEHuYoXGsW8PQczlnqAQjaJxC1ZjDrKNoWPjdIViX6rGh+18z8X0fmbQT8oh/t4USJh5Fd3sCrZKhy0wCWqOh8d+ClwWI9MPYJDXCbY7eRC1NH253mIT+6eGiKmjMNHsIowQLmra1dl0RDgZk9CRWy5nS9T+ehx7XB+Y4lskQIz1pPzI9w1ZSx8hZCIZBoyV0CDKEimQvYDSBsZmLESe+WzbZLCqPqpQeD/P8caSDgmoW91ho36mJSTbcvfw/e5W1vKVCS5eC3prE+/8pdL0Np2ChT7eVkDSg+zwbb90wX+beSuRKsHp2df3DrHC2Q4YEHsNOQdMZR4KrVC5MaTEbz48RXaqVgb7d2QX+GoReCLKqspnvT4vzHeGIT+aub09dgd2+m3PJB5NNSSepJSR2ly9vc9PENNTQ4xuIORKUHNB32IJaxSWkvQog/QbE2ySeI0ZB8IssP+PTKINo47Tngm6arcbHg57rU/nnng9scI1qzTAx/z/PCTnXjisLwAvo1chNVS5Zux4mUfDbas8OhL+r3Ds3uRRMzjCY784wcROluVx9LOHdbGdUI8sbWGt950oRzB8tDqshLITtYEPsDD3I1zHftFXcuVtaiBHKomv6+AIaEzOROPimA8JhvwLaBsMpmEiujl0NjIRvcXOjpYejs7s3lj3E6SXYlg9pnKEr3gqI+ev2sboCy572TgQ2Xjm/54FJsGwVvUlSRvH8olp8zX1sxERgJlWtWNy9H3MQhbnJJGWHHX5MrtgtL+UcP26NIE3zZDdEffFJsXFOL0KQg0+UiiQ0UN6kb0szqT5Ond2q0zGoSBEURxZL84L8gD6SA0xCopwplFcYsq0maNHhlOgL0tTOXkM988+XzLKKauw9OcFWkuj070S4vYVmFA1QXkihUyPpzZfyi597ZQI3Huj52fUnG5J0UQi8nfW+XzHhjV7bWqJ0T+GrRqN31/ont2usw673FoAqXFjYzP95n2CiDJDw0ZrCMOFTbCil7eyFcsDkmCUMEG2hKbGfQ87EXEJJ/zqdqZVuGwquCL02kmUE0XiA+TIu4LjDoy6coGd/F9n9kHDbp1CSjQS/6z3Xto7Vb+Zrohb2zFCPxk6Eh2W5PJdoAmTs7vSeNxlIrKjhPn6NwobI3V4dMmhv/whI3sKlcSL54hpYWXNEi6zdxYhd/nzDfAeWr5U5YvQ/fjW/BWtOVBZm0W57pmW2jlREzY6NlnhB8ughvY0TmsEzF/fIokyYyqHYJgmX+cw0wZd2092HGqvbrAbYODQJ05fa2K0Kt0oY/s2W3oGkUUBOZLsPpl6CjA4jTVCk1FCPThqQPHA8yfvLRCYEm2a8+hEr94KeIGm7mdouYThjmTswqdjnxu14EtO2vH388wEodZ+CRiMyh4DAz8E0h53NJ+0Wc53i/AE63f5fAa8fkCYYyIghn/EKyNtkOMSRsyaGLi6BxR5Kfr3ugm2JR5OY95W2QXjVHe0SxyaAJT4oJhR1rZoYjVDmlr1Cq2Fo4AkC8gmkpqMc93VHUtmcNLcdLNOBioBYGlYzjtbQ42RtPfUJJOq5qGej4dThRVWXamg4afRCDsF17e0WdCNRO6zRHZ2WvBBcPmJVaMiAlM2hWNBfS8kBx5iOQ54KilMRObOAyszT7EKGDIbJmPfuDEXtpyAh9ZCT188uzhIiVzQ+rroMNPkUHvaQ5fZcomytuqRQDjM8aa1FqeyeqhufmkytHf17cxZ6Ug4HT6gKSstYpDxbxi3/GlxhtreocfV6K0+sTQDvB5roBI3r1/cxZ9kVneSc+lRK8E812F2wb3RvCvuvpk6K7tR/K4xlMlm0h6hXlj58AMprMw3L7VcsKKwzP3eEWCidvmVXc5ab5nI1ENBCY1Tom5L0cuGaSLO3UkWqrh7X9/JY0tzjmfnjp/L89UWEJYmYZ8cwxKBx/FjRwcaG/z/rbKg9OX39MY1tFtgFnNLnPhGxqakOocxxWRAQrl4KPv2oV/DB+fUcHWxaQ3l8x6YJsLox5yZvi/UNd35TJp6M7VyOrNb7CEPJGXN07+cRVjvT8CYhAUe3+k8OKbLkN843LpbouVQTLGwJ7OARIYNd2m8Adg7kDd7OrOUsPHgCIeM0P9P4jon1f1MKOSQ/ftdCZZLfvbsoReiB6lmbQqX+VO2gmPL3yhcuYvquNXDEg+LYPQtCmVHqSiQImpSCP0TI0WhGJVcmzaYKDdwy2LGW2fivFyEq34JlOLNGZvZkCuWd+3Y91ghg4LitBFr2l/QoSwht5mtmxi74nZVSvlwSvMHRJVzROwvzGdO7Fil7pLSRUaZZTpizQbj8kW8g/H1DlmHEppq7oHfXGC55GYpw6gIdGBKnO8pzQoS9eC7lZRLqER3NDu107JImEd8KiInpwJjMm/OMETnw+Js0HrZ2pvdff1IdT9i0K9++VeLJYXELMgRf+gkbD+Sas/r8GTWUfNCqzKoAT/Tq4keATB8iEm601Szfth9KHOdCx5sRArJ/VMlGwwUpLHo7d2K6StVwOUT2SrhXp40ICW+v0dhV9qArdqi+1nlHI03C2QLwhTek3vQGrZf4MxKxLoqSKyX0PhsOj7puzYZ5mtegMztld/Jj62wOmnTvcgdQo47YDtavXJPZYJz5ZhJSC7AoQJnnNyBukrbH3NNQXhkp/BLcTYpYhg6k/bIgCRbi8orUFnS6okkADf71LSG3Op/39Cv+kpUciibtY0mIVEoRhkC60bkdS/RgErktIosXoZNNfrt6m4QvmN58GRuDcA6SsUf1abhrTFaGgCp7Uh8jkMpInZl/l/EHc9Zo69KoBj0t/HADUTr0AY5L6pbAvqZfXxSTesF8nwhnjg5dqLFXmFUvKlfPKtHJxv0V7/rfZGQQEl508QbqtGNa1ZkbxGFbhbwdrokdbOM/h7eTR5mxTquL3SwTDBCuaM8WEa8k+5N2LWbpfZ34UmGx0VAUM5RfPjuaBHE2A7stx4fR/0RnY+g9xhdqBTSmG4ze6uRAvUkPpBSxTaHznoKI/xT28B2csJ+xN0gfGDerzNxqySeulUi5FQFqQqJQjRNqM90Mphh2SvglK+xQqBAwFYWvV6U3I8UHXhM9LT2fXKa/9Ymd5gSM60oT5wimB1mqhQ+vOpILN1Kx5cMIxZyi+8R5befdoHNO9nj1tkkKj96esg3fmXTvAYBKXhS68WptSY881cqT8VGOLpGUPY7hNb1kGPyxzOmho8Zvntb2OY5nOJSBRc0RQWMq9sPC97b8QtYpfym2b20xs/x59kdlC3RVQzLSc2VpvPK7NqCuG0q2PjP+xrBuanGeaMsvha30q5+pP0P2ElX35qFrgaJCntduykP+LE/teU6tlzIWRAhrnlk5haLETNQAnPG91OV2Y9+mmOnWpRwxD7sqmbhXA4EN0ZJX6ikh/iOt0xN7481SXt+djatuV6v2xVX3dzlAdvlCoAauThWhH1GWpODqpwPXO6r7bTiK5W8oqDhLqv25h4jzIw5SSzE5mJqhQUc2FWRTex4Jdbw3dJsJd/lD0Sp4GCLn6p5N+yXG787cS5YmlSND6tN82FeyLpuRwH3ihyhn9yxCm16JyTNp48VAgkso6rlebt+9j4n8mApTm7Yz8U8xd97Vq3Ym6MCAzVNcE1vsFTFwc8sLdUQEF/eJrDoT0gZYxVUZaM22VUxLehGlCPDeBulUgSSRKqLoZ/lJ9pXybf//JI5qewhd/QyCU5ACkNInKgJsk2gcKoU89P1vS0lq/aHqOg2DHNBsg/YtiyEd+uOTFUE347mxr/I/Z1FVNxNk5IjmmYPr11D3JjYyNmnxzTpbLnjHhpuR4+BcsX5SREUdfCiyIxlY4cnF1+0sg+5KoWcT7mXH5Saxd9E3zw1OLuUBeun49Nhti/lZZ2eC4KmOBT2GBX40O+02D+fatYVNMWNNyr6qHuFs9n1upD8faQeOGM9em/vWojqzGU2Dc4ZHFoMz7qGFfGrNT9gBYcEAjhhmO/D7N3CEcGIE7RAbZaAYyrIoZTzx+USfG76AK4Ri13UtAYtpbbx5mG00w2ZklGEpM7tULFwesuo9TUP/9wfwI7z5qM9pNxpQL4ad7rrDYITtGv5C5RiWsxsggU4d6fApq8MqIC6GkcGP2rrGYLTpd8WAo64y1mw8+VNF57jHKdyFouj2FDVijJOKm0VY1OcLLHHV0NPt+yYq08zkLc10lhLYxtoxxI6yBrcjMafajVFviHSra2h1+I7hnbh4yRzxP2KNotYVzIKY/pu4+a5UI1wzJkImrG/9J2S9Lkkewx8fNJm3H7uDj57GAsuzVUBl5a4qEIepmTfHYgkhRTR6QoabgVvOo4bxjbCLSLLP5YJ2+7Y8V6kzozVsY8siLprpx0bE5I5j5X9jQbQWY/KzGFpW0Uz90wOBPATOE0ALqKDmF/pCpuwu3ZTNyJGwxDkCze9oVZIf4uHJ32Z8andEVwqaDjQv7D3CeNYf2BwR0UajyrxF8LN38AUm6WxxwWCTJoO4YMj6l0UrR8AyWnr4aFdCUoouZ53h3VxJc5ddPMioZF2xG1Sefd8lIyNnLcAZxylVoQeQOfTL/7Ub5htUWD05WkKK/6myhoxyaeIT2adKFs3FY1oQuy1YNJz4c/Jupr50ha+HHfu8Nw+R695YVEJZvMrKniyMj+rFn/0wUWpngj0bSviVuahGVA2XIStsjaxLXm4oU3z2kmkQ89Cv3l9xIf588gbRXKJoo2gfktlwEN0549uiYbxce923UuswkhNdyUmNsEI3boEcnr9l1Uw5/KcrUkADduZNORCrMp983wp7r6LtApcX661MpPtpavc/AwH6CtRJa7CREbpUPKsacs9mXB+mvG6BRGJ1Zodhj062izWNBFE8XpNmaJ03jUAgLtSDH68/Q1NVkE4O7201c5p8DYSA0JS+gqcZRriyV07tYTxcwt/pZ4w49LZMHH3jXPo/YDFZ+G/djX1uwYHuUTbVckov5TZHuOpD9SbENYjh6l9pis19YYP09DKxw8t9yAGTWVr+rJ9V1NJfTMe9Cuufb58mrQNT4pzTtk5QC8h5fKxFjnpH1lfV6arcx5DWdG3OjDeKQ+1ZXeWa8oO2Nw3Bb1MfMNsH6x7GIbzqw8ZzBMQH8TUuotSumoITr+6HBhLiReJuucpMdOk+LDBtJYls3vnJVxvngZz4cRHUe9I8Pal4aSwD8ffMODpZmGIXqAZ+Yi6K90a+QHFdwICRC9+mUJsdhW5etEnj4sOx4a5EhOTCEidXvPKDu2ShNhhplJU9zuc6clgHa7dTNmkguWfe+82KSYXKywQNFA6U9iLOVDVxNNho8IIwc7X+mK6X73DFNFLZrVx7rGGKD7KBOHj3ZQkBZiku/RgAmzQWfN1cWI+hmpEocr3Swyl4WwutdBlIeXVaxpYHBygOjWU5mqU/Bt7T/4yzV0apFCVIPwWSvr8QnFmwrOZnhbtRHkCsEJujK9pY3DJKDwn7WZYjus5hylXwYpvyzzyknl/wuUix2ytEOn1ZF13YMRSmEw6YegsuNKZwjDZDF7anZZ8OurYONr3LuWminVIerlbcNubs/GKMrPoL9JrmaFEUshvaeB+0mE48YInk7Oc0y2A7xKrm+0w9199MBhKZJmRvJSeGmeq5T97Rit4XKgOQx77CknawqvXLFyIkPFbP0qxOw93XF51OIg096YiuwyWhXqTe8+MR+bZC4bvt6YU6rAtX3js8t9qXjgWZJQ7p2I7VdnswSI5N1tlsAC/b9BYQCf4/9NCILgHh/dnaPGdePwE5VccGwtP9Uyk+masNSNyzLb2XrMwVI9LTKhxzvsR9Rv6SFmRsMqAT+z5h9GrTtApLUkvGkkSy4VxFcqqtq/KAHj31JR89AMmt8VLk0uI9XJ0snB1WrSyKVy6dTHWlboK2cg2TXM4a08rfKAy5asSw80csUaTG6fC+CmqkKcf1pg+3xkmrPam56LicPD8EIwgXXrgthi9NBnkc7fuSKz6X8Qp+zUesMGM102Dw3s1AHoP+oEmm8kEK7vqiJ8m+Ol1vsOS41MOPcHiNgHBceaEjHHJRGCchfrSEGnDZcGQW1e8skJJvo0XQSEnP9CoBS+NC0RJZZc19Qw+NZ8Y9hUkBtjGrflSsGPXVUbWIDao8xB2R2jgQmO4hz5nB2TFVcbAk6eG95onEs45spTx1/4wNL6upsXLVRjW0DTn+pJQKqQU5y1qW7qM7hpyjhGMdJK5glblwMynghcct460blNCo6X4S5zpfWcc4h3NO7TIqN1KxX47BFJaDKR0sqp+3mZVk+4DV51sNFPwNCCXmWJfeeMnlpEQ8yqH4LPNJ5/K5wf471UFvcN3t+TSilviqd1zYV2mOdDoVlO+JejZPkryNc1tkRhhAEG1n54+yGrbXdR+wza/usDniInh8wNx/HpA8QPYIfXprWG1B0AYnHh1pEaH6Mgzj/qyrpWN4NxphPvtCImJHblqG+GLaVWoKdoqFSE/rg+x2wMi95884Wn8shhGiUL1c4bDPWGM9k/nQXwBLIr2pjrsHUpDjGHL7beyWWc8k0SvSa5x5DEtku4U1NQBs4bC9zqNxPlhZ5X/SCAHFMwtsJUH1jcMasm3rHrMYoHI3Y4R/+OWWRbizklkJnWeOrURERIH/8roonKFV1szbC8Tk1ULbJjfhI963M+zYBNqeCMWUTY9zVk575GlAlpWY6T8llv2SFMWKyEKmcgkB//qwTWHmEKRVBgvoJEhNRknvxlTTK5kek35csm/X0tPDzv1wP1C1doNNYbsCmYdtIazFt/93YoK4l11u31jQZtWk44+o83l7JcbP42ZVza3NZYvWv3ZGC8lfBiyp4MhRSTr7/VgA0i4RhLM8fFRt1udM0Ox9uoMBNz/zvSxF25EwklNsBpa4cg04YWMvBpHyKdPBH5J0S/Wc9TOzEdNyum/tG7KpnvdwyA1XEjlD2WJ17+CVD4Yw/fNI/SPHTj8lA/b+2dZ4uYLMyGLm6uUsYHNwU48s2MiGn3x7gYDq9vIkyZ4mqLfPlLn4gCwf7uhlKLhZkWCxZSFB6r4aLHDD5Rkynt5r98rGySmxejN8g4leIgk7JME1+AIbIoFFtfa8SLQAb4+aAKt1IlFm30z4gAlyxu2C1HXpuTTXEpereSRRomOWZM65JGZZKfRkHgNSXHh8zIU1sSjoWAjRtpjQMSS3K7u+vn9Upy5LOu/34huJkuPuV5nDdBR2M8Aw/06SFV3R8eOlse7tvjy0zYrB/eSYjezxN3Br2ajLBXu8g9UFSCio8tkNOk20tmIhLGg1xweTE6stQNwB6+LofCR5cu0rFKSoE2BEMCtqxoaYRig34xUbWlvzkW5MCHPutD7akM3XPAamPiwI6FFnd4eNgrlMcO0t64eipMsPywl/e+yQDtp2ETpy0Ew9AiESA5up2bRRCfkQ9TrmRAQn0hxSCPt5Brfx3nZOiyXa/hvQU7/0oLgEqXwycKdKV4JHe91rG2O+gHQUYxC0a1ThUJMk3gQYW5TEj/aWehuMzaxDF/VfNPUJAqltqBamCkYuNVK2OHhqPSZjcgn6OeAa6ejVrBqQDRHCpsBUsUsqRkzXP3ElhTAzu7lHKZeFtWCOGxNku3YwhtOrkstjoEz9rUAZ39QBPsjBpX0kCX3k/PXIdk0drRHkVn/w4vgKcuL2pTffsaYqiIWnjP6eaW5hv9h28rtr/cuYHLE58R+FSB6ei3Cq258LYoiKTLu7xVa2ZpxxUNRzWNSIQi0cvGINrQg4kbFkwe+mv02TjzBt36O26Zn3lTuDAupo92NGTImYGAs5uvegQHLwDGAHjaJd/KVwwq9uxjPI9rSAKcetOZUoCbnXJe73bRQq2uPdcsS+xzXWaznVXmi2jAetMkrg2ahEohqPCLEBV9oQcGCK9BZCK0iS8P3UXqXSUIJIvblCJAc7OFevDRvRnriaL742Ige6+aIqIOUdy68OV8dATxqs4pJDynTZ/cvIjkCyqH3vZEp/dwLO5HcqIaOMU9/jQHLmzhdD4lhfYApsvFRpGqOYlCZ/35bViqS1c+IGN7fCVn6YEkKjl950qu1QBztMACifx2QLty0QKNY0AdH5RGy2jGpygANZiq0+C4SWC34XrDxXdytj3Cc4akAASqDfKQPNMnnPhIho+EexS7ANY+bGgB/xCcM0Kgqavqwpu+gCaNE7b/39C62c558h4uo+USJCWbc+NixwLI+SDRFyVBb775go+Bs8WZfJYENGbdOyqqlWClMiut/oyAKrW1cma5hJOOrWTZn0KsgAa8YakVN8oYnO96LUvHVa5KLnnN209jMunY1sGJr6JyvBcxBsJ99SjjmzmBVCKRCl/63OICD9N881FCixl4gLRWwykHYqYml1H7uQCklDqPVMVO2oVdNLvLV3Md2UcuzFwpUF+3kKrvyLf3BnR/4PO6NUTQfFSclMpet0zCFxpmkRiNo5CQ/mjVa7jjVpN7feo48qxJnfC0Ko5CkkEF22OJw+dpNoVn2+8AMsY/iekYs2Dia8rBO4dHeKZNVHE4YZL04DPxpILOE+Y//jXPUSChhdb0HvaGCfrYNgNIZsuVMqklUPOHauoVFSbLtlgdGw/khf2E4cpSWQLtxW8FPonoxPRiKOyHxCiKGdQXDbt3ujuCzVanZ3QKWFkM3XH75EoCe3PI0pMBTG2Ag5SCEkFv/QJDw/Q5fYdYh891vntDoUWT/Cb1jXKyRoSE8jYKHJjKnruMtsebFSCwvBrt8P20G6Rbn/8RQpTGUGaZTYNRpc4QUE7hsYlesgeuCkVwRO1t4E0X8DIZE057hF11dPSGaBNGiUxaCTwH6uKPQu8icmINR2a7mYetUU9GyZ9sKnjuaiWwo+C+KRnDNDbakttBT8MwWsa4/EBUz/HpAIfH7VU8fbL6gf5LrGhgVN43CImTHJQDghRGAvgy/OoCK2iEUdPAjYSQLzIiopXMemn4Uek9fMK1g4rJeNeowGf1xwO2RKO68ULG4da8VbLXNcWO005J1fVEvymjHt3OR7XBQWKEShtuTYM5PaKDH2I1yQk8VRRxfirOsm5eR7L7Uyl3mWrH/bk5HLwd7Ski7Q5LIWCGGn1RDuGgCw8CjBNeDhExiogEmHG8CJlJTTTkZ+qUhOFxHqlyOJnTrFMdq33K4+RBlzPDQLARXTeAb8GySf0MNknnusjkdpUeQtbcE40eZ7bVFc9JBar5+CeGi0pNly6uXKp0dUZnQKjfAQiW73ZP+lqvLw3Reqm8k+nTRJ/TxAJlZQQzJX1/vkdyzbbYNO1zPp41Pf9KNA+HW6SBvAPg891tK7JSD2ONErGeqjh7yccZOeL2uJrI+5ncG2Bi/Rl60TdcwHIzNnD5ZohaIEeHw2HYPML3/sIirTLOgJ7PYv3iumG8PJWja3ASp8olb32JGYczwT60mnJTL0PhQ9uvvYSlL4fhQiw3pUIFxXcyA1Fi273xqLV4CSKuHdQoOtTNJttaTfC9H54iSL7TsXl6TpLfI1Y1e+VfNCPBHk/JtIe0rtzl8qSkxpcX2P7ZfyjWsvYfvjYi0GzpeBa5i8yIpf6+cJbZwE0aLT0JqvzGREezRomjRYcl2I/o7S6PRQ510eSypy1g8RDyntVwfLYW3yLVBR7J0E/HP7Q71Z2c8sh/v8J3SbW/LgwS+yXtO1nlA6L2ZX+sJufSxBmztsYa2mll1N0v68V11eKz4zSrkeasQ860AN3iJmdkIl690SqZYfp9WAm9t3wg+LwFd+vmkjwyo5dvTrSwvA7lcX5TwISMy9Gvh1G6uSeDFookHNGGzAp2jgegFRhfyNORBRri0ApsvPyll9j6KjKmxwFC1XKHpWpFn/BuYKyg8aI31WC/8nY6uzb2JstshF/74i0LfBZW0dz0qfXSaP0UPGGH2OYEj6p2mb48dwbI5/2frSOWB1PwjDum3OYRE2ho4LgmhdJJfnUBBEkBqVnwNYNrj05a7m3Gg/7e2zSnS7FRY+jjq48H7nqfpy4er2MbTHSVaLrdXHaKkZ0b5sgWxoVLN04sViFDgTiCjNPBsbKT89AbuJHFnBMz8J9uGddhdfe8vDqdkt9mXqzQyO3u4Vjr3rgW4Vt7YIJ1RZy0/Q6OZsBAkqThBploNYnxKK/HJ+Ozjh1C+MQYtNxPdQ7JiIFws6aCDmZHYHy/UHBlC4NYna8P9tSLYtXhdaGTshcdXBauGw8uWVZCN8F0qpsVqYJBokiu2N1Eef7kE38mSIEsKi2qr+PgC1FrZpOYKgwtMf7kgtkxqzZrtcNdKAO4jg3VHEqikYkVNg3p9bgzo/JOYFPVn7HxVzKTT/RGntQwOSPcl5bonrQqRs7StOmtjaV7wntyIe519ZsE6di0tWAjXgEUWSuTQTG/eJaSJx9W/gyAhVTR4CG5IOggus3hjHLL0/w25yJCOTYTB+LKdh5FRvXHGDPOIiRBdwVkT6T9eOZQT1rPKUHWfPSQGd1FvhR/JWkdkgR/F8JUMh7nJ4/Abt1MwpW/QtknoxKwS522duy4EzfgwejF9KB+9yM+vNXKZHgHKWPBhxOr8cprZXRfluOWCZ3fdSdRcSB5Jn7EBAsMnjUHwjKXM5JZ3lCfdbA4DJrY/5OoIEX2WQlm6xPKv2rIAe8oy+izo3/+oOE218ZfJ43vWTxXw3xkfUdrxpqRrpO6KYQnUPVRhkp/e+TgoqzeQpr5Xvb3XdpggVDVpWspLaD56KN729q/+l+XoiA1r7aGrqidO4i7GR+8G01teoBiLfDPHsytS+BeER0KYSwR16viKYj4ZaZ5f8L+wMl2IbUjA4nxA6MxQ9vlvCqE9PRmlOb1cAxzEQ5ACisVzc7SDxPdvcTvMbyjJlmwwESQq9kcR3lGogQ/HxNGPbHG6CDXrNRwnzU/G2KlGn0d4J6PiGpiPsemjl9WLjtKuO1VPodunF8ghU3M4IKS+R44GCn0vL/Wb8chClYdWx/QhwEzdJPPue4HsdTNmGfiZnV9eVLW4o2lukSjLDDqFAUbuulN6SETyICy7ynHzqpFzG77DcwZE9d2MXH2fSP1b/xiTlVzfm5RQMEiGd+VWp+xtZHa1i6jfUMR+my4eSYHZnNme65Om828ccz5WOR+Yuuv+Kr6W+MdKjXed4b+XmDpW9z65cJgq5BiBDl24tfKeruOL/UwOEyUupDOfcdi/wFSzWypqplIZcOvDf8qSU6Y7W0aRldv/JghvruNCUDOMT6jdnfjpvm47riFAB2IJzPHwB4hxMnQpPo9F9AwLvPTj7t2MWyYnoNzDJs4fErcC73X2FsskoALcrOW2eUZuLfYDpmRFM92ApNGVWBC+9jvQNMor/w/Y6Ew+ch8Cq+yqZFLk5Mckq/HO7qOfMRWS2+gmdUYKd8KLmDuIJFRs66WcETtu7kQSNR2fteU1NJ32PhVLBe4BoNNjbayWaswkHZgKLFglhBPFxxr9L93S5/pOp3hiyYLY3aJnYewlrGRCg2jra9gP7sfuzAMN50/a9jY10V6XUd6bgINvuibY0w1mBqFJh7jDnwgHpk5tkXhK4nT60YqjvxMBPGKuliMNLVCB6McRqoStt7QU5UnKdiI2Yzm3+X4l9tDdI6Ns1hosH5assVe98NbBZcHfUbh3l2OlKrTI+uHTbLzPyfp5tCbWmQANYDJHQO9f6WAT4VX7U+GJLGVm6pt5unQlaw64/xPdA9YOUJuRQKCbnJBXgmAnkKarwxyfPkyW1Y/Z+7TpSOAQLrmyxffiJ8AQDYGZHVNaTnHqjshLn/Gt+xu27oxo1x2kjr6NOClmkHs0Ho/2jJlXC7M8maDqVgcuZNtCPOvxRx00tthXjl9+JHSAI5z0GxeyIFA+WDUXQwehS+zeJJzlBJcROJDJw+umqBDl7wjOaZ5EHKxJLqM+13UsOJzcOsC98ZnKqiuPTDCyqrCLfl2Yl5t0VnxA2p9eWnnnQRG3Fcy77b+d9GWg4k3pVlgfoJeQ1HjC6nF0zcC816VpkEPWe4mcWqhfXrqRKS+56Eendd50IqqyUW+ebcYAZPOxHuLAoho3Ohrib3n6I1kqI5SsVThY7TsLmcn9R5QgoW0faIa/51HR0WE8I8jc5TsvVsi7ctk1IMer//CddrTPJl6IHsWJWe3CDZdkptrrDBUNL3twfZmDZ/AzdC6YEspX0DRYzmt63DgHXTRB/5n1MxaC+f3VbYel+fVOBUGPJaHWFTOeNDS9KIeidjvYRxbGROZMbVZTTkLQnYgDvN09WO1CKB0RiB1OwcxfRPmjDQ4eITmzi5sASHQrTyk83oCyTwOOVTkdFehSCk2MS9nztB2uehdD0MgnKQC/W1kGnofbS3nQ40UNvWW5E4A6IT3gFBcz3/cn0eDuZkzS1L+UNO04PHSSBLaZgzs7j2wLQK3XOkIorb3hPkWlEM6/nAK5uFviPAw/5GaGw2SHMAitiHFYcSdkD10G1DhvFP2LjoZdcCFZ+dSnvJ5ps9InbEB8ae7pCXL+3vthu4wgFkBm+Bxnx8vVVxkUHWZrqOgAKu/142qKBFVbCzIiFHd/cfECWuP2/2hwvSVjst5v8ZGlTjcW1yxqItq1Zc92MzZYr9Wq5DVH+caMc8/cKqZis3Frl+BBolEuTWEhwRSxMo+VeVzPSG+Xjq+Bj7mhiZPMyR1L6pTliYgIeAfpIyi6GWyXPKkA35zvwmfuvzbqaJHkH56oMNeK7x1k2H8/5FFjOsyOx0ZZCq9N1JJunDFMh4ts1d2DCjDkVttox1a3DQxbCFYAcNevDDwnyBaBht0tzqidCTblXLRsBTalbqVtyAQ3Bg0TFLQOwSGKW3lXY83IiprlGX+zRu9s3RfCm767cKUlD3G1Dh9/pomiTod4BF6ppTMwBTdFtFhl0oQB6dlHzQYRmMNScf2fBJWcZLYRJGxWn/PNrUIkb91si0f6p5B5n3AgCBlsvpTRnYi8nrKRfeSUnhitxJ/bpMDmU3IJkO1uH4PJvc8310RZt1MFiq0BiD75jyHXA7gCIW0mrwhypuFRv2aWPsovvOYzhxiCLvoKoOJxwYl2SpjOPiVSpvS/9J3LnpDTG+VPDNQfBaGorChiN61v57h9wCXkafxZQL3NXdpxaqrhVKTLGuXOmgdRB26UQnvjhdw7GvAhOQZLRn6jwIbyN/3MhyhZHMFvoUeb80+/jtICIAasU2Q4J+MbLTX37lMGqiGov0sOKVc02Qg8fbz93N+hgA1Kd5LlE1tw7d8FFM9PE1ALX4ihWwLCBs6xeg0BzN41yGNhI/y4yIwwdY4Dsd2+4na34I65OhdfLy5p3GDDRSQ4FnlQoVesdZqEzctQf0H4CFxwThb/nV1LXHxj5ruc2PEBbjvJO8NICp30fa5D2Y5vlEqrdPv1E+JhkCYt7bMji+UQg0T8AwpkrBKTH3jHj7oYbYkrtb1DXIvn6Bxwm1p5+2qy6CK4U9k4XhT/Zkff0kDaRmYsZUlgF7nw0kGsmz4Pgb8eSKpj0xa8pmACtLrOnJVwxAhuU93VJNuaN9bk2gFkbAqxMMSXMW+7aqNML+PZ1dTrSCb2OPV422sbjJDvDNX/xM8WzFbrLKk5GEPFFDs4pchiEQBcE6fZBHmYwQjcr+44vXKhV0njVc84W9G67xkBf6BNS8wYwsl0Tk9qklW+Egymx5Ns1DzT4LinFqBoHIPnjdqfy2GlZGLnivhSStmvj3r/3gv4OERnNnIqpA3QR9delPVO4vuGfQUYS1ru/kINNa+JPPqla2K0RrT2/ovTmCWjK1A8NBRnvUX8o3Byux0tPDAHEWzreXn4/8/3/THqu7W+R8jrhxGfG3iBWWnuQcgwEG9foP/tlT/jLzzIYE98eJWrSR6wl+Vn2gZm53qK9wmw6+0ENIJwzQb0UaRJ/72hux3d5+9JWgPCRVrMCQV9Jcm++0BN+0wWLCxB63ZgaK41V75UpaP3m5T15iTl/Jo7qGxKULsYAHBY7fYhtA4kVxibUgFOMoyGVhZ24w38ryRzZnDn0uTTuV3ZDYgDDEoonWjKPFZ0bBLaVgZNMlJXFiS8Ws8HRjN++3ZiWc2HctNb5Kl39a0E0wNGSYr1sBIhOUinW5FMAkBSYgK4WlfR/jmCyULPCtUGEr4+p/JLyeFu0bKR0IYS9pA0hidW2az2C1W5PAdezrXZmwknM+HxTXHhJs+ahQ8l4dD8WBpQCUpZBaf2gp+htAW2kHessisSTtrCFft4Cfr2h0fI4V4jGyQDU2bTKEzz4KAPhKj4TD3nk+pzVrp3KOIShykl9Kq85NrzWBTroDRCKINAVoKXUiOx/2aj1ZUnzBLc6SSZFfFKyyiD/KDREZypEuf9UP/y+OdGHCAb8wE/TNzPFrnlqsvbQIn7r0jDeRg9NfxF31RKv4RkKbfu3FQsniHkpnNJHpLkw9J/z7jlmcrQ1DiKSV4tLi7w7WuRIF5fLS4w3yW/Dor4zPL44gLIT8D4t4oF9N3efgCA8jZrcqiV7YxdsRmAP+1eU0FPTuSzokmcCrX1g+ZBdqFgUGpIwcO2HxrW7zj3DTcKZhyNNYQm3xpIfKytD4++NQ1XjKQip/7xHCwNL7U1D55199IN4ac3rmqxZoiqTWzlLo/etvUS6n1ydGGIyvGmTTNkcuqTecuqAos8o2oGeEOT9q4r1OhYoEK7ToAlzcXTVSwnb+pIprxrNXfbPhV39xb58o6zvh4rXjP2ZOVYZEeJQYwmlY1Mw16nyftb3DLanx3amJrL8ee2MR0265ZQumtzoQTlnRporq3lBi+69xAm0UDoev5nm1GPr0VSiDpbWDVPPBRVZsqax8wqUNJDKhw7Oy5KnV4cu9OY2ZFoxXLXrrhyautsvzYiNuCyF2AGgXLzwQ71FmiiFFyxGHNzOHqgywzvUdWOwWaK/ygnOPlOmWBhrpL+LQznxSQFU6Z0WAS3ukMDmbMC37iWHtKLN6lxndYNRtNChmHhhC+NnnihMZcw+P6J0kHKxYEMoUkUMJcjcQshXsXhVXmwmvH1Ixda9dEJgLgk1VuZOVVRHpX9eTQ48dKZREbX1SiA==",16384);Ha.length;V0=/\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i,Os=null;Rr=e=>{let{source:n,onError:t,effects:r,interactionTarget:o,worker:s,label:u,...i}=e;return i};jo=null;Qa.blueNoise=function(){if(!jo){let e=new Uint8Array(Ha.length),n=255/Ha.length;for(let t=0;t<Ha.length;t++)e[t]=Math.min(255,Math.round((Ha[t]+.5)*n));jo={size:128,data:e}}return jo}});function di(e){if(e)return Object.prototype.hasOwnProperty.call(ui,e)?ui[e].chars:e.startsWith(" ")?e:" "+e}function $a(e,n){let t=di(n);if(!t)return e;if(Wa(e.mark))return{...e,charset:t,...hi(t,e)};let r={...e,...ac(e)};return{...r,mark:"glyph",charset:t,...hi(t,r)}}function Yr(e,n=e.getBoundingClientRect()){if(e.isConnected===!1||typeof e.getClientRects=="function"&&e.getClientRects().length===0)return 1/0;let t=n.bottom<0?-n.bottom:n.top-pi();return t>0?t:0}function oc(){try{let e=Za?.querySelectorAll?.("dialog:modal");return e?.length?e[e.length-1]:null}catch{return null}}function Al(e,n){if(e.eager)return void(e.wanted=!0);let t=pi(),r=Yr(e.host,n);!t||r<=2*t?e.wanted=!0:r>3*t&&(e.wanted=!1)}function sc(e){let n=!1;for(let t of e)if(t?.target)for(let r of Qt)r.host===t.target&&(Al(r,t.boundingClientRect??void 0),n=!0);n&&xa()}function lc(e,n){return!n||!Kr||e.getBoundingClientRect().top>0==Kr>0?n:2*n}function mi(){ga||typeof requestIdleCallback!="function"||(ga=requestIdleCallback(cc,{timeout:2e3}))}function cc(e){ga=0;let n=[...Qt].filter(t=>!t.live&&t.prewarm&&!fi.has(t)).sort((t,r)=>Yr(t.host)-Yr(r.host));for(let t of n){if(e.timeRemaining()<2&&!e.didTimeout)return void mi();fi.add(t);try{t.prewarm()}catch{}}}function uc(e){Za!==e.doc&&(Za=e.doc,Qt.clear(),Gr=Xr=jr=Kr=0,Va=-1e9,qr=typeof scrollY=="number"?scrollY:0),Tl(Za),Qt.add(e);let n=(function(){let t=typeof IntersectionObserver=="function"?IntersectionObserver:null;if(!t)return null;if(yn?.ctor!==t){yn?.list.forEach(r=>r.disconnect()),yn={ctor:t,list:["200% 0px","300% 0px","0px"].map(r=>new t(sc,{rootMargin:r}))};for(let r of Qt)yn.list.forEach(o=>o.observe(r.host))}return yn.list})();n?.forEach(t=>t.observe(e.host)),n?Al(e):e.wanted=!0,xa(),e.live||mi()}function xa(e=!1){if(si)li=!0;else{si=!0;try{do{li=!1;let n=ci(),t=rc();(e||(t===null?n-Va>16||n<Va:t!==Va))&&(Va=t??n,Xr=jr=0);for(let d of Qt)d.host.isConnected===!1&&(d.wanted=!1);for(let d of Qt)d.live&&!d.wanted&&d.release();let r=[...Qt].filter(d=>d.live&&!d.shared),o=oc(),s=d=>!!o&&!o.contains(d.host),u=d=>Yr(d.host)+(s(d)?ic:0),i=d=>d.eager&&!s(d),l=()=>r.filter(d=>d.live&&!d.shared).map(d=>[d,u(d)+(i(d)?0:1e9)]).sort((d,w)=>w[1]-d[1]);for(let d=r.length-vl,w=d>0?l():[];d>0;d--)w.shift()?.[0].release();let h=ol(),f=1*pi(),m=()=>[...Qt].filter(d=>d.live&&d.shared&&u(d)>f).sort((d,w)=>u(w)-u(d));if(h?.overBudget)for(let d of m()){if(!h.overBudget)break;d.release()}let A=[...Qt].filter(d=>d.wanted&&!d.live).map(d=>[d,d.eager?-1:u(d)]).map(([d,w])=>[d,w,w>0?lc(d.host,w):w]).sort((d,w)=>d[2]-w[2]),p=0;for(let[d,w]of A){if(!Qt.has(d)||d.live)continue;if(h&&!h.roomy){let a=m()[0];if(!a||u(a)<=u(d)||(a.release(),!h.roomy))break}if(!d.eager&&(Xr>=4||jr>=2)&&(!e||p)){Gr||(Gr=requestAnimationFrame(()=>{Gr=0,xa(!0)}));break}if(r.filter(a=>a.live&&!a.shared).length>=vl){let a=l()[0]?.[0];if(!a||(i(a)?!d.eager||u(a)<=u(d):!d.eager&&u(a)<=w))break;a.release()}let S=ci();d.mount(),Xr+=ci()-S,p++,d.eager||jr++,d.live&&!d.shared&&r.push(d)}}while(li)}finally{si=!1}}}function hc(e,n=kl){let t=`${n}\0${e}`,r=yl.get(t);if(r)return r;let o={max:1,mean:1};try{let s=typeof document>"u"?null:Object.assign(document.createElement("canvas"),{width:48,height:48}).getContext("2d",{willReadFrequently:!0});if(s&&typeof s.getImageData=="function"){s.font=`500 36px ${n}`,s.textAlign="center",s.textBaseline="middle";let u=A=>{s.clearRect(0,0,48,48),s.fillStyle="#000",s.fillText(A,24,25);let p=s.getImageData(0,0,48,48).data,d=0;for(let w=3;w<p.length;w+=4)d+=p[w];return d/255},i=A=>[...A].filter(p=>p.trim()).map(u),l=A=>A.reduce((p,d)=>p+d,0)/Math.max(1,A.length),h=i(e),f=i(fc),m=u("@");h.length&&m>0&&l(f)>0&&(o={max:Math.max(...h)/m,mean:l(h)/l(f)})}}catch{}return yl.set(t,o),o}function hi(e,n){let{max:t,mean:r}=hc(e,n.font??kl),o=n.glyphScale??.8,s=n.gamma??1,u=n.fontWeight??500;return t>1.15?{glyphScale:Math.max(.3,o*Math.max(.62,t**-.36)),gamma:s,fontWeight:u}:r>1.5?{glyphScale:Math.max(.3,o*r**-.25),gamma:s,fontWeight:u}:t<.85?{glyphScale:Math.min(1.6,o*Math.min(1.3,t**-.3)),gamma:s,fontWeight:t<.6?Math.max(u,700):u}:{glyphScale:o,gamma:s,fontWeight:u}}function gi(e,n){for(let t of va.get(e)?.keys()??[])t.getAttribute("src")!==n&&(t.src=n)}function vi(e){let n=va.get(e);va.delete(e),n?.forEach(t=>t())}function xi(e,n,t,r,o){let s=document.createElement("img");s.alt="",s.decoding="async",s.setAttribute("aria-hidden","true"),s.style.cssText=`${t};object-fit:cover`,s.style.opacity="1",s.dataset.asciiPoster="",s.src=n;let u=e.style.getPropertyValue("position"),i=typeof getComputedStyle=="function"&&getComputedStyle(e).position==="static";i&&e.style.setProperty("position","relative");let l=e.style.getPropertyValue("isolation"),h=/z-index:\s*-1/.test(t)&&typeof getComputedStyle=="function"&&getComputedStyle(e).isolation==="auto";h&&e.style.setProperty("isolation","isolate"),o?.parentElement===e?e.insertBefore(s,o):e.appendChild(s);let f=!1,m=()=>{f||(f=!0,s.remove(),va.get(r)?.delete(s),i&&(u?e.style.setProperty("position",u):e.style.removeProperty("position")),h&&(l?e.style.setProperty("isolation",l):e.style.removeProperty("isolation")))},A=va.get(r)??new Map;return A.set(s,m),va.set(r,A),{show(p){s.style.opacity=p?"1":"0"},remove:m}}function Ml(e){let n=document.createElement("canvas");for(let t of e.getAttributeNames?.()??[])t!=="width"&&t!=="height"&&n.setAttribute(t,e.getAttribute(t));return n.style.cssText=e.style.cssText,Object.assign(n.dataset,e.dataset),e.replaceWith?e.replaceWith(n):e.parentElement&&(e.parentElement.insertBefore(n,e),e.remove()),n}function Sl(e){let{host:n,kit:t}=e,r,o=e.canvas,s=null,u=!1,i=!1,l=!1,h=!1,f={},m={},A=e.source,p=!1,d={},w=null,S=null,a=!1,N=null,ne=()=>{},J=!e.ownPoster&&t?.current.poster?xi(n,t.current.poster,e.place,t,o):null,me=()=>{if(!Or||t?.current.globalLook===!1||t?.current.charset||!Wa(m.mark)&&!e.glyphs||m.glyphOrder!=="scatter"&&!tc.has(m.charset??"")&&ec.test(m.charset??""))return;let R=Or.style?$0[Or.style]:void 0,Q=R?.mark??(Wa(m.mark)?m.mark??"glyph":"glyph"),ae=Wa(Q)?Or.charset||(R&&"charset"in R?R.charset:void 0):void 0;return R||ae?{mark:Q,charset:ae}:void 0},Ue=()=>({...e.glyphs?Object.fromEntries(Object.keys(e.glyphs()).map(R=>[R,m[R]]).filter(([,R])=>R!==void 0)):{},mark:m.mark??"glyph",charset:m.charset??" .,:-=+*#%@",glyphScale:m.glyphScale??.8,gamma:m.gamma??1,fontWeight:m.fontWeight??500}),Fe=R=>{if(!R.charset)return{...Ue(),mark:R.mark};let Q=e.glyphs&&!Wa(m.mark)?e.glyphs():{};return{...Q,mark:R.mark,charset:R.charset,...hi(R.charset,{...m,...Q})}},Ie=()=>{let R=me(),Q=R&&`${R.mark}\0${R.charset??""}`;return Q===r?null:(r=Q,R?Fe(R):Ue())},E={host:n,doc:document,eager:t?.current.lazy===!1,wanted:!1,live:!1,poster:!!J||!!e.ownPoster,mount(){if(i||s)return;u&&(o=e.canvas=Ml(o)),u=!0,m={...e.options(),...f},r=void 0;let R=Ie(),Q;try{Q=ml(o,{...m,...R,...A===void 0?{}:{source:A},onError:()=>{s===Q&&T()}})}catch{return void T()}s=Q,E.live=!0,E.shared=sl(o);let ae=o;if(E.shared)ne=()=>{};else{let le=0,ie=()=>{s===Q&&(J?.show(!0),clearTimeout(le),le=setTimeout(()=>{s===Q&&o===ae&&(E.release(),xa())},1e3))},Me=()=>{clearTimeout(le),requestAnimationFrame(()=>requestAnimationFrame(()=>{s===Q&&J?.show(!1)}))};ae.addEventListener?.("webglcontextlost",ie),ae.addEventListener?.("webglcontextrestored",Me),ne=()=>{clearTimeout(le),ae.removeEventListener?.("webglcontextlost",ie),ae.removeEventListener?.("webglcontextrestored",Me)}}p&&Q.pause(),Q.ready.then(()=>{s===Q&&(a=!0,J?.show(!1),w?.(),w=S=null)},()=>{}),e.onMount?.(Q,o)},release(){if(!s)return;let R=s;s=null,E.live=!1,a=!1,ne(),N?.clear(),N=null,d=R.settings,R.destroy(),E.shared?i||(o.width=o.width,u=!1):((Q=>{try{let ae=Q.getContext("webgl2");ae&&!ae.isContextLost?.()&&ae.getExtension("WEBGL_lose_context")?.loseContext()}catch{}})(o),i||(o=e.canvas=Ml(o),u=!1)),J?.show(!0),e.onRelease?.()},prewarm(){if(i||s)return;m={...e.options(),...f};let R=me();dl(o,{...m,...R?Fe(R):{}})}};function T(){l||(l=!0,L(),h||e.onFail())}function L(){i||(i=!0,E.release(),(function(R){Qt.delete(R)&&([...Qt].some(Q=>Q.host===R.host)||yn?.list.forEach(Q=>Q.unobserve(R.host)),!Qt.size&&yn&&(yn.list.forEach(Q=>Q.disconnect()),yn=null),Qt.size||(Tl(null),ga&&typeof cancelIdleCallback=="function"&&cancelIdleCallback(ga),ga=0),xa())})(E),gl.delete(W),o.remove(),l?J?.show(!0):J?.remove())}let W={relook(){s||(ie=>{fi.delete(ie),Qt.has(ie)&&mi()})(E);let R=Ie();if(!R||!s)return;let Q=s,ae=a&&!(t?.current.reducedMotion??(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches));N?.clear(),N=null,ae&&(Q.redraw(),N=(function(ie,Me){if(!ie.width||!ie.height||typeof document>"u")return null;let ke=document.createElement("canvas");ke.width=ie.width,ke.height=ie.height;let re=ke.getContext("2d");if(!re||typeof ke.animate!="function")return null;try{re.drawImage(ie,0,0)}catch{return null}ke.setAttribute("aria-hidden","true"),ke.dataset.asciiSweep="",ke.style.cssText=Me;let et=document.createElement("span"),Xe,je;et.setAttribute("aria-hidden","true"),et.dataset.asciiSweep="",et.style.cssText=`${Me};right:auto;width:2px;margin-left:-1px;opacity:0;background:var(--ascii-sweep, #f3ba32);box-shadow:0 0 10px 1px color-mix(in srgb, var(--ascii-sweep, #f3ba32) 40%, transparent)`,ie.after(ke,et);let P=()=>{Xe?.cancel(),je?.cancel(),ke.remove(),et.remove()};return{clear:P,reveal(){if(!ke.isConnected)return;let xe={duration:200,delay:40,easing:"cubic-bezier(.23,1,.32,1)",fill:"both"};Xe=ke.animate([{clipPath:"inset(0% 0% 0% 0%)"},{clipPath:"inset(0% 0% 0% 100%)"}],xe);let Ve=ie.clientWidth||ie.getBoundingClientRect().width;je=et.animate([{transform:"translateX(0px)",opacity:.35},{opacity:.35,offset:.7},{transform:`translateX(${Ve}px)`,opacity:0}],xe),Xe.onfinish=P}}})(o,e.place)),Q.update(R);let le=N;le&&requestAnimationFrame(()=>requestAnimationFrame(()=>{N===le&&s===Q?le.reveal():le.clear()}))}};return{field:{get canvas(){return o},get ready(){return s?s.ready:S??(S=new Promise(R=>{w=R}))},get settings(){return s?.settings??d},update(R){if(f={...f,...R},m={...m,...R},!s)return;let Q=Ie(),ae=me();s.update(ae?{...R,...Fe(ae)}:Q?{...R,...Q}:R)},setSource:R=>(A=R,s?s.setSource(R):Promise.resolve()),pointer(R,Q){s?.pointer(R,Q)},redraw(){s?.redraw()},pulse(R){s?.pulse(R)},play(){p=!1,s?.play()},pause(){p=!0,s?.pause()},resize(){s?.resize()},destroy(){L()}},get canvas(){return o},get live(){return!!s},get failed(){return l},start(){gl.add(W),h=!0;try{uc(E)}finally{h=!1}},destroy:L}}var ui,$0,ec,tc,nc,Wa,ac,bl,El,_a,Or,gl,vl,Qt,yn,Za,Gr,Va,Xr,jr,si,li,rc,ci,pi,ic,xl,Kr,qr,wl,Qr,Tl,fi,ga,kl,yl,fc,va,Jr=gn(()=>{Ur();ui={standard:{label:"Classic ASCII",chars:" .:-=+*#%@"},asciify:{label:"Asciify",chars:" .:-=+YCIFSA#@"},minimal:{label:"Minimal",chars:" .:+"},detailed:{label:"Detailed",chars:" .,:;-~=+*xX#%@"},letters:{label:"Letters",chars:" .liLTYCFSAWM"},technical:{label:"Technical",chars:" ._:;+/>=][{}*$#@"},blocks:{label:"Tonal blocks",chars:" \u2591\u2592\u2593\u2588"},braille:{label:"Braille",chars:" \u2801\u2803\u2807\u2847\u28C7\u28E7\u28F7\u28FF"},fish:{label:"Fish",chars:" .'-,:;txoSX%#8@"},kanji:{label:"Kanji (Japanese)",chars:" \u4E00\u4E8C\u4EBA\u5C0F\u5927\u4E2D\u65E5\u672C\u76EE\u7530\u9577\u9593\u8A9E\u66F8\u66DC\u9A5A\u9727"},bars:{label:"Bars",chars:" \u2581\u2582\u2583\u2584\u2585\u2586\u2587\u2588"},quadrants:{label:"Quadrants",chars:" \u2597\u259A\u2599\u2588"},katakana:{label:"Katakana (half-width)",chars:" \uFF65\uFF70\uFF86\uFF89\uFF9D\uFF72\uFF7C\uFF98\uFF71\uFF9C\uFF82\uFF8A\uFF7B\uFF88\uFF99\uFF8E"},matrix:{label:"Matrix",chars:" \uFF65\uFF70:1\uFF86\uFF897\uFF72\uFF7C\uFF982\uFF71\uFF825\uFF8A\uFF7B9\uFF880\uFF8E"},dots:{label:"Dots",chars:" \xB7\u2219\u2022\u25CB\u25CE\u25C9\u25CF"},geometric:{label:"Geometric",chars:" \xB7\u25E6\u25AB\u25B3\u25C7\u25CB\u25A1\u25CE\u25AA\u25B2\u25C6\u25C9\u25CF\u25A0"},math:{label:"Math",chars:" \xB7\u2236\u2234\xF7\xD7\u2248\u221E\u222B\xB1\u2260\u2261\u2211\u2208\u2295\u2200\u2207\u220F"},stars:{label:"Stars",chars:" \xB7\u22C6\u2727\u2606\u2726\u2736\u2605\u2737\u2738\u2739\u273A"},circuit:{label:"Circuit",chars:" \u2576\u2508\u254C\u2500\u2502\u2550\u253C\u256A\u256B\u254B\u256C"},numbers:{label:"Numbers",chars:" 7132456980"},binary:{label:"Binary",chars:" 01"},bourke:{label:"70 levels (Paul Bourke)",chars:" .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$"},terminal:{label:"Terminal",chars:" .-=o#@"}};$0={ascii:{mark:"glyph",charset:" .:-=+*#%@"},blocks:{mark:"glyph",charset:" \u2591\u2592\u2593\u2588"},braille:{mark:"glyph",charset:" \u2801\u2803\u2807\u2847\u28C7\u28E7\u28F7\u28FF"},dots:{mark:"dot"},lines:{mark:"glyph",charset:" -\u2550\u256A\u256C"},cross:{mark:"glyph",charset:" \xB7+xX#"},diagonal:{mark:"glyph",charset:" /\u2571\u2573"},diamond:{mark:"glyph",charset:" \xB7\u25C7\u25C8\u25C6"},mixed:{mark:"glyph",charset:" .:+/\u25C7#@"},pixel:{mark:"pixel"},mosaic:{mark:"mosaic"},lego:{mark:"lego"},voxel:{mark:"voxel"},disco:{mark:"disco"},dither:{mark:"dither"},hex:{mark:"hex"},led:{mark:"led"},cmyk:{mark:"cmyk"},stipple:{mark:"stipple"},engraving:{mark:"engraving"},crosshatch:{mark:"crosshatch"},woodblock:{mark:"woodblock"},risograph:{mark:"risograph"},pointillism:{mark:"pointillism"}},ec=/\p{L}/u,tc=new Set(Object.values(ui).map(e=>e.chars)),nc=new Set(["glyph","inlay"]),Wa=e=>nc.has(e??"glyph"),ac=e=>({cellSize:Math.max(7,e.cellSize??8),cellAspect:.62,glyphScale:.9}),bl=new WeakSet,El=e=>{bl.add(e)},_a=e=>e&&!bl.has(e)?e.current.charset:void 0;Or=null,gl=new Set,vl=12,Qt=new Set,yn=null,Za=null,Gr=0,Va=-1e9,Xr=0,jr=0,si=!1,li=!1,rc=()=>{let e=Za?.timeline?.currentTime;return typeof e=="number"?e:null},ci=()=>typeof performance<"u"?performance.now():Date.now(),pi=()=>typeof innerHeight=="number"?innerHeight:0;ic=1e8;xl=()=>xa(),Kr=0,qr=0,wl=()=>{let e=typeof scrollY=="number"?scrollY:0;e!==qr&&(Kr=e>qr?1:-1),qr=e};Qr=null,Tl=e=>{Qr!==e&&(Qr?.removeEventListener?.("close",xl,!0),Qr?.removeEventListener?.("scroll",wl,!0),e?.addEventListener?.("close",xl,!0),e?.addEventListener?.("scroll",wl,{capture:!0,passive:!0}),Qr=e)},fi=new WeakSet,ga=0;kl='ui-monospace, "SF Mono", Menlo, Consolas, monospace',yl=new Map,fc=".:-=+*#%@";va=new WeakMap});function er(e,n,t,r){let o=(s,u,i)=>3*u*s*(1-s)**2+3*i*s*s*(1-s)+s**3;return s=>{if(s<=0)return 0;if(s>=1)return 1;let u=0,i=1,l=s;for(let h=0;h<22;h++)l=(u+i)/2,o(l,e,t)<s?u=l:i=l;return o(l,n,r)}}function Jn(e,n,t){let r=(e??"").trim(),o=/^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/.exec(r);if(o?r=Rl(n,o[1])||(o[2]??"").trim():r.startsWith("--")&&(r=Rl(n,r)),!r)return t?Jn(t,n):null;if(/^#[\da-f]{6}$/i.test(r))return r.toLowerCase();if(/^#[\da-f]{3}$/i.test(r))return`#${[...r.slice(1)].map(h=>h+h).join("")}`.toLowerCase();let s=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(r);if(s)return Pl([+s[1],+s[2],+s[3]]);if(Mn===void 0)try{Mn=typeof document>"u"?null:Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0})}catch{Mn=null}if(!Mn)return t?Jn(t,n):null;Mn.clearRect(0,0,1,1),Mn.fillStyle="#000",Mn.fillStyle=r,Mn.fillRect(0,0,1,1);let[u,i,l]=Mn.getImageData(0,0,1,1).data;return Pl([u,i,l])}function Wn(e){let n=typeof getComputedStyle=="function"?getComputedStyle(e):null,t=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?/i.exec(n?.backgroundColor??"");if(t&&(t[4]===void 0?1:t[4].endsWith("%")?parseFloat(t[4])/100:parseFloat(t[4]))>=.5)return .2126*+t[1]+.7152*+t[2]+.0722*+t[3]<128;let r=Jn(n?.color??"",e);if(!r)return typeof matchMedia=="function"&&matchMedia("(prefers-color-scheme: dark)").matches;let[o,s,u]=mc(r);return .2126*o+.7152*s+.0722*u>140}function Wr(){let e=[];return{set(n,t,r){e.some(([o,s])=>o===n&&s===t)||e.push([n,t,n.style.getPropertyValue(t)]),n.style.setProperty(t,r)},restore(){for(let[n,t,r]of e.reverse())r?n.style.setProperty(t,r):n.style.removeProperty(t);e.length=0}}}function Vr(e,n){let t=e.getBoundingClientRect(),r=n.getBoundingClientRect(),o=t.width/(e.offsetWidth||t.width||1)||1;return{x:(r.left-t.left)/o,y:(r.top-t.top)/o,w:r.width/o,h:r.height/o}}function yi(e,n){let t={...e,...n},r=e.look,o=n.look;return o&&(t.look=Object.fromEntries(Object.entries({...r,...o}).filter(([,s])=>s!==void 0))),t}var Bl,dc,pc,Xc,Mn,wa,wi,Rl,Pl,mc,Zr=gn(()=>{Ur();Bl=()=>Hr(),dc=(e,n=0,t=1)=>Math.min(t,Math.max(n,e));pc=er(.16,1,.3,1),Xc={linear:e=>e,house:pc,ease:er(.25,.1,.25,1),"ease-in":er(.42,0,1,1),"ease-out":er(0,0,.58,1),"ease-in-out":er(.42,0,.58,1)},wa=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,wi={scene:"none",background:"transparent",color:"ink",levels:"none",fit:"cover",focus:{x:.5,y:.5},vignette:0,drift:0,hover:"none",shade:0,contrast:1,brightness:0,gamma:1,maxPixelRatio:2,clear:!1};Rl=(e,n)=>typeof getComputedStyle=="function"?getComputedStyle(e).getPropertyValue(n).trim():"",Pl=e=>`#${e.map(n=>Math.round(dc(n,0,255)).toString(16).padStart(2,"0")).join("")}`,mc=e=>{let n=parseInt(e.slice(1,7),16);return[n>>16&255,n>>8&255,255&n]}});function gc(e){return typeof e=="string"&&Object.prototype.hasOwnProperty.call(_r,e)}function Mi(e){if(gc(e))return[..._r[e]];if(Array.isArray(e)&&e.length>=2){let n=e.filter(t=>typeof t=="string"&&t.trim().length>0).slice(0,6);return n.length>=2?n:null}return null}function Cl(e){let n=Mi(e);if(n)return n[Math.min(n.length-1,Math.max(1,n.length-2))]}function Fl(e){let n=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());if(!n)return null;let t=n[1].length===3?n[1].split("").map(l=>l+l).join(""):n[1],r=parseInt(t,16),o=r>>16&255,s=r>>8&255,u=255&r,i=(l,h,f)=>"#"+[l,h,f].map(m=>Math.max(0,Math.min(255,Math.round(m))).toString(16).padStart(2,"0")).join("");return[i(.06*o+6,.06*s+7,.06*u+10),i(.34*o,.34*s,.34*u),i(.76*o,.76*s,.76*u),i(o,s,u),i(o+.74*(255-o),s+.74*(255-s),u+.74*(255-u))]}var _r,bi=gn(()=>{_r={"thermal-violet":["#1a1a1c","#4d44c4","#6aa0b0","#5d851e","#d2f5ea"],"thermal-lime":["#1a1a1c","#357a1c","#e63c28","#5e6cff","#8cf2f6"],"thermal-prism":["#1a1a1c","#c9431e","#269a57","#2596f3","#dcf6ff"],"wrapped-hyper":["#080710","#4321c8","#ff2a85","#1ed760","#f7ff6b"],"wrapped-sunset":["#120711","#991862","#ff3b30","#ff9f1c","#fff4d6"],"wrapped-cyan":["#050a14","#16347a","#00d4ff","#cdf564","#f0fff4"],"wrapped-aura":["#0d0816","#5e35b1","#ff5ea8","#ff9966","#ffefc4"],"wrapped-acid":["#07080a","#1638f5","#f02997","#1ed760","#f4f7ec"],"wrapped-solar":["#0b090a","#4c1dff","#ff4f17","#ffcb2e","#fff8e6"],aurora:["#0c1630","#2563eb","#8b5cf6","#c4b5fd","#e0f2fe"],ember:["#1c0c07","#c2410c","#f97316","#fbbf24","#fff7ed"],cobalt:["#071326","#0369a1","#38bdf8","#93c5fd","#f0f9ff"],cyanotype:["#061124","#10346e","#2d76d6","#8ec7fa","#f0f7ff"],"riso-vermilion":["#140907","#7a190e","#e8481e","#f5ac6e","#fcf3e8"],phosphor:["#040906","#0b381e","#17a354","#69ff9f","#e8fff0"],"editorial-ink":["#f4f1ea","#d6cfc2","#8f887b","#383530","#121110"],"wcag-cobalt":["#0a0b0f","#0529b2","#5b92fd","#e89906","#fefcfd"],"wcag-amber":["#0a0b0f","#4d20c1","#ae3b11","#fc9e0b","#f6fefe"],"wcag-teal":["#0a0b0f","#104d81","#2f9ffa","#fa950e","#e9fdfe"],"wcag-paper":["#f5f2eb","#8f90fe","#1c25c2","#c34808","#121217"]}});function Dl(e){return e==="dots"?" \xB7\u2219\u2022\u25CF":di(e)}function Il(e,n){if(!n||!n.preset||typeof n.preset.mount!="function")throw new TypeError("background() needs a preset, such as `aurora` imported from asciify-engine/kit.");let t=n.preset,r=n.poster,o=E=>({...E,poster:E.preset===t?r:void 0}),s={current:o({...n})};El(s);let u=null,i=!1,l=!1,h=new Set,f=()=>{let E=s.current,T=E.preset;return{speed:In(E.speed,T.speed,0,5),cellSize:In(E.cellSize,T.cellSize,3,96),charset:Dl(E.charset),cursor:E.look?.hover!=="none"&&(E.cursor??T.cursor),tap:E.tap===!1||E.tap==="ring"||E.tap==="surface"||$r(E.tap)||E.tap&&typeof E.tap=="object"?E.tap:void 0,mark:E.mark==="glyph"||E.mark==="dot"?E.mark:void 0,texture:E.texture==="ramp"||E.texture==="letters"?E.texture:void 0,clear:E.clear??!1,clearMap:{padding:In(E.clearPadding,8,0,400),softness:In(E.clearSoftness,28,0,600),strength:In(E.clearStrength,.85,0,1)},dither:In(E.dither,0,0,1),accent:E.accent,ramp:Mi(E.palette)??void 0,text:E.text?.trim()||"ASCIIFY",look:E.look,cpuFallback:E.cpuFallback!==!1,finish:E.finish,audio:E.audio??!1}},m=E=>{let T=s.current,L=T.palette;return Cl(L)||(Array.isArray(L)?L[L.length-1]:(typeof L=="string"?L:L?.[E?"dark":"light"])??T.color??T.ink)},A=()=>String(In(s.current.opacity,s.current.preset.opacity??1,0,1)),p=()=>!!(s.current.reducedMotion??wa()),d=E=>{let T=null;if(T=s.current.preset.mount({host:e,kit:s,settings:f,ink:m,reducedMotion:()=>s.current.reducedMotion,onFail:()=>{u===T&&(u=null)}}),!T)return null;let L=T.canvas.style;return E&&(L.opacity="0",L.transition="opacity 320ms cubic-bezier(.16, 1, .3, 1)",T.canvas.offsetWidth),L.opacity=A(),i&&T.pause(),T},w={position:e.style.getPropertyValue("position"),isolation:e.style.getPropertyValue("isolation")},S=(E,T)=>{T?e.style.setProperty(E,T):e.style.removeProperty(E)},a=!1,N=E=>{a=!0,E.destroy(),u&&!l&&(typeof getComputedStyle=="function"&&getComputedStyle(e).position==="static"&&e.style.setProperty("position","relative"),e.style.setProperty("isolation","isolate"))},ne=E=>{if(l||!E||typeof E.mount!="function"||E===s.current.preset)return;s.current=o({...s.current,preset:E});let T=u;u=d(!!T&&!p()),T&&(L=>{if(p())return void N(L);L.canvas.style.transition="opacity 320ms cubic-bezier(.16, 1, .3, 1)",L.canvas.style.opacity="0";let W={run:L,timer:setTimeout(()=>{h.delete(W),N(L)},340)};h.add(W)})(T)};u=d(!1);let J=null,me=0,Ue=null,Fe=()=>{J!==null&&(clearInterval(J),J=null),me&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(me),me=0),Ue&&(Ue.close().catch(()=>{}),Ue=null)},Ie=()=>{Fe();let E=s.current.audio;if(!(l||i||p())&&E&&u?.field){if(typeof E=="object"&&"bpm"in E&&E.bpm>0){let T=Math.max(180,Math.round(6e4/Math.min(240,E.bpm))),L=In(E.reactivity,.55,.1,1);return void(J=setInterval(()=>{l||i||!u?.field||u.field.pulse({strength:L})},T))}if(typeof E=="object"&&typeof requestAnimationFrame=="function"){let T=null;if("getByteFrequencyData"in E&&typeof E.getByteFrequencyData=="function")T=E;else if(typeof AudioContext<"u")try{Ue=new AudioContext,T=Ue.createAnalyser(),T.fftSize=128,typeof HTMLMediaElement<"u"&&E instanceof HTMLMediaElement?(Ue.createMediaElementSource(E).connect(T),T.connect(Ue.destination)):typeof MediaStream<"u"&&E instanceof MediaStream&&Ue.createMediaStreamSource(E).connect(T)}catch{T=null}if(!T)return;let L=new Uint8Array(new ArrayBuffer(T.frequencyBinCount)),W=0,R=0,Q=ae=>{if(l||i||!T||!u?.field)return;me=requestAnimationFrame(Q),T.getByteFrequencyData(L);let le=0,ie=Math.max(1,Math.min(8,L.length));for(let ke=0;ke<ie;ke++)le+=L[ke];let Me=le/(255*ie);Me>.52&&Me-W>.08&&ae-R>160&&(R=ae,u.field.pulse({strength:Math.min(1,Me)})),W=.7*Me+.3*W};me=requestAnimationFrame(Q)}}};return Ie(),{get supported(){return!!u&&!l},get field(){return l?null:u?.field??null},get preset(){return s.current.preset},update(E){if(l||!E)return;let{preset:T,...L}=E;if("poster"in L&&(r=L.poster),s.current=o(yi(s.current,L)),L.poster&&s.current.poster&&gi(s,L.poster),T&&T!==s.current.preset)return ne(T),void Ie();u&&(u.canvas.style.opacity=A(),u.refresh(),"audio"in L&&Ie())},play(){!l&&i&&(i=!1,u?.play(),Ie())},pause(){l||(i=!0,u?.pause(),Fe())},setPreset(E){ne(E),Ie()},destroy(){if(!l){l=!0,Fe();for(let E of h)clearTimeout(E.timer),E.run.destroy(),a=!0;h.clear(),u?.destroy(),u=null,a&&(S("position",w.position),S("isolation",w.isolation)),vi(s)}}}}function zl(e,n,t=!1){let r=e.clear;return typeof r=="function"||Array.isArray(r)?{rects:r,...e.clearMap}:r?{element:r,...n}:t}var vc,xc,Ll,$r,In,Ei=gn(()=>{bi();Zr();Jr();vc=["gravity","ripple","scatter","liquid-glass","gold-burnish","studio-light","silk-fold"],xc=["liquid-glass","gold-bloom","ink-drop","silk-sweep","glyph-decode"],Ll=e=>vc.includes(e),$r=e=>xc.includes(e),In=(e,n,t,r)=>typeof e=="number"&&Number.isFinite(e)?Math.min(r,Math.max(t,e)):n});function Nl(e){let{host:n,layer:t="under",kit:r}=e;if(typeof document>"u")return null;let o=`position:absolute;inset:0;width:100%;height:100%;pointer-events:none;border-radius:inherit;z-index:${t==="under"?-1:"auto"}`;if(!Hr())return r?.current.poster&&!e.ownPoster&&xi(n,r.current.poster,o,r),null;let s=Wr(),u=document.createElement("canvas");getComputedStyle(n).position==="static"&&s.set(n,"position","relative"),t==="under"&&s.set(n,"isolation","isolate"),u.dataset.asciiKit="",u.style.cssText=o,n.appendChild(u);let i=Wn(n),l=!1,h=()=>{let N=e.reducedMotion();return N===!0?{speed:0,drift:0,respectReducedMotion:!0}:{respectReducedMotion:N!==!1}},f=()=>Jn(e.ink(i),n,i?"#d8d6cf":"#1d1d1b")??"#888888",m=Sl({host:n,canvas:u,kit:r,place:o,ownPoster:e.ownPoster,glyphs:e.glyphs,source:e.source??null,options:()=>{return{...(N=$a({...wi,...e.look(i)},_a(r)),ne=r?.current.timing?.speed,typeof ne=="number"&&Number.isFinite(ne)&&ne!==1?{...N,speed:(typeof N.speed=="number"?N.speed:1)*Math.min(8,Math.max(0,ne))}:N),...h(),ink:f(),interactionTarget:n,label:e.label??""};var N,ne},onMount:(N,ne)=>{e.label||(ne.removeAttribute("role"),ne.removeAttribute("aria-label"),ne.setAttribute("aria-hidden","true")),e.onMount?.()},onRelease:e.onRelease,onFail:()=>{a(),e.onFail?.()}}),A=m.field,p=!1,d=()=>{l||(i=Wn(n),A.update({...$a({...wi,...e.look(i)},_a(r)),...h(),ink:f()}))},w=()=>{p=!1,d()},S=zr(()=>{p||l||(p=!0,Xa(w))});function a(){l||(l=!0,p&&ja(w),S(),m.destroy(),s.restore())}return m.start(),m.failed?(a(),null):{field:A,get canvas(){return m.canvas},get live(){return m.live},dark:()=>i,still:()=>!!(e.reducedMotion()??wa()),refresh:d,destroy:a}}var Hl=gn(()=>{Zr();Jr();Ur()});function rn(e,n){let t=zn(123.34*e),r=zn(456.21*n),o=t*(t+45.32)+r*(r+45.32);return t+=o,r+=o,zn(t*r)}function En(e,n){let t=Math.floor(e),r=Math.floor(n),o=e-t,s=n-r,u=o*o*(3-2*o),i=s*s*(3-2*s);return nr(nr(rn(t,r),rn(t+1,r),u),nr(rn(t,r+1),rn(t+1,r+1),u),i)}function bn(e,n){let t=0,r=.5;for(let o=0;o<5;o++)t+=r*En(e,n),e=2.03*e+1.7,n=2.03*n+9.2,r*=.5;return t}function tr(e,n,t,r,o,s){let u=t+1<o?e[n+1]-e[n]:e[n]-e[n-1],i=r+1<s?e[n+o]-e[n]:e[n]-e[n-o];return Math.max(Math.abs(u||0)+Math.abs(i||0),1e-4)}function wc(e){return typeof document<"u"&&!Bl()&&e.settings().cpuFallback&&!e.kit.current.poster}function Mc(e){if(typeof document>"u")return null;let{context:n,source:t}=e,{host:r}=n,o=document.createElement("canvas"),s=null;try{s=o.getContext("2d")}catch{s=null}if(!s)return null;let u=s,i=Wr();getComputedStyle(r).position==="static"&&i.set(r,"position","relative"),i.set(r,"isolation","isolate"),o.dataset.asciiKit="",o.dataset.asciiCpu="",o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;border-radius:inherit;z-index:-1",r.appendChild(o);let l=t?document.createElement("canvas"):null,h=l?.getContext("2d",{willReadFrequently:!0})??null;if(t&&!h)return o.remove(),i.restore(),null;let f=Wn(r),m="#888888",A=()=>{let nt=typeof e.graphite=="function"?e.graphite():e.graphite;m=Jn(n.ink(f),r,f?nt.dark:nt.light)??"#888888"};A();let p=1,d=1,w=1,S=1,a=1,N=8,ne=12,J=new Float32Array(1),me=new Float32Array(1),Ue=new Float32Array(1),Fe=null,Ie=0,E=0,T=!0,L=!1,W=!1,R=0,Q=0,ae=0,le=!0,ie=()=>!!(n.reducedMotion()??wa()),Me=()=>$a({...e.look(f)},_a(n.kit)),ke=nt=>{let wt=performance.now(),st=Me(),Ft=ie();(V=>{ne=An(typeof V.cellSize=="number"&&Number.isFinite(V.cellSize)?V.cellSize:11,3,96),N=ne*An(typeof V.cellAspect=="number"?V.cellAspect:1,.3,2);let we=Math.ceil(p/N)*Math.ceil(d/ne);if(we>9e3){let F=Math.sqrt(we/9e3);N*=F,ne*=F}S=Math.max(1,Math.ceil(p/N)),a=Math.max(1,Math.ceil(d/ne)),J.length!==S*a&&(J=new Float32Array(S*a),me=new Float32Array(S*a),Ue=new Float32Array(S*a))})(st);let At=(V=>{let we=Array.from(typeof V.charset=="string"&&V.charset.length>1?V.charset:" .:-=+*#"),F=V.mark==="dot"||V.mark!==void 0&&V.mark!=="glyph"&&typeof V.charset!="string",ue=F?"dot":V.glyphOrder==="scatter"?"scatter":V.glyphOrder==="text"?"text":"tone",Z=Math.max(1,Math.round(N*w)),B=Math.max(1,Math.round(ne*w)),_=`${V.fontWeight??500} ${B*An(V.glyphScale??.8,.2,1.4)}px ${V.font??'ui-monospace, "SF Mono", Menlo, Consolas, monospace'}`,de=[m,_,Z,B,ue,F?V.dotScale??.68:we.join("")].join("|");if(Fe?.key===de)return Fe;let Ee=F?9:we.length,fe=ue==="scatter"||ue==="text"?12:1,Pe=Fe?.canvas??document.createElement("canvas");Pe.width=Z*Ee,Pe.height=B*fe;let z=Pe.getContext("2d");z.clearRect(0,0,Pe.width,Pe.height),z.fillStyle=m,z.font=_,z.textAlign="center",z.textBaseline="middle";for(let X=0;X<fe;X++){z.globalAlpha=fe===1?1:(X+1)/fe;for(let j=1;j<Ee;j++){let Y=j*Z+Z/2,oe=X*B+B/2;F?(z.beginPath(),z.arc(Y,oe,Math.sqrt(j/8)*Math.min(Z,B)*.5*(V.dotScale??.68),0,2*Math.PI),z.fill()):z.fillText(we[j],Y,oe)}}return Fe={key:de,canvas:Pe,order:ue,glyphs:Ee,cw:Z,ch:B}})(st),Lt=typeof st.speed=="number"?An(st.speed,0,5):1,_t=Q?Math.min(.25,(nt-Q)/1e3):0;Q=nt,Ft||(R+=_t*Lt);let It=!1;if(t&&l&&h){let[V,we]=t.resolution(p,d);l.width===V&&l.height===we||(l.width=V,l.height=we),h.setTransform(1,0,0,1,0,0),h.globalAlpha=1,h.fillStyle="#000",h.fillRect(0,0,V,we),le=t.paint({pen:h,width:V,height:we,w:p,h:d,scale:V/p,now:nt,still:Ft,dark:f,box:ue=>Vr(o,ue)});let F=h.getImageData(0,0,V,we).data;for(let ue=0,Z=0;ue<a;ue++){let B=Math.min(we-1,Math.floor((ue+.5)/a*we))*V;for(let _=0;_<S;_++,Z++)J[Z]=F[4*(B+Math.min(V-1,Math.floor((_+.5)/S*V)))]/255}}else(function(V,we,F,ue){let{cols:Z,rows:B,scale:_}=F,de=F.width/Math.max(1,F.height),Ee=F.cellHeight/Math.max(1,F.height)*_,fe=ue+40,Pe=z=>{for(let X=0,j=0;X<B;X++){let Y=(X+.5)/B,oe=(Y-.5)*_;for(let te=0;te<Z;te++,j++){let he=(te+.5)/Z;we[j]=z((he-.5)*de*_,oe,he,Y,te,X)}}};switch(V){case"flow":{let z=.08*ue;return void Pe((X,j)=>{let Y=bn(1.6*X+z,1.6*j+z),oe=bn(1.6*X-z+3.1,1.6*j-z+3.1);return Ct(.28,.86,bn(1.8*X+1.6*Y+.6*z,1.8*j+1.6*oe-.4*z))})}case"orb":{let X=.25*ue,j=.8*Math.cos(X),Y=.55,oe=.6*Math.sin(X)+.6,te=Math.hypot(j,Y,oe);return j/=te,Y/=te,oe/=te,void Pe((he,pe)=>{let Se=Math.hypot(he,pe);if(Se>=.36)return .35*Math.exp(-((9*(Se-.36))**2));let Ge=Math.sqrt(.36*.36-Se*Se),qe=Math.hypot(he,pe,Ge),Ke=he/qe,Je=-pe/qe,rt=Ge/qe,Le=Math.max(Ke*j+Je*Y+rt*oe,0),ft=(1-rt)**2.5,q=Math.atan2(Ke,rt)+.35*ue,yt=Math.asin(Vt(Je,-1,1));return Vt(.85*Le+.5*ft+.12*(.5+.25*Math.sin(14*yt)+.25*Math.sin(6*q)),0,1)})}case"drift":{let z=.045*ue;return void Pe((X,j)=>{let Y=1.15*X,oe=1.15*j,te=bn(.7*Y+z,.7*oe-.7*z),he=bn(.7*Y+4.3-.8*z,.7*oe+z+1.7);return Ct(.36,.74,bn(Y+1.3*te+.4*z,oe+1.3*he+.25*z))})}case"swell":return void Pe((z,X)=>{let j=Math.sin(((.94*z+.33*X)/.95-ue/9)*eo),Y=Math.sin(((.6*z-.8*X)/.58-ue/13)*eo+.9*j),oe=Math.sin(((-.29*z+.96*X)/.36+ue/17)*eo);return Ct(.3,.9,.5+.5*(.5*j+.35*Y+.15*oe))});case"caustics":{let z=.12*fe,X=Z*B,j=Ti(2*X);for(let te=0;te<2;te++){let he=5.4+2.4*te,pe=te*X;for(let Se=0,Ge=0;Se<B;Se++){let qe=((Se+.5)/B-.5)*_;for(let Ke=0;Ke<Z;Ke++,Ge++){let Je=((Ke+.5)/Z-.5)*de*_,rt=(te===0?Je:.8*Je+.6*qe)*he,Le=(te===0?qe:-.6*Je+.8*qe)*he,ft=1.3*Math.sin(.45*Le+z*(1+.3*te)),q=1.3*Math.cos(.4*rt-z*(.8+.4*te));rt+=ft,Le+=q,j[pe+Ge]=Math.sin(rt+1.4*Math.sin(.7*Le+z))+.9*Math.sin(1.1*Le+1.2*Math.sin(.8*rt-1.3*z))}}}let Y=j.subarray(0,X),oe=j.subarray(X,2*X);return void Pe((te,he,pe,Se,Ge,qe)=>{let Ke=qe*Z+Ge,Je=tr(Y,Ke,Ge,qe,Z,B),rt=tr(oe,Ke,Ge,qe,Z,B),Le=.78*(1-Ct(.2,1.5,Math.abs(Y[Ke])/Je))+.16*Math.exp(-Math.abs(Y[Ke])/(5*Je)),ft=.62*(1-Ct(.2,1.5,Math.abs(oe[Ke])/rt))+.16*Math.exp(-Math.abs(oe[Ke])/(5*rt)),q=Math.max(Le,ft)+.3*Math.min(Le,ft);return Vt(q*q*(.85+.15*Math.sin(3*z+1.7*te-1.1*he)),0,.78)})}case"contour":{let z=.02*fe,X=Ti(Z*B);return Pe((j,Y,oe,te,he,pe)=>{let Se=1.15*j+z,Ge=1.15*Y-.6*z,qe=.62*En(Se,Ge)+.27*En(2.07*Se+3.1,2.07*Ge+3.1)+.11*En(4.3*Se-z+7,4.3*Ge-z+7)+.08*Math.sin(2*z+.8*j);return X[pe*Z+he]=13*qe,0}),void Pe((j,Y,oe,te,he,pe)=>{let Se=pe*Z+he,Ge=X[Se],qe=Math.abs(zn(Ge+.5)-.5)/tr(X,Se,he,pe,Z,B),Ke=(Math.floor(Ge+.5)%5+5)%5<.5?1:0;return(1-Ct(.35,1.25-.25*Ke,qe))*nr(.55,1,Ke)})}case"aurora":{let z=.05*fe;return void Pe((X,j,Y,oe,te)=>{let he=0;for(let pe=0;pe<3;pe++){let Se=pe/2,Ge=X*(1.3-.4*Se)+3.7*pe,qe=.3*Se-.28+.16*Math.sin(1.3*Ge+z*(.9+.25*pe)+2*pe)+.045*Math.sin(3.4*Ge-1.5*z+pe)-j,Ke=qe>0?Math.exp(-qe/(.14+.26*Se))*(.45+.55*Math.exp(-qe/.03)):Math.exp(-qe*qe/2e-4),Je=.5+.5*Math.sin(2.1*Ge+.9*z+1.7*pe+.7*Math.sin(.8*Ge-.6*z)),rt=nr(rn(te,7.1*pe),En(.18*te+9*pe,.7*z+pe),.55);he=1-(1-he)*(1-Vt(Ke*(.1+.9*Je*Je)*(.2+.8*rt)*(.4+.6*Se)*4.2,0,1))}return Ct(.12,.9,he)})}case"ripple":return void Pe((X,j)=>{let Y=Math.floor(X/.72),oe=Math.floor(j/.72),te=0;for(let he=-1;he<=1;he++)for(let pe=-1;pe<=1;pe++){let Se=Y+pe,Ge=oe+he,qe=rn(Se,Ge),Ke=rn(Se+7.3,Ge+7.3),Je=zn(.3*fe/(5+5*qe)*4+Ke),rt=Math.hypot(X-(Se+.2+.6*qe)*.72,j-(Ge+.2+.6*Ke)*.72),Le=.62*Je;te+=Math.max(0,Math.cos(34*(rt-Le)))*Math.exp(-(((rt-Le)/.11)**2))*(1-Je)**1.8*Ct(0,.06,Je)*(.7+.3*qe)}return Vt(1.25*te,0,1)});case"halo":{let z=Math.min(.46,.4*de),X=Math.min(.34,.36/Math.max(de,.01)*.5+.2),j=Math.min(z,X),Y=.07*fe,oe=1+.04*Math.sin(3.1*Y),te=Math.cos(Y),he=Math.sin(Y),pe=Math.cos(1.35*-Y),Se=Math.sin(1.35*-Y);return void Pe((Ge,qe)=>{let Ke=Ge/z,Je=qe/X,rt=Math.hypot(Ke,Je),Le=1/Math.max(rt,1e-5),ft=Ke*Le,q=Je*Le,yt=pe*ft-Se*q,zt=Se*ft+pe*q,bt=.5+.5*En(2.4*(te*ft-he*q)+3.1,2.4*(he*ft+te*q)+1.7)*(.6+.4*En(5.2*yt+7.3,5.2*zt+4.9)),_e=(rt-oe)*j,Tt=Math.exp(-((_e/.03)**2)),Xt=Math.exp(-Math.max(0,_e)/(.1+.08*bt))*Ct(-.04,.015,_e)*bt*Ct(.36,.12,_e);return Vt(Tt*(.55+.45*bt)+.85*Xt,0,1)})}case"interference":{let z=.05*fe,X=.12*Math.sin(z)-.3,j=.07*Math.cos(1.3*z),Y=.3+.1*Math.cos(.8*z),oe=-.06*Math.sin(1.1*z),te=eo/Math.max(4.6*Ee,.004);return void Pe((he,pe)=>Ct(.7,2,Math.cos(Math.hypot(he-X,pe-j)*te)+Math.cos(Math.hypot(he-Y,pe-oe)*te)))}case"mesh":{let z=.07*fe,X=[];for(let j=0;j<4;j++){let Y=1.7*j,oe=.3+.07*Math.sin(z+Y);X.push([.66*Math.sin(z*(.7+.13*Y)+Y),.34*Math.cos(z*(.9-.07*Y)+1.3*Y),oe*oe,.8-.1*j])}return void Pe((j,Y)=>{let oe=0;for(let[te,he,pe,Se]of X)oe+=Math.exp(-((j-te)**2+(Y-he)**2)/pe)*Se;return Ct(.06,1.1,oe)})}case"cascade":{let z=1/B;return void Pe((X,j,Y,oe,te)=>{let he=0;for(let pe=0;pe<3;pe++)for(let Se=0;Se<2;Se++){let Ge=13.1*pe+41.7*Se;if(rn(te,Ge)<1-(.5-.15*pe))continue;let qe=(.045+.07*pe)*(.75+.5*rn(te,Ge+2)),Ke=.12+.16*pe,Je=zn(fe*qe+rn(te,Ge+5))*(1+2*Ke)-Ke-oe;Je<0||Je>Ke||(he=Math.max(he,Je<1.2*z?.55+.22*pe:0,(1-Je/Ke)**1.7*(.28+.3*pe)))}return Vt(he,0,1)})}case"constellation":{let X=.18*fe,j=Math.max(Ee/.23,.02),Y=new Float64Array(18),oe=NaN,te=NaN;return void Pe((he,pe)=>{let Se=he/.23,Ge=pe/.23,qe=Math.floor(Se),Ke=Math.floor(Ge);if(qe!==oe||Ke!==te){oe=qe,te=Ke;for(let Le=-1;Le<=1;Le++)for(let ft=-1;ft<=1;ft++){let q=qe+ft,yt=Ke+Le,zt=rn(q,yt),bt=rn(q+3.7,yt+3.7),_e=2*(3*(Le+1)+ft+1);Y[_e]=q+.5+.36*Math.sin(X*(.6+zt)+6.28*zt),Y[_e+1]=yt+.5+.36*Math.cos(X*(.5+bt)+6.28*bt)}}let Je=0,rt=0;for(let Le=0;Le<9;Le++){let ft=Se-Y[2*Le],q=Ge-Y[2*Le+1],yt=ft*ft+q*q,zt=.8+.2*Math.sin(3*X+1.7*Le);rt=Math.max(rt,Math.max(Math.exp(-yt/(j*j*1.6)),.38*Math.exp(-yt/(j*j*7)))*zt);for(let bt=Le+1;bt<9;bt++){let _e=Y[2*bt]-Y[2*Le],Tt=Y[2*bt+1]-Y[2*Le+1],Xt=Math.hypot(_e,Tt);if(Xt>1.35)continue;let jt=Vt((ft*_e+q*Tt)/(_e*_e+Tt*Tt),0,1),$t=Math.hypot(ft-_e*jt,q-Tt*jt);Je=Math.max(Je,(1-Ct(.3*j,.75*j,$t))*Ct(1.35,.6,Xt)*.72)}}return Vt(Math.max(Je,rt),0,1)})}case"topographic":{let z=.16*fe,X=Ti(Z*B);for(let j=0,Y=0;j<B;j++){let oe=((j+.5)/B-.5)*_;for(let te=0;te<Z;te++,Y++){let he=((te+.5)/Z-.5)*de*_*1.22,pe=1.22*oe,Se=.88*En(.78*he+.45*z+11.7,.78*pe-.32*z+11.7),Ge=.88*En(.78*he-.35*z+7.1,.78*pe+.42*z+11.7);X[Y]=Vt(1.24*bn(he+Se,pe+Ge)-.08,0,1)}}for(let j=0,Y=0;j<B;j++)for(let oe=0;oe<Z;oe++,Y++){let te=X[Y],he=8.5*te,pe=8.5*tr(X,Y,oe,j,Z,B),Se=Math.abs(zn(he+.5)-.5)/pe,Ge=1-Ct(.3,1.35,Se),qe=2.125*te,Ke=2.125*tr(X,Y,oe,j,Z,B),Je=Math.abs(zn(qe+.5)-.5)/Ke,rt=1-Ct(.35,1.45,Je);we[Y]=Vt(.22*Ct(.26,.92,te)+.54*Ge+.42*rt,0,1)}return}case"ribbon":{let z=.22*fe;return void Pe((X,j)=>{let Y=1.12*X,oe=1.12*j,te=bn(.92*Y+.35*z+17.3,.92*oe-.22*z+17.3),he=bn(.92*Y-.25*z+4.8,.92*oe+.31*z+17.3),pe=1.48*Y+.86*oe+2.35*te+1.65*he-.62*z,Se=.65*Math.sin(2.6*pe)+.35*Math.cos(2.2*(.92*Y-1.28*oe+2.25*he)+.48*z),Ge=.56*Ct(-.22,.76,Se),qe=.58*Math.exp(-(((Se-.62)/.18)**2));return Vt(Ge+qe,0,1)})}case"zine":{let z=.3*fe,X=.70710678,j=.16*Math.cos(.42*z+1.9)-.24,Y=.16*Math.sin(.34*z+1.9)-.06,oe=.24+.18*Math.sin(.31*z+3.2),te=.06+.16*Math.cos(.39*z+2.5);return void Pe((he,pe)=>{let Se=Math.hypot(he-j,pe-Y),Ge=Math.hypot(he-oe,pe-te),qe=.5+.5*Math.cos(19*Se-1.5*z),Ke=.5+.5*Math.cos(16*Ge+1.2*z),Je=.45*(.55*qe+.45*Ke)+.64*Math.abs(qe-Ke),rt=X*he-X*pe,Le=X*he+X*pe,ft=.88+.12*Math.cos(36*rt)*Math.cos(36*Le),q=Ct(1.35,.22,Math.min(Se,Ge));return Vt(Ct(.16,.92,Je*ft)*(.38+.62*q),0,1)})}default:we.fill(0,0,Z*B)}})(st.scene??"none",J,{cols:S,rows:a,width:p,height:d,cellHeight:ne,scale:typeof st.scale=="number"?An(st.scale,.2,6):1},R),It=!0,le=Xe(st,nt,Ft)||Lt>0;(V=>{if(me.fill(1),!V)return;let we=(ue,Z,B,_,de,Ee)=>{if(!(B>0&&_>0))return;let fe=ue+B/2,Pe=Z+_/2,z=Math.max(1,de*Math.min(p,d)),X=Ee==="ellipse"?.71*B:B/2,j=Ee==="ellipse"?.71*_:_/2;for(let Y=0,oe=0;Y<a;Y++)for(let te=0;te<S;te++,oe++){let he=Math.abs((te+.5)*N-fe),pe=Math.abs((Y+.5)*ne-Pe),Se=Ee==="ellipse"?(Math.hypot(he/X,pe/j)-1)*Math.min(X,j):Math.max(he-X,pe-j);me[oe]*=Ul(0,z,Se)}};if(typeof HTMLElement<"u"&&V instanceof HTMLElement){let ue=Vr(o,V);return void we(ue.x,ue.y,ue.w,ue.h,.3,"ellipse")}if(typeof V!="object")return;if("element"in V){let ue=V;if(!ue.element?.isConnected)return;let Z=Vr(o,ue.element),B=ue.padding??0;return void we(Z.x-B,Z.y-B,Z.w+2*B,Z.h+2*B,ue.feather??.3,ue.shape??"ellipse")}if("rects"in V){let ue=V,Z=typeof ue.rects=="function"?ue.rects():ue.rects,B=ue.padding??8,_=Math.max(1,ue.softness??28),de=An(ue.strength??.85,0,1),Ee=B+_,fe=o.getBoundingClientRect();for(let Pe of Z){let z=Pe.left-fe.left,X=Pe.top-fe.top,j=z+Pe.width,Y=X+Pe.height;if(j<-Ee||Y<-Ee||z>p+Ee||X>d+Ee)continue;let oe=Math.max(0,Math.floor((z-Ee)/N)),te=Math.min(S-1,Math.floor((j+Ee)/N)),he=Math.max(0,Math.floor((X-Ee)/ne)),pe=Math.min(a-1,Math.floor((Y+Ee)/ne));for(let Se=he;Se<=pe;Se++)for(let Ge=oe;Ge<=te;Ge++){let qe=(Ge+.5)*N,Ke=(Se+.5)*ne,Je=Math.hypot(Math.max(z-qe,0,qe-j),Math.max(X-Ke,0,Ke-Y)),rt=Se*S+Ge;me[rt]=Math.min(me[rt],1-de*(1-Ul(B,Ee,Je)))}}return}let F=V;we(F.x*p,F.y*d,F.width*p,F.height*d,F.feather??.3,F.shape??"ellipse")})(st.clear);let be=st.clear&&typeof st.clear=="object"&&"pointer"in st.clear?st.clear.pointer:void 0,dt=An(typeof be=="number"?be:0,0,1),ct=st.contrast??1,Qe=st.brightness??0,at=1/Math.max(.05,st.gamma??1),it=!!st.invert,Et=ct===1&&Qe===0&&at===1&&!it,{order:ut,glyphs:Ot,cw:v,ch:ee}=At,D=Ot-1;u.setTransform(1,0,0,1,0,0),u.clearRect(0,0,o.width,o.height);for(let V=0,we=0;V<a;V++){let F=Math.round(V*ne*w);for(let ue=0;ue<S;ue++,we++){let Z=J[we];if(Et||(Z=An((Z-.5)*ct+.5+Qe,0,1),at!==1&&(Z=Z**at),it&&(Z=1-Z)),Z*=me[we],It&&(Z=Math.min(1,Z+Ue[we]*(me[we]+(1-me[we])*dt))),Z<=.008)continue;let B=0,_=0;if(ut==="tone"||ut==="dot")B=Math.round(Math.min(1,Z)*D);else{let de=yc(ue,V);if(ut==="text"){if(Z<.6*de)continue;B=1+(ue+7*V)%D,_=Math.min(12,Math.ceil(12*Z*1.4))-1}else B=1+Math.min(D-1,Math.floor(de*D)),_=Math.min(12,Math.ceil(12*Z))-1;if(_<0)continue}B<=0||u.drawImage(At.canvas,B*v,_*ee,v,ee,Math.round(ue*N*w),F,v,ee)}}ae=.8*ae+.2*(performance.now()-wt),o.dataset.painted=""},re={x:0,y:0,tx:0,ty:0,on:!1,glow:0},et=[],Xe=(nt,wt,st)=>{if(Ue.fill(0),st)return et.length=0,!1;let Ft=n.settings().cursor!==!1&&(nt.hover!=="none"||!!nt.effects?.length);if(re.glow+=.3*((re.on&&Ft?1:0)-re.glow),re.x+=.45*(re.tx-re.x),re.y+=.45*(re.ty-re.y),re.glow>.02){let At=Math.max(40,.16*d),Lt=Math.max(0,Math.floor((re.x-2*At)/N)),_t=Math.min(S-1,Math.ceil((re.x+2*At)/N)),It=Math.max(0,Math.floor((re.y-2*At)/ne)),be=Math.min(a-1,Math.ceil((re.y+2*At)/ne));for(let dt=It;dt<=be;dt++)for(let ct=Lt;ct<=_t;ct++){let Qe=((ct+.5)*N-re.x)**2+((dt+.5)*ne-re.y)**2,at=Math.exp(-Qe/(At*At))*re.glow,it=dt*S+ct;Ue[it]+=at*(.14+.7*J[it])}}for(let At=et.length-1;At>=0;At--){let Lt=et[At],_t=(wt-Lt.at)/1600;if(_t>=1){et.splice(At,1);continue}let It=(1-(1-_t)**3)*d*.44,be=Math.max(1.2*ne,14),dt=(1-_t)**1.5,ct=Math.max(0,Math.floor((Lt.x-It-2*be)/N)),Qe=Math.min(S-1,Math.ceil((Lt.x+It+2*be)/N)),at=Math.max(0,Math.floor((Lt.y-It-2*be)/ne)),it=Math.min(a-1,Math.ceil((Lt.y+It+2*be)/ne));for(let Et=at;Et<=it;Et++)for(let ut=ct;ut<=Qe;ut++){let Ot=Math.hypot((ut+.5)*N-Lt.x,(Et+.5)*ne-Lt.y)-It,v=Math.exp(-((Ot/be)**2))*dt,ee=Et*S+ut;Ue[ee]+=v*(.3+.6*J[ee])}}return et.length>0||Math.abs((re.on&&Ft?1:0)-re.glow)>.02},je=nt=>{let wt=o.getBoundingClientRect();return{x:nt.clientX-wt.left,y:nt.clientY-wt.top}},P=nt=>{let wt=je(nt);re.tx=wt.x,re.ty=wt.y,re.on||(re.on=!0,re.x=wt.x,re.y=wt.y),ot()},xe=()=>{re.on=!1,ot()},Ve=nt=>{let wt=n.settings();if(nt.button!==0||wt.tap===!1||wt.cursor===!1||ie()||typeof Element<"u"&&nt.target instanceof Element&&nt.target.closest("button, a, input, select, summary, textarea, label"))return;let st=je(nt);et.push({x:st.x,y:st.y,at:performance.now()}),et.length>4&&et.shift(),ot()};t||(r.addEventListener("pointermove",P,{passive:!0}),r.addEventListener("pointerleave",xe),r.addEventListener("pointercancel",xe),r.addEventListener("pointerdown",Ve));let ze=()=>W||L||!T||document.hidden,Ze=nt=>{E=0,ze()?Q=0:(ke(nt),!ie()&&le&&(Ie=setTimeout(()=>{Ie=0,ze()||(E=requestAnimationFrame(Ze))},Math.max(1e3/(t?20:12),5*ae))))},ot=()=>{E||Ie||ze()||(E=requestAnimationFrame(Ze))},lt=()=>{ze()||(Ie&&(clearTimeout(Ie),Ie=0),E||(E=requestAnimationFrame(Ze)))},vt=()=>{W||(w=Math.min(2,typeof devicePixelRatio=="number"&&devicePixelRatio||1),p=Math.max(1,o.clientWidth||r.clientWidth||1),d=Math.max(1,o.clientHeight||r.clientHeight||1),o.width=Math.round(p*w),o.height=Math.round(d*w),lt())};vt();let se=typeof ResizeObserver=="function"?new ResizeObserver(vt):null;se?.observe(r);let Zt=typeof IntersectionObserver=="function"?new IntersectionObserver(([nt])=>{T=nt.isIntersecting,Q=0,T&&ot()},{rootMargin:"64px"}):null;Zt?.observe(r);let Gt=()=>{Q=0,lt()};document.addEventListener("visibilitychange",Gt);let mt=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null;mt?.addEventListener?.("change",Gt);let Rt=()=>{W||(f=Wn(r),A(),lt())},qt=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null;qt?.addEventListener?.("change",Rt);let gt=typeof MutationObserver=="function"?new MutationObserver(Rt):null;for(let nt of[document.documentElement,document.body])nt&&gt?.observe(nt,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]});let Ht=()=>{typeof Me().clear=="object"&&Me().clear&&"rects"in Me().clear&&lt()};addEventListener("scroll",Ht,{passive:!0,capture:!0});let Ut=typeof document.fonts=="object"?document.fonts:null,Mt=()=>{Fe=Fe&&{...Fe,key:""},lt()};return Ut?.addEventListener?.("loadingdone",Mt),{field:null,canvas:o,kick:ot,still:ie,refresh(){W||(f=Wn(r),A(),lt())},play(){L&&(L=!1,Q=0,lt())},pause(){L=!0,Ie&&(clearTimeout(Ie),Ie=0),E&&(cancelAnimationFrame(E),E=0)},destroy(){W||(W=!0,Ie&&clearTimeout(Ie),E&&cancelAnimationFrame(E),se?.disconnect(),Zt?.disconnect(),gt?.disconnect(),document.removeEventListener("visibilitychange",Gt),mt?.removeEventListener?.("change",Gt),qt?.removeEventListener?.("change",Rt),removeEventListener("scroll",Ht,{capture:!0}),Ut?.removeEventListener?.("loadingdone",Mt),r.removeEventListener("pointermove",P),r.removeEventListener("pointerleave",xe),r.removeEventListener("pointercancel",xe),r.removeEventListener("pointerdown",Ve),o.remove(),i.restore())}}}function Ec(e,n,t,r,o=Si,s=!0){let u=(m,A)=>m.texture==="letters"&&A.mark!=="dot"&&A.glyphOrder!=="scatter",i=(m,A)=>{let p=n(m,A),d=m.finish??"plain",w=((N,ne)=>{if(N.ramp)return N.ramp;if(!N.finish||N.finish==="plain")return;let J=e.ink(ne);if(J&&J!=="#8f8d86"&&J!=="#7d7b75"&&J!=="#9a9891"){let me=Fl(J);if(me)return me}return[..._r["thermal-violet"]]})(m,A),S=d==="ascii"||d==="hybrid"||d==="mercury"||d==="prism"||d==="foil"||d==="silk",a=d!=="plain"?{contrast:Math.max(1.08,p.contrast??1),brightness:Math.max(.02,p.brightness??0)}:{};return{...p,...a,...S&&p.mark==="dot"?{mark:"glyph",charset:m.charset??Ac,...ki(m)}:{},...u(m,p)?Tc(m,o):{},ramp:w??[],surface:d,...Rc(m,s,p.effects),...m.look}},l=m=>{let A=e.settings(),p=u(A,n(A,m))?kc:t;return m?p.dark:p.light};if(wc(e))return Mc({context:e,look:m=>i(e.settings(),m),graphite:()=>({light:l(!1),dark:l(!0)})});let h=null;if(h=Nl({host:e.host,kit:e.kit,layer:"under",glyphs:r&&(()=>r(e.settings())),look:m=>i(e.settings(),m),ink:m=>e.ink(m)??l(m),reducedMotion:e.reducedMotion,onFail:()=>{h=null,e.onFail()}}),!h)return null;let f=h.canvas;return{get field(){return h?.field??null},get canvas(){return h?.canvas??f},refresh(){h?.refresh()},play(){h?.field.play()},pause(){h?.field.pause()},destroy(){h?.destroy(),h=null}}}function Rc(e,n=!0,t=[]){let r=e.cursor===!0||e.cursor===void 0?n:e.cursor,o=r&&typeof r=="object"?r:null,s=e.tap&&typeof e.tap=="object"?e.tap:null;return{...Ll(r)?{hover:r}:o?{hover:"none"}:{},...$r(e.tap)?{tap:e.tap}:{},...o||s?{effects:[...t,...o?[o]:[],...s?[s]:[]]}:{}}}function Ol(e){let{scene:n,charset:t,hover:r,middle:o=Fc,feather:s=.3,graphite:u=Pc}=e,i=e.mark??"glyph",l=typeof r=="string";return{id:e.id,name:e.name,description:e.description,cellSize:e.cellSize,speed:e.speed??1,cursor:e.cursor??!0,opacity:e.opacity,mount(h){let f=Ec(h,(w,S)=>{let a=Bc(w,i);return{scene:n,color:"ink",shade:0,background:"transparent",vignette:0,speed:w.speed,maxPixelRatio:2,levels:"none",blend:"on",...a==="dot"?{mark:"dot",...Cc(w)}:{mark:"glyph",charset:w.charset??t,...ki(w)},hover:bc(w,l?r:"lantern"),lantern:{radius:.16,strength:.75,trail:.9,follow:9},trail:{strength:1,radius:.42},fluid:{radius:.09,refraction:.03,glow:.6},clear:zl(w,{padding:0,feather:s,shape:"ellipse",pointer:.8},o),...e.tune?.(w,S)}},u,i==="dot"?w=>({...ki(w),charset:t}):void 0,Si,!!l||r);if(!f)return f;let{host:m}=h,A=w=>{let S=h.settings();if(w.button!==0||S.tap===!1||Sc(S)||S.cursor===!1||typeof Element<"u"&&w.target instanceof Element&&w.target.closest("button, a, input, select, summary, textarea, label"))return;let a=f.canvas.getBoundingClientRect();f.field?.pulse({x:w.clientX-a.left,y:w.clientY-a.top,strength:1})};m.addEventListener("pointerdown",A);let p=e.extra?.(h,f),d=f.destroy.bind(f);return Object.assign(f,{destroy(){m.removeEventListener("pointerdown",A),p?.(),d()}})}}}var zn,Vt,Ct,nr,eo,Ai,Ti,An,Ul,yc,bc,Si,Ac,Tc,kc,Sc,Pc,Bc,ki,Cc,Fc,Ql=gn(()=>{Ei();Hl();bi();Zr();Jr();zn=e=>e-Math.floor(e),Vt=(e,n,t)=>e<n?n:e>t?t:e,Ct=(e,n,t)=>{let r=Vt((t-e)/(n-e),0,1);return r*r*(3-2*r)},nr=(e,n,t)=>e+(n-e)*t,eo=6.2831853;Ai=new Float32Array(0),Ti=e=>Ai.length>=e?Ai:Ai=new Float32Array(e);An=(e,n,t)=>e<n?n:e>t?t:e,Ul=(e,n,t)=>{let r=An((t-e)/Math.max(n-e,1e-6),0,1);return r*r*(3-2*r)},yc=(e,n)=>{let t=43758.5453*Math.sin(127.1*e+311.7*n);return t-Math.floor(t)};bc=(e,n)=>e.cursor===!1?"none":typeof e.cursor=="string"?e.cursor:n;Si=" abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",Ac=" .:-=+*#",Tc=(e,n=Si)=>({glyphOrder:"scatter",cellAspect:.5,glyphScale:.78,blend:"off",...e.charset??n?{charset:e.charset??n}:{}}),kc={light:"#3f3d39",dark:"#d2cfc8"},Sc=e=>$r(e.tap)||!!e.tap&&typeof e.tap=="object";Pc={light:"#86847e",dark:"#7c7a74"},Bc=(e,n)=>e.mark??(e.charset||e.look?.charset?"glyph":n),ki=e=>({font:'"Geist Mono", ui-monospace, "SF Mono", Menlo, monospace',fontWeight:400,cellSize:e.cellSize,cellAspect:.62,glyphScale:.86}),Cc=e=>({cellSize:e.cellSize,cellAspect:1,dotScale:.68}),Fc={x:.18,y:.2,width:.64,height:.6,feather:.3,shape:"ellipse",pointer:.8}});var Gl,Xl=gn(()=>{Ql();Gl=Ol({id:"caustics",name:"Caustics",description:"Light focused by moving water: fine bright lines that fold, part and meet again.",cellSize:11,scene:"caustics",charset:" .:-=+*#",hover:"lantern",tune:()=>({blend:"off",lantern:{radius:.14,strength:.22,trail:.8,follow:9}})})});Xl();Ei();export{Il as background,Gl as caustics};

import{S as U,F as $,R as J,T as z}from"./index-BJ_p4bzc.js";const X=16,H=.15,Q=["atmosphere","melody","rhythm","battle","danger"],q=m=>440*2**((m-69)/12),oe={drift:["星域漫游",.94,.64,.06,.05,0],pursuit:["交火追逐",.79,.72,.75,.78,.15],critical:["临界压迫",.61,.36,.93,.96,.97],release:["共振释压",.89,.92,.23,.29,.02],aftermath:["余波与失联",.85,.35,0,0,0]},re=[[48,52,55,60,64],[48,50,57,62,65],[47,50,55,62,65],[48,52,55,60,64]],ce=[0,1,2,3,4,2,3,4],le=[[[0,67,6],[6,62,2],[8,67,6],[14,62,2]],[[0,67,2],[2,62,2],[4,67,2],[6,71,2],[8,74,6]],[[0,72,6],[6,69,2],[8,72,6],[14,69,2]],[[0,72,2],[2,69,2],[4,66,2],[6,69,2],[8,62,6]]],he=[[43,55,59,62],[43,55,59,62],[38,54,57,60],[38,54,57,60]],ue=[[66,66,67,69],[69,67,66,64],[62,62,64,66],[],[66,66,67,69],[69,67,66,64],[62,62,64,66],[],[64,64,66,62],[],[],[],[66,66,67,69],[69,67,66,64],[62,62,64,66],[]].map((m,e)=>e===3?[[0,66,6],[6,64,2],[8,64,8]]:e===7||e===15?[[0,64,6],[6,62,2],[8,62,8]]:e===9||e===10?[[0,64,4],[4,66,2],[6,67,2],[8,66,4],[12,62,4]]:e===11?[[0,64,4],[4,57,4],[8,57,8]]:m.map((s,t)=>[t*4,s,4])),R=[38,54,57,62],S=[45,52,57,61],Y=[43,55,59,62],fe=[R,S,R,S,R,S,R,R,S,Y,Y,S,R,S,R,R];function V(m,e){return 15/([90,102,114][m]+e*4)}function ee(m,e,s,t,n){const i=Math.floor(m/X),o=m%X,h=s===0?Math.floor(i/2)%4:s===1?i%4:i%16,r=s===0?re[h]:s===1?he[h]:fe[h],a=n?H:V(s,t),c=[],u=(v,f,x,w,A,_=0,C=.018)=>{const F=q(f);c.push({layer:v,from:F,to:F,gain:w,wave:A,pan:_,attack:C,time:x*a})},l=n?0:Math.floor(i/(s===2?16:4))%4,p=l===1||l===3||t>0;o===0&&(u("atmosphere",r[0],16,.069,"pad",-.12,.26),u("atmosphere",r[2],15,.039,"pad",.25,.31),(s>0||n||p)&&u("atmosphere",r[1],14,.037,"pad",-.34,.22));const d=(v,f)=>{u("melody",v,f,s===0?.078:.091,e?"triangle":"bell",e?.13:-.13,.023),(s===2&&(o%8===0||p)||n||t===2)&&u("melody",v-12,f*1.13,.043,"pad",e?-.23:.23,.056)};if(s===0)o%2===0&&(n||p||o%4===0||o===10)&&d(r[ce[o/2]]+12,3.7);else{const v=s===1?le[h]:ue[h];for(const[f,x,w]of v)f===o&&d(x,w*(s===1?.84:1.05))}if(o%(s===0&&!n&&!t?8:4)===0&&(u("rhythm",r[0]-12,1.75,.096,"sine",0,.008),(o===0||o===8)&&u("battle",r[0],3.5,.067,"triangle",0,.032)),s===2||n||p){const v=n||t===2?2:4;o%v===v-2&&u("battle",r[1+Math.floor(o/v)%3],2.2,.045,"pad",o<8?-.36:.36,.04)}return(o===0||o===8)&&u("danger",r[0],6,.054,"pad",.16,.08),c}const pe=(m,e)=>ee(m,e,0,0,!0),me=(m,e,s=0,t=0)=>ee(m,e,s,t,!1),y=(m,e,s,t,n="sine",i={})=>({from:m,to:e,time:s,gain:t,wave:n,...i}),g=(m,e,s,t,n=0)=>y(q(m),q(m),e,s,"bell",{offset:t,pan:n,space:.32,attack:.022}),de={SHOT:{sounds:[y(1180,355,.084,.068,"triangle"),y(4900,1200,.046,.034,"noise")],minGap:.078,priority:1},ABSORB:{sounds:[y(310,550,.19,.09,"sine"),g(81,.26,.081,.05),g(88,.29,.049,.105,.18)],minGap:.085,priority:3},GRAZE:{sounds:[y(3350,1320,.105,.052,"noise",{space:.12}),g(86,.094,.028,.035)],minGap:.14,priority:2},SWITCH_A:{sounds:[y(390,712,.16,.096,"sine"),g(74,.23,.079,.045,-.15),g(81,.26,.054,.096,.13)],minGap:.1,priority:3},SWITCH_B:{sounds:[y(580,178,.19,.119,"triangle"),y(155,88,.18,.075,"sine",{offset:.047}),y(2250,615,.12,.047,"noise",{space:.19})],minGap:.1,priority:3},COUNTER:{sounds:[y(96,31,.45,.3),y(1120,104,.27,.15,"triangle"),y(3550,220,.34,.12,"noise",{space:.24}),y(143,57,.47,.12,"pad",{offset:.07,attack:.072,space:.28})],minGap:.2,priority:7},RESONANCE_READY:{sounds:[g(74,.34,.115,0,-.29),g(81,.39,.089,.117,.29),g(83,.42,.068,.235)],minGap:.32,priority:5},RESONANCE:{sounds:[y(139,39,.62,.28),y(4200,315,.54,.13,"noise",{space:.35}),y(564,621,.48,.13,"bell",{pan:-.53,space:.49}),y(735,621,.48,.12,"bell",{pan:.53,space:.49}),g(74,.81,.12,.105,-.26),g(81,.68,.097,.172,.27),g(88,.81,.081,.257,.3),g(90,1.03,.074,.33,-.22),y(146.8,146.8,1.4,.13,"pad",{offset:.12,attack:.27,space:.46})],minGap:.3,priority:9},HIT:{sounds:[y(143,47,.29,.24,"triangle"),y(2100,230,.165,.11,"noise"),y(298,107,.24,.049,"bell",{offset:.025})],minGap:.17,priority:6},DEATH:{sounds:[y(148,38,.34,.16),y(1920,116,.31,.11,"noise",{space:.26})],minGap:.1,priority:4},DEFEAT:{sounds:[y(140,39,.88,.2,"sine"),y(980,180,.67,.11,"noise",{space:.35}),g(77,.54,.093,.08),g(76,.68,.061,.39),g(69,1.03,.068,.69)],minGap:.5,priority:10},TELEGRAPH:{sounds:[y(390,458,.12,.065,"sine"),y(458,490,.12,.052,"triangle",{offset:.11})],minGap:.24,priority:2,bus:"ui"},UPGRADE_OFFER:{sounds:[g(69,.32,.08,0),g(76,.43,.064,.104)],minGap:.1,priority:4,bus:"ui"},UPGRADE:{sounds:[g(69,.3,.088,0,-.13),g(74,.41,.073,.077),g(78,.49,.072,.15,.2)],minGap:.1,priority:4,bus:"ui"},COUNTER_DENIED:{sounds:[y(205,132,.13,.095,"triangle")],minGap:.21,priority:2,bus:"ui"}};class ve{voices=[];times=new Map;nextId=0;capacity;constructor(e){this.capacity=e}request(e,s,t,n,i){if((this.times.get(e)??-1/0)+n>s)return null;for(let r=this.voices.length-1;r>=0;r--)this.voices[r].end<=s&&this.voices.splice(r,1);let o;if(this.voices.length>=this.capacity){const r=this.voices.reduce((a,c)=>a.priority<=c.priority?a:c);if(r.priority>=i)return null;this.voices.splice(this.voices.indexOf(r),1),o=r.id}const h=++this.nextId;return this.voices.push({id:h,end:s+t,priority:i}),this.times.set(e,s),{id:h,replaced:o}}}const Z=["master","music","ambient","sfx","ui"],te={master:.79,music:.46,ambient:.29,sfx:.72,ui:.52},se={master:.79,music:.6,ambient:.43,sfx:.7,ui:.5};function ie(m){return()=>(m=Math.imul(m,1664525)+1013904223>>>0,m/2147483648-1)}function ye(m){const e=m.createBuffer(2,Math.ceil(m.sampleRate*1.25),m.sampleRate);for(let s=0;s<2;s++){const t=e.getChannelData(s),n=ie(94121+s),i=Math.round(m.sampleRate*(s?.023:.031));let o=0;for(let h=i;h<t.length;h++)o=.64*o+.36*n(),t[h]=o*Math.exp(-6*h/t.length)*Math.min(1,(h-i)/160)}return e}function j(m,e){const s=e==="bell"?[0,1,.008,.33,.022,.2,.042,.15,.016,.075]:[0,1,.23,.066,.082,.033,.022,.017,.012];return m.createPeriodicWave(new Float32Array(s.length),new Float32Array(s))}function D(m,e,s,t){typeof m.cancelAndHoldAtTime=="function"?m.cancelAndHoldAtTime(e):m.cancelScheduledValues(e),m.setTargetAtTime(s,e,t)}class ne{context;buses;layers;rooms;waves;limiter=new ve(10);sounds=new Map;noise;duck;air;mood=null;arrangement;meter;samples=new Float32Array(1024);constructor(e,s,t="lab"){this.context=e,this.arrangement=t,this.buses=Object.fromEntries(Z.map(l=>[l,e.createGain()])),this.duck=e.createGain(),this.air=e.createBiquadFilter(),this.air.type="lowpass",this.buses.ambient.connect(this.air).connect(this.duck);const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=t==="sector"?2650:19500,this.buses.music.connect(n).connect(this.duck).connect(this.buses.master),this.buses.sfx.connect(this.buses.master),this.buses.ui.connect(this.buses.master);const i=e.createDynamicsCompressor();i.threshold.value=-13,i.knee.value=16,i.ratio.value=4,i.attack.value=.006,i.release.value=.16;const o=e.createWaveShaper(),h=new Float32Array(2049);for(let l=0;l<h.length;l++)h[l]=.96*Math.tanh((l/1024-1)*1.15);o.curve=h,this.meter=e.createAnalyser(),this.meter.fftSize=this.samples.length,this.buses.master.connect(i).connect(o).connect(this.meter).connect(e.destination);const r=ye(e),a=l=>{const p=e.createConvolver();p.buffer=r;const d=e.createBiquadFilter();return d.type="lowpass",d.frequency.value=4850,p.connect(d).connect(this.buses[l]),p};this.rooms={music:a("music"),ambient:a("ambient"),sfx:a("sfx")},this.layers=Object.fromEntries(Q.map(l=>{const p=e.createGain();p.gain.value=0;const d=l==="atmosphere"?"ambient":"music",v=e.createGain();return v.gain.value=l==="rhythm"?.09:.27,p.connect(this.buses[d]),p.connect(v).connect(this.rooms[d]),[l,p]})),this.waves={bell:j(e,"bell"),pad:j(e,"pad")};for(const l of Z)this.buses[l].gain.value=s[l];this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const c=this.noise.getChannelData(0),u=ie(928374);for(let l=0;l<c.length;l++)c[l]=u();this.setMood("drift",0)}volume(e,s){D(this.buses[e].gain,this.context.currentTime,Math.max(0,Math.min(1,s)),.025)}setMood(e,s=this.context.currentTime){if(this.mood===e)return;this.mood=e;const t=oe[e],n=e==="critical"||e==="release"?.35:.65;Q.forEach((i,o)=>D(this.layers[i].gain,s,t[o+1],n)),D(this.air.frequency,s,e==="critical"?2900:e==="aftermath"?1450:5350,n)}play(e,s,t,n,i){const o=this.context,h=o.createGain(),r=o.createStereoPanner(),a=s+(e.offset??0),c=a+e.time;r.pan.value=Math.max(-1,Math.min(1,n+(e.pan??0))),h.gain.setValueAtTime(1e-4,a);const u=Math.min(e.attack??.014,e.time*.46);h.gain.exponentialRampToValueAtTime(e.gain,a+u);const l=e.wave==="pad"?.77:.38;h.gain.exponentialRampToValueAtTime(e.gain*l,a+e.time*.66),h.gain.exponentialRampToValueAtTime(1e-4,c),h.connect(r).connect(t);let p;i&&e.space&&(p=o.createGain(),p.gain.value=e.space,r.connect(p).connect(this.rooms[i]));let d,v;if(e.wave==="noise"){const f=o.createBufferSource();f.buffer=this.noise,v=o.createBiquadFilter(),v.type="bandpass",v.Q.value=1.35,v.frequency.setValueAtTime(e.from,a),v.frequency.exponentialRampToValueAtTime(e.to,c),f.connect(v).connect(h),d=f}else{const f=o.createOscillator();e.wave==="bell"||e.wave==="pad"?f.setPeriodicWave(this.waves[e.wave]):f.type=e.wave,f.frequency.setValueAtTime(e.from,a),f.frequency.exponentialRampToValueAtTime(e.to,c),f.connect(h),d=f}return d.onended=()=>{d.disconnect(),v?.disconnect(),h.disconnect(),r.disconnect(),p?.disconnect()},d.start(a),d.stop(c+.004),f=>{if(!(f>=c)){if(f<a){d.stop(f);return}D(h.gain,f,1e-4,.005),d.stop(f+.023)}}}playCue(e,s,t=0){const n=de[e],i=Math.max(...n.sounds.map(a=>a.time+(a.offset??0))),o=this.limiter.request(e,s,i,n.minGap,n.priority);if(!o)return!1;for(const[a,c]of this.sounds)c.end<=s&&this.sounds.delete(a);o.replaced!==void 0&&(this.sounds.get(o.replaced)?.stop(s),this.sounds.delete(o.replaced));const h=n.bus??"sfx",r=n.sounds.map(a=>this.play(a,s,this.buses[h],t,h==="sfx"?h:void 0));if(this.sounds.set(o.id,{end:s+i,stop:a=>r.forEach(c=>c(a))}),e==="COUNTER"||e==="RESONANCE"||e==="DEFEAT"||e==="HIT"){const a=e==="RESONANCE"||e==="DEFEAT";D(this.duck.gain,s,a?.31:.57,.021),this.duck.gain.setTargetAtTime(1,s+(a?.47:.19),a?.31:.16)}return!0}signal(){return this.meter.getFloatTimeDomainData(this.samples),Math.sqrt(this.samples.reduce((e,s)=>e+s*s,0)/this.samples.length)}score(e,s,t,n=0,i=0){const o=this.arrangement==="sector"?me(e,t,n,i):pe(e,t);for(const h of o)this.play(h,s,this.layers[h.layer],0)}}class Pe{context=null;mixer=null;settings;arrangement;next=0;index=0;stage=0;playing=!1;releaseUntil=0;constructor(e="lab"){this.arrangement=e,this.settings={...e==="sector"?te:se}}measure(){return{state:this.context?.state??"locked",rms:this.mixer?.signal()??0,sampleRate:this.context?.sampleRate??null}}async unlock(){this.context||(this.context=new AudioContext,this.mixer=new ne(this.context,this.settings,this.arrangement)),await this.resume()}async resume(){!this.context||this.playing||(await this.context.resume(),this.playing=this.context.state==="running",this.next=Math.max(this.next,this.context.currentTime+.035))}pause(){this.playing=!1,this.context?.state==="running"&&this.context.suspend()}resetExpression(){this.releaseUntil=0}volume(e,s){this.settings[e]=s,this.mixer?.volume(e,s)}audition(e){this.playing&&this.context&&this.mixer&&(this.mixer.playCue(e,this.context.currentTime+.008),e==="RESONANCE"&&(this.releaseUntil=this.context.currentTime+2.4))}consume(e,s){if(!(!this.playing||!this.context||!this.mixer))for(const t of e){if(t.type==="VOLLEY"||t.type==="HIT"&&t.target==="enemy")continue;const n=t.type==="SWITCH"?t.polarity?"SWITCH_B":"SWITCH_A":t.type==="DEATH"&&t.target==="player"?"DEFEAT":t.type,i=("x"in t?t.x:s.player.x)/U;this.mixer.playCue(n,this.context.currentTime+.008,i/$.width*2-1),(n==="RESONANCE"||n==="UPGRADE")&&(this.releaseUntil=this.context.currentTime+2.4)}}update(e,s,t=0,n=0){if(!this.playing||!this.context||!this.mixer)return;const i=this.context.currentTime;for(this.mixer.setMood(e!=="aftermath"&&i<this.releaseUntil?"release":e),t!==this.stage&&(this.stage=t,this.index=0,this.next=Math.max(this.next,i+.28)),this.next<i-.15&&(this.next=i+.02);this.next<i+.095;)this.mixer.score(this.index++,this.next,s,t,n),this.next+=this.arrangement==="sector"?V(t,n):H}}const O=[{mood:"drift",times:[[1.1,"SWITCH_A",-.45],[3.6,"ABSORB",.42]]},{mood:"pursuit",times:[[.65,"SWITCH_B",.35],[1.35,"SHOT",-.33],[2,"GRAZE",.53],[3.12,"COUNTER",-.3]]},{mood:"critical",times:[[.64,"TELEGRAPH",0],[1.29,"HIT",-.28],[3.8,"RESONANCE_READY",.23]]},{mood:"release",times:[[.22,"RESONANCE",0],[3.24,"UPGRADE",.2]]},{mood:"aftermath",times:[[.4,"DEFEAT",-.14]]}],P=48e3,I=4.8;async function Be(m=!1,e="lab"){const s=Math.round(P*I*O.length),t=new OfflineAudioContext(2,s,P),n=e==="sector"?te:se,i=new ne(t,{...n,master:m?0:n.master},e);let o=0,h=0;for(const[f,{mood:x,times:w}]of O.entries()){const A=f*I,_=A+I;i.setMood(x,A);let C=0;const F=[0,1,2,2,0][f],W=f===2?2:0;for(e==="sector"&&f!==3&&(o=0);h<_-1e-6||C<w.length;){const k=w[C],K=k?A+k[0]:1/0;h<K&&h<_-1e-6?(i.score(o++,h,f===1||f===2?1:0,F,W),h+=e==="sector"?V(F,W):H):k&&(i.playCue(k[1],K,k[2]),C++)}}const r=await t.startRendering(),a=r.getChannelData(0),c=r.getChannelData(1);let u=0,l=0,p=0,d=0;const v=O.map(()=>0);for(let f=0;f<s;f++){u=Math.max(u,Math.abs(a[f]),Math.abs(c[f])),d+=+(Math.abs(a[f])>=1)+ +(Math.abs(c[f])>=1);const x=(a[f]**2+c[f]**2)/2;l+=x,p+=(a[f]-c[f])**2,v[Math.floor(f/(P*I))]+=x}return{data:r,peak:u,rms:Math.sqrt(l/s),clipped:d,stereoRms:Math.sqrt(p/s),sections:O.map(({mood:f},x)=>({mood:f,rms:Math.sqrt(v[x]/(P*I))}))}}function Ne(m){const{length:e,sampleRate:s,numberOfChannels:t}=m,n=t*2,i=new ArrayBuffer(44+e*n),o=new DataView(i),h=(r,a)=>{for(let c=0;c<a.length;c++)o.setUint8(r+c,a.charCodeAt(c))};h(0,"RIFF"),o.setUint32(4,i.byteLength-8,!0),h(8,"WAVE"),h(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,t,!0),o.setUint32(24,s,!0),o.setUint32(28,s*n,!0),o.setUint16(32,n,!0),o.setUint16(34,16,!0),h(36,"data"),o.setUint32(40,e*n,!0);for(let r=0;r<t;r++){const a=m.getChannelData(r);for(let c=0;c<e;c++)o.setInt16(44+c*n+r*2,Math.round(Math.max(-1,Math.min(1,a[c]))*32767),!0)}return new Blob([i],{type:"audio/wav"})}const xe=["starfield","shield","resonance","shockwave","beam","trail","dissolve","bloom"],L={low:{index:0,particles:90,trail:6,bloom:0,distortion:!1,maxDpr:1},medium:{index:1,particles:320,trail:14,bloom:.25,distortion:!0,maxDpr:1.5},high:{index:2,particles:720,trail:24,bloom:.5,distortion:!0,maxDpr:2}},ge=[[0,0],[2e3,2e3],[5e3,1e4],[1e4,2e4]],Le={left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",fire:"Space",switch:"KeyK",counter:"KeyL"};function Ge(m,e,s){if(!/^(?:Key[A-Z]|Space|Digit[4-9]|Arrow(?:Left|Right|Up|Down))$/.test(s))return null;const t={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"};return t[s]&&t[s]!==e||Object.entries(m).some(([n,i])=>n!==e&&i===s)?null:{...m,[e]:s}}class qe{rng;cursor=0;lastTick=-1;particles=Array.from({length:720},()=>({x:0,y:0,vx:0,vy:0,start:-100,life:0,color:0,size:0,inward:!1}));trail=[];shield=null;wave=null;burst=null;beam=null;ghost=null;message="";constructor(e){this.rng=new J(e,"visual")}sample(e){this.lastTick!==e.combatTick&&(this.lastTick=e.combatTick,this.trail.push({x:e.player.x/U,y:e.player.y/U,time:e.combatTick/z}),this.trail.length>24&&this.trail.shift())}consume(e,s,t){for(const n of e){const i={x:("x"in n?n.x:s.player.x)/U,y:("y"in n?n.y:s.player.y)/U,time:n.combatTick/z,polarity:"polarity"in n?n.polarity:s.player.polarity};switch(n.type){case"SHOT":this.beam=i;break;case"SWITCH":this.shield=i,this.message="极性切换",this.scatter(i,16,t);break;case"ABSORB":this.shield=i,this.message="同色吸收",this.scatter(i,18,t,!0);break;case"GRAZE":this.message="擦弹",this.scatter(i,9,t);break;case"RESONANCE_READY":this.shield=i,this.message="共振就绪";break;case"COUNTER":this.wave=i,this.message="能量反击",this.scatter(i,44,t);break;case"RESONANCE":this.burst=i,this.wave=i,this.message="双极共振",this.scatter(i,66,t);break;case"HIT":n.target==="player"&&(this.shield=i,this.message="异色弹命中",this.scatter(i,14,t));break;case"DEATH":n.target==="enemy"&&(this.ghost=i,this.scatter(i,39,t));break;case"UPGRADE":this.message="强化已生效",this.scatter(i,18,t);break;case"COUNTER_DENIED":this.message="能量不足";break}}}scatter(e,s,t,n=!1){const i=Math.min(t,this.particles.length);for(let o=0;o<Math.min(s,i);o++){const h=this.rng.integer(0,1023)/1024*Math.PI*2,r=this.rng.integer(44,210),a=this.particles[this.cursor++%i];a.x=e.x,a.y=e.y,a.vx=Math.cos(h)*r,a.vy=Math.sin(h)*r,a.color=e.polarity?16750704:5556991,a.start=e.time,a.size=this.rng.integer(1,3),a.life=n?.22:this.rng.integer(15,42)/100,a.inward=n}}}const be=`#version 300 es
precision highp float;
`,Ee=`
uniform vec2 uField;
uniform vec4 uRect;
uniform float uAngle;
out vec2 vUv;
const vec2 corners[6] = vec2[6](vec2(0,0),vec2(0,1),vec2(1,0),vec2(1,0),vec2(0,1),vec2(1,1));
void main() {
    vUv=corners[gl_VertexID];
    vec2 local=(vUv-.5)*uRect.zw;
    vec2 xy=uRect.xy+mat2(cos(uAngle),sin(uAngle),-sin(uAngle),cos(uAngle))*local;
    gl_Position=vec4(xy/uField*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`;class ae{program;uniforms=new Map;constructor(e,s,t,n=Ee){const i=e;this.gl=i;const o=i.createProgram();if(!o)throw new Error("WebGL2 无法分配程序");this.program=o;for(const[h,r]of[[i.VERTEX_SHADER,n],[i.FRAGMENT_SHADER,t]]){const a=i.createShader(h);if(!a)throw new Error("WebGL2 无法分配着色器");if(i.shaderSource(a,be+r),i.compileShader(a),!i.getShaderParameter(a,i.COMPILE_STATUS))throw new Error(`${s}: ${i.getShaderInfoLog(a)}`);i.attachShader(o,a),i.deleteShader(a)}if(i.linkProgram(o),!i.getProgramParameter(o,i.LINK_STATUS))throw new Error(`${s}: ${i.getProgramInfoLog(o)}`)}gl;use(){this.gl.useProgram(this.program)}location(e){return this.uniforms.has(e)||this.uniforms.set(e,this.gl.getUniformLocation(this.program,e)),this.uniforms.get(e)}float(e,s){this.gl.uniform1f(this.location(e),s)}vec2(e,s,t){this.gl.uniform2f(this.location(e),s,t)}rect(e,s,t,n){this.gl.uniform4f(this.location("uRect"),e,s,t,n)}texture(e){this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,e),this.gl.uniform1i(this.location("uTexture"),0)}}class B{texture;framebuffer;width;height;constructor(e,s,t){this.width=Math.max(1,s),this.height=Math.max(1,t);const n=e.createTexture(),i=e.createFramebuffer();if(!n||!i)throw new Error("WebGL2 无法分配渲染缓冲");if(this.texture=n,this.framebuffer=i,e.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,this.width,this.height),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("渲染缓冲不完整")}destroy(e){e.deleteTexture(this.texture),e.deleteFramebuffer(this.framebuffer)}}const Te=`
uniform vec2 uField;
uniform float uTime;
layout(location=0) in vec4 aRect;
layout(location=1) in vec4 aColor;
layout(location=2) in vec4 aMotion;
out vec2 vLocal;
out vec4 vColor;
flat out float vKind;
const vec2 corners[6] = vec2[6](vec2(-1,-1),vec2(-1,1),vec2(1,-1),vec2(1,-1),vec2(-1,1),vec2(1,1));
void main() {
    vLocal=corners[gl_VertexID];
    vColor=aColor;
    vKind=aMotion.x;
    vec2 xy=aRect.xy;
    if (aMotion.z != 0. || aMotion.w != 0.) xy=mod(xy+uTime*aMotion.zw+uField,uField);
    float c=cos(aMotion.y), s=sin(aMotion.y);
    xy+=mat2(c,s,-s,c)*vLocal*aRect.zw;
    gl_Position=vec4(xy/uField*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`,we=`
in vec2 vLocal;
in vec4 vColor;
flat in float vKind;
out vec4 frag;
void main() {
    vec2 p=abs(vLocal);
    float d=length(vLocal);
    if (vKind==1.) d=p.x+p.y;
    if (vKind==2.) d=max(p.x,p.y);
    if (vKind==3.) d=max(p.y, p.x*.87+p.y*.5);
    if (vKind==4.) d=abs(d-.80)*5.;
    if (vKind==5.) d=max(max(-vLocal.y, vLocal.y*.55+p.x*1.14), vLocal.y*.87-p.x*.58);
    if (vKind==6.) d=max(p.x,p.y)+min(p.x,p.y)*1.85;
    if (vKind>=7.) {
        float rim=smoothstep(.69,.82,d);
        float mark=vKind==7. ? d : p.x+p.y;
        float light=1.-smoothstep(.44,.63,mark);
        float alpha=(1.-smoothstep(.91,1.,d))*vColor.a;
        vec3 tint=mix(vColor.rgb*.54,vColor.rgb,max(rim,light));
        frag=vec4(mix(tint,vec3(1.),light*.47)*alpha,alpha);
        return;
    }
    float alpha=(1.-smoothstep(.91,1.,d))*vColor.a;
    float core=(1.-smoothstep(.32,.75,d))*float(vKind<2.)*.40;
    frag=vec4(mix(vColor.rgb,vec3(.94,.98,1.),core)*alpha,alpha);
}`;function Ae(m){return new ae(m,"geometry",we,Te)}class N{data;buffer;vao;gl;count=0;constructor(e,s){this.gl=e,this.data=new Float32Array(s*12);const t=e.createBuffer(),n=e.createVertexArray();if(!t||!n)throw new Error("WebGL2 无法分配实例缓冲");this.buffer=t,this.vao=n,e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW);for(let i=0;i<3;i++)e.enableVertexAttribArray(i),e.vertexAttribPointer(i,4,e.FLOAT,!1,48,i*16),e.vertexAttribDivisor(i,1);e.bindVertexArray(null)}reset(){this.count=0}push(e,s,t,n,i,o,h,r=0,a=0,c=0){const u=this.count*12;if(u>=this.data.length)throw new Error("实例超过渲染容量");const l=this.data;l[u]=e,l[u+1]=s,l[u+2]=t,l[u+3]=n,l[u+4]=(i>>>16)/255,l[u+5]=(i>>>8&255)/255,l[u+6]=(i&255)/255,l[u+7]=o,l[u+8]=h,l[u+9]=r,l[u+10]=a,l[u+11]=c,this.count++}upload(){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.buffer),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,this.data,0,this.count*12)}draw(){return this.count?(this.gl.bindVertexArray(this.vao),this.gl.drawArraysInstanced(this.gl.TRIANGLES,0,6,this.count),this.gl.bindVertexArray(null),!0):!1}}const Re=`in vec2 vUv;
out vec4 frag;
uniform float uIntensity, uTime, uPolarity, uOverlay;
void main() {
    float d = abs(vUv.y*2.-1.);
    float cap = smoothstep(0.,.12,vUv.x)*(1.-smoothstep(.86,1.,vUv.x));
    float ripple = .8+.2*sin(vUv.x*56.-uTime*30.);
    float core = (1.-smoothstep(.14,.23,d))*cap;
    float halo = exp(-d*8.)*cap*ripple;
    vec3 tint = mix(vec3(.25,.74,1.),vec3(1.,.53,.32),uPolarity);
    vec3 c = (tint*halo*.62+vec3(.86,.95,1.)*core*.8)*uIntensity*(1.-uOverlay*.78);
    frag = vec4(c,clamp(max(c.r,max(c.g,c.b)),0.,.9));
}
`,Me=`in vec2 vUv;
out vec4 frag;
uniform sampler2D uTexture;
uniform vec2 uResolution;
uniform float uStage, uIntensity;
void main() {
    vec2 uv=vec2(vUv.x,1.-vUv.y);
    vec3 c=texture(uTexture,uv).rgb;
    if (uStage < .5) {
        c *= smoothstep(.21,.66,max(c.r,max(c.g,c.b)));
    } else if (uStage < 2.5) {
        vec2 d=(uStage < 1.5 ? vec2(1.,0.) : vec2(0.,1.))/uResolution;
        c = c*.227027;
        c += (texture(uTexture,uv+d*1.384615).rgb+texture(uTexture,uv-d*1.384615).rgb)*.316216;
        c += (texture(uTexture,uv+d*3.230769).rgb+texture(uTexture,uv-d*3.230769).rgb)*.070270;
    } else c=min(c*uIntensity,vec3(.25,.27,.32));
    frag=vec4(c,1.);
}
`,Se=`in vec2 vUv;
out vec4 frag;
uniform float uAge,uSeed,uIntensity;
float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx)*.1031);
    q += dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
}
void main() {
    vec2 p = abs(vUv*2.-1.);
    float hull = 1.-smoothstep(.72,.75,max(p.y*1.18,p.x+p.y*.54));
    float grain = hash(floor(vUv*42.)+uSeed)*.64+hash(floor(vUv*14.)+uSeed)*.23+.10*vUv.y;
    float cut = clamp(uAge/.43,0.,1.);
    float alpha = smoothstep(cut-.024,cut+.024,grain)*hull*clamp(uIntensity,0.,1.);
    float edge = (1.-smoothstep(.018,.105,abs(grain-cut)))*hull*alpha;
    vec3 color = vec3(.33,.47,.62)*alpha + vec3(.91,.57,.33)*edge*.72;
    frag = vec4(color,alpha);
}
`,Ue=`in vec2 vUv;
out vec4 frag;
uniform float uTime, uIntensity, uAge, uSeed;
void main() {
    vec2 p = vUv * 2. - 1.;
    float a = atan(p.y,p.x), d = length(p);
    float phase = min(uAge / .72,1.);
    float envelope = (1.-phase) * uIntensity;
    float noise = .015 * sin(a*13. + uTime*6. + uSeed);
    float r = .13 + phase*.79;
    float l = exp(-abs(d-r-noise)*64.);
    float k = exp(-abs(d-r+.065+noise)*48.);
    float waves = (.5+.5*sin(d*98.-a*7.-uTime*24.)) * exp(-abs(d-r)*16.);
    float center = exp(-d*d*620.)*(1.-smoothstep(0.,.28,phase));
    vec3 blue = vec3(.20,.68,1.), amber = vec3(1.,.49,.28), violet = vec3(.76,.52,1.);
    vec3 c = (blue*l*.56 + amber*k*.51 + violet*waves*.28 + vec3(.82,.67,1.)*center*.48)*envelope;
    frag = vec4(c,min(.86,max(c.r,max(c.g,c.b))));
}
`,Ce=`in vec2 vUv;
out vec4 frag;
uniform float uTime, uIntensity, uPolarity, uAge;
void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float d = length(p), angle = atan(p.y,p.x);
    float r = .60 + max(0., .17 - uAge) * .55;
    float rim = exp(-abs(d-r)*76.);
    float dash = uPolarity < .5 ? 1. : smoothstep(-.25,.18,cos(angle * 10.));
    float hex = abs(fract((p.x + p.y*.577) * 10.) - .5);
    float pattern = (1.0-smoothstep(.015,.07,hex)) * (.045+.02 * sin(uTime*2.));
    float alpha = (rim * dash * .71 + exp(-abs(d-r)*17.)*.11 +
        pattern * smoothstep(.18,.53,d) * (1.-smoothstep(.5,.61,d))) * uIntensity;
    vec3 tint = mix(vec3(.33,.79,1.),vec3(1.,.596,.44),uPolarity);
    frag = vec4(tint * alpha, alpha);
}
`,Fe=`in vec2 vUv;
out vec4 frag;
uniform sampler2D uTexture;
uniform vec2 uCenter, uField;
uniform float uIntensity, uAge, uOverlay;
void main() {
    vec2 delta = (vUv-uCenter)*uField;
    float d = length(delta);
    float life = clamp(uAge/.47,0.,1.);
    float radius = 15. + 270. * life;
    float band = exp(-abs(d-radius)*.082) * (1.-life) * uIntensity;
    vec2 shift = delta / max(d,1.) * sin((d-radius)*.24) * band * 13. / uField;
    vec2 uv = clamp(vUv + shift*(1.-uOverlay),vec2(.001),vec2(.999));
    vec3 c = texture(uTexture,vec2(uv.x,1.-uv.y)).rgb;
    frag = vec4(c + vec3(.035,.075,.10)*band, 1.);
}
`,ke=`in vec2 vUv;
out vec4 frag;
uniform float uTime, uIntensity, uSeed, uQuality, uBiome;

float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * .1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
               mix(hash(i + vec2(0,1)), hash(i + vec2(1)), f.x), f.y);
}
float stars(vec2 p, float scale, float speed) {
    vec2 uv = p * scale + vec2(uSeed * .03, uTime * speed);
    vec2 tile = floor(uv);
    float a = hash(tile);
    vec2 location = .12 + .75 * vec2(hash(tile + 7.0), hash(tile + 13.0));
    return (1.0 - smoothstep(.018, .10, length(fract(uv) - location))) * step(.935, a) * a;
}
void main() {
    vec2 p = vUv;
    vec2 d = p - vec2(.53,.43);
    float halo = exp(-dot(d * vec2(1.12,1.7), d * vec2(1.12,1.7)) * 5.5);
    float cloud = noise(p * 5.0 + uSeed * .042) * .65;
    if (uQuality > .0) cloud += noise(p * 11.0 + vec2(uTime * .04, 6.0)) * .25;
    float band = 1.0 - smoothstep(.001, .003, abs(length(d * vec2(1.0,1.36)) - .45));
    float dust = stars(p, 60., .34) + stars(p, 105., .18) * .48;
    if (uQuality > 1.) dust += stars(p + .31, 143., .09) * .36;
    vec3 c = vec3(.023,.037,.066) + vec3(.049,.079,.114) * halo * (.58 + cloud);
    c += band * vec3(.020,.028,.039) + dust * vec3(.21,.32,.42) * uIntensity;
    if (uBiome > .5 && uBiome < 1.5) {
        float plates = smoothstep(.965,.992,fract((p.x+p.y*.31)*11.0));
        float seams = smoothstep(.987,.999,fract(p.y*8.));
        c = vec3(.035,.024,.028) + vec3(.12,.059,.036)*halo*(.68+cloud);
        c += (plates*.3+seams*.28+band*.26)*vec3(.16,.085,.041) + dust*vec3(.29,.25,.24);
    } else if (uBiome > 1.5 && uBiome < 2.5) {
        float ribbon = exp(-abs(p.y-.33-.15*sin(p.x*4.+uTime*.032))*18.);
        float echo = exp(-abs(p.y-.56-.10*cos(p.x*5.3-uTime*.03))*23.);
        c = vec3(.017,.036,.049) + vec3(.033,.09,.094)*ribbon*(.45+cloud);
        c += vec3(.047,.042,.095)*echo*(.7+cloud)+dust*vec3(.19,.29,.34);
    } else if (uBiome > 2.5) {
        float crack = exp(-abs(p.x-.48-.15*sin(p.y*6.7))*30.);
        float shards = smoothstep(.975,.995,fract((p.x*.7-p.y)*13.0));
        c = vec3(.034,.023,.056) + vec3(.101,.052,.143)*crack*(.55+cloud);
        c += shards*vec3(.041,.033,.064) + dust*vec3(.26,.22,.39);
    }
    frag = vec4(c, 1.);
}
`,De=`in vec2 vUv;
out vec4 frag;
uniform float uIntensity, uPolarity, uTime;
void main() {
    float d = abs(vUv.y*2.-1.);
    float alpha = exp(-d*d*8.) * (.50+.50*vUv.x) * uIntensity;
    float threads = .8 + .2*cos(d*22.+vUv.x*5.-uTime*8.);
    vec3 c = mix(vec3(.22,.62,.95),vec3(1.,.46,.26),uPolarity)*threads*alpha;
    frag = vec4(c,alpha*.83);
}
`,Ie={beam:Re,bloom:Me,dissolve:Se,resonance:Ue,shield:Ce,shockwave:Fe,starfield:ke,trail:De},{width:E,height:T,playerRadius:_e}=$,b=U,M=[5556991,16750704],G=[E/2,T/2,E,T];class He{gl;canvas;programs;drawCalls=0;geometry;icons;particles;fixtureBolts;fixtureParticles;scene=null;glow=null;fixtureTier=-1;frame=null;constructor(e){this.canvas=e;const s=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1});if(!s)throw new Error("当前浏览器无法建立 WebGL2 上下文。");this.gl=s,this.programs=new Map(xe.map(t=>[t,new ae(s,t,Ie[t])])),this.geometry=Ae(s),this.icons=new N(s,768),this.particles=new N(s,721),this.fixtureBolts=new N(s,1e4),this.fixtureParticles=new N(s,2e4),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.clearColor(0,0,0,0)}resize(e,s){const t=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);this.canvas.width=Math.min(t,Math.max(2,Math.round(e))),this.canvas.height=Math.min(t,Math.max(2,Math.round(s))),this.scene?.destroy(this.gl),this.scene=null,this.dropGlow()}dropGlow(){for(const e of this.glow??[])e.destroy(this.gl);this.glow=null}bind(e,s=!1){const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e?.framebuffer??null);const n=e?.width??this.canvas.width,i=e?.height??this.canvas.height;s&&t.clear(t.COLOR_BUFFER_BIT);const o=Math.min(n/E,i/T);t.viewport(Math.floor((n-E*o)/2),Math.floor((i-T*o)/2),Math.floor(E*o),Math.floor(T*o))}quad(e,s,t){const n=this.programs.get(e.name),i=this.frame;n.use(),n.rect(...e.rect),n.vec2("uField",E,T),n.float("uAngle",e.angle??0),n.float("uAge",e.age??0),n.float("uTime",i.reduced?0:i.time),n.float("uIntensity",e.power),n.float("uPolarity",e.polarity??i.polarity),n.float("uSeed",i.seed%1021),n.float("uQuality",L[i.quality].index);const o=i.view?.voyage?.biome;n.float("uBiome",o==="foundry"?1:o==="aurora"?2:o==="rift"?3:0),s&&n.texture(s),t?.(n),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.drawCalls++}loadFixture(e){if(e===this.fixtureTier)return;this.fixtureTier=e;const[s,t]=ge[e],n=new J(4621,"visual");for(const[i,o,h]of[[this.fixtureParticles,t,!1],[this.fixtureBolts,s,!0]]){i.reset();for(let r=0;r<o;r++){const a=n.integer(0,E-1),c=n.integer(0,T-1),u=h?4:1.35;i.push(a,c,u,u,M[r%2],h?.9:.28,h?r%2:0,0,n.integer(-16,16),n.integer(8,55))}i.upload()}}drawBatch(e,s=!1){this.geometry.use(),this.geometry.vec2("uField",E,T),this.geometry.float("uTime",s&&!this.frame.reduced?this.frame.time%100:0),e.draw()&&this.drawCalls++}segment(e,s,t,n,i,o,h){return{name:e,rect:[(s+n)/2,(t+i)/2,Math.max(1,Math.hypot(n-s,i-t)),o],angle:Math.atan2(i-t,n-s),power:h}}visualQuads(e){const s=[],{view:t,effect:n,time:i,feedback:o,intensity:h,reduced:r}=e,a=i%1.65,c=(u,l,p,d,v)=>{if(!l)return;const f=i-l.time;f<0||f>=d||s.push({name:u,rect:[l.x,l.y,p,p],polarity:l.polarity,age:f,power:v*h*(r?.58:1)})};if(n==="battle"&&t&&o){const u=t.player.x/b,l=t.player.y/b,p=t.player.polarity,d=o.trail.slice(-L[e.quality].trail);if(!r)for(let x=1;x<d.length;x++){const w=d[x-1],A=d[x];(w.x!==A.x||w.y!==A.y)&&s.push(this.segment("trail",w.x,w.y+13,A.x,A.y+13,6+17*x/d.length,.28*h*x/d.length))}const v=t.voyage?.guard,f=v!==void 0||t.sector?.bossPhase===2&&t.voyage?.protection===void 0;if(t.enemy&&f&&!r&&s.push({name:"shield",rect:[t.enemy.x/b,t.enemy.y/b,420,420],polarity:v??1,age:1,power:.26*h}),(t.invulnerable||t.resonanceTicks||o.shield&&i-o.shield.time<.2)&&s.push({name:"shield",rect:[u,l,112,112],polarity:p,age:o.shield?i-o.shield.time:1,power:h*(r?.44:.8)}),o.beam&&i-o.beam.time<.085){const x=o.beam;s.push(this.segment("beam",x.x,x.y-12,x.x,x.y-49,18,.6*h))}return c("resonance",o.burst,740,.72,.95),c("dissolve",o.ghost,94,.43,.9),s}if(n==="shield"&&s.push({name:n,rect:[500,385,384,384],age:a,power:h}),n==="resonance"&&s.push({name:n,rect:[500,385,690,690],age:Math.min(.7,a*.47),power:h}),n==="dissolve"&&s.push({name:n,rect:[500,360,340,340],age:a*.26,power:h}),n==="beam"&&s.push(this.segment("beam",180,440,823,278,110,h*(a<.58?.2:.94))),n==="trail")for(let u=0;u<15;u++){const l=190+40*u,p=410+Math.sin(u*.34+i*1.3)*73;s.push(this.segment("trail",l,p,l+40,410+Math.sin((u+1)*.34+i*1.3)*73,24+u*2,h*(u+1)/16*(r?.45:.92)))}return n==="bloom"&&(s.push({name:"shield",rect:[380,375,240,240],polarity:0,power:h}),s.push({name:"shield",rect:[620,375,240,240],polarity:1,power:h}),s.push({name:"resonance",rect:[500,375,420,420],age:.24,power:h*.75})),s}composite(e,s,t){const n=this.gl;if(s===0||!e.length)return;const i=Math.max(2,Math.round(E*s)),o=Math.max(2,Math.round(T*s));this.glow&&this.glow[0].width!==i&&this.dropGlow(),this.glow??=[new B(n,i,o),new B(n,i,o),new B(n,i,o)];const[h,r,a]=this.glow;this.bind(h,!0);for(const u of e)this.quad(u);const c=(u,l,p)=>{this.bind(l,l!==null),this.quad({name:"bloom",rect:G,power:t},p.texture,d=>{d.float("uStage",u),d.vec2("uResolution",p.width,p.height)})};c(0,r,h),c(1,a,r),c(2,r,a),n.blendFunc(n.ONE,n.ONE),c(3,null,r),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA)}world(e){const s=e.view,t=this.icons;if(t.reset(),s){if(s.warning)for(const r of s.warning.paths){const a=r.x/b,c=r.y/b,u=r.vx*140/b,l=r.vy*140/b;t.push(a+u/2,c+l/2,Math.hypot(u,l)/2,.72,M[r.polarity],.42,2,Math.atan2(l,u)),t.push(a,c,3,3,M[r.polarity],.85,r.polarity)}s.voyage?.biome==="foundry"&&(t.push(500,540,59,1.1,14857332,.37,2),t.push(442,622,1,83,14857332,.26,2),t.push(558,622,1,83,14857332,.26,2));for(const r of s.enemies??(s.enemy?[s.enemy]:[])){const a=r.x/b,c=r.y/b,u=11454167,l=3691885,p=16750704,d=!!s.sector?.bossPhase,v=(r.radius??24*b)/b;if(r.kind==="diadem"){const f=s.sector?.bossPhase===2;t.push(a,c,90,62,5198203,1,1),t.push(a,c,65,49,12771064,1,1),t.push(a,c,52,52,1519939,1,4),t.push(a-57,c,21,24,11376110,1,1),t.push(a+57,c,21,24,8440524,1,1),t.push(a,c,f?35:21,f?35:21,f?16750704:5556991,1,4)}else if(r.kind==="parallax"){const f=s.sector?.bossPhase===2;t.push(a-59,c,47,57,12825050,1,5,-.94),t.push(a+59,c,47,57,12825050,1,5,.94),t.push(a,c,68,37,3621733,1,3),t.push(a,c,f?31:22,f?31:22,14466559,1,1),t.push(a-55,c+18,11,9,5556991,1,0),t.push(a+55,c+18,11,9,p,1,1)}else if(d){const f=s.sector?.bossPhase===2;t.push(a,c,112,71,l,1,3),t.push(a,c,95,58,u,1,3),t.push(a,c,77,42,1319221,1,3),t.push(a,c,36,36,f?14268671:5556991,1,4),t.push(a-62,c+(f?19:0),19,15,5556991,1,0),t.push(a+62,c+(f?19:0),19,15,p,1,1),t.push(a,c,12,12,f?p:5556991,1,f?1:0)}else if(r.kind==="kite"){for(const f of[-1,1])t.push(a+f*18,c-4,11,27,9358534,1,1,f*.62),t.push(a+f*12,c,6,17,2643303,1,1,f*.62);t.push(a,c+5,10,19,u,1,1),t.push(a,c+6,5,8,p,1,1)}else if(r.kind==="halo"){t.push(a,c,36,27,14138876,1,4),t.push(a,c,15,20,8678055,1,3),t.push(a,c,8,8,16766372,1,0);for(const f of[-1,1])t.push(a+f*30,c,7,14,u,1,1)}else r.kind==="scissor"||r.kind==="skate"||r.kind==="tessera"?(t.push(a-25,c,18,27,u,1,5,-.75),t.push(a+25,c,18,27,u,1,5,.75),t.push(a,c,26,22,r.kind==="tessera"?7825561:l,1,3),t.push(a,c+4,11,8,p,1,1)):r.kind==="prism"||r.kind==="shard"||r.kind==="mirror"?(t.push(a-23,c-7,13,32,u,1,3,-.22),t.push(a+23,c-7,13,32,u,1,3,.22),t.push(a,c+8,29,19,r.kind==="mirror"?5601685:l,1,3),t.push(a,c+9,13,10,p,1,1)):(t.push(a,c,38,26,r.kind?u:2308430,1,3),t.push(a,c,25,10,r.kind?l:5995926,1,3),t.push(a,c-2,12,3,p,1,2));d||t.push(a-19+19*r.hp/r.maxHp,c-v-12,19*r.hp/r.maxHp,1.7,p,1,2)}const n=s.player.x/b,i=s.player.y/b,o=M[s.player.polarity];t.push(n,i,26,27,11979482,1,5,s.sector?Math.PI:0),t.push(n,i-4,11,17,2638677,1,5,s.sector?Math.PI:0);const h=_e/.8;t.push(n,i,h,h,o,1,4),t.push(n,i,2,2,16777215,1,0);for(const r of s.friendly)t.push(r.x/b,r.y/b,2,6,10931690,1,2);for(const r of s.hostile){const a=r.x/b,c=r.y/b,u=r.radius/b,l=M[r.polarity],p=Math.atan2(r.vy,r.vx);switch(r.silhouette){case"dart":t.push(a-1.2*u*Math.cos(p),c-1.2*u*Math.sin(p),2.5*u,1.12*u,l,.68,1,p);break;case"lens":t.push(a,c,1.12*u,1.86*u,l,.58,3,p);break;case"halo":t.push(a,c,1.92*u,1.92*u,l,.72,4);break;case"star":t.push(a,c,1.88*u,1.88*u,l,.72,6,p);break}t.push(a,c,u,u,l,1,7+r.polarity)}}else if(e.effect==="silhouettes"){const n=e.reduced?.6:.55+.25*Math.sin(e.time*2),i=11454167,o=4810107,h=1056301;t.push(130,430,58,64,i,1,5),t.push(130,421,22,31,o,1,5),t.push(130,430,12,12,M[e.polarity],1,4),t.push(310,430,62,36,i,1,3),t.push(310,430,44,18,o,1,3),t.push(310,430,16,3,16750704,n,2),t.push(443,425,25,44,i,1,5,-.75),t.push(517,425,25,44,i,1,5,.75),t.push(480,430,29,45,o,1,3),t.push(480,439,14,8,16750704,n,1),t.push(617,417,16,52,i,1,3,-.22),t.push(683,417,16,52,i,1,3,.22),t.push(650,449,40,25,o,1,3),t.push(650,443,16,9,16750704,n,1),t.push(854,425,97,69,o,1,3),t.push(854,425,77,53,i,1,3),t.push(854,425,65,44,h,1,3),t.push(854,425,26,26,14268671,n,4),t.push(806,424,12,12,5556991,n,0),t.push(902,424,12,12,16750704,n,1)}else(e.effect==="shield"||e.effect==="shockwave")&&(t.push(500,e.effect==="shield"?385:405,48,48,11454167,1,5),t.push(500,e.effect==="shield"?385:405,12,12,M[e.polarity],1,4));t.upload(),this.drawBatch(t)}draw(e){this.frame=e,this.drawCalls=0;const s=L[e.quality],{reduced:t,time:n,effect:i}=e;this.loadFixture(e.density);const o=i==="shockwave",h=e.feedback?.wave,r=o?n%1.3*.37:h?n-h.time:1,a=r<.47&&r>=0,c={name:"starfield",rect:G,power:t?.6:1};if(a&&s.distortion&&!t){const l=Math.round(Math.min(this.canvas.width,this.canvas.height*E/T));this.scene??=new B(this.gl,l,Math.round(l*T/E)),this.bind(this.scene,!0),this.quad(c),this.bind(null,!0),this.quad({name:"shockwave",rect:G,power:e.intensity,age:r},this.scene.texture,p=>{p.vec2("uCenter",o?.5:h.x/E,o?.54:h.y/T),p.float("uOverlay",0)})}else this.bind(null,!0),this.quad(c);const u=this.visualQuads(e);for(const l of u)this.quad(l);if(this.composite(u,t?0:s.bloom,.67*e.intensity),this.drawBatch(this.fixtureParticles,!0),this.particles.reset(),e.feedback)for(const l of e.feedback.particles.slice(0,t?30:s.particles)){const p=n-l.start;if(p<0||p>=l.life)continue;const d=l.inward?l.life-p:p;this.particles.push(l.x+l.vx*d,l.y+l.vy*d,l.size,l.size,l.color,.52*(1-p/l.life),0)}if(a){const l=o?500:h.x,p=o?405:h.y,d=15+270*r/.47;this.particles.push(l,p,d/.8,d/.8,9555437,.35*(1-r/.47),4)}this.particles.upload(),this.drawBatch(this.particles),this.drawBatch(this.fixtureBolts,!0),this.world(e)}}export{Pe as A,Z as B,Le as C,ge as D,xe as E,qe as F,oe as M,L as Q,He as S,se as V,te as a,Ne as e,Be as o,Ge as r};

import{S as M,F as z,R as Q,T as H}from"./index-v8_MzVfw.js";const N=16,L=.15,V=["atmosphere","melody","rhythm","battle","danger"],G=p=>440*2**((p-69)/12),te={drift:["星域漫游",.94,.64,.06,.05,0],pursuit:["交火追逐",.79,.72,.75,.78,.15],critical:["临界压迫",.61,.36,.93,.96,.97],release:["共振释压",.89,.92,.23,.29,.02],aftermath:["余波与失联",.85,.35,0,0,0]},W=[[38,57,60,64,65],[34,57,60,62,65],[41,57,60,64,67],[36,55,60,62,64],[43,58,62,65,69],[34,57,62,65,69],[40,55,58,62,65],[33,55,59,61,64]],se=[[[2,69],[6,72],[11,76],[14,74]],[[1,69],[7,65],[11,67]],[[2,72],[5,76],[11,79],[15,76]],[[0,74],[8,67],[14,72]],[[2,74],[6,77],[10,81],[14,79]],[[1,77],[6,74],[12,69]],[[2,67],[5,70],[9,74],[13,77]],[[0,76],[7,73],[12,69],[15,71]]];function Y(p,e){const s=Math.floor(p/N)%W.length,t=p%N,i=W[s],a=[],o=(c,r,n,h,u,l=0,f=.018,d=0)=>{const v=G(r);a.push({layer:c,from:v,to:v,time:n,gain:h,wave:u,pan:l,attack:f,space:d})};if(t===0){for(const[c,r]of i.entries())o("atmosphere",r,2.78,c?.035:.055,"pad",(c-2)*.24,.48,.36);a.push({layer:"atmosphere",from:950,to:240,time:.95,gain:.032,wave:"noise",pan:.4,attack:.18,space:.3})}for(const[c,r]of se[s])t===c&&(o("melody",r,.47,t%2?.05:.074,e?"triangle":"bell",e?.24:-.21,.013,.28),t<3&&o("melody",r-12,.8,.036,"pad",e?-.28:.28,.096,.36));return(t===0||t===6||t===8||t===14)&&a.push({layer:"rhythm",from:112,to:44,time:.21,gain:.18,wave:"sine",attack:.007}),(t%4===2||t===15)&&a.push({layer:"rhythm",from:6750,to:3100,time:.085,gain:t===15?.036:.063,wave:"noise",pan:.31,space:.12}),(t===4||t===12)&&(a.push({layer:"rhythm",from:1850,to:815,time:.14,gain:.092,wave:"noise",pan:-.08,space:.24}),o("rhythm",49,.09,.054,"triangle")),t%2===0&&o("battle",i[0]+(t===6||t===14?7:0),.19,t%4===0?.16:.1,"triangle",0,.012),t%4===3&&o("battle",i[t===11?3:2],.31,.058,"bell",t<8?-.47:.48,.008,.25),(t===1||t===9)&&(o("danger",i[1]+1,.91,.067,"pad",-.41,.22,.42),o("danger",i[1]+6,.67,.053,"bell",.4,.13,.32)),(t===3||t===11)&&o("danger",i[0]-4,.19,.12,"sine",0,.011),a}function ie(p,e){const s=p%N,t=[];for(const i of Y(p,e))switch(i.layer){case"atmosphere":i.wave!=="noise"&&i.from<405&&t.push({...i,time:3.1,gain:i.gain*.83,attack:.68});break;case"melody":s<11&&i.wave!=="pad"&&t.push({...i,time:.74,gain:i.gain*.74,attack:.021});break;case"rhythm":i.wave==="sine"&&(s===0||s===8)&&t.push({...i,gain:.065});break;case"battle":(s===0||s===6||s===10)&&t.push({...i,gain:.081,wave:"sine",time:.24,attack:.034});break;case"danger":s===1&&i.wave==="pad"&&t.push({...i,gain:.035,time:1.14,attack:.31}),s===11&&t.push({...i,gain:.055,attack:.04});break}return t}const y=(p,e,s,t,i="sine",a={})=>({from:p,to:e,time:s,gain:t,wave:i,...a}),g=(p,e,s,t,i=0)=>y(G(p),G(p),e,s,"bell",{offset:t,pan:i,space:.32,attack:.022}),ae={SHOT:{sounds:[y(1180,355,.084,.068,"triangle"),y(4900,1200,.046,.034,"noise")],minGap:.078,priority:1},ABSORB:{sounds:[y(310,550,.19,.09,"sine"),g(81,.26,.081,.05),g(88,.29,.049,.105,.18)],minGap:.085,priority:3},GRAZE:{sounds:[y(3350,1320,.105,.052,"noise",{space:.12}),g(86,.094,.028,.035)],minGap:.14,priority:2},SWITCH_A:{sounds:[y(390,712,.16,.096,"sine"),g(74,.23,.079,.045,-.15),g(81,.26,.054,.096,.13)],minGap:.1,priority:3},SWITCH_B:{sounds:[y(580,178,.19,.119,"triangle"),y(155,88,.18,.075,"sine",{offset:.047}),y(2250,615,.12,.047,"noise",{space:.19})],minGap:.1,priority:3},COUNTER:{sounds:[y(96,31,.45,.3),y(1120,104,.27,.15,"triangle"),y(3550,220,.34,.12,"noise",{space:.24}),y(143,57,.47,.12,"pad",{offset:.07,attack:.072,space:.28})],minGap:.2,priority:7},RESONANCE_READY:{sounds:[g(74,.34,.115,0,-.29),g(81,.39,.089,.117,.29),g(83,.42,.068,.235)],minGap:.32,priority:5},RESONANCE:{sounds:[y(139,39,.62,.28),y(4200,315,.54,.13,"noise",{space:.35}),y(564,621,.48,.13,"bell",{pan:-.53,space:.49}),y(735,621,.48,.12,"bell",{pan:.53,space:.49}),g(74,.81,.12,.105,-.26),g(81,.68,.097,.172,.27),g(88,.81,.081,.257,.3),g(90,1.03,.074,.33,-.22),y(146.8,146.8,1.4,.13,"pad",{offset:.12,attack:.27,space:.46})],minGap:.3,priority:9},HIT:{sounds:[y(143,47,.29,.24,"triangle"),y(2100,230,.165,.11,"noise"),y(298,107,.24,.049,"bell",{offset:.025})],minGap:.17,priority:6},DEATH:{sounds:[y(148,38,.34,.16),y(1920,116,.31,.11,"noise",{space:.26})],minGap:.1,priority:4},DEFEAT:{sounds:[y(140,39,.88,.2,"sine"),y(980,180,.67,.11,"noise",{space:.35}),g(77,.54,.093,.08),g(76,.68,.061,.39),g(69,1.03,.068,.69)],minGap:.5,priority:10},TELEGRAPH:{sounds:[y(390,458,.12,.065,"sine"),y(458,490,.12,.052,"triangle",{offset:.11})],minGap:.24,priority:2,bus:"ui"},UPGRADE_OFFER:{sounds:[g(69,.32,.08,0),g(76,.43,.064,.104)],minGap:.1,priority:4,bus:"ui"},UPGRADE:{sounds:[g(69,.3,.088,0,-.13),g(74,.41,.073,.077),g(78,.49,.072,.15,.2)],minGap:.1,priority:4,bus:"ui"},COUNTER_DENIED:{sounds:[y(205,132,.13,.095,"triangle")],minGap:.21,priority:2,bus:"ui"}};class ne{voices=[];times=new Map;nextId=0;capacity;constructor(e){this.capacity=e}request(e,s,t,i,a){if((this.times.get(e)??-1/0)+i>s)return null;for(let r=this.voices.length-1;r>=0;r--)this.voices[r].end<=s&&this.voices.splice(r,1);let o;if(this.voices.length>=this.capacity){const r=this.voices.reduce((n,h)=>n.priority<=h.priority?n:h);if(r.priority>=a)return null;this.voices.splice(this.voices.indexOf(r),1),o=r.id}const c=++this.nextId;return this.voices.push({id:c,end:s+t,priority:a}),this.times.set(e,s),{id:c,replaced:o}}}const K=["master","music","ambient","sfx","ui"],Z={master:.79,music:.46,ambient:.29,sfx:.72,ui:.52},$={master:.79,music:.6,ambient:.43,sfx:.7,ui:.5};function j(p){return()=>(p=Math.imul(p,1664525)+1013904223>>>0,p/2147483648-1)}function oe(p){const e=p.createBuffer(2,Math.ceil(p.sampleRate*1.25),p.sampleRate);for(let s=0;s<2;s++){const t=e.getChannelData(s),i=j(94121+s),a=Math.round(p.sampleRate*(s?.023:.031));let o=0;for(let c=a;c<t.length;c++)o=.64*o+.36*i(),t[c]=o*Math.exp(-6*c/t.length)*Math.min(1,(c-a)/160)}return e}function X(p,e){const s=e==="bell"?[0,1,.008,.33,.022,.2,.042,.15,.016,.075]:[0,1,.23,.066,.082,.033,.022,.017,.012];return p.createPeriodicWave(new Float32Array(s.length),new Float32Array(s))}function U(p,e,s,t){typeof p.cancelAndHoldAtTime=="function"?p.cancelAndHoldAtTime(e):p.cancelScheduledValues(e),p.setTargetAtTime(s,e,t)}class J{context;buses;layers;rooms;waves;limiter=new ne(10);sounds=new Map;noise;duck;air;mood=null;arrangement;meter;samples=new Float32Array(1024);constructor(e,s,t="lab"){this.context=e,this.arrangement=t,this.buses=Object.fromEntries(K.map(l=>[l,e.createGain()])),this.duck=e.createGain(),this.air=e.createBiquadFilter(),this.air.type="lowpass",this.buses.ambient.connect(this.air).connect(this.duck);const i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=t==="sector"?2650:19500,this.buses.music.connect(i).connect(this.duck).connect(this.buses.master),this.buses.sfx.connect(this.buses.master),this.buses.ui.connect(this.buses.master);const a=e.createDynamicsCompressor();a.threshold.value=-13,a.knee.value=16,a.ratio.value=4,a.attack.value=.006,a.release.value=.16;const o=e.createWaveShaper(),c=new Float32Array(2049);for(let l=0;l<c.length;l++)c[l]=.96*Math.tanh((l/1024-1)*1.15);o.curve=c,this.meter=e.createAnalyser(),this.meter.fftSize=this.samples.length,this.buses.master.connect(a).connect(o).connect(this.meter).connect(e.destination);const r=oe(e),n=l=>{const f=e.createConvolver();f.buffer=r;const d=e.createBiquadFilter();return d.type="lowpass",d.frequency.value=4850,f.connect(d).connect(this.buses[l]),f};this.rooms={music:n("music"),ambient:n("ambient"),sfx:n("sfx")},this.layers=Object.fromEntries(V.map(l=>{const f=e.createGain();f.gain.value=0;const d=l==="atmosphere"?"ambient":"music",v=e.createGain();return v.gain.value=l==="rhythm"?.09:.27,f.connect(this.buses[d]),f.connect(v).connect(this.rooms[d]),[l,f]})),this.waves={bell:X(e,"bell"),pad:X(e,"pad")};for(const l of K)this.buses[l].gain.value=s[l];this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const h=this.noise.getChannelData(0),u=j(928374);for(let l=0;l<h.length;l++)h[l]=u();this.setMood("drift",0)}volume(e,s){U(this.buses[e].gain,this.context.currentTime,Math.max(0,Math.min(1,s)),.025)}setMood(e,s=this.context.currentTime){if(this.mood===e)return;this.mood=e;const t=te[e],i=e==="critical"||e==="release"?.35:.65;V.forEach((a,o)=>U(this.layers[a].gain,s,t[o+1],i)),U(this.air.frequency,s,e==="critical"?2900:e==="aftermath"?1450:5350,i)}play(e,s,t,i,a){const o=this.context,c=o.createGain(),r=o.createStereoPanner(),n=s+(e.offset??0),h=n+e.time;r.pan.value=Math.max(-1,Math.min(1,i+(e.pan??0))),c.gain.setValueAtTime(1e-4,n);const u=Math.min(e.attack??.014,e.time*.46);c.gain.exponentialRampToValueAtTime(e.gain,n+u);const l=e.wave==="pad"?.77:.38;c.gain.exponentialRampToValueAtTime(e.gain*l,n+e.time*.66),c.gain.exponentialRampToValueAtTime(1e-4,h),c.connect(r).connect(t);let f;a&&e.space&&(f=o.createGain(),f.gain.value=e.space,r.connect(f).connect(this.rooms[a]));let d,v;if(e.wave==="noise"){const m=o.createBufferSource();m.buffer=this.noise,v=o.createBiquadFilter(),v.type="bandpass",v.Q.value=1.35,v.frequency.setValueAtTime(e.from,n),v.frequency.exponentialRampToValueAtTime(e.to,h),m.connect(v).connect(c),d=m}else{const m=o.createOscillator();e.wave==="bell"||e.wave==="pad"?m.setPeriodicWave(this.waves[e.wave]):m.type=e.wave,m.frequency.setValueAtTime(e.from,n),m.frequency.exponentialRampToValueAtTime(e.to,h),m.connect(c),d=m}return d.onended=()=>{d.disconnect(),v?.disconnect(),c.disconnect(),r.disconnect(),f?.disconnect()},d.start(n),d.stop(h+.004),m=>{if(!(m>=h)){if(m<n){d.stop(m);return}U(c.gain,m,1e-4,.005),d.stop(m+.023)}}}playCue(e,s,t=0){const i=ae[e],a=Math.max(...i.sounds.map(n=>n.time+(n.offset??0))),o=this.limiter.request(e,s,a,i.minGap,i.priority);if(!o)return!1;for(const[n,h]of this.sounds)h.end<=s&&this.sounds.delete(n);o.replaced!==void 0&&(this.sounds.get(o.replaced)?.stop(s),this.sounds.delete(o.replaced));const c=i.bus??"sfx",r=i.sounds.map(n=>this.play(n,s,this.buses[c],t,c==="sfx"?c:void 0));if(this.sounds.set(o.id,{end:s+a,stop:n=>r.forEach(h=>h(n))}),e==="COUNTER"||e==="RESONANCE"||e==="DEFEAT"||e==="HIT"){const n=e==="RESONANCE"||e==="DEFEAT";U(this.duck.gain,s,n?.31:.57,.021),this.duck.gain.setTargetAtTime(1,s+(n?.47:.19),n?.31:.16)}return!0}signal(){return this.meter.getFloatTimeDomainData(this.samples),Math.sqrt(this.samples.reduce((e,s)=>e+s*s,0)/this.samples.length)}score(e,s,t){const i=this.arrangement==="sector"?ie(e,t):Y(e,t);for(const a of i)this.play(a,s,this.layers[a.layer],0)}}class Re{context=null;mixer=null;settings;arrangement;next=0;index=0;playing=!1;releaseUntil=0;constructor(e="lab"){this.arrangement=e,this.settings={...e==="sector"?Z:$}}measure(){return{state:this.context?.state??"locked",rms:this.mixer?.signal()??0,sampleRate:this.context?.sampleRate??null}}async unlock(){this.context||(this.context=new AudioContext,this.mixer=new J(this.context,this.settings,this.arrangement)),await this.resume()}async resume(){!this.context||this.playing||(await this.context.resume(),this.playing=this.context.state==="running",this.next=Math.max(this.next,this.context.currentTime+.035))}pause(){this.playing=!1,this.context?.state==="running"&&this.context.suspend()}resetExpression(){this.releaseUntil=0}volume(e,s){this.settings[e]=s,this.mixer?.volume(e,s)}audition(e){this.playing&&this.context&&this.mixer&&(this.mixer.playCue(e,this.context.currentTime+.008),e==="RESONANCE"&&(this.releaseUntil=this.context.currentTime+2.4))}consume(e,s){if(!(!this.playing||!this.context||!this.mixer))for(const t of e){if(t.type==="VOLLEY"||t.type==="HIT"&&t.target==="enemy")continue;const i=t.type==="SWITCH"?t.polarity?"SWITCH_B":"SWITCH_A":t.type==="DEATH"&&t.target==="player"?"DEFEAT":t.type,a=("x"in t?t.x:s.player.x)/M;this.mixer.playCue(i,this.context.currentTime+.008,a/z.width*2-1),(i==="RESONANCE"||i==="UPGRADE")&&(this.releaseUntil=this.context.currentTime+2.4)}}update(e,s){if(!this.playing||!this.context||!this.mixer)return;const t=this.context.currentTime;for(this.mixer.setMood(e!=="aftermath"&&t<this.releaseUntil?"release":e),this.next<t-.15&&(this.next=t+.02);this.next<t+.095;)this.mixer.score(this.index++,this.next,s),this.next+=L}}const F=[{mood:"drift",times:[[1.1,"SWITCH_A",-.45],[3.6,"ABSORB",.42]]},{mood:"pursuit",times:[[.65,"SWITCH_B",.35],[1.35,"SHOT",-.33],[2,"GRAZE",.53],[3.12,"COUNTER",-.3]]},{mood:"critical",times:[[.64,"TELEGRAPH",0],[1.29,"HIT",-.28],[3.8,"RESONANCE_READY",.23]]},{mood:"release",times:[[.22,"RESONANCE",0],[3.24,"UPGRADE",.2]]},{mood:"aftermath",times:[[.4,"DEFEAT",-.14]]}],C=48e3,k=4.8;async function Me(p=!1,e="lab"){const s=Math.round(C*k*F.length),t=new OfflineAudioContext(2,s,C),i=e==="sector"?Z:$,a=new J(t,{...i,master:p?0:i.master},e);let o=0;for(const[v,{mood:m,times:b}]of F.entries()){const T=v*k,A=T+k;a.setMood(m,T);let _=0;for(;o*L<A-1e-6||_<b.length;){const O=o*L,S=b[_],q=S?T+S[0]:1/0;O<q&&O<A-1e-6?a.score(o++,O,v===1||v===2?1:0):S&&(a.playCue(S[1],q,S[2]),_++)}}const c=await t.startRendering(),r=c.getChannelData(0),n=c.getChannelData(1);let h=0,u=0,l=0,f=0;const d=F.map(()=>0);for(let v=0;v<s;v++){h=Math.max(h,Math.abs(r[v]),Math.abs(n[v])),f+=+(Math.abs(r[v])>=1)+ +(Math.abs(n[v])>=1);const m=(r[v]**2+n[v]**2)/2;u+=m,l+=(r[v]-n[v])**2,d[Math.floor(v/(C*k))]+=m}return{data:c,peak:h,rms:Math.sqrt(u/s),clipped:f,stereoRms:Math.sqrt(l/s),sections:F.map(({mood:v},m)=>({mood:v,rms:Math.sqrt(d[m]/(C*k))}))}}function Se(p){const{length:e,sampleRate:s,numberOfChannels:t}=p,i=t*2,a=new ArrayBuffer(44+e*i),o=new DataView(a),c=(r,n)=>{for(let h=0;h<n.length;h++)o.setUint8(r+h,n.charCodeAt(h))};c(0,"RIFF"),o.setUint32(4,a.byteLength-8,!0),c(8,"WAVE"),c(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,t,!0),o.setUint32(24,s,!0),o.setUint32(28,s*i,!0),o.setUint16(32,i,!0),o.setUint16(34,16,!0),c(36,"data"),o.setUint32(40,e*i,!0);for(let r=0;r<t;r++){const n=p.getChannelData(r);for(let h=0;h<e;h++)o.setInt16(44+h*i+r*2,Math.round(Math.max(-1,Math.min(1,n[h]))*32767),!0)}return new Blob([a],{type:"audio/wav"})}const re=["starfield","shield","resonance","shockwave","beam","trail","dissolve","bloom"],P={low:{index:0,particles:90,trail:6,bloom:0,distortion:!1,maxDpr:1},medium:{index:1,particles:320,trail:14,bloom:.25,distortion:!0,maxDpr:1.5},high:{index:2,particles:720,trail:24,bloom:.5,distortion:!0,maxDpr:2}},ce=[[0,0],[2e3,2e3],[5e3,1e4],[1e4,2e4]],Ue={left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",fire:"Space",switch:"KeyK",counter:"KeyL"};function ke(p,e,s){if(!/^(?:Key[A-Z]|Space|Digit[4-9]|Arrow(?:Left|Right|Up|Down))$/.test(s))return null;const t={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"};return t[s]&&t[s]!==e||Object.entries(p).some(([i,a])=>i!==e&&a===s)?null:{...p,[e]:s}}class Fe{rng;cursor=0;lastTick=-1;particles=Array.from({length:720},()=>({x:0,y:0,vx:0,vy:0,start:-100,life:0,color:0,size:0,inward:!1}));trail=[];shield=null;wave=null;burst=null;beam=null;ghost=null;message="";constructor(e){this.rng=new Q(e,"visual")}sample(e){this.lastTick!==e.combatTick&&(this.lastTick=e.combatTick,this.trail.push({x:e.player.x/M,y:e.player.y/M,time:e.combatTick/H}),this.trail.length>24&&this.trail.shift())}consume(e,s,t){for(const i of e){const a={x:("x"in i?i.x:s.player.x)/M,y:("y"in i?i.y:s.player.y)/M,time:i.combatTick/H,polarity:"polarity"in i?i.polarity:s.player.polarity};switch(i.type){case"SHOT":this.beam=a;break;case"SWITCH":this.shield=a,this.message="极性切换",this.scatter(a,16,t);break;case"ABSORB":this.shield=a,this.message="同色吸收",this.scatter(a,18,t,!0);break;case"GRAZE":this.message="擦弹",this.scatter(a,9,t);break;case"RESONANCE_READY":this.shield=a,this.message="共振就绪";break;case"COUNTER":this.wave=a,this.message="能量反击",this.scatter(a,44,t);break;case"RESONANCE":this.burst=a,this.wave=a,this.message="双极共振",this.scatter(a,66,t);break;case"HIT":i.target==="player"&&(this.shield=a,this.message="异色弹命中",this.scatter(a,14,t));break;case"DEATH":i.target==="enemy"&&(this.ghost=a,this.scatter(a,39,t));break;case"UPGRADE":this.message="强化已生效",this.scatter(a,18,t);break;case"COUNTER_DENIED":this.message="能量不足";break}}}scatter(e,s,t,i=!1){const a=Math.min(t,this.particles.length);for(let o=0;o<Math.min(s,a);o++){const c=this.rng.integer(0,1023)/1024*Math.PI*2,r=this.rng.integer(44,210),n=this.particles[this.cursor++%a];n.x=e.x,n.y=e.y,n.vx=Math.cos(c)*r,n.vy=Math.sin(c)*r,n.color=e.polarity?16750704:5556991,n.start=e.time,n.size=this.rng.integer(1,3),n.life=i?.22:this.rng.integer(15,42)/100,n.inward=i}}}const le=`#version 300 es
precision highp float;
`,he=`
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
}`;class ee{program;uniforms=new Map;constructor(e,s,t,i=he){const a=e;this.gl=a;const o=a.createProgram();if(!o)throw new Error("WebGL2 无法分配程序");this.program=o;for(const[c,r]of[[a.VERTEX_SHADER,i],[a.FRAGMENT_SHADER,t]]){const n=a.createShader(c);if(!n)throw new Error("WebGL2 无法分配着色器");if(a.shaderSource(n,le+r),a.compileShader(n),!a.getShaderParameter(n,a.COMPILE_STATUS))throw new Error(`${s}: ${a.getShaderInfoLog(n)}`);a.attachShader(o,n),a.deleteShader(n)}if(a.linkProgram(o),!a.getProgramParameter(o,a.LINK_STATUS))throw new Error(`${s}: ${a.getProgramInfoLog(o)}`)}gl;use(){this.gl.useProgram(this.program)}location(e){return this.uniforms.has(e)||this.uniforms.set(e,this.gl.getUniformLocation(this.program,e)),this.uniforms.get(e)}float(e,s){this.gl.uniform1f(this.location(e),s)}vec2(e,s,t){this.gl.uniform2f(this.location(e),s,t)}rect(e,s,t,i){this.gl.uniform4f(this.location("uRect"),e,s,t,i)}texture(e){this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,e),this.gl.uniform1i(this.location("uTexture"),0)}}class D{texture;framebuffer;width;height;constructor(e,s,t){this.width=Math.max(1,s),this.height=Math.max(1,t);const i=e.createTexture(),a=e.createFramebuffer();if(!i||!a)throw new Error("WebGL2 无法分配渲染缓冲");if(this.texture=i,this.framebuffer=a,e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,this.width,this.height),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("渲染缓冲不完整")}destroy(e){e.deleteTexture(this.texture),e.deleteFramebuffer(this.framebuffer)}}const ue=`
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
}`,fe=`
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
    float alpha=(1.-smoothstep(.91,1.,d))*vColor.a;
    float core=(1.-smoothstep(.32,.75,d))*float(vKind<2.)*.40;
    frag=vec4(mix(vColor.rgb,vec3(.94,.98,1.),core)*alpha,alpha);
}`;function pe(p){return new ee(p,"geometry",fe,ue)}class I{data;buffer;vao;gl;count=0;constructor(e,s){this.gl=e,this.data=new Float32Array(s*12);const t=e.createBuffer(),i=e.createVertexArray();if(!t||!i)throw new Error("WebGL2 无法分配实例缓冲");this.buffer=t,this.vao=i,e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW);for(let a=0;a<3;a++)e.enableVertexAttribArray(a),e.vertexAttribPointer(a,4,e.FLOAT,!1,48,a*16),e.vertexAttribDivisor(a,1);e.bindVertexArray(null)}reset(){this.count=0}push(e,s,t,i,a,o,c,r=0,n=0,h=0){const u=this.count*12;if(u>=this.data.length)throw new Error("实例超过渲染容量");const l=this.data;l[u]=e,l[u+1]=s,l[u+2]=t,l[u+3]=i,l[u+4]=(a>>>16)/255,l[u+5]=(a>>>8&255)/255,l[u+6]=(a&255)/255,l[u+7]=o,l[u+8]=c,l[u+9]=r,l[u+10]=n,l[u+11]=h,this.count++}upload(){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.buffer),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,this.data,0,this.count*12)}draw(){return this.count?(this.gl.bindVertexArray(this.vao),this.gl.drawArraysInstanced(this.gl.TRIANGLES,0,6,this.count),this.gl.bindVertexArray(null),!0):!1}}const me=`in vec2 vUv;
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
`,de=`in vec2 vUv;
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
`,ve=`in vec2 vUv;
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
`,ye=`in vec2 vUv;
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
`,ge=`in vec2 vUv;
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
`,xe=`in vec2 vUv;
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
`,be=`in vec2 vUv;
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
`,Ee=`in vec2 vUv;
out vec4 frag;
uniform float uIntensity, uPolarity, uTime;
void main() {
    float d = abs(vUv.y*2.-1.);
    float alpha = exp(-d*d*8.) * (.50+.50*vUv.x) * uIntensity;
    float threads = .8 + .2*cos(d*22.+vUv.x*5.-uTime*8.);
    vec3 c = mix(vec3(.22,.62,.95),vec3(1.,.46,.26),uPolarity)*threads*alpha;
    frag = vec4(c,alpha*.83);
}
`,we={beam:me,bloom:de,dissolve:ve,resonance:ye,shield:ge,shockwave:xe,starfield:be,trail:Ee},{width:E,height:w,playerRadius:Te}=z,x=M,R=[5556991,16750704],B=[E/2,w/2,E,w];class Ce{gl;canvas;programs;drawCalls=0;geometry;icons;particles;fixtureBolts;fixtureParticles;scene=null;glow=null;fixtureTier=-1;frame=null;constructor(e){this.canvas=e;const s=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1});if(!s)throw new Error("当前浏览器无法建立 WebGL2 上下文。");this.gl=s,this.programs=new Map(re.map(t=>[t,new ee(s,t,we[t])])),this.geometry=pe(s),this.icons=new I(s,768),this.particles=new I(s,721),this.fixtureBolts=new I(s,1e4),this.fixtureParticles=new I(s,2e4),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.clearColor(0,0,0,0)}resize(e,s){const t=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);this.canvas.width=Math.min(t,Math.max(2,Math.round(e))),this.canvas.height=Math.min(t,Math.max(2,Math.round(s))),this.scene?.destroy(this.gl),this.scene=null,this.dropGlow()}dropGlow(){for(const e of this.glow??[])e.destroy(this.gl);this.glow=null}bind(e,s=!1){const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e?.framebuffer??null);const i=e?.width??this.canvas.width,a=e?.height??this.canvas.height;s&&t.clear(t.COLOR_BUFFER_BIT);const o=Math.min(i/E,a/w);t.viewport(Math.floor((i-E*o)/2),Math.floor((a-w*o)/2),Math.floor(E*o),Math.floor(w*o))}quad(e,s,t){const i=this.programs.get(e.name),a=this.frame;i.use(),i.rect(...e.rect),i.vec2("uField",E,w),i.float("uAngle",e.angle??0),i.float("uAge",e.age??0),i.float("uTime",a.reduced?0:a.time),i.float("uIntensity",e.power),i.float("uPolarity",e.polarity??a.polarity),i.float("uSeed",a.seed%1021),i.float("uQuality",P[a.quality].index);const o=a.view?.voyage?.biome;i.float("uBiome",o==="foundry"?1:o==="aurora"?2:o==="rift"?3:0),s&&i.texture(s),t?.(i),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.drawCalls++}loadFixture(e){if(e===this.fixtureTier)return;this.fixtureTier=e;const[s,t]=ce[e],i=new Q(4621,"visual");for(const[a,o,c]of[[this.fixtureParticles,t,!1],[this.fixtureBolts,s,!0]]){a.reset();for(let r=0;r<o;r++){const n=i.integer(0,E-1),h=i.integer(0,w-1),u=c?4:1.35;a.push(n,h,u,u,R[r%2],c?.9:.28,c?r%2:0,0,i.integer(-16,16),i.integer(8,55))}a.upload()}}drawBatch(e,s=!1){this.geometry.use(),this.geometry.vec2("uField",E,w),this.geometry.float("uTime",s&&!this.frame.reduced?this.frame.time%100:0),e.draw()&&this.drawCalls++}segment(e,s,t,i,a,o,c){return{name:e,rect:[(s+i)/2,(t+a)/2,Math.max(1,Math.hypot(i-s,a-t)),o],angle:Math.atan2(a-t,i-s),power:c}}visualQuads(e){const s=[],{view:t,effect:i,time:a,feedback:o,intensity:c,reduced:r}=e,n=a%1.65,h=(u,l,f,d,v)=>{if(!l)return;const m=a-l.time;m<0||m>=d||s.push({name:u,rect:[l.x,l.y,f,f],polarity:l.polarity,age:m,power:v*c*(r?.58:1)})};if(i==="battle"&&t&&o){const u=t.player.x/x,l=t.player.y/x,f=t.player.polarity,d=o.trail.slice(-P[e.quality].trail);if(!r)for(let b=1;b<d.length;b++){const T=d[b-1],A=d[b];(T.x!==A.x||T.y!==A.y)&&s.push(this.segment("trail",T.x,T.y+13,A.x,A.y+13,6+17*b/d.length,.28*c*b/d.length))}const v=t.voyage?.guard,m=v!==void 0||t.sector?.bossPhase===2&&t.voyage?.protection===void 0;if(t.enemy&&m&&!r&&s.push({name:"shield",rect:[t.enemy.x/x,t.enemy.y/x,420,420],polarity:v??1,age:1,power:.26*c}),(t.invulnerable||t.resonanceTicks||o.shield&&a-o.shield.time<.2)&&s.push({name:"shield",rect:[u,l,112,112],polarity:f,age:o.shield?a-o.shield.time:1,power:c*(r?.44:.8)}),o.beam&&a-o.beam.time<.085){const b=o.beam;s.push(this.segment("beam",b.x,b.y-12,b.x,b.y-49,18,.6*c))}return h("resonance",o.burst,740,.72,.95),h("dissolve",o.ghost,94,.43,.9),s}if(i==="shield"&&s.push({name:i,rect:[500,385,384,384],age:n,power:c}),i==="resonance"&&s.push({name:i,rect:[500,385,690,690],age:Math.min(.7,n*.47),power:c}),i==="dissolve"&&s.push({name:i,rect:[500,360,340,340],age:n*.26,power:c}),i==="beam"&&s.push(this.segment("beam",180,440,823,278,110,c*(n<.58?.2:.94))),i==="trail")for(let u=0;u<15;u++){const l=190+40*u,f=410+Math.sin(u*.34+a*1.3)*73;s.push(this.segment("trail",l,f,l+40,410+Math.sin((u+1)*.34+a*1.3)*73,24+u*2,c*(u+1)/16*(r?.45:.92)))}return i==="bloom"&&(s.push({name:"shield",rect:[380,375,240,240],polarity:0,power:c}),s.push({name:"shield",rect:[620,375,240,240],polarity:1,power:c}),s.push({name:"resonance",rect:[500,375,420,420],age:.24,power:c*.75})),s}composite(e,s,t){const i=this.gl;if(s===0||!e.length)return;const a=Math.max(2,Math.round(E*s)),o=Math.max(2,Math.round(w*s));this.glow&&this.glow[0].width!==a&&this.dropGlow(),this.glow??=[new D(i,a,o),new D(i,a,o),new D(i,a,o)];const[c,r,n]=this.glow;this.bind(c,!0);for(const u of e)this.quad(u);const h=(u,l,f)=>{this.bind(l,l!==null),this.quad({name:"bloom",rect:B,power:t},f.texture,d=>{d.float("uStage",u),d.vec2("uResolution",f.width,f.height)})};h(0,r,c),h(1,n,r),h(2,r,n),i.blendFunc(i.ONE,i.ONE),h(3,null,r),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA)}world(e){const s=e.view,t=this.icons;if(t.reset(),s){if(s.warning)for(const r of s.warning.paths){const n=r.x/x,h=r.y/x,u=r.vx*140/x,l=r.vy*140/x;t.push(n+u/2,h+l/2,Math.hypot(u,l)/2,.72,R[r.polarity],.42,2,Math.atan2(l,u)),t.push(n,h,3,3,R[r.polarity],.85,r.polarity)}s.voyage?.biome==="foundry"&&(t.push(500,540,59,1.1,14857332,.37,2),t.push(442,622,1,83,14857332,.26,2),t.push(558,622,1,83,14857332,.26,2));for(const r of s.enemies??(s.enemy?[s.enemy]:[])){const n=r.x/x,h=r.y/x,u=11454167,l=3691885,f=16750704,d=!!s.sector?.bossPhase,v=(r.radius??24*x)/x;if(r.kind==="diadem"){const m=s.sector?.bossPhase===2;t.push(n,h,90,62,5198203,1,1),t.push(n,h,65,49,12771064,1,1),t.push(n,h,52,52,1519939,1,4),t.push(n-57,h,21,24,11376110,1,1),t.push(n+57,h,21,24,8440524,1,1),t.push(n,h,m?35:21,m?35:21,m?16750704:5556991,1,4)}else if(r.kind==="parallax"){const m=s.sector?.bossPhase===2;t.push(n-59,h,47,57,12825050,1,5,-.94),t.push(n+59,h,47,57,12825050,1,5,.94),t.push(n,h,68,37,3621733,1,3),t.push(n,h,m?31:22,m?31:22,14466559,1,1),t.push(n-55,h+18,11,9,5556991,1,0),t.push(n+55,h+18,11,9,f,1,1)}else if(d){const m=s.sector?.bossPhase===2;t.push(n,h,112,71,l,1,3),t.push(n,h,95,58,u,1,3),t.push(n,h,77,42,1319221,1,3),t.push(n,h,36,36,m?14268671:5556991,1,4),t.push(n-62,h+(m?19:0),19,15,5556991,1,0),t.push(n+62,h+(m?19:0),19,15,f,1,1),t.push(n,h,12,12,m?f:5556991,1,m?1:0)}else r.kind==="scissor"||r.kind==="skate"||r.kind==="tessera"?(t.push(n-25,h,18,27,u,1,5,-.75),t.push(n+25,h,18,27,u,1,5,.75),t.push(n,h,26,22,r.kind==="tessera"?7825561:l,1,3),t.push(n,h+4,11,8,f,1,1)):r.kind==="prism"||r.kind==="shard"||r.kind==="mirror"?(t.push(n-23,h-7,13,32,u,1,3,-.22),t.push(n+23,h-7,13,32,u,1,3,.22),t.push(n,h+8,29,19,r.kind==="mirror"?5601685:l,1,3),t.push(n,h+9,13,10,f,1,1)):(t.push(n,h,38,26,r.kind?u:2308430,1,3),t.push(n,h,25,10,r.kind?l:5995926,1,3),t.push(n,h-2,12,3,f,1,2));d||t.push(n-19+19*r.hp/r.maxHp,h-v-12,19*r.hp/r.maxHp,1.7,f,1,2)}const i=s.player.x/x,a=s.player.y/x,o=R[s.player.polarity];t.push(i,a,26,27,11979482,1,5,s.sector?Math.PI:0),t.push(i,a-4,11,17,2638677,1,5,s.sector?Math.PI:0);const c=Te/.8;t.push(i,a,c,c,o,1,4),t.push(i,a,2,2,16777215,1,0);for(const r of s.friendly)t.push(r.x/x,r.y/x,2,6,10931690,1,2);for(const r of s.hostile)t.push(r.x/x,r.y/x,r.radius/x,r.radius/x,R[r.polarity],1,r.polarity)}else if(e.effect==="silhouettes"){const i=e.reduced?.6:.55+.25*Math.sin(e.time*2),a=11454167,o=4810107,c=1056301;t.push(130,430,58,64,a,1,5),t.push(130,421,22,31,o,1,5),t.push(130,430,12,12,R[e.polarity],1,4),t.push(310,430,62,36,a,1,3),t.push(310,430,44,18,o,1,3),t.push(310,430,16,3,16750704,i,2),t.push(443,425,25,44,a,1,5,-.75),t.push(517,425,25,44,a,1,5,.75),t.push(480,430,29,45,o,1,3),t.push(480,439,14,8,16750704,i,1),t.push(617,417,16,52,a,1,3,-.22),t.push(683,417,16,52,a,1,3,.22),t.push(650,449,40,25,o,1,3),t.push(650,443,16,9,16750704,i,1),t.push(854,425,97,69,o,1,3),t.push(854,425,77,53,a,1,3),t.push(854,425,65,44,c,1,3),t.push(854,425,26,26,14268671,i,4),t.push(806,424,12,12,5556991,i,0),t.push(902,424,12,12,16750704,i,1)}else(e.effect==="shield"||e.effect==="shockwave")&&(t.push(500,e.effect==="shield"?385:405,48,48,11454167,1,5),t.push(500,e.effect==="shield"?385:405,12,12,R[e.polarity],1,4));t.upload(),this.drawBatch(t)}draw(e){this.frame=e,this.drawCalls=0;const s=P[e.quality],{reduced:t,time:i,effect:a}=e;this.loadFixture(e.density);const o=a==="shockwave",c=e.feedback?.wave,r=o?i%1.3*.37:c?i-c.time:1,n=r<.47&&r>=0,h={name:"starfield",rect:B,power:t?.6:1};if(n&&s.distortion&&!t){const l=Math.round(Math.min(this.canvas.width,this.canvas.height*E/w));this.scene??=new D(this.gl,l,Math.round(l*w/E)),this.bind(this.scene,!0),this.quad(h),this.bind(null,!0),this.quad({name:"shockwave",rect:B,power:e.intensity,age:r},this.scene.texture,f=>{f.vec2("uCenter",o?.5:c.x/E,o?.54:c.y/w),f.float("uOverlay",0)})}else this.bind(null,!0),this.quad(h);const u=this.visualQuads(e);for(const l of u)this.quad(l);if(this.composite(u,t?0:s.bloom,.67*e.intensity),this.drawBatch(this.fixtureParticles,!0),this.particles.reset(),e.feedback)for(const l of e.feedback.particles.slice(0,t?30:s.particles)){const f=i-l.start;if(f<0||f>=l.life)continue;const d=l.inward?l.life-f:f;this.particles.push(l.x+l.vx*d,l.y+l.vy*d,l.size,l.size,l.color,.52*(1-f/l.life),0)}if(n){const l=o?500:c.x,f=o?405:c.y,d=15+270*r/.47;this.particles.push(l,f,d/.8,d/.8,9555437,.35*(1-r/.47),4)}this.particles.upload(),this.drawBatch(this.particles),this.drawBatch(this.fixtureBolts,!0),this.world(e)}}export{Re as A,K as B,Ue as C,ce as D,re as E,Fe as F,te as M,P as Q,Ce as S,$ as V,Z as a,Se as e,Me as o,ke as r};

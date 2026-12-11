import{S as P,F as ce,R as le,T as j}from"./index-DXPeDVJD.js";const ie=16,ee=.15,ne=["atmosphere","melody","rhythm","battle","danger"],J=l=>440*2**((l-69)/12),ge={drift:["星域漫游",.94,.64,.06,.05,0],pursuit:["交火追逐",.79,.72,.75,.78,.15],critical:["临界压迫",.61,.36,.93,.96,.97],release:["共振释压",.89,.92,.23,.29,.02],aftermath:["余波与失联",.85,.35,0,0,0]},Le=[[48,52,55,60,64],[48,50,57,62,65],[47,50,55,62,65],[48,52,55,60,64]],be=[0,1,2,3,4,2,3,4],Me=[[[0,67,6],[6,62,2],[8,67,6],[14,62,2]],[[0,67,2],[2,62,2],[4,67,2],[6,71,2],[8,74,6]],[[0,72,6],[6,69,2],[8,72,6],[14,69,2]],[[0,72,2],[2,69,2],[4,66,2],[6,69,2],[8,62,6]]],Te=[[43,55,59,62],[43,55,59,62],[38,54,57,60],[38,54,57,60]],Ee=[[66,66,67,69],[69,67,66,64],[62,62,64,66],[],[66,66,67,69],[69,67,66,64],[62,62,64,66],[],[64,64,66,62],[],[],[],[66,66,67,69],[69,67,66,64],[62,62,64,66],[]].map((l,e)=>e===3?[[0,66,6],[6,64,2],[8,64,8]]:e===7||e===15?[[0,64,6],[6,62,2],[8,62,8]]:e===9||e===10?[[0,64,4],[4,66,2],[6,67,2],[8,66,4],[12,62,4]]:e===11?[[0,64,4],[4,57,4],[8,57,8]]:l.map((t,s)=>[s*4,t,4])),D=[38,54,57,62],N=[45,52,57,61],ae=[43,55,59,62],we=[D,N,D,N,D,N,D,D,N,ae,ae,N,D,N,D,D];function te(l,e){return 15/([90,102,114][l]+e*4)}function he(l,e,t,s,i){const n=Math.floor(l/ie),a=l%ie,o=t===0?Math.floor(n/2)%4:t===1?n%4:n%16,h=t===0?Le[o]:t===1?Te[o]:we[o],r=i?ee:te(t,s),u=[],f=(v,m,x,g,b,T=0,y=.018)=>{const E=J(m);u.push({layer:v,from:E,to:E,gain:g,wave:b,pan:T,attack:y,time:x*r})},c=i?0:Math.floor(n/(t===2?16:4))%4,p=c===1||c===3||s>0;a===0&&(f("atmosphere",h[0],16,.069,"pad",-.12,.26),f("atmosphere",h[2],15,.039,"pad",.25,.31),(t>0||i||p)&&f("atmosphere",h[1],14,.037,"pad",-.34,.22));const d=(v,m)=>{f("melody",v,m,t===0?.078:.091,e?"triangle":"bell",e?.13:-.13,.023),(t===2&&(a%8===0||p)||i||s===2)&&f("melody",v-12,m*1.13,.043,"pad",e?-.23:.23,.056)};if(t===0)a%2===0&&(i||p||a%4===0||a===10)&&d(h[be[a/2]]+12,3.7);else{const v=t===1?Me[o]:Ee[o];for(const[m,x,g]of v)m===a&&d(x,g*(t===1?.84:1.05))}if(a%(t===0&&!i&&!s?8:4)===0&&(f("rhythm",h[0]-12,1.75,.096,"sine",0,.008),(a===0||a===8)&&f("battle",h[0],3.5,.067,"triangle",0,.032)),t===2||i||p){const v=i||s===2?2:4;a%v===v-2&&f("battle",h[1+Math.floor(a/v)%3],2.2,.045,"pad",a<8?-.36:.36,.04)}return(a===0||a===8)&&f("danger",h[0],6,.054,"pad",.16,.08),u}const Ae=(l,e)=>he(l,e,0,0,!0),Re=(l,e,t=0,s=0)=>he(l,e,t,s,!1),M=(l,e,t,s,i="sine",n={})=>({from:l,to:e,time:t,gain:s,wave:i,...n}),R=(l,e,t,s,i=0)=>M(J(l),J(l),e,t,"bell",{offset:s,pan:i,space:.32,attack:.022}),ke={SHOT:{sounds:[M(1180,355,.084,.068,"triangle"),M(4900,1200,.046,.034,"noise")],minGap:.078,priority:1},ABSORB:{sounds:[M(310,550,.19,.09,"sine"),R(81,.26,.081,.05),R(88,.29,.049,.105,.18)],minGap:.085,priority:3},GRAZE:{sounds:[M(3350,1320,.105,.052,"noise",{space:.12}),R(86,.094,.028,.035)],minGap:.14,priority:2},SWITCH_A:{sounds:[M(390,712,.16,.096,"sine"),R(74,.23,.079,.045,-.15),R(81,.26,.054,.096,.13)],minGap:.1,priority:3},SWITCH_B:{sounds:[M(580,178,.19,.119,"triangle"),M(155,88,.18,.075,"sine",{offset:.047}),M(2250,615,.12,.047,"noise",{space:.19})],minGap:.1,priority:3},COUNTER:{sounds:[M(96,31,.45,.3),M(1120,104,.27,.15,"triangle"),M(3550,220,.34,.12,"noise",{space:.24}),M(143,57,.47,.12,"pad",{offset:.07,attack:.072,space:.28})],minGap:.2,priority:7},RESONANCE_READY:{sounds:[R(74,.34,.115,0,-.29),R(81,.39,.089,.117,.29),R(83,.42,.068,.235)],minGap:.32,priority:5},RESONANCE:{sounds:[M(139,39,.62,.28),M(4200,315,.54,.13,"noise",{space:.35}),M(564,621,.48,.13,"bell",{pan:-.53,space:.49}),M(735,621,.48,.12,"bell",{pan:.53,space:.49}),R(74,.81,.12,.105,-.26),R(81,.68,.097,.172,.27),R(88,.81,.081,.257,.3),R(90,1.03,.074,.33,-.22),M(146.8,146.8,1.4,.13,"pad",{offset:.12,attack:.27,space:.46})],minGap:.3,priority:9},HIT:{sounds:[M(143,47,.29,.24,"triangle"),M(2100,230,.165,.11,"noise"),M(298,107,.24,.049,"bell",{offset:.025})],minGap:.17,priority:6},DEATH:{sounds:[M(148,38,.34,.16),M(1920,116,.31,.11,"noise",{space:.26})],minGap:.1,priority:4},DEFEAT:{sounds:[M(140,39,.88,.2,"sine"),M(980,180,.67,.11,"noise",{space:.35}),R(77,.54,.093,.08),R(76,.68,.061,.39),R(69,1.03,.068,.69)],minGap:.5,priority:10},TELEGRAPH:{sounds:[M(390,458,.12,.065,"sine"),M(458,490,.12,.052,"triangle",{offset:.11})],minGap:.24,priority:2,bus:"ui"},UPGRADE_OFFER:{sounds:[R(69,.32,.08,0),R(76,.43,.064,.104)],minGap:.1,priority:4,bus:"ui"},UPGRADE:{sounds:[R(69,.3,.088,0,-.13),R(74,.41,.073,.077),R(78,.49,.072,.15,.2)],minGap:.1,priority:4,bus:"ui"},COUNTER_DENIED:{sounds:[M(205,132,.13,.095,"triangle")],minGap:.21,priority:2,bus:"ui"}};class Se{voices=[];times=new Map;nextId=0;capacity;constructor(e){this.capacity=e}request(e,t,s,i,n){if((this.times.get(e)??-1/0)+i>t)return null;for(let h=this.voices.length-1;h>=0;h--)this.voices[h].end<=t&&this.voices.splice(h,1);let a;if(this.voices.length>=this.capacity){const h=this.voices.reduce((r,u)=>r.priority<=u.priority?r:u);if(h.priority>=n)return null;this.voices.splice(this.voices.indexOf(h),1),a=h.id}const o=++this.nextId;return this.voices.push({id:o,end:t+s,priority:n}),this.times.set(e,t),{id:o,replaced:a}}}const oe=["master","music","ambient","sfx","ui"],ue={master:.79,music:.46,ambient:.29,sfx:.72,ui:.52},fe={master:.79,music:.6,ambient:.43,sfx:.7,ui:.5};function pe(l){return()=>(l=Math.imul(l,1664525)+1013904223>>>0,l/2147483648-1)}function Ue(l){const e=l.createBuffer(2,Math.ceil(l.sampleRate*1.25),l.sampleRate);for(let t=0;t<2;t++){const s=e.getChannelData(t),i=pe(94121+t),n=Math.round(l.sampleRate*(t?.023:.031));let a=0;for(let o=n;o<s.length;o++)a=.64*a+.36*i(),s[o]=a*Math.exp(-6*o/s.length)*Math.min(1,(o-n)/160)}return e}function re(l,e){const t=e==="bell"?[0,1,.008,.33,.022,.2,.042,.15,.016,.075]:[0,1,.23,.066,.082,.033,.022,.017,.012];return l.createPeriodicWave(new Float32Array(t.length),new Float32Array(t))}function q(l,e,t,s){typeof l.cancelAndHoldAtTime=="function"?l.cancelAndHoldAtTime(e):l.cancelScheduledValues(e),l.setTargetAtTime(t,e,s)}class de{context;buses;layers;rooms;waves;limiter=new Se(10);sounds=new Map;noise;duck;air;mood=null;arrangement;meter;samples=new Float32Array(1024);constructor(e,t,s="lab"){this.context=e,this.arrangement=s,this.buses=Object.fromEntries(oe.map(c=>[c,e.createGain()])),this.duck=e.createGain(),this.air=e.createBiquadFilter(),this.air.type="lowpass",this.buses.ambient.connect(this.air).connect(this.duck);const i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=s==="sector"?2650:19500,this.buses.music.connect(i).connect(this.duck).connect(this.buses.master),this.buses.sfx.connect(this.buses.master),this.buses.ui.connect(this.buses.master);const n=e.createDynamicsCompressor();n.threshold.value=-13,n.knee.value=16,n.ratio.value=4,n.attack.value=.006,n.release.value=.16;const a=e.createWaveShaper(),o=new Float32Array(2049);for(let c=0;c<o.length;c++)o[c]=.96*Math.tanh((c/1024-1)*1.15);a.curve=o,this.meter=e.createAnalyser(),this.meter.fftSize=this.samples.length,this.buses.master.connect(n).connect(a).connect(this.meter).connect(e.destination);const h=Ue(e),r=c=>{const p=e.createConvolver();p.buffer=h;const d=e.createBiquadFilter();return d.type="lowpass",d.frequency.value=4850,p.connect(d).connect(this.buses[c]),p};this.rooms={music:r("music"),ambient:r("ambient"),sfx:r("sfx")},this.layers=Object.fromEntries(ne.map(c=>{const p=e.createGain();p.gain.value=0;const d=c==="atmosphere"?"ambient":"music",v=e.createGain();return v.gain.value=c==="rhythm"?.09:.27,p.connect(this.buses[d]),p.connect(v).connect(this.rooms[d]),[c,p]})),this.waves={bell:re(e,"bell"),pad:re(e,"pad")};for(const c of oe)this.buses[c].gain.value=t[c];this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const u=this.noise.getChannelData(0),f=pe(928374);for(let c=0;c<u.length;c++)u[c]=f();this.setMood("drift",0)}volume(e,t){q(this.buses[e].gain,this.context.currentTime,Math.max(0,Math.min(1,t)),.025)}setMood(e,t=this.context.currentTime){if(this.mood===e)return;this.mood=e;const s=ge[e],i=e==="critical"||e==="release"?.35:.65;ne.forEach((n,a)=>q(this.layers[n].gain,t,s[a+1],i)),q(this.air.frequency,t,e==="critical"?2900:e==="aftermath"?1450:5350,i)}play(e,t,s,i,n){const a=this.context,o=a.createGain(),h=a.createStereoPanner(),r=t+(e.offset??0),u=r+e.time;h.pan.value=Math.max(-1,Math.min(1,i+(e.pan??0))),o.gain.setValueAtTime(1e-4,r);const f=Math.min(e.attack??.014,e.time*.46);o.gain.exponentialRampToValueAtTime(e.gain,r+f);const c=e.wave==="pad"?.77:.38;o.gain.exponentialRampToValueAtTime(e.gain*c,r+e.time*.66),o.gain.exponentialRampToValueAtTime(1e-4,u),o.connect(h).connect(s);let p;n&&e.space&&(p=a.createGain(),p.gain.value=e.space,h.connect(p).connect(this.rooms[n]));let d,v;if(e.wave==="noise"){const m=a.createBufferSource();m.buffer=this.noise,v=a.createBiquadFilter(),v.type="bandpass",v.Q.value=1.35,v.frequency.setValueAtTime(e.from,r),v.frequency.exponentialRampToValueAtTime(e.to,u),m.connect(v).connect(o),d=m}else{const m=a.createOscillator();e.wave==="bell"||e.wave==="pad"?m.setPeriodicWave(this.waves[e.wave]):m.type=e.wave,m.frequency.setValueAtTime(e.from,r),m.frequency.exponentialRampToValueAtTime(e.to,u),m.connect(o),d=m}return d.onended=()=>{d.disconnect(),v?.disconnect(),o.disconnect(),h.disconnect(),p?.disconnect()},d.start(r),d.stop(u+.004),m=>{if(!(m>=u)){if(m<r){d.stop(m);return}q(o.gain,m,1e-4,.005),d.stop(m+.023)}}}playCue(e,t,s=0){const i=ke[e],n=Math.max(...i.sounds.map(r=>r.time+(r.offset??0))),a=this.limiter.request(e,t,n,i.minGap,i.priority);if(!a)return!1;for(const[r,u]of this.sounds)u.end<=t&&this.sounds.delete(r);a.replaced!==void 0&&(this.sounds.get(a.replaced)?.stop(t),this.sounds.delete(a.replaced));const o=i.bus??"sfx",h=i.sounds.map(r=>this.play(r,t,this.buses[o],s,o==="sfx"?o:void 0));if(this.sounds.set(a.id,{end:t+n,stop:r=>h.forEach(u=>u(r))}),e==="COUNTER"||e==="RESONANCE"||e==="DEFEAT"||e==="HIT"){const r=e==="RESONANCE"||e==="DEFEAT";q(this.duck.gain,t,r?.31:.57,.021),this.duck.gain.setTargetAtTime(1,t+(r?.47:.19),r?.31:.16)}return!0}signal(){return this.meter.getFloatTimeDomainData(this.samples),Math.sqrt(this.samples.reduce((e,t)=>e+t*t,0)/this.samples.length)}score(e,t,s,i=0,n=0){const a=this.arrangement==="sector"?Re(e,s,i,n):Ae(e,s);for(const o of a)this.play(o,t,this.layers[o.layer],0)}}class ht{context=null;mixer=null;settings;arrangement;next=0;index=0;stage=0;playing=!1;releaseUntil=0;constructor(e="lab"){this.arrangement=e,this.settings={...e==="sector"?ue:fe}}measure(){return{state:this.context?.state??"locked",rms:this.mixer?.signal()??0,sampleRate:this.context?.sampleRate??null}}async unlock(){this.context||(this.context=new AudioContext,this.mixer=new de(this.context,this.settings,this.arrangement)),await this.resume()}async resume(){!this.context||this.playing||(await this.context.resume(),this.playing=this.context.state==="running",this.next=Math.max(this.next,this.context.currentTime+.035))}pause(){this.playing=!1,this.context?.state==="running"&&this.context.suspend()}resetExpression(){this.releaseUntil=0}volume(e,t){this.settings[e]=t,this.mixer?.volume(e,t)}audition(e){this.playing&&this.context&&this.mixer&&(this.mixer.playCue(e,this.context.currentTime+.008),e==="RESONANCE"&&(this.releaseUntil=this.context.currentTime+2.4))}consume(e,t){if(!(!this.playing||!this.context||!this.mixer))for(const s of e){if(s.type==="VOLLEY"||s.type==="HIT"&&s.target==="enemy")continue;const i=s.type==="SWITCH"?s.polarity?"SWITCH_B":"SWITCH_A":s.type==="DEATH"&&s.target==="player"?"DEFEAT":s.type,n=("x"in s?s.x:t.player.x)/P;this.mixer.playCue(i,this.context.currentTime+.008,n/ce.width*2-1),(i==="RESONANCE"||i==="UPGRADE")&&(this.releaseUntil=this.context.currentTime+2.4)}}update(e,t,s=0,i=0){if(!this.playing||!this.context||!this.mixer)return;const n=this.context.currentTime;for(this.mixer.setMood(e!=="aftermath"&&n<this.releaseUntil?"release":e),s!==this.stage&&(this.stage=s,this.index=0,this.next=Math.max(this.next,n+.28)),this.next<n-.15&&(this.next=n+.02);this.next<n+.095;)this.mixer.score(this.index++,this.next,t,s,i),this.next+=this.arrangement==="sector"?te(s,i):ee}}const V=[{mood:"drift",times:[[1.1,"SWITCH_A",-.45],[3.6,"ABSORB",.42]]},{mood:"pursuit",times:[[.65,"SWITCH_B",.35],[1.35,"SHOT",-.33],[2,"GRAZE",.53],[3.12,"COUNTER",-.3]]},{mood:"critical",times:[[.64,"TELEGRAPH",0],[1.29,"HIT",-.28],[3.8,"RESONANCE_READY",.23]]},{mood:"release",times:[[.22,"RESONANCE",0],[3.24,"UPGRADE",.2]]},{mood:"aftermath",times:[[.4,"DEFEAT",-.14]]}],W=48e3,Z=4.8;async function ut(l=!1,e="lab"){const t=Math.round(W*Z*V.length),s=new OfflineAudioContext(2,t,W),i=e==="sector"?ue:fe,n=new de(s,{...i,master:l?0:i.master},e);let a=0,o=0;for(const[m,{mood:x,times:g}]of V.entries()){const b=m*Z,T=b+Z;n.setMood(x,b);let y=0;const E=[0,1,2,2,0][m],A=m===2?2:0;for(e==="sector"&&m!==3&&(a=0);o<T-1e-6||y<g.length;){const C=g[y],U=C?b+C[0]:1/0;o<U&&o<T-1e-6?(n.score(a++,o,m===1||m===2?1:0,E,A),o+=e==="sector"?te(E,A):ee):C&&(n.playCue(C[1],U,C[2]),y++)}}const h=await s.startRendering(),r=h.getChannelData(0),u=h.getChannelData(1);let f=0,c=0,p=0,d=0;const v=V.map(()=>0);for(let m=0;m<t;m++){f=Math.max(f,Math.abs(r[m]),Math.abs(u[m])),d+=+(Math.abs(r[m])>=1)+ +(Math.abs(u[m])>=1);const x=(r[m]**2+u[m]**2)/2;c+=x,p+=(r[m]-u[m])**2,v[Math.floor(m/(W*Z))]+=x}return{data:h,peak:f,rms:Math.sqrt(c/t),clipped:d,stereoRms:Math.sqrt(p/t),sections:V.map(({mood:m},x)=>({mood:m,rms:Math.sqrt(v[x]/(W*Z))}))}}function ft(l){const{length:e,sampleRate:t,numberOfChannels:s}=l,i=s*2,n=new ArrayBuffer(44+e*i),a=new DataView(n),o=(h,r)=>{for(let u=0;u<r.length;u++)a.setUint8(h+u,r.charCodeAt(u))};o(0,"RIFF"),a.setUint32(4,n.byteLength-8,!0),o(8,"WAVE"),o(12,"fmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,s,!0),a.setUint32(24,t,!0),a.setUint32(28,t*i,!0),a.setUint16(32,i,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,e*i,!0);for(let h=0;h<s;h++){const r=l.getChannelData(h);for(let u=0;u<e;u++)a.setInt16(44+u*i+h*2,Math.round(Math.max(-1,Math.min(1,r[u]))*32767),!0)}return new Blob([n],{type:"audio/wav"})}const Ce=["starfield","shield","resonance","shockwave","beam","trail","dissolve","bloom"],K={low:{index:0,particles:90,trail:6,bloom:0,distortion:!1,maxDpr:1},medium:{index:1,particles:320,trail:14,bloom:.25,distortion:!0,maxDpr:1.5},high:{index:2,particles:720,trail:24,bloom:.5,distortion:!0,maxDpr:2}},_e=[[0,0],[2e3,2e3],[5e3,1e4],[1e4,2e4]],pt={left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",fire:"Space",switch:"KeyK",counter:"KeyL"};function dt(l,e,t){if(!/^(?:Key[A-Z]|Space|Digit[4-9]|Arrow(?:Left|Right|Up|Down))$/.test(t))return null;const s={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"};return s[t]&&s[t]!==e||Object.entries(l).some(([i,n])=>i!==e&&n===t)?null:{...l,[e]:t}}class mt{rng;cursor=0;lastTick=-1;particles=Array.from({length:720},()=>({x:0,y:0,vx:0,vy:0,start:-100,life:0,color:0,size:0,inward:!1}));trail=[];shield=null;wave=null;burst=null;beam=null;ghost=null;impacts=Array.from({length:12},()=>({x:0,y:0,time:-100,damage:0,angle:0}));impactCursor=0;recentImpact(e){const t=this.impacts.length;return this.impacts[(this.impactCursor%t+t-1-e)%t]}previousPhase=0;shift=-100;discharge=-100;upgrade=-100;struck=-100;evade=-100;message="";constructor(e){this.rng=new le(e,"visual")}sample(e){if(this.lastTick===e.combatTick)return;this.lastTick=e.combatTick;const t=e.sector?.bossPhase??0;t===2&&this.previousPhase===1&&(this.shift=e.combatTick/j),this.previousPhase=t,this.trail.push({x:e.player.x/P,y:e.player.y/P,time:e.combatTick/j}),this.trail.length>24&&this.trail.shift()}consume(e,t,s){for(const i of e){const n={x:("x"in i?i.x:t.player.x)/P,y:("y"in i?i.y:t.player.y)/P,time:i.combatTick/j,polarity:"polarity"in i?i.polarity:t.player.polarity};switch(i.type){case"SHOT":this.beam=n;break;case"SWITCH":this.shield=n,this.message="极性切换",this.scatter(n,16,s);break;case"ABSORB":this.shield=n,this.message="同色吸收",this.scatter(n,18,s,!0);break;case"GRAZE":this.evade=n.time,this.message="擦弹",this.scatter(n,9,s);break;case"RESONANCE_READY":this.shield=n,this.message="共振就绪";break;case"COUNTER":this.wave=n,this.message="能量反击",this.scatter(n,44,s);break;case"RESONANCE":this.burst=n,this.wave=n,this.message="双极共振",this.scatter(n,66,s);break;case"VOLLEY":t.sector?.bossPhase&&(this.discharge=n.time);break;case"HIT":if(i.target==="enemy"&&i.impact&&i.damage.final>0){const a=this.impacts[this.impactCursor++%this.impacts.length];a.x=i.impact.x/P,a.y=i.impact.y/P,a.time=n.time,a.damage=i.damage.final,a.angle=i.id%13*.48}i.target==="player"&&(this.struck=n.time,this.shield=n,this.message="异色弹命中",this.scatter(n,14,s));break;case"DEATH":i.target==="enemy"&&(this.ghost=n,this.scatter(n,39,s));break;case"UPGRADE":this.upgrade=n.time,this.message="强化已生效",this.scatter(n,18,s);break;case"COUNTER_DENIED":this.message="能量不足";break}}}scatter(e,t,s,i=!1){const n=Math.min(s,this.particles.length);for(let a=0;a<Math.min(t,n);a++){const o=this.rng.integer(0,1023)/1024*Math.PI*2,h=this.rng.integer(44,210),r=this.particles[this.cursor++%n];r.x=e.x,r.y=e.y,r.vx=Math.cos(o)*h,r.vy=Math.sin(o)*h,r.color=e.polarity?16750704:5556991,r.start=e.time,r.size=this.rng.integer(1,3),r.life=i?.22:this.rng.integer(15,42)/100,r.inward=i}}}const Ie=["bulwark","tender","anvil","prism","mirror","shard","scissor","skate","tessera","kite","halo"],Fe=[["#fff0ce","#d6a576","#9e6144","#462e30","#ffb34f","#ff6336"],["#edffff","#9bdedd","#4b9ead","#194459","#a0ffe7","#58edff"],["#fff1ff","#cfb8ed","#84699f","#392745","#edb2ff","#ff70b0"]];function Pe(l,e,t){if(t)return e+(t===2?3:0);const s=Ie.indexOf(l);return 6+(s<0?0:s<9?s:s+2*e)}function De(l){const e=document.createElement("canvas");e.width=e.height=1024;const t=e.getContext("2d"),s="#0b1222",i="#111a2a";for(let a=0;a<21;a++){const o=a<6,h=o&&a>=3,r=a-6,u=o?a%3:r<9?Math.floor(r/3):Math.floor((r-9)/2),f=r<9?r%3:3+(r-9)%2,[c,p,d,v,m,x]=Fe[u],g=h?x:m;t.save(),o?t.translate(168+336*u,h?360:120):t.translate(64+r%8*128,544+128*Math.floor(r/8));const b=o?1.18:1.27;t.scale(b,b),t.lineJoin="round";const T=t.createLinearGradient(-12,o?-64:-31,13,o?72:35);[c,p,d,v,p,c,d,v].forEach((L,w)=>T.addColorStop([0,.19,.33,.41,.44,.53,.71,1][w],L));const y=(L,w=T,S=s,F=1.6)=>{const H=new Path2D(L);w&&(t.fillStyle=w,t.fill(H)),F&&(t.strokeStyle=S,t.lineWidth=F,t.stroke(H))},E=(L,w=c,S=1.2)=>y(L,"",w,S),A=(L,w,S,F,H,xe=0,ye=2*Math.PI)=>{t.beginPath(),t.arc(L,w,S,xe,ye),t.strokeStyle=F,t.lineWidth=H,t.stroke()},C=L=>{for(const w of[-1,1])t.save(),t.scale(w,1),L(),t.restore()},U=(L,w,S,F)=>{t.save(),t.translate(L,w),t.scale(S/10,F/16),y("M0 -16L10 -2L0 16L-10 -2Z",v,c,1),y("M0 -13L7 -2L0 12L-7 -2Z",g,s,1),y("M0 -12L-6 -2L0 3L4 -2Z","#fffefa","",0),y("M0 3L7 -2L0 12Z",x,"",0),t.restore()},G=(L,w,S)=>{A(L,w,S*.55,s,S*1.1),A(L,w,S*.94,p,1.7),A(L,w,S*.68,d,2.2);for(let F=0;F<8;F++)A(L,w,S*.74,g,1.6,F*.785,F*.785+.41);A(L,w,S*.33,g,S*.44),A(L,w,S*.14,c,S*.23)};if(!o)C(()=>{if(f===3)y("M3 -5L35 -31L29 -2L14 16L10 27L5 15Z"),y("M13 -7L31 -24L21 -2L10 9Z",v),E("M13 1L26 -16",m,2),y("M18 8L37 -9L27 10L14 19Z",d);else if(f===4)A(0,0,29,v,9,-1.37,1.37),A(0,0,31,p,3,-1.32,1.32),A(0,0,27,g,1.8,-1.15,.26),y("M7 -4L32 -16L37 2L29 16L18 6L6 5Z"),U(29,0,4,10);else if(u===0){const L=["M3 -19L23 -25L39 -14L42 4L28 19L17 13L10 25L3 17Z","M5 -6L16 -23L28 -21L33 -13L31 16L20 24L13 20L11 9L3 8Z","M0 -20L32 -24L44 -11L43 13L31 24L21 19L12 30L0 23Z"][f];y(L),y("M10 -10L21 -17L29 -11L27 7L18 14L9 9Z",v);for(let w=0;w<3;w++)E("M16 "+(-8+w*5)+"l9 -2",w===1?g:d,2.4);f!==1&&y("M31 -15L38 -10L39 4L32 11Z",d),f===2&&G(30,1,9),f===1&&E("M19 -19L26 -17L27 -2",c,1.5)}else u===1?(f===0&&y("M2 9L15 -25L37 -33L29 0L12 21Z"),f===1&&y("M3 -4Q18 -30 38 -18Q27 -16 32 3Q25 20 8 15L18 0Z"),f===2&&y("M4 5L29 -38L24 -6L36 -15L21 14L6 30Z"),y("M8 9L17 -12L26 -16L20 2Z",v),E("M10 11L23 -11",m,2),f===0&&U(21,-10,4,12),f===1&&A(0,0,22,m,1.4,-1.8,1.1)):(y(["M4 -14L40 -34L28 -5L17 3L31 29L8 15Z","M0 -11L39 -15L27 -6L42 1L18 6L8 22Z","M4 -23L19 -29L37 -19L26 -8L42 9L23 8L13 26L2 13Z"][f]),y("M7 -8L30 -14L19 -2L11 12Z",v),E("M11 4L22 -8L16 2",g,1.8),f===2&&y("M17 12L33 13L25 23Z",p))}),y(u===0?"M-12 -15L0 -23L12 -15L13 8L0 23L-13 8Z":"M0 -25L13 -4L7 14L0 28L-7 14L-13 -4Z",T),u===0?G(0,1,10):U(0,1,8,16);else if(u===0)C(()=>{y("M0 -42L36 -55L84 -38L111 -6L92 29L49 41L20 61L0 45Z",v),y("M9 -29L44 -67L72 -58L72 -42L48 -23L36 18L18 26Z"),t.save(),t.translate(h?18:0,h?-12:0),y("M50 -35L86 -48L110 -29L115 3L104 32L85 45L57 27L49 4Z"),y("M64 -23L88 -35L101 -24L106 4L92 25L69 21L60 5Z",i);for(let L=0;L<5;L++)E("M70 "+(-16+L*7)+"l26 -6",h?x:d,3.8);y("M53 -16L65 -7L73 33L65 54L53 48L48 13Z"),E("M60 7L64 38",g,3),t.restore(),h&&(y("M22 24L47 19L53 63L42 83L28 70Z"),E("M35 35L42 70",x,5),y("M29 -36L41 -84L52 -78L46 -46Z",d)),G(47,-12,17),y("M1 -35L21 -48L35 -26L33 24L12 57L0 52Z"),E("M18 -36L26 -23L24 18L11 36",c,2)}),G(0,2,h?36:26),h&&U(0,2,13,24);else if(u===1){A(0,0,61,v,9),A(0,0,64,p,2);for(let L=0;L<12;L++)A(0,0,60,g,2.8,L*.524,L*.524+.29);C(()=>{y("M10 11Q61 -68 110 -47Q68 -32 81 20Q66 55 20 49L37 24Z"),y("M18 22Q63 -43 87 -38Q58 -10 70 17L44 35Z",v),E("M30 25Q54 -13 74 -26Q52 11 62 19L44 29",m,2);for(let L=0;L<3;L++)t.save(),t.translate(51+22*L,4-L*10),t.rotate(.36+L*.23),h&&t.translate(9,-25),U(0,0,8-L,h?40-L*4:26-L*4),t.restore();h&&(A(0,0,87,p,2.5,-1.4,1.34),y("M62 35Q117 35 130 -7L119 37L75 56L41 58Z"),U(88,27,8,19)),y("M0 -48L29 -35L43 -4L25 40L0 65L8 23L14 0L3 -30Z")}),U(0,-52,10,h?37:24),G(0,0,29),U(0,0,h?20:15,h?50:35)}else C(()=>{y("M5 -21L56 -30L99 -12L71 17L32 37L8 25Z",v),t.save(),t.rotate(h?-.23:.07),y("M12 11L51 -26L125 -57L103 -21L67 4L46 29L27 24Z"),y("M30 10L63 -19L111 -45L89 -19L53 2L43 20Z",i),E("M38 10L63 -13L96 -33L79 -15",m,2.5),y("M59 12L94 -15L119 -19L93 5Z",p),t.restore(),y(h?"M22 5L68 11L125 72L74 56L39 32L31 55Z":"M22 5L68 11L91 46L57 32L31 55Z"),E(h?"M45 16L71 24L106 60L67 38":"M45 16L68 22L80 36",x,3),U(46,-5,10,21),h&&y("M19 -26L40 -83L54 -63L34 -32Z",p),y("M0 -55L25 -32L37 -6L16 31L5 60L0 32Z"),E("M9 -37L25 -4L15 23",g,2)}),U(0,0,h?22:16,h?53:38),h&&U(0,0,9,29);t.restore()}const n=l.createTexture();if(!n)throw new Error("无法分配机体图集");return l.bindTexture(l.TEXTURE_2D,n),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,e),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAX_LEVEL,3),l.generateMipmap(l.TEXTURE_2D),n}const me=[-1,1],Be=[16759928,9761242,14200831],Oe=[16740669,14876663,16746438];function Ne(l){return!l?.sector||!l.voyage?0:Math.min(1,l.sector.elapsed/(l.voyage.flight*j))}function Ge(l,e,t,s,i){const n=s?2:[3,6,12][i];let a=0;for(let o=0;o<e.impacts.length&&a<n;o++){const{x:h,y:r,time:u,damage:f,angle:c}=e.recentImpact(o),p=Math.min(9,f),d=(t-u)/(.105+.016*p);if(d<0||d>=1||!p)continue;a++;const v=(1-d)**1.4,m=7+p*3.2,x=p<4?12315131:p<6?16766859:15777535;if(l.push(h,r,m*(1.2-d*.52),1.3+p*.22,x,.9*v,1,c),l.push(h,r,m*.66,2,16774878,.92*v,1,c+1.57),s)continue;const g=Math.min(5+i*4,2+p);for(let b=0;b<g;b++){const T=c+b*6.283/g,y=m*(.35+d*(b%2?1.12:1.8));l.push(h+Math.cos(T)*y,r+Math.sin(T)*y,m*(.16+.19*(1-d)),.94+p*.08,b%2?x:16771791,v*.97,1,T)}p>=5&&l.push(h,r,m*(.45+d),m*(.26+d*.78),x,.35*v,4,c),p>=7&&l.push(h,r,m*.41,m*.41,16775898,.92*v,6,-c)}}function qe(l,e,t,s,i,n,a){const o=(n-e.upgrade)/.62,h=(n-e.struck)/.3,r=(n-e.evade)/.24;for(const u of me){const f=t+u*(19+i*.8);if(h>=0&&h<1){if(l.push(f,s+5,7,20,16732751,.93*(1-h),1,-u*.53),l.push(t+u*(31+i),s,2.3,14,16750720,1-h,2,-u*.34),!a)for(let c=0;c<3;c++)l.push(f+u*(9+h*21),s+h*(c-1)*38,5,1.6,16748912,1-h,1,u*(c-1)*.98)}else if(r>=0&&r<1)for(let c=0;c<2;c++)l.push(f+u*(9+c*6),s+(a?0:r*28-15)+c*6,1.8,18-c*4,9895906,(1-r)*.97,1,-u*.31);if(o>=0&&o<1){const c=Math.sin(Math.PI*o);if(l.push(f,s+5,4,23,16768645,c,1,-u*.48),!a)for(let p=0;p<3;p++){const d=(o+p*.16)%1;l.push(f+u*(5+12*d),s+26-67*d,6+p*1.7,7+p,16772012,c*(1-d),6,d*1.4)}}}if(!a&&o>=0&&o<1){const u=23+o*40;l.push(t,s,u,u*.56,16768656,.43*(1-o),4)}}function Ze(l,e,t,s,i,n,a,o,h){const r=h?0:o,u=i?Oe[s]:Be[s],f=n.warning,c=f?Math.max(0,1-(f.release-n.combatTick)/f.pattern.warning):0,p=Math.max(0,1-(o-(a?.discharge??-100))/.24),d=(o-(a?.shift??-100))/.8,v=.26+.11*Math.cos(r*4)+c*.52+p*.38,m=i?8:4;for(let x=0;x<m;x++){const g=x*Math.PI*2/m+r*(i?-.83:.35),b=(i?45:32)-c*9,T=Math.cos(g)*b,y=Math.sin(g)*b;s===0&&l.push(e+T,t+y,i?8:5,2,u,v,2,g+1.57),s===1&&l.push(e+T*1.48,t+y*.82,3,i?10:7,u,v,1,g),s===2&&l.push(e+T,t+y,i?15:9,1.6,u,v,1,g+.65)}if(!h&&d>=0&&d<1)for(let x=0;x<16;x++){const g=x*.3927+d*.6,b=27+d*95;l.push(e+Math.cos(g)*b,t+Math.sin(g)*b*.71,15,2.4,u,.84*(1-d),1,g)}if(!(!f&&!p))for(const x of me){const g=s===0?47:s===1?51:46,b=s===0?-12:s===1?i?-19:4:-5,T=5+c*9+p*(i?18:10);if(l.push(e+x*g,t+b,T,T,u,.62,s===0?4:s===1?1:6,s===2?x*.69:0),p&&!h){const y=i?5:2;for(let E=0;E<y;E++){const A=(E-(y-1)*.5)*.37+(s===2?x*.68:0);l.push(e+x*g+Math.sin(A)*15,t+b+Math.cos(A)*15,2.1,p*(i?30:19),u,.85*p,1,-A)}}}}const X=13820653,B=1584198,He=7968434,$=16176792,se=[-1,1];function Ve(l){const e=l.ranks,t=(...i)=>i.reduce((n,a)=>n+(e[a]??0),0),s=l.metrics.cards;return{level:s,span:Math.min(13,s*.85),inlays:s?1+(s-1)%5:0,finish:Math.floor(Math.max(0,s-1)/5),speed:t("vernier"),gun:t("rapid","power","phase-lance","charge-cannon","breach-charge","anchor-sight","prismatic-fork"),shield:t("impact-gel","absorption-mesh","recovery-cycle","deep-cell","convert","scrap-reclaimer"),phase:t("phase-switch","phase-key","ion-sieve","phase-clock","phase-vent","residue","burst","overload","return-coil")}}function We(l,e,t,s){if(!t.speed)return;const i=13+t.span*.6;for(let n=1;n<e.length;n++){const a=e[n-1],o=e[n],h=o.x-a.x,r=o.y-a.y;if(!h&&!r)continue;const u=Math.hypot(h,r),f=Math.atan2(r,h),c=n/e.length;for(const p of se){const d=(a.x+o.x)/2+p*i,v=(a.y+o.y)/2+21;l.push(d,v,u*.59,1+t.speed*c,s,.42*c,2,f),t.speed>1&&l.push(d+p*5,v+4,u*.57,1.35,14862079,.5*c,2,f)}}}function Ke(l,e,t,s,i,n){const{level:a,span:o,inlays:h,finish:r,speed:u,gun:f,shield:c,phase:p}=i,d=[10013159,14993816,12758527,9629400,16767652][r%5],v=.84+.12*Math.sin(n*8);for(const m of se){const x=(g,b,T,y,E,A,C=0,U=1)=>l.push(e+m*g,t+b,T,y,E,U,A,m*C);if(x(13+o*.6,21,3+u,7+u*4,s,1,0,.64*v),x(13+o*.6,18,1.7,5+u*2,X,1),x(14+o*.5,6,8+o*.24,21+o*.4,B,1,-.64),x(14+o*.5,5,7+o*.24,19+o*.4,X,1,-.64),x(16+o*.52,8,3.8,14,He,1,-.64),x(16+o*.5,9,1.15,12,d,2,-.64,.93),x(11+o*.52,14,2.7,8,B,1,-.29),x(11+o*.52,14,1.35,6,s,1,-.29,v),a){x(19+o,16,3,9,d,1,-.48),x(20+o,16,1.3,7,B,1,-.48),x(20+o,7,4+o*.12,12+o*.35,d,1,-.24),x(20+o,8,2.1,9,B,1,-.24);for(let g=0;g<h;g++)x(12+g*2.65+o*.44,4+g*2.3,1.25,3.9,d,2,.46)}c&&(x(10,-4,5,12+Math.min(5,c),6981279,3,-.22),x(10,-6,2.1,8,s,1,-.22)),f&&(x(16+o*.5,-4,2.7,10+Math.min(8,f),B,3),x(16+o*.5,-7,1.25,8+Math.min(7,f),$,1)),u&&(x(13+o*.6,13,5,7+u*2,B,3),x(13+o*.6,14,2.8,6+u,s,1)),p&&(x(7,-13,2.7,10+Math.min(6,p),14072570,1,-.28),x(7,-13,1.15,6,X,1,-.28)),r>0&&(x(23+o,12,3,10+Math.min(r,5)*2,d,1,-.46),x(24+o,14,1.4,8,s,1,-.46)),r>1&&x(12,-11,2,13,d,1,-.52)}l.push(e,t-3,13,28+Math.min(5,a),X,1,1),l.push(e,t-5,8,20,B,1,1),l.push(e,t-14,4,8,s,.91,1),l.push(e,t-20,1.5,9,$,.94,1),l.push(e,t+17,2.5,7,B,1,1),l.push(e,t+17,1.4,5,s,v,1),l.push(e,t,11,11,463646,1,0)}function Xe(l,e){const t=e.x/P,s=e.y/P,i=Math.min(10,e.launchBonus??0),n=Math.atan2(e.vx,-e.vy),a=7+i*1.5;if(i){if(l.push(t,s+4,3.2+i*.38,a+3,9559023,.38,1,n),l.push(t,s,2.8+i*.2,a,10350571,.95,1,n),i>=2)for(const o of se)l.push(t+o*(3.4+.23*i),s+3,1.2,3+i*.8,$,.92,1,n+o*.22);i>=4&&l.push(t,s+a*.77,2,5,13417471,.85,1,n)}l.push(t,s,1.9,a*.86,i?16775137:11982313,1,i?1:2,n)}const Qe=`#version 300 es
precision highp float;
`,ze=`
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
}`;class ve{program;uniforms=new Map;constructor(e,t,s,i=ze){const n=e;this.gl=n;const a=n.createProgram();if(!a)throw new Error("WebGL2 无法分配程序");this.program=a;for(const[o,h]of[[n.VERTEX_SHADER,i],[n.FRAGMENT_SHADER,s]]){const r=n.createShader(o);if(!r)throw new Error("WebGL2 无法分配着色器");if(n.shaderSource(r,Qe+h),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw new Error(`${t}: ${n.getShaderInfoLog(r)}`);n.attachShader(a,r),n.deleteShader(r)}if(n.linkProgram(a),!n.getProgramParameter(a,n.LINK_STATUS))throw new Error(`${t}: ${n.getProgramInfoLog(a)}`)}gl;use(){this.gl.useProgram(this.program)}location(e){return this.uniforms.has(e)||this.uniforms.set(e,this.gl.getUniformLocation(this.program,e)),this.uniforms.get(e)}float(e,t){this.gl.uniform1f(this.location(e),t)}vec2(e,t,s){this.gl.uniform2f(this.location(e),t,s)}rect(e,t,s,i){this.gl.uniform4f(this.location("uRect"),e,t,s,i)}texture(e){this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,e),this.gl.uniform1i(this.location("uTexture"),0)}}class Q{texture;framebuffer;width;height;constructor(e,t,s){this.width=Math.max(1,t),this.height=Math.max(1,s);const i=e.createTexture(),n=e.createFramebuffer();if(!i||!n)throw new Error("WebGL2 无法分配渲染缓冲");if(this.texture=i,this.framebuffer=n,e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,this.width,this.height),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("渲染缓冲不完整")}destroy(e){e.deleteTexture(this.texture),e.deleteFramebuffer(this.framebuffer)}}const je=`
uniform vec2 uField;
uniform float uTime;
layout(location=0) in vec4 aRect;
layout(location=1) in vec4 aColor;
layout(location=2) in vec4 aMotion;
out vec2 vLocal;
out vec2 vAtlas;
out vec4 vColor;
flat out float vKind;
const vec2 corners[6] = vec2[6](vec2(-1,-1),vec2(-1,1),vec2(1,-1),vec2(1,-1),vec2(-1,1),vec2(1,1));
void main() {
    vLocal=corners[gl_VertexID];
    vColor=aColor;
    vKind=aMotion.x;
    vAtlas=vec2(0.);
    if(vKind>=10.) {
        float id=vKind-10.;
        vec2 uv=vLocal*.5+.5;
        if(id<6.) vAtlas=(vec2(mod(id,3.),floor(id/3.))+uv)*vec2(336.,240.)/1024.;
        else {
            id-=6.;
            vAtlas=(vec2(mod(id,8.),floor(id/8.))+uv)*.125+vec2(0.,480./1024.);
        }
    }
    vec2 xy=aRect.xy;
    if (aMotion.z != 0. || aMotion.w != 0.) xy=mod(xy+uTime*aMotion.zw+uField,uField);
    float c=cos(aMotion.y), s=sin(aMotion.y);
    // Scale in local space first, then rotate the complete rectangle.
    xy+=mat2(c,s,-s,c)*(vLocal*aRect.zw);
    gl_Position=vec4(xy/uField*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`,Ye=`
in vec2 vLocal;
in vec2 vAtlas;
uniform sampler2D uTexture;
in vec4 vColor;
flat in float vKind;
out vec4 frag;
void main() {
    if (vKind>=10.) { frag=texture(uTexture,vAtlas)*vColor.a; return; }
    vec2 p=abs(vLocal);
    float d=length(vLocal);
    if (vKind==1.) d=p.x+p.y;
    if (vKind==2.) d=max(p.x,p.y);
    if (vKind==3.) d=max(p.y, p.x*.87+p.y*.5);
    if (vKind==4.) d=abs(d-.80)*5.;
    if (vKind==5.) d=max(max(-vLocal.y, vLocal.y*.55+p.x*1.14), vLocal.y*.87-p.x*.58);
    if (vKind==6.) d=max(p.x,p.y)+min(p.x,p.y)*1.85;
    if (vKind>=7.) {
        // The outer 20% is dark separation only. The luminous edge stays at the physics radius.
        d*=1.20;
        p*=1.20;
        float rim=smoothstep(.69,.82,d);
        float mark=vKind==7. ? d : p.x+p.y;
        float light=1.-smoothstep(.44,.63,mark);
        float alpha=(1.-smoothstep(1.10,1.20,d))*vColor.a;
        vec3 tint=mix(vColor.rgb*.54,vColor.rgb,max(rim,light));
        vec3 coreColor=mix(tint,vec3(1.),light*.47);
        frag=vec4(mix(coreColor,vec3(.019,.031,.062),smoothstep(.92,1.,d))*alpha,alpha);
        return;
    }
    float alpha=(1.-smoothstep(1.10,1.20,d))*vColor.a;
    float core=(1.-smoothstep(.32,.75,d))*float(vKind<2.)*.40;
    frag=vec4(mix(vColor.rgb,vec3(.94,.98,1.),core)*alpha,alpha);
}`;function Je(l){return new ve(l,"geometry",Ye,je)}class z{data;buffer;vao;gl;count=0;constructor(e,t){this.gl=e,this.data=new Float32Array(t*12);const s=e.createBuffer(),i=e.createVertexArray();if(!s||!i)throw new Error("WebGL2 无法分配实例缓冲");this.buffer=s,this.vao=i,e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW);for(let n=0;n<3;n++)e.enableVertexAttribArray(n),e.vertexAttribPointer(n,4,e.FLOAT,!1,48,n*16),e.vertexAttribDivisor(n,1);e.bindVertexArray(null)}reset(){this.count=0}push(e,t,s,i,n,a,o,h=0,r=0,u=0){const f=this.count*12;if(f>=this.data.length)throw new Error("实例超过渲染容量");const c=this.data;c[f]=e,c[f+1]=t,c[f+2]=s,c[f+3]=i,c[f+4]=(n>>>16)/255,c[f+5]=(n>>>8&255)/255,c[f+6]=(n&255)/255,c[f+7]=a,c[f+8]=o,c[f+9]=h,c[f+10]=r,c[f+11]=u,this.count++}upload(){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.buffer),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,this.data,0,this.count*12)}draw(){return this.count?(this.gl.bindVertexArray(this.vao),this.gl.drawArraysInstanced(this.gl.TRIANGLES,0,6,this.count),this.gl.bindVertexArray(null),!0):!1}}const $e=`in vec2 vUv;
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
`,et=`in vec2 vUv;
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
`,tt=`in vec2 vUv;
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
`,st=`in vec2 vUv;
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
`,it=`in vec2 vUv;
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
`,nt=`in vec2 vUv;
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
`,at=`in vec2 vUv;
out vec4 frag;
uniform float uTime, uIntensity, uSeed, uQuality, uBiome, uJourney;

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

// A distant limb with a lit atmosphere, slow surface drift and inclined rings.
// Work in logical aspect, independent of the letterboxing and device resolution.
vec3 planet(vec3 sky, vec2 uv, vec2 center, float radius, vec3 albedo, float tilt, bool rings) {
    vec2 q=(uv-center)*vec2(1.33333,1.)/radius;
    float r=length(q);
    if (r>2.18) return sky;
    float t=uTime*.017+uSeed*.013;
    float c=cos(tilt), s=sin(tilt);
    vec2 axis=mat2(c,-s,s,c)*q;
    float plane=length(axis*vec2(1.,4.35));
    float planetMask=1.-smoothstep(.994,1.004,r);
    float z=sqrt(max(0.,1.-dot(q,q)));
    vec3 n=vec3(q,z);
    float light=max(0.,dot(n,normalize(vec3(.78,-.54,.23))));
    float incidence=pow(max(0.,1.-z),3.);
    float haze=exp(-abs(r-1.)*19.)*(.08+.32*light);
    vec3 surface=vec3(.022,.032,.060);
    if (r<1.01) {
        vec2 map=vec2(axis.x*.9+t,axis.y*1.7+z*.21);
        float folds=noise(map*4.7);
        float textureValue=noise(map*9.+folds*1.65);
        if(uQuality>0.) textureValue+=noise(map*22.+folds*2.5)*.34;
        float stripes=.5+.5*sin(43.*map.y+folds*3.8+textureValue*.8);
        float land=mix(textureValue*.64+folds*.36,.5*textureValue+.39*stripes,rings ? .91:.12);
        surface+=albedo*((.13+.58*land)*(.18+.82*light)+incidence*(.04+.35*light));
    }
    vec3 col=mix(sky,surface,planetMask)+haze*albedo;
    if (rings && plane>1.12 && plane<2.13) {
        float tracks=.035+.08*smoothstep(1.24,1.30,plane)*(1.-smoothstep(1.71,1.75,plane));
        tracks*=.60+.22*cos(plane*71.)+.18*cos(plane*149.);
        tracks+=.105*exp(-abs(plane-1.91)*60.);
        tracks*=smoothstep(1.12,1.21,plane)*(1.-smoothstep(1.92,2.13,plane));
        col+=tracks*(axis.y>0. ? 1.:1.-planetMask)*(.38+light)*mix(albedo,vec3(.55,.62,.73),.55);
    }
    return col;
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
    float time=uTime*.023;
    // The three layers fade in independently over a single sector.
    float rise=smoothstep(.08,.48,uJourney);
    float transit=smoothstep(.34,.77,uJourney);
    float dusk=smoothstep(.63,1.,uJourney);
    vec3 lightColor=uBiome<1.5 ? vec3(.51,.213,.073) :
        (uBiome<2.5 ? vec3(.09,.41,.35) : vec3(.31,.145,.44));
    vec2 sun=vec2(uBiome<1.5?.78:.23,.34-.23*rise+.038*sin(time));
    vec2 delta=(p-sun)*vec2(1.333,1.);
    float distanceToSun=length(delta);
    c+=rise*lightColor*(.28*exp(-distanceToSun*5.)+
        .19*exp(-abs(delta.y)*88.-abs(delta.x)*8.)+.36*exp(-distanceToSun*51.));
    c*=1.-dusk*.13;
    if (uBiome>.5 && uBiome<1.5) {
        // Iron-rich moon above the foundry, glowing only at grazing angles.
        c=planet(c,p,vec2(.09+.025*sin(time),.29+.04*cos(time)),.32+.07*transit,vec3(.51,.245,.135),.36,false);
        float gas=noise(p*vec2(3.,9.)+vec2(-time,.0));
        c+=vec3(.087,.031,.012)*gas*exp(-abs(p.y-.21-.08*sin(5.*p.x+time))*10.);
    } else if(uBiome>1.5 && uBiome<2.5) {
        c=planet(c,p,vec2(.78+.04*cos(time),.25+.03*sin(time)),.226+.062*transit,vec3(.24,.46,.53),-.42,true);
        float folds=noise(vec2(p.x*7.+time,p.y*1.8));
        float curtain=p.y-.26-.08*sin(p.x*6.3+time)-.045*folds;
        c+=vec3(.046,.145,.125)*exp(-abs(curtain)*13.)*(.4+.6*folds);
    } else if(uBiome>2.5) {
        c=planet(c,p,vec2(.17+.035*sin(time),.23+.036*cos(time)),.208+.05*rise,vec3(.345,.25,.55),.42,true);
        vec2 uv=(p-vec2(.89,.34+.022*cos(time)))*vec2(1.333,1.);
        float d=length(uv);
        float jet=exp(-abs(uv.y+uv.x*.47)*58.);
        c+=vec3(.25,.16,.37)*(.42*exp(-abs(d-.135)*48.)+.26*jet);
        c=mix(vec3(.023,.018,.044),c,smoothstep(.124,.135,d));
    }
    if (transit>0. && p.y<.72) {
        // Backlit satellite crossing the sun, with a thin crescent and orbital dust.
        vec2 m=delta-vec2((uBiome<1.5 ? -1.:1.)*(.24-.22*transit+.06*cos(time)),.045*sin(time*.88));
        float r=.045+.027*transit;
        float dist=length(m);
        float limb=1.-smoothstep(r-.002,r+.001,dist);
        float shade=1.-smoothstep(r*.93,r*1.05,length(m+vec2(.012,-.006)));
        c=mix(c,vec3(.019,.018,.038)+lightColor*(1.-shade)*.39,limb*transit);
        c+=lightColor*transit*.14*exp(-abs(dist-r)*126.);
        vec2 axis=p-vec2(.51,.29);
        float curve=axis.y+.32*axis.x+.38*axis.x*axis.x+.02*cos(time);
        float tracks=abs(curve+.035*sin(4.*axis.x+time));
        float knots=.56+.44*sin(199.*axis.x+time*3.);
        c+=dusk*lightColor*(.17*exp(-tracks*115.)+.085*exp(-abs(tracks-.035)*93.)*knots);
        if(uQuality>0.)c+=dusk*lightColor*.13*noise(axis*vec2(32.,8.)+time)*exp(-tracks*13.);
    }
    // Keep the lower flight corridor quiet. Extra motion follows reduced-motion time.
    c*=1.-smoothstep(.44,.94,p.y)*.29;
    frag = vec4(min(c,vec3(.31,.34,.37)), 1.);
}
`,ot=`in vec2 vUv;
out vec4 frag;
uniform float uIntensity, uPolarity, uTime;
void main() {
    float d = abs(vUv.y*2.-1.);
    float alpha = exp(-d*d*8.) * (.50+.50*vUv.x) * uIntensity;
    float threads = .8 + .2*cos(d*22.+vUv.x*5.-uTime*8.);
    vec3 c = mix(vec3(.22,.62,.95),vec3(1.,.46,.26),uPolarity)*threads*alpha;
    frag = vec4(c,alpha*.83);
}
`,rt={beam:$e,bloom:et,dissolve:tt,resonance:st,shield:it,shockwave:nt,starfield:at,trail:ot},{width:_,height:I,playerRadius:ct}=ce,k=P,O=[5556991,16750704],Y=[_/2,I/2,_,I];class vt{gl;canvas;programs;drawCalls=0;geometry;atlas;icons;particles;fixtureBolts;fixtureParticles;scene=null;glow=null;fixtureTier=-1;frame=null;constructor(e){this.canvas=e;const t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1});if(!t)throw new Error("当前浏览器无法建立 WebGL2 上下文。");this.gl=t,this.programs=new Map(Ce.map(s=>[s,new ve(t,s,rt[s])])),this.geometry=Je(t),this.atlas=De(t),this.icons=new z(t,2048),this.particles=new z(t,721),this.fixtureBolts=new z(t,1e4),this.fixtureParticles=new z(t,2e4),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0)}resize(e,t){const s=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);this.canvas.width=Math.min(s,Math.max(2,Math.round(e))),this.canvas.height=Math.min(s,Math.max(2,Math.round(t))),this.scene?.destroy(this.gl),this.scene=null,this.dropGlow()}dropGlow(){for(const e of this.glow??[])e.destroy(this.gl);this.glow=null}bind(e,t=!1){const s=this.gl;s.bindFramebuffer(s.FRAMEBUFFER,e?.framebuffer??null);const i=e?.width??this.canvas.width,n=e?.height??this.canvas.height;t&&s.clear(s.COLOR_BUFFER_BIT);const a=Math.min(i/_,n/I);s.viewport(Math.floor((i-_*a)/2),Math.floor((n-I*a)/2),Math.floor(_*a),Math.floor(I*a))}quad(e,t,s){const i=this.programs.get(e.name),n=this.frame;i.use(),i.rect(...e.rect),i.vec2("uField",_,I),i.float("uAngle",e.angle??0),i.float("uAge",e.age??0),i.float("uTime",n.reduced?0:n.time),i.float("uIntensity",e.power),i.float("uPolarity",e.polarity??n.polarity),i.float("uSeed",n.seed%1021),i.float("uQuality",K[n.quality].index),e.name==="starfield"&&i.float("uJourney",Ne(n.view));const a=n.view?.voyage?.biome;i.float("uBiome",a==="foundry"?1:a==="aurora"?2:a==="rift"?3:0),t&&i.texture(t),s?.(i),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.drawCalls++}loadFixture(e){if(e===this.fixtureTier)return;this.fixtureTier=e;const[t,s]=_e[e],i=new le(4621,"visual");for(const[n,a,o]of[[this.fixtureParticles,s,!1],[this.fixtureBolts,t,!0]]){n.reset();for(let h=0;h<a;h++){const r=i.integer(0,_-1),u=i.integer(0,I-1),f=o?4:1.35;n.push(r,u,f,f,O[h%2],o?.9:.28,o?h%2:0,0,i.integer(-16,16),i.integer(8,55))}n.upload()}}drawBatch(e,t=!1){this.geometry.use(),this.geometry.texture(this.atlas),this.geometry.vec2("uField",_,I),this.geometry.float("uTime",t&&!this.frame.reduced?this.frame.time%100:0),e.draw()&&this.drawCalls++}segment(e,t,s,i,n,a,o){return{name:e,rect:[(t+i)/2,(s+n)/2,Math.max(1,Math.hypot(i-t,n-s)),a],angle:Math.atan2(n-s,i-t),power:o}}visualQuads(e){const t=[],{view:s,effect:i,time:n,feedback:a,intensity:o,reduced:h}=e,r=n%1.65,u=(f,c,p,d,v)=>{if(!c)return;const m=n-c.time;m<0||m>=d||t.push({name:f,rect:[c.x,c.y,p,p],polarity:c.polarity,age:m,power:v*o*(h?.58:1)})};if(i==="battle"&&s&&a){const f=s.player.x/k,c=s.player.y/k,p=s.player.polarity,d=s.ranks.vernier??0,v=a.trail.slice(-Math.min(24,K[e.quality].trail+d*3));if(!h)for(let g=1;g<v.length;g++){const b=v[g-1],T=v[g];(b.x!==T.x||b.y!==T.y)&&t.push(this.segment("trail",b.x,b.y+13,T.x,T.y+13,6+(17+d*4)*g/v.length,(.28+.065*d)*o*g/v.length))}const m=s.voyage?.guard,x=m!==void 0||s.sector?.bossPhase===2&&s.voyage?.protection===void 0;if(s.enemy&&x&&!h&&t.push({name:"shield",rect:[s.enemy.x/k,s.enemy.y/k,420,420],polarity:m??1,age:1,power:.26*o}),(s.invulnerable||s.resonanceTicks||a.shield&&n-a.shield.time<.2)&&t.push({name:"shield",rect:[f,c,112,112],polarity:p,age:a.shield?n-a.shield.time:1,power:o*(h?.44:.8)}),a.beam&&n-a.beam.time<.085){const g=a.beam;t.push(this.segment("beam",g.x,g.y-12,g.x,g.y-49,18,.6*o))}return u("resonance",a.burst,740,.72,.95),u("dissolve",a.ghost,94,.43,.9),t}if(i==="shield"&&t.push({name:i,rect:[500,385,384,384],age:r,power:o}),i==="resonance"&&t.push({name:i,rect:[500,385,690,690],age:Math.min(.7,r*.47),power:o}),i==="dissolve"&&t.push({name:i,rect:[500,360,340,340],age:r*.26,power:o}),i==="beam"&&t.push(this.segment("beam",180,440,823,278,110,o*(r<.58?.2:.94))),i==="trail")for(let f=0;f<15;f++){const c=190+40*f,p=410+Math.sin(f*.34+n*1.3)*73;t.push(this.segment("trail",c,p,c+40,410+Math.sin((f+1)*.34+n*1.3)*73,24+f*2,o*(f+1)/16*(h?.45:.92)))}return i==="bloom"&&(t.push({name:"shield",rect:[380,375,240,240],polarity:0,power:o}),t.push({name:"shield",rect:[620,375,240,240],polarity:1,power:o}),t.push({name:"resonance",rect:[500,375,420,420],age:.24,power:o*.75})),t}composite(e,t,s){const i=this.gl;if(t===0||!e.length)return;const n=Math.max(2,Math.round(_*t)),a=Math.max(2,Math.round(I*t));this.glow&&this.glow[0].width!==n&&this.dropGlow(),this.glow??=[new Q(i,n,a),new Q(i,n,a),new Q(i,n,a)];const[o,h,r]=this.glow;this.bind(o,!0);for(const f of e)this.quad(f);const u=(f,c,p)=>{this.bind(c,c!==null),this.quad({name:"bloom",rect:Y,power:s},p.texture,d=>{d.float("uStage",f),d.vec2("uResolution",p.width,p.height)})};u(0,h,o),u(1,r,h),u(2,h,r),i.blendFunc(i.ONE,i.ONE),u(3,null,h),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA)}world(e){const t=e.view,s=this.icons;if(s.reset(),t){if(t.warning)for(const r of t.warning.paths){const u=r.x/k,f=r.y/k,c=r.vx*140/k,p=r.vy*140/k;s.push(u+c/2,f+p/2,Math.hypot(c,p)/2,.72,O[r.polarity],.42,2,Math.atan2(p,c)),s.push(u,f,3,3,O[r.polarity],.85,r.polarity)}t.voyage?.biome==="foundry"&&(s.push(500,540,59,1.1,14857332,.37,2),s.push(442,622,1,83,14857332,.26,2),s.push(558,622,1,83,14857332,.26,2));for(const r of t.enemies??(t.enemy?[t.enemy]:[])){const u=r.x/k,f=r.y/k,c=t.sector?.bossPhase??0,p=r.kind??"bulwark",d=t.voyage?.biome,v=d==="aurora"?1:d==="rift"?2:0,m=Pe(p,v,c),x=(r.radius??24*k)/k,g=Math.min(57,22+x);s.push(u,f,c?142:g,c?101:g,16777215,1,10+m),c?Ze(s,u,f,v,c===2,t,e.feedback,e.time,e.reduced):s.push(u-19+19*r.hp/r.maxHp,f-g*.87-3,19*r.hp/r.maxHp,1.7,16750704,1,2)}e.feedback&&Ge(s,e.feedback,e.time,e.reduced,K[e.quality].index);const i=t.player.x/k,n=t.player.y/k,a=O[t.player.polarity],o=Ve(t);e.feedback&&!e.reduced&&We(s,e.feedback.trail,o,a);for(const r of t.friendly)Xe(s,r);Ke(s,i,n,a,o,e.reduced?0:e.time),e.feedback&&qe(s,e.feedback,i,n,o.span,e.time,e.reduced);const h=ct/.8;s.push(i,n,h,h,a,1,4),s.push(i,n,2,2,16777215,1,0);for(const r of t.hostile){const u=r.x/k,f=r.y/k,c=r.radius/k,p=O[r.polarity],d=Math.atan2(r.vy,r.vx);switch(r.silhouette){case"dart":s.push(u-1.2*c*Math.cos(d),f-1.2*c*Math.sin(d),2.5*c,1.12*c,p,.68,1,d);break;case"lens":s.push(u,f,1.12*c,1.86*c,p,.58,3,d);break;case"halo":s.push(u,f,1.92*c,1.92*c,p,.72,4);break;case"star":s.push(u,f,1.88*c,1.88*c,p,.72,6,d);break}}for(const r of t.hostile){const u=r.radius/k*1.2;s.push(r.x/k,r.y/k,u,u,O[r.polarity],1,7+r.polarity)}}else if(e.effect==="silhouettes"){const i=e.reduced?.6:.55+.25*Math.sin(e.time*2),n=11454167,a=4810107,o=1056301;s.push(130,430,58,64,n,1,5),s.push(130,421,22,31,a,1,5),s.push(130,430,12,12,O[e.polarity],1,4),s.push(310,430,62,36,n,1,3),s.push(310,430,44,18,a,1,3),s.push(310,430,16,3,16750704,i,2),s.push(443,425,25,44,n,1,5,-.75),s.push(517,425,25,44,n,1,5,.75),s.push(480,430,29,45,a,1,3),s.push(480,439,14,8,16750704,i,1),s.push(617,417,16,52,n,1,3,-.22),s.push(683,417,16,52,n,1,3,.22),s.push(650,449,40,25,a,1,3),s.push(650,443,16,9,16750704,i,1),s.push(854,425,97,69,a,1,3),s.push(854,425,77,53,n,1,3),s.push(854,425,65,44,o,1,3),s.push(854,425,26,26,14268671,i,4),s.push(806,424,12,12,5556991,i,0),s.push(902,424,12,12,16750704,i,1)}else(e.effect==="shield"||e.effect==="shockwave")&&(s.push(500,e.effect==="shield"?385:405,48,48,11454167,1,5),s.push(500,e.effect==="shield"?385:405,12,12,O[e.polarity],1,4));s.upload(),this.drawBatch(s)}draw(e){this.frame=e,this.drawCalls=0;const t=K[e.quality],{reduced:s,time:i,effect:n}=e;this.loadFixture(e.density);const a=n==="shockwave",o=e.feedback?.wave,h=a?i%1.3*.37:o?i-o.time:1,r=h<.47&&h>=0,u={name:"starfield",rect:Y,power:s?.6:1};if(r&&t.distortion&&!s){const c=Math.round(Math.min(this.canvas.width,this.canvas.height*_/I));this.scene??=new Q(this.gl,c,Math.round(c*I/_)),this.bind(this.scene,!0),this.quad(u),this.bind(null,!0),this.quad({name:"shockwave",rect:Y,power:e.intensity,age:h},this.scene.texture,p=>{p.vec2("uCenter",a?.5:o.x/_,a?.54:o.y/I),p.float("uOverlay",0)})}else this.bind(null,!0),this.quad(u);const f=this.visualQuads(e);for(const c of f)this.quad(c);if(this.composite(f,s?0:t.bloom,.67*e.intensity),this.drawBatch(this.fixtureParticles,!0),this.particles.reset(),e.feedback)for(const c of e.feedback.particles.slice(0,s?30:t.particles)){const p=i-c.start;if(p<0||p>=c.life)continue;const d=c.inward?c.life-p:p;this.particles.push(c.x+c.vx*d,c.y+c.vy*d,c.size,c.size,c.color,.52*(1-p/c.life),0)}if(r){const c=a?500:o.x,p=a?405:o.y,d=15+270*h/.47;this.particles.push(c,p,d/.8,d/.8,9555437,.35*(1-h/.47),4)}this.particles.upload(),this.drawBatch(this.particles),this.drawBatch(this.fixtureBolts,!0),this.world(e)}}export{ht as A,oe as B,pt as C,_e as D,Ce as E,mt as F,ge as M,K as Q,vt as S,fe as V,ue as a,ft as e,ut as o,dt as r};

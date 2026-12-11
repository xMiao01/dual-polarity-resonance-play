import{S,F as te,R as se,T as Y}from"./index-CzZ6hXkF.js";const j=16,K=.15,Z=["atmosphere","melody","rhythm","battle","danger"],z=f=>440*2**((f-69)/12),he={drift:["星域漫游",.94,.64,.06,.05,0],pursuit:["交火追逐",.79,.72,.75,.78,.15],critical:["临界压迫",.61,.36,.93,.96,.97],release:["共振释压",.89,.92,.23,.29,.02],aftermath:["余波与失联",.85,.35,0,0,0]},ue=[[48,52,55,60,64],[48,50,57,62,65],[47,50,55,62,65],[48,52,55,60,64]],fe=[0,1,2,3,4,2,3,4],pe=[[[0,67,6],[6,62,2],[8,67,6],[14,62,2]],[[0,67,2],[2,62,2],[4,67,2],[6,71,2],[8,74,6]],[[0,72,6],[6,69,2],[8,72,6],[14,69,2]],[[0,72,2],[2,69,2],[4,66,2],[6,69,2],[8,62,6]]],me=[[43,55,59,62],[43,55,59,62],[38,54,57,60],[38,54,57,60]],de=[[66,66,67,69],[69,67,66,64],[62,62,64,66],[],[66,66,67,69],[69,67,66,64],[62,62,64,66],[],[64,64,66,62],[],[],[],[66,66,67,69],[69,67,66,64],[62,62,64,66],[]].map((f,e)=>e===3?[[0,66,6],[6,64,2],[8,64,8]]:e===7||e===15?[[0,64,6],[6,62,2],[8,62,8]]:e===9||e===10?[[0,64,4],[4,66,2],[6,67,2],[8,66,4],[12,62,4]]:e===11?[[0,64,4],[4,57,4],[8,57,8]]:f.map((s,t)=>[t*4,s,4])),M=[38,54,57,62],D=[45,52,57,61],$=[43,55,59,62],ve=[M,D,M,D,M,D,M,M,D,$,$,D,M,D,M,M];function X(f,e){return 15/([90,102,114][f]+e*4)}function ie(f,e,s,t,n){const i=Math.floor(f/j),a=f%j,r=s===0?Math.floor(i/2)%4:s===1?i%4:i%16,u=s===0?ue[r]:s===1?me[r]:ve[r],o=n?K:X(s,t),l=[],c=(y,d,v,g,T,R=0,k=.018)=>{const U=z(d);l.push({layer:y,from:U,to:U,gain:g,wave:T,pan:R,attack:k,time:v*o})},h=n?0:Math.floor(i/(s===2?16:4))%4,p=h===1||h===3||t>0;a===0&&(c("atmosphere",u[0],16,.069,"pad",-.12,.26),c("atmosphere",u[2],15,.039,"pad",.25,.31),(s>0||n||p)&&c("atmosphere",u[1],14,.037,"pad",-.34,.22));const m=(y,d)=>{c("melody",y,d,s===0?.078:.091,e?"triangle":"bell",e?.13:-.13,.023),(s===2&&(a%8===0||p)||n||t===2)&&c("melody",y-12,d*1.13,.043,"pad",e?-.23:.23,.056)};if(s===0)a%2===0&&(n||p||a%4===0||a===10)&&m(u[fe[a/2]]+12,3.7);else{const y=s===1?pe[r]:de[r];for(const[d,v,g]of y)d===a&&m(v,g*(s===1?.84:1.05))}if(a%(s===0&&!n&&!t?8:4)===0&&(c("rhythm",u[0]-12,1.75,.096,"sine",0,.008),(a===0||a===8)&&c("battle",u[0],3.5,.067,"triangle",0,.032)),s===2||n||p){const y=n||t===2?2:4;a%y===y-2&&c("battle",u[1+Math.floor(a/y)%3],2.2,.045,"pad",a<8?-.36:.36,.04)}return(a===0||a===8)&&c("danger",u[0],6,.054,"pad",.16,.08),l}const ye=(f,e)=>ie(f,e,0,0,!0),xe=(f,e,s=0,t=0)=>ie(f,e,s,t,!1),x=(f,e,s,t,n="sine",i={})=>({from:f,to:e,time:s,gain:t,wave:n,...i}),b=(f,e,s,t,n=0)=>x(z(f),z(f),e,s,"bell",{offset:t,pan:n,space:.32,attack:.022}),ge={SHOT:{sounds:[x(1180,355,.084,.068,"triangle"),x(4900,1200,.046,.034,"noise")],minGap:.078,priority:1},ABSORB:{sounds:[x(310,550,.19,.09,"sine"),b(81,.26,.081,.05),b(88,.29,.049,.105,.18)],minGap:.085,priority:3},GRAZE:{sounds:[x(3350,1320,.105,.052,"noise",{space:.12}),b(86,.094,.028,.035)],minGap:.14,priority:2},SWITCH_A:{sounds:[x(390,712,.16,.096,"sine"),b(74,.23,.079,.045,-.15),b(81,.26,.054,.096,.13)],minGap:.1,priority:3},SWITCH_B:{sounds:[x(580,178,.19,.119,"triangle"),x(155,88,.18,.075,"sine",{offset:.047}),x(2250,615,.12,.047,"noise",{space:.19})],minGap:.1,priority:3},COUNTER:{sounds:[x(96,31,.45,.3),x(1120,104,.27,.15,"triangle"),x(3550,220,.34,.12,"noise",{space:.24}),x(143,57,.47,.12,"pad",{offset:.07,attack:.072,space:.28})],minGap:.2,priority:7},RESONANCE_READY:{sounds:[b(74,.34,.115,0,-.29),b(81,.39,.089,.117,.29),b(83,.42,.068,.235)],minGap:.32,priority:5},RESONANCE:{sounds:[x(139,39,.62,.28),x(4200,315,.54,.13,"noise",{space:.35}),x(564,621,.48,.13,"bell",{pan:-.53,space:.49}),x(735,621,.48,.12,"bell",{pan:.53,space:.49}),b(74,.81,.12,.105,-.26),b(81,.68,.097,.172,.27),b(88,.81,.081,.257,.3),b(90,1.03,.074,.33,-.22),x(146.8,146.8,1.4,.13,"pad",{offset:.12,attack:.27,space:.46})],minGap:.3,priority:9},HIT:{sounds:[x(143,47,.29,.24,"triangle"),x(2100,230,.165,.11,"noise"),x(298,107,.24,.049,"bell",{offset:.025})],minGap:.17,priority:6},DEATH:{sounds:[x(148,38,.34,.16),x(1920,116,.31,.11,"noise",{space:.26})],minGap:.1,priority:4},DEFEAT:{sounds:[x(140,39,.88,.2,"sine"),x(980,180,.67,.11,"noise",{space:.35}),b(77,.54,.093,.08),b(76,.68,.061,.39),b(69,1.03,.068,.69)],minGap:.5,priority:10},TELEGRAPH:{sounds:[x(390,458,.12,.065,"sine"),x(458,490,.12,.052,"triangle",{offset:.11})],minGap:.24,priority:2,bus:"ui"},UPGRADE_OFFER:{sounds:[b(69,.32,.08,0),b(76,.43,.064,.104)],minGap:.1,priority:4,bus:"ui"},UPGRADE:{sounds:[b(69,.3,.088,0,-.13),b(74,.41,.073,.077),b(78,.49,.072,.15,.2)],minGap:.1,priority:4,bus:"ui"},COUNTER_DENIED:{sounds:[x(205,132,.13,.095,"triangle")],minGap:.21,priority:2,bus:"ui"}};class be{voices=[];times=new Map;nextId=0;capacity;constructor(e){this.capacity=e}request(e,s,t,n,i){if((this.times.get(e)??-1/0)+n>s)return null;for(let u=this.voices.length-1;u>=0;u--)this.voices[u].end<=s&&this.voices.splice(u,1);let a;if(this.voices.length>=this.capacity){const u=this.voices.reduce((o,l)=>o.priority<=l.priority?o:l);if(u.priority>=i)return null;this.voices.splice(this.voices.indexOf(u),1),a=u.id}const r=++this.nextId;return this.voices.push({id:r,end:s+t,priority:i}),this.times.set(e,s),{id:r,replaced:a}}}const J=["master","music","ambient","sfx","ui"],ne={master:.79,music:.46,ambient:.29,sfx:.72,ui:.52},ae={master:.79,music:.6,ambient:.43,sfx:.7,ui:.5};function oe(f){return()=>(f=Math.imul(f,1664525)+1013904223>>>0,f/2147483648-1)}function Ee(f){const e=f.createBuffer(2,Math.ceil(f.sampleRate*1.25),f.sampleRate);for(let s=0;s<2;s++){const t=e.getChannelData(s),n=oe(94121+s),i=Math.round(f.sampleRate*(s?.023:.031));let a=0;for(let r=i;r<t.length;r++)a=.64*a+.36*n(),t[r]=a*Math.exp(-6*r/t.length)*Math.min(1,(r-i)/160)}return e}function ee(f,e){const s=e==="bell"?[0,1,.008,.33,.022,.2,.042,.15,.016,.075]:[0,1,.23,.066,.082,.033,.022,.017,.012];return f.createPeriodicWave(new Float32Array(s.length),new Float32Array(s))}function I(f,e,s,t){typeof f.cancelAndHoldAtTime=="function"?f.cancelAndHoldAtTime(e):f.cancelScheduledValues(e),f.setTargetAtTime(s,e,t)}class re{context;buses;layers;rooms;waves;limiter=new be(10);sounds=new Map;noise;duck;air;mood=null;arrangement;meter;samples=new Float32Array(1024);constructor(e,s,t="lab"){this.context=e,this.arrangement=t,this.buses=Object.fromEntries(J.map(h=>[h,e.createGain()])),this.duck=e.createGain(),this.air=e.createBiquadFilter(),this.air.type="lowpass",this.buses.ambient.connect(this.air).connect(this.duck);const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=t==="sector"?2650:19500,this.buses.music.connect(n).connect(this.duck).connect(this.buses.master),this.buses.sfx.connect(this.buses.master),this.buses.ui.connect(this.buses.master);const i=e.createDynamicsCompressor();i.threshold.value=-13,i.knee.value=16,i.ratio.value=4,i.attack.value=.006,i.release.value=.16;const a=e.createWaveShaper(),r=new Float32Array(2049);for(let h=0;h<r.length;h++)r[h]=.96*Math.tanh((h/1024-1)*1.15);a.curve=r,this.meter=e.createAnalyser(),this.meter.fftSize=this.samples.length,this.buses.master.connect(i).connect(a).connect(this.meter).connect(e.destination);const u=Ee(e),o=h=>{const p=e.createConvolver();p.buffer=u;const m=e.createBiquadFilter();return m.type="lowpass",m.frequency.value=4850,p.connect(m).connect(this.buses[h]),p};this.rooms={music:o("music"),ambient:o("ambient"),sfx:o("sfx")},this.layers=Object.fromEntries(Z.map(h=>{const p=e.createGain();p.gain.value=0;const m=h==="atmosphere"?"ambient":"music",y=e.createGain();return y.gain.value=h==="rhythm"?.09:.27,p.connect(this.buses[m]),p.connect(y).connect(this.rooms[m]),[h,p]})),this.waves={bell:ee(e,"bell"),pad:ee(e,"pad")};for(const h of J)this.buses[h].gain.value=s[h];this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const l=this.noise.getChannelData(0),c=oe(928374);for(let h=0;h<l.length;h++)l[h]=c();this.setMood("drift",0)}volume(e,s){I(this.buses[e].gain,this.context.currentTime,Math.max(0,Math.min(1,s)),.025)}setMood(e,s=this.context.currentTime){if(this.mood===e)return;this.mood=e;const t=he[e],n=e==="critical"||e==="release"?.35:.65;Z.forEach((i,a)=>I(this.layers[i].gain,s,t[a+1],n)),I(this.air.frequency,s,e==="critical"?2900:e==="aftermath"?1450:5350,n)}play(e,s,t,n,i){const a=this.context,r=a.createGain(),u=a.createStereoPanner(),o=s+(e.offset??0),l=o+e.time;u.pan.value=Math.max(-1,Math.min(1,n+(e.pan??0))),r.gain.setValueAtTime(1e-4,o);const c=Math.min(e.attack??.014,e.time*.46);r.gain.exponentialRampToValueAtTime(e.gain,o+c);const h=e.wave==="pad"?.77:.38;r.gain.exponentialRampToValueAtTime(e.gain*h,o+e.time*.66),r.gain.exponentialRampToValueAtTime(1e-4,l),r.connect(u).connect(t);let p;i&&e.space&&(p=a.createGain(),p.gain.value=e.space,u.connect(p).connect(this.rooms[i]));let m,y;if(e.wave==="noise"){const d=a.createBufferSource();d.buffer=this.noise,y=a.createBiquadFilter(),y.type="bandpass",y.Q.value=1.35,y.frequency.setValueAtTime(e.from,o),y.frequency.exponentialRampToValueAtTime(e.to,l),d.connect(y).connect(r),m=d}else{const d=a.createOscillator();e.wave==="bell"||e.wave==="pad"?d.setPeriodicWave(this.waves[e.wave]):d.type=e.wave,d.frequency.setValueAtTime(e.from,o),d.frequency.exponentialRampToValueAtTime(e.to,l),d.connect(r),m=d}return m.onended=()=>{m.disconnect(),y?.disconnect(),r.disconnect(),u.disconnect(),p?.disconnect()},m.start(o),m.stop(l+.004),d=>{if(!(d>=l)){if(d<o){m.stop(d);return}I(r.gain,d,1e-4,.005),m.stop(d+.023)}}}playCue(e,s,t=0){const n=ge[e],i=Math.max(...n.sounds.map(o=>o.time+(o.offset??0))),a=this.limiter.request(e,s,i,n.minGap,n.priority);if(!a)return!1;for(const[o,l]of this.sounds)l.end<=s&&this.sounds.delete(o);a.replaced!==void 0&&(this.sounds.get(a.replaced)?.stop(s),this.sounds.delete(a.replaced));const r=n.bus??"sfx",u=n.sounds.map(o=>this.play(o,s,this.buses[r],t,r==="sfx"?r:void 0));if(this.sounds.set(a.id,{end:s+i,stop:o=>u.forEach(l=>l(o))}),e==="COUNTER"||e==="RESONANCE"||e==="DEFEAT"||e==="HIT"){const o=e==="RESONANCE"||e==="DEFEAT";I(this.duck.gain,s,o?.31:.57,.021),this.duck.gain.setTargetAtTime(1,s+(o?.47:.19),o?.31:.16)}return!0}signal(){return this.meter.getFloatTimeDomainData(this.samples),Math.sqrt(this.samples.reduce((e,s)=>e+s*s,0)/this.samples.length)}score(e,s,t,n=0,i=0){const a=this.arrangement==="sector"?xe(e,t,n,i):ye(e,t);for(const r of a)this.play(r,s,this.layers[r.layer],0)}}class ze{context=null;mixer=null;settings;arrangement;next=0;index=0;stage=0;playing=!1;releaseUntil=0;constructor(e="lab"){this.arrangement=e,this.settings={...e==="sector"?ne:ae}}measure(){return{state:this.context?.state??"locked",rms:this.mixer?.signal()??0,sampleRate:this.context?.sampleRate??null}}async unlock(){this.context||(this.context=new AudioContext,this.mixer=new re(this.context,this.settings,this.arrangement)),await this.resume()}async resume(){!this.context||this.playing||(await this.context.resume(),this.playing=this.context.state==="running",this.next=Math.max(this.next,this.context.currentTime+.035))}pause(){this.playing=!1,this.context?.state==="running"&&this.context.suspend()}resetExpression(){this.releaseUntil=0}volume(e,s){this.settings[e]=s,this.mixer?.volume(e,s)}audition(e){this.playing&&this.context&&this.mixer&&(this.mixer.playCue(e,this.context.currentTime+.008),e==="RESONANCE"&&(this.releaseUntil=this.context.currentTime+2.4))}consume(e,s){if(!(!this.playing||!this.context||!this.mixer))for(const t of e){if(t.type==="VOLLEY"||t.type==="HIT"&&t.target==="enemy")continue;const n=t.type==="SWITCH"?t.polarity?"SWITCH_B":"SWITCH_A":t.type==="DEATH"&&t.target==="player"?"DEFEAT":t.type,i=("x"in t?t.x:s.player.x)/S;this.mixer.playCue(n,this.context.currentTime+.008,i/te.width*2-1),(n==="RESONANCE"||n==="UPGRADE")&&(this.releaseUntil=this.context.currentTime+2.4)}}update(e,s,t=0,n=0){if(!this.playing||!this.context||!this.mixer)return;const i=this.context.currentTime;for(this.mixer.setMood(e!=="aftermath"&&i<this.releaseUntil?"release":e),t!==this.stage&&(this.stage=t,this.index=0,this.next=Math.max(this.next,i+.28)),this.next<i-.15&&(this.next=i+.02);this.next<i+.095;)this.mixer.score(this.index++,this.next,s,t,n),this.next+=this.arrangement==="sector"?X(t,n):K}}const N=[{mood:"drift",times:[[1.1,"SWITCH_A",-.45],[3.6,"ABSORB",.42]]},{mood:"pursuit",times:[[.65,"SWITCH_B",.35],[1.35,"SHOT",-.33],[2,"GRAZE",.53],[3.12,"COUNTER",-.3]]},{mood:"critical",times:[[.64,"TELEGRAPH",0],[1.29,"HIT",-.28],[3.8,"RESONANCE_READY",.23]]},{mood:"release",times:[[.22,"RESONANCE",0],[3.24,"UPGRADE",.2]]},{mood:"aftermath",times:[[.4,"DEFEAT",-.14]]}],L=48e3,B=4.8;async function Ke(f=!1,e="lab"){const s=Math.round(L*B*N.length),t=new OfflineAudioContext(2,s,L),n=e==="sector"?ne:ae,i=new re(t,{...n,master:f?0:n.master},e);let a=0,r=0;for(const[d,{mood:v,times:g}]of N.entries()){const T=d*B,R=T+B;i.setMood(v,T);let k=0;const U=[0,1,2,2,0][d],O=d===2?2:0;for(e==="sector"&&d!==3&&(a=0);r<R-1e-6||k<g.length;){const C=g[k],P=C?T+C[0]:1/0;r<P&&r<R-1e-6?(i.score(a++,r,d===1||d===2?1:0,U,O),r+=e==="sector"?X(U,O):K):C&&(i.playCue(C[1],P,C[2]),k++)}}const u=await t.startRendering(),o=u.getChannelData(0),l=u.getChannelData(1);let c=0,h=0,p=0,m=0;const y=N.map(()=>0);for(let d=0;d<s;d++){c=Math.max(c,Math.abs(o[d]),Math.abs(l[d])),m+=+(Math.abs(o[d])>=1)+ +(Math.abs(l[d])>=1);const v=(o[d]**2+l[d]**2)/2;h+=v,p+=(o[d]-l[d])**2,y[Math.floor(d/(L*B))]+=v}return{data:u,peak:c,rms:Math.sqrt(h/s),clipped:m,stereoRms:Math.sqrt(p/s),sections:N.map(({mood:d},v)=>({mood:d,rms:Math.sqrt(y[v]/(L*B))}))}}function Xe(f){const{length:e,sampleRate:s,numberOfChannels:t}=f,n=t*2,i=new ArrayBuffer(44+e*n),a=new DataView(i),r=(u,o)=>{for(let l=0;l<o.length;l++)a.setUint8(u+l,o.charCodeAt(l))};r(0,"RIFF"),a.setUint32(4,i.byteLength-8,!0),r(8,"WAVE"),r(12,"fmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,t,!0),a.setUint32(24,s,!0),a.setUint32(28,s*n,!0),a.setUint16(32,n,!0),a.setUint16(34,16,!0),r(36,"data"),a.setUint32(40,e*n,!0);for(let u=0;u<t;u++){const o=f.getChannelData(u);for(let l=0;l<e;l++)a.setInt16(44+l*n+u*2,Math.round(Math.max(-1,Math.min(1,o[l]))*32767),!0)}return new Blob([i],{type:"audio/wav"})}const Te=["starfield","shield","resonance","shockwave","beam","trail","dissolve","bloom"],V={low:{index:0,particles:90,trail:6,bloom:0,distortion:!1,maxDpr:1},medium:{index:1,particles:320,trail:14,bloom:.25,distortion:!0,maxDpr:1.5},high:{index:2,particles:720,trail:24,bloom:.5,distortion:!0,maxDpr:2}},we=[[0,0],[2e3,2e3],[5e3,1e4],[1e4,2e4]],Qe={left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",fire:"Space",switch:"KeyK",counter:"KeyL"};function Ye(f,e,s){if(!/^(?:Key[A-Z]|Space|Digit[4-9]|Arrow(?:Left|Right|Up|Down))$/.test(s))return null;const t={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"};return t[s]&&t[s]!==e||Object.entries(f).some(([n,i])=>n!==e&&i===s)?null:{...f,[e]:s}}class je{rng;cursor=0;lastTick=-1;particles=Array.from({length:720},()=>({x:0,y:0,vx:0,vy:0,start:-100,life:0,color:0,size:0,inward:!1}));trail=[];shield=null;wave=null;burst=null;beam=null;ghost=null;message="";constructor(e){this.rng=new se(e,"visual")}sample(e){this.lastTick!==e.combatTick&&(this.lastTick=e.combatTick,this.trail.push({x:e.player.x/S,y:e.player.y/S,time:e.combatTick/Y}),this.trail.length>24&&this.trail.shift())}consume(e,s,t){for(const n of e){const i={x:("x"in n?n.x:s.player.x)/S,y:("y"in n?n.y:s.player.y)/S,time:n.combatTick/Y,polarity:"polarity"in n?n.polarity:s.player.polarity};switch(n.type){case"SHOT":this.beam=i;break;case"SWITCH":this.shield=i,this.message="极性切换",this.scatter(i,16,t);break;case"ABSORB":this.shield=i,this.message="同色吸收",this.scatter(i,18,t,!0);break;case"GRAZE":this.message="擦弹",this.scatter(i,9,t);break;case"RESONANCE_READY":this.shield=i,this.message="共振就绪";break;case"COUNTER":this.wave=i,this.message="能量反击",this.scatter(i,44,t);break;case"RESONANCE":this.burst=i,this.wave=i,this.message="双极共振",this.scatter(i,66,t);break;case"HIT":n.target==="player"&&(this.shield=i,this.message="异色弹命中",this.scatter(i,14,t));break;case"DEATH":n.target==="enemy"&&(this.ghost=i,this.scatter(i,39,t));break;case"UPGRADE":this.message="强化已生效",this.scatter(i,18,t);break;case"COUNTER_DENIED":this.message="能量不足";break}}}scatter(e,s,t,n=!1){const i=Math.min(t,this.particles.length);for(let a=0;a<Math.min(s,i);a++){const r=this.rng.integer(0,1023)/1024*Math.PI*2,u=this.rng.integer(44,210),o=this.particles[this.cursor++%i];o.x=e.x,o.y=e.y,o.vx=Math.cos(r)*u,o.vy=Math.sin(r)*u,o.color=e.polarity?16750704:5556991,o.start=e.time,o.size=this.rng.integer(1,3),o.life=n?.22:this.rng.integer(15,42)/100,o.inward=n}}}const q=13820653,_=1584198,Ae=7968434,ce=16176792,Q=[-1,1];function Re(f){const e=f.ranks,s=(...n)=>n.reduce((i,a)=>i+(e[a]??0),0),t=f.metrics.cards;return{level:t,span:Math.min(13,t*.85),inlays:t?1+(t-1)%5:0,finish:Math.floor(Math.max(0,t-1)/5),speed:s("vernier"),gun:s("rapid","power","phase-lance","charge-cannon","breach-charge","anchor-sight","prismatic-fork"),shield:s("impact-gel","absorption-mesh","recovery-cycle","deep-cell","convert","scrap-reclaimer"),phase:s("phase-switch","phase-key","ion-sieve","phase-clock","phase-vent","residue","burst","overload","return-coil")}}function Me(f,e,s,t){if(!s.speed)return;const n=13+s.span*.6;for(let i=1;i<e.length;i++){const a=e[i-1],r=e[i],u=r.x-a.x,o=r.y-a.y;if(!u&&!o)continue;const l=Math.hypot(u,o),c=Math.atan2(o,u),h=i/e.length;for(const p of Q){const m=(a.x+r.x)/2+p*n,y=(a.y+r.y)/2+21;f.push(m,y,l*.59,1+s.speed*h,t,.42*h,2,c),s.speed>1&&f.push(m+p*5,y+4,l*.57,1.35,14862079,.5*h,2,c)}}}function Se(f,e,s,t,n,i){const{level:a,span:r,inlays:u,finish:o,speed:l,gun:c,shield:h,phase:p}=n,m=[10013159,14993816,12758527,9629400,16767652][o%5],y=.84+.12*Math.sin(i*8);for(const d of Q){const v=(g,T,R,k,U,O,C=0,P=1)=>f.push(e+d*g,s+T,R,k,U,P,O,d*C);if(v(13+r*.6,21,3+l,7+l*4,t,1,0,.64*y),v(13+r*.6,18,1.7,5+l*2,q,1),v(14+r*.5,6,8+r*.24,21+r*.4,_,1,-.64),v(14+r*.5,5,7+r*.24,19+r*.4,q,1,-.64),v(16+r*.52,8,3.8,14,Ae,1,-.64),a){v(20+r,7,4+r*.12,12+r*.35,m,1,-.24),v(20+r,8,2.1,9,_,1,-.24);for(let g=0;g<u;g++)v(12+g*2.65+r*.44,4+g*2.3,1.25,3.9,m,2,.46)}h&&(v(10,-4,5,12+Math.min(5,h),6981279,3,-.22),v(10,-6,2.1,8,t,1,-.22)),c&&(v(16+r*.5,-4,2.7,10+Math.min(8,c),_,3),v(16+r*.5,-7,1.25,8+Math.min(7,c),ce,1)),l&&(v(13+r*.6,13,5,7+l*2,_,3),v(13+r*.6,14,2.8,6+l,t,1)),p&&(v(7,-13,2.7,10+Math.min(6,p),14072570,1,-.28),v(7,-13,1.15,6,q,1,-.28)),o>0&&(v(23+r,12,3,10+Math.min(o,5)*2,m,1,-.46),v(24+r,14,1.4,8,t,1,-.46)),o>1&&v(12,-11,2,13,m,1,-.52)}f.push(e,s-3,13,28+Math.min(5,a),q,1,1),f.push(e,s-5,8,20,_,1,1),f.push(e,s-14,4,8,t,.91,1),f.push(e,s,11,11,463646,1,0)}function ke(f,e){const s=e.x/S,t=e.y/S,n=Math.min(10,e.launchBonus??0),i=Math.atan2(e.vx,-e.vy),a=7+n*1.5;if(n){if(f.push(s,t+4,3.2+n*.38,a+3,9559023,.38,1,i),f.push(s,t,2.8+n*.2,a,10350571,.95,1,i),n>=2)for(const r of Q)f.push(s+r*(3.4+.23*n),t+3,1.2,3+n*.8,ce,.92,1,i+r*.22);n>=4&&f.push(s,t+a*.77,2,5,13417471,.85,1,i)}f.push(s,t,1.9,a*.86,n?16775137:11982313,1,n?1:2,i)}const Ue=`#version 300 es
precision highp float;
`,Ce=`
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
}`;class le{program;uniforms=new Map;constructor(e,s,t,n=Ce){const i=e;this.gl=i;const a=i.createProgram();if(!a)throw new Error("WebGL2 无法分配程序");this.program=a;for(const[r,u]of[[i.VERTEX_SHADER,n],[i.FRAGMENT_SHADER,t]]){const o=i.createShader(r);if(!o)throw new Error("WebGL2 无法分配着色器");if(i.shaderSource(o,Ue+u),i.compileShader(o),!i.getShaderParameter(o,i.COMPILE_STATUS))throw new Error(`${s}: ${i.getShaderInfoLog(o)}`);i.attachShader(a,o),i.deleteShader(o)}if(i.linkProgram(a),!i.getProgramParameter(a,i.LINK_STATUS))throw new Error(`${s}: ${i.getProgramInfoLog(a)}`)}gl;use(){this.gl.useProgram(this.program)}location(e){return this.uniforms.has(e)||this.uniforms.set(e,this.gl.getUniformLocation(this.program,e)),this.uniforms.get(e)}float(e,s){this.gl.uniform1f(this.location(e),s)}vec2(e,s,t){this.gl.uniform2f(this.location(e),s,t)}rect(e,s,t,n){this.gl.uniform4f(this.location("uRect"),e,s,t,n)}texture(e){this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,e),this.gl.uniform1i(this.location("uTexture"),0)}}class G{texture;framebuffer;width;height;constructor(e,s,t){this.width=Math.max(1,s),this.height=Math.max(1,t);const n=e.createTexture(),i=e.createFramebuffer();if(!n||!i)throw new Error("WebGL2 无法分配渲染缓冲");if(this.texture=n,this.framebuffer=i,e.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,this.width,this.height),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("渲染缓冲不完整")}destroy(e){e.deleteTexture(this.texture),e.deleteFramebuffer(this.framebuffer)}}const Fe=`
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
    // Scale in local space first, then rotate the complete rectangle.
    xy+=mat2(c,s,-s,c)*(vLocal*aRect.zw);
    gl_Position=vec4(xy/uField*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`,De=`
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
}`;function Ie(f){return new le(f,"geometry",De,Fe)}class H{data;buffer;vao;gl;count=0;constructor(e,s){this.gl=e,this.data=new Float32Array(s*12);const t=e.createBuffer(),n=e.createVertexArray();if(!t||!n)throw new Error("WebGL2 无法分配实例缓冲");this.buffer=t,this.vao=n,e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW);for(let i=0;i<3;i++)e.enableVertexAttribArray(i),e.vertexAttribPointer(i,4,e.FLOAT,!1,48,i*16),e.vertexAttribDivisor(i,1);e.bindVertexArray(null)}reset(){this.count=0}push(e,s,t,n,i,a,r,u=0,o=0,l=0){const c=this.count*12;if(c>=this.data.length)throw new Error("实例超过渲染容量");const h=this.data;h[c]=e,h[c+1]=s,h[c+2]=t,h[c+3]=n,h[c+4]=(i>>>16)/255,h[c+5]=(i>>>8&255)/255,h[c+6]=(i&255)/255,h[c+7]=a,h[c+8]=r,h[c+9]=u,h[c+10]=o,h[c+11]=l,this.count++}upload(){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.buffer),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,this.data,0,this.count*12)}draw(){return this.count?(this.gl.bindVertexArray(this.vao),this.gl.drawArraysInstanced(this.gl.TRIANGLES,0,6,this.count),this.gl.bindVertexArray(null),!0):!1}}const Be=`in vec2 vUv;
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
`,_e=`in vec2 vUv;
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
`,Oe=`in vec2 vUv;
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
`,Pe=`in vec2 vUv;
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
`,Ne=`in vec2 vUv;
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
`,Le=`in vec2 vUv;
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
`,qe=`in vec2 vUv;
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
    if (uBiome>.5 && uBiome<1.5) {
        // Iron-rich moon above the foundry, glowing only at grazing angles.
        c=planet(c,p,vec2(.09+.025*sin(time),.29+.04*cos(time)),.32,vec3(.51,.245,.135),.36,false);
        float gas=noise(p*vec2(3.,9.)+vec2(-time,.0));
        c+=vec3(.087,.031,.012)*gas*exp(-abs(p.y-.21-.08*sin(5.*p.x+time))*10.);
    } else if(uBiome>1.5 && uBiome<2.5) {
        c=planet(c,p,vec2(.78+.04*cos(time),.25+.03*sin(time)),.226,vec3(.24,.46,.53),-.42,true);
        float folds=noise(vec2(p.x*7.+time,p.y*1.8));
        float curtain=p.y-.26-.08*sin(p.x*6.3+time)-.045*folds;
        c+=vec3(.046,.145,.125)*exp(-abs(curtain)*13.)*(.4+.6*folds);
    } else if(uBiome>2.5) {
        c=planet(c,p,vec2(.17+.035*sin(time),.23+.036*cos(time)),.208,vec3(.345,.25,.55),.42,true);
        vec2 uv=(p-vec2(.89,.34+.022*cos(time)))*vec2(1.333,1.);
        float d=length(uv);
        float jet=exp(-abs(uv.y+uv.x*.47)*58.);
        c+=vec3(.25,.16,.37)*(.42*exp(-abs(d-.135)*48.)+.26*jet);
        c=mix(vec3(.023,.018,.044),c,smoothstep(.124,.135,d));
    }
    // Keep the lower flight corridor quiet. Extra motion follows reduced-motion time.
    c*=1.-smoothstep(.44,.94,p.y)*.29;
    frag = vec4(min(c,vec3(.31,.34,.37)), 1.);
}
`,Ge=`in vec2 vUv;
out vec4 frag;
uniform float uIntensity, uPolarity, uTime;
void main() {
    float d = abs(vUv.y*2.-1.);
    float alpha = exp(-d*d*8.) * (.50+.50*vUv.x) * uIntensity;
    float threads = .8 + .2*cos(d*22.+vUv.x*5.-uTime*8.);
    vec3 c = mix(vec3(.22,.62,.95),vec3(1.,.46,.26),uPolarity)*threads*alpha;
    frag = vec4(c,alpha*.83);
}
`,He={beam:Be,bloom:_e,dissolve:Oe,resonance:Pe,shield:Ne,shockwave:Le,starfield:qe,trail:Ge},{width:w,height:A,playerRadius:Ve}=te,E=S,F=[5556991,16750704],W=[w/2,A/2,w,A];class Ze{gl;canvas;programs;drawCalls=0;geometry;icons;particles;fixtureBolts;fixtureParticles;scene=null;glow=null;fixtureTier=-1;frame=null;constructor(e){this.canvas=e;const s=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1});if(!s)throw new Error("当前浏览器无法建立 WebGL2 上下文。");this.gl=s,this.programs=new Map(Te.map(t=>[t,new le(s,t,He[t])])),this.geometry=Ie(s),this.icons=new H(s,1280),this.particles=new H(s,721),this.fixtureBolts=new H(s,1e4),this.fixtureParticles=new H(s,2e4),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.clearColor(0,0,0,0)}resize(e,s){const t=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);this.canvas.width=Math.min(t,Math.max(2,Math.round(e))),this.canvas.height=Math.min(t,Math.max(2,Math.round(s))),this.scene?.destroy(this.gl),this.scene=null,this.dropGlow()}dropGlow(){for(const e of this.glow??[])e.destroy(this.gl);this.glow=null}bind(e,s=!1){const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e?.framebuffer??null);const n=e?.width??this.canvas.width,i=e?.height??this.canvas.height;s&&t.clear(t.COLOR_BUFFER_BIT);const a=Math.min(n/w,i/A);t.viewport(Math.floor((n-w*a)/2),Math.floor((i-A*a)/2),Math.floor(w*a),Math.floor(A*a))}quad(e,s,t){const n=this.programs.get(e.name),i=this.frame;n.use(),n.rect(...e.rect),n.vec2("uField",w,A),n.float("uAngle",e.angle??0),n.float("uAge",e.age??0),n.float("uTime",i.reduced?0:i.time),n.float("uIntensity",e.power),n.float("uPolarity",e.polarity??i.polarity),n.float("uSeed",i.seed%1021),n.float("uQuality",V[i.quality].index);const a=i.view?.voyage?.biome;n.float("uBiome",a==="foundry"?1:a==="aurora"?2:a==="rift"?3:0),s&&n.texture(s),t?.(n),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.drawCalls++}loadFixture(e){if(e===this.fixtureTier)return;this.fixtureTier=e;const[s,t]=we[e],n=new se(4621,"visual");for(const[i,a,r]of[[this.fixtureParticles,t,!1],[this.fixtureBolts,s,!0]]){i.reset();for(let u=0;u<a;u++){const o=n.integer(0,w-1),l=n.integer(0,A-1),c=r?4:1.35;i.push(o,l,c,c,F[u%2],r?.9:.28,r?u%2:0,0,n.integer(-16,16),n.integer(8,55))}i.upload()}}drawBatch(e,s=!1){this.geometry.use(),this.geometry.vec2("uField",w,A),this.geometry.float("uTime",s&&!this.frame.reduced?this.frame.time%100:0),e.draw()&&this.drawCalls++}segment(e,s,t,n,i,a,r){return{name:e,rect:[(s+n)/2,(t+i)/2,Math.max(1,Math.hypot(n-s,i-t)),a],angle:Math.atan2(i-t,n-s),power:r}}visualQuads(e){const s=[],{view:t,effect:n,time:i,feedback:a,intensity:r,reduced:u}=e,o=i%1.65,l=(c,h,p,m,y)=>{if(!h)return;const d=i-h.time;d<0||d>=m||s.push({name:c,rect:[h.x,h.y,p,p],polarity:h.polarity,age:d,power:y*r*(u?.58:1)})};if(n==="battle"&&t&&a){const c=t.player.x/E,h=t.player.y/E,p=t.player.polarity,m=t.ranks.vernier??0,y=a.trail.slice(-Math.min(24,V[e.quality].trail+m*3));if(!u)for(let g=1;g<y.length;g++){const T=y[g-1],R=y[g];(T.x!==R.x||T.y!==R.y)&&s.push(this.segment("trail",T.x,T.y+13,R.x,R.y+13,6+(17+m*4)*g/y.length,(.28+.065*m)*r*g/y.length))}const d=t.voyage?.guard,v=d!==void 0||t.sector?.bossPhase===2&&t.voyage?.protection===void 0;if(t.enemy&&v&&!u&&s.push({name:"shield",rect:[t.enemy.x/E,t.enemy.y/E,420,420],polarity:d??1,age:1,power:.26*r}),(t.invulnerable||t.resonanceTicks||a.shield&&i-a.shield.time<.2)&&s.push({name:"shield",rect:[c,h,112,112],polarity:p,age:a.shield?i-a.shield.time:1,power:r*(u?.44:.8)}),a.beam&&i-a.beam.time<.085){const g=a.beam;s.push(this.segment("beam",g.x,g.y-12,g.x,g.y-49,18,.6*r))}return l("resonance",a.burst,740,.72,.95),l("dissolve",a.ghost,94,.43,.9),s}if(n==="shield"&&s.push({name:n,rect:[500,385,384,384],age:o,power:r}),n==="resonance"&&s.push({name:n,rect:[500,385,690,690],age:Math.min(.7,o*.47),power:r}),n==="dissolve"&&s.push({name:n,rect:[500,360,340,340],age:o*.26,power:r}),n==="beam"&&s.push(this.segment("beam",180,440,823,278,110,r*(o<.58?.2:.94))),n==="trail")for(let c=0;c<15;c++){const h=190+40*c,p=410+Math.sin(c*.34+i*1.3)*73;s.push(this.segment("trail",h,p,h+40,410+Math.sin((c+1)*.34+i*1.3)*73,24+c*2,r*(c+1)/16*(u?.45:.92)))}return n==="bloom"&&(s.push({name:"shield",rect:[380,375,240,240],polarity:0,power:r}),s.push({name:"shield",rect:[620,375,240,240],polarity:1,power:r}),s.push({name:"resonance",rect:[500,375,420,420],age:.24,power:r*.75})),s}composite(e,s,t){const n=this.gl;if(s===0||!e.length)return;const i=Math.max(2,Math.round(w*s)),a=Math.max(2,Math.round(A*s));this.glow&&this.glow[0].width!==i&&this.dropGlow(),this.glow??=[new G(n,i,a),new G(n,i,a),new G(n,i,a)];const[r,u,o]=this.glow;this.bind(r,!0);for(const c of e)this.quad(c);const l=(c,h,p)=>{this.bind(h,h!==null),this.quad({name:"bloom",rect:W,power:t},p.texture,m=>{m.float("uStage",c),m.vec2("uResolution",p.width,p.height)})};l(0,u,r),l(1,o,u),l(2,u,o),n.blendFunc(n.ONE,n.ONE),l(3,null,u),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA)}world(e){const s=e.view,t=this.icons;if(t.reset(),s){if(s.warning)for(const o of s.warning.paths){const l=o.x/E,c=o.y/E,h=o.vx*140/E,p=o.vy*140/E;t.push(l+h/2,c+p/2,Math.hypot(h,p)/2,.72,F[o.polarity],.42,2,Math.atan2(p,h)),t.push(l,c,3,3,F[o.polarity],.85,o.polarity)}s.voyage?.biome==="foundry"&&(t.push(500,540,59,1.1,14857332,.37,2),t.push(442,622,1,83,14857332,.26,2),t.push(558,622,1,83,14857332,.26,2));for(const o of s.enemies??(s.enemy?[s.enemy]:[])){const l=o.x/E,c=o.y/E,h=11454167,p=3691885,m=16750704,y=!!s.sector?.bossPhase,d=(o.radius??24*E)/E;if(o.kind==="diadem"){const v=s.sector?.bossPhase===2;t.push(l,c,90,62,5198203,1,1),t.push(l,c,65,49,12771064,1,1),t.push(l,c,52,52,1519939,1,4),t.push(l-57,c,21,24,11376110,1,1),t.push(l+57,c,21,24,8440524,1,1),t.push(l,c,v?35:21,v?35:21,v?16750704:5556991,1,4)}else if(o.kind==="parallax"){const v=s.sector?.bossPhase===2;t.push(l-59,c,47,57,12825050,1,5,-.94),t.push(l+59,c,47,57,12825050,1,5,.94),t.push(l,c,68,37,3621733,1,3),t.push(l,c,v?31:22,v?31:22,14466559,1,1),t.push(l-55,c+18,11,9,5556991,1,0),t.push(l+55,c+18,11,9,m,1,1)}else if(y){const v=s.sector?.bossPhase===2;t.push(l,c,112,71,p,1,3),t.push(l,c,95,58,h,1,3),t.push(l,c,77,42,1319221,1,3),t.push(l,c,36,36,v?14268671:5556991,1,4),t.push(l-62,c+(v?19:0),19,15,5556991,1,0),t.push(l+62,c+(v?19:0),19,15,m,1,1),t.push(l,c,12,12,v?m:5556991,1,v?1:0)}else if(o.kind==="kite"){for(const v of[-1,1])t.push(l+v*18,c-4,11,27,9358534,1,1,v*.62),t.push(l+v*12,c,6,17,2643303,1,1,v*.62);t.push(l,c+5,10,19,h,1,1),t.push(l,c+6,5,8,m,1,1)}else if(o.kind==="halo"){t.push(l,c,36,27,14138876,1,4),t.push(l,c,15,20,8678055,1,3),t.push(l,c,8,8,16766372,1,0);for(const v of[-1,1])t.push(l+v*30,c,7,14,h,1,1)}else o.kind==="scissor"||o.kind==="skate"||o.kind==="tessera"?(t.push(l-25,c,18,27,h,1,5,-.75),t.push(l+25,c,18,27,h,1,5,.75),t.push(l,c,26,22,o.kind==="tessera"?7825561:p,1,3),t.push(l,c+4,11,8,m,1,1)):o.kind==="prism"||o.kind==="shard"||o.kind==="mirror"?(t.push(l-23,c-7,13,32,h,1,3,-.22),t.push(l+23,c-7,13,32,h,1,3,.22),t.push(l,c+8,29,19,o.kind==="mirror"?5601685:p,1,3),t.push(l,c+9,13,10,m,1,1)):(t.push(l,c,38,26,o.kind?h:2308430,1,3),t.push(l,c,25,10,o.kind?p:5995926,1,3),t.push(l,c-2,12,3,m,1,2));y||t.push(l-19+19*o.hp/o.maxHp,c-d-12,19*o.hp/o.maxHp,1.7,m,1,2)}const n=s.player.x/E,i=s.player.y/E,a=F[s.player.polarity],r=Re(s);e.feedback&&!e.reduced&&Me(t,e.feedback.trail,r,a);for(const o of s.friendly)ke(t,o);Se(t,n,i,a,r,e.reduced?0:e.time);const u=Ve/.8;t.push(n,i,u,u,a,1,4),t.push(n,i,2,2,16777215,1,0);for(const o of s.hostile){const l=o.x/E,c=o.y/E,h=o.radius/E,p=F[o.polarity],m=Math.atan2(o.vy,o.vx);switch(o.silhouette){case"dart":t.push(l-1.2*h*Math.cos(m),c-1.2*h*Math.sin(m),2.5*h,1.12*h,p,.68,1,m);break;case"lens":t.push(l,c,1.12*h,1.86*h,p,.58,3,m);break;case"halo":t.push(l,c,1.92*h,1.92*h,p,.72,4);break;case"star":t.push(l,c,1.88*h,1.88*h,p,.72,6,m);break}t.push(l,c,h,h,p,1,7+o.polarity)}}else if(e.effect==="silhouettes"){const n=e.reduced?.6:.55+.25*Math.sin(e.time*2),i=11454167,a=4810107,r=1056301;t.push(130,430,58,64,i,1,5),t.push(130,421,22,31,a,1,5),t.push(130,430,12,12,F[e.polarity],1,4),t.push(310,430,62,36,i,1,3),t.push(310,430,44,18,a,1,3),t.push(310,430,16,3,16750704,n,2),t.push(443,425,25,44,i,1,5,-.75),t.push(517,425,25,44,i,1,5,.75),t.push(480,430,29,45,a,1,3),t.push(480,439,14,8,16750704,n,1),t.push(617,417,16,52,i,1,3,-.22),t.push(683,417,16,52,i,1,3,.22),t.push(650,449,40,25,a,1,3),t.push(650,443,16,9,16750704,n,1),t.push(854,425,97,69,a,1,3),t.push(854,425,77,53,i,1,3),t.push(854,425,65,44,r,1,3),t.push(854,425,26,26,14268671,n,4),t.push(806,424,12,12,5556991,n,0),t.push(902,424,12,12,16750704,n,1)}else(e.effect==="shield"||e.effect==="shockwave")&&(t.push(500,e.effect==="shield"?385:405,48,48,11454167,1,5),t.push(500,e.effect==="shield"?385:405,12,12,F[e.polarity],1,4));t.upload(),this.drawBatch(t)}draw(e){this.frame=e,this.drawCalls=0;const s=V[e.quality],{reduced:t,time:n,effect:i}=e;this.loadFixture(e.density);const a=i==="shockwave",r=e.feedback?.wave,u=a?n%1.3*.37:r?n-r.time:1,o=u<.47&&u>=0,l={name:"starfield",rect:W,power:t?.6:1};if(o&&s.distortion&&!t){const h=Math.round(Math.min(this.canvas.width,this.canvas.height*w/A));this.scene??=new G(this.gl,h,Math.round(h*A/w)),this.bind(this.scene,!0),this.quad(l),this.bind(null,!0),this.quad({name:"shockwave",rect:W,power:e.intensity,age:u},this.scene.texture,p=>{p.vec2("uCenter",a?.5:r.x/w,a?.54:r.y/A),p.float("uOverlay",0)})}else this.bind(null,!0),this.quad(l);const c=this.visualQuads(e);for(const h of c)this.quad(h);if(this.composite(c,t?0:s.bloom,.67*e.intensity),this.drawBatch(this.fixtureParticles,!0),this.particles.reset(),e.feedback)for(const h of e.feedback.particles.slice(0,t?30:s.particles)){const p=n-h.start;if(p<0||p>=h.life)continue;const m=h.inward?h.life-p:p;this.particles.push(h.x+h.vx*m,h.y+h.vy*m,h.size,h.size,h.color,.52*(1-p/h.life),0)}if(o){const h=a?500:r.x,p=a?405:r.y,m=15+270*u/.47;this.particles.push(h,p,m/.8,m/.8,9555437,.35*(1-u/.47),4)}this.particles.upload(),this.drawBatch(this.particles),this.drawBatch(this.fixtureBolts,!0),this.world(e)}}export{ze as A,J as B,Qe as C,we as D,Te as E,je as F,he as M,V as Q,Ze as S,ae as V,ne as a,Xe as e,Ke as o,Ye as r};

import{S as U,F as ft,R as pt,T as $}from"./index-DiayWbIF.js";const G={colour:"glass",pressure:0,climate:0};class Tt{last=-1;pressure=0;flow=0;contacts=0;lastHit=-1;hits=0;previous=G;reset(){this.last=-1,this.previous=G}read(t,e){const s=t.combatTick,i=t.metrics.absorbed+t.metrics.grazed;if(this.last===s&&t.phase==="fighting")return this.previous;(this.last<0||s<this.last)&&(this.pressure=this.flow=0,this.contacts=i,this.hits=t.metrics.hits,this.lastHit=-1e3);const a=Math.max(1,Math.min(60,s-this.last));this.last=s,t.metrics.hits>this.hits&&(this.lastHit=s),this.hits=t.metrics.hits,this.flow=Math.min(1,this.flow*Math.exp(-a/145)+Math.max(0,i-this.contacts)*.29),this.contacts=i;let n=0;for(const v of t.hostile){if(v.polarity===t.player.polarity)continue;const m=(v.x-t.player.x)/U,o=(v.y-t.player.y)/U,f=m*m+o*o;f<38416&&m*v.vx+o*v.vy<0&&(n+=1-f/38416)}const h=t.sector?.bossPhase??0,c=Math.min(1,n*.21+t.hostile.length*.009+(t.warning?.paths.length??0)*.008+(t.player.hp<=1?.42:0)+(s-this.lastHit<110?.25:0)+h*.23);this.pressure+=(c-this.pressure)*(1-Math.exp(-a/(c>this.pressure?18:110)));const r=e==="aftermath"?"shadow":e==="release"?"breath":t.resonanceTicks>0||this.flow>.75?"radiance":h===2||this.pressure>(this.previous.colour==="surge"?.4:.56)?"surge":h||this.pressure>.21||e==="pursuit"?"chamber":"glass";return this.previous={colour:r,pressure:this.pressure,climate:t.voyage?.biome==="aurora"?1:t.voyage?.biome==="rift"?2:0}}}function Et(l,t,e){const{colour:s,pressure:i,climate:a}=e,n=Math.floor(t/16),h=.88+.12*Math.sin(Math.PI*(t%64)/64),c=(Math.floor(n/2)+a)%2===1,r=s==="breath"||s==="shadow",v=s==="shadow"?"reed":s==="breath"?"bell":s==="surge"?"bow":s==="radiance"?c?"bell":"flute":s==="chamber"?c?"reed":"bow":c?"flute":"bell",m=[];for(const o of l){if(r&&(o.layer==="danger"||o.layer==="battle"||o.layer==="rhythm"))continue;const f=o.layer==="melody",u=o.layer==="atmosphere",d=o.layer==="battle",p=v==="reed"||v==="flute",y=f?v:u?c?"pad":"bow":d?s==="surge"?"reed":"pad":o.wave,b=f?s==="surge"?.79:p?1.13:1:u?.96:1,x=o.gain*h*(f?r?.77:.98:u?.8:d?.75+.22*i:.92),L=(o.pan??0)*(c?-1:1);if(m.push({...o,wave:y,gain:x,time:o.time*b,pan:L,attack:f?p?.044:v==="bow"?.063:.015:o.attack}),f&&m.length<8&&o.from>180&&(s==="radiance"||s==="surge"&&t%8===0)){const g=s==="radiance"&&o.from<530?2:.5;m.push({...o,from:o.from*g,to:o.to*g,wave:g===2?"bell":"bow",gain:x*(g===2?.21:.37),pan:c?.4:-.4,offset:.027,attack:.046,time:o.time*.91})}}return m.slice(0,10)}const rt=16,it=.15,ct=["atmosphere","melody","rhythm","battle","danger"],st=l=>440*2**((l-69)/12),wt={drift:["星域漫游",.94,.64,.06,.05,0],pursuit:["交火追逐",.79,.72,.75,.78,.15],critical:["临界压迫",.61,.36,.93,.96,.97],release:["共振释压",.89,.92,.23,.29,.02],aftermath:["余波与失联",.85,.35,0,0,0]},At=[[48,52,55,60,64],[48,50,57,62,65],[47,50,55,62,65],[48,52,55,60,64]],Rt=[0,1,2,3,4,2,3,4],kt=[[[0,67,6],[6,62,2],[8,67,6],[14,62,2]],[[0,67,2],[2,62,2],[4,67,2],[6,71,2],[8,74,6]],[[0,72,6],[6,69,2],[8,72,6],[14,69,2]],[[0,72,2],[2,69,2],[4,66,2],[6,69,2],[8,62,6]]],St=[[43,55,59,62],[43,55,59,62],[38,54,57,60],[38,54,57,60]],Ut=[[66,66,67,69],[69,67,66,64],[62,62,64,66],[],[66,66,67,69],[69,67,66,64],[62,62,64,66],[],[64,64,66,62],[],[],[],[66,66,67,69],[69,67,66,64],[62,62,64,66],[]].map((l,t)=>t===3?[[0,66,6],[6,64,2],[8,64,8]]:t===7||t===15?[[0,64,6],[6,62,2],[8,62,8]]:t===9||t===10?[[0,64,4],[4,66,2],[6,67,2],[8,66,4],[12,62,4]]:t===11?[[0,64,4],[4,57,4],[8,57,8]]:l.map((e,s)=>[s*4,e,4])),D=[38,54,57,62],q=[45,52,57,61],lt=[43,55,59,62],Ct=[D,q,D,q,D,q,D,D,q,lt,lt,q,D,q,D,D];function at(l,t){return 15/([90,102,114][l]+t*4)}function dt(l,t,e,s,i){const a=Math.floor(l/rt),n=l%rt,h=e===0?Math.floor(a/2)%4:e===1?a%4:a%16,c=e===0?At[h]:e===1?St[h]:Ct[h],r=i?it:at(e,s),v=[],m=(d,p,y,b,x,L=0,g=.018)=>{const M=st(p);v.push({layer:d,from:M,to:M,gain:b,wave:x,pan:L,attack:g,time:y*r})},o=i?0:Math.floor(a/(e===2?16:4))%4,f=o===1||o===3||s>0;n===0&&(m("atmosphere",c[0],16,.069,"pad",-.12,.26),m("atmosphere",c[2],15,.039,"pad",.25,.31),(e>0||i||f)&&m("atmosphere",c[1],14,.037,"pad",-.34,.22));const u=(d,p)=>{m("melody",d,p,e===0?.078:.091,t?"triangle":"bell",t?.13:-.13,.023),(e===2&&(n%8===0||f)||i||s===2)&&m("melody",d-12,p*1.13,.043,"pad",t?-.23:.23,.056)};if(e===0)n%2===0&&(i||f||n%4===0||n===10)&&u(c[Rt[n/2]]+12,3.7);else{const d=e===1?kt[h]:Ut[h];for(const[p,y,b]of d)p===n&&u(y,b*(e===1?.84:1.05))}if(n%(e===0&&!i&&!s?8:4)===0&&(m("rhythm",c[0]-12,1.75,.096,"sine",0,.008),(n===0||n===8)&&m("battle",c[0],3.5,.067,"triangle",0,.032)),e===2||i||f){const d=i||s===2?2:4;n%d===d-2&&m("battle",c[1+Math.floor(n/d)%3],2.2,.045,"pad",n<8?-.36:.36,.04)}return(n===0||n===8)&&m("danger",c[0],6,.054,"pad",.16,.08),v}const It=(l,t)=>dt(l,t,0,0,!0),_t=(l,t,e=0,s=0)=>dt(l,t,e,s,!1),E=(l,t,e,s,i="sine",a={})=>({from:l,to:t,time:e,gain:s,wave:i,...a}),R=(l,t,e,s,i=0)=>E(st(l),st(l),t,e,"bell",{offset:s,pan:i,space:.32,attack:.022}),Pt={SHOT:{sounds:[E(1180,355,.084,.068,"triangle"),E(4900,1200,.046,.034,"noise")],minGap:.078,priority:1},ABSORB:{sounds:[E(310,550,.19,.09,"sine"),R(81,.26,.081,.05),R(88,.29,.049,.105,.18)],minGap:.085,priority:3},GRAZE:{sounds:[E(3350,1320,.105,.052,"noise",{space:.12}),R(86,.094,.028,.035)],minGap:.14,priority:2},SWITCH_A:{sounds:[E(390,712,.16,.096,"sine"),R(74,.23,.079,.045,-.15),R(81,.26,.054,.096,.13)],minGap:.1,priority:3},SWITCH_B:{sounds:[E(580,178,.19,.119,"triangle"),E(155,88,.18,.075,"sine",{offset:.047}),E(2250,615,.12,.047,"noise",{space:.19})],minGap:.1,priority:3},COUNTER:{sounds:[E(96,31,.45,.3),E(1120,104,.27,.15,"triangle"),E(3550,220,.34,.12,"noise",{space:.24}),E(143,57,.47,.12,"pad",{offset:.07,attack:.072,space:.28})],minGap:.2,priority:7},RESONANCE_READY:{sounds:[R(74,.34,.115,0,-.29),R(81,.39,.089,.117,.29),R(83,.42,.068,.235)],minGap:.32,priority:5},RESONANCE:{sounds:[E(139,39,.62,.28),E(4200,315,.54,.13,"noise",{space:.35}),E(564,621,.48,.13,"bell",{pan:-.53,space:.49}),E(735,621,.48,.12,"bell",{pan:.53,space:.49}),R(74,.81,.12,.105,-.26),R(81,.68,.097,.172,.27),R(88,.81,.081,.257,.3),R(90,1.03,.074,.33,-.22),E(146.8,146.8,1.4,.13,"pad",{offset:.12,attack:.27,space:.46})],minGap:.3,priority:9},HIT:{sounds:[E(143,47,.29,.24,"triangle"),E(2100,230,.165,.11,"noise"),E(298,107,.24,.049,"bell",{offset:.025})],minGap:.17,priority:6},DEATH:{sounds:[E(148,38,.34,.16),E(1920,116,.31,.11,"noise",{space:.26})],minGap:.1,priority:4},DEFEAT:{sounds:[E(140,39,.88,.2,"sine"),E(980,180,.67,.11,"noise",{space:.35}),R(77,.54,.093,.08),R(76,.68,.061,.39),R(69,1.03,.068,.69)],minGap:.5,priority:10},TELEGRAPH:{sounds:[E(390,458,.12,.065,"sine"),E(458,490,.12,.052,"triangle",{offset:.11})],minGap:.24,priority:2,bus:"ui"},UPGRADE_OFFER:{sounds:[R(69,.32,.08,0),R(76,.43,.064,.104)],minGap:.1,priority:4,bus:"ui"},UPGRADE:{sounds:[R(69,.3,.088,0,-.13),R(74,.41,.073,.077),R(78,.49,.072,.15,.2)],minGap:.1,priority:4,bus:"ui"},COUNTER_DENIED:{sounds:[E(205,132,.13,.095,"triangle")],minGap:.21,priority:2,bus:"ui"}};class Bt{voices=[];times=new Map;nextId=0;capacity;constructor(t){this.capacity=t}request(t,e,s,i,a){if((this.times.get(t)??-1/0)+i>e)return null;for(let c=this.voices.length-1;c>=0;c--)this.voices[c].end<=e&&this.voices.splice(c,1);let n;if(this.voices.length>=this.capacity){const c=this.voices.reduce((r,v)=>r.priority<=v.priority?r:v);if(c.priority>=a)return null;this.voices.splice(this.voices.indexOf(c),1),n=c.id}const h=++this.nextId;return this.voices.push({id:h,end:e+s,priority:a}),this.times.set(t,e),{id:h,replaced:n}}}const ht=["master","music","ambient","sfx","ui"],mt={master:.79,music:.46,ambient:.29,sfx:.72,ui:.52},vt={master:.79,music:.6,ambient:.43,sfx:.7,ui:.5};function yt(l){return()=>(l=Math.imul(l,1664525)+1013904223>>>0,l/2147483648-1)}function Ft(l){const t=l.createBuffer(2,Math.ceil(l.sampleRate*1.25),l.sampleRate);for(let e=0;e<2;e++){const s=t.getChannelData(e),i=yt(94121+e),a=Math.round(l.sampleRate*(e?.023:.031));let n=0;for(let h=a;h<s.length;h++)n=.64*n+.36*i(),s[h]=n*Math.exp(-6*h/s.length)*Math.min(1,(h-a)/160)}return t}function Z(l,t){const e=t==="flute"?[0,1,.148,.048,.024,.013,.006]:t==="bow"?[0,1,.48,.29,.16,.14,.074,.051,.037,.025,.018,.012]:t==="reed"?[0,1,.059,.48,.075,.18,.046,.063,.02]:t==="bell"?[0,1,.008,.33,.022,.2,.042,.15,.016,.075]:[0,1,.23,.066,.082,.033,.022,.017,.012];return l.createPeriodicWave(new Float32Array(e.length),new Float32Array(e))}function H(l,t,e,s){typeof l.cancelAndHoldAtTime=="function"?l.cancelAndHoldAtTime(t):l.cancelScheduledValues(t),l.setTargetAtTime(e,t,s)}class xt{context;buses;layers;rooms;waves;limiter=new Bt(10);sounds=new Map;noise;duck;air;mood=null;arrangement;meter;samples=new Float32Array(1024);constructor(t,e,s="lab"){this.context=t,this.arrangement=s,this.buses=Object.fromEntries(ht.map(o=>[o,t.createGain()])),this.duck=t.createGain(),this.air=t.createBiquadFilter(),this.air.type="lowpass",this.buses.ambient.connect(this.air).connect(this.duck);const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=s==="sector"?2650:19500,this.buses.music.connect(i).connect(this.duck).connect(this.buses.master),this.buses.sfx.connect(this.buses.master),this.buses.ui.connect(this.buses.master);const a=t.createDynamicsCompressor();a.threshold.value=-13,a.knee.value=16,a.ratio.value=4,a.attack.value=.006,a.release.value=.16;const n=t.createWaveShaper(),h=new Float32Array(2049);for(let o=0;o<h.length;o++)h[o]=.96*Math.tanh((o/1024-1)*1.15);n.curve=h,this.meter=t.createAnalyser(),this.meter.fftSize=this.samples.length,this.buses.master.connect(a).connect(n).connect(this.meter).connect(t.destination);const c=Ft(t),r=o=>{const f=t.createConvolver();f.buffer=c;const u=t.createBiquadFilter();return u.type="lowpass",u.frequency.value=4850,f.connect(u).connect(this.buses[o]),f};this.rooms={music:r("music"),ambient:r("ambient"),sfx:r("sfx")},this.layers=Object.fromEntries(ct.map(o=>{const f=t.createGain();f.gain.value=0;const u=o==="atmosphere"?"ambient":"music",d=t.createGain();return d.gain.value=o==="rhythm"?.09:.27,f.connect(this.buses[u]),f.connect(d).connect(this.rooms[u]),[o,f]})),this.waves={flute:Z(t,"flute"),bow:Z(t,"bow"),reed:Z(t,"reed"),bell:Z(t,"bell"),pad:Z(t,"pad")};for(const o of ht)this.buses[o].gain.value=e[o];this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const v=this.noise.getChannelData(0),m=yt(928374);for(let o=0;o<v.length;o++)v[o]=m();this.setMood("drift",0)}volume(t,e){H(this.buses[t].gain,this.context.currentTime,Math.max(0,Math.min(1,e)),.025)}setMood(t,e=this.context.currentTime){if(this.mood===t)return;this.mood=t;const s=wt[t],i=t==="critical"||t==="release"?.35:.65;ct.forEach((a,n)=>H(this.layers[a].gain,e,s[n+1],i)),H(this.air.frequency,e,t==="critical"?2900:t==="aftermath"?1450:5350,i)}play(t,e,s,i,a){const n=this.context,h=n.createGain(),c=n.createStereoPanner(),r=e+(t.offset??0),v=r+t.time;c.pan.value=Math.max(-1,Math.min(1,i+(t.pan??0))),h.gain.setValueAtTime(1e-4,r);const m=Math.min(t.attack??.014,t.time*.46);h.gain.exponentialRampToValueAtTime(t.gain,r+m);const o=t.wave==="pad"||t.wave==="bow"||t.wave==="flute"||t.wave==="reed"?.77:.38;h.gain.exponentialRampToValueAtTime(t.gain*o,r+t.time*.66),h.gain.exponentialRampToValueAtTime(1e-4,v),h.connect(c).connect(s);let f;a&&t.space&&(f=n.createGain(),f.gain.value=t.space,c.connect(f).connect(this.rooms[a]));let u,d;if(t.wave==="noise"){const p=n.createBufferSource();p.buffer=this.noise,d=n.createBiquadFilter(),d.type="bandpass",d.Q.value=1.35,d.frequency.setValueAtTime(t.from,r),d.frequency.exponentialRampToValueAtTime(t.to,v),p.connect(d).connect(h),u=p}else{const p=n.createOscillator();t.wave==="triangle"||t.wave==="sine"?p.type=t.wave:p.setPeriodicWave(this.waves[t.wave]),p.frequency.setValueAtTime(t.from,r),p.frequency.exponentialRampToValueAtTime(t.to,v),p.connect(h),u=p}return u.onended=()=>{u.disconnect(),d?.disconnect(),h.disconnect(),c.disconnect(),f?.disconnect()},u.start(r),u.stop(v+.004),p=>{if(!(p>=v)){if(p<r){u.stop(p);return}H(h.gain,p,1e-4,.005),u.stop(p+.023)}}}playCue(t,e,s=0){const i=Pt[t],a=Math.max(...i.sounds.map(r=>r.time+(r.offset??0))),n=this.limiter.request(t,e,a,i.minGap,i.priority);if(!n)return!1;for(const[r,v]of this.sounds)v.end<=e&&this.sounds.delete(r);n.replaced!==void 0&&(this.sounds.get(n.replaced)?.stop(e),this.sounds.delete(n.replaced));const h=i.bus??"sfx",c=i.sounds.map(r=>this.play(r,e,this.buses[h],s,h==="sfx"?h:void 0));if(this.sounds.set(n.id,{end:e+a,stop:r=>c.forEach(v=>v(r))}),t==="COUNTER"||t==="RESONANCE"||t==="DEFEAT"||t==="HIT"){const r=t==="RESONANCE"||t==="DEFEAT";H(this.duck.gain,e,r?.31:.57,.021),this.duck.gain.setTargetAtTime(1,e+(r?.47:.19),r?.31:.16)}return!0}signal(){return this.meter.getFloatTimeDomainData(this.samples),Math.sqrt(this.samples.reduce((t,e)=>t+e*e,0)/this.samples.length)}score(t,e,s,i=0,a=0,n=G){const h=this.arrangement==="sector"?Et(_t(t,s,i,a),t,n):It(t,s);for(const c of h)this.play(c,e,this.layers[c.layer],0)}}class be{context=null;mixer=null;settings;arrangement;next=0;index=0;stage=0;playing=!1;releaseUntil=0;conductor=new Tt;phrase=G;phraseBoss=0;constructor(t="lab"){this.arrangement=t,this.settings={...t==="sector"?mt:vt}}measure(){return{state:this.context?.state??"locked",rms:this.mixer?.signal()??0,sampleRate:this.context?.sampleRate??null}}async unlock(){this.context||(this.context=new AudioContext,this.mixer=new xt(this.context,this.settings,this.arrangement)),await this.resume()}async resume(){!this.context||this.playing||(await this.context.resume(),this.playing=this.context.state==="running",this.next=Math.max(this.next,this.context.currentTime+.035))}pause(){this.playing=!1,this.context?.state==="running"&&this.context.suspend()}resetExpression(){this.releaseUntil=0,this.index=0,this.conductor.reset(),this.phrase=G,this.phraseBoss=0}volume(t,e){this.settings[t]=e,this.mixer?.volume(t,e)}audition(t){this.playing&&this.context&&this.mixer&&(this.mixer.playCue(t,this.context.currentTime+.008),t==="RESONANCE"&&(this.releaseUntil=this.context.currentTime+2.4))}consume(t,e){if(!(!this.playing||!this.context||!this.mixer))for(const s of t){if(s.type==="VOLLEY"||s.type==="HIT"&&s.target==="enemy")continue;const i=s.type==="SWITCH"?s.polarity?"SWITCH_B":"SWITCH_A":s.type==="DEATH"&&s.target==="player"?"DEFEAT":s.type,a=("x"in s?s.x:e.player.x)/U;this.mixer.playCue(i,this.context.currentTime+.008,a/ft.width*2-1),(i==="RESONANCE"||i==="UPGRADE")&&(this.releaseUntil=this.context.currentTime+2.4)}}update(t,e,s=0,i=0,a){if(!this.playing||!this.context||!this.mixer)return;const n=this.context.currentTime,h=t!=="aftermath"&&n<this.releaseUntil?"release":t,c=a?this.conductor.read(a,h):G;for(this.mixer.setMood(h==="drift"&&c.pressure>.42?"pursuit":h),s!==this.stage&&(this.stage=s,this.index=0,this.next=Math.max(this.next,n+.28)),this.next<n-.15&&(this.next=n+.02);this.next<n+.095;)(this.index%16===0||this.index%8===0&&(c.colour==="radiance"||c.colour==="breath"||c.colour==="shadow"||this.phraseBoss!==i))&&(this.phrase=n<this.releaseUntil?{...c,colour:"breath"}:c,this.phraseBoss=i),this.mixer.score(this.index++,this.next,e,s,this.phraseBoss,this.phrase),this.next+=this.arrangement==="sector"?at(s,this.phraseBoss):it}}const Q=[{mood:"drift",times:[[1.1,"SWITCH_A",-.45],[3.6,"ABSORB",.42]]},{mood:"pursuit",times:[[.65,"SWITCH_B",.35],[1.35,"SHOT",-.33],[2,"GRAZE",.53],[3.12,"COUNTER",-.3]]},{mood:"critical",times:[[.64,"TELEGRAPH",0],[1.29,"HIT",-.28],[3.8,"RESONANCE_READY",.23]]},{mood:"release",times:[[.22,"RESONANCE",0],[3.24,"UPGRADE",.2]]},{mood:"aftermath",times:[[.4,"DEFEAT",-.14]]}],j=48e3,V=4.8;async function Le(l=!1,t="lab"){const e=Math.round(j*V*Q.length),s=new OfflineAudioContext(2,e,j),i=t==="sector"?mt:vt,a=new xt(s,{...i,master:l?0:i.master},t);let n=0,h=0;for(const[p,{mood:y,times:b}]of Q.entries()){const x=p*V,L=x+V;a.setMood(y,x);let g=0;const M=[0,1,2,2,0][p],w=p===2?2:0;for(t==="sector"&&p!==3&&(n=0);h<L-1e-6||g<b.length;){const I=b[g],C=I?x+I[0]:1/0;h<C&&h<L-1e-6?(a.score(n++,h,p===1||p===2?1:0,M,w,{colour:["glass","chamber","surge","radiance","shadow"][p],pressure:[.04,.48,.93,.62,.05][p],climate:M}),h+=t==="sector"?at(M,w):it):I&&(a.playCue(I[1],C,I[2]),g++)}}const c=await s.startRendering(),r=c.getChannelData(0),v=c.getChannelData(1);let m=0,o=0,f=0,u=0;const d=Q.map(()=>0);for(let p=0;p<e;p++){m=Math.max(m,Math.abs(r[p]),Math.abs(v[p])),u+=+(Math.abs(r[p])>=1)+ +(Math.abs(v[p])>=1);const y=(r[p]**2+v[p]**2)/2;o+=y,f+=(r[p]-v[p])**2,d[Math.floor(p/(j*V))]+=y}return{data:c,peak:m,rms:Math.sqrt(o/e),clipped:u,stereoRms:Math.sqrt(f/e),sections:Q.map(({mood:p},y)=>({mood:p,rms:Math.sqrt(d[y]/(j*V))}))}}function Me(l){const{length:t,sampleRate:e,numberOfChannels:s}=l,i=s*2,a=new ArrayBuffer(44+t*i),n=new DataView(a),h=(c,r)=>{for(let v=0;v<r.length;v++)n.setUint8(c+v,r.charCodeAt(v))};h(0,"RIFF"),n.setUint32(4,a.byteLength-8,!0),h(8,"WAVE"),h(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,s,!0),n.setUint32(24,e,!0),n.setUint32(28,e*i,!0),n.setUint16(32,i,!0),n.setUint16(34,16,!0),h(36,"data"),n.setUint32(40,t*i,!0);for(let c=0;c<s;c++){const r=l.getChannelData(c);for(let v=0;v<t;v++)n.setInt16(44+v*i+c*2,Math.round(Math.max(-1,Math.min(1,r[v]))*32767),!0)}return new Blob([a],{type:"audio/wav"})}const Dt=["starfield","shield","resonance","shockwave","beam","trail","dissolve","bloom"],W={low:{index:0,particles:90,trail:6,bloom:0,distortion:!1,maxDpr:1},medium:{index:1,particles:320,trail:14,bloom:.25,distortion:!0,maxDpr:1.5},high:{index:2,particles:720,trail:24,bloom:.5,distortion:!0,maxDpr:2}},Ot=[[0,0],[2e3,2e3],[5e3,1e4],[1e4,2e4]],Te={left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",fire:"Space",switch:"KeyK",counter:"KeyL"};function Ee(l,t,e){if(!/^(?:Key[A-Z]|Space|Digit[4-9]|Arrow(?:Left|Right|Up|Down))$/.test(e))return null;const s={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"};return s[e]&&s[e]!==t||Object.entries(l).some(([i,a])=>i!==t&&a===e)?null:{...l,[t]:e}}class Nt{roll=0;thrust=0;rate=0;advance(t,e){const s=Math.max(-1,Math.min(1,t/5));this.rate=(this.rate+(s-this.roll)*.118)*.64,this.roll+=this.rate,this.thrust+=(Math.max(-1,Math.min(1,-e/5))-this.thrust)*.26}project(t,e,s){const i=this.roll,a=i*.235,n=Math.cos(a),h=Math.sin(a),c=Math.cos(i*.67);return{push(r,v,m,o,f,u,d,p=0){const y=(r-e)*c,b=v-s;t.push(e+y*n-b*h,s+y*h+b*n,m*c,o,f,u,d,p+a)}}}}const qt=[15376482,7596761,12359406],nt=[-1,1],tt=Math.PI*2;function Gt(l,t,e,s,i,a,n,h,c,r){const v=Math.min(1,h/(c?63:34)),m=(d,p,y)=>l.push(t,e,d,p,16777215,y,10+a);if(v>=1||r){m(s,i,1);return}const o=1-v,f=1-o**3,u=qt[n];for(const d of nt){const p=s*(.36+.7*o);if(n===0){for(let y=0;y<3;y++)l.push(t+d*p*(1-y*.14),e-i*(.72+y*.25)*o,s*.17,i*(.38-.06*y),u,.58*o,3);l.push(t+d*p*.74,e-i*o,s*.025,i*(1+o),u,.46*o,1)}else if(n===1){l.push(t,e,s*(.66+.64*o),i*.26,u,.54*o,4,d*(.19+v*.65));for(let y=0;y<3;y++)l.push(t+d*p*(1-y*.26),e-i*(y-1)*o,s*.09,i*.4,11663615,.76*o,1,d*v*.7)}else{l.push(t+d*p*.8,e-i*.5*o,s*.85,2.7,u,.82*o,1,-d*.83);for(let y=0;y<3;y++)l.push(t+d*p*(.64+y*.22),e-i*(.24+y*.38)*o,s*.06,i*.59,u,.45*o,1,d*.73)}}m(s*(.69+.31*f),i*(.78+.22*f),.8+.2*f),l.push(t,e+i*(1.6*v-.8),s*.82,2,u,Math.sin(v*Math.PI)*.83,1)}function Zt(l,t,e,s,i){if(!t.wave)return;const a=e-t.wave.time,n=t.wave===t.burst;if(a<0||a>.76)return;const h=t.wave.x,c=t.wave.y,r=n?14331903:8253148,v=n?12:8,m=a/(n?.72:.5);if(m<1&&!i){for(let f=0;f<v;f++){const u=f*tt/v+(n?1:-1)*m*.84,d=29+Math.sqrt(m)*(n?142:93);l.push(h+d*Math.cos(u),c+d*Math.sin(u),13+13*(1-m),2.2,r,.8*(1-m),1,u+1.57),n&&l.push(h+d*.69*Math.cos(u),c+d*.69*Math.sin(u),3,12,f%2?16761492:10016767,.72*(1-m),1,u)}l.push(h,c,50+m*117,24+m*44,r,.36*(1-m),4,-.18)}const o=i?.14:n?.49:.36;if(a<o){const f=a/o,u=1-f;for(let d=0;d<t.cleared.length;d++){const p=t.cleared[d],y=p.x/U,b=p.y/U,x=Math.atan2(b-c,y-h),L=p.radius/U,g=i?1:d<[18,40,64][s]?n?4:3:1;for(let M=0;M<g;M++){const w=x+M*tt/g+f*.61,I=i?0:L*.52+f*(n?28:18);l.push(y+I*Math.cos(w),b+I*Math.sin(w),L*(.5+.95*u),1.35,M===0?r:p.polarity?16765339:11067118,.79*u,1,w+.45)}}}for(const f of t.targets){const u=a/(n?.66:.45);if(u>=1)break;const d=1-u,p=(n?96:65)*Math.sqrt(u)+12;if(!i){const y=f.x-h,b=f.y-c,x=Math.atan2(b,y);if(u<.52)for(const L of nt){const g=L*11*Math.sin(u*6);l.push(h+y/2-g*Math.sin(x),c+b/2+g*Math.cos(x),Math.hypot(y,b)*.51,n?4.5:2.6,n?L>0?15585791:10412031:r,.54*(1-u/.52),1,x)}for(let L=0;L<v+s*3;L++){const g=tt*L/(v+s*3)+u*.48,M=p*(L%2?.76:1);l.push(f.x+Math.cos(g)*M,f.y+Math.sin(g)*M,12+d*16,1.8+d,L%2?r:16772037,.87*d,1,g)}l.push(f.x,f.y,p*1.26,p*.66,r,d*.52,4,u*.9),n&&l.push(f.x,f.y,p*.74,p*1.21,16765356,d*.47,4,-u)}l.push(f.x,f.y,n?58:38,3.4,16774878,d,1),l.push(f.x,f.y,4,n?47:31,r,d,1)}}function Ht(l,t,e,s,i){const a=[12684388,7386811,10258621][e],n=[7,13,19][i];for(let u=0;u<n;u++){const d=u+1,p=1+d%3,y=(t*(.018+.008*p)+d*.61803)%1,b=-130+1260*y,x=65+d*139%360+Math.sin(t*.13+d)*52,L=Math.min(1,y*8,(1-y)*8)*(.085+s*.1),g=t*.085+d;if(e===0){const M=6+p*3;l.push(b,x,M,M*.73,527640,.74,3,g),l.push(b-3,x-M*.28,M*.76,M*.36,a,L,3,g),l.push(b-2,x+1,M*.55,M*.18,a,L*.76,1,g+.8)}else e===1?(l.push(b,x,34+14*p,1.6,a,L,1,-.34),l.push(b+26,x-10,13,1.8,a,L,1,-.34)):(l.push(b,x,5,10+p*6,a,L,1,g),l.push(b+6,x+3,2,14,a,L*.7,1,g))}const h=(t*.025+.19+e*.23)%1,c=-180+h*1360,r=242+Math.sin(h*5.7)*115,v=-.33+.16*Math.sin(t*.26),m=Math.cos(v),o=Math.sin(v),f=(u,d,p,y,b,x,L=2)=>l.push(c+u*m-d*o,r+u*o+d*m,p,y,b,x,L,v);f(0,0,109,1.7,a,.19);for(const u of nt){f(u*62,0,41,12,593433,.76),f(u*62,-11,41,1,a,.24),f(u*62,10,41,1,a,.15);for(let d=0;d<6;d++)f(u*(24+d*15),0,.92,11,a,.16)}f(0,0,16,23,725021,.91,3),f(0,-4,12,16,a,.22,3),f(0,-25,2,15,a,.26),f(0,-37,18,3,a,.26,1)}class we{attitude=new Nt;cleared=[];targets=[];rng;cursor=0;lastTick=-1;particles=Array.from({length:720},()=>({x:0,y:0,vx:0,vy:0,start:-100,life:0,color:0,size:0,inward:!1}));trail=[];shield=null;wave=null;burst=null;beam=null;ghost=null;impacts=Array.from({length:12},()=>({x:0,y:0,time:-100,damage:0,angle:0}));impactCursor=0;recentImpact(t){const e=this.impacts.length;return this.impacts[(this.impactCursor%e+e-1-t)%e]}previousPhase=0;shift=-100;discharge=-100;upgrade=-100;struck=-100;evade=-100;message="";constructor(t){this.rng=new pt(t,"visual")}sample(t){if(this.lastTick===t.combatTick)return;const e=this.trail.at(-1);e&&t.combatTick===this.lastTick+1?this.attitude.advance(t.player.x/U-e.x,t.player.y/U-e.y):this.trail.length=0,this.lastTick=t.combatTick;const s=t.sector?.bossPhase??0;s===2&&this.previousPhase===1&&(this.shift=t.combatTick/$),this.previousPhase=s,this.trail.push({x:t.player.x/U,y:t.player.y/U,time:t.combatTick/$}),this.trail.length>24&&this.trail.shift()}consume(t,e,s){for(const i of t){const a={x:("x"in i?i.x:e.player.x)/U,y:("y"in i?i.y:e.player.y)/U,time:i.combatTick/$,polarity:"polarity"in i?i.polarity:e.player.polarity};switch((i.type==="COUNTER"||i.type==="RESONANCE")&&(this.cleared=i.fragments,this.targets.length=0),i.type){case"SHOT":this.beam=a;break;case"SWITCH":this.shield=a,this.message="极性切换",this.scatter(a,16,s);break;case"ABSORB":this.shield=a,this.message="同色吸收",this.scatter(a,18,s,!0);break;case"GRAZE":this.evade=a.time,this.message="擦弹",this.scatter(a,9,s);break;case"RESONANCE_READY":this.shield=a,this.message="共振就绪";break;case"COUNTER":this.wave=a,this.message="能量反击",this.scatter(a,44,s);break;case"RESONANCE":this.burst=a,this.wave=a,this.message="双极共振",this.scatter(a,66,s);break;case"VOLLEY":e.sector?.bossPhase&&(this.discharge=a.time);break;case"HIT":if(i.target==="enemy"&&i.impact&&i.damage.final>0){(i.damage.source==="counter"||i.damage.source==="resonance")&&this.targets.push({x:i.impact.x/U,y:i.impact.y/U});const n=this.impacts[this.impactCursor++%this.impacts.length];n.x=i.impact.x/U,n.y=i.impact.y/U,n.time=a.time,n.damage=i.damage.final,n.angle=i.id%13*.48}i.target==="player"&&(this.struck=a.time,this.shield=a,this.message="异色弹命中",this.scatter(a,14,s));break;case"DEATH":i.target==="enemy"&&(this.ghost=a,this.scatter(a,39,s));break;case"UPGRADE":this.upgrade=a.time,this.message="强化已生效",this.scatter(a,18,s);break;case"COUNTER_DENIED":this.message="能量不足";break}}}scatter(t,e,s,i=!1){const a=Math.min(s,this.particles.length);for(let n=0;n<Math.min(e,a);n++){const h=this.rng.integer(0,1023)/1024*Math.PI*2,c=this.rng.integer(44,210),r=this.particles[this.cursor++%a];r.x=t.x,r.y=t.y,r.vx=Math.cos(h)*c,r.vy=Math.sin(h)*c,r.color=t.polarity?16750704:5556991,r.start=t.time,r.size=this.rng.integer(1,3),r.life=i?.22:this.rng.integer(15,42)/100,r.inward=i}}}const Vt=["bulwark","tender","anvil","prism","mirror","shard","scissor","skate","tessera","kite","halo"],Wt=[["#fff0ce","#d6a576","#9e6144","#462e30","#ffb34f","#ff6336"],["#edffff","#9bdedd","#4b9ead","#194459","#a0ffe7","#58edff"],["#fff1ff","#cfb8ed","#84699f","#392745","#edb2ff","#ff70b0"]];function Kt(l,t,e){if(e)return t+(e===2?3:0);const s=Vt.indexOf(l);return 6+(s<0?0:s<9?s:s+2*t)}function Xt(l){const t=document.createElement("canvas");t.width=t.height=1024;const e=t.getContext("2d"),s="#0b1222",i="#111a2a";for(let n=0;n<21;n++){const h=n<6,c=h&&n>=3,r=n-6,v=h?n%3:r<9?Math.floor(r/3):Math.floor((r-9)/2),m=r<9?r%3:3+(r-9)%2,[o,f,u,d,p,y]=Wt[v],b=c?y:p;e.save(),h?e.translate(168+336*v,c?360:120):e.translate(64+r%8*128,544+128*Math.floor(r/8));const x=h?1.18:1.27;e.scale(x,x),e.lineJoin="round";const L=e.createLinearGradient(-12,h?-64:-31,13,h?72:35);[o,f,u,d,f,o,u,d].forEach((T,A)=>L.addColorStop([0,.19,.33,.41,.44,.53,.71,1][A],T));const g=(T,A=L,S=s,B=1.6)=>{const X=new Path2D(T);A&&(e.fillStyle=A,e.fill(X)),B&&(e.strokeStyle=S,e.lineWidth=B,e.stroke(X))},M=(T,A=o,S=1.2)=>g(T,"",A,S),w=(T,A,S,B,X,Lt=0,Mt=2*Math.PI)=>{e.beginPath(),e.arc(T,A,S,Lt,Mt),e.strokeStyle=B,e.lineWidth=X,e.stroke()},I=T=>{for(const A of[-1,1])e.save(),e.scale(A,1),T(),e.restore()},C=(T,A,S,B)=>{e.save(),e.translate(T,A),e.scale(S/10,B/16),g("M0 -16L10 -2L0 16L-10 -2Z",d,o,1),g("M0 -13L7 -2L0 12L-7 -2Z",b,s,1),g("M0 -12L-6 -2L0 3L4 -2Z","#fffefa","",0),g("M0 3L7 -2L0 12Z",y,"",0),e.restore()},N=(T,A,S)=>{w(T,A,S*.55,s,S*1.1),w(T,A,S*.94,f,1.7),w(T,A,S*.68,u,2.2);for(let B=0;B<8;B++)w(T,A,S*.74,b,1.6,B*.785,B*.785+.41);w(T,A,S*.33,b,S*.44),w(T,A,S*.14,o,S*.23)};if(!h)I(()=>{if(m===3)g("M3 -5L35 -31L29 -2L14 16L10 27L5 15Z"),g("M13 -7L31 -24L21 -2L10 9Z",d),M("M13 1L26 -16",p,2),g("M18 8L37 -9L27 10L14 19Z",u);else if(m===4)w(0,0,29,d,9,-1.37,1.37),w(0,0,31,f,3,-1.32,1.32),w(0,0,27,b,1.8,-1.15,.26),g("M7 -4L32 -16L37 2L29 16L18 6L6 5Z"),C(29,0,4,10);else if(v===0){const T=["M3 -19L23 -25L39 -14L42 4L28 19L17 13L10 25L3 17Z","M5 -6L16 -23L28 -21L33 -13L31 16L20 24L13 20L11 9L3 8Z","M0 -20L32 -24L44 -11L43 13L31 24L21 19L12 30L0 23Z"][m];g(T),g("M10 -10L21 -17L29 -11L27 7L18 14L9 9Z",d);for(let A=0;A<3;A++)M("M16 "+(-8+A*5)+"l9 -2",A===1?b:u,2.4);m!==1&&g("M31 -15L38 -10L39 4L32 11Z",u),m===2&&N(30,1,9),m===1&&M("M19 -19L26 -17L27 -2",o,1.5)}else v===1?(m===0&&g("M2 9L15 -25L37 -33L29 0L12 21Z"),m===1&&g("M3 -4Q18 -30 38 -18Q27 -16 32 3Q25 20 8 15L18 0Z"),m===2&&g("M4 5L29 -38L24 -6L36 -15L21 14L6 30Z"),g("M8 9L17 -12L26 -16L20 2Z",d),M("M10 11L23 -11",p,2),m===0&&C(21,-10,4,12),m===1&&w(0,0,22,p,1.4,-1.8,1.1)):(g(["M4 -14L40 -34L28 -5L17 3L31 29L8 15Z","M0 -11L39 -15L27 -6L42 1L18 6L8 22Z","M4 -23L19 -29L37 -19L26 -8L42 9L23 8L13 26L2 13Z"][m]),g("M7 -8L30 -14L19 -2L11 12Z",d),M("M11 4L22 -8L16 2",b,1.8),m===2&&g("M17 12L33 13L25 23Z",f))}),g(v===0?"M-12 -15L0 -23L12 -15L13 8L0 23L-13 8Z":"M0 -25L13 -4L7 14L0 28L-7 14L-13 -4Z",L),v===0?N(0,1,10):C(0,1,8,16);else if(v===0)I(()=>{g("M0 -42L36 -55L84 -38L111 -6L92 29L49 41L20 61L0 45Z",d),g("M9 -29L44 -67L72 -58L72 -42L48 -23L36 18L18 26Z"),e.save(),e.translate(c?18:0,c?-12:0),g("M50 -35L86 -48L110 -29L115 3L104 32L85 45L57 27L49 4Z"),g("M64 -23L88 -35L101 -24L106 4L92 25L69 21L60 5Z",i);for(let T=0;T<5;T++)M("M70 "+(-16+T*7)+"l26 -6",c?y:u,3.8);g("M53 -16L65 -7L73 33L65 54L53 48L48 13Z"),M("M60 7L64 38",b,3),e.restore(),c&&(g("M22 24L47 19L53 63L42 83L28 70Z"),M("M35 35L42 70",y,5),g("M29 -36L41 -84L52 -78L46 -46Z",u)),N(47,-12,17),g("M1 -35L21 -48L35 -26L33 24L12 57L0 52Z"),M("M18 -36L26 -23L24 18L11 36",o,2)}),N(0,2,c?36:26),c&&C(0,2,13,24);else if(v===1){w(0,0,61,d,9),w(0,0,64,f,2);for(let T=0;T<12;T++)w(0,0,60,b,2.8,T*.524,T*.524+.29);I(()=>{g("M10 11Q61 -68 110 -47Q68 -32 81 20Q66 55 20 49L37 24Z"),g("M18 22Q63 -43 87 -38Q58 -10 70 17L44 35Z",d),M("M30 25Q54 -13 74 -26Q52 11 62 19L44 29",p,2);for(let T=0;T<3;T++)e.save(),e.translate(51+22*T,4-T*10),e.rotate(.36+T*.23),c&&e.translate(9,-25),C(0,0,8-T,c?40-T*4:26-T*4),e.restore();c&&(w(0,0,87,f,2.5,-1.4,1.34),g("M62 35Q117 35 130 -7L119 37L75 56L41 58Z"),C(88,27,8,19)),g("M0 -48L29 -35L43 -4L25 40L0 65L8 23L14 0L3 -30Z")}),C(0,-52,10,c?37:24),N(0,0,29),C(0,0,c?20:15,c?50:35)}else I(()=>{g("M5 -21L56 -30L99 -12L71 17L32 37L8 25Z",d),e.save(),e.rotate(c?-.23:.07),g("M12 11L51 -26L125 -57L103 -21L67 4L46 29L27 24Z"),g("M30 10L63 -19L111 -45L89 -19L53 2L43 20Z",i),M("M38 10L63 -13L96 -33L79 -15",p,2.5),g("M59 12L94 -15L119 -19L93 5Z",f),e.restore(),g(c?"M22 5L68 11L125 72L74 56L39 32L31 55Z":"M22 5L68 11L91 46L57 32L31 55Z"),M(c?"M45 16L71 24L106 60L67 38":"M45 16L68 22L80 36",y,3),C(46,-5,10,21),c&&g("M19 -26L40 -83L54 -63L34 -32Z",f),g("M0 -55L25 -32L37 -6L16 31L5 60L0 32Z"),M("M9 -37L25 -4L15 23",b,2)}),C(0,0,c?22:16,c?53:38),c&&C(0,0,9,29);e.restore()}const a=l.createTexture();if(!a)throw new Error("无法分配机体图集");return l.bindTexture(l.TEXTURE_2D,a),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,t),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAX_LEVEL,3),l.generateMipmap(l.TEXTURE_2D),a}const gt=[-1,1],Qt=[16759928,9761242,14200831],jt=[16740669,14876663,16746438];function ut(l){return!l?.sector||!l.voyage?0:Math.min(1,l.sector.elapsed/(l.voyage.flight*$))}function zt(l,t,e,s,i){const a=s?2:[3,6,12][i];let n=0;for(let h=0;h<t.impacts.length&&n<a;h++){const{x:c,y:r,time:v,damage:m,angle:o}=t.recentImpact(h),f=Math.min(9,m),u=(e-v)/(.105+.016*f);if(u<0||u>=1||!f)continue;n++;const d=(1-u)**1.4,p=7+f*3.2,y=f<4?12315131:f<6?16766859:15777535;if(l.push(c,r,p*(1.2-u*.52),1.3+f*.22,y,.9*d,1,o),l.push(c,r,p*.66,2,16774878,.92*d,1,o+1.57),s)continue;const b=Math.min(5+i*4,2+f);for(let x=0;x<b;x++){const L=o+x*6.283/b,g=p*(.35+u*(x%2?1.12:1.8));l.push(c+Math.cos(L)*g,r+Math.sin(L)*g,p*(.16+.19*(1-u)),.94+f*.08,x%2?y:16771791,d*.97,1,L)}f>=5&&l.push(c,r,p*(.45+u),p*(.26+u*.78),y,.35*d,4,o),f>=7&&l.push(c,r,p*.41,p*.41,16775898,.92*d,6,-o)}}function Yt(l,t,e,s,i,a,n){const h=(a-t.upgrade)/.62,c=(a-t.struck)/.3,r=(a-t.evade)/.24;for(const v of gt){const m=e+v*(19+i*.8);if(c>=0&&c<1){if(l.push(m,s+5,7,20,16732751,.93*(1-c),1,-v*.53),l.push(e+v*(31+i),s,2.3,14,16750720,1-c,2,-v*.34),!n)for(let o=0;o<3;o++)l.push(m+v*(9+c*21),s+c*(o-1)*38,5,1.6,16748912,1-c,1,v*(o-1)*.98)}else if(r>=0&&r<1)for(let o=0;o<2;o++)l.push(m+v*(9+o*6),s+(n?0:r*28-15)+o*6,1.8,18-o*4,9895906,(1-r)*.97,1,-v*.31);if(h>=0&&h<1){const o=Math.sin(Math.PI*h);if(l.push(m,s+5,4,23,16768645,o,1,-v*.48),!n)for(let f=0;f<3;f++){const u=(h+f*.16)%1;l.push(m+v*(5+12*u),s+26-67*u,6+f*1.7,7+f,16772012,o*(1-u),6,u*1.4)}}}if(!n&&h>=0&&h<1){const v=23+h*40;l.push(e,s,v,v*.56,16768656,.43*(1-h),4)}}function $t(l,t,e,s,i,a,n,h,c){const r=c?0:h,v=i?jt[s]:Qt[s],m=a.warning,o=m?Math.max(0,1-(m.release-a.combatTick)/m.pattern.warning):0,f=Math.max(0,1-(h-(n?.discharge??-100))/.24),u=(h-(n?.shift??-100))/.8,d=.26+.11*Math.cos(r*4)+o*.52+f*.38,p=i?8:4;for(let y=0;y<p;y++){const b=y*Math.PI*2/p+r*(i?-.83:.35),x=(i?45:32)-o*9,L=Math.cos(b)*x,g=Math.sin(b)*x;s===0&&l.push(t+L,e+g,i?8:5,2,v,d,2,b+1.57),s===1&&l.push(t+L*1.48,e+g*.82,3,i?10:7,v,d,1,b),s===2&&l.push(t+L,e+g,i?15:9,1.6,v,d,1,b+.65)}if(!c&&u>=0&&u<1)for(let y=0;y<16;y++){const b=y*.3927+u*.6,x=27+u*95;l.push(t+Math.cos(b)*x,e+Math.sin(b)*x*.71,15,2.4,v,.84*(1-u),1,b)}if(!(!m&&!f))for(const y of gt){const b=s===0?47:s===1?51:46,x=s===0?-12:s===1?i?-19:4:-5,L=5+o*9+f*(i?18:10);if(l.push(t+y*b,e+x,L,L,v,.62,s===0?4:s===1?1:6,s===2?y*.69:0),f&&!c){const g=i?5:2;for(let M=0;M<g;M++){const w=(M-(g-1)*.5)*.37+(s===2?y*.68:0);l.push(t+y*b+Math.sin(w)*15,e+x+Math.cos(w)*15,2.1,f*(i?30:19),v,.85*f,1,-w)}}}}const K=13820653,F=1584198,Jt=7968434,J=16176792,ot=[-1,1];function te(l){const t=l.ranks,e=(...i)=>i.reduce((a,n)=>a+(t[n]??0),0),s=l.metrics.cards;return{level:s,span:Math.min(13,s*.85),inlays:s?1+(s-1)%5:0,finish:Math.floor(Math.max(0,s-1)/5),speed:e("vernier"),gun:e("rapid","power","phase-lance","charge-cannon","breach-charge","anchor-sight","prismatic-fork"),shield:e("impact-gel","absorption-mesh","recovery-cycle","deep-cell","convert","scrap-reclaimer"),phase:e("phase-switch","phase-key","ion-sieve","phase-clock","phase-vent","residue","burst","overload","return-coil")}}function ee(l,t,e,s){if(!e.speed)return;const i=13+e.span*.6;for(let a=1;a<t.length;a++){const n=t[a-1],h=t[a],c=h.x-n.x,r=h.y-n.y;if(!c&&!r)continue;const v=Math.hypot(c,r),m=Math.atan2(r,c),o=a/t.length;for(const f of ot){const u=(n.x+h.x)/2+f*i,d=(n.y+h.y)/2+21;l.push(u,d,v*.59,1+e.speed*o,s,.42*o,2,m),e.speed>1&&l.push(u+f*5,d+4,v*.57,1.35,14862079,.5*o,2,m)}}}function se(l,t,e,s,i,a,n=0,h=0){const{level:c,span:r,inlays:v,finish:m,speed:o,gun:f,shield:u,phase:d}=i,p=[10013159,14993816,12758527,9629400,16767652][m%5],y=.84+.12*Math.sin(a*8);for(const b of ot){const x=(M,w,I,C,N,T,A=0,S=1)=>l.push(t+b*M,e+w,I,C,N,S,T,b*A),L=13+r*.6,g=(10+o*3)*(1+Math.max(0,n)*1.65+Math.min(0,n)*.64-b*h*.21);if(x(L,17+g*.73,4+o,g,s,1,0,.47*y),x(L,16+g*.54,1.95+o*.38,g*.71,14088191,1,0,.96*y),n<-.25&&x(L+6,-3,2,-n*10,11267583,1,-.44,-n*.86),c>=3&&(x(25+r,-1,6,19,F,1,-.41),x(25+r,-1,4,17,p,1,-.41),x(25+r,0,1.7,11,s,1,-.41)),c>=7&&(x(28+r,10,6,19,F,3,-.46),x(28+r,10,4,17,K,1,-.46),x(28+r,10,2,13,p,1,-.46)),c>=12&&(x(35+r,14,3.7,15,p,1,-.54),x(35+r,14,1.9,12,s,1,-.54,y),x(18+r,-12,2,17,J,1,-.2)),x(13+r*.6,18,1.7,5+o*2,K,1),x(14+r*.5,6,8+r*.24,21+r*.4,F,1,-.64),x(14+r*.5,5,7+r*.24,19+r*.4,K,1,-.64),x(16+r*.52,8,3.8,14,Jt,1,-.64),x(16+r*.5,9,1.15,12,p,2,-.64,.93),x(11+r*.52,14,2.7,8,F,1,-.29),x(11+r*.52,14,1.35,6,s,1,-.29,y),c){x(19+r,16,3,9,p,1,-.48),x(20+r,16,1.3,7,F,1,-.48),x(20+r,7,4+r*.12,12+r*.35,p,1,-.24),x(20+r,8,2.1,9,F,1,-.24);for(let M=0;M<v;M++)x(12+M*2.65+r*.44,4+M*2.3,1.25,3.9,p,2,.46)}u&&(x(10,-4,5,12+Math.min(5,u),6981279,3,-.22),x(10,-6,2.1,8,s,1,-.22)),f&&(x(16+r*.5,-4,2.7,10+Math.min(8,f),F,3),x(16+r*.5,-7,1.25,8+Math.min(7,f),J,1)),o&&(x(13+r*.6,13,5,7+o*2,F,3),x(13+r*.6,14,2.8,6+o,s,1)),d&&(x(7,-13,2.7,10+Math.min(6,d),14072570,1,-.28),x(7,-13,1.15,6,K,1,-.28)),m>0&&(x(23+r,12,3,10+Math.min(m,5)*2,p,1,-.46),x(24+r,14,1.4,8,s,1,-.46)),m>1&&x(12,-11,2,13,p,1,-.52)}l.push(t,e-3,13,28+Math.min(5,c),K,1,1),l.push(t,e-5,8,20,F,1,1),l.push(t,e-14,4,8,s,.91,1),l.push(t,e-20,1.5,9,J,.94,1),l.push(t,e+17,2.5,7,F,1,1),l.push(t,e+17,1.4,5,s,y,1),l.push(t,e,11,11,463646,1,0)}function ie(l,t){const e=t.x/U,s=t.y/U,i=Math.min(10,t.launchBonus??0),a=Math.atan2(t.vx,-t.vy),n=7+i*1.5;if(i){if(l.push(e,s+4,3.2+i*.38,n+3,9559023,.38,1,a),l.push(e,s,2.8+i*.2,n,10350571,.95,1,a),i>=2)for(const h of ot)l.push(e+h*(3.4+.23*i),s+3,1.2,3+i*.8,J,.92,1,a+h*.22);i>=4&&l.push(e,s+n*.77,2,5,13417471,.85,1,a)}l.push(e,s,1.9,n*.86,i?16775137:11982313,1,i?1:2,a)}const ae=`#version 300 es
precision highp float;
`,ne=`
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
}`;class bt{program;uniforms=new Map;constructor(t,e,s,i=ne){const a=t;this.gl=a;const n=a.createProgram();if(!n)throw new Error("WebGL2 无法分配程序");this.program=n;for(const[h,c]of[[a.VERTEX_SHADER,i],[a.FRAGMENT_SHADER,s]]){const r=a.createShader(h);if(!r)throw new Error("WebGL2 无法分配着色器");if(a.shaderSource(r,ae+c),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))throw new Error(`${e}: ${a.getShaderInfoLog(r)}`);a.attachShader(n,r),a.deleteShader(r)}if(a.linkProgram(n),!a.getProgramParameter(n,a.LINK_STATUS))throw new Error(`${e}: ${a.getProgramInfoLog(n)}`)}gl;use(){this.gl.useProgram(this.program)}location(t){return this.uniforms.has(t)||this.uniforms.set(t,this.gl.getUniformLocation(this.program,t)),this.uniforms.get(t)}float(t,e){this.gl.uniform1f(this.location(t),e)}vec2(t,e,s){this.gl.uniform2f(this.location(t),e,s)}rect(t,e,s,i){this.gl.uniform4f(this.location("uRect"),t,e,s,i)}texture(t){this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.uniform1i(this.location("uTexture"),0)}}class z{texture;framebuffer;width;height;constructor(t,e,s){this.width=Math.max(1,e),this.height=Math.max(1,s);const i=t.createTexture(),a=t.createFramebuffer();if(!i||!a)throw new Error("WebGL2 无法分配渲染缓冲");if(this.texture=i,this.framebuffer=a,t.bindTexture(t.TEXTURE_2D,i),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,this.width,this.height),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindFramebuffer(t.FRAMEBUFFER,a),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("渲染缓冲不完整")}destroy(t){t.deleteTexture(this.texture),t.deleteFramebuffer(this.framebuffer)}}const oe=`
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
}`,re=`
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
}`;function ce(l){return new bt(l,"geometry",re,oe)}class Y{data;buffer;vao;gl;count=0;constructor(t,e){this.gl=t,this.data=new Float32Array(e*12);const s=t.createBuffer(),i=t.createVertexArray();if(!s||!i)throw new Error("WebGL2 无法分配实例缓冲");this.buffer=s,this.vao=i,t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,s),t.bufferData(t.ARRAY_BUFFER,this.data.byteLength,t.DYNAMIC_DRAW);for(let a=0;a<3;a++)t.enableVertexAttribArray(a),t.vertexAttribPointer(a,4,t.FLOAT,!1,48,a*16),t.vertexAttribDivisor(a,1);t.bindVertexArray(null)}reset(){this.count=0}push(t,e,s,i,a,n,h,c=0,r=0,v=0){const m=this.count*12;if(m>=this.data.length)throw new Error("实例超过渲染容量");const o=this.data;o[m]=t,o[m+1]=e,o[m+2]=s,o[m+3]=i,o[m+4]=(a>>>16)/255,o[m+5]=(a>>>8&255)/255,o[m+6]=(a&255)/255,o[m+7]=n,o[m+8]=h,o[m+9]=c,o[m+10]=r,o[m+11]=v,this.count++}upload(){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.buffer),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,this.data,0,this.count*12)}draw(){return this.count?(this.gl.bindVertexArray(this.vao),this.gl.drawArraysInstanced(this.gl.TRIANGLES,0,6,this.count),this.gl.bindVertexArray(null),!0):!1}}const le=`in vec2 vUv;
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
`,he=`in vec2 vUv;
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
`,ue=`in vec2 vUv;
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
`,fe=`in vec2 vUv;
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
`,pe=`in vec2 vUv;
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
`,de=`in vec2 vUv;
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
`,me=`in vec2 vUv;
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
    float t=uTime*.045+uSeed*.013;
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
        float ribbon = exp(-abs(p.y-.33-.15*sin(p.x*4.+uTime*.19))*18.);
        float echo = exp(-abs(p.y-.56-.10*cos(p.x*5.3-uTime*.13))*23.);
        c = vec3(.017,.036,.049) + vec3(.033,.09,.094)*ribbon*(.45+cloud);
        c += vec3(.047,.042,.095)*echo*(.7+cloud)+dust*vec3(.19,.29,.34);
    } else if (uBiome > 2.5) {
        float crack = exp(-abs(p.x-.48-.15*sin(p.y*6.7))*30.);
        float shards = smoothstep(.975,.995,fract((p.x*.7-p.y)*13.0));
        c = vec3(.034,.023,.056) + vec3(.101,.052,.143)*crack*(.55+cloud);
        c += shards*vec3(.041,.033,.064) + dust*vec3(.26,.22,.39);
    }
    float time=uTime*.105;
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
        c=planet(c,p,vec2(.13+.145*sin(time),.26+.095*cos(time*.74)),.32+.07*transit,vec3(.51,.245,.135),.36,false);
        float plume=abs(p.y-.34-.14*sin(5.*p.x+time*.92)-cloud*.22);
        c+=vec3(.22,.075,.026)*exp(-plume*17.)*(.25+.75*cloud);
        float gas=noise(p*vec2(3.,9.)+vec2(-time,.0));
        c+=vec3(.087,.031,.012)*gas*exp(-abs(p.y-.21-.13*sin(5.*p.x+time))*10.);
    } else if(uBiome>1.5 && uBiome<2.5) {
        c=planet(c,p,vec2(.72+.16*cos(time),.30+.112*sin(time)),.226+.062*transit,vec3(.24,.46,.53),-.42+.23*sin(time*.62),true);
        float folds=noise(vec2(p.x*7.+time,p.y*1.8));
        float curtain=p.y-.26-.08*sin(p.x*6.3+time)-.045*folds;
        float pleat=sin(p.x*17.+folds*4.+time*1.8);
        c+=vec3(.039,.20,.158)*exp(-abs(curtain)*11.)*(.5+.5*folds);
        c+=vec3(.062,.094,.17)*exp(-abs(curtain-.08-.06*pleat)*24.);
        c+=vec3(.048,.18,.11)*exp(-abs(curtain+.05+.02*pleat)*37.)*(.7+.3*pleat);
    } else if(uBiome>2.5) {
        c=planet(c,p,vec2(.2+.14*sin(time),.25+.108*cos(time)),.208+.05*rise,vec3(.345,.25,.55),.42+.19*sin(time),true);
        vec2 uv=(p-vec2(.81+.105*cos(time*.74),.33+.103*cos(time)))*vec2(1.333,1.);
        float d=length(uv);
        float jet=exp(-abs(uv.y+uv.x*(.47+.3*sin(time)))*58.);
        float orbit=length(vec2(uv.x,3.8*(uv.y+.24*uv.x)));
        float plasma=.5+.5*sin(orbit*111.-time*9.+uv.x*28.);
        c+=vec3(.17,.09,.24)*(.37+.63*plasma)*exp(-abs(orbit-.206)*26.);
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
`,ve=`in vec2 vUv;
out vec4 frag;
uniform float uIntensity, uPolarity, uTime;
void main() {
    float d = abs(vUv.y*2.-1.);
    float alpha = exp(-d*d*8.) * (.50+.50*vUv.x) * uIntensity;
    float threads = .8 + .2*cos(d*22.+vUv.x*5.-uTime*8.);
    vec3 c = mix(vec3(.22,.62,.95),vec3(1.,.46,.26),uPolarity)*threads*alpha;
    frag = vec4(c,alpha*.83);
}
`,ye={beam:le,bloom:he,dissolve:ue,resonance:fe,shield:pe,shockwave:de,starfield:me,trail:ve},{width:_,height:P,playerRadius:xe}=ft,k=U,O=[5556991,16750704],et=[_/2,P/2,_,P];class Ae{gl;canvas;programs;drawCalls=0;geometry;atlas;icons;particles;fixtureBolts;fixtureParticles;scene=null;glow=null;fixtureTier=-1;frame=null;constructor(t){this.canvas=t;const e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("当前浏览器无法建立 WebGL2 上下文。");this.gl=e,this.programs=new Map(Dt.map(s=>[s,new bt(e,s,ye[s])])),this.geometry=ce(e),this.atlas=Xt(e),this.icons=new Y(e,3072),this.particles=new Y(e,721),this.fixtureBolts=new Y(e,1e4),this.fixtureParticles=new Y(e,2e4),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.clearColor(0,0,0,0)}resize(t,e){const s=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);this.canvas.width=Math.min(s,Math.max(2,Math.round(t))),this.canvas.height=Math.min(s,Math.max(2,Math.round(e))),this.scene?.destroy(this.gl),this.scene=null,this.dropGlow()}dropGlow(){for(const t of this.glow??[])t.destroy(this.gl);this.glow=null}bind(t,e=!1){const s=this.gl;s.bindFramebuffer(s.FRAMEBUFFER,t?.framebuffer??null);const i=t?.width??this.canvas.width,a=t?.height??this.canvas.height;e&&s.clear(s.COLOR_BUFFER_BIT);const n=Math.min(i/_,a/P);s.viewport(Math.floor((i-_*n)/2),Math.floor((a-P*n)/2),Math.floor(_*n),Math.floor(P*n))}quad(t,e,s){const i=this.programs.get(t.name),a=this.frame;i.use(),i.rect(...t.rect),i.vec2("uField",_,P),i.float("uAngle",t.angle??0),i.float("uAge",t.age??0),i.float("uTime",a.reduced?0:a.time),i.float("uIntensity",t.power),i.float("uPolarity",t.polarity??a.polarity),i.float("uSeed",a.seed%1021),i.float("uQuality",W[a.quality].index),t.name==="starfield"&&i.float("uJourney",ut(a.view));const n=a.view?.voyage?.biome;i.float("uBiome",n==="foundry"?1:n==="aurora"?2:n==="rift"?3:0),e&&i.texture(e),s?.(i),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.drawCalls++}loadFixture(t){if(t===this.fixtureTier)return;this.fixtureTier=t;const[e,s]=Ot[t],i=new pt(4621,"visual");for(const[a,n,h]of[[this.fixtureParticles,s,!1],[this.fixtureBolts,e,!0]]){a.reset();for(let c=0;c<n;c++){const r=i.integer(0,_-1),v=i.integer(0,P-1),m=h?4:1.35;a.push(r,v,m,m,O[c%2],h?.9:.28,h?c%2:0,0,i.integer(-16,16),i.integer(8,55))}a.upload()}}drawBatch(t,e=!1){this.geometry.use(),this.geometry.texture(this.atlas),this.geometry.vec2("uField",_,P),this.geometry.float("uTime",e&&!this.frame.reduced?this.frame.time%100:0),t.draw()&&this.drawCalls++}segment(t,e,s,i,a,n,h){return{name:t,rect:[(e+i)/2,(s+a)/2,Math.max(1,Math.hypot(i-e,a-s)),n],angle:Math.atan2(a-s,i-e),power:h}}visualQuads(t){const e=[],{view:s,effect:i,time:a,feedback:n,intensity:h,reduced:c}=t,r=a%1.65,v=(m,o,f,u,d)=>{if(!o)return;const p=a-o.time;p<0||p>=u||e.push({name:m,rect:[o.x,o.y,f,f],polarity:o.polarity,age:p,power:d*h*(c?.58:1)})};if(i==="battle"&&s&&n){const m=s.player.x/k,o=s.player.y/k,f=s.player.polarity,u=s.ranks.vernier??0,d=n.trail.slice(-Math.min(24,W[t.quality].trail+u*3));if(!c)for(let b=1;b<d.length;b++){const x=d[b-1],L=d[b];(x.x!==L.x||x.y!==L.y)&&e.push(this.segment("trail",x.x,x.y+13,L.x,L.y+13,6+(17+u*4)*b/d.length,(.28+.065*u)*h*b/d.length))}const p=s.voyage?.guard,y=p!==void 0||s.sector?.bossPhase===2&&s.voyage?.protection===void 0;if(s.enemy&&y&&!c&&e.push({name:"shield",rect:[s.enemy.x/k,s.enemy.y/k,420,420],polarity:p??1,age:1,power:.26*h}),(s.invulnerable||s.resonanceTicks||n.shield&&a-n.shield.time<.2)&&e.push({name:"shield",rect:[m,o,112,112],polarity:f,age:n.shield?a-n.shield.time:1,power:h*(c?.44:.8)}),n.beam&&a-n.beam.time<.085){const b=n.beam;e.push(this.segment("beam",b.x,b.y-12,b.x,b.y-49,18,.6*h))}return v("resonance",n.burst,740,.72,.95),v("dissolve",n.ghost,94,.43,.9),e}if(i==="shield"&&e.push({name:i,rect:[500,385,384,384],age:r,power:h}),i==="resonance"&&e.push({name:i,rect:[500,385,690,690],age:Math.min(.7,r*.47),power:h}),i==="dissolve"&&e.push({name:i,rect:[500,360,340,340],age:r*.26,power:h}),i==="beam"&&e.push(this.segment("beam",180,440,823,278,110,h*(r<.58?.2:.94))),i==="trail")for(let m=0;m<15;m++){const o=190+40*m,f=410+Math.sin(m*.34+a*1.3)*73;e.push(this.segment("trail",o,f,o+40,410+Math.sin((m+1)*.34+a*1.3)*73,24+m*2,h*(m+1)/16*(c?.45:.92)))}return i==="bloom"&&(e.push({name:"shield",rect:[380,375,240,240],polarity:0,power:h}),e.push({name:"shield",rect:[620,375,240,240],polarity:1,power:h}),e.push({name:"resonance",rect:[500,375,420,420],age:.24,power:h*.75})),e}composite(t,e,s){const i=this.gl;if(e===0||!t.length)return;const a=Math.max(2,Math.round(_*e)),n=Math.max(2,Math.round(P*e));this.glow&&this.glow[0].width!==a&&this.dropGlow(),this.glow??=[new z(i,a,n),new z(i,a,n),new z(i,a,n)];const[h,c,r]=this.glow;this.bind(h,!0);for(const m of t)this.quad(m);const v=(m,o,f)=>{this.bind(o,o!==null),this.quad({name:"bloom",rect:et,power:s},f.texture,u=>{u.float("uStage",m),u.vec2("uResolution",f.width,f.height)})};v(0,c,h),v(1,r,c),v(2,c,r),i.blendFunc(i.ONE,i.ONE),v(3,null,c),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA)}world(t){const e=t.view,s=this.icons;if(s.reset(),e){const i=e.voyage?.biome,a=i==="aurora"?1:i==="rift"?2:0,n=W[t.quality].index;if(i&&Ht(s,t.reduced?0:t.time,a,ut(e),n),e.warning)for(const u of e.warning.paths){const d=u.x/k,p=u.y/k,y=u.vx*140/k,b=u.vy*140/k;s.push(d+y/2,p+b/2,Math.hypot(y,b)/2,.72,O[u.polarity],.42,2,Math.atan2(b,y)),s.push(d,p,3,3,O[u.polarity],.85,u.polarity)}e.voyage?.biome==="foundry"&&(s.push(500,540,59,1.1,14857332,.37,2),s.push(442,622,1,83,14857332,.26,2),s.push(558,622,1,83,14857332,.26,2));for(const u of e.enemies??(e.enemy?[e.enemy]:[])){const d=u.x/k,p=u.y/k,y=e.sector?.bossPhase??0,b=u.kind??"bulwark",x=Kt(b,a,y),L=(u.radius??24*k)/k,g=Math.min(57,22+L);Gt(s,d,p,y?142:g,y?101:g,x,a,e.arrivalTicks??100,!!y,t.reduced),y?$t(s,d,p,a,y===2,e,t.feedback,t.time,t.reduced):s.push(d-19+19*u.hp/u.maxHp,p-g*.87-3,19*u.hp/u.maxHp,1.7,16750704,1,2)}t.feedback&&Zt(s,t.feedback,t.time,n,t.reduced),t.feedback&&zt(s,t.feedback,t.time,t.reduced,W[t.quality].index);const h=e.player.x/k,c=e.player.y/k,r=O[e.player.polarity],v=te(e);t.feedback&&!t.reduced&&ee(s,t.feedback.trail,v,r);for(const u of e.friendly)ie(s,u);const m=t.reduced?void 0:t.feedback?.attitude,o=m?.project(s,h,c)??s;se(o,h,c,r,v,t.reduced?0:t.time,m?.thrust??0,m?.roll??0),t.feedback&&Yt(o,t.feedback,h,c,v.span,t.time,t.reduced);const f=xe/.8;s.push(h,c,f,f,r,1,4),s.push(h,c,2,2,16777215,1,0);for(const u of e.hostile){const d=u.x/k,p=u.y/k,y=u.radius/k,b=O[u.polarity],x=Math.atan2(u.vy,u.vx);switch(u.silhouette){case"dart":s.push(d-1.2*y*Math.cos(x),p-1.2*y*Math.sin(x),2.5*y,1.12*y,b,.68,1,x);break;case"lens":s.push(d,p,1.12*y,1.86*y,b,.58,3,x);break;case"halo":s.push(d,p,1.92*y,1.92*y,b,.72,4);break;case"star":s.push(d,p,1.88*y,1.88*y,b,.72,6,x);break}}for(const u of e.hostile){const d=u.radius/k*1.2;s.push(u.x/k,u.y/k,d,d,O[u.polarity],1,7+u.polarity)}}else if(t.effect==="silhouettes"){const i=t.reduced?.6:.55+.25*Math.sin(t.time*2),a=11454167,n=4810107,h=1056301;s.push(130,430,58,64,a,1,5),s.push(130,421,22,31,n,1,5),s.push(130,430,12,12,O[t.polarity],1,4),s.push(310,430,62,36,a,1,3),s.push(310,430,44,18,n,1,3),s.push(310,430,16,3,16750704,i,2),s.push(443,425,25,44,a,1,5,-.75),s.push(517,425,25,44,a,1,5,.75),s.push(480,430,29,45,n,1,3),s.push(480,439,14,8,16750704,i,1),s.push(617,417,16,52,a,1,3,-.22),s.push(683,417,16,52,a,1,3,.22),s.push(650,449,40,25,n,1,3),s.push(650,443,16,9,16750704,i,1),s.push(854,425,97,69,n,1,3),s.push(854,425,77,53,a,1,3),s.push(854,425,65,44,h,1,3),s.push(854,425,26,26,14268671,i,4),s.push(806,424,12,12,5556991,i,0),s.push(902,424,12,12,16750704,i,1)}else(t.effect==="shield"||t.effect==="shockwave")&&(s.push(500,t.effect==="shield"?385:405,48,48,11454167,1,5),s.push(500,t.effect==="shield"?385:405,12,12,O[t.polarity],1,4));s.upload(),this.drawBatch(s)}draw(t){this.frame=t,this.drawCalls=0;const e=W[t.quality],{reduced:s,time:i,effect:a}=t;this.loadFixture(t.density);const n=a==="shockwave",h=t.feedback?.wave,c=n?i%1.3*.37:h?i-h.time:1,r=c<.47&&c>=0,v={name:"starfield",rect:et,power:s?.6:1};if(r&&e.distortion&&!s){const o=Math.round(Math.min(this.canvas.width,this.canvas.height*_/P));this.scene??=new z(this.gl,o,Math.round(o*P/_)),this.bind(this.scene,!0),this.quad(v),this.bind(null,!0),this.quad({name:"shockwave",rect:et,power:t.intensity,age:c},this.scene.texture,f=>{f.vec2("uCenter",n?.5:h.x/_,n?.54:h.y/P),f.float("uOverlay",0)})}else this.bind(null,!0),this.quad(v);const m=this.visualQuads(t);for(const o of m)this.quad(o);if(this.composite(m,s?0:e.bloom,.67*t.intensity),this.drawBatch(this.fixtureParticles,!0),this.particles.reset(),t.feedback)for(const o of t.feedback.particles.slice(0,s?30:e.particles)){const f=i-o.start;if(f<0||f>=o.life)continue;const u=o.inward?o.life-f:f;this.particles.push(o.x+o.vx*u,o.y+o.vy*u,o.size,o.size,o.color,.52*(1-f/o.life),0)}if(r){const o=n?500:h.x,f=n?405:h.y,u=15+270*c/.47;this.particles.push(o,f,u/.8,u/.8,9555437,.35*(1-c/.47),4)}this.particles.upload(),this.drawBatch(this.particles),this.drawBatch(this.fixtureBolts,!0),this.world(t)}}export{be as A,ht as B,Te as C,Ot as D,Dt as E,we as F,wt as M,W as Q,Ae as S,vt as V,mt as a,Me as e,Le as o,Ee as r};

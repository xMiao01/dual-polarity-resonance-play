import{S as I,F as mt,R as vt,T as z}from"./index-DzqIYBVq.js";const H={colour:"glass",pressure:0,climate:0};class kt{last=-1;pressure=0;flow=0;contacts=0;lastHit=-1;hits=0;previous=H;reset(){this.last=-1,this.previous=H}read(t,e){const s=t.combatTick,a=t.metrics.absorbed+t.metrics.grazed;if(this.last===s&&t.phase==="fighting")return this.previous;(this.last<0||s<this.last)&&(this.pressure=this.flow=0,this.contacts=a,this.hits=t.metrics.hits,this.lastHit=-1e3);const i=Math.max(1,Math.min(60,s-this.last));this.last=s,t.metrics.hits>this.hits&&(this.lastHit=s),this.hits=t.metrics.hits,this.flow=Math.min(1,this.flow*Math.exp(-i/145)+Math.max(0,a-this.contacts)*.29),this.contacts=a;let o=0;for(const c of t.hostile){if(c.polarity===t.player.polarity)continue;const d=(c.x-t.player.x)/I,n=(c.y-t.player.y)/I,f=d*d+n*n;f<38416&&d*c.vx+n*c.vy<0&&(o+=1-f/38416)}const l=t.sector?.bossPhase??0,u=Math.min(1,o*.21+t.hostile.length*.009+(t.warning?.paths.length??0)*.008+(t.player.hp<=1?.42:0)+(s-this.lastHit<110?.25:0)+l*.23);this.pressure+=(u-this.pressure)*(1-Math.exp(-i/(u>this.pressure?18:110)));const r=e==="aftermath"?"shadow":e==="release"?"breath":t.resonanceTicks>0||this.flow>.75?"radiance":l===2||this.pressure>(this.previous.colour==="surge"?.4:.56)?"surge":l||this.pressure>.21||e==="pursuit"?"chamber":"glass",m=l&&t.enemy?1-t.enemy.hp/t.enemy.maxHp:0,v=!l||!t.enemy?0:m>=.78?4:l===2?3:m>=.23?2:1;return this.previous={colour:r,pressure:this.pressure,ascent:v,climate:t.voyage?.biome==="aurora"?1:t.voyage?.biome==="rift"?2:0}}}function St(h,t,e){const{colour:s,pressure:a,climate:i}=e,o=Math.floor(t/16),l=.88+.12*Math.sin(Math.PI*(t%64)/64),u=(Math.floor(o/2)+i)%2===1,r=s==="breath"||s==="shadow",m=r?0:e.ascent??0,v=i===0?"reed":i===1?"flute":"bow",c=m===4?"bow":m===3?u?"bow":v:m?v:s==="shadow"?"reed":s==="breath"?"bell":s==="surge"?"bow":s==="radiance"?u?"bell":"flute":s==="chamber"?u?"reed":"bow":u?"flute":"bell",d=[];for(const n of h){if(r&&(n.layer==="danger"||n.layer==="battle"||n.layer==="rhythm")||m===1&&n.layer==="danger")continue;const f=n.layer==="melody",p=n.layer==="atmosphere",x=n.layer==="battle",g=c==="reed"||c==="flute",y=f?c:p?u?"pad":"bow":x?s==="surge"?"reed":"pad":n.wave,M=f?s==="surge"?.79:g?1.13:1:p?.96:1,b=m?f?(m>=3?1.23:.86)+m*.055:x?.66+m*.108:p?.86:.76+m*.06:1,L=n.gain*l*b*(f?r?.77:.98:p?.8:x?.75+.22*a:.92),E=(n.pan??0)*(u?-1:1);if(d.push({...n,wave:y,gain:L,time:n.time*M,pan:E,attack:f?g?.044:c==="bow"?.063:.015:n.attack}),m>=3&&f&&n.from>226&&d.length<8){const w=m===4&&n.from<500?2:1;d.push({...n,from:n.from*w,to:n.to*w,wave:m===4?"bell":v,gain:L*(m===4?.28:.17),pan:u?-.43:.43,offset:.023,time:n.time*.86,attack:.04})}else if(f&&d.length<8&&n.from>180&&(s==="radiance"||s==="surge"&&t%8===0)){const w=s==="radiance"&&n.from<530?2:.5;d.push({...n,from:n.from*w,to:n.to*w,wave:w===2?"bell":"bow",gain:L*(w===2?.21:.37),pan:u?.4:-.4,offset:.027,attack:.046,time:n.time*.91})}}return d.slice(0,10)}const lt=16,nt=.15,ht=["atmosphere","melody","rhythm","battle","danger"],at=h=>440*2**((h-69)/12),Ut={drift:["星域漫游",.94,.64,.06,.05,0],pursuit:["交火追逐",.79,.72,.75,.78,.15],critical:["临界压迫",.61,.36,.93,.96,.97],release:["共振释压",.89,.92,.23,.29,.02],aftermath:["余波与失联",.85,.35,0,0,0]},Ct=[[48,52,55,60,64],[48,50,57,62,65],[47,50,55,62,65],[48,52,55,60,64]],It=[0,1,2,3,4,2,3,4],Pt=[[[0,67,6],[6,62,2],[8,67,6],[14,62,2]],[[0,67,2],[2,62,2],[4,67,2],[6,71,2],[8,74,6]],[[0,72,6],[6,69,2],[8,72,6],[14,69,2]],[[0,72,2],[2,69,2],[4,66,2],[6,69,2],[8,62,6]]],_t=[[43,55,59,62],[43,55,59,62],[38,54,57,60],[38,54,57,60]],Bt=[[66,66,67,69],[69,67,66,64],[62,62,64,66],[],[66,66,67,69],[69,67,66,64],[62,62,64,66],[],[64,64,66,62],[],[],[],[66,66,67,69],[69,67,66,64],[62,62,64,66],[]].map((h,t)=>t===3?[[0,66,6],[6,64,2],[8,64,8]]:t===7||t===15?[[0,64,6],[6,62,2],[8,62,8]]:t===9||t===10?[[0,64,4],[4,66,2],[6,67,2],[8,66,4],[12,62,4]]:t===11?[[0,64,4],[4,57,4],[8,57,8]]:h.map((e,s)=>[s*4,e,4])),D=[38,54,57,62],Z=[45,52,57,61],ut=[43,55,59,62],Ft=[D,Z,D,Z,D,Z,D,D,Z,ut,ut,Z,D,Z,D,D];function ot(h,t){return 15/([90,102,114][h]+t*4)}function xt(h,t,e,s,a){const i=Math.floor(h/lt),o=h%lt,l=e===0?Math.floor(i/2)%4:e===1?i%4:i%16,u=e===0?Ct[l]:e===1?_t[l]:Ft[l],r=a?nt:ot(e,s),m=[],v=(f,p,x,g,y,M=0,b=.018)=>{const L=at(p);m.push({layer:f,from:L,to:L,gain:g,wave:y,pan:M,attack:b,time:x*r})},c=a?0:Math.floor(i/(e===2?16:4))%4,d=c===1||c===3||s>0;o===0&&(v("atmosphere",u[0],16,.069,"pad",-.12,.26),v("atmosphere",u[2],15,.039,"pad",.25,.31),(e>0||a||d)&&v("atmosphere",u[1],14,.037,"pad",-.34,.22));const n=(f,p)=>{v("melody",f,p,e===0?.078:.091,t?"triangle":"bell",t?.13:-.13,.023),(e===2&&(o%8===0||d)||a||s===2)&&v("melody",f-12,p*1.13,.043,"pad",t?-.23:.23,.056)};if(e===0)o%2===0&&(a||d||o%4===0||o===10)&&n(u[It[o/2]]+12,3.7);else{const f=e===1?Pt[l]:Bt[l];for(const[p,x,g]of f)p===o&&n(x,g*(e===1?.84:1.05))}if(o%(e===0&&!a&&!s?8:4)===0&&(v("rhythm",u[0]-12,1.75,.096,"sine",0,.008),(o===0||o===8)&&v("battle",u[0],3.5,.067,"triangle",0,.032)),e===2||a||d){const f=a||s===2?2:4;o%f===f-2&&v("battle",u[1+Math.floor(o/f)%3],2.2,.045,"pad",o<8?-.36:.36,.04)}return(o===0||o===8)&&v("danger",u[0],6,.054,"pad",.16,.08),m}const Dt=(h,t)=>xt(h,t,0,0,!0),Nt=(h,t,e=0,s=0)=>xt(h,t,e,s,!1),A=(h,t,e,s,a="sine",i={})=>({from:h,to:t,time:e,gain:s,wave:a,...i}),U=(h,t,e,s,a=0)=>A(at(h),at(h),t,e,"bell",{offset:s,pan:a,space:.32,attack:.022}),Ot={SHOT:{sounds:[A(1180,355,.084,.068,"triangle"),A(4900,1200,.046,.034,"noise")],minGap:.078,priority:1},ABSORB:{sounds:[A(310,550,.19,.09,"sine"),U(81,.26,.081,.05),U(88,.29,.049,.105,.18)],minGap:.085,priority:3},GRAZE:{sounds:[A(3350,1320,.105,.052,"noise",{space:.12}),U(86,.094,.028,.035)],minGap:.14,priority:2},SWITCH_A:{sounds:[A(390,712,.16,.096,"sine"),U(74,.23,.079,.045,-.15),U(81,.26,.054,.096,.13)],minGap:.1,priority:3},SWITCH_B:{sounds:[A(580,178,.19,.119,"triangle"),A(155,88,.18,.075,"sine",{offset:.047}),A(2250,615,.12,.047,"noise",{space:.19})],minGap:.1,priority:3},COUNTER:{sounds:[A(96,31,.45,.3),A(1120,104,.27,.15,"triangle"),A(3550,220,.34,.12,"noise",{space:.24}),A(143,57,.47,.12,"pad",{offset:.07,attack:.072,space:.28})],minGap:.2,priority:7},RESONANCE_READY:{sounds:[U(74,.34,.115,0,-.29),U(81,.39,.089,.117,.29),U(83,.42,.068,.235)],minGap:.32,priority:5},RESONANCE:{sounds:[A(139,39,.62,.28),A(4200,315,.54,.13,"noise",{space:.35}),A(564,621,.48,.13,"bell",{pan:-.53,space:.49}),A(735,621,.48,.12,"bell",{pan:.53,space:.49}),U(74,.81,.12,.105,-.26),U(81,.68,.097,.172,.27),U(88,.81,.081,.257,.3),U(90,1.03,.074,.33,-.22),A(146.8,146.8,1.4,.13,"pad",{offset:.12,attack:.27,space:.46})],minGap:.3,priority:9},HIT:{sounds:[A(143,47,.29,.24,"triangle"),A(2100,230,.165,.11,"noise"),A(298,107,.24,.049,"bell",{offset:.025})],minGap:.17,priority:6},DEATH:{sounds:[A(148,38,.34,.16),A(1920,116,.31,.11,"noise",{space:.26})],minGap:.1,priority:4},DEFEAT:{sounds:[A(140,39,.88,.2,"sine"),A(980,180,.67,.11,"noise",{space:.35}),U(77,.54,.093,.08),U(76,.68,.061,.39),U(69,1.03,.068,.69)],minGap:.5,priority:10},TELEGRAPH:{sounds:[A(390,458,.12,.065,"sine"),A(458,490,.12,.052,"triangle",{offset:.11})],minGap:.24,priority:2,bus:"ui"},UPGRADE_OFFER:{sounds:[U(69,.32,.08,0),U(76,.43,.064,.104)],minGap:.1,priority:4,bus:"ui"},UPGRADE:{sounds:[U(69,.3,.088,0,-.13),U(74,.41,.073,.077),U(78,.49,.072,.15,.2)],minGap:.1,priority:4,bus:"ui"},COUNTER_DENIED:{sounds:[A(205,132,.13,.095,"triangle")],minGap:.21,priority:2,bus:"ui"}};class qt{voices=[];times=new Map;nextId=0;capacity;constructor(t){this.capacity=t}request(t,e,s,a,i){if((this.times.get(t)??-1/0)+a>e)return null;for(let u=this.voices.length-1;u>=0;u--)this.voices[u].end<=e&&this.voices.splice(u,1);let o;if(this.voices.length>=this.capacity){const u=this.voices.reduce((r,m)=>r.priority<=m.priority?r:m);if(u.priority>=i)return null;this.voices.splice(this.voices.indexOf(u),1),o=u.id}const l=++this.nextId;return this.voices.push({id:l,end:e+s,priority:i}),this.times.set(t,e),{id:l,replaced:o}}}const ft=["master","music","ambient","sfx","ui"],yt={master:.79,music:.46,ambient:.29,sfx:.72,ui:.52},gt={master:.79,music:.6,ambient:.43,sfx:.7,ui:.5};function bt(h){return()=>(h=Math.imul(h,1664525)+1013904223>>>0,h/2147483648-1)}function Gt(h){const t=h.createBuffer(2,Math.ceil(h.sampleRate*1.25),h.sampleRate);for(let e=0;e<2;e++){const s=t.getChannelData(e),a=bt(94121+e),i=Math.round(h.sampleRate*(e?.023:.031));let o=0;for(let l=i;l<s.length;l++)o=.64*o+.36*a(),s[l]=o*Math.exp(-6*l/s.length)*Math.min(1,(l-i)/160)}return t}function V(h,t){const e=t==="flute"?[0,1,.148,.048,.024,.013,.006]:t==="bow"?[0,1,.48,.29,.16,.14,.074,.051,.037,.025,.018,.012]:t==="reed"?[0,1,.059,.48,.075,.18,.046,.063,.02]:t==="bell"?[0,1,.008,.33,.022,.2,.042,.15,.016,.075]:[0,1,.23,.066,.082,.033,.022,.017,.012];return h.createPeriodicWave(new Float32Array(e.length),new Float32Array(e))}function X(h,t,e,s){typeof h.cancelAndHoldAtTime=="function"?h.cancelAndHoldAtTime(t):h.cancelScheduledValues(t),h.setTargetAtTime(e,t,s)}class Lt{context;buses;layers;rooms;waves;limiter=new qt(10);sounds=new Map;noise;duck;air;mood=null;arrangement;meter;samples=new Float32Array(1024);constructor(t,e,s="lab"){this.context=t,this.arrangement=s,this.buses=Object.fromEntries(ft.map(c=>[c,t.createGain()])),this.duck=t.createGain(),this.air=t.createBiquadFilter(),this.air.type="lowpass",this.buses.ambient.connect(this.air).connect(this.duck);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=s==="sector"?2650:19500,this.buses.music.connect(a).connect(this.duck).connect(this.buses.master),this.buses.sfx.connect(this.buses.master),this.buses.ui.connect(this.buses.master);const i=t.createDynamicsCompressor();i.threshold.value=-13,i.knee.value=16,i.ratio.value=4,i.attack.value=.006,i.release.value=.16;const o=t.createWaveShaper(),l=new Float32Array(2049);for(let c=0;c<l.length;c++)l[c]=.96*Math.tanh((c/1024-1)*1.15);o.curve=l,this.meter=t.createAnalyser(),this.meter.fftSize=this.samples.length,this.buses.master.connect(i).connect(o).connect(this.meter).connect(t.destination);const u=Gt(t),r=c=>{const d=t.createConvolver();d.buffer=u;const n=t.createBiquadFilter();return n.type="lowpass",n.frequency.value=4850,d.connect(n).connect(this.buses[c]),d};this.rooms={music:r("music"),ambient:r("ambient"),sfx:r("sfx")},this.layers=Object.fromEntries(ht.map(c=>{const d=t.createGain();d.gain.value=0;const n=c==="atmosphere"?"ambient":"music",f=t.createGain();return f.gain.value=c==="rhythm"?.09:.27,d.connect(this.buses[n]),d.connect(f).connect(this.rooms[n]),[c,d]})),this.waves={flute:V(t,"flute"),bow:V(t,"bow"),reed:V(t,"reed"),bell:V(t,"bell"),pad:V(t,"pad")};for(const c of ft)this.buses[c].gain.value=e[c];this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const m=this.noise.getChannelData(0),v=bt(928374);for(let c=0;c<m.length;c++)m[c]=v();this.setMood("drift",0)}volume(t,e){X(this.buses[t].gain,this.context.currentTime,Math.max(0,Math.min(1,e)),.025)}setMood(t,e=this.context.currentTime){if(this.mood===t)return;this.mood=t;const s=Ut[t],a=t==="critical"||t==="release"?.35:.65;ht.forEach((i,o)=>X(this.layers[i].gain,e,s[o+1],a)),X(this.air.frequency,e,t==="critical"?2900:t==="aftermath"?1450:5350,a)}play(t,e,s,a,i){const o=this.context,l=o.createGain(),u=o.createStereoPanner(),r=e+(t.offset??0),m=r+t.time;u.pan.value=Math.max(-1,Math.min(1,a+(t.pan??0))),l.gain.setValueAtTime(1e-4,r);const v=Math.min(t.attack??.014,t.time*.46);l.gain.exponentialRampToValueAtTime(t.gain,r+v);const c=t.wave==="pad"||t.wave==="bow"||t.wave==="flute"||t.wave==="reed"?.77:.38;l.gain.exponentialRampToValueAtTime(t.gain*c,r+t.time*.66),l.gain.exponentialRampToValueAtTime(1e-4,m),l.connect(u).connect(s);let d;i&&t.space&&(d=o.createGain(),d.gain.value=t.space,u.connect(d).connect(this.rooms[i]));let n,f;if(t.wave==="noise"){const p=o.createBufferSource();p.buffer=this.noise,f=o.createBiquadFilter(),f.type="bandpass",f.Q.value=1.35,f.frequency.setValueAtTime(t.from,r),f.frequency.exponentialRampToValueAtTime(t.to,m),p.connect(f).connect(l),n=p}else{const p=o.createOscillator();t.wave==="triangle"||t.wave==="sine"?p.type=t.wave:p.setPeriodicWave(this.waves[t.wave]),p.frequency.setValueAtTime(t.from,r),p.frequency.exponentialRampToValueAtTime(t.to,m),p.connect(l),n=p}return n.onended=()=>{n.disconnect(),f?.disconnect(),l.disconnect(),u.disconnect(),d?.disconnect()},n.start(r),n.stop(m+.004),p=>{if(!(p>=m)){if(p<r){n.stop(p);return}X(l.gain,p,1e-4,.005),n.stop(p+.023)}}}playCue(t,e,s=0){const a=Ot[t],i=Math.max(...a.sounds.map(r=>r.time+(r.offset??0))),o=this.limiter.request(t,e,i,a.minGap,a.priority);if(!o)return!1;for(const[r,m]of this.sounds)m.end<=e&&this.sounds.delete(r);o.replaced!==void 0&&(this.sounds.get(o.replaced)?.stop(e),this.sounds.delete(o.replaced));const l=a.bus??"sfx",u=a.sounds.map(r=>this.play(r,e,this.buses[l],s,l==="sfx"?l:void 0));if(this.sounds.set(o.id,{end:e+i,stop:r=>u.forEach(m=>m(r))}),t==="COUNTER"||t==="RESONANCE"||t==="DEFEAT"||t==="HIT"){const r=t==="RESONANCE"||t==="DEFEAT";X(this.duck.gain,e,r?.31:.57,.021),this.duck.gain.setTargetAtTime(1,e+(r?.47:.19),r?.31:.16)}return!0}signal(){return this.meter.getFloatTimeDomainData(this.samples),Math.sqrt(this.samples.reduce((t,e)=>t+e*e,0)/this.samples.length)}score(t,e,s,a=0,i=0,o=H){const l=this.arrangement==="sector"?St(Nt(t,s,a,i),t,o):Dt(t,s);for(const u of l)this.play(u,e,this.layers[u.layer],0)}}class ke{context=null;mixer=null;settings;arrangement;next=0;index=0;stage=0;playing=!1;releaseUntil=0;conductor=new kt;phrase=H;phraseBoss=0;constructor(t="lab"){this.arrangement=t,this.settings={...t==="sector"?yt:gt}}measure(){return{state:this.context?.state??"locked",rms:this.mixer?.signal()??0,sampleRate:this.context?.sampleRate??null}}async unlock(){this.context||(this.context=new AudioContext,this.mixer=new Lt(this.context,this.settings,this.arrangement)),await this.resume()}async resume(){!this.context||this.playing||(await this.context.resume(),this.playing=this.context.state==="running",this.next=Math.max(this.next,this.context.currentTime+.035))}pause(){this.playing=!1,this.context?.state==="running"&&this.context.suspend()}resetExpression(){this.releaseUntil=0,this.index=0,this.conductor.reset(),this.phrase=H,this.phraseBoss=0}volume(t,e){this.settings[t]=e,this.mixer?.volume(t,e)}audition(t){this.playing&&this.context&&this.mixer&&(this.mixer.playCue(t,this.context.currentTime+.008),t==="RESONANCE"&&(this.releaseUntil=this.context.currentTime+2.4))}consume(t,e){if(!(!this.playing||!this.context||!this.mixer))for(const s of t){if(s.type==="VOLLEY"||s.type==="HIT"&&s.target==="enemy")continue;const a=s.type==="SWITCH"?s.polarity?"SWITCH_B":"SWITCH_A":s.type==="DEATH"&&s.target==="player"?"DEFEAT":s.type,i=("x"in s?s.x:e.player.x)/I;this.mixer.playCue(a,this.context.currentTime+.008,i/mt.width*2-1),(a==="RESONANCE"||a==="UPGRADE")&&(this.releaseUntil=this.context.currentTime+2.4)}}update(t,e,s=0,a=0,i){if(!this.playing||!this.context||!this.mixer)return;const o=this.context.currentTime,l=t!=="aftermath"&&o<this.releaseUntil?"release":t;i?.phase==="cleared"&&(a=0);const u=i?this.conductor.read(i,l):H;for(this.mixer.setMood(l==="drift"&&u.pressure>.42?"pursuit":l),s!==this.stage&&(this.stage=s,this.index=0,this.next=Math.max(this.next,o+.28)),this.next<o-.15&&(this.next=o+.02);this.next<o+.095;)(this.index%16===0||this.index%8===0&&(u.colour==="radiance"||u.colour==="breath"||u.colour==="shadow"||this.phraseBoss!==a||u.ascent!==this.phrase.ascent))&&(this.phrase=o<this.releaseUntil?{...u,colour:"breath"}:u,this.phraseBoss=a),this.mixer.score(this.index++,this.next,e,s,this.phraseBoss,this.phrase),this.next+=this.arrangement==="sector"?ot(s,this.phraseBoss)/(1+Math.max(0,(this.phrase.ascent??0)-1)*.024):nt}}const Q=[{mood:"drift",times:[[1.1,"SWITCH_A",-.45],[3.6,"ABSORB",.42]]},{mood:"pursuit",times:[[.65,"SWITCH_B",.35],[1.35,"SHOT",-.33],[2,"GRAZE",.53],[3.12,"COUNTER",-.3]]},{mood:"critical",times:[[.64,"TELEGRAPH",0],[1.29,"HIT",-.28],[3.8,"RESONANCE_READY",.23]]},{mood:"release",times:[[.22,"RESONANCE",0],[3.24,"UPGRADE",.2]]},{mood:"aftermath",times:[[.4,"DEFEAT",-.14]]}],Y=48e3,W=4.8;async function Se(h=!1,t="lab"){const e=Math.round(Y*W*Q.length),s=new OfflineAudioContext(2,e,Y),a=t==="sector"?yt:gt,i=new Lt(s,{...a,master:h?0:a.master},t);let o=0,l=0;for(const[p,{mood:x,times:g}]of Q.entries()){const y=p*W,M=y+W;i.setMood(x,y);let b=0;const L=[0,1,2,2,0][p],E=p===2?2:0;for(t==="sector"&&p!==3&&(o=0);l<M-1e-6||b<g.length;){const w=g[b],S=w?y+w[0]:1/0;l<S&&l<M-1e-6?(i.score(o++,l,p===1||p===2?1:0,L,E,{colour:["glass","chamber","surge","radiance","shadow"][p],pressure:[.04,.48,.93,.62,.05][p],climate:L,ascent:p===2?4:0}),l+=t==="sector"?ot(L,E):nt):w&&(i.playCue(w[1],S,w[2]),b++)}}const u=await s.startRendering(),r=u.getChannelData(0),m=u.getChannelData(1);let v=0,c=0,d=0,n=0;const f=Q.map(()=>0);for(let p=0;p<e;p++){v=Math.max(v,Math.abs(r[p]),Math.abs(m[p])),n+=+(Math.abs(r[p])>=1)+ +(Math.abs(m[p])>=1);const x=(r[p]**2+m[p]**2)/2;c+=x,d+=(r[p]-m[p])**2,f[Math.floor(p/(Y*W))]+=x}return{data:u,peak:v,rms:Math.sqrt(c/e),clipped:n,stereoRms:Math.sqrt(d/e),sections:Q.map(({mood:p},x)=>({mood:p,rms:Math.sqrt(f[x]/(Y*W))}))}}function Ue(h){const{length:t,sampleRate:e,numberOfChannels:s}=h,a=s*2,i=new ArrayBuffer(44+t*a),o=new DataView(i),l=(u,r)=>{for(let m=0;m<r.length;m++)o.setUint8(u+m,r.charCodeAt(m))};l(0,"RIFF"),o.setUint32(4,i.byteLength-8,!0),l(8,"WAVE"),l(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,s,!0),o.setUint32(24,e,!0),o.setUint32(28,e*a,!0),o.setUint16(32,a,!0),o.setUint16(34,16,!0),l(36,"data"),o.setUint32(40,t*a,!0);for(let u=0;u<s;u++){const r=h.getChannelData(u);for(let m=0;m<t;m++)o.setInt16(44+m*a+u*2,Math.round(Math.max(-1,Math.min(1,r[m]))*32767),!0)}return new Blob([i],{type:"audio/wav"})}const Zt=["starfield","shield","resonance","shockwave","beam","trail","dissolve","bloom"],K={low:{index:0,particles:90,trail:6,bloom:0,distortion:!1,maxDpr:1},medium:{index:1,particles:320,trail:14,bloom:.25,distortion:!0,maxDpr:1.5},high:{index:2,particles:720,trail:24,bloom:.5,distortion:!0,maxDpr:2}},Ht=[[0,0],[2e3,2e3],[5e3,1e4],[1e4,2e4]],Ce={left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",fire:"Space",switch:"KeyK",counter:"KeyL"};function Ie(h,t,e){if(!/^(?:Key[A-Z]|Space|Digit[4-9]|Arrow(?:Left|Right|Up|Down))$/.test(e))return null;const s={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"};return s[e]&&s[e]!==t||Object.entries(h).some(([a,i])=>a!==t&&i===e)?null:{...h,[t]:e}}class Vt{roll=0;thrust=0;rate=0;advance(t,e){const s=Math.max(-1,Math.min(1,t/5));this.rate=(this.rate+(s-this.roll)*.118)*.64,this.roll+=this.rate,this.thrust+=(Math.max(-1,Math.min(1,-e/5))-this.thrust)*.26}project(t,e,s){const a=this.roll,i=a*.18,o=Math.cos(i),l=Math.sin(i),u=Math.cos(a*.54);return{push(r,m,v,c,d,n,f,p=0){const x=(r-e)*u,g=m-s;t.push(e+x*o-g*l,s+x*l+g*o,v*u,c,d,n,f,p+i)}}}}const Xt=[15376482,7596761,12359406],rt=[-1,1],et=Math.PI*2;function Wt(h,t,e,s,a,i,o,l,u,r){const m=Math.min(1,l/(u?63:34)),v=(f,p,x)=>h.push(t,e,f,p,16777215,x,10+i);if(m>=1||r){v(s,a,1);return}const c=1-m,d=1-c**3,n=Xt[o];for(const f of rt){const p=s*(.36+.7*c);if(o===0){for(let x=0;x<3;x++)h.push(t+f*p*(1-x*.14),e-a*(.72+x*.25)*c,s*.17,a*(.38-.06*x),n,.58*c,3);h.push(t+f*p*.74,e-a*c,s*.025,a*(1+c),n,.46*c,1)}else if(o===1){h.push(t,e,s*(.66+.64*c),a*.26,n,.54*c,4,f*(.19+m*.65));for(let x=0;x<3;x++)h.push(t+f*p*(1-x*.26),e-a*(x-1)*c,s*.09,a*.4,11663615,.76*c,1,f*m*.7)}else{h.push(t+f*p*.8,e-a*.5*c,s*.85,2.7,n,.82*c,1,-f*.83);for(let x=0;x<3;x++)h.push(t+f*p*(.64+x*.22),e-a*(.24+x*.38)*c,s*.06,a*.59,n,.45*c,1,f*.73)}}v(s*(.69+.31*d),a*(.78+.22*d),.8+.2*d),h.push(t,e+a*(1.6*m-.8),s*.82,2,n,Math.sin(m*Math.PI)*.83,1)}function Kt(h,t,e,s,a){if(!t.wave)return;const i=e-t.wave.time,o=t.wave===t.burst;if(i<0||i>.76)return;const l=t.wave.x,u=t.wave.y,r=o?14331903:8253148,m=o?12:8,v=i/(o?.72:.5);if(v<1&&!a){for(let d=0;d<m;d++){const n=d*et/m+(o?1:-1)*v*.84,f=29+Math.sqrt(v)*(o?142:93);h.push(l+f*Math.cos(n),u+f*Math.sin(n),13+13*(1-v),2.2,r,.8*(1-v),1,n+1.57),o&&h.push(l+f*.69*Math.cos(n),u+f*.69*Math.sin(n),3,12,d%2?16761492:10016767,.72*(1-v),1,n)}h.push(l,u,50+v*117,24+v*44,r,.36*(1-v),4,-.18)}const c=a?.14:o?.49:.36;if(i<c){const d=i/c,n=1-d;for(let f=0;f<t.cleared.length;f++){const p=t.cleared[f],x=p.x/I,g=p.y/I,y=Math.atan2(g-u,x-l),M=p.radius/I,b=a?1:f<[18,40,64][s]?o?4:3:1;for(let L=0;L<b;L++){const E=y+L*et/b+d*.61,w=a?0:M*.52+d*(o?28:18);h.push(x+w*Math.cos(E),g+w*Math.sin(E),M*(.5+.95*n),1.35,L===0?r:p.polarity?16765339:11067118,.79*n,1,E+.45)}}}for(const d of t.targets){const n=i/(o?.66:.45);if(n>=1)break;const f=1-n,p=(o?96:65)*Math.sqrt(n)+12;if(!a){const x=d.x-l,g=d.y-u,y=Math.atan2(g,x);if(n<.52)for(const M of rt){const b=M*11*Math.sin(n*6);h.push(l+x/2-b*Math.sin(y),u+g/2+b*Math.cos(y),Math.hypot(x,g)*.51,o?4.5:2.6,o?M>0?15585791:10412031:r,.54*(1-n/.52),1,y)}for(let M=0;M<m+s*3;M++){const b=et*M/(m+s*3)+n*.48,L=p*(M%2?.76:1);h.push(d.x+Math.cos(b)*L,d.y+Math.sin(b)*L,12+f*16,1.8+f,M%2?r:16772037,.87*f,1,b)}h.push(d.x,d.y,p*1.26,p*.66,r,f*.52,4,n*.9),o&&h.push(d.x,d.y,p*.74,p*1.21,16765356,f*.47,4,-n)}h.push(d.x,d.y,o?58:38,3.4,16774878,f,1),h.push(d.x,d.y,4,o?47:31,r,f,1)}}function jt(h,t,e,s,a){const i=[12684388,7386811,10258621][e],o=[7,13,19][a];for(let n=0;n<o;n++){const f=n+1,p=1+f%3,x=(t*(.018+.008*p)+f*.61803)%1,g=-130+1260*x,y=65+f*139%360+Math.sin(t*.13+f)*52,M=Math.min(1,x*8,(1-x)*8)*(.085+s*.1),b=t*.085+f;if(e===0){const L=6+p*3;h.push(g,y,L,L*.73,527640,.74,3,b),h.push(g-3,y-L*.28,L*.76,L*.36,i,M,3,b),h.push(g-2,y+1,L*.55,L*.18,i,M*.76,1,b+.8)}else e===1?(h.push(g,y,34+14*p,1.6,i,M,1,-.34),h.push(g+26,y-10,13,1.8,i,M,1,-.34)):(h.push(g,y,5,10+p*6,i,M,1,b),h.push(g+6,y+3,2,14,i,M*.7,1,b))}const l=(t*.025+.19+e*.23)%1,u=-180+l*1360,r=242+Math.sin(l*5.7)*115,m=-.33+.16*Math.sin(t*.26),v=Math.cos(m),c=Math.sin(m),d=(n,f,p,x,g,y,M=2)=>h.push(u+n*v-f*c,r+n*c+f*v,p,x,g,y,M,m);d(0,0,109,1.7,i,.19);for(const n of rt){d(n*62,0,41,12,593433,.76),d(n*62,-11,41,1,i,.24),d(n*62,10,41,1,i,.15);for(let f=0;f<6;f++)d(n*(24+f*15),0,.92,11,i,.16)}d(0,0,16,23,725021,.91,3),d(0,-4,12,16,i,.22,3),d(0,-25,2,15,i,.26),d(0,-37,18,3,i,.26,1)}class Pe{attitude=new Vt;cleared=[];targets=[];rng;cursor=0;lastTick=-1;particles=Array.from({length:720},()=>({x:0,y:0,vx:0,vy:0,start:-100,life:0,color:0,size:0,inward:!1}));trail=[];shield=null;wave=null;burst=null;beam=null;ghost=null;impacts=Array.from({length:12},()=>({x:0,y:0,time:-100,damage:0,angle:0}));impactCursor=0;recentImpact(t){const e=this.impacts.length;return this.impacts[(this.impactCursor%e+e-1-t)%e]}previousPhase=0;shift=-100;discharge=-100;upgrade=-100;struck=-100;evade=-100;message="";constructor(t){this.rng=new vt(t,"visual")}sample(t){if(this.lastTick===t.combatTick)return;const e=this.trail.at(-1);e&&t.combatTick===this.lastTick+1?this.attitude.advance(t.player.x/I-e.x,t.player.y/I-e.y):this.trail.length=0,this.lastTick=t.combatTick;const s=t.sector?.bossPhase??0;s===2&&this.previousPhase===1&&(this.shift=t.combatTick/z),this.previousPhase=s,this.trail.push({x:t.player.x/I,y:t.player.y/I,time:t.combatTick/z}),this.trail.length>24&&this.trail.shift()}consume(t,e,s){for(const a of t){const i={x:("x"in a?a.x:e.player.x)/I,y:("y"in a?a.y:e.player.y)/I,time:a.combatTick/z,polarity:"polarity"in a?a.polarity:e.player.polarity};switch((a.type==="COUNTER"||a.type==="RESONANCE")&&(this.cleared=a.fragments,this.targets.length=0),a.type){case"SHOT":this.beam=i;break;case"SWITCH":this.shield=i,this.message="极性切换",this.scatter(i,16,s);break;case"ABSORB":this.shield=i,this.message="同色吸收",this.scatter(i,18,s,!0);break;case"GRAZE":this.evade=i.time,this.message="擦弹",this.scatter(i,9,s);break;case"RESONANCE_READY":this.shield=i,this.message="共振就绪";break;case"COUNTER":this.wave=i,this.message="能量反击",this.scatter(i,44,s);break;case"RESONANCE":this.burst=i,this.wave=i,this.message="双极共振",this.scatter(i,66,s);break;case"VOLLEY":e.sector?.bossPhase&&(this.discharge=i.time);break;case"HIT":if(a.target==="enemy"&&a.impact&&a.damage.final>0){(a.damage.source==="counter"||a.damage.source==="resonance")&&this.targets.push({x:a.impact.x/I,y:a.impact.y/I});const o=this.impacts[this.impactCursor++%this.impacts.length];o.x=a.impact.x/I,o.y=a.impact.y/I,o.time=i.time,o.damage=a.damage.final,o.angle=a.id%13*.48}a.target==="player"&&(this.struck=i.time,this.shield=i,this.message="异色弹命中",this.scatter(i,14,s));break;case"DEATH":a.target==="enemy"&&(this.ghost=i,this.scatter(i,39,s));break;case"UPGRADE":this.upgrade=i.time,this.message="强化已生效",this.scatter(i,18,s);break;case"COUNTER_DENIED":this.message="能量不足";break}}}scatter(t,e,s,a=!1){const i=Math.min(s,this.particles.length);for(let o=0;o<Math.min(e,i);o++){const l=this.rng.integer(0,1023)/1024*Math.PI*2,u=this.rng.integer(44,210),r=this.particles[this.cursor++%i];r.x=t.x,r.y=t.y,r.vx=Math.cos(l)*u,r.vy=Math.sin(l)*u,r.color=t.polarity?16750704:5556991,r.start=t.time,r.size=this.rng.integer(1,3),r.life=a?.22:this.rng.integer(15,42)/100,r.inward=a}}}const Mt=Math.PI*2,wt=[16755539,8845531,13211903],it=[16773074,15204351,16757211],O=[-1,1],Qt=1.65;function Yt(h,t,e,s,a,i,o){if(o)return;const l=i>=0&&i<1.42,u=l?i/1.42:a/82;if(u<0||u>=1)return;const r=Math.sin(Math.PI*Math.pow(u,.71))*.85,m=l?Math.sin(u*2.4):Math.pow(1-u,2),v=wt[s];if(s===0){for(const c of O)for(let d=0;d<4;d++){const n=t+c*(93+m*(122+26*d)+d*9),f=e-54+d*35;h.push(n,f,55-d*5,15,3745077,r,3,-c*.13),h.push(n,f-10,42-d*4,2,v,r,2,-c*.13);for(let p=0;p<3;p++)h.push(n+c*(p*9-9),f+3,2,7,it[s],r*.8,2,c*.39)}for(const c of O)h.push(t,e+c*(86+m*30),215,2,v,r,1)}else if(s===1){for(const c of O)h.push(t,e,201+m*95,76+m*68,v,.58*r,9,c*(.23+u*.57));for(let c=0;c<18;c++){const d=c*Mt/18+u*(l?-1.7:1.15),n=135+m*102,f=t+Math.cos(d)*n,p=e+Math.sin(d)*n*.62;h.push(f,p,9,26,v,.79*r,1,d+1.57),h.push(f,p,3,19,15990783,r,1,d+1.57)}}else for(const c of O)for(let d=0;d<5;d++){const n=c*(.29+.37*m),f=t+c*(95+m*126+d*14),p=e+(d-2)*32;h.push(f,p,136-d*11,10-d,7948714,r*.52,1,n),h.push(f,p,111-d*10,2,it[s],r,1,n),h.push(f-c*53,p+44,23,5,v,r,1,-n)}}function $t(h,t,e,s,a,i,o){const l=a/Qt;if(l<0||l>=1)return;const u=wt[s],r=it[s],m=Math.min(1,(1-l)*1.7);if(o){h.push(t,e,67,45,u,.56*m,4),h.push(t,e,64,3,r,m,1);return}const v=1-(1-l)**3,c=Math.max(0,1-l*2.2),d=[18,34,54][i];if(s===0){for(let n=0;n<3;n++){const f=(l-n*.12)/.76;f>=0&&f<1&&h.push(t,e,55+310*f,36+178*f,u,.84*(1-f),9)}for(const n of O)for(let f=0;f<6;f++){const p=t+n*(44+v*(76+f*40)),x=e+(f-3)*26+l*l*220;h.push(p,x,25-f*2,10,10180149,m,3,n*(f*.46+l*5)),h.push(p,x,22-f*2,2,r,m,1,n*(f*.46+l*5))}}else if(s===1){for(let n=0;n<12;n++){const f=n*Mt/12+l*.65,p=52+170*v,x=t+Math.cos(f)*p,g=e+Math.sin(f)*p*.72;h.push(x,g,28*(1-l),75*(1-l),u,.52*m,1,f+1.57),h.push(x,g,4,62*(1-l),r,m,1,f+1.57)}for(const n of O)h.push(t,e,260*v+30,100*v+25,u,.65*m,9,n*l)}else{const n=Math.max(0,1-l*2.5);h.push(t,e,123*n+8,123*n+8,525594,m,0);for(const f of O)for(let p=0;p<4;p++){const x=Math.max(0,v-p*.11);h.push(t+f*x*157,e+(p-1.5)*24,30+330*x,9*(1-l),p%2?u:r,m*.88,1,f*(.53-p*.08))}}for(let n=0;n<d;n++){const f=n*2.399963+(s===1?l:0),p=n*47%31/31,x=s===2&&l<.32?(1-l/.32)*(42+122*p):(s===2?Math.sqrt((l-.32)/.68):v)*(72+p*250),g=t+x*Math.cos(f),y=e+x*Math.sin(f)*.69+l*l*(s===0?168:53);h.push(g,y,3+(1-l)*(6+15*p),1.2+p,n%3?u:r,m*(.44+p*.55),1,f)}h.push(t,e,187+100*v,8+23*c,r,.9*c,1),h.push(t,e,47*c,99*c,16777215,.92*c,6)}function Jt(h,t,e,s,a,i,o){const l=[24,44,66][i],u=[15186835,11264753,12891629][o];for(let r=0;r<l;r++){const m=(s*(.21+r%4*.084)+r*.618034)%1,v=m*m,c=(r*73%113/112-.5)*1520,n=500+c*(.26+.74*v)+(t-500)*.04,f=45+v*747,p=Math.min(1,m*6,(1-m)*10)*(.055+.21*v);h.push(n,f,.54+v*.51,1.5+v*(7+3*(r%3)),u,p,1,-Math.atan2(c*.74,747))}for(const r of O)for(let m=0;m<6;m++){const v=(s*(1.34+m*.018)+m*.3819+m*m*.073+r*.062)%1,c=15+m*6+v*(22+m*5);h.push(t+r*c,e+16+v*151,.83,7+v*14,u,.26*Math.sin(v*Math.PI)*(1+a*.38),1,-r*.24)}}const zt=["bulwark","tender","anvil","prism","mirror","shard","scissor","skate","tessera","kite","halo"],te=[["#fff0ce","#d6a576","#9e6144","#462e30","#ffb34f","#ff6336"],["#edffff","#9bdedd","#4b9ead","#194459","#a0ffe7","#58edff"],["#fff1ff","#cfb8ed","#84699f","#392745","#edb2ff","#ff70b0"]];function ee(h,t,e){if(e)return t+(e===2?3:0);const s=zt.indexOf(h);return 6+(s<0?0:s<9?s:s+2*t)}function se(h){const t=document.createElement("canvas");t.width=t.height=1024;const e=t.getContext("2d"),s="#0b1222",a="#111a2a";for(let o=0;o<21;o++){const l=o<6,u=l&&o>=3,r=o-6,m=l?o%3:r<9?Math.floor(r/3):Math.floor((r-9)/2),v=r<9?r%3:3+(r-9)%2,[c,d,n,f,p,x]=te[m],g=u?x:p;e.save(),l?e.translate(168+336*m,u?360:120):e.translate(64+r%8*128,544+128*Math.floor(r/8));const y=l?1.18:1.27;e.scale(y,y),e.lineJoin="round";const M=e.createLinearGradient(-12,l?-64:-31,13,l?72:35);[c,d,n,f,d,c,n,f].forEach((T,R)=>M.addColorStop([0,.19,.33,.41,.44,.53,.71,1][R],T));const b=(T,R=M,C=s,P=1.6)=>{const G=new Path2D(T);R&&(e.fillStyle=R,e.fill(G)),P&&(e.strokeStyle=C,e.lineWidth=P,e.stroke(G))},L=(T,R=c,C=1.2)=>b(T,"",R,C),E=(T,R,C,P,G,At=0,Rt=2*Math.PI)=>{e.beginPath(),e.arc(T,R,C,At,Rt),e.strokeStyle=P,e.lineWidth=G,e.stroke()},w=T=>{for(const R of[-1,1])e.save(),e.scale(R,1),T(),e.restore()},S=(T,R,C,P)=>{e.save(),e.translate(T,R),e.scale(C/10,P/16),b("M0 -16L10 -2L0 16L-10 -2Z",f,c,1),b("M0 -13L7 -2L0 12L-7 -2Z",g,s,1),b("M0 -12L-6 -2L0 3L4 -2Z","#fffefa","",0),b("M0 3L7 -2L0 12Z",x,"",0),e.restore()},q=(T,R,C)=>{E(T,R,C*.55,s,C*1.1),E(T,R,C*.94,d,1.7),E(T,R,C*.68,n,2.2);for(let P=0;P<8;P++)E(T,R,C*.74,g,1.6,P*.785,P*.785+.41);E(T,R,C*.33,g,C*.44),E(T,R,C*.14,c,C*.23)};if(!l)w(()=>{if(v===3)b("M3 -5L35 -31L29 -2L14 16L10 27L5 15Z"),b("M13 -7L31 -24L21 -2L10 9Z",f),L("M13 1L26 -16",p,2),b("M18 8L37 -9L27 10L14 19Z",n);else if(v===4)E(0,0,29,f,9,-1.37,1.37),E(0,0,31,d,3,-1.32,1.32),E(0,0,27,g,1.8,-1.15,.26),b("M7 -4L32 -16L37 2L29 16L18 6L6 5Z"),S(29,0,4,10);else if(m===0){const T=["M3 -19L23 -25L39 -14L42 4L28 19L17 13L10 25L3 17Z","M5 -6L16 -23L28 -21L33 -13L31 16L20 24L13 20L11 9L3 8Z","M0 -20L32 -24L44 -11L43 13L31 24L21 19L12 30L0 23Z"][v];b(T),b("M10 -10L21 -17L29 -11L27 7L18 14L9 9Z",f);for(let R=0;R<3;R++)L("M16 "+(-8+R*5)+"l9 -2",R===1?g:n,2.4);v!==1&&b("M31 -15L38 -10L39 4L32 11Z",n),v===2&&q(30,1,9),v===1&&L("M19 -19L26 -17L27 -2",c,1.5)}else m===1?(v===0&&b("M2 9L15 -25L37 -33L29 0L12 21Z"),v===1&&b("M3 -4Q18 -30 38 -18Q27 -16 32 3Q25 20 8 15L18 0Z"),v===2&&b("M4 5L29 -38L24 -6L36 -15L21 14L6 30Z"),b("M8 9L17 -12L26 -16L20 2Z",f),L("M10 11L23 -11",p,2),v===0&&S(21,-10,4,12),v===1&&E(0,0,22,p,1.4,-1.8,1.1)):(b(["M4 -14L40 -34L28 -5L17 3L31 29L8 15Z","M0 -11L39 -15L27 -6L42 1L18 6L8 22Z","M4 -23L19 -29L37 -19L26 -8L42 9L23 8L13 26L2 13Z"][v]),b("M7 -8L30 -14L19 -2L11 12Z",f),L("M11 4L22 -8L16 2",g,1.8),v===2&&b("M17 12L33 13L25 23Z",d))}),b(m===0?"M-12 -15L0 -23L12 -15L13 8L0 23L-13 8Z":"M0 -25L13 -4L7 14L0 28L-7 14L-13 -4Z",M),m===0?q(0,1,10):S(0,1,8,16);else if(m===0)w(()=>{b("M0 -42L36 -55L84 -38L111 -6L92 29L49 41L20 61L0 45Z",f),b("M9 -29L44 -67L72 -58L72 -42L48 -23L36 18L18 26Z"),e.save(),e.translate(u?18:0,u?-12:0),b("M50 -35L86 -48L110 -29L115 3L104 32L85 45L57 27L49 4Z"),b("M64 -23L88 -35L101 -24L106 4L92 25L69 21L60 5Z",a);for(let T=0;T<5;T++)L("M70 "+(-16+T*7)+"l26 -6",u?x:n,3.8);b("M53 -16L65 -7L73 33L65 54L53 48L48 13Z"),L("M60 7L64 38",g,3),e.restore(),u&&(b("M22 24L47 19L53 63L42 83L28 70Z"),L("M35 35L42 70",x,5),b("M29 -36L41 -84L52 -78L46 -46Z",n)),q(47,-12,17),b("M1 -35L21 -48L35 -26L33 24L12 57L0 52Z"),L("M18 -36L26 -23L24 18L11 36",c,2)}),q(0,2,u?36:26),u&&S(0,2,13,24);else if(m===1){E(0,0,61,f,9),E(0,0,64,d,2);for(let T=0;T<12;T++)E(0,0,60,g,2.8,T*.524,T*.524+.29);w(()=>{b("M10 11Q61 -68 110 -47Q68 -32 81 20Q66 55 20 49L37 24Z"),b("M18 22Q63 -43 87 -38Q58 -10 70 17L44 35Z",f),L("M30 25Q54 -13 74 -26Q52 11 62 19L44 29",p,2);for(let T=0;T<3;T++)e.save(),e.translate(51+22*T,4-T*10),e.rotate(.36+T*.23),u&&e.translate(9,-25),S(0,0,8-T,u?40-T*4:26-T*4),e.restore();u&&(E(0,0,87,d,2.5,-1.4,1.34),b("M62 35Q117 35 130 -7L119 37L75 56L41 58Z"),S(88,27,8,19)),b("M0 -48L29 -35L43 -4L25 40L0 65L8 23L14 0L3 -30Z")}),S(0,-52,10,u?37:24),q(0,0,29),S(0,0,u?20:15,u?50:35)}else w(()=>{b("M5 -21L56 -30L99 -12L71 17L32 37L8 25Z",f),e.save(),e.rotate(u?-.23:.07),b("M12 11L51 -26L125 -57L103 -21L67 4L46 29L27 24Z"),b("M30 10L63 -19L111 -45L89 -19L53 2L43 20Z",a),L("M38 10L63 -13L96 -33L79 -15",p,2.5),b("M59 12L94 -15L119 -19L93 5Z",d),e.restore(),b(u?"M22 5L68 11L125 72L74 56L39 32L31 55Z":"M22 5L68 11L91 46L57 32L31 55Z"),L(u?"M45 16L71 24L106 60L67 38":"M45 16L68 22L80 36",x,3),S(46,-5,10,21),u&&b("M19 -26L40 -83L54 -63L34 -32Z",d),b("M0 -55L25 -32L37 -6L16 31L5 60L0 32Z"),L("M9 -37L25 -4L15 23",g,2)}),S(0,0,u?22:16,u?53:38),u&&S(0,0,9,29);e.restore()}const i=h.createTexture();if(!i)throw new Error("无法分配机体图集");return h.bindTexture(h.TEXTURE_2D,i),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),h.texImage2D(h.TEXTURE_2D,0,h.RGBA,h.RGBA,h.UNSIGNED_BYTE,t),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,h.LINEAR_MIPMAP_LINEAR),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MAX_LEVEL,3),h.generateMipmap(h.TEXTURE_2D),i}const Tt=[-1,1],ae=[16759928,9761242,14200831],ie=[16740669,14876663,16746438];function pt(h){return!h?.sector||!h.voyage?0:Math.min(1,h.sector.elapsed/(h.voyage.flight*z))}function ne(h,t,e,s,a){const i=s?2:[3,6,12][a];let o=0;for(let l=0;l<t.impacts.length&&o<i;l++){const{x:u,y:r,time:m,damage:v,angle:c}=t.recentImpact(l),d=Math.min(9,v),n=(e-m)/(.105+.016*d);if(n<0||n>=1||!d)continue;o++;const f=(1-n)**1.4,p=7+d*3.2,x=d<4?12315131:d<6?16766859:15777535;if(h.push(u,r,p*(1.2-n*.52),1.3+d*.22,x,.9*f,1,c),h.push(u,r,p*.66,2,16774878,.92*f,1,c+1.57),s)continue;const g=Math.min(5+a*4,2+d);for(let y=0;y<g;y++){const M=c+y*6.283/g,b=p*(.35+n*(y%2?1.12:1.8));h.push(u+Math.cos(M)*b,r+Math.sin(M)*b,p*(.16+.19*(1-n)),.94+d*.08,y%2?x:16771791,f*.97,1,M)}d>=5&&h.push(u,r,p*(.45+n),p*(.26+n*.78),x,.35*f,4,c),d>=7&&h.push(u,r,p*.41,p*.41,16775898,.92*f,6,-c)}}function oe(h,t,e,s,a,i,o){const l=(i-t.upgrade)/.62,u=(i-t.struck)/.3,r=(i-t.evade)/.24;for(const m of Tt){const v=e+m*(19+a*.8);if(u>=0&&u<1){if(h.push(v,s+5,7,20,16732751,.93*(1-u),1,-m*.53),h.push(e+m*(31+a),s,2.3,14,16750720,1-u,2,-m*.34),!o)for(let c=0;c<3;c++)h.push(v+m*(9+u*21),s+u*(c-1)*38,5,1.6,16748912,1-u,1,m*(c-1)*.98)}else if(r>=0&&r<1)for(let c=0;c<2;c++)h.push(v+m*(9+c*6),s+(o?0:r*28-15)+c*6,1.8,18-c*4,9895906,(1-r)*.97,1,-m*.31);if(l>=0&&l<1){const c=Math.sin(Math.PI*l);if(h.push(v,s+5,4,23,16768645,c,1,-m*.48),!o)for(let d=0;d<3;d++){const n=(l+d*.16)%1;h.push(v+m*(5+12*n),s+26-67*n,6+d*1.7,7+d,16772012,c*(1-n),6,n*1.4)}}}if(!o&&l>=0&&l<1){const m=23+l*40;h.push(e,s,m,m*.56,16768656,.43*(1-l),4)}}function re(h,t,e,s,a,i,o,l,u){const r=u?0:l,m=a?ie[s]:ae[s],v=i.warning,c=v?Math.max(0,1-(v.release-i.combatTick)/v.pattern.warning):0,d=Math.max(0,1-(l-(o?.discharge??-100))/.24),n=(l-(o?.shift??-100))/.8,f=.26+.11*Math.cos(r*4)+c*.52+d*.38,p=a?8:4;for(let x=0;x<p;x++){const g=x*Math.PI*2/p+r*(a?-.83:.35),y=(a?45:32)-c*9,M=Math.cos(g)*y,b=Math.sin(g)*y;s===0&&h.push(t+M,e+b,a?8:5,2,m,f,2,g+1.57),s===1&&h.push(t+M*1.48,e+b*.82,3,a?10:7,m,f,1,g),s===2&&h.push(t+M,e+b,a?15:9,1.6,m,f,1,g+.65)}if(!u&&n>=0&&n<1)for(let x=0;x<16;x++){const g=x*.3927+n*.6,y=27+n*95;h.push(t+Math.cos(g)*y,e+Math.sin(g)*y*.71,15,2.4,m,.84*(1-n),1,g)}if(!(!v&&!d))for(const x of Tt){const g=s===0?47:s===1?51:46,y=s===0?-12:s===1?a?-19:4:-5,M=5+c*9+d*(a?18:10);if(h.push(t+x*g,e+y,M,M,m,.62,s===0?4:s===1?1:6,s===2?x*.69:0),d&&!u){const b=a?5:2;for(let L=0;L<b;L++){const E=(L-(b-1)*.5)*.37+(s===2?x*.68:0);h.push(t+x*g+Math.sin(E)*15,e+y+Math.cos(E)*15,2.1,d*(a?30:19),m,.85*d,1,-E)}}}}const j=13820653,_=1584198,dt=7968434,tt=16176792,ct=[-1,1];function ce(h){const t=h.ranks,e=(...a)=>a.reduce((i,o)=>i+(t[o]??0),0),s=h.metrics.cards;return{route:t.lancer?"lancer":t.aegis?"aegis":t.spectre?"spectre":"standard",modules:e("rail-battery","rail-ignition","flux-well","flux-shell","echo-wings","echo-mirror"),level:s,span:Math.min(13,s*.85),inlays:s?1+(s-1)%5:0,finish:Math.floor(Math.max(0,s-1)/5),speed:e("vernier"),gun:e("rapid","power","phase-lance","charge-cannon","breach-charge","anchor-sight","prismatic-fork"),shield:e("impact-gel","absorption-mesh","recovery-cycle","deep-cell","convert","scrap-reclaimer"),phase:e("phase-switch","phase-key","ion-sieve","phase-clock","phase-vent","residue","burst","overload","return-coil")}}function le(h,t,e,s){if(!e.speed)return;const a=13+e.span*.6;for(let i=1;i<t.length;i++){const o=t[i-1],l=t[i],u=l.x-o.x,r=l.y-o.y;if(!u&&!r)continue;const m=Math.hypot(u,r),v=Math.atan2(r,u),c=i/t.length;for(const d of ct){const n=(o.x+l.x)/2+d*a,f=(o.y+l.y)/2+21;h.push(n,f,m*.59,1+e.speed*c,s,.42*c,2,v),e.speed>1&&h.push(n+d*5,f+4,m*.57,1.35,14862079,.5*c,2,v)}}}function he(h,t,e,s,a,i,o=0,l=0){const{level:u,span:r,inlays:m,finish:v,speed:c,gun:d,shield:n,phase:f}=a,p=a.route==="lancer"?16763507:a.route==="aegis"?7402190:a.route==="spectre"?14787583:[10013159,14993816,12758527,9629400,16767652][v%5],x=.84+.12*Math.sin(i*8);for(const g of ct){const y=(w,S,q,T,R,C,P=0,G=1)=>h.push(t+g*w,e+S,q,T,R,G,C,g*P),M=13+r*.6,b=(10+c*3)*(1+Math.max(0,o)*1.65+Math.min(0,o)*.64-g*l*.21);y(M,17+b*.73,4+c,b,s,1,0,.47*x),y(M,16+b*.54,1.95+c*.38,b*.71,14088191,1,0,.96*x),o<-.25&&y(M+6,-3,2,-o*10,11267583,1,-.44,-o*.86);const L=29+r,E=a.modules*4;if(a.route==="lancer")y(L,-8,7,29+E,_,3),y(L,-12,4.5,27+E,p,3),y(L,-15,2.5,25+E,_,2),y(L,-19,1.1,22+E,16774597,2,0,x),y(L+6,7,3,18,dt,1,-.22);else if(a.route==="aegis"){y(L+3,0,18+E*.45,24,_,3,-.17),y(L+4,-1,16+E*.45,21,p,3,-.17),y(L+3,1,12+E*.45,17,2506837,3,-.17),y(L+5,-2,8,11,p,4,.22);for(let w=0;w<a.modules;w++)y(L+13+w*4,4,1,11,15204338,2,-.19)}else if(a.route==="spectre")for(let w=0;w<2+a.modules;w++){const S=.72+w*.13+.045*Math.sin(i*4);y(L+9+w*3,3+w*6,5,29-w*2,4796777,1,-S),y(L+10+w*3,2+w*6,2.8,27-w*2,p,1,-S),y(L+12+w*3,1+w*6,1.1,20-w*2,16775167,1,-S)}if(u>=3&&a.route==="standard"&&(y(25+r,-1,6,19,_,1,-.41),y(25+r,-1,4,17,p,1,-.41),y(25+r,0,1.7,11,s,1,-.41)),u>=7&&a.route==="standard"&&(y(28+r,10,6,19,_,3,-.46),y(28+r,10,4,17,j,1,-.46),y(28+r,10,2,13,p,1,-.46)),u>=12&&a.route==="standard"&&(y(35+r,14,3.7,15,p,1,-.54),y(35+r,14,1.9,12,s,1,-.54,x),y(18+r,-12,2,17,tt,1,-.2)),y(13+r*.6,18,1.7,5+c*2,j,1),y(14+r*.5,6,8+r*.24,21+r*.4,_,1,-.64),y(14+r*.5,5,7+r*.24,19+r*.4,j,1,-.64),y(16+r*.52,8,3.8,14,dt,1,-.64),y(16+r*.5,9,1.15,12,p,2,-.64,.93),y(11+r*.52,14,2.7,8,_,1,-.29),y(11+r*.52,14,1.35,6,s,1,-.29,x),u){y(19+r,16,3,9,p,1,-.48),y(20+r,16,1.3,7,_,1,-.48),y(20+r,7,4+r*.12,12+r*.35,p,1,-.24),y(20+r,8,2.1,9,_,1,-.24);for(let w=0;w<m;w++)y(12+w*2.65+r*.44,4+w*2.3,1.25,3.9,p,2,.46)}n&&(y(10,-4,5,12+Math.min(5,n),6981279,3,-.22),y(10,-6,2.1,8,s,1,-.22)),d&&(y(16+r*.5,-4,2.7,10+Math.min(8,d),_,3),y(16+r*.5,-7,1.25,8+Math.min(7,d),tt,1)),c&&(y(13+r*.6,13,5,7+c*2,_,3),y(13+r*.6,14,2.8,6+c,s,1)),f&&(y(7,-13,2.7,10+Math.min(6,f),14072570,1,-.28),y(7,-13,1.15,6,j,1,-.28)),v>0&&(y(23+r,12,3,10+Math.min(v,5)*2,p,1,-.46),y(24+r,14,1.4,8,s,1,-.46)),v>1&&y(12,-11,2,13,p,1,-.52)}h.push(t,e-3,13,28+Math.min(5,u),j,1,1),h.push(t,e-5,8,20,_,1,1),h.push(t,e-14,4,8,s,.91,1),h.push(t,e-20,1.5,9,tt,.94,1),h.push(t,e+17,2.5,7,_,1,1),h.push(t,e+17,1.4,5,s,x,1),h.push(t,e,11,11,463646,1,0)}function ue(h,t){const e=t.x/I,s=t.y/I,a=Math.min(10,t.launchBonus??0),i=Math.atan2(t.vx,-t.vy),o=7+a*1.5;if(a){if(h.push(e,s+4,3.2+a*.38,o+3,9559023,.38,1,i),h.push(e,s,2.8+a*.2,o,10350571,.95,1,i),a>=2)for(const l of ct)h.push(e+l*(3.4+.23*a),s+3,1.2,3+a*.8,tt,.92,1,i+l*.22);a>=4&&h.push(e,s+o*.77,2,5,13417471,.85,1,i)}h.push(e,s,1.9,o*.86,a?16775137:11982313,1,a?1:2,i)}const fe=`#version 300 es
precision highp float;
`,pe=`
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
}`;class Et{program;uniforms=new Map;constructor(t,e,s,a=pe){const i=t;this.gl=i;const o=i.createProgram();if(!o)throw new Error("WebGL2 无法分配程序");this.program=o;for(const[l,u]of[[i.VERTEX_SHADER,a],[i.FRAGMENT_SHADER,s]]){const r=i.createShader(l);if(!r)throw new Error("WebGL2 无法分配着色器");if(i.shaderSource(r,fe+u),i.compileShader(r),!i.getShaderParameter(r,i.COMPILE_STATUS))throw new Error(`${e}: ${i.getShaderInfoLog(r)}`);i.attachShader(o,r),i.deleteShader(r)}if(i.linkProgram(o),!i.getProgramParameter(o,i.LINK_STATUS))throw new Error(`${e}: ${i.getProgramInfoLog(o)}`)}gl;use(){this.gl.useProgram(this.program)}location(t){return this.uniforms.has(t)||this.uniforms.set(t,this.gl.getUniformLocation(this.program,t)),this.uniforms.get(t)}float(t,e){this.gl.uniform1f(this.location(t),e)}vec2(t,e,s){this.gl.uniform2f(this.location(t),e,s)}rect(t,e,s,a){this.gl.uniform4f(this.location("uRect"),t,e,s,a)}texture(t){this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.uniform1i(this.location("uTexture"),0)}}class ${texture;framebuffer;width;height;constructor(t,e,s){this.width=Math.max(1,e),this.height=Math.max(1,s);const a=t.createTexture(),i=t.createFramebuffer();if(!a||!i)throw new Error("WebGL2 无法分配渲染缓冲");if(this.texture=a,this.framebuffer=i,t.bindTexture(t.TEXTURE_2D,a),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,this.width,this.height),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindFramebuffer(t.FRAMEBUFFER,i),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,a,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("渲染缓冲不完整")}destroy(t){t.deleteTexture(this.texture),t.deleteFramebuffer(this.framebuffer)}}const de=`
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
}`,me=`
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
    if (vKind==9.) {
        // Fine double corona, with a narrow incandescent rim and fading vapour.
        float edge=abs(d-.87);
        float aa=max(fwidth(d),.003);
        float fine=1.-smoothstep(.006,.006+aa,edge);
        float echo=1.-smoothstep(.003,.003+aa,abs(d-.79));
        float alpha=(fine*.72+echo*.26+.20*exp(-edge*25.))*vColor.a;
        frag=vec4(mix(vColor.rgb,vec3(1.),fine*.32)*alpha,alpha);
        return;
    }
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
}`;function ve(h){return new Et(h,"geometry",me,de)}class J{data;buffer;vao;gl;count=0;constructor(t,e){this.gl=t,this.data=new Float32Array(e*12);const s=t.createBuffer(),a=t.createVertexArray();if(!s||!a)throw new Error("WebGL2 无法分配实例缓冲");this.buffer=s,this.vao=a,t.bindVertexArray(a),t.bindBuffer(t.ARRAY_BUFFER,s),t.bufferData(t.ARRAY_BUFFER,this.data.byteLength,t.DYNAMIC_DRAW);for(let i=0;i<3;i++)t.enableVertexAttribArray(i),t.vertexAttribPointer(i,4,t.FLOAT,!1,48,i*16),t.vertexAttribDivisor(i,1);t.bindVertexArray(null)}reset(){this.count=0}push(t,e,s,a,i,o,l,u=0,r=0,m=0){const v=this.count*12;if(v>=this.data.length)throw new Error("实例超过渲染容量");const c=this.data;c[v]=t,c[v+1]=e,c[v+2]=s,c[v+3]=a,c[v+4]=(i>>>16)/255,c[v+5]=(i>>>8&255)/255,c[v+6]=(i&255)/255,c[v+7]=o,c[v+8]=l,c[v+9]=u,c[v+10]=r,c[v+11]=m,this.count++}upload(){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.buffer),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,this.data,0,this.count*12)}draw(){return this.count?(this.gl.bindVertexArray(this.vao),this.gl.drawArraysInstanced(this.gl.TRIANGLES,0,6,this.count),this.gl.bindVertexArray(null),!0):!1}}const xe=`in vec2 vUv;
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
`,ye=`in vec2 vUv;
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
`,ge=`in vec2 vUv;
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
`,be=`in vec2 vUv;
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
`,Le=`in vec2 vUv;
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
`,Me=`in vec2 vUv;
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
`,we=`in vec2 vUv;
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
    vec2 uv = p * scale + vec2(uSeed * .03, -uTime * speed);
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
        vec2 map=vec2(atan(axis.x,max(.002,z))*.59+t,asin(clamp(axis.y,-1.,1.))*1.14);
        float folds=noise(map*4.7);
        float textureValue=noise(map*9.+folds*1.65);
        if(uQuality>0.) textureValue+=noise(map*22.+folds*2.5)*.34;
        float stripes=.5+.5*sin(43.*map.y+folds*3.8+textureValue*.8);
        float land=mix(textureValue*.64+folds*.36,.5*textureValue+.39*stripes,rings ? .91:.12);
        float diffuse=smoothstep(-.04,.86,light);
        vec3 geology=mix(albedo*.31,albedo*1.17,smoothstep(.24,.92,land));
        if(uQuality>.5){
            vec2 wind=map*vec2(14.,29.)+vec2(t*.72,folds*2.);
            float storms=noise(wind+noise(wind*.47)*2.2);
            float cloudCover=smoothstep(.52,.86,storms+.13*textureValue);
            geology=mix(geology,vec3(.66,.68,.71),cloudCover*(rings?.48:.31));
            geology*=.93+.14*noise(map*72.+textureValue);
        }
        surface+=geology*(.055+.75*diffuse)+incidence*mix(albedo,vec3(.56,.73,.92),.48)*(.08+.51*light);
        surface+=vec3(.60,.72,.92)*exp(-abs(r-.981)*74.)*light*.17;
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
        c += (plates*.05+seams*.04+band*.26)*vec3(.16,.085,.041) + dust*vec3(.29,.25,.24);
    } else if (uBiome > 1.5 && uBiome < 2.5) {
        float ribbon = exp(-abs(p.y-.33-.15*sin(p.x*4.+uTime*.19))*18.);
        float echo = exp(-abs(p.y-.56-.10*cos(p.x*5.3-uTime*.13))*23.);
        c = vec3(.017,.036,.049) + vec3(.033,.09,.094)*ribbon*(.45+cloud);
        c += vec3(.047,.042,.095)*echo*(.7+cloud)+dust*vec3(.19,.29,.34);
    } else if (uBiome > 2.5) {
        float crack = exp(-abs(p.x-.48-.15*sin(p.y*6.7))*30.);
        float shards = smoothstep(.975,.995,fract((p.x*.7-p.y)*13.0));
        c = vec3(.034,.023,.056) + vec3(.101,.052,.143)*crack*(.55+cloud);
        c += shards*vec3(.012,.009,.023) + dust*vec3(.26,.22,.39);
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
`,Te=`in vec2 vUv;
out vec4 frag;
uniform float uIntensity, uPolarity, uTime;
void main() {
    float d = abs(vUv.y*2.-1.);
    float alpha = exp(-d*d*8.) * (.50+.50*vUv.x) * uIntensity;
    float threads = .8 + .2*cos(d*22.+vUv.x*5.-uTime*8.);
    vec3 c = mix(vec3(.22,.62,.95),vec3(1.,.46,.26),uPolarity)*threads*alpha;
    frag = vec4(c,alpha*.83);
}
`,Ee={beam:xe,bloom:ye,dissolve:ge,resonance:be,shield:Le,shockwave:Me,starfield:we,trail:Te},{width:B,height:F,playerRadius:Ae}=mt,k=I,N=[5556991,16750704],st=[B/2,F/2,B,F];class _e{gl;canvas;programs;drawCalls=0;geometry;atlas;icons;particles;fixtureBolts;fixtureParticles;scene=null;glow=null;fixtureTier=-1;frame=null;constructor(t){this.canvas=t;const e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("当前浏览器无法建立 WebGL2 上下文。");this.gl=e,this.programs=new Map(Zt.map(s=>[s,new Et(e,s,Ee[s])])),this.geometry=ve(e),this.atlas=se(e),this.icons=new J(e,3072),this.particles=new J(e,721),this.fixtureBolts=new J(e,1e4),this.fixtureParticles=new J(e,2e4),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.clearColor(0,0,0,0)}resize(t,e){const s=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);this.canvas.width=Math.min(s,Math.max(2,Math.round(t))),this.canvas.height=Math.min(s,Math.max(2,Math.round(e))),this.scene?.destroy(this.gl),this.scene=null,this.dropGlow()}dropGlow(){for(const t of this.glow??[])t.destroy(this.gl);this.glow=null}bind(t,e=!1){const s=this.gl;s.bindFramebuffer(s.FRAMEBUFFER,t?.framebuffer??null);const a=t?.width??this.canvas.width,i=t?.height??this.canvas.height;e&&s.clear(s.COLOR_BUFFER_BIT);const o=Math.min(a/B,i/F);s.viewport(Math.floor((a-B*o)/2),Math.floor((i-F*o)/2),Math.floor(B*o),Math.floor(F*o))}quad(t,e,s){const a=this.programs.get(t.name),i=this.frame;a.use(),a.rect(...t.rect),a.vec2("uField",B,F),a.float("uAngle",t.angle??0),a.float("uAge",t.age??0),a.float("uTime",i.reduced?0:i.time),a.float("uIntensity",t.power),a.float("uPolarity",t.polarity??i.polarity),a.float("uSeed",i.seed%1021),a.float("uQuality",K[i.quality].index),t.name==="starfield"&&a.float("uJourney",pt(i.view));const o=i.view?.voyage?.biome;a.float("uBiome",o==="foundry"?1:o==="aurora"?2:o==="rift"?3:0),e&&a.texture(e),s?.(a),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.drawCalls++}loadFixture(t){if(t===this.fixtureTier)return;this.fixtureTier=t;const[e,s]=Ht[t],a=new vt(4621,"visual");for(const[i,o,l]of[[this.fixtureParticles,s,!1],[this.fixtureBolts,e,!0]]){i.reset();for(let u=0;u<o;u++){const r=a.integer(0,B-1),m=a.integer(0,F-1),v=l?4:1.35;i.push(r,m,v,v,N[u%2],l?.9:.28,l?u%2:0,0,a.integer(-16,16),a.integer(8,55))}i.upload()}}drawBatch(t,e=!1){this.geometry.use(),this.geometry.texture(this.atlas),this.geometry.vec2("uField",B,F),this.geometry.float("uTime",e&&!this.frame.reduced?this.frame.time%100:0),t.draw()&&this.drawCalls++}segment(t,e,s,a,i,o,l){return{name:t,rect:[(e+a)/2,(s+i)/2,Math.max(1,Math.hypot(a-e,i-s)),o],angle:Math.atan2(i-s,a-e),power:l}}visualQuads(t){const e=[],{view:s,effect:a,time:i,feedback:o,intensity:l,reduced:u}=t,r=i%1.65,m=(v,c,d,n,f)=>{if(!c)return;const p=i-c.time;p<0||p>=n||e.push({name:v,rect:[c.x,c.y,d,d],polarity:c.polarity,age:p,power:f*l*(u?.58:1)})};if(a==="battle"&&s&&o){const v=s.player.x/k,c=s.player.y/k,d=s.player.polarity,n=s.ranks.vernier??0,f=o.trail.slice(-Math.min(24,K[t.quality].trail+n*3));if(!u)for(let g=1;g<f.length;g++){const y=f[g-1],M=f[g];(y.x!==M.x||y.y!==M.y)&&e.push(this.segment("trail",y.x,y.y+13,M.x,M.y+13,6+(17+n*4)*g/f.length,(.28+.065*n)*l*g/f.length))}const p=s.voyage?.guard,x=p!==void 0||s.sector?.bossPhase===2&&s.voyage?.protection===void 0;if(s.enemy&&x&&!u&&e.push({name:"shield",rect:[s.enemy.x/k,s.enemy.y/k,420,420],polarity:p??1,age:1,power:.26*l}),(s.invulnerable||s.resonanceTicks||o.shield&&i-o.shield.time<.2)&&e.push({name:"shield",rect:[v,c,112,112],polarity:d,age:o.shield?i-o.shield.time:1,power:l*(u?.44:.8)}),o.beam&&i-o.beam.time<.085){const g=o.beam;e.push(this.segment("beam",g.x,g.y-12,g.x,g.y-49,18,.6*l))}return m("resonance",o.burst,740,.72,.95),m("dissolve",o.ghost,94,.43,.9),e}if(a==="shield"&&e.push({name:a,rect:[500,385,384,384],age:r,power:l}),a==="resonance"&&e.push({name:a,rect:[500,385,690,690],age:Math.min(.7,r*.47),power:l}),a==="dissolve"&&e.push({name:a,rect:[500,360,340,340],age:r*.26,power:l}),a==="beam"&&e.push(this.segment("beam",180,440,823,278,110,l*(r<.58?.2:.94))),a==="trail")for(let v=0;v<15;v++){const c=190+40*v,d=410+Math.sin(v*.34+i*1.3)*73;e.push(this.segment("trail",c,d,c+40,410+Math.sin((v+1)*.34+i*1.3)*73,24+v*2,l*(v+1)/16*(u?.45:.92)))}return a==="bloom"&&(e.push({name:"shield",rect:[380,375,240,240],polarity:0,power:l}),e.push({name:"shield",rect:[620,375,240,240],polarity:1,power:l}),e.push({name:"resonance",rect:[500,375,420,420],age:.24,power:l*.75})),e}composite(t,e,s){const a=this.gl;if(e===0||!t.length)return;const i=Math.max(2,Math.round(B*e)),o=Math.max(2,Math.round(F*e));this.glow&&this.glow[0].width!==i&&this.dropGlow(),this.glow??=[new $(a,i,o),new $(a,i,o),new $(a,i,o)];const[l,u,r]=this.glow;this.bind(l,!0);for(const v of t)this.quad(v);const m=(v,c,d)=>{this.bind(c,c!==null),this.quad({name:"bloom",rect:st,power:s},d.texture,n=>{n.float("uStage",v),n.vec2("uResolution",d.width,d.height)})};m(0,u,l),m(1,r,u),m(2,u,r),a.blendFunc(a.ONE,a.ONE),m(3,null,u),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA)}world(t){const e=t.view,s=this.icons;if(s.reset(),e){const a=e.voyage?.biome,i=a==="aurora"?1:a==="rift"?2:0,o=K[t.quality].index;if(a&&jt(s,t.reduced?0:t.time,i,pt(e),o),a&&!t.reduced&&Jt(s,e.player.x/k,e.player.y/k,t.time,t.feedback?.attitude.thrust??0,o,i),e.phase==="cleared"&&t.feedback?.ghost){const n=t.feedback.ghost;$t(s,n.x,n.y,i,t.time-n.time,o,t.reduced)}if(e.warning)for(const n of e.warning.paths){const f=n.x/k,p=n.y/k,x=n.vx*140/k,g=n.vy*140/k;s.push(f+x/2,p+g/2,Math.hypot(x,g)/2,.72,N[n.polarity],.42,2,Math.atan2(g,x)),s.push(f,p,3,3,N[n.polarity],.85,n.polarity)}e.voyage?.biome==="foundry"&&(s.push(500,540,59,1.1,14857332,.37,2),s.push(442,622,1,83,14857332,.26,2),s.push(558,622,1,83,14857332,.26,2));for(const n of e.enemies??(e.enemy?[e.enemy]:[])){const f=n.x/k,p=n.y/k,x=e.sector?.bossPhase??0,g=n.kind??"bulwark",y=ee(g,i,x),M=(n.radius??24*k)/k,b=Math.min(57,22+M);x&&a&&Yt(s,f,p,i,e.arrivalTicks??100,t.time-(t.feedback?.shift??-100),t.reduced),Wt(s,f,p,x?142:b,x?101:b,y,i,e.arrivalTicks??100,!!x,t.reduced),x?re(s,f,p,i,x===2,e,t.feedback,t.time,t.reduced):s.push(f-19+19*n.hp/n.maxHp,p-b*.87-3,19*n.hp/n.maxHp,1.7,16750704,1,2)}t.feedback&&Kt(s,t.feedback,t.time,o,t.reduced),t.feedback&&ne(s,t.feedback,t.time,t.reduced,K[t.quality].index);const l=e.player.x/k,u=e.player.y/k,r=N[e.player.polarity],m=ce(e);if(t.feedback&&!t.reduced&&le(s,t.feedback.trail,m,r),e.phase!=="cleared")for(const n of e.friendly)ue(s,n);const v=t.reduced?void 0:t.feedback?.attitude,c=v?.project(s,l,u)??s;he(c,l,u,r,m,t.reduced?0:t.time,v?.thrust??0,v?.roll??0),t.feedback&&oe(c,t.feedback,l,u,m.span,t.time,t.reduced);const d=Ae/.8;s.push(l,u,d,d,r,1,4),s.push(l,u,2,2,16777215,1,0);for(const n of e.hostile){const f=n.x/k,p=n.y/k,x=n.radius/k,g=N[n.polarity],y=Math.atan2(n.vy,n.vx);switch(n.silhouette){case"dart":s.push(f-1.2*x*Math.cos(y),p-1.2*x*Math.sin(y),2.5*x,1.12*x,g,.68,1,y);break;case"lens":s.push(f,p,1.12*x,1.86*x,g,.58,3,y);break;case"halo":s.push(f,p,1.92*x,1.92*x,g,.72,4);break;case"star":s.push(f,p,1.88*x,1.88*x,g,.72,6,y);break}}for(const n of e.hostile){const f=n.radius/k*1.2;s.push(n.x/k,n.y/k,f,f,N[n.polarity],1,7+n.polarity)}}else if(t.effect==="silhouettes"){const a=t.reduced?.6:.55+.25*Math.sin(t.time*2),i=11454167,o=4810107,l=1056301;s.push(130,430,58,64,i,1,5),s.push(130,421,22,31,o,1,5),s.push(130,430,12,12,N[t.polarity],1,4),s.push(310,430,62,36,i,1,3),s.push(310,430,44,18,o,1,3),s.push(310,430,16,3,16750704,a,2),s.push(443,425,25,44,i,1,5,-.75),s.push(517,425,25,44,i,1,5,.75),s.push(480,430,29,45,o,1,3),s.push(480,439,14,8,16750704,a,1),s.push(617,417,16,52,i,1,3,-.22),s.push(683,417,16,52,i,1,3,.22),s.push(650,449,40,25,o,1,3),s.push(650,443,16,9,16750704,a,1),s.push(854,425,97,69,o,1,3),s.push(854,425,77,53,i,1,3),s.push(854,425,65,44,l,1,3),s.push(854,425,26,26,14268671,a,4),s.push(806,424,12,12,5556991,a,0),s.push(902,424,12,12,16750704,a,1)}else(t.effect==="shield"||t.effect==="shockwave")&&(s.push(500,t.effect==="shield"?385:405,48,48,11454167,1,5),s.push(500,t.effect==="shield"?385:405,12,12,N[t.polarity],1,4));s.upload(),this.drawBatch(s)}draw(t){this.frame=t,this.drawCalls=0;const e=K[t.quality],{reduced:s,time:a,effect:i}=t;this.loadFixture(t.density);const o=i==="shockwave",l=t.feedback?.wave,u=o?a%1.3*.37:l?a-l.time:1,r=u<.47&&u>=0,m={name:"starfield",rect:st,power:s?.6:1};if(r&&e.distortion&&!s){const c=Math.round(Math.min(this.canvas.width,this.canvas.height*B/F));this.scene??=new $(this.gl,c,Math.round(c*F/B)),this.bind(this.scene,!0),this.quad(m),this.bind(null,!0),this.quad({name:"shockwave",rect:st,power:t.intensity,age:u},this.scene.texture,d=>{d.vec2("uCenter",o?.5:l.x/B,o?.54:l.y/F),d.float("uOverlay",0)})}else this.bind(null,!0),this.quad(m);const v=this.visualQuads(t);for(const c of v)this.quad(c);if(this.composite(v,s?0:e.bloom,.67*t.intensity),this.drawBatch(this.fixtureParticles,!0),this.particles.reset(),t.feedback)for(const c of t.feedback.particles.slice(0,s?30:e.particles)){const d=a-c.start;if(d<0||d>=c.life)continue;const n=c.inward?c.life-d:d;this.particles.push(c.x+c.vx*n,c.y+c.vy*n,c.size,c.size,c.color,.52*(1-d/c.life),0)}if(r){const c=o?500:l.x,d=o?405:l.y,n=15+270*u/.47;this.particles.push(c,d,n/.8,n/.8,9555437,.35*(1-u/.47),4)}this.particles.upload(),this.drawBatch(this.particles),this.drawBatch(this.fixtureBolts,!0),this.world(t)}}export{ke as A,ft as B,Ce as C,Ht as D,Zt as E,Pe as F,Ut as M,K as Q,_e as S,gt as V,yt as a,Qt as b,Ue as e,Se as o,Ie as r};

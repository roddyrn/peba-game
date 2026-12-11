/* Isolated motion capture for Rally World Reborn. */
(function(){'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),finite=Number.isFinite;
const defaults={enabled:false,sensitivity:1,response:1,invert:false};
function normalize(o){return {enabled:!!o.enabled,sensitivity:clamp(Number(o.sensitivity)||1,.5,2.5),response:clamp(Number(o.response)||1,.5,2),invert:!!o.invert}}
let config=defaults;try{config=normalize({...defaults,...JSON.parse(localStorage.getItem('reborn.controls.v1')||'{}')})}catch{}
let source='',raw=0,neutral=null,filtered=0,last=0,axis=null,counts={orientation:0,motion:0,valid:0},permissions={orientation:'não solicitada',motion:'não solicitada'},error='';
function angle(){let n=Number(window.orientation??window.screen?.orientation?.angle??0);n=((n%360)+360)%360;if(window.innerWidth>window.innerHeight&&n%180===0)n=90;return n}
function gravityRoll(x,y,z,a){let lateral=a===90?-y:a===270?y:a===180?-x:x;let normal=a%180===90?x:y;return Math.atan2(lateral,Math.hypot(normal,z))*180/Math.PI}
function delta(a,b){return ((a-b+540)%360)-180}
function ingest(value,kind,a,now=performance.now()){if(!finite(value))return false;if(kind==='orientation'&&source==='motion'&&now-last<1000)return false;if(neutral===null||axis!==a||source!==kind){neutral=value;filtered=0}raw=value;source=kind;axis=a;last=now;counts.valid++;return true}
function motion(e){counts.motion++;let g=e.accelerationIncludingGravity;if(g&&[g.x,g.y,g.z].every(finite)&&Math.hypot(g.x,g.y,g.z)>3){let a=angle();ingest(gravityRoll(g.x,g.y,g.z,a),'motion',a)}}
function orientation(e){counts.orientation++;if(!finite(e.beta)||!finite(e.gamma))return;let a=angle(),b=e.beta*Math.PI/180,g=e.gamma*Math.PI/180;ingest(gravityRoll(Math.sin(g),-Math.sin(b)*Math.cos(g),Math.cos(b)*Math.cos(g),a),'orientation',a)}
function bind(){window.removeEventListener('devicemotion',motion,true);window.removeEventListener('deviceorientation',orientation,true);window.addEventListener('devicemotion',motion,true);window.addEventListener('deviceorientation',orientation,true)}
async function authorize(kind){let api=kind==='motion'?window.DeviceMotionEvent:window.DeviceOrientationEvent;try{let promise=typeof api?.requestPermission==='function'?api.requestPermission():Promise.resolve(api?'automática':'API indisponível');permissions[kind]=await promise;error='';bind();return permissions[kind]}catch(e){error=e.message||String(e);permissions[kind]='erro';return 'erro'}}
function active(now=performance.now()){return config.enabled&&neutral!==null&&now-last<1500}
function calibrate(){if(neutral===null||performance.now()-last>=1500)return false;neutral=raw;filtered=0;return true}
function output(dt,now=performance.now()){if(!active(now)){filtered=0;return 0}let d=delta(raw,neutral)*(config.invert?-1:1);let target=Math.abs(d)<2?0:clamp((d-Math.sign(d)*2)*config.sensitivity/28,-1,1);filtered+=(target-filtered)*(1-Math.exp(-Math.max(0,dt)*10*config.response));return filtered}
function update(o){config=normalize({...config,...o});if(!config.enabled)filtered=0;try{localStorage.setItem('reborn.controls.v1',JSON.stringify(config))}catch{}return {...config}}
function info(){return {config:{...config},counts:{...counts},permissions:{...permissions},error,source,raw,neutral,delta:neutral===null?0:delta(raw,neutral),active:active(),filtered,secure:window.isSecureContext,age:neutral===null?null:Math.round(performance.now()-last)}}
bind();window.addEventListener('pageshow',bind);window.RebornSensors={authorize,calibrate,output,update,info,gravityRoll,ingest};
})();
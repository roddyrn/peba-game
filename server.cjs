'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),os=require('node:os');
const root=__dirname,file=path.join(root,'careers.json'), lengths=[2380,2520,2550,2420,2480,2500,2280,2440];
let rooms={};try{rooms=JSON.parse(fs.readFileSync(file,'utf8'))}catch(e){if(e.code!=='ENOENT')throw e}
for(const r of Object.values(rooms)){r.round=null;for(const p of Object.values(r.players)){p.seen=0;p.ready=false;p.pos=null}}
function persist(){fs.writeFileSync(file+'.tmp',JSON.stringify(rooms));fs.renameSync(file+'.tmp',file)}
const now=()=>Date.now(),online=p=>now()-p.seen<10000,uid=()=>crypto.randomUUID(),num=(v,min,max)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):min;
function view(r){return {id:r.id,name:r.name,host:r.host,locked:r.locked,stage:r.stage,difficulty:r.difficulty,round:r.round&&{id:r.round.id,start:r.round.start},history:r.history,players:Object.values(r.players).map(p=>({id:p.id,name:p.name,car:p.car,online:online(p),ready:p.ready,pos:p.pos,score:p.score}))}}
function fail(msg){throw Error(msg)}
function action(m){let r=rooms[m.room],p=r?.players[m.id];if(m.action==='list')return Object.values(rooms).map(view);
if(m.action==='create'){if(typeof m.name!=='string'||!m.name.trim())fail('Informe seu nome');let id=uid(),token=uid();r={id:uid(),name:String(m.title||m.name).slice(0,40),host:id,locked:false,stage:0,difficulty:['easy','normal','hard'].includes(m.difficulty)?m.difficulty:'normal',players:{},history:[],round:null};r.players[id]={id,token,name:m.name.slice(0,24),car:0,score:0,seen:now(),ready:false};rooms[r.id]=r;persist();return {room:r.id,id,token}}
if(m.action==='join'){if(!r||r.locked||r.round||Object.keys(r.players).length>=10)fail('Sala fechada ou cheia');if(typeof m.name!=='string'||!m.name.trim())fail('Informe seu nome');let id=uid(),token=uid();r.players[id]={id,token,name:m.name.slice(0,24),car:0,score:0,seen:now(),ready:false};persist();return {room:r.id,id,token}}
if(!p||p.token!==m.token)fail('Sessão não reconhecida');p.seen=now();
if(r.round&&now()>r.round.start+90000){r.round=null;for(const q of Object.values(r.players)){q.ready=false;q.pos=null}persist()}
switch(m.action){
case 'poll':break;
case 'ready':if(r.round)fail('Corrida em andamento');p.ready=!!m.ready;p.car=Math.floor(num(m.car,0,11));persist();break;
case 'leave':if(r.locked)fail('Elenco fixo; desconecte sem remover a carreira');if(r.round)fail('Corrida em andamento');if(p.id===r.host)delete rooms[r.id];else delete r.players[p.id];persist();return null;
case 'start':if(p.id!==r.host||r.round||r.stage>=lengths.length)fail('Largada indisponível');let all=Object.values(r.players);if(all.length<2||!all.every(q=>online(q)&&q.ready))fail('Todos os integrantes devem estar online e prontos');r.locked=true;r.round={id:uid(),start:now()+5000,results:{}};for(const q of all){q.ready=false;q.pos=null}persist();break;
case 'pos':if(r.round?.id===m.round){p.pos={s:num(m.s,0,lengths[r.stage]),x:num(m.x,-25,25),v:num(m.v,0,120)};}break;
case 'done':if(r.round?.id!==m.round)break;if(!r.round.results[p.id]){let s=num(m.s,0,lengths[r.stage]);r.round.results[p.id]={id:p.id,s,time:num(m.time,0,120),complete:!!m.complete&&s>=lengths[r.stage]};persist()}if(Object.keys(r.round.results).length===Object.keys(r.players).length){let rows=Object.values(r.round.results).sort((a,b)=>Number(b.complete)-Number(a.complete)||(a.complete?a.time-b.time:b.s-a.s));rows.forEach((x,i)=>{r.players[x.id].score+=x.complete?Math.max(1,10-i):0});r.history.push({stage:r.stage,round:r.round.id,rows});if(rows.some(x=>x.complete))r.stage++;r.round=null;persist()}break;
case 'abort':if(p.id!==r.host)fail('Somente anfitrião');r.round=null;for(const q of Object.values(r.players)){q.ready=false;q.pos=null}persist();break;
default:fail('Ação inválida')}
return view(r)}
const server=http.createServer((req,res)=>{res.setHeader('Cache-Control','no-store');if(req.url==='/api'&&req.method==='POST'){let body='';req.on('data',c=>{body+=c;if(body.length>16000)req.destroy()});req.on('end',()=>{try{let data=action(JSON.parse(body));res.setHeader('Content-Type','application/json');res.end(JSON.stringify({data}))}catch(e){res.statusCode=400;res.setHeader('Content-Type','application/json');res.end(JSON.stringify({error:e.message}))}});return}if(req.method==='GET'&&(req.url==='/'||req.url==='/index.html')){res.setHeader('Content-Type','text/html; charset=utf-8');fs.createReadStream(path.join(root,'index.html')).pipe(res);return}res.statusCode=404;res.end('Not found')});
if(require.main===module)server.listen(8080,'0.0.0.0',()=>{console.log('Rally World LAN:');for(const a of Object.values(os.networkInterfaces()).flat())if(a.family==='IPv4'&&!a.internal)console.log('http://'+a.address+':8080')});
module.exports={action,server};

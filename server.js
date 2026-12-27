// Start with Node.js 18+ using "node server.js". No packages required.
const http = require('node:http');
const os = require('node:os');
const fs = require('node:fs');
const {randomInt,randomUUID} = require('node:crypto');
const {bank,norm} = require('./game.js');
const rooms = new Map(), sessions = new Map();
const port = Number(process.env.PORT || 8080);
const files = new Map([['/','index.html'],['/index.html','index.html'],['/game.js','game.js'],['/style.css','style.css']]);
function code(){
  const chars='ACDEFGHJKLMNPQRTUVWXY23456789';
  let id;
  do {id=Array.from({length:6},()=>chars[randomInt(chars.length)]).join('')} while(rooms.has(id));
  return id;
}
function remove(p){
  let r=p.room;
  sessions.delete(p.id);
  r.players=r.players.filter(x=>x!==p);
  if(!r.players.length) rooms.delete(r.id);
  else if(r.players.length<2 && ['play','results'].includes(r.phase)) r.phase='left';
}
function sweep(){
  const now=Date.now();
  for(const p of sessions.values()) if(now-p.seen>30000) remove(p);
}
setInterval(sweep,5000).unref();
function begin(r){
  const pool=bank.slice();
  r.deck=Array.from({length:7},()=>pool.splice(randomInt(pool.length),1)[0]);
  r.index=-1;
  next(r);
}
function next(r){
  r.index++;
  r.phase='play';
  r.end=Date.now()+25000;
  for(const p of r.players) p.answer=null;
}
function update(r){
  if(r.phase==='play' && (Date.now()>=r.end || r.players.every(p=>p.answer))){
    for(const p of r.players){
      p.answer ||= {name:'Time’s up',points:0};
      p.score+=p.answer.points;
    }
    r.phase=r.index===6?'done':'results';
    r.end=Date.now()+6500;
  } else if(r.phase==='results' && Date.now()>=r.end) next(r);
}
function join(a){
  sweep();
  let r;
  if(a.action==='join'){
    r=rooms.get(String(a.code).trim().toUpperCase());
    if(!r || r.phase!=='party') throw Error('Party unavailable. Check the code or ask for a new one.');
    if(r.players.length>=6) throw Error('This party is full.');
  }else{
    if(a.action==='quick'){
      let waiting=[...rooms.values()].filter(x=>x.phase==='queue' && Date.now()-x.players[0].seen<6000);
      if(waiting.length) r=waiting[randomInt(waiting.length)];
    }
    if(!r){
      if(rooms.size>=300) throw Error('Server busy. Try again later.');
      r={id:code(),phase:a.action==='quick'?'queue':'party',players:[],index:-1};
      rooms.set(r.id,r);
    }
  }
  const p={room:r,id:randomUUID(),score:0,seen:Date.now()};
  const names=['Falcon','Comet','Ember','Pixel','Echo','Blaze','Nova','Quartz'];
  do {p.name=names[randomInt(names.length)]+randomInt(10,100)} while(r.players.some(x=>x.name===p.name));
  r.players.push(p);
  sessions.set(p.id,p);
  if(r.phase==='queue' && r.players.length===2) begin(r);
  return p;
}
function handle(a){
  const p=['quick','create','join'].includes(a.action)?join(a):sessions.get(a.token);
  if(!p) throw Error('Connection expired. Join a new match.');
  p.seen=Date.now();
  const r=p.room;
  if(a.action==='leave'){remove(p);return {left:true}}
  update(r);
  if(a.action==='start' && r.phase==='party' && r.players[0]===p && r.players.length>=2) begin(r);
  const q=r.deck?.[r.index];
  let warning='';
  if(a.action==='answer' && r.phase==='play' && a.index===r.index && !p.answer){
    const guess=norm(String(a.guess||''));
    const hit=q.opts.find(o=>o[2].includes(guess));
    if(a.pass===true)p.answer={name:'Passed',points:0};
    else if(hit)p.answer={name:hit[0],points:hit[1]};
    else warning='Not in this list. Try again!';
    update(r);
  }
  const show=['results','done'].includes(r.phase);
  return {token:p.id,phase:r.phase,code:r.phase==='party'?r.id:null,host:p===r.players[0],
    index:r.index,ms:Math.max(0,(r.end||0)-Date.now()),warning,locked:!!p.answer,
    prompt:q?.q,count:q?.opts.length,top:show?q.opts.at(-1)[0]:null,
    players:r.players.map(x=>({me:p===x,name:x.name,score:x.score,locked:!!x.answer,answer:show?x.answer:null}))};
}
const app=http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  if(req.method==='GET'){
    const file=files.get(req.url.split('?')[0]);
    if(file){
      res.setHeader('Content-Type',({'html':'text/html','css':'text/css','js':'text/javascript'})[file.split('.').pop()]+'; charset=utf-8');
      return fs.createReadStream(__dirname+'/'+file).pipe(res);
    }
  }
  if(req.method==='POST' && req.url==='/play' && req.headers['content-type']==='application/json'){
    res.setHeader('Content-Type','application/json');
    try{
      let body='';
      for await(const part of req){body+=part;if(body.length>2048)throw Error('Message too large.')}
      res.end(JSON.stringify(handle(JSON.parse(body))));
    }catch(e){res.statusCode=400;res.end(JSON.stringify({error:e.message}))}
    return;
  }
  res.writeHead(404);res.end();
});
app.listen(port,'0.0.0.0',()=>{
  console.log('On this computer: http://localhost:'+port);
  let interfaces;try{interfaces=os.networkInterfaces()}catch{return}
  for(const item of Object.values(interfaces).flat()){
    if(item.family==='IPv4'&&!item.internal) console.log('Same network: http://'+item.address+':'+port);
  }
});

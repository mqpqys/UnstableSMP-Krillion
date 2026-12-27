import { getStore } from '@netlify/blobs';
import { randomInt, randomUUID } from 'node:crypto';
import game from '../../game.js';

export const config = { path: '/play' };
const { bank, norm } = game;
const alphabet = 'ACDEFGHJKLMNPQRTUVWXY23456789';
const nicknames = ['Falcon','Comet','Ember','Pixel','Echo','Blaze','Nova','Quartz'];
const actions = ['create','join','quick','state','start','answer','leave'];
const pick = list => list[randomInt(list.length)];
const fail = error => ({error});
const reply = (value,status=200) => Response.json(value, {
  status, headers:{'Cache-Control':'no-store'}
});

function advance(room, now) {
  room.index++;
  room.phase='play';
  room.end=now+25000;
  for (const player of room.players) player.answer=null;
}

function start(room,now) {
  const pool=bank.map((_,i)=>i);
  room.deck=Array.from({length:7},()=>pool.splice(randomInt(pool.length),1)[0]);
  advance(room,now);
}

function update(room,now) {
  if(room.phase==='play' && (now>=room.end || room.players.every(p=>p.answer))){
    for(const player of room.players){
      player.answer ||= {name:'Time’s up',points:0};
      player.score+=player.answer.points;
    }
    room.phase=room.index===6?'done':'results';
    room.end=now+6500;
  } else if(room.phase==='results' && now>=room.end) advance(room,now);
}

function expire(rooms,now,leaving){
  for(const room of rooms){
    room.players=room.players.filter(p=>p.id!==leaving && now-p.seen<45000);
    if(room.players.length<2 && ['play','results'].includes(room.phase)) room.phase='left';
  }
  for(let i=rooms.length-1;i>=0;i--) if(!rooms[i].players.length) rooms.splice(i,1);
}

// A party code's first character selects its storage shard. Quick Match
// uses a shared queue. Only small question indices and validated answers persist.
function apply(rooms,a,shard){
  const now=Date.now();
  expire(rooms,now,a.action==='leave'?a.token:null);
  if(a.action==='leave')return {left:true};
  let r,p;
  if(['create','quick','join'].includes(a.action)){
    if(a.action==='join'){
      r=rooms.find(x=>x.id===a.code && x.phase==='party');
      if(!r)return fail('Party unavailable. Check the code or ask for a new one.');
      if(r.players.length>=6)return fail('This party is full.');
    }else{
      if(a.action==='quick'){
        const waiting=rooms.filter(x=>x.phase==='queue' && now-x.players[0].seen<14000);
        if(waiting.length) r=pick(waiting);
      }
      if(!r){
        if(rooms.length>=120)return fail('Matchmaking is busy. Try again shortly.');
        let id;
        do{id=shard+Array.from({length:5},()=>pick(alphabet)).join('')}while(rooms.some(x=>x.id===id));
        r={id,players:[],phase:a.action==='quick'?'queue':'party',index:-1};
        rooms.push(r);
      }
    }
    let name;
    do{name=pick(nicknames)+randomInt(10,100)}while(r.players.some(x=>x.name===name));
    p={id:shard+randomUUID(),name,score:0,seen:now};
    r.players.push(p);
    if(r.phase==='queue' && r.players.length===2)start(r,now);
  }else{
    r=rooms.find(x=>x.players.some(y=>y.id===a.token));
    if(!r)return fail('Connection expired. Join a new match.');
    p=r.players.find(x=>x.id===a.token);
    if(now-p.seen>=7000)p.seen=now;
  }
  update(r,now);
  if(a.action==='start' && r.phase==='party' && r.players[0]===p && r.players.length>=2)start(r,now);
  const q=bank[r.deck?.[r.index]];
  let warning='';
  if(a.action==='answer' && r.phase==='play' && a.index===r.index && !p.answer){
    const input=norm(String(a.guess||''));
    const hit=q.opts.find(o=>o[2].includes(input));
    if(a.pass===true)p.answer={name:'Passed',points:0};
    else if(hit)p.answer={name:hit[0],points:hit[1]};
    else warning='Not in this list. Try again!';
    update(r,now);
  }
  const reveal=['results','done'].includes(r.phase);
  return {
    token:p.id,phase:r.phase,code:r.phase==='party'?r.id:null,host:p===r.players[0],
    index:r.index,ms:Math.max(0,(r.end||0)-now),warning,locked:!!p.answer,
    prompt:q?.q,count:q?.opts.length,top:reveal?q.opts.at(-1)[0]:null,
    players:r.players.map(x=>({me:x===p,name:x.name,score:x.score,locked:!!x.answer,answer:reveal?x.answer:null}))
  };
}

export default async function play(request){
  if(request.method!=='POST')return reply(fail('POST required.'),405);
  if(!request.headers.get('content-type')?.startsWith('application/json'))return reply(fail('JSON required.'),415);
  let a;
  try{
    const raw=await request.text();
    if(raw.length>2048)return reply(fail('Message too large.'),413);
    a=JSON.parse(raw);
    if(!actions.includes(a?.action))throw Error();
    if(a.action==='join'){
      a.code=String(a.code).trim().toUpperCase();
      if(a.code.length!==6||![...a.code].every(c=>alphabet.includes(c)))return reply(fail('Check the six-character party code.'),400);
    }else if(!['create','quick'].includes(a.action)){
      if(typeof a.token!=='string'||a.token.length!==37||!(alphabet+'Q').includes(a.token[0]))throw Error();
    }
  }catch{return reply(fail('Invalid request.'),400)}
  const shard=a.action==='quick'?'Q':a.action==='create'?pick(alphabet.replace('Q','')):a.action==='join'?a.code[0]:a.token[0];
  const key='v1-'+shard;
  try{
    const store=getStore({name:'unstable-krillion-matches',consistency:'strong'});
    // Re-read and replay a command if two players updated the same room simultaneously.
    for(let i=0;i<9;i++){
      const entry=await store.getWithMetadata(key,{type:'json',consistency:'strong'});
      const rooms=entry?.data??[];
      const before=JSON.stringify(rooms);
      const result=apply(rooms,a,shard);
      if(before!==JSON.stringify(rooms)){
        const write=await store.setJSON(key,rooms,entry?{onlyIfMatch:entry.etag}:{onlyIfNew:true});
        if(!write.modified){
          await new Promise(resolve=>setTimeout(resolve,randomInt(10,55)));
          continue;
        }
      }
      return reply(result,result.error?400:200);
    }
    return reply(fail('The room was busy. Please rejoin.'),409);
  }catch{
    return reply(fail('Match storage unavailable. Please try again shortly.'),503);
  }
}

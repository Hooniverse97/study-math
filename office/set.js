// 에이전트 오피스 상태 기록기 (node set.js ...)
//  node set.js init
//  node set.js agent <id> <state> "<task>" <progress0-100>     state: idle|working|checking|done|error
//  node set.js log "<message>"
//  node set.js overall "<text>" <pct>
const fs = require("fs"), path = require("path");
const dir = __dirname, sf = path.join(dir, "state.json"), jf = path.join(dir, "status.js");

const ROSTER = [
  {id:"pm",  name:"총괄 PM",        role:"기획·통합",          emoji:"🧑‍💼", room:"기획실"},
  {id:"eng", name:"엔진 개발",      role:"UI·애니메이션",      emoji:"🧑‍💻", room:"기획실"},
  {id:"w1",  name:"집필 A",         role:"001~017 중1 기본",   emoji:"✍️",  room:"집필실"},
  {id:"w2",  name:"집필 B",         role:"018~032 입체·중2",   emoji:"📐",  room:"집필실"},
  {id:"w3",  name:"집필 C",         role:"033~049 식·삼각비",  emoji:"🧮",  room:"집필실"},
  {id:"w4",  name:"집필 D",         role:"050~064 도형 응용",  emoji:"🔷",  room:"집필실"},
  {id:"w5",  name:"집필 E",         role:"065~082 고등 선행 1", emoji:"📏",  room:"집필실"},
  {id:"w6",  name:"집필 F",         role:"083~100 고등 선행 2", emoji:"📈",  room:"집필실"},
  {id:"v1",  name:"검증관 1",       role:"001~032 재계산",     emoji:"🕵️",  room:"검증실"},
  {id:"v2",  name:"검증관 2",       role:"033~064 재계산",     emoji:"🔍",  room:"검증실"},
  {id:"v3",  name:"검증관 3",       role:"065~100 재계산",     emoji:"🧐",  room:"검증실"},
  {id:"qa",  name:"QA 테스터",      role:"전수 화면 테스트",   emoji:"🧪",  room:"검증실"}
];

function load(){ try{ return JSON.parse(fs.readFileSync(sf,"utf8")); }catch(e){ return null; } }
function fresh(){
  return {title:"중등 수학 공식 100 · 제작 현황", overall:{text:"출근 중…", pct:0},
    agents:ROSTER.map(a=>Object.assign({state:"idle", task:"대기 중", progress:0}, a)), log:[]};
}
function save(s){
  s.updated = Date.now();
  fs.writeFileSync(sf, JSON.stringify(s, null, 1));
  fs.writeFileSync(jf, "window.OFFICE_STATUS = " + JSON.stringify(s) + ";\n");
}
const [,, cmd, ...a] = process.argv;
let s = load() || fresh();
const now = () => new Date().toTimeString().slice(0,8);
if(cmd==="init"){ s = fresh(); s.log.push({t:now(), msg:"🏢 오피스 오픈! 팀 출근 완료"}); }
else if(cmd==="agent"){
  const [id,state,task,prog] = a;
  const ag = s.agents.find(x=>x.id===id);
  if(!ag){ console.error("unknown agent "+id); process.exit(1); }
  ag.state = state; ag.task = task || ag.task; if(prog!==undefined && prog!=="") ag.progress = Math.max(0,Math.min(100,+prog));
  if(state==="done") ag.progress = 100;
}
else if(cmd==="log"){ s.log.push({t:now(), msg:a[0]||""}); if(s.log.length>60) s.log = s.log.slice(-60); }
else if(cmd==="overall"){ s.overall = {text:a[0]||"", pct:Math.max(0,Math.min(100,+a[1]||0))}; }
else { console.error("usage: init | agent id state task progress | log msg | overall text pct"); process.exit(1); }
save(s);

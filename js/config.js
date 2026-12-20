/* 설정 한 곳: 보상 기준, 레벨, 캐릭터 연결, 유닛 구성.
 * - 캐릭터를 추가/교체하려면 CHARACTERS 에 항목을 더하고 assets/characters/ 에 이미지를 넣기만 하면 됩니다(소스 수정 불필요).
 * - 상태(state)에 이미지가 없으면 같은 캐릭터의 idle, 그것도 없으면 플레이스홀더가 표시됩니다.
 */
var CFG = {
  xp: {derive:5, correct:10, noHint:5, retry:10, combo5:20, stage:30, unit:100, daily:50},   // 보상 XP (반복 수확 방지: 문제·단계마다 1회)
  gems: {stage:5, chest:15, quest:10, unit:30, daily:20},
  dailyGoalXp: 50,
  chestEvery: 5,                    // N번째 공식 완료마다 보물상자
  unlockAhead: 2,                   // 현재 단계 + N 개까지 바로 도전 가능 (나머지는 '건너뛰기' 로 해제 가능)
  reviewAfterDays: 3,               // 완료 후 N일이 지나면 복습 추천
  levelXp: function(lv){ return 100 + (lv-1)*30; },   // lv → lv+1 에 필요한 XP
  titles: ["수학 새싹","수학 탐험가","공식 사냥꾼","도형 마법사","식의 연금술사","수학 달인","수학 마스터","공식 대왕"]
};

var ASSET_ROOT = "assets/characters/";
var CHARACTERS = {
  main: {name:"사과 친구", color:"#E5484D", states:{
    idle:"main/idle.png", welcome:"duo/idle.png", celebrate:"duo/idle.png", levelup:"duo/idle.png", reward:"duo/idle.png", combo:"duo/idle.png"}},
  girl: {name:"해님 친구", color:"#FFB800", states:{
    idle:"girl/idle.png", sleeping:"girl/idle.png", thinking:"girl/idle.png", welcome:"duo/idle.png", celebrate:"duo/idle.png", levelup:"duo/idle.png", reward:"duo/idle.png"}},
  dog:  {name:"호야",       color:"#3B3B3B", states:{
    idle:"dog/idle.png", surprised:"dog/idle.png"}}
};
/* 상태별 모션(CSS 클래스 .m-<motion>). 이미지가 없어도 모션은 유지됩니다. */
var CHAR_MOTION = {idle:"float", welcome:"pop", thinking:"tilt", hint:"tilt", correct:"jump", incorrect:"wiggle", combo:"jump", celebrate:"dance",
                   levelup:"dance", sleeping:"breathe", surprised:"pop", cheering:"bounce", reward:"sparkle"};

/* 유닛(학습 단원): 공식 번호 범위 + 테마색 */
var UNITS = [
  {id:1,  name:"평면도형의 넓이",     from:1,  to:8,   c:"#2FBF9B", d:"#1F9C7D", zone:"중1"},
  {id:2,  name:"비율과 농도·밀도",    from:9,  to:11,  c:"#1CB0F6", d:"#1899D6", zone:"중1"},
  {id:3,  name:"다각형과 원",         from:12, to:17,  c:"#FF9600", d:"#D97E00", zone:"중1"},
  {id:4,  name:"입체도형",            from:18, to:28,  c:"#CE82FF", d:"#A560DB", zone:"중1"},
  {id:5,  name:"일차함수와 피타고라스", from:29, to:32,  c:"#FF6B6B", d:"#D94F4F", zone:"중2"},
  {id:6,  name:"제곱근과 식의 계산",  from:33, to:42,  c:"#2FBF9B", d:"#1F9C7D", zone:"중3"},
  {id:7,  name:"삼각비와 원",         from:43, to:48,  c:"#1CB0F6", d:"#1899D6", zone:"중3"},
  {id:8,  name:"도형 공식 응용",      from:49, to:64,  c:"#FF9600", d:"#D97E00", zone:"중3"},
  {id:9,  name:"식과 좌표 (고등 선행)", from:65, to:77,  c:"#CE82FF", d:"#A560DB", zone:"고등"},
  {id:10, name:"집합과 부등식",       from:78, to:82,  c:"#FF6B6B", d:"#D94F4F", zone:"고등"},
  {id:11, name:"경우의 수와 로그",    from:83, to:89,  c:"#2FBF9B", d:"#1F9C7D", zone:"고등"},
  {id:12, name:"삼각함수와 수열",     from:90, to:100, c:"#1CB0F6", d:"#1899D6", zone:"고등"}
];
function unitOf(n){ for(var i=0;i<UNITS.length;i++) if(n>=UNITS[i].from && n<=UNITS[i].to) return UNITS[i]; return UNITS[0]; }

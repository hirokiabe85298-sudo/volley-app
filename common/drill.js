/* 採用試験ドリル 共通の本体（各ドリルは window.CFG で設定する） */
{
const MARKUP="<header class=\"top\" id=\"top\"><div class=\"wrap\">\n  <h1><span id=\"appName\"></span><small id=\"appSub\"></small></h1>\n  <span class=\"hdr-r\"><span class=\"streak\" id=\"streak\"></span><a class=\"chg hide\" id=\"chgLink\" href=\"../#select\">受験先を変える</a></span>\n</div>\n<div class=\"wrap\"><nav class=\"tabs\" role=\"tablist\">\n  <button class=\"tab\" role=\"tab\" data-v=\"today\" type=\"button\">今日</button>\n  <button class=\"tab\" role=\"tab\" data-v=\"fields\" type=\"button\">分野</button>\n  <button class=\"tab\" role=\"tab\" data-v=\"prep\" type=\"button\">対策</button>\n  <button class=\"tab\" role=\"tab\" data-v=\"log\" type=\"button\">記録</button>\n  <button class=\"tab\" role=\"tab\" data-v=\"set\" type=\"button\">設定</button>\n</nav></div></header>\n\n<main id=\"today\" class=\"wrap\">\n  <section class=\"cd\">\n    <div><p class=\"note\" style=\"margin:0\" id=\"cdLabel\">試験まで</p><h2 id=\"cdTitle\">1年間の学習計画</h2></div>\n    <div class=\"big\" id=\"cdBig\"></div>\n  </section>\n  <div id=\"regionAsk\" class=\"card hide\" style=\"margin-bottom:12px\">\n    <p style=\"margin:0\"><b>受験先を選んでください</b>（あとから設定画面で変えられます）</p>\n    <div class=\"row\" id=\"regAskBtns\"></div>\n  </div>\n  <div id=\"noExam\" class=\"card hide\">\n    <p style=\"margin:0\">受験する試験の第1次試験日を入れると、試験日までの学習計画が表示されます。</p>\n    <div class=\"setexam\"><input type=\"date\" id=\"examIn1\" aria-label=\"試験日\"><button class=\"btn pri\" type=\"button\" id=\"examSave1\">決定</button></div>\n    <p class=\"note\" id=\"examNote\"></p>\n  </div>\n  <div id=\"roadWrap\" class=\"hide\">\n    <div class=\"road\" id=\"road\"></div>\n    <div class=\"phase card\" id=\"phase\"></div>\n  </div>\n  <div class=\"goal card\">\n    <p><b>今日の目標</b>　<span id=\"goalTxt\"></span></p>\n    <div class=\"goalbar\"><i id=\"goalBar\"></i></div>\n    <p class=\"note\" id=\"goalSub\"></p>\n    <button class=\"btn pri\" type=\"button\" id=\"goDaily\">今日のセットを始める</button>\n  </div>\n  <div class=\"mini\">\n    <button class=\"mode\" id=\"mCalc\" type=\"button\"><b>計算トレーニング</b><span id=\"calcSub\">数的推理・数学を10問。数字が毎回変わるので何度でも解ける</span></button>\n    <button class=\"mode\" id=\"mWeak\" type=\"button\"><b>苦手を復習</b><span id=\"weakSub\">まちがえた問題だけを解き直す</span></button>\n    <button class=\"mode\" id=\"mMock\" type=\"button\"><b id=\"mockLbl\"></b><span id=\"mockSub\"></span></button>\n    <button class=\"mode\" id=\"mMini\" type=\"button\"><b id=\"miniLbl\"></b><span id=\"miniSub\"></span></button>\n  </div>\n  <p class=\"note\" style=\"margin:28px 0 40px\" id=\"footNote\"></p>\n</main>\n\n<main id=\"fields\" class=\"wrap hide\">\n  <h2 class=\"sec\">分野別に練習する</h2>\n  <p class=\"note\" style=\"margin:0\" id=\"fieldNote\"></p>\n  <div class=\"legend\"><span><i style=\"background:var(--mk)\"></i>正解済み</span><span><i style=\"background:var(--mk3)\"></i>解いたが要復習</span><span>右の数字は正答率</span></div>\n  <div id=\"fieldList\" style=\"margin-bottom:40px\"></div>\n</main>\n\n<main id=\"prep\" class=\"wrap hide\">\n  <div class=\"seg\" id=\"prepSeg\"></div>\n  <section id=\"pEssay\">\n    <div id=\"essPick\">\n      <h2 class=\"sec\">作文・論文の練習</h2>\n      <p class=\"note\" style=\"margin:0\" id=\"essNote\"></p>\n      <div class=\"row\" style=\"align-items:center\"><label>制限時間 <input class=\"inp\" type=\"number\" id=\"essMin\" min=\"10\" max=\"180\" step=\"5\"> 分</label><label>目標 <input class=\"inp\" type=\"number\" id=\"essChars\" min=\"200\" max=\"2000\" step=\"50\"> 字</label></div>\n      <div class=\"row\"><button class=\"btn pri\" type=\"button\" id=\"essRandom\">ランダムに課題を選ぶ</button></div>\n      <div id=\"essList\"></div>\n      <h3 class=\"sec\">これまでに書いた作文</h3>\n      <div class=\"past\" id=\"essPast\"></div>\n    </div>\n    <div id=\"essWrite\" class=\"hide\">\n      <p class=\"note\" style=\"margin:16px 0 0\">課題</p>\n      <p class=\"ptxt\" id=\"essPrompt\"></p>\n      <div class=\"ess-meta\"><span class=\"timer\" id=\"essTimer\"></span><span class=\"cnt\" id=\"essCnt\"></span></div>\n      <div class=\"goalbar\"><i id=\"essBar\"></i></div>\n      <textarea class=\"ess\" id=\"essText\" aria-label=\"作文\"></textarea>\n      <div class=\"row\"><button class=\"btn pri\" type=\"button\" id=\"essDone\">書き終えた</button><button class=\"btn\" type=\"button\" id=\"essCancel\">やめる（下書きは保存）</button></div>\n    </div>\n    <div id=\"essCheck\" class=\"hide\">\n      <h2 class=\"sec\">書き終えたら自己チェック</h2>\n      <p id=\"essSum\"></p>\n      <div class=\"chk\" id=\"essChk\"></div>\n      <div class=\"row\"><button class=\"btn pri\" type=\"button\" id=\"essSave\">保存する</button><button class=\"btn\" type=\"button\" id=\"essCopy\">本文をコピー</button></div>\n      <p class=\"msg\" id=\"essMsg\" role=\"status\"></p>\n    </div>\n  </section>\n  <section id=\"pInt\" class=\"hide\">\n    <h2 class=\"sec\">面接の練習</h2>\n    <p class=\"note\" style=\"margin:0\">質問ごとに答えのメモを残せます。「本番練習」では、30秒考えてから1分で答える練習をします。</p>\n    <div class=\"row\"><button class=\"btn pri\" type=\"button\" id=\"intGo\">本番練習（ランダムに1問）</button></div>\n    <div id=\"intPr\" class=\"ipr card hide\"><p class=\"note\" id=\"intStage\"></p><p class=\"ptxt\" id=\"intQ\"></p><div class=\"big\" id=\"intT\"></div><div class=\"row\" style=\"justify-content:center\"><button class=\"btn\" type=\"button\" id=\"intNext\">次の質問</button><button class=\"btn\" type=\"button\" id=\"intStop\">終わる</button></div></div>\n    <div id=\"intList\" style=\"margin-bottom:40px\"></div>\n  </section>\n  <section id=\"pFit\" class=\"hide\">\n    <h2 class=\"sec\">体力の記録</h2>\n    <p class=\"note\" style=\"margin:0\" id=\"fitNote\"></p>\n    <div id=\"fitList\"></div>\n    <div class=\"row\"><button class=\"btn pri\" type=\"button\" id=\"fitSave\">今日の記録を保存</button></div>\n    <p class=\"msg\" id=\"fitMsg\" role=\"status\"></p>\n    <h3 class=\"sec\">これまでの記録</h3>\n    <div id=\"fitHist\" style=\"margin-bottom:40px\"></div>\n  </section>\n</main>\n\n<main id=\"log\" class=\"wrap hide\">\n  <div class=\"stats\">\n    <div><b id=\"lStreak\">0日</b><span>連続学習</span></div>\n    <div><b id=\"lTotal\">0</b><span>これまでに解いた数</span></div>\n    <div><b id=\"lDays\">0日</b><span>学習した日</span></div>\n  </div>\n  <h3 class=\"sec\">学習カレンダー（最近18週）</h3>\n  <div class=\"heat\" id=\"heat\"></div>\n  <div class=\"legend\"><span><i style=\"background:var(--mk2)\"></i>0問</span><span><i style=\"background:var(--mk3)\"></i>目標の半分まで</span><span><i style=\"background:var(--mk)\"></i>目標達成</span><span><i style=\"background:var(--pen)\"></i>目標の2倍以上</span></div>\n  <h3 class=\"sec\">模擬テストの記録</h3>\n  <div class=\"mocks\" id=\"mocks\"></div>\n</main>\n\n<main id=\"set\" class=\"wrap hide\">\n  <div id=\"regSet\"><h2 class=\"sec\">受験先</h2>\n  <div class=\"row\" id=\"regChips\"></div></div>\n  <div id=\"subSet\"><h2 class=\"sec\">専門試験の教科</h2>\n  <div class=\"row\" id=\"subChips\"></div></div>\n  <h2 class=\"sec\">試験日</h2>\n  <div class=\"setexam\"><input type=\"date\" id=\"examIn2\" aria-label=\"試験日\"><button class=\"btn\" type=\"button\" id=\"examSave2\">保存</button><button class=\"btn\" type=\"button\" id=\"examClear\">未定にする</button></div>\n  <h2 class=\"sec\">1日の目標問題数</h2>\n  <div class=\"row\" id=\"goalChips\"></div>\n  <h2 class=\"sec\">機種変更・データの引き継ぎ</h2>\n  <p class=\"note\" style=\"margin:0\">学習記録はこの端末のブラウザにだけ保存されます。スマホを替えるときや、ブラウザのデータを消す前に、引き継ぎコードをコピーしてメモなどに保存しておこう。</p>\n  <div class=\"row\"><button class=\"btn pri\" type=\"button\" id=\"bkMake\">引き継ぎコードを作る</button></div>\n  <textarea id=\"bkText\" placeholder=\"ここに引き継ぎコードが表示されます。復元するときは、保存しておいたコードをここに貼り付けてください。\" aria-label=\"引き継ぎコード\"></textarea>\n  <div class=\"row\"><button class=\"btn\" type=\"button\" id=\"bkCopy\">コピー</button><button class=\"btn\" type=\"button\" id=\"bkLoad\">このコードから復元</button></div>\n  <p class=\"msg\" id=\"bkMsg\" role=\"status\"></p>\n  <h2 class=\"sec\">記録のリセット</h2>\n  <div class=\"row\"><button class=\"btn\" type=\"button\" id=\"resetBtn\">すべての記録を消す</button></div>\n  <div id=\"resetAsk\" class=\"hide card\" style=\"margin-bottom:12px\"><p style=\"margin:0 0 10px\">本当にすべての学習記録を消しますか？元に戻せません。</p><button class=\"btn pri\" type=\"button\" id=\"resetYes\">消す</button> <button class=\"btn\" type=\"button\" id=\"resetNo\">やめる</button></div>\n  <div style=\"height:40px\"></div>\n</main>\n\n<main id=\"quiz\" class=\"wrap hide\">\n  <div class=\"qhead\"><span class=\"tag\" id=\"qField\"></span><span id=\"qCount\"></span><span class=\"timer hide\" id=\"qTimer\"></span></div>\n  <div class=\"prog\"><i id=\"qProg\"></i></div>\n  <div id=\"mNav\" class=\"hide\">\n    <p class=\"pace\" id=\"qPace\"></p>\n    <div class=\"mbar\"><button class=\"btn\" type=\"button\" id=\"listBtn\" aria-expanded=\"false\">問題一覧</button><button class=\"btn\" type=\"button\" id=\"flagBtn\" aria-pressed=\"false\">見直しマーク</button><button class=\"btn\" type=\"button\" id=\"endBtn\">解答を終了する</button></div>\n    <div class=\"qgrid hide\" id=\"qGrid\"></div>\n    <div class=\"endask card hide\" id=\"endAsk\"><p id=\"endTxt\"></p><div class=\"row\"><button class=\"btn pri\" type=\"button\" id=\"endYes\">終了して採点する</button><button class=\"btn\" type=\"button\" id=\"endNo\">解答を続ける</button></div></div>\n  </div>\n  <article class=\"qcard\">\n    <div class=\"qno\" id=\"qNo\"></div>\n    <p class=\"qtext\" id=\"qText\"></p>\n    <div id=\"qExtra\"></div>\n    <div class=\"ch\" id=\"qCh\"></div>\n    <div class=\"fb hide\" id=\"qFb\" role=\"status\"></div>\n  </article>\n  <div class=\"qnav\">\n    <button class=\"btn\" type=\"button\" id=\"quitBtn\">中断する</button>\n    <button class=\"btn hide\" type=\"button\" id=\"prevBtn\">前の問題</button>\n    <button class=\"btn pri\" type=\"button\" id=\"nextBtn\" disabled>次の問題へ</button>\n  </div>\n</main>\n\n<main id=\"result\" class=\"wrap hide\">\n  <section class=\"res\">\n    <h2 id=\"rTitle\">結果</h2>\n    <div class=\"score\"><b id=\"rScore\"></b><span id=\"rSub\"></span></div>\n    <p class=\"rmsg\" id=\"rMsg\"></p>\n    <div class=\"rbtns\">\n      <button class=\"btn pri\" type=\"button\" id=\"rRetry\">まちがえた問題をもう一度</button>\n      <button class=\"btn\" type=\"button\" id=\"rHome\">ホームへ戻る</button>\n    </div>\n    <h3>ふり返り（タップで解説）</h3>\n    <ul class=\"rl\" id=\"rList\"></ul>\n  </section>\n</main>\n\n";
/* ---------- 設定と問題の準備 ---------- */
const CFG=window.CFG;
const NOWM=(d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'))(new Date());
/* m:'YYYY-MM' は公開月（その月から出題）、x:'YYYY-MM' は期限（その月まで出題。時事問題用） */
const ALLQ=CFG.pool().filter(q=>(!q.m||q.m<=NOWM)&&(!q.x||q.x>=NOWM));
const G_ALL=CFG.groups.slice();
if(ALLQ.some(q=>q.f==='時事')&&!G_ALL.some(g=>g.f.includes('時事')))G_ALL.splice(1,0,{n:'時事（期限つき・毎月入れ替え）',f:['時事']});
const REG=CFG.regions||null;
let Q=ALLQ,G=G_ALL,NEWQ=0;
function applySub(){G=G_ALL.filter(g=>!g.sub||g.sub===D.C.sub);const fs=G.flatMap(g=>g.f);Q=ALLQ.filter(q=>fs.includes(q.f));NEWQ=Q.filter(q=>q.m===NOWM).length}
const K=q=>q.f+'|'+q.q.slice(0,18)+(q.p?q.p.slice(0,10):'')+q.o[0].slice(0,8);
const NUM=['１','２','３','４','５'];
const INT=[1,2,4,7,15,30];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ds=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today=()=>ds(new Date());
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ds(d)};
const diffD=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[ri(0,a.length-1)];
const fm=n=>Number(n).toLocaleString('ja-JP',{maximumFractionDigits:4});

/* ---------- 保存データ ---------- */
const KEY=CFG.key;
const CDEF=Object.assign({exam:'',goal:10,region:'',sub:CFG.defaultSub||''},CFG.cdef||{});
const blank=()=>({S:{},L:{},M:[],C:Object.assign({},CDEF),G:{},E:[],ED:null,I:{},F:[]});
let D=blank();
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.S)D=Object.assign(D,v);
  else if(CFG.legacyKey){const o=JSON.parse(localStorage.getItem(CFG.legacyKey)||'null');if(o){for(const k in o){const r=o[k];D.S[k]={c:r.c||0,w:r.w||0,l:r.l,b:r.l===1?1:0,d:today()}}}}}catch(e){}
D.C=Object.assign({},CDEF,D.C||{});
for(const k of ['E','F'])if(!Array.isArray(D[k]))D[k]=[];
if(!D.I||typeof D.I!=='object')D.I={};
applySub();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
save();

/* ---------- 自動生成の問題 ---------- */
function near(ans,step,min){const out=[];let k=1;const offs=[];while(offs.length<12){offs.push(k,-k);k++}
  for(const o of shuf(offs.slice(0,8)).concat(offs.slice(8))){const v=+(ans+o*step).toFixed(4);if((min===undefined||v>=min)&&v!==ans&&!out.includes(v))out.push(v);if(out.length===4)break}return out}
const C3=n=>n*(n-1)*(n-2)/6;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const frac=(a,b)=>{const g=gcd(a,b);return b/g===1?String(a/g):(a/g)+'/'+(b/g)};
const num=(f,g,gn,q,ans,ds,unit,e)=>({f,g,gn,q,o:[ans].concat(ds).map(v=>typeof v==='number'?fm(v)+unit:v),e,gen:1});
/* 立方体の展開図：6マスの形をランダムに作り、実際に組み立てて向かい合う面を求める */
const V=(a,k)=>a.map(x=>x*k),VEQ=(a,b)=>a.every((x,i)=>x===b[i]);
function foldNet(cells){
  const key=c=>c[0]+','+c[1],idx=new Map(cells.map((c,i)=>[key(c),i]));
  const fr=new Array(cells.length).fill(null);fr[0]={n:[0,0,-1],e:[1,0,0],s:[0,1,0]};const qu=[0];
  while(qu.length){const i=qu.shift(),[x,y]=cells[i],f=fr[i];
    for(const [dx,dy,mk] of [[1,0,f=>({n:f.e,e:V(f.n,-1),s:f.s})],[-1,0,f=>({n:V(f.e,-1),e:f.n,s:f.s})],[0,1,f=>({n:f.s,e:f.e,s:V(f.n,-1)})],[0,-1,f=>({n:V(f.s,-1),e:f.e,s:f.n})]]){
      const j=idx.get(key([x+dx,y+dy]));if(j!==undefined&&!fr[j]){fr[j]=mk(f);qu.push(j)}}}
  if(fr.some(f=>!f))return null;
  const ns=fr.map(f=>f.n);for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(VEQ(ns[i],ns[j]))return null;
  return ns.map((n,i)=>ns.findIndex(m=>VEQ(m,V(n,-1))));
}
function randNet(){for(;;){const cells=[[0,0]],has=new Set(['0,0']);
  while(cells.length<6){const [x,y]=pick(cells),[dx,dy]=pick([[1,0],[-1,0],[0,1],[0,-1]]),k=(x+dx)+','+(y+dy);if(!has.has(k)){has.add(k);cells.push([x+dx,y+dy])}}
  const opp=foldNet(cells);if(opp)return {cells,opp}}}
function netSvg(cells,labels){const mx=Math.min(...cells.map(c=>c[0])),my=Math.min(...cells.map(c=>c[1])),W=Math.max(...cells.map(c=>c[0]))-mx+1,H=Math.max(...cells.map(c=>c[1]))-my+1,S=56;
  return '<svg viewBox="-4 -4 '+(W*S+8)+' '+(H*S+8)+'" role="img" aria-label="立方体の展開図">'+cells.map((c,i)=>{const x=(c[0]-mx)*S,y=(c[1]-my)*S;return '<rect x="'+x+'" y="'+y+'" width="'+S+'" height="'+S+'" fill="none" stroke="currentColor" stroke-width="2"/><text x="'+(x+S/2)+'" y="'+(y+S/2+9)+'" text-anchor="middle" font-size="26" font-weight="700" fill="currentColor">'+labels[i]+'</text>'}).join('')+'</svg>'}
const GEN={
 sonneki(){for(;;){const c=pick([400,500,600,800,1000,1200,1500,2000,2500]),m=pick([20,25,30,40,50]),d=pick([10,20,25]);const k=(100+m)*(100-d)/10000,p=+(c*k-c).toFixed(4);if(p>0&&Number.isInteger(p)&&Number.isInteger(c*(100+m)/100))return num('数的推理','sonneki','損益算','ある商品に原価の'+m+'％増しの定価をつけ、定価の'+d+'％引きで売ったところ、利益は'+fm(p)+'円だった。この商品の原価はいくらか。',c,near(c,100,100),'円','原価をx円とすると、売値は x×'+fm((100+m)/100)+'×'+fm((100-d)/100)+'＝'+fm(k)+'x。利益は '+fm(+(k-1).toFixed(4))+'x＝'+fm(p)+' なので、x＝'+fm(c)+'円。')}},
 noudo(){for(;;){const W=pick([100,200,300,400,500,600]),a=pick([4,5,6,8,10,12,15,20]),b=ri(2,a-1);const s=W*a/100,T=s*100/b;if(Number.isInteger(s)&&Number.isInteger(T)&&T>W){const x=T-W,st=x>=200?50:x>=60?20:10;return num('数的推理','noudo','濃度算','濃度'+a+'％の食塩水'+W+'gに水を加えて、濃度'+b+'％にしたい。水を何g加えればよいか。',x,near(x,st,st),'g','食塩の量は '+W+'×'+(a/100)+'＝'+fm(s)+'g。'+b+'％にするには全体が '+fm(s)+'÷'+(b/100)+'＝'+fm(T)+'g 必要なので、加える水は '+fm(T)+'−'+W+'＝'+fm(x)+'g。')}}},
 shigoto(){const [a,b]=pick([[6,12],[10,15],[12,24],[20,30],[3,6],[4,12],[6,30],[10,40],[15,30],[18,36],[12,36],[21,28],[12,4],[15,10],[20,5]]);const t=a*b/(a+b),L=a*b/gcd(a,b);return num('数的推理','shigoto','仕事算','ある仕事を、Aが1人ですると'+a+'日、Bが1人ですると'+b+'日かかる。この仕事を2人ですると何日で終わるか。',t,near(t,1,1),'日','仕事全体を'+L+'（'+a+'と'+b+'の最小公倍数）とすると、Aは1日に'+(L/a)+'、Bは1日に'+(L/b)+'進める。2人で1日に'+(L/a+L/b)+'なので、'+L+'÷'+(L/a+L/b)+'＝'+t+'日。')},
 hayasa(){for(;;){const v1=pick([3,4,5,6]),v2=pick([10,12,15,20]),d=pick([1,1.5,2,2.5,3,4,5,6]);const m=d*60*(v2-v1)/(v1*v2);if(Math.abs(m-Math.round(m))<1e-9&&m>0)return num('数的推理','hayasa','速さ','家から駅まで時速'+v1+'kmで歩くと、時速'+v2+'kmの自転車で行くより'+Math.round(m)+'分多くかかる。家から駅までの距離は何kmか。',d,near(d,0.5,0.5),'km','距離をd kmとする。'+Math.round(m)+'分＝'+Math.round(m)+'/60時間なので、d/'+v1+'−d/'+v2+'＝'+Math.round(m)+'/60。これを解いて d＝'+fm(d)+'km。')}},
 dice(){const s=ri(3,11),c=6-Math.abs(s-7),ans=frac(c,36);const pool=[...new Set([1,2,3,4,5,6].filter(k=>k!==c).map(k=>frac(k,36)).concat(['1/9','1/12','1/18','5/36','1/4']))].filter(x=>x!==ans);const pr=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(a+b===s)pr.push('('+a+','+b+')');return num('数的推理','dice','確率','2個のサイコロを同時に投げるとき、出た目の和が'+s+'になる確率はいくらか。',ans,shuf(pool).slice(0,4),'','目の出方は全部で36通り。和が'+s+'になるのは '+pr.join('')+' の'+c+'通り。'+c+'/36＝'+ans+'。')},
 kumi(){const b=ri(3,6),g=ri(2,5),n=b+g,ans=C3(n)-C3(b)-C3(g);return num('数的推理','kumi','場合の数','男子'+b+'人、女子'+g+'人の中から3人を選ぶとき、男女が少なくとも1人ずつ含まれる選び方は何通りか。',ans,near(ans,ri(2,4),1),'通り',n+'人から3人を選ぶのは'+C3(n)+'通り。そこから男子だけ（'+C3(b)+'通り）と女子だけ（'+C3(g)+'通り）を引いて、'+ans+'通り。')},
 nenrei(){const [k,m,f]=pick([[3,2,c=>c],[4,3,c=>c/2],[4,2,c=>2*c],[5,3,c=>c]]);let c;do{c=ri(5,14)}while(!Number.isInteger(f(c))||k*c>60);const t=f(c),p=k*c;return num('数的推理','nenrei','年齢算','現在、親の年齢は子の年齢の'+k+'倍である。'+t+'年後には、親の年齢は子の年齢の'+m+'倍になる。現在の親の年齢はいくつか。',p,near(p,k,k),'歳','子をc歳とすると親は'+k+'c歳。'+t+'年後は '+k+'c＋'+t+'＝'+m+'(c＋'+t+') なので c＝'+c+'。親は'+p+'歳。')},
 tsuru(){const N=ri(10,30),x=ri(2,N-2),L=2*N+2*x;return num('数的推理','tsuru','つるかめ算','ツルとカメが合わせて'+N+'匹いて、足の数の合計は'+L+'本である。カメは何匹いるか。',x,near(x,1,1),'匹','全部ツルだとすると足は'+(2*N)+'本。実際との差 '+L+'−'+(2*N)+'＝'+(L-2*N)+'本は、カメ1匹につき2本ずつ多い分なので、'+(L-2*N)+'÷2＝'+x+'匹。')},
 suretsu(){const a=ri(1,9),d=ri(1,5),s=ri(1,3);const t=[a];for(let i=0;i<5;i++)t.push(t[i]+d+s*i);const ans=t[5];return num('数的推理','suretsu','数列','次の数列の空欄に入る数はどれか。\n'+t.slice(0,5).join('，')+'，（　　）',ans,near(ans,s,1),'','となりどうしの差は '+[0,1,2,3].map(i=>d+s*i).join('，')+' と'+s+'ずつ増えている。次の差は'+(d+s*4)+'なので、'+t[4]+'＋'+(d+s*4)+'＝'+ans+'。')},
 heikin(){for(;;){const n=ri(3,5),m=ri(55,75),k=ri(2,5),x=m+k*(n+1);if(x<=100)return num('数的推理','heikin','平均','これまでに受けた'+n+'回のテストの平均点は'+m+'点である。次のテストで何点をとれば、'+(n+1)+'回の平均点が'+(m+k)+'点になるか。',x,shuf([-2,-4,-6,-8,2,4,6].map(o=>x+o)).filter(v=>v<=100).slice(0,4),'点',(n+1)+'回の合計は '+(m+k)+'×'+(n+1)+'＝'+((m+k)*(n+1))+'点、これまでの合計は '+m+'×'+n+'＝'+(m*n)+'点。差の'+x+'点が必要。')}},
 baisu(){const N=pick([100,120,150,200]),[a,b]=pick([[2,3],[3,4],[3,5],[2,5],[4,5],[2,7],[3,7]]);const A=Math.floor(N/a),B=Math.floor(N/b),AB=Math.floor(N/(a*b)),ans=N-A-B+AB;return num('数的推理','baisu','倍数','1から'+N+'までの整数のうち、'+a+'でも'+b+'でも割り切れないものはいくつあるか。',ans,near(ans,ri(1,3),1),'個',a+'の倍数は'+A+'個、'+b+'の倍数は'+B+'個、両方（'+(a*b)+'の倍数）は'+AB+'個。'+a+'または'+b+'で割り切れるのは '+A+'＋'+B+'−'+AB+'＝'+(A+B-AB)+'個なので、'+N+'−'+(A+B-AB)+'＝'+ans+'個。')},
 zougen(){for(;;){const a=pick([10,20,25,30,50]),b=pick([10,20,25,40]);const v=+(100*(100+a)*(100-b)/10000).toFixed(4);if(Number.isInteger(v)){const naive=100+a-b;let ds=near(v,ri(2,4),1);if(naive!==v&&!ds.includes(naive))ds=[naive].concat(ds).slice(0,4);return num('資料解釈','zougen','増減率','ある品目の生産量は、昨年に前年比'+a+'％増加し、今年は前年比'+b+'％減少した。2年前の生産量を100とすると、今年の生産量はいくらか。',v,ds,'','昨年は 100×'+fm((100+a)/100)+'＝'+(100+a)+'、今年は '+(100+a)+'×'+fm((100-b)/100)+'＝'+v+'。「'+a+'％増えて'+b+'％減ったから'+(a-b>=0?'＋':'')+(a-b)+'％」とはならない点に注意。')}}},
 renritsu(){let x,y;do{x=ri(1,9);y=ri(1,9)}while(x===y);const a=ri(2,4),b=ri(1,3),p=a*x+b*y,q=x-y;return num('数学','renritsu','連立方程式','連立方程式 '+a+'x＋'+b+'y＝'+p+'、x−y＝'+(q<0?'−'+(-q):q)+' の解のうち、xの値はどれか。',x,near(x,1),'','2つめの式から y＝x'+(q<0?'＋'+(-q):'−'+q)+'。これを1つめの式に代入すると '+a+'x＋'+b+'(x'+(q<0?'＋'+(-q):'−'+q)+')＝'+p+'、'+(a+b)+'x＝'+(p+b*q)+' より x＝'+x+'（y＝'+y+'）。')},
 niji(){let r1,r2;do{r1=ri(-6,6);r2=ri(-6,6)}while(r1===r2||!r1||!r2);const s=r1+r2,p=r1*r2,hi=Math.max(r1,r2);const t=(v,x)=>v===0?'':(v>0?'＋':'−')+(Math.abs(v)===1&&x?'':Math.abs(v))+x;const eq='x²'+t(-s,'x')+t(p,'')+'＝0';return num('数学','niji','2次方程式','2次方程式 '+eq+' の2つの解のうち、大きいほうはどれか。',hi,near(hi,1),'','左辺を因数分解すると (x'+(r1>0?'−'+r1:'＋'+(-r1))+')(x'+(r2>0?'−'+r2:'＋'+(-r2))+')＝0。解は x＝'+r1+'，'+r2+' なので、大きいほうは'+hi+'。')},
 tenkai(){const {cells,opp}=randNet(),L=shuf(['A','B','C','D','E','F']),t=ri(0,5),a=L[opp[t]];
   const pairs=[],seen=new Set();for(let i=0;i<6;i++)if(!seen.has(i)){seen.add(i);seen.add(opp[i]);pairs.push('（'+L[i]+'と'+L[opp[i]]+'）')}
   const q={f:'空間概念',g:'tenkai',gn:'展開図',q:'次の図は立方体の展開図である。これを組み立てたとき、'+L[t]+'の面と向かい合う面はどれか。',svg:netSvg(cells,L),o:[a].concat(L.filter(x=>x!==a&&x!==L[t])),e:'組み立てると、向かい合う面の組は'+pairs.join('')+'になる。展開図では、一直線上で1つおきに並ぶ2つの面が向かい合う。折り曲げたときに重なる位置を1面ずつたどって確かめよう。',gen:1};return q}
};
const GKEYS=Object.keys(GEN);
const GBY={};for(const k of GKEYS)(GBY[GEN[k]().f]=GBY[GEN[k]().f]||[]).push(k);
const gkeys=()=>{const fs=G.flatMap(g=>g.f);return GKEYS.filter(k=>fs.includes(GEN[k]().f))};
const gen=k=>GEN[k||pick(gkeys())]();

/* ---------- 記録 ---------- */
function record(it){
  const t=today(),ok=it.pick===0;
  D.L[t]=(D.L[t]||0)+1;
  if(it.q.gen){const r=D.G[it.q.g]||{c:0,w:0};ok?r.c++:r.w++;D.G[it.q.g]=r}
  else{const k=K(it.q),r=D.S[k]||{c:0,w:0,l:null,b:0,d:''};
    if(ok){r.c++;r.l=1;r.b=Math.min((r.b||0)+1,5);r.d=addD(t,INT[r.b])}else{r.w++;r.l=0;r.b=0;r.d=addD(t,1)}
    D.S[k]=r}
  save();
}
const due=()=>{const t=today();return Q.filter(q=>{const r=D.S[K(q)];return r&&r.d&&r.d<=t}).sort((a,b)=>(D.S[K(a)].b-D.S[K(b)].b)||Math.random()-.5)};
const weak=()=>Q.filter(q=>(D.S[K(q)]||{}).l===0);
const unseen=()=>Q.filter(q=>!D.S[K(q)]);
function streak(){let s=0,d=today();if(!D.L[d])d=addD(d,-1);while(D.L[d]){s++;d=addD(d,-1)}return s}
function fieldStat(f){const qs=Q.filter(q=>q.f===f);let c=0,t=0,ok=0,ng=0;for(const q of qs){const r=D.S[K(q)];if(r){c+=r.c;t+=r.c+r.w;r.l===1?ok++:ng++}}
  for(const k of (GBY[f]||[])){const r=D.G[k];if(r){c+=r.c;t+=r.c+r.w}}
  return {n:qs.length,ok,ng,acc:t?c/t:null}}
function focusField(){let best=null,bs=9;for(const g of G)for(const f of g.f){const s=fieldStat(f);if(!s.n&&!GBY[f])continue;const sc=(s.n?(s.ok+s.ng)/s.n:1)*.6+(s.acc===null?0:s.acc)*.4+((f.length*7+pd(today()).getDate())%5)*.01;if(sc<bs){bs=sc;best=f}}return best}

/* ---------- 年間計画 ---------- */
const PH=[{n:'基礎期',a:365,b:181,w:40,t:'全分野をひと通り解いて、解説で知識を固める時期。毎日のセットに加えて、計算トレーニングで数的推理に慣れよう。'},
{n:'実力養成期',a:180,b:91,w:25,t:'苦手分野をつぶす時期。復習の問題を最優先で解き、どの分野も正答率60％以上を目指そう。作文の練習も月に2本を目安に始めよう。'},
{n:'実戦期',a:90,b:22,w:22,t:'本番の形式に慣れる時期。週に1回は模擬テストを解き、時間配分を意識しよう。面接の答えも準備しよう。'},
{n:'直前期',a:21,b:0,w:13,t:'新しいことより総仕上げ。苦手復習と模擬テストで、まちがえた問題をゼロにしよう。'}];
const phaseIdx=L=>L>180?0:L>90?1:L>21?2:3;

/* ---------- 画面 ---------- */
document.body.insertAdjacentHTML('afterbegin',MARKUP);
document.title=CFG.title;
$('appName').textContent=CFG.name;
if(CFG.choice){$('chgLink').classList.remove('hide');try{localStorage.setItem('drill-choice',CFG.id)}catch(e){}}
const MK=Object.keys(CFG.mocks);
$('mockLbl').textContent=CFG.mocks[MK[0]].label;
if(MK[1])$('miniLbl').textContent=CFG.mocks[MK[1]].label;else $('mMini').classList.add('hide');
$('fieldNote').textContent=CFG.fieldNote||'分野をタップすると10問出題します。数的推理・資料解釈・数学などは自動生成の問題もまざります。';
if(CFG.calcSub)$('calcSub').textContent=CFG.calcSub;
$('regSet').classList.toggle('hide',!REG);$('subSet').classList.toggle('hide',!CFG.subs);
if(REG)$('regAskBtns').innerHTML=Object.entries(REG).map(([k,v])=>'<button class="btn pri" type="button" data-r="'+k+'">'+esc(v.name)+'</button>').join('');

let ses=null,tick=null,view='today';
const VIEWS=['today','fields','prep','log','set','quiz','result'];
function go(v){view=v;for(const id of VIEWS)$(id).classList.toggle('hide',id!==v);
  $('top').classList.toggle('quizmode',v==='quiz'||v==='result');
  for(const b of document.querySelectorAll('.tab'))b.setAttribute('aria-selected',b.dataset.v===v);
  ({today:rToday,fields:rFields,prep:rPrep,log:rLog,set:rSet})[v]?.();
  $('streak').textContent=streak()?'連続'+streak()+'日':'';
  scrollTo(0,0)}

function rToday(){
  const t=today(),ex=D.C.exam;
  $('noExam').classList.toggle('hide',!!ex);$('roadWrap').classList.toggle('hide',!ex);
  if(ex){const L=diffD(t,ex);
    if(L<0){$('cdLabel').textContent='試験日を過ぎました';$('cdTitle').textContent='おつかれさまでした';$('cdBig').innerHTML='';$('roadWrap').classList.add('hide')}
    else{const pi=phaseIdx(L);$('cdLabel').textContent='試験まで（'+ex.replace(/-/g,'/')+'）';$('cdTitle').textContent='いまは「'+PH[pi].n+'」';$('cdBig').innerHTML=L===0?'今日<small>が本番</small>':L+'<small>日</small>';
      $('road').innerHTML=PH.map((p,i)=>'<div style="flex:'+p.w+'" class="'+(i===pi?'on':i<pi?'done':'')+'">'+p.n+'</div>').join('')+'<span class="pin" id="pin"></span>';
      let x=0;for(let i=0;i<pi;i++)x+=PH[i].w;const p=PH[pi];x+=p.w*Math.max(0,Math.min(1,(p.a-L)/(p.a-p.b||1)));
      $('pin').style.left='calc('+x+'% - 1px)';
      const fc=focusField();
      $('phase').innerHTML='<b>'+PH[pi].n+'でやること</b><p style="margin:4px 0 0">'+PH[pi].t+'</p>'+(fc?'<p class="note" style="margin:8px 0 0">今日の重点分野：<b>'+esc(fc)+'</b>（正答率や進み具合から自動で選んでいます）</p>':'')}}
  else{$('cdLabel').textContent='まずは試験日を設定しよう';$('cdTitle').textContent='1年間の学習計画';$('cdBig').innerHTML=''}
  const g=D.C.goal,n=D.L[t]||0,dq=due().length;
  $('goalTxt').textContent=n+' / '+g+'問';
  $('goalBar').style.width=Math.min(100,n/g*100)+'%';
  $('goalSub').textContent=(n>=g?'今日の目標を達成しました。余裕があればもう1セット。':'あと'+(g-n)+'問。')+(dq?' 復習のタイミングが来た問題が'+dq+'問あります。':'')+(NEWQ?' 今月の新しい問題が'+NEWQ+'問追加されています。':'');
  $('goDaily').textContent=n>=g?'もう1セット解く（'+g+'問）':'今日のセットを始める（'+Math.max(5,g-n)+'問）';
  const w=weak().length;$('mWeak').disabled=!w;$('weakSub').textContent=w?'前回まちがえた'+w+'問を解き直す':'まちがえた問題はありません';
  const last=D.M.length?D.M[D.M.length-1]:null,L2=ex?diffD(t,ex):999,mockDue=L2<=90&&L2>=0&&(!last||diffD(last.d,t)>=7);
  $('mMock').classList.toggle('hot',mockDue);
  const lastOf=k=>[...D.M].reverse().find(m=>m.t===k);
  const m0=CFG.mocks[MK[0]],l0=lastOf(MK[0]);
  $('mockSub').textContent=(mockDue?'今週の模試を解こう。':m0.desc)+(l0?' 前回 '+l0.c+'/'+l0.n+'問':'');
  if(MK[1]){const m1=CFG.mocks[MK[1]],l1=lastOf(MK[1]);$('miniSub').textContent=m1.desc+(l1?' 前回 '+l1.c+'/'+l1.n+'問':'');$('mMini').classList.toggle('hide',!!m1.needSub&&D.C.sub!==m1.needSub)}
  const rg=REG?REG[D.C.region]:null;
  $('regionAsk').classList.toggle('hide',!REG||!!rg);
  $('appSub').textContent=rg&&rg.sub?rg.sub:CFG.sub;
  $('examNote').textContent=REG?(rg?rg.note:'受験先を選ぶと、試験日の情報が表示されます。'):CFG.examNote;
  $('footNote').innerHTML=CFG.foot(rg);
}

function rFields(){
  $('fieldList').innerHTML=G.map(g=>'<div class="grp">'+esc(g.n)+'</div>'+g.f.map(f=>{const s=fieldStat(f),n=s.n||1;
    return '<button class="fld" type="button" data-f="'+esc(f)+'"><span><b>'+esc(f)+'</b><small>'+(s.n?(s.ok+s.ng)+' / '+s.n+'問':'')+(GBY[f]?(s.n?'＋':'')+'自動生成':'')+'</small></span><span class="bar"><i style="width:'+(s.ok/n*100)+'%"></i><i style="width:'+(s.ng/n*100)+'%"></i></span><span class="pct">'+(s.acc===null?'—':Math.round(s.acc*100)+'%')+'</span></button>'}).join('')).join('')}

function rLog(){
  const t=today(),g=D.C.goal;
  $('lStreak').textContent=streak()+'日';
  $('lTotal').textContent=fm(Object.values(D.L).reduce((a,b)=>a+b,0))+'問';
  $('lDays').textContent=Object.keys(D.L).length+'日';
  const wd=pd(t).getDay(),start=addD(t,-(17*7+wd));let h='';
  for(let i=0;i<18*7;i++){const d=addD(start,i),n=D.L[d]||0,fut=d>t;const l=fut?'fut':n>=g*2?'l3':n>=g?'l2':n>0?'l1':'';h+='<i class="'+l+(d===t?' td':'')+'" title="'+d+'：'+n+'問"></i>'}
  $('heat').innerHTML=h;
  $('mocks').innerHTML=D.M.length?D.M.slice(-10).reverse().map(m=>{const p=Math.round(m.c/m.n*100),mm=CFG.mocks[m.t];return '<div class="mk"><span>'+m.d.slice(5).replace('-','/')+(mm&&mm.short?' '+esc(mm.short):'')+'</span><span class="bar"><i style="width:'+p+'%"></i></span><span class="pct">'+m.c+'/'+m.n+'</span></div>'}).join(''):'<p class="note">まだ模擬テストの記録はありません。実戦期に入ったら週1回を目安に解こう。</p>';
}

function rSet(){
  if(REG)$('regChips').innerHTML=Object.entries(REG).map(([k,v])=>'<button class="chip" type="button" data-r="'+k+'" aria-pressed="'+(D.C.region===k)+'">'+esc(v.name)+'</button>').join('');
  if(CFG.subs)$('subChips').innerHTML=CFG.subs.map(([k,v])=>'<button class="chip" type="button" data-s="'+k+'" aria-pressed="'+(D.C.sub===k)+'">'+esc(v)+'</button>').join('');
  $('examIn2').value=D.C.exam||'';
  $('goalChips').innerHTML=[5,10,15,20,30].map(n=>'<button class="chip" type="button" data-g="'+n+'" aria-pressed="'+(D.C.goal===n)+'">'+n+'問</button>').join('');
}

/* ---------- 出題 ---------- */
function dailySet(){
  const rem=D.C.goal-(D.L[today()]||0),n=rem>0?Math.max(5,rem):D.C.goal;
  const out=[],used=new Set(),add=q=>{const k=K(q);if(!used.has(k)&&out.length<n){used.add(k);out.push(q)}};
  due().slice(0,Math.ceil(n*.6)).forEach(add);
  const fc=focusField(),un=shuf(unseen());
  un.filter(q=>q.f===fc).slice(0,Math.ceil(n/3)).forEach(add);
  un.forEach(add);
  due().forEach(add);
  while(out.length<n)out.push(gen());
  return shuf(out);
}
function fieldSet(f){
  const t=today(),qs=Q.filter(q=>q.f===f);
  const pr=q=>{const r=D.S[K(q)];return (!r?0:r.d<=t?(r.l===0?0.1:0.3):1+r.b*0.1)+Math.random()*0.2};
  const fixed=qs.map(q=>[pr(q),q]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  if(!GBY[f])return fixed.slice(0,10);
  const out=fixed.slice(0,Math.min(5,fixed.length));while(out.length<10)out.push(gen(pick(GBY[f])));return shuf(out);
}
function mockSet(type){
  const out=[];
  for(const [f,c] of Object.entries(CFG.mocks[type].dist)){
    const fixed=shuf(Q.filter(q=>q.f===f)),g=GBY[f];
    const nf=Math.min(fixed.length,g?Math.ceil(c/2):c);
    out.push(...fixed.slice(0,nf));
    for(let i=nf;i<c;i++){if(!g){if(fixed.length)out.push(fixed[i%fixed.length]);continue}
      let q,tries=0;do{q=gen(pick(g))}while(out.some(x=>x.q===q.q&&(x.svg||'')===(q.svg||''))&&++tries<30);out.push(q)}
  }
  const ord=G_ALL.flatMap(g=>g.f);return out.sort((a,b)=>ord.indexOf(a.f)-ord.indexOf(b.f));
}
const isMock=()=>ses&&ses.mode==='mock';
const mmss=s=>Math.floor(s/60)+':'+pad(s%60);

function start(list,mode,title,type){
  if(!list.length)return;
  ses={items:list.map(q=>({q,ord:shuf([0,1,2,3,4]),pick:null,flag:false})),i:0,mode,title,type,t0:Date.now(),lim:type?CFG.mocks[type].min*60:0};
  clearInterval(tick);
  $('qTimer').classList.toggle('hide',mode!=='mock');$('mNav').classList.toggle('hide',mode!=='mock');$('prevBtn').classList.toggle('hide',mode!=='mock');
  $('qGrid').classList.add('hide');$('endAsk').classList.add('hide');$('listBtn').setAttribute('aria-expanded','false');
  $('quitBtn').textContent=mode==='mock'?'中断（記録しない）':'中断する';
  if(mode==='mock'){tickUp();tick=setInterval(tickUp,1000)}
  renderQ();go('quiz');
}
function tickUp(){
  if(!isMock())return;
  const el=Math.floor((Date.now()-ses.t0)/1000),left=ses.lim-el;
  if(left<=0){finish(true);return}
  $('qTimer').textContent='残り '+mmss(left);$('qTimer').classList.toggle('low',left<=600);
  const n=ses.items.length,done=ses.items.filter(it=>it.pick!==null).length,per=ses.lim/n,slack=Math.round((done*per-el)/60);
  $('qPace').textContent='1問あたりの目安 '+Math.round(per/60*10)/10+'分　解答済み '+done+'/'+n+'問　'+(done===0?'':slack>=0?'ペース良好（'+slack+'分の余裕）':'目安より'+(-slack)+'分遅れ');
}
function renderGrid(){
  $('qGrid').innerHTML='<p>黒＝解答済み　赤い点＝見直しマーク。番号をタップするとその問題へ移動します。</p>'+ses.items.map((it,i)=>'<button type="button" data-i="'+i+'" class="'+(it.pick!==null?'a ':'')+(it.flag?'f ':'')+(i===ses.i?'cur':'')+'" aria-label="第'+(i+1)+'問">'+(i+1)+'</button>').join('');
}
function renderQ(){
  const it=ses.items[ses.i],q=it.q,n=ses.items.length;
  $('qField').textContent=q.f;$('qCount').textContent=(ses.i+1)+' / '+n;
  $('qProg').style.width=(ses.i/n*100)+'%';
  const r=q.gen?null:D.S[K(q)];
  $('qNo').innerHTML='第'+(ses.i+1)+'問<small>'+(q.gen?'自動生成：'+esc(q.gn):!r?'はじめての問題':r.l===0?'前回まちがえた問題':'復習')+(q.x?' ・時事（'+esc(q.x.replace('-','年'))+'月まで）':'')+'</small>';
  $('qText').textContent=q.q;
  let ex='';if(q.svg)ex+='<div class="fig">'+q.svg+'</div>';
  if(q.p)ex+='<div class="psg">'+esc(q.p)+'</div>';
  if(q.t)ex+='<div class="scroll"><table class="dt">'+q.t.map((rw,i)=>'<tr>'+rw.map((c,j)=>(i===0||j===0)?'<th>'+esc(c)+'</th>':'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</table></div>';
  $('qExtra').innerHTML=ex;
  $('qCh').innerHTML=it.ord.map((o,j)=>'<button class="c" type="button" data-j="'+j+'"><span class="ov">'+NUM[j]+'</span><span>'+esc(q.o[o])+'</span></button>').join('');
  $('qFb').className='fb hide';$('nextBtn').disabled=true;
  $('nextBtn').textContent=ses.i===n-1?'結果を見る':'次の問題へ';
  if(isMock()){
    if(it.pick!==null)[...$('qCh').children][it.ord.indexOf(it.pick)].classList.add('sel');
    $('nextBtn').disabled=ses.i===n-1;$('nextBtn').textContent='次の問題';
    $('prevBtn').disabled=ses.i===0;
    $('flagBtn').setAttribute('aria-pressed',it.flag);
    $('endAsk').classList.add('hide');
    renderGrid();tickUp();
  }
}
function answer(j){
  const it=ses.items[ses.i];if(it.pick!==null&&ses.mode!=='mock')return;
  it.pick=it.ord[j];const btns=[...$('qCh').children];
  btns.forEach((b,k)=>b.classList.toggle('sel',k===j));$('nextBtn').disabled=false;
  if(isMock()){$('nextBtn').disabled=ses.i===ses.items.length-1;renderGrid();tickUp();return}
  record(it);const ok=it.pick===0;
  btns.forEach((b,k)=>{b.disabled=true;if(it.ord[k]===0)b.classList.add('ok');else if(k===j)b.classList.add('ng')});
  const fb=$('qFb');fb.className='fb '+(ok?'good':'bad');
  const r=it.q.gen?null:D.S[K(it.q)];
  fb.innerHTML='<h4>'+(ok?'正解！':'不正解')+'</h4>'+(ok?'':'<p>正解は「'+esc(it.q.o[0])+'」</p>')+'<p>'+esc(it.q.e)+'</p>'+(r?'<p class="note">'+(ok?INT[r.b]+'日後にもう一度出題します。':'明日もう一度出題します。')+'</p>':'');
  $('nextBtn').focus({preventScroll:true});
}
function next(){if(ses.i<ses.items.length-1){ses.i++;renderQ();scrollTo(0,0)}else if(!isMock())finish()}
function finish(timeup){
  clearInterval(tick);
  const mock=isMock();
  let un=0;
  if(mock)ses.items.forEach(it=>{if(it.pick===null){it.pick=-1;un++}record(it)});
  const n=ses.items.length,c=ses.items.filter(it=>it.pick===0).length,p=Math.round(c/n*100),s=Math.min(ses.lim||1e9,Math.floor((Date.now()-ses.t0)/1000));
  let sub='正答率 '+p+'%',extra='';
  if(mock){
    const md=CFG.mocks[ses.type],sp=md.split;
    D.M.push({d:today(),c,n,s,t:ses.type});save();
    sub+='　時間 '+Math.floor(s/60)+'分'+pad(s%60)+'秒 / '+md.min+'分';
    let split='';if(sp){const ch=ses.items.filter(it=>sp.f.includes(it.q.f)),cc=ch.filter(it=>it.pick===0).length;split=sp.a+' '+cc+'/'+ch.length+'問、'+sp.b+' '+(c-cc)+'/'+(n-ch.length)+'問。'}
    extra=(timeup?'時間切れで終了しました。':'')+split+(un?'未回答が'+un+'問ありました。わからなくても何か選ぶのが択一式の基本です。':'')+' ';
  }
  $('rTitle').textContent=ses.title+'の結果';$('rScore').textContent=c+' / '+n;
  $('rSub').textContent=sub;
  const td=D.L[today()]||0,g=D.C.goal;
  $('rMsg').textContent=extra+(p>=80?'よくできました。':p>=60?'合格ラインが見えてきました。':'まずは解説を読んで、解き方を身につけよう。')+(td>=g?' 今日の目標'+g+'問を達成！ 連続'+streak()+'日目です。':' 今日はあと'+(g-td)+'問で目標達成。');
  $('rRetry').classList.toggle('hide',c===n);
  $('rList').innerHTML=ses.items.map((it,i)=>{const ok=it.pick===0;return '<li><details><summary><span class="mark '+(ok?'o':'x')+'">'+(ok?'○':'×')+'</span><span>第'+(i+1)+'問（'+esc(it.q.f)+'）'+esc(it.q.q.split('\n')[0])+'</span></summary>'+(it.q.svg?'<div class="fig">'+it.q.svg+'</div>':'')+(ok?'':'<p>あなたの答え：'+(it.pick>=0?esc(it.q.o[it.pick]):'未回答')+'</p>')+'<p><b>正解：'+esc(it.q.o[0])+'</b></p><p>'+esc(it.q.e)+'</p></details></li>'}).join('');
  go('result');
}

/* ---------- 対策（作文・面接・体力） ---------- */
const ES=CFG.essay,IQ=(CFG.interview||[]),FT=CFG.fitness||null;
let prepTab='essay',essT=null,essState=null,intT=null;
const PSEG=[['essay','作文'],['int','面接']].concat(FT?[['fit','体力']]:[]);
const CHECKS=['課題に正面から答えている（問われていることからずれていない）','自分の考え（結論）を、はじめか終わりにはっきり書いた','理由を挙げ、具体例や自分の体験で支えた','志望する仕事とのつながりを書いた','段落を3〜4つに分け、それぞれ1つの話題にした','文体（です・ます／だ・である）をそろえた','誤字・脱字や、話し言葉の表現を見直した'];
const cnt=s=>s.replace(/\s/g,'').length;
function rPrep(){
  $('prepSeg').innerHTML=PSEG.map(([k,v])=>'<button class="chip" type="button" data-p="'+k+'" aria-pressed="'+(prepTab===k)+'">'+v+'</button>').join('');
  $('pEssay').classList.toggle('hide',prepTab!=='essay');$('pInt').classList.toggle('hide',prepTab!=='int');$('pFit').classList.toggle('hide',prepTab!=='fit');
  if(prepTab==='essay')rEssay();else if(prepTab==='int')rInt();else rFit();
}
function rEssay(){
  if(essState)return;
  $('essPick').classList.remove('hide');$('essWrite').classList.add('hide');$('essCheck').classList.add('hide');
  $('essNote').textContent=ES.note;
  if(!$('essMin').value)$('essMin').value=D.C.essMin||ES.min;
  if(!$('essChars').value)$('essChars').value=D.C.essChars||ES.chars;
  const done=new Set(D.E.map(e=>e.p));
  $('essList').innerHTML=(D.ED?'<div class="card" style="margin:10px 0"><b>書きかけの下書きがあります</b><p class="note" style="margin:4px 0 8px">'+esc(D.ED.p)+'（'+cnt(D.ED.text)+'字）</p><button class="btn pri" type="button" data-resume="1">続きを書く</button></div>':'')+'<div class="grp">課題の例（オリジナル）</div>'+ES.prompts.map((p,i)=>'<button class="fld" type="button" data-ep="'+i+'" style="grid-template-columns:minmax(0,1fr) auto"><span>'+esc(p)+'</span><span class="pct">'+(done.has(p)?'書いた':'')+'</span></button>').join('');
  $('essPast').innerHTML=D.E.length?D.E.slice().reverse().map(e=>'<details><summary>'+e.d.replace(/-/g,'/')+'　'+esc(e.p.slice(0,28))+(e.p.length>28?'…':'')+'（'+e.n+'字・'+e.m+'分）</summary><pre>'+esc(e.text)+'</pre><p class="note">自己チェック：'+e.ck+' / '+CHECKS.length+'</p></details>').join(''):'<p class="note">まだありません。書き終えた作文は、ここに残ります。先生に見てもらうときは「本文をコピー」が便利です。</p>';
}
function essStart(p,text,usedSec){
  const mins=+$('essMin').value||ES.min,chars=+$('essChars').value||ES.chars;D.C.essMin=mins;D.C.essChars=chars;save();
  essState={p,chars,lim:mins*60,t0:Date.now()-(usedSec||0)*1000};
  $('essPick').classList.add('hide');$('essWrite').classList.remove('hide');$('essCheck').classList.add('hide');
  $('essPrompt').textContent=p;$('essText').value=text||'';essUpd();clearInterval(essT);essT=setInterval(essTick,1000);essTick();$('essText').focus();scrollTo(0,0);
}
function essTick(){if(!essState)return;const el=Math.floor((Date.now()-essState.t0)/1000),left=essState.lim-el;
  $('essTimer').textContent=left>=0?'残り '+mmss(left):'時間を'+mmss(-left)+'超過';$('essTimer').classList.toggle('low',left<=300)}
function essUpd(){if(!essState)return;const n=cnt($('essText').value);$('essCnt').textContent=n+' / '+essState.chars+'字';$('essBar').style.width=Math.min(100,n/essState.chars*100)+'%';
  D.ED={p:essState.p,text:$('essText').value,sec:Math.floor((Date.now()-essState.t0)/1000)};save()}
function essEnd(){clearInterval(essT);const el=Math.floor((Date.now()-essState.t0)/1000),n=cnt($('essText').value);essState.el=el;
  $('essWrite').classList.add('hide');$('essCheck').classList.remove('hide');
  $('essSum').textContent=n+'字（目標'+essState.chars+'字の'+Math.round(n/essState.chars*100)+'％）・'+Math.ceil(el/60)+'分で書きました。'+(n<essState.chars*0.8?'指定字数の8割に届かないと減点されることが多いので、字数にも気をつけよう。':'');
  $('essChk').innerHTML=CHECKS.map((c,i)=>'<label><input type="checkbox" data-ck="'+i+'"><span>'+c+'</span></label>').join('');$('essMsg').textContent='';scrollTo(0,0)}
function rInt(){
  $('intList').innerHTML='<div class="grp">よく聞かれる質問（答えのメモは自動で保存）</div>'+IQ.map((q,i)=>'<div class="iq"><b>'+esc(q)+'</b><textarea data-iq="'+i+'" placeholder="答えの要点をメモ（例：結論→理由→具体例）">'+esc(D.I[q]||'')+'</textarea></div>').join('');
}
function intRun(){clearInterval(intT);const q=pick(IQ);$('intPr').classList.remove('hide');$('intQ').textContent=q;let ph=0,t=30;
  const up=()=>{$('intStage').textContent=ph===0?'考える時間':'話す時間（声に出して答えよう）';$('intT').textContent=t+'秒';if(t--<=0){if(ph===0){ph=1;t=60}else{clearInterval(intT);$('intStage').textContent='終了。メモと比べてふり返ろう';$('intT').textContent='—'}}};
  up();intT=setInterval(up,1000)}
const toSec=s=>{s=String(s).trim();if(!s)return null;if(s.includes(':')){const [m,x]=s.split(':').map(Number);return isFinite(m)&&isFinite(x)?m*60+x:null}const v=Number(s);return isFinite(v)?v:null};
const fmtV=(it,v)=>it.time?mmss(Math.round(v)):fm(v)+it.unit;
function rFit(){
  $('fitNote').textContent=CFG.fitNote||'';
  const best=it=>{const vs=D.F.map(r=>r.v[it.id]).filter(v=>v!=null);if(!vs.length)return null;return it.low?Math.min(...vs):Math.max(...vs)};
  const first=it=>{const r=D.F.find(r=>r.v[it.id]!=null);return r?r.v[it.id]:null};
  $('fitList').innerHTML=FT.map(it=>{const b=best(it),f=first(it);return '<div class="fit"><span><b>'+esc(it.name)+'</b><small>'+(b==null?'記録なし':'自己ベスト '+fmtV(it,b)+(f!=null&&b!==f?'（はじめ '+fmtV(it,f)+'）':''))+'</small></span><input inputmode="decimal" data-ft="'+it.id+'" placeholder="'+(it.time?'分:秒':esc(it.unit))+'" aria-label="'+esc(it.name)+'"></div>'}).join('');
  $('fitHist').innerHTML=D.F.length?'<div class="scroll"><table class="dt"><tr><th>日付</th>'+FT.map(it=>'<th>'+esc(it.short||it.name)+'</th>').join('')+'</tr>'+D.F.slice().reverse().map(r=>'<tr><th>'+r.d.slice(5).replace('-','/')+'</th>'+FT.map(it=>'<td>'+(r.v[it.id]==null?'':fmtV(it,r.v[it.id]))+'</td>').join('')+'</tr>').join('')+'</table></div>':'<p class="note">まだ記録はありません。月に1回など、同じ条件で測って伸びを確かめよう。</p>';
}

/* ---------- イベント ---------- */
for(const b of document.querySelectorAll('.tab'))b.addEventListener('click',()=>go(b.dataset.v));
$('goDaily').addEventListener('click',()=>start(dailySet(),'daily','今日のセット'));
$('mCalc').addEventListener('click',()=>{const ks=gkeys().filter(k=>k!=='tenkai'||CFG.calcSpace);start(Array.from({length:10},()=>gen(pick(ks))),'calc','計算トレーニング')});
$('mWeak').addEventListener('click',()=>start(shuf(weak()).slice(0,15),'weak','苦手復習'));
$('mMock').addEventListener('click',()=>start(mockSet(MK[0]),'mock',CFG.mocks[MK[0]].title,MK[0]));
$('mMini').addEventListener('click',()=>{if(MK[1])start(mockSet(MK[1]),'mock',CFG.mocks[MK[1]].title,MK[1])});
const setRegion=r=>{D.C.region=r;if(REG[r].date&&!D.C.exam)D.C.exam=REG[r].date;save()};
$('regionAsk').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){setRegion(b.dataset.r);rToday()}});
$('regChips').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){setRegion(b.dataset.r);rSet();$('bkMsg').textContent='受験先を'+REG[b.dataset.r].name+'にしました。'}});
$('subChips').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b){D.C.sub=b.dataset.s;save();applySub();rSet()}});
$('prevBtn').addEventListener('click',()=>{if(ses.i>0){ses.i--;renderQ();scrollTo(0,0)}});
$('listBtn').addEventListener('click',()=>{const h=$('qGrid').classList.toggle('hide');$('listBtn').setAttribute('aria-expanded',!h);renderGrid()});
$('qGrid').addEventListener('click',e=>{const b=e.target.closest('button');if(b){ses.i=+b.dataset.i;renderQ();scrollTo(0,0)}});
$('flagBtn').addEventListener('click',()=>{const it=ses.items[ses.i];it.flag=!it.flag;$('flagBtn').setAttribute('aria-pressed',it.flag);renderGrid()});
$('endBtn').addEventListener('click',()=>{const un=ses.items.filter(it=>it.pick===null).length,fl=ses.items.filter(it=>it.flag).length;$('endTxt').textContent=(un?'未回答が'+un+'問あります。':'すべて解答済みです。')+(fl?'見直しマークが'+fl+'問あります。':'')+'終了して採点しますか？';$('endAsk').classList.remove('hide')});
$('endNo').addEventListener('click',()=>$('endAsk').classList.add('hide'));
$('endYes').addEventListener('click',()=>finish(false));
$('fieldList').addEventListener('click',e=>{const b=e.target.closest('.fld');if(b)start(fieldSet(b.dataset.f),'field',b.dataset.f)});
$('qCh').addEventListener('click',e=>{const b=e.target.closest('.c');if(b)answer(+b.dataset.j)});
$('nextBtn').addEventListener('click',next);
$('quitBtn').addEventListener('click',()=>{clearInterval(tick);go('today')});
$('rHome').addEventListener('click',()=>go('today'));
$('rRetry').addEventListener('click',()=>start(ses.items.filter(it=>it.pick!==0).map(it=>it.q),'weak','まちがえた問題'));
const setExam=v=>{D.C.exam=v;save()};
$('examSave1').addEventListener('click',()=>{if($('examIn1').value){setExam($('examIn1').value);rToday()}});
$('examSave2').addEventListener('click',()=>{setExam($('examIn2').value);$('bkMsg').textContent='試験日を保存しました。'});
$('examClear').addEventListener('click',()=>{setExam('');$('examIn2').value='';$('bkMsg').textContent='試験日を未定にしました。'});
$('goalChips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){D.C.goal=+b.dataset.g;save();rSet()}});
$('bkMake').addEventListener('click',()=>{$('bkText').value=CFG.bk+btoa(unescape(encodeURIComponent(JSON.stringify(D))));$('bkMsg').textContent='コードを作りました。コピーしてメモなどに保存しておこう。'});
$('bkCopy').addEventListener('click',()=>{const v=$('bkText').value;if(!v){$('bkMsg').textContent='先に「引き継ぎコードを作る」を押してください。';return}
  navigator.clipboard.writeText(v).then(()=>{$('bkMsg').textContent='コピーしました。'},()=>{$('bkText').select();$('bkMsg').textContent='コピーできませんでした。枠内を長押ししてコピーしてください。'})});
$('bkLoad').addEventListener('click',()=>{try{const v=$('bkText').value.trim();if(!v.startsWith(CFG.bk))throw 0;const o=JSON.parse(decodeURIComponent(escape(atob(v.slice(CFG.bk.length)))));if(!o||!o.S)throw 0;
  D=Object.assign(blank(),o);D.C=Object.assign({},CDEF,D.C);applySub();save();rSet();$('bkMsg').textContent='復元しました。'}catch(e){$('bkMsg').textContent='コードが正しくありません。もう一度確認してください。'}});
$('resetBtn').addEventListener('click',()=>$('resetAsk').classList.remove('hide'));
$('resetNo').addEventListener('click',()=>$('resetAsk').classList.add('hide'));
$('resetYes').addEventListener('click',()=>{const C=Object.assign({},D.C);D=blank();D.C=C;save();$('resetAsk').classList.add('hide');$('bkMsg').textContent='記録を消しました。'});
$('prepSeg').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){prepTab=b.dataset.p;rPrep()}});
$('essList').addEventListener('click',e=>{const b=e.target.closest('[data-ep]');if(b)essStart(ES.prompts[+b.dataset.ep]);if(e.target.closest('[data-resume]')&&D.ED)essStart(D.ED.p,D.ED.text,D.ED.sec)});
$('essRandom').addEventListener('click',()=>{const done=new Set(D.E.map(e=>e.p)),rest=ES.prompts.filter(p=>!done.has(p));essStart(pick(rest.length?rest:ES.prompts))});
$('essText').addEventListener('input',essUpd);
$('essDone').addEventListener('click',essEnd);
$('essCancel').addEventListener('click',()=>{clearInterval(essT);essState=null;rEssay()});
$('essSave').addEventListener('click',()=>{const text=$('essText').value,ck=[...document.querySelectorAll('#essChk input')].filter(x=>x.checked).length;
  D.E.push({d:today(),p:essState.p,text,n:cnt(text),m:Math.ceil(essState.el/60),ck});D.ED=null;save();essState=null;$('essText').value='';rEssay();scrollTo(0,0)});
$('essCopy').addEventListener('click',()=>{navigator.clipboard.writeText(essState.p+'\n\n'+$('essText').value).then(()=>{$('essMsg').textContent='コピーしました。'},()=>{$('essMsg').textContent='コピーできませんでした。'})});
$('intList').addEventListener('input',e=>{const t=e.target.closest('[data-iq]');if(t){D.I[IQ[+t.dataset.iq]]=t.value;save()}});
$('intGo').addEventListener('click',intRun);$('intNext').addEventListener('click',intRun);
$('intStop').addEventListener('click',()=>{clearInterval(intT);$('intPr').classList.add('hide')});
$('fitSave').addEventListener('click',()=>{const v={};let any=false,bad=false;for(const inp of document.querySelectorAll('[data-ft]')){const it=FT.find(x=>x.id===inp.dataset.ft),raw=inp.value.trim();if(!raw)continue;const x=it.time?toSec(raw):Number(raw);if(x==null||!isFinite(x)||x<0){bad=true;continue}v[it.id]=x;any=true}
  if(bad){$('fitMsg').textContent='数字（時間は「4:05」のような分:秒）で入力してください。';return}
  if(!any){$('fitMsg').textContent='記録を1つ以上入力してください。';return}
  const t=today(),r=D.F.find(r=>r.d===t);if(r)Object.assign(r.v,v);else D.F.push({d:t,v});D.F.sort((a,b)=>a.d<b.d?-1:1);save();$('fitMsg').textContent='保存しました。';rFit()});
if(!Q.length){$('today').innerHTML='<p style="padding:40px 0">問題データを読み込めませんでした。ページを再読み込みしてください。</p>'}
go('today');
if('serviceWorker' in navigator&&location.protocol==='https:'){try{navigator.serviceWorker.register(CFG.sw||'../sw.js',{scope:CFG.swScope||'../'}).catch(()=>{})}catch(e){}}

}

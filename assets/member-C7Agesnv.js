import{c as e,g as t,h as n,m as r,o as i,p as a,s as o}from"./engine-DZjRWqPa.js";import{C as s,S as c,_ as l,a as u,b as d,c as f,d as p,f as m,g as h,h as g,i as _,l as v,m as y,n as b,o as ee,p as x,s as S,t as C,u as w,v as T,x as E,y as te}from"./icons-XGvHPXos.js";var D=1e4,O=e=>`${Math.round(e/D)}만`;function k(e,t={}){let n=t.points??15,r=t.nValue??0,i=0,a=0,o=1,s=0,c=0,l=``,u=(e,t)=>{let n=Math.min(100,t/(40*D)*100),r=t>=30*D;return`<div class="mx-cup${r?` ok`:``}"><span class="mx-side">${e}</span>
      <div class="mx-glass" aria-label="${e} ${O(t)} PV"><i class="mx-line"><em>30만</em></i><b class="mx-fill" style="height:${n}%"></b></div>
      <strong class="mx-v">${O(t)}</strong><small>${r?`30만 넘음 ✓`:`${O(30*D-t)} 더 필요`}</small></div>`},d=()=>{let t=i>=30*D&&a>=30*D;e.innerHTML=`<section class="mx" aria-label="후원수당이 생기는 원리">
      <div class="mx-head"><span class="mx-kicker">후원수당이 생기는 순간</span>
        <h2>좌 <span>30만</span> + 우 <span>30만</span>, <u>같은 날</u> 채워지면 수당이 생깁니다</h2>
        <p>양쪽 회원들이 쓰는 생필품 구매가 그대로 실적이 됩니다. 아래 버튼을 눌러 직접 채워 보세요.</p></div>
      <div class="mx-stage">
        ${u(`좌`,i)}
        <div class="mx-mid${t?` on`:``}">${t?`<b>오늘 매칭!</b><span>${n}점 수당 발생</span>`:`<b>${o}일째</b><span>${i>=30*D||a>=30*D?`한쪽만 찼어요 — 반대쪽을 채우면 수당`:`양쪽 다 30만이 되면 수당`}</span>`}</div>
        ${u(`우`,a)}
      </div>
      <div class="mx-btns">
        <button type="button" data-mx="L">좌 회원 구매 +10만</button>
        <button type="button" data-mx="R">우 회원 구매 +10만</button>
        <button type="button" data-mx="day" class="mx-next">${t?`오늘 수당 받고 하루 넘기기 ›`:`하루 넘기기 ›`}</button>
      </div>
      ${l?`<p class="mx-flash">${l}</p>`:``}
      <div class="mx-sum"><div><span>지금까지 매칭</span><b>${c}번</b></div><div><span>쌓인 점수</span><b>${s}점</b></div>${r?`<div><span>N값 ${r.toLocaleString(`ko-KR`)}원을 가정하면</span><b>${(s*r).toLocaleString(`ko-KR`)}원</b></div>`:``}</div>
      <ol class="mx-rules">
        <li><b>하루에 한 번</b> — 좌·우가 그날 둘 다 30만 이상이면 점수가 생깁니다(30만 매칭: 에이전트 이상 ${n}점, 회원 등급 5점).</li>
        <li><b>못 채운 실적은 사라지지 않고</b> 다음 날로 쌓입니다. 30만이 되는 날 매칭됩니다.</li>
        <li><b>매칭되면 그날 실적은 0부터</b> 다시 시작합니다. 그래서 30만씩 나눠 날짜를 맞추면 매칭이 여러 번 생깁니다.</li>
        <li><b>회원 한 사람 한 사람의 구매</b>가 모여 30만이 됩니다. 회원이 늘수록 매칭되는 날이 늘어납니다.</li>
      </ol>
      <p class="mx-note">점수 1점의 금액(N값)은 매일 회사가 정하며, 수당은 회사 마케팅 플랜에 따릅니다.</p>
    </section>`};e.onclick=e=>{let t=e.target.closest(`[data-mx]`);t&&(l=``,t.dataset.mx===`L`&&(i+=10*D),t.dataset.mx===`R`&&(a+=10*D),t.dataset.mx===`day`&&(i>=30*D&&a>=30*D?(c++,s+=n,l=`${o}일째 매칭 완료 — ${n}점이 쌓였습니다. 양쪽 실적은 0부터 다시 시작합니다.`,i=0,a=0):(i||a)&&(l=`${o}일째는 매칭이 안 됐어요. 실적 좌 ${O(i)}·우 ${O(a)}은 사라지지 않고 내일로 넘어갑니다.`),o++),d())},d()}_(),C({home:{icon:`target`,label:`내 판매사 계산`,short:`내 판매사`},consult:{icon:`calendar`,label:`직급·구매 설계`,short:`설계`},shop:{icon:`tag`,label:`PV 최저가 조합`,short:`최저가`},bonus:{icon:`coins`,label:`수당 시뮬레이션`,short:`수당`},products:{icon:`box`,label:`상품 보기`,short:`상품`},rules:{icon:`book`,label:`이용 규칙`,short:`규칙`}}),u({home:`1단계 · 처음이면 여기서 시작하세요. 이번 반월 좌·우 실적과 본인 구매를 넣으면 판매사까지 남은 PV와 채울 순서를 보여 줍니다.`,consult:`2단계 · 본인 구매를 얼마나·언제 할지, 아래 회원 구매를 어느 날에 맞출지 날짜별로 짜 드립니다.`,shop:`3단계 · 모자란 PV를 가장 적은 돈으로 채우는 상품 조합을 찾아 줍니다.`,bonus:`4단계 · 후원수당 점수와 금액, 직급별 정답 일정(누가 며칠에 얼마를), 판매사 구성 비교를 계산합니다.`,products:`참고 · 애터미 상품의 가격과 PV를 찾아봅니다.`,rules:`참고 · 후원수당·회원등급·직급 규칙을 쉬운 말로 정리했습니다.`}),y();var A={get:e=>{try{return window.localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}}},j=(e,t=document)=>t.querySelector(e),M=j(`#view`),N=e=>`${(e/t).toLocaleString(`ko-KR`,{maximumFractionDigits:1})}만`,P=e=>`${Math.round(e).toLocaleString(`ko-KR`)}원`,F=new Date,I=`${F.getFullYear()}-${String(F.getMonth()+1).padStart(2,`0`)}-${String(F.getDate()).padStart(2,`0`)}`,L=e=>Number((j(`#${e}`).value||`0`).replace(/,/g,``))*t,R=`rankmaker.member.v1`,z=JSON.parse(A.get(R)??`{}`);z.cumV!==`2`&&(delete z.mC,z.cumV=`2`,A.set(R,JSON.stringify(z)));var B=(e,t,n,r=`만 PV`)=>`<label><span class="lb">${t}${r?` <span class="unit">(${r})</span>`:``}</span><input id="${e}" value="${g(z[e]??n)}" inputmode="decimal" autocomplete="off"></label>`,V=()=>{M.querySelectorAll(`input[id]`).forEach(e=>z[e.id]=e.value),A.set(R,JSON.stringify(z))},H=(e,t,n=``)=>`<section class="mhero sm"><span class="eyebrow"><span class="moon" aria-hidden="true"></span>${n||`이번 반월 ${U.label}`}</span><h1>${e}</h1><p>${t}</p></section>`,U=(()=>{let e=F.getDate()<=15?15:new Date(F.getFullYear(),F.getMonth()+1,0).getDate();return{end:e,left:e-F.getDate(),label:F.getDate()<=15?`1~15일`:`16~${e}일`}})(),W=(e,t)=>`<div class="combo"><div class="combo-head"><b>${t}</b><span class="price">${P(e.totalPrice)}</span></div>
  ${l(e)}
  <p class="psum">합계 <b>${e.totalPV.toLocaleString(`ko-KR`)} PV</b> · 가격·PV는 애터미 쇼핑몰에서 다시 확인하세요</p></div>`;function G(){let r=(e,t,n,r)=>`<a class="feat" href="#${e}">${b(t,20)}<b>${n}</b><span>${r}</span></a>`;M.innerHTML=`<section class="intro" id="mIntro"><div class="intro-text"><p class="intro-k2"><b>ATOMY MASTER MAKER</b><span>나의 성장과 직급 설계</span></p><h1>직급을 설계하고, <em>조직의 성장을 관리하다.</em></h1>
    <p>회원 배치부터 매출 시뮬레이션, 직급 설계까지 한곳에서 관리하세요.</p>
    <button type="button" class="btn" id="mStart">나의 조직 성장 설계 시작하기</button></div>
    <div class="feats">${r(`home`,`target`,`내 판매사 계산`,`남은 PV와 채울 순서`)}${r(`consult`,`calendar`,`직급·구매 설계`,`누가 며칠에 얼마를`)}${r(`shop`,`tag`,`PV 최저가 조합`,`같은 PV를 더 적은 돈으로`)}${r(`bonus`,`coins`,`수당 시뮬레이션`,`점수와 직급별 일정`)}</div></section>
  <details class="howto" id="mHow"><summary>처음 오셨나요? <b>이렇게 쓰세요</b></summary>
    <ol class="howto-steps">
      <li><b>마이오피스를 엽니다.</b> 애터미 앱·홈페이지의 마이오피스에서 이번 반월 좌·우 실적과 내 구매(PV)를 확인합니다.</li>
      <li><b>아래 칸에 그대로 옮겨 적습니다.</b> 좌 실적, 우 실적, 이번 반월 본인 구매, 본인 누적(마이오피스 숫자 그대로). 적으면 바로 계산됩니다.</li>
      <li><b>남은 PV와 채울 순서를 봅니다.</b> 판매사까지 좌·우에 얼마가 더 필요한지, 본인 구매는 어디에 더해지는지 알려 드립니다.</li>
      <li><b>컨설팅 메뉴에서 날짜를 받습니다.</b> 누가 며칠에 얼마를 사면 수당이 가장 커지는지 날짜별로 나옵니다.</li>
      <li><b>최저가 메뉴에서 상품을 고릅니다.</b> 모자란 PV를 가장 적은 돈으로 채우는 조합을 보여 드립니다.</li>
    </ol>
    <p class="howto-tip">메뉴나 <span class="qmark">?</span> 표시에 마우스를 대면(휴대폰은 길게 누르면) 설명이 나옵니다. 입력한 숫자는 이 기기에만 저장되고 밖으로 나가지 않습니다.</p>
  </details>
  <div class="panel"><h2>먼저 내 숫자를 넣어 주세요</h2>
    <div class="paste-box"><b>빠른 방법</b> 마이오피스 화면의 표 글자를 복사해 붙여 넣으면 아래 칸이 저절로 채워집니다. 엑셀 파일을 올리는 것이 아니라 <b>화면 글자를 복사</b>하는 것입니다.
      <ol class="mo-path">
        <li><b>좌·우 실적과 본인 누적</b>: 애터미 홈페이지에 로그인 → <b>마이오피스</b> → 위 메뉴 <b>수당</b> → <b>수당 정산</b> → <b>[하위매출 정산]</b> 탭 → <b>[1~15일]</b> 또는 <b>[16일~말일]</b> → <b>[검색]</b></li>
        <li>"전체 ○ 좌 합계 …PV" 줄부터 표 맨 아래 줄까지 마우스로 끌어 칠하고 <kbd>Ctrl</kbd>+<kbd>C</kbd> → 아래 칸을 누르고 <kbd>Ctrl</kbd>+<kbd>V</kbd></li>
        <li><b>이번 반월 본인 구매</b>: 위 메뉴 <b>매출</b> → <b>나의 매출</b> → 기간을 이번 반월(예: 12-01 ~ 12-15)로 바꾸고 <b>[검색]</b> → "전체 ○ 총 ○○PV" 줄부터 표를 똑같이 복사해 아래 칸에 한 번 더 붙여 넣기</li>
      </ol>
      <textarea id="mPaste" rows="2" placeholder="여기를 누르고 복사한 표를 붙여 넣으세요 (Ctrl+V)" aria-label="마이오피스 표 붙여넣기"></textarea>
      <div id="mPasteMsg"></div>
      <details class="mini"><summary>휴대폰에서 복사하는 방법</summary><ol>
        <li>애터미 앱 또는 휴대폰 인터넷으로 같은 화면(수당 → 수당 정산 → 하위매출 정산)을 엽니다.</li>
        <li>표 첫 글자를 길게 눌러 선택한 뒤, 선택 막대를 표 끝까지 끌어 늘리고 '복사'를 누릅니다.</li>
        <li>이 칸을 길게 눌러 '붙여넣기'를 누릅니다. 잘 안 되면 아래 칸에 숫자를 직접 적어도 됩니다.</li></ol></details></div>
    <p class="or-line"><span>또는 직접 적기</span></p><div class="grid">
    ${B(`mL`,`이번 반월 좌 실적<span class="qmark" data-tip="마이오피스 후원수당 화면의 이번 반월 좌측 실적(PV)입니다. 반월은 1~15일, 16일~말일로 나뉩니다.">?</span>`,``)}${B(`mR`,`이번 반월 우 실적<span class="qmark" data-tip="마이오피스의 이번 반월 우측 실적(PV)입니다. 좌·우 중 적은 쪽이 약한 쪽입니다.">?</span>`,``)}${B(`mS`,`이번 반월 본인 구매<span class="qmark" data-tip="약한 쪽이 30만 PV 이상이면 본인 구매가 약한 쪽 실적에 더해져 판매사 조건 계산에 들어갑니다.">?</span><small class="hint">이번 반월(1~15일 또는 16일~말일)에 내 아이디로 산 PV</small>`,``)}${B(`mC`,`본인 누적 PV<span class="qmark">?</span><small class="hint">마이오피스의 본인 누적(보유PV)을 그대로 · 이번 반월 구매 포함</small>`,``)}
  </div><div id="mReq"></div></div>
  <section class="mhero" id="mHero" hidden>
    <div class="mhero-text"><span class="dday">${U.left===0?`오늘이 이번 반월 마감일`:`이번 반월 마감까지 ${U.left}일 (D-${U.left})`}</span>
    <span class="eyebrow"><span class="moon" aria-hidden="true"></span>이번 반월 ${U.label} · 판매사(세일즈마스터)까지</span>
    <div class="bignum" id="mLeft">—</div><p class="bigsub" id="mSub">남은 PV</p></div>
    <div class="rings" id="mRings"></div>
  </section>
  <div class="mwait" id="mWait"><b>좌·우 실적과 본인 누적을 넣으면</b> 이번 반월 판매사까지 남은 PV, 채울 순서, 구매 날짜를 계산해 드립니다.</div>
  <a class="cs-go" href="#consult"><b>무엇부터 해야 할지 모르겠다면</b><span>내 구매·아래 회원을 넣고 순서와 날짜를 받아 보세요 · 종합 컨설팅 ›</span></a>
  <div id="mOut"></div>
  <div id="mMx"></div>`,j(`#mStart`).addEventListener(`click`,()=>{let e=j(`#mPaste`);e.scrollIntoView({behavior:`smooth`,block:`center`}),setTimeout(()=>e.focus(),350)});for(let[e,t]of Object.entries({mPaste:`이 칸에 무엇을 넣나요?
마이오피스 화면의 표 글자를 복사해 붙여 넣습니다(엑셀 파일 아님).

① 좌·우 실적·본인 누적: 마이오피스 → 수당 → 수당 정산 → [하위매출 정산] 탭 → [1~15일] 또는 [16일~말일] → [검색] → 표 복사
② 이번 반월 본인 구매: 마이오피스 → 매출 → 나의 매출 → 기간을 이번 반월로 → [검색] → 표 복사

두 표를 차례로 붙여 넣으면 칸이 저절로 채워집니다.`,mL:`어디서 보나요?
마이오피스 → 수당 → 수당 정산 → [하위매출 정산] 탭에서 [1~15일] 또는 [16일~말일]로 검색했을 때 위에 나오는 '좌 합계' 숫자입니다.

어떻게 적나요?
만 PV 단위로 적습니다. 1,905,300 PV면 190.53.

무슨 뜻인가요?
이번 반월(1~15일 또는 16일~말일) 동안 내 왼쪽 아래 회원들이 산 PV 합계입니다. 판매사가 되려면 250만 이상이어야 합니다.`,mR:`어디서 보나요?
같은 화면(수당 → 수당 정산 → 하위매출 정산)의 '우 합계' 숫자입니다.

어떻게 적나요?
만 PV 단위로 적습니다. 968,000 PV면 96.8.

무슨 뜻인가요?
이번 반월 동안 내 오른쪽 아래 회원들이 산 PV 합계입니다. 좌·우 중 작은 쪽이 약한 쪽(소실적)입니다.`,mS:`어디서 보나요?
마이오피스 → 매출 → 나의 매출에서 기간을 이번 반월로 바꾸고 검색했을 때 나오는 '총 ○○PV' 숫자입니다.

어떻게 적나요?
934,000 PV면 93.4. 이번 반월에 산 것이 없으면 비워 둡니다.

무슨 뜻인가요?
이번 반월에 내 아이디로 산 PV입니다. 약한 쪽이 30만 이상이면 이 숫자가 약한 쪽에 더해져 소실적이 됩니다.
예: 우 96.8만 + 본인 93.4만 = 소실적 190.2만.`,mC:`어디서 보나요?
마이오피스 첫 화면(홈) '나의 현황'의 '나의 누적 PV' 숫자입니다. 하위매출 정산 표의 맨 윗줄 '회원 보유'와 같습니다. 가입 후 지금까지 산 전체입니다.

어떻게 적나요?
보이는 숫자 그대로 적습니다. 이번 반월 구매가 들어 있어도 빼지 않습니다. 1,000,000 PV면 100.

무슨 뜻인가요?
회원등급을 정합니다. 1만 미만이면 후원수당 없음, 30만 에이전트, 70만 특약점(판매사가 되려면 필요). 이번 반월 구매는 위 '이번 반월 본인 구매' 칸으로 따로 계산합니다.`})){let n=M.querySelector(`#`+e),r=n?.closest(`label`)??n;r&&(r.dataset.tip=t,r.querySelectorAll(`.qmark`).forEach(e=>e.dataset.tip=t)),n&&(n.dataset.tip=t)}M.querySelectorAll(`#mL,#mR,#mS,#mC`).forEach(e=>e.placeholder=e.id===`mS`?`없으면 비워 두세요`:`예: 120`);let c=()=>{V();let r=[`mL`,`mR`,`mC`].every(e=>j(`#`+e).value.trim()!==``);if(r||(j(`#mHow`).open=!0),j(`#mHero`).hidden=!r,j(`#mWait`).hidden=r,j(`#mIntro`).classList.toggle(`slim`,r),!r){j(`#mReq`).innerHTML=``,j(`#mOut`).innerHTML=``;return}let a={id:`ME`,name:`나`,parentId:null,side:null,selfPV:L(`mS`),selfCumPV:Math.max(L(`mC`),L(`mS`)),legPVOverride:{left:L(`mL`),right:L(`mR`)}};j(`#mReq`).innerHTML=x(a.selfCumPV);let c=i([a]).get(`ME`);o(`SM`,a,c);let l=L(`mL`),u=L(`mR`),f=L(`mS`),p=l<=u,m=Math.min(l,u),h=Math.max(l,u),g=m>=3e5?f:0,_=Math.max(0,250*t-h),v=Math.max(0,250*t-m-g),y=Math.max(0,70*t-a.selfCumPV),b=c.rankAfter===`SM`;j(`#mLeft`).textContent=b?`달성`:N(_+v),j(`#mLeft`).textContent=b?`달성`:`${N(_+v)} PV`,j(`#mSub`).textContent=b?`이번 반월 판매사 조건을 채웠습니다`:`판매사가 되려면 이번 반월 마감까지 좌·우를 합쳐 이만큼 더 채워야 합니다(좌·우 각 250만 PV 기준)${y?`. 본인 누적도 ${N(y)} PV 더 필요합니다(특약점 70만)`:``}.`;let S=(e,n,r=``)=>{let i=Math.min(100,Math.round(n/(250*t)*100));return`<div class="ring${i>=100?` full`:``}" style="--p:${i}"><div><b>${i}%</b><span>${e}</span><small>${N(n)}${r}</small></div></div>`};j(`#mRings`).innerHTML=S(`좌`,l+(p?g:0),p&&g?` (본인 포함)`:``)+S(`우`,u+(p?0:g),!p&&g?` (본인 포함)`:``);let C=n[c.grade].name,w=p?`좌`:`우`,T=p?`우`:`좌`,D=m>=3e5?0:30*t-m,O=m>=3e5?v:Math.max(0,250*t-30*t-f),k=D+O,A=h>=15e5&&m+g>=15e5,M=s(E,30*t,{asOf:I},1)[0],P=M?M.totalPrice/M.totalPV:1.8,R=e=>`약 ${Math.round(e*P/1e4).toLocaleString(`ko-KR`)}만 원`,z=e=>`${Math.round(e).toLocaleString(`ko-KR`)} PV`,B=new Date(F.getFullYear(),F.getMonth(),U.end),H=new Set((ee[B.getFullYear()]??``).split(`,`)),W=B.getDay()===0||H.has(`${B.getMonth()+1}/${B.getDate()}`),G=0;for(let e=F.getDate();e<=U.end;e++){let t=new Date(F.getFullYear(),F.getMonth(),e);t.getDay()!==0&&!H.has(`${t.getMonth()+1}/${e}`)&&G++}let K=`${B.getMonth()+1}/${U.end}(${`일월화수목금토`[B.getDay()]})`,q=e=>`<span class="st ${e?`ok`:`no`}">${e?`달성`:`미달성`}</span>`,J={now:l+(p?g:0),need:p?k:_,who:p?m>=3e5?`좌측 회원 또는 본인`:`좌측 회원 (30만 넘으면 본인도)`:`좌측 회원만`},Y={now:u+(p?0:g),need:p?_:k,who:p?`우측 회원만`:m>=3e5?`우측 회원 또는 본인`:`우측 회원 (30만 넘으면 본인도)`},X=`<div class="cs-tw"><table class="cs-tab"><tr><th>쪽</th><th class="n">지금</th><th>판매사 250만</th><th class="n">남은 PV</th><th>누가 채우나</th></tr>
      <tr><td>좌${p&&g?` (소실적)`:``}</td><td class="n">${z(J.now)}</td><td>${q(J.need===0)}</td><td class="n">${J.need?z(J.need):`—`}</td><td>${J.need?J.who:`—`}</td></tr>
      <tr><td>우${!p&&g?` (소실적)`:``}</td><td class="n">${z(Y.now)}</td><td>${q(Y.need===0)}</td><td class="n">${Y.need?z(Y.need):`—`}</td><td>${Y.need?Y.who:`—`}</td></tr>
      <tr><td>세미세일즈</td><td class="n">—</td><td>${q(A)}</td><td colspan="2">좌·우(소실적) 각 150만 이상 + 특약점</td></tr></table></div>
      ${g?`<p class="muted" style="margin:8px 0 0">${w}측 실적이 30만 이상이라 본인 구매 ${z(f)}가 ${w}측에 더해졌습니다(${z(m)} + ${z(f)} = ${z(m+f)}, 마이오피스의 소실적과 같은 계산).</p>`:``}`,Z=[];Z.push(`<li><b>마감은 ${K}, 남은 영업일 ${G}일</b><p>${W?`마감일이 일요일·공휴일이라 그날 결제는 다음 영업일(다음 반월) 실적이 될 수 있습니다. 그 전 영업일까지 결제를 끝내거나 귀속일 지정이 되는지 확인하세요.`:`${K} 결제분까지 이번 반월 실적입니다. 마감일 늦은 시간은 결제·취소 확인이 어려우니 하루 앞당기는 것이 안전합니다.`} 반월 실적은 다음 반월로 넘어가지 않습니다.</p></li>`),_&&Z.push(`<li class="key"><b>가장 먼저: ${T}측 회원 구매 ${z(_)} 확보</b><p>${T}측은 큰 쪽이라 <b>본인 구매가 더해지지 않습니다.</b> ${T}측 회원만 채울 수 있으니, 누가 얼마를 살 수 있는지부터 확인하세요(30만씩이면 ${Math.ceil(_/(30*t))}명·번, 상품값 ${R(_)}). 이 쪽이 안 채워지면 본인이 더 사도 판매사가 되지 않습니다.</p></li>`),D&&Z.push(`<li class="key"><b>${w}측 회원 구매 ${z(D)}로 30만 만들기</b><p>${w}측이 30만이 안 되면 본인 구매가 더해지지 않습니다. 먼저 ${w}측 회원 구매로 30만을 넘기세요.${f?` 그 순간 이미 산 본인 구매 ${z(f)}도 ${w}측에 더해집니다.`:``}</p></li>`),O&&Z.push(`<li><b>${w}측 ${z(O)}: ${w}측 회원 구매나 본인 구매</b><p>${w}측은 본인 구매가 더해지는 쪽입니다. ${w}측 회원이 사면 본인 부담이 줄고, 본인이 모두 채운다면 ${z(O)}(상품값 ${R(O)})입니다.${_?` <b>본인 구매는 ${T}측 확보가 확실해진 뒤에</b> 결제하세요. ${T}측이 안 되면 그 구매는 판매사에 도움이 되지 않습니다.`:``}</p></li>`),y&&Z.push(`<li class="key"><b>본인 누적 ${z(y)} 더 (특약점 70만)</b><p>판매사는 특약점이어야 합니다. 지금 ${C}. 이 구매도 이번 반월 본인 구매로 ${w}측에 더해집니다(${w}측 30만 이상일 때).</p></li>`),_+k>0&&Z.push(`<li><b>같은 날 좌·우 30만씩 맞추기</b><p>후원수당은 좌·우가 같은 날 30만 이상일 때 하루 1번 점수가 나고 그날 남은 실적은 0이 됩니다. ${T}측 회원 구매와 ${w}측 구매(회원·본인)를 같은 날 30만 이상씩 짝지어 ${G>1?`남은 ${G}영업일에 나눠 결제`:`결제`}하면 판매사 실적과 후원수당을 함께 챙깁니다. 한 날에 몰면 점수는 1번만 납니다.</p></li>`),_+k>0&&Z.push(`<li class="alt"><b>마감까지 못 채우면</b><p>${_?`${T}측 ${z(_)}를 못 채울 것 같으면 판매사를 위한 본인 추가 구매는 멈추세요. `:``}${A?`이번 반월 세미세일즈(좌·우 각 150만)는 이미 달성했습니다. `:``}다음 반월에 처음부터 다시 250만을 만들어야 하니, 컨설팅 메뉴에서 다음 반월 날짜별 계획을 받아 두세요.</p></li>`);let Q=e(c.grade,Math.min(250*t,Math.max(m,30*t)),Math.max(1,U.left+1));j(`#mOut`).innerHTML=b?`<div class="okbox big">이번 반월 판매사 조건을 채웠습니다. 마감(${K})까지 실적이 취소되지 않게 확인하세요.</div>`:`<div class="panel"><h2>지금 상태</h2>${X}</div>
        <div class="panel"><h2>이렇게 대응하세요</h2><ol class="acts">${Z.join(``)}</ol></div><div id="mRec"></div>
        <div class="panel"><h2>구매 날짜 팁</h2>
        <div class="vs"><div><span>한꺼번에 사면</span><b class="mono">${m>=3e5?`15`:`0`}점</b></div><div class="win"><span>30만씩 나눠 좌·우 날짜를 맞추면</span><b class="mono">${Q.points}점</b></div></div>
        <p class="muted" style="margin:12px 0 0">지금 약한 쪽 실적과 남은 ${U.left+1}일 기준, 등급 ${C}. 1점 금액(N값)은 매일 바뀝니다.</p></div>`,b||te(j(`#mRec`),E,I,[{label:`특약점까지`,pv:y,note:`본인 누적 구매가 70만이 되어야 판매사가 될 수 있습니다. 본인 구매는 이번 반월 실적에도 들어갑니다.`},{label:`${p?`좌`:`우`} · 약한 쪽`,pv:k,note:m>=3e5?`이 쪽 회원이 사도 되고, 본인이 사도 이 쪽에 더해집니다.`:`이 쪽 회원의 구매로 채웁니다. 약한 쪽이 30만을 넘으면 본인 구매도 더할 수 있습니다.`},{label:`${p?`우`:`좌`} · 큰 쪽`,pv:_,note:`이 쪽 회원의 구매로 채웁니다.`},{label:`하루 30만`,pv:30*t,note:`좌·우가 같은 날 30만 이상이면 그날 후원수당 점수가 납니다. 하루치 구매 예시입니다.`}],[d])},l=j(`#mPaste`);l.addEventListener(`paste`,()=>{l.value=``}),l.addEventListener(`input`,e=>{e.stopPropagation();let n=l.value,r=j(`#mPasteMsg`),i=(e,n)=>{j(`#`+e).value=g(String(Math.round(n/t*1e4)/1e4))},a=e=>Number(e.replace(/,/g,``)),o=e=>e.toLocaleString(`ko-KR`),s=e=>j(`#`+e).value.trim()===``;if(!n.trim()){r.innerHTML=``;return}let u=n.match(/총\s*([\d,]+)\s*PV/);if(/판매번호|상품명/.test(n)&&u){i(`mS`,a(u[1])),r.innerHTML=`<p class="okline">✓ 나의 매출 표를 읽어 아래 칸에 넣었습니다: 이번 반월 본인 구매 ${o(a(u[1]))} PV</p><p class="mo-miss">기간이 이번 반월(1~15일 또는 16일~말일)로 맞는지 확인해 주세요.${s(`mL`)?` 이제 <b>수당 → 수당 정산 → 하위매출 정산</b> 표를 붙여 넣으면 좌·우가 채워집니다.`:``}</p>`,c();return}if(/회원\s*보유|좌\s*합계/.test(n)){let e=n.match(/좌\s*합계\s*([\d,]+)\s*PV/),t=n.match(/우\s*합계\s*([\d,]+)\s*PV/),l=n.slice(Math.max(0,n.indexOf(`기준일자`))).replace(/\d{4}-\d{2}-\d{2}(\s+\d{1,2}:\d{2}(:\d{2})?)?/g,`
@
`).split(`@`).slice(1).map(e=>(e.match(/\d{1,3}(?:,\d{3})+|\d+/g)??[]).map(a)).filter(e=>e.length>=3),u=e?a(e[1]):l.reduce((e,t)=>e+t[0],0),d=t?a(t[1]):l.reduce((e,t)=>e+t[1],0);if(!e&&!l.length){r.innerHTML=`<p class="mo-miss">숫자를 찾지 못했습니다. "전체 ○ 좌 합계" 줄부터 표 끝까지 함께 칠해서 복사해 주세요.</p>`;return}i(`mL`,u),i(`mR`,d);let f=l[0]?.[2];f!=null&&i(`mC`,f),r.innerHTML=`<p class="okline">✓ 하위매출 정산 표를 읽어 아래 칸에 넣었습니다: 좌 ${o(u)} · 우 ${o(d)} PV${f==null?``:` · 본인 누적(회원 보유) ${o(f)} PV`}</p>${s(`mS`)?`<p class="mo-miss">이번 반월 본인 구매는 이 표에 없습니다. <b>매출 → 나의 매출</b>에서 기간을 이번 반월로 검색한 표를 이 칸에 한 번 더 붙여 넣거나, 아래 <b>이번 반월 본인 구매</b> 칸에 직접 적어 주세요.</p>`:``}`,c();return}let d=(n.slice(Math.max(0,n.indexOf(`기준일자`))).replace(/\d{4}-\d{2}-\d{2}(\s+\d{1,2}:\d{2}(:\d{2})?)?/g,` `).match(/\d{1,3}(?:,\d{3})+|\d+/g)??[]).map(a);if(d.length<3){r.innerHTML=`<p class="mo-miss">어떤 표인지 알아보지 못했습니다. 위 안내의 메뉴에서 표를 다시 복사해 주세요.</p>`;return}let[f,p,m,h]=d;i(`mL`,f),i(`mR`,p),i(`mS`,m);let _=Math.min(f,p),v=_+(_>=3e5?m:0),y=s(`mC`);r.innerHTML=`<p class="okline">읽었습니다: 좌 ${o(f)} · 우 ${o(p)} · 본인(회원매출) ${o(m)} PV${h==null?``:` · 소실적 ${o(h)}${h===v?` (계산과 일치)`:` (계산 ${o(v)}과 다름, 표를 다시 확인해 주세요)`}`}</p>${y?`<p class="mo-miss">이 표에는 본인 누적이 없습니다. 아래 <b>본인 누적 PV</b>(마이오피스 홈 → 나의 현황 → 나의 누적 PV)를 적어 주세요.</p>`:``}`,c(),y&&j(`#mC`).focus()}),M.addEventListener(`input`,c),c(),k(j(`#mMx`),{nValue:a})}function K(){M.innerHTML=`${H(`최저가 상품`,`모자란 PV를 가장 적은 돈으로 · 회원의 지갑부터 생각합니다 · 상품 목록 ${c} 기준`)}
  <div class="panel"><h2>얼마를 채울까요?</h2><p class="muted" style="margin:0 0 12px">모자란 PV를 적거나 아래 단추를 누르면, 그 PV를 가장 적은 돈으로 채우는 상품 조합 세 가지를 보여 드립니다.</p><div class="grid">${B(`cT`,`채울 PV<span class="qmark" data-tip="내 판매사 화면에서 나온 모자란 PV를 그대로 적으면 됩니다. 예: 특약점까지 70만이 모자라면 70.">?</span>`,``)}${B(`cQ`,`상품당 최대 개수<span class="qmark" data-tip="한 상품을 너무 많이 사지 않게 개수를 묶습니다. 0이면 제한이 없습니다.">?</span>`,0,`0 = 제한 없음`)}</div>
  <div class="row"><button class="btn ghost" data-pv="30">30만</button><button class="btn ghost" data-pv="70">특약점 70만</button><button class="btn ghost" data-pv="150">대리점 150만</button></div></div><div id="cOut"></div>`;let e=[],t=()=>{if(V(),j(`#cT`).value.trim()===``){e=[],j(`#cOut`).innerHTML=`<div class="mwait">채울 PV를 적거나 단추를 누르면 가장 싼 상품 조합이 나옵니다.</div>`;return}let t=h(j(`#cQ`).value)||void 0;e=[...s(E,L(`cT`),{asOf:I,maxQtyEach:t},1),...s(E,L(`cT`),{asOf:I,maxQtyEach:t??3},1),...s(E,L(`cT`),{asOf:I,maxQtyEach:t??3,exclude:[d]},1)];let n=[`가장 싼 조합`,`여러 상품 고루`,`베스트 키트 없이`],r=e.map((e,t)=>({c:e,t:n[t]})).sort((e,t)=>e.c.totalPrice-t.c.totalPrice);e=r.map(e=>e.c),e.forEach(e=>e.lines.sort((e,t)=>e.price/e.qty-t.price/t.qty)),j(`#cOut`).innerHTML=e.length?`<p class="muted" style="margin:0 0 10px">값이 싼 조합부터, 조합 안에서도 값이 싼 상품부터 보여 드립니다.</p><div class="combos">${r.map(({c:e,t},n)=>`<div class="panel">${W(e,t)}<button class="btn ghost" data-copy="${n}" style="margin-top:12px">글로 복사</button></div>`).join(``)}</div>`:`<div class="panel">판매 중인 상품으로 조합을 만들 수 없습니다.</div>`};M.addEventListener(`input`,t),M.addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(r&&(r.dataset.pv&&(j(`#cT`).value=r.dataset.pv,t()),r.dataset.copy)){let t=e[Number(r.dataset.copy)],n=`[PV ${t.target.toLocaleString(`ko-KR`)} 채우기]\n`+t.lines.map(e=>`- ${e.product.name} ${e.qty}개 (${P(e.price)})`).join(`
`)+`\n합계 ${P(t.totalPrice)} · ${t.totalPV.toLocaleString(`ko-KR`)} PV`;navigator.clipboard.writeText(n).then(()=>r.textContent=`복사됨`,()=>r.textContent=`복사 안 됨`)}}),t()}function q(){let i=r.map(e=>`<option value="${e}"${(z.bG??`AGENT`)===e?` selected`:``}>${n[e].name}</option>`).join(``);M.innerHTML=`${H(`후원수당 계산`,`좌·우가 같은 날 30만 이상이면 점수 × N값 · 양쪽 회원의 실적이 함께 맞아야 생깁니다`)}
  <div class="panel btoc"><h2>이 메뉴에서 할 수 있는 것</h2>
    <ol class="btoc-list">
      <li><a href="javascript:void 0" data-jump="bMo"><b>내 실제 기록 풀어 보기</b><span>마이오피스 표를 붙여 넣으면 날짜마다 매칭·모자란 PV·사라진 구매를 짚어 줍니다</span></a></li>
      <li><a href="javascript:void 0" data-jump="bRc"><b>직급별 정답 일정</b><span>판매사·팀장·국장·본부장 — 누가 며칠에 얼마를 사야 수당이 가장 큰지</span></a></li>
      <li><a href="javascript:void 0" data-jump="bSm"><b>판매사 구성 비교</b><span>좌·우 몇 명, 1인 얼마, 본인 매출 얼마가 가장 효율적인지</span></a></li>
      <li><a href="javascript:void 0" data-jump="bGs"><b>소비자 그룹 일 매출</b><span>좌·우 그룹이 하루에 얼마씩 사야 점수가 가장 큰지</span></a></li>
      <li><a href="javascript:void 0" data-jump="bCalc"><b>간단 계산</b><span>내 등급과 반월 약한 쪽 실적으로 최대 점수만 빠르게</span></a></li>
    </ol>
    <div class="grid"><label><span class="lb">N값(1점당 원) 가정<span class="qmark" data-tip="후원수당 1점이 몇 원인지입니다. 매일 바뀌며 보통 4,000원 안팎입니다. 여기서 바꾸면 이 메뉴의 모든 금액이 같이 바뀝니다.">?</span></span><input id="bN" value="${g(z.bN??4e3)}" inputmode="decimal" autocomplete="off"></label></div>
  </div>
  <div id="bMo"></div><div id="bRc"></div><div id="bSm"></div><div id="bGs"></div>
  <div class="panel" id="bCalc"><h2>간단 계산</h2><div class="grid"><label>내 등급<select id="bG">${i}</select></label>${B(`bW`,`반월 약한 쪽 실적<span class="qmark" data-tip="이번 반월 좌·우 실적 중 적은 쪽입니다. 점수는 약한 쪽 실적만큼만 만들어집니다.">?</span>`,``)}</div>${x(null)}<div id="bOut"></div></div>
  <details class="howto"><summary>후원수당이 생기는 원리 보기</summary><div id="bMx"></div></details>`;let o=()=>{V(),z.bG=j(`#bG`).value,A.set(R,JSON.stringify(z));let t=z.bG,n=h(j(`#bN`).value)||4e3;if(j(`#bW`).value.trim()===``){j(`#bOut`).innerHTML=`<div class="mwait">반월 약한 쪽 실적을 넣으면 이번 반월에 받을 수 있는 최대 점수와 금액을 보여 드립니다.</div>`;return}let r=e(t,L(`bW`),15);j(`#bOut`).innerHTML=`<div class="stats"><div class="stat gold"><span>반월 최대 점수</span><b>${r.points}점</b><small>매칭 ${r.matches}번</small></div>
      <div class="stat"><span>반월 금액</span><b>${P(r.points*n)}</b><small>N값 ${n.toLocaleString(`ko-KR`)}원을 가정하면</small></div></div>
      <div class="panel"><h2>점수표</h2><table><tr><th>그날 약한 쪽</th><th>필요 등급</th><th class="n">점수</th></tr>
      <tr><td>30만</td><td>회원 / 에이전트 이상</td><td class="n">5 / 15</td></tr><tr><td>70만</td><td>특약점 이상</td><td class="n">30</td></tr><tr><td>150만</td><td>대리점 이상</td><td class="n">60</td></tr><tr><td>240만</td><td>총판</td><td class="n">90</td></tr></table>
      <p class="muted" style="margin:12px 0 0">30만 구간이 PV 대비 점수가 가장 높아서, 구매를 나눠 좌·우 날짜를 맞출수록 유리합니다.</p></div>`};M.addEventListener(`input`,o),o(),w(j(`#bMo`),{products:E,asOf:I,n:()=>h(j(`#bN`).value)||4e3,onFill:e=>{let n=e=>String(Math.round(e/t*10)/10);Object.assign(z,{mL:n(e.left),mR:n(e.right),mS:n(e.self),mC:n(e.selfCumBefore+e.self)}),A.set(R,JSON.stringify(z)),location.hash=`home`}}),M.querySelectorAll(`[data-jump]`).forEach(e=>e.addEventListener(`click`,t=>{t.preventDefault(),document.getElementById(e.dataset.jump)?.scrollIntoView({behavior:`smooth`,block:`start`})})),S(j(`#bRc`),{n:()=>h(j(`#bN`).value)||4e3}),f(j(`#bSm`),{n:()=>h(j(`#bN`).value)||4e3,products:E,asOf:I}),v(j(`#bGs`),{n:()=>h(j(`#bN`).value)||4e3}),k(j(`#bMx`),{nValue:a})}function J(){M.innerHTML=`${H(`알아 둘 규칙`,`2026 공식 마케팅플랜 기준 요약 · 규칙을 같이 알면 같이 올라갑니다`,`반월마다 꼭 확인`)}${p(a)}<div class="rulelist">${[[`직급은 함께 만들어집니다`,`팀장은 판매사가 된 회원이, 국장은 팀장이 된 회원이 있어야 오를 수 있습니다. 회원이 먼저 서는 것이 내가 오르는 가장 빠른 길입니다.`],[`반월마다 새로 심사`,`1~15일, 16일~말일을 따로 봅니다. 지난 반월에 판매사였어도 이번 반월 조건을 다시 채워야 합니다.`],[`좌·우 각각 250만 PV`,`합계가 아니라 양쪽 각각입니다. 약한 쪽이 30만 이상이면 본인 구매를 약한 쪽에 더할 수 있습니다.`],[`판매사는 특약점`,`본인 누적 구매 70만 PV(또는 전월 하위 소실적 140만)로 특약점이 됩니다. 본인 누적으로 받은 등급은 계속 인정됩니다.`],[`하루 1번 매칭`,`좌·우가 같은 날 30만 이상이면 그날 점수가 나고 남은 실적은 0이 됩니다. 매칭 전 실적은 사라지지 않고 쌓입니다.`],[`회원 자격`,`신규 회원은 6개월, 기존 회원은 12개월 동안 구매가 없으면 자격이 끝납니다.`]].map(([e,t],n)=>`<div><span class="mono">${n+1}</span><div><b>${e}</b><p>${t}</p></div></div>`).join(``)}</div>`}function Y(){M.innerHTML=`${H(`종합 컨설팅`,`내 구매와 아래 회원 구매를 넣으면, 무엇부터 하고 언제 사야 수당이 가장 큰지 계산합니다`,`나에게 맞는 순서 찾기`)}<div id="csRoot"></div>`,m(j(`#csRoot`),E,I)}function X(){M.innerHTML=`${H(`상품 보기`,`쓸 물건을 좋은 조건에 · 사진을 보고 바로 쇼핑몰로 갑니다`)}<div id="catRoot"></div>`,T(j(`#catRoot`),E,I,c)}var Z={consult:Y,products:X,home:G,shop:K,bonus:q,rules:J};function Q(e){let t=M.cloneNode(!1);M.replaceWith(t),M=t,Z[e]||(e=`home`),document.querySelectorAll(`#tabs button`).forEach(t=>t.classList.toggle(`on`,t.dataset.tab===e)),history.replaceState(null,``,`#${e}`),Z[e](),window.scrollTo(0,0)}var $=`rankmaker.member.zoom`,ne=e=>{document.documentElement.style.setProperty(`--z`,e),document.querySelectorAll(`.fontsz button`).forEach(t=>{t.classList.toggle(`on`,t.dataset.z===e),t.setAttribute(`aria-pressed`,String(t.dataset.z===e))}),A.set($,e)};ne(A.get($)??`1.15`),document.querySelector(`.fontsz`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.z;t&&ne(t)}),j(`#tabs`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-tab]`)?.dataset.tab;t&&Q(t)}),window.addEventListener(`hashchange`,()=>Q(location.hash.slice(1))),Q(location.hash.slice(1));
/* 배선구의 정비 나침반 — 위젯 본체.
   아임웹 코드 위젯에는 아래 3줄만 둡니다:
     <div id="s9st-root" class="s9-study"></div>
     <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/s9aauto/s9-widgets@main/study.css">
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9-widgets@main/study.js"></script>
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/s9-widgets@main/study.js 열어서 캐시 비우기 */
(function(){
'use strict';
var ROOT_ID = 's9st-root';
var SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
var TEMPLATE = "  <header class=\"s9-head\">\n    <div class=\"s9-head-in\">\n      <div class=\"s9-eyebrow\">S9정비연구소 · 정비사의 진단노트</div>\n      <h1 class=\"s9-title\">배선구의 정비 나침반</h1>\n      <p class=\"s9-sub\">믿고 의지할 수 있는 정비 사수 — 새 수업 영상이 올라올 때마다 시청하고, 영상 뒤 학습 확인 문제를 풀어 내 학습 기록을 남깁니다.</p>\n    </div>\n  </header>\n\n  <main class=\"s9-main\">\n    <div class=\"s9-empty\" id=\"s9st-boot\">불러오는 중…</div>\n\n    <!-- 입장 -->\n    <section class=\"s9-screen\" data-screen=\"enter\">\n      <div class=\"s9-card\">\n        <div class=\"s9-eyebrow\">STEP 01 · 입장</div>\n        <h2 class=\"s9-h2\">이름을 적고 수업에 입장하세요</h2>\n        <form id=\"s9st-enter-form\" class=\"s9-form\" novalidate>\n          <label class=\"s9-field\"><span>이름</span><input id=\"s9st-in-name\" type=\"text\" maxlength=\"20\" autocomplete=\"name\" placeholder=\"홍길동\"></label>\n          <label class=\"s9-field\"><span>휴대폰 뒷 4자리</span><input id=\"s9st-in-p4\" type=\"tel\" inputmode=\"numeric\" maxlength=\"4\" placeholder=\"1234\"></label>\n          <p class=\"s9-note\">이름과 뒷 4자리는 같은 이름의 참가자를 구분하고, 다른 기기에서도 내 학습 기록을 이어 보기 위한 용도로만 사용됩니다.</p>\n          <button type=\"submit\" class=\"s9-btn s9-btn-primary s9-btn-block\">입장하기</button>\n        </form>\n      </div>\n    </section>\n\n    <!-- 강의 목록 -->\n    <section class=\"s9-screen\" data-screen=\"list\">\n      <div class=\"s9-card\">\n        <div class=\"s9-row-between\">\n          <div><div class=\"s9-eyebrow\">MY STUDY</div><h2 class=\"s9-h2\" id=\"s9st-greet\"></h2></div>\n          <button type=\"button\" class=\"s9-btn s9-btn-ghost s9-btn-sm\" id=\"s9st-leave\">다른 이름으로 입장</button>\n        </div>\n        <div class=\"s9-bar\"><div class=\"s9-bar-fill\" id=\"s9st-bar\"></div></div>\n        <div class=\"s9-bar-label\" id=\"s9st-bar-label\"></div>\n      </div>\n      <div class=\"s9-search\">\n        <svg class=\"s9-search-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-3.5-3.5\"/></svg>\n        <input id=\"s9st-q\" type=\"search\" placeholder=\"고장코드 · 증상 · 차종 검색 (예: P240200, 경고등, W213)\" autocomplete=\"off\" autocorrect=\"off\" autocapitalize=\"off\">\n        <button type=\"button\" class=\"s9-search-clear\" id=\"s9st-q-clear\" hidden aria-label=\"검색어 지우기\">✕</button>\n      </div>\n      <div class=\"s9-seg\" id=\"s9st-seg\">\n        <button type=\"button\" class=\"s9-seg-btn is-on\" data-view=\"latest\">최신 수업</button>\n        <button type=\"button\" class=\"s9-seg-btn\" data-view=\"toc\">수업 전체보기 · 목차</button>\n      </div>\n      <div id=\"s9st-results\" hidden></div>\n      <div id=\"s9st-latest\"></div>\n      <div id=\"s9st-groups\"></div>\n      <div id=\"s9st-toc\" hidden></div>\n    </section>\n\n    <!-- 강의 -->\n    <section class=\"s9-screen\" data-screen=\"lesson\">\n      <button type=\"button\" class=\"s9-back\" id=\"s9st-back\">← 목록으로</button>\n      <div class=\"s9-card\">\n        <div class=\"s9-eyebrow\" id=\"s9st-l-no\"></div>\n        <h2 class=\"s9-h2\" id=\"s9st-l-title\"></h2>\n        <p class=\"s9-l-summary\" id=\"s9st-l-summary\"></p>\n        <div class=\"s9-chips\" id=\"s9st-l-chips\" hidden></div>\n        <div class=\"s9-video\" id=\"s9st-video\"></div>\n        <div class=\"s9-video-status\" id=\"s9st-video-status\"></div>\n      </div>\n      <div class=\"s9-card\" id=\"s9st-quiz-card\">\n        <div class=\"s9-eyebrow\">STEP 03 · 학습 확인 문제</div>\n        <div id=\"s9st-quiz\"></div>\n      </div>\n    </section>\n\n    <!-- 관리자 -->\n    <section class=\"s9-screen\" data-screen=\"admin\">\n      <button type=\"button\" class=\"s9-back\" id=\"s9st-admin-back\">← 학습 화면으로</button>\n\n      <div id=\"s9st-admin-login\" class=\"s9-card\" style=\"border-top:4px solid #0f3d2e;background:#f3f7f5\">\n        <div class=\"s9-eyebrow\">ADMIN · LOGIN</div>\n        <h2 class=\"s9-h2\">🔒 관리자 로그인</h2>\n        <form id=\"s9st-admin-login-form\" class=\"s9-form\" novalidate>\n          <label class=\"s9-field\"><span>이메일</span><input id=\"s9st-ad-email\" type=\"email\" autocomplete=\"username\"></label>\n          <label class=\"s9-field\"><span>비밀번호</span><input id=\"s9st-ad-pw\" type=\"password\" autocomplete=\"current-password\"></label>\n          <p class=\"s9-note\">Supabase 프로젝트에 등록된 관리자 계정으로 로그인합니다.</p>\n          <button type=\"submit\" class=\"s9-btn s9-btn-primary s9-btn-block\">로그인</button>\n        </form>\n      </div>\n\n      <div id=\"s9st-admin-panel\" hidden>\n        <div class=\"s9-card\">\n          <div class=\"s9-row-between\">\n            <div><div class=\"s9-eyebrow\">ADMIN</div><h2 class=\"s9-h2\">관리자</h2></div>\n            <div class=\"s9-row-gap\"><span class=\"s9-admin-email\" id=\"s9st-admin-email\"></span><button type=\"button\" class=\"s9-btn s9-btn-ghost s9-btn-sm\" id=\"s9st-logout\">로그아웃</button></div>\n          </div>\n          <div class=\"s9-tabs\">\n            <button type=\"button\" class=\"s9-tab is-on\" data-tab=\"lessons\">강의 관리</button>\n            <button type=\"button\" class=\"s9-tab\" data-tab=\"members\">스터디 현황</button>\n          </div>\n        </div>\n\n        <div class=\"s9-tabpane is-on\" data-pane=\"lessons\">\n          <div class=\"s9-row-between s9-mb\">\n            <div class=\"s9-eyebrow\" style=\"padding-top:8px\">ALL LESSONS · 비공개 포함</div>\n            <button type=\"button\" class=\"s9-btn s9-btn-primary s9-btn-sm\" id=\"s9st-new-lesson\">+ 영상 업로드</button>\n          </div>\n          <div id=\"s9st-admin-lessons\" class=\"s9-lessons\"></div>\n\n          <div class=\"s9-card s9-mt\" id=\"s9st-editor\" hidden>\n            <div class=\"s9-eyebrow\" id=\"s9st-editor-eyebrow\">NEW LESSON</div>\n            <div class=\"s9-form\">\n\n              <div class=\"s9-video-row\">\n                <label class=\"s9-field\"><span>비메오 영상 링크</span><input id=\"s9st-e-video\" type=\"text\" placeholder=\"https://vimeo.com/123456789 (또는 /해시 포함 링크)\"></label>\n                <button type=\"button\" class=\"s9-btn s9-btn-gold s9-btn-sm\" id=\"s9st-e-sync\">정보 불러오기</button>\n              </div>\n              <p class=\"s9-note\" id=\"s9st-e-sync-status\">링크를 붙여넣으면 비메오에서 제목·설명·썸네일·영상 길이를 가져옵니다.</p>\n              <div class=\"s9-thumb-box\" id=\"s9st-e-thumb\" hidden><img id=\"s9st-e-thumb-img\" alt=\"\"><p class=\"s9-note\" id=\"s9st-e-thumb-txt\"></p></div>\n\n              <label class=\"s9-field\"><span>제목</span><input id=\"s9st-e-title\" type=\"text\" maxlength=\"160\" placeholder=\"비메오 제목이 자동으로 들어옵니다\"></label>\n              <label class=\"s9-field\"><span>설명 (선택)</span><textarea id=\"s9st-e-summary\" rows=\"3\" placeholder=\"비메오 설명이 자동으로 들어옵니다\"></textarea></label>\n\n              <div class=\"s9-eyebrow s9-mt\">SEARCH · 고장코드 · 증상</div>\n              <div class=\"s9-grid2\">\n                <label class=\"s9-field\"><span>고장코드 (쉼표로 구분)</span><input id=\"s9st-e-codes\" type=\"text\" placeholder=\"P240200, P0442\" autocapitalize=\"characters\"></label>\n                <label class=\"s9-field\"><span>증상 (쉼표로 구분)</span><input id=\"s9st-e-symptoms\" type=\"text\" placeholder=\"엔진 경고등 점등, 시동 꺼짐\"></label>\n              </div>\n              <p class=\"s9-note\">참가자 검색창에서 고장코드·증상·차종으로 찾을 때 쓰입니다. 제목·설명에 있는 고장코드(P/B/C/U)는 비워 두면 자동으로 채워집니다.</p>\n\n              <div class=\"s9-eyebrow s9-mt\">FOLDER · 다이어그램 폴더</div>\n              <div class=\"s9-folder\">\n                <label class=\"s9-field\"><span>파트</span><select id=\"s9st-e-part\"></select></label>\n                <label class=\"s9-field\"><span>계통 (대주제)</span><select id=\"s9st-e-system\"></select></label>\n                <label class=\"s9-field is-wide\" id=\"s9st-e-sub-wrap\"><span>세부 (소주제 · 선택)</span><select id=\"s9st-e-subsystem\"></select></label>\n              </div>\n\n              <div class=\"s9-eyebrow s9-mt\">CASE LINK · 정비사례 분류</div>\n              <div id=\"s9st-e-cats\" class=\"s9-cats\"></div>\n              <p class=\"s9-note\" id=\"s9st-e-cats-note\">고른 분류의 정비사례 페이지(4분야 다이어그램)에 이 강의가 \"관련 강의\"로 연결됩니다. 여러 개 골라도 됩니다.</p>\n\n              <div class=\"s9-grid2\">\n                <label class=\"s9-field\"><span>회차</span><input id=\"s9st-e-no\" type=\"number\" min=\"1\" inputmode=\"numeric\"></label>\n                <label class=\"s9-field\"><span>합격 점수 (0 = 기준 없음)</span><input id=\"s9st-e-pass\" type=\"number\" min=\"0\" max=\"100\" inputmode=\"numeric\" value=\"0\"></label>\n              </div>\n              <label class=\"s9-check\"><input id=\"s9st-e-pub\" type=\"checkbox\" checked> 공개 — 체크를 풀면 참가자에게 보이지 않습니다</label>\n              <label class=\"s9-field\"><span>공개 예약 (선택) — 비워 두면 저장 즉시 공개</span><input id=\"s9st-e-sched\" type=\"datetime-local\"></label>\n              <p class=\"s9-note\" id=\"s9st-e-sched-note\">예약 시각이 되면 자동으로 참가자에게 보이고, 메인 배너에도 \"오늘의 수업\"으로 올라갑니다. 예약 시각 전에는 참가자 화면·검색에 나타나지 않습니다.</p>\n\n              <div class=\"s9-eyebrow s9-mt\">QUIZ · 영상 후 문제 파일</div>\n              <label class=\"s9-field\"><span>문제 파일 (…_Quiz_Claude.json 하나만)</span><input id=\"s9st-e-quizfile\" type=\"file\" accept=\".json,application/json\"></label>\n              <div class=\"s9-quizbox\" id=\"s9st-e-quizbox\">아직 올린 문제 파일이 없습니다. GPT가 만든 3개 파일 중 <b>…_Quiz_Claude.json</b>만 올리면 됩니다 (Answer_Guide.txt는 검토용, Claude_Prompt.txt는 작업 지시서).</div>\n\n              <div class=\"s9-row-gap s9-mt\">\n                <button type=\"button\" class=\"s9-btn s9-btn-primary\" id=\"s9st-e-save\">저장</button>\n                <button type=\"button\" class=\"s9-btn s9-btn-ghost\" id=\"s9st-e-cancel\">취소</button>\n                <button type=\"button\" class=\"s9-btn s9-btn-danger s9-ml-auto\" id=\"s9st-e-delete\" hidden>삭제</button>\n              </div>\n            </div>\n          </div>\n        </div>\n\n        <div class=\"s9-tabpane\" data-pane=\"members\">\n          <div class=\"s9-card\">\n            <div class=\"s9-row-between\">\n              <div class=\"s9-eyebrow\" style=\"padding-top:8px\">PARTICIPANTS</div>\n              <button type=\"button\" class=\"s9-btn s9-btn-ghost s9-btn-sm\" id=\"s9st-members-refresh\">새로고침</button>\n            </div>\n            <div class=\"s9-table-wrap\"><table class=\"s9-table\" id=\"s9st-members\"></table></div>\n            <div class=\"s9-legend\">숫자 = 최근 점수 · 녹색 = 완료 · 붉은색 = 미달 · \"시청\" = 영상만 봄 · 이름 아래는 휴대폰 뒷 4자리 · 회차 뒤 * = 비공개</div>\n          </div>\n        </div>\n      </div>\n    </section>\n  </main>\n\n  <footer class=\"s9-foot\"><button type=\"button\" class=\"s9-link\" id=\"s9st-admin-link\" style=\"font-size:13px;padding:6px 10px\">관리자 페이지</button></footer>\n  <div class=\"s9-toast\" id=\"s9st-toast\" role=\"status\" aria-live=\"polite\"></div>";

function widget(){
/* ========= 설정 ========= */
var SB_URL = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co';
var SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkemNwam9ncXZocWtyYnZ6b3h4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMxNzE0MDIsImV4cCI6MjA5ODc0NzQwMn0.ukrc0ad42lQNy8yJxz8pkkOWu_hUJdtInzvAzyqxmDw';
var BRAND  = 'diagnote';            // 과정 구분값 (training_lessons.brand = member_training.brand)
var LS_MEMBER = 's9-study-member';  // 이 기기에 기억해 둘 참가자 정보
// 참가자용 컬럼 (answer_key 는 서버에서만 읽음)
var LESSON_COLS = 'id,brand,lesson_no,title,video_url,summary,questions,pass_pct,published,published_at,part,system,subsystem,thumbnail_url,duration_sec,quiz_meta,fault_codes,symptoms,category_codes,created_at,updated_at';

// 다이어그램 폴더 (대주제 = 계통, 소주제 = 세부)
// 기준은 사이트 '증상 및 고장코드' 4분야 다이어그램이고, 그 분류표는 s9aauto/s9a 의 data/categories.json 하나로 관리됩니다 (정비사례 분류와 같은 표).
// 화면이 뜰 때 그 파일을 읽어 FOLDERS 를 만들므로, 다이어그램 분류가 바뀌면 이 위젯 폴더도 따라갑니다. 못 읽을 때만 아래 복사본(FOLDERS_FALLBACK)을 씁니다.
// 공통(G)은 다이어그램에 없는 폴더라 항상 여기서 보탭니다. 3단계 상세 항목(예: 엔진 성능 › 엔진 체크등)은 폴더로 쓰지 않고 '정비사례 분류'에서 고릅니다.
var FOLDERS_FALLBACK = [
  { code:'P', name:'파워트레인', en:'Powertrain', systems:[
    { name:'엔진 시스템', en:'Engine System', subs:['엔진 냉각','엔진 성능','누유, 줄어듦','배출 가스'] },
    { name:'변속기 시스템', en:'Transmission System', subs:['변속기 오일 누유','기어 래버 오작동','변속 이상, 체크등'] },
    { name:'하이브리드 및 EV', en:'Hybrid · EV System', subs:['마일드 하이브리드','플러그인 하이브리드','EV 전기차'] } ] },
  { code:'C', name:'섀시', en:'Chassis', systems:[
    { name:'서스펜션 시스템', en:'Suspension System', subs:[] },
    { name:'브레이크 시스템', en:'Brake System', subs:['작동 이상','ABS, DSC','전자식 주차 브레이크'] },
    { name:'스티어링 시스템', en:'Steering System', subs:['무거움, 가벼움, 떨림','시스템 정보 및 경고등','스티어링 컬럼'] },
    { name:'트랜스퍼, 디퍼런셜', en:'Transfer · Differential', subs:['구동축, 조인트','구동 액슬 및 디퍼런셜'] },
    { name:'휠, 타이어 시스템', en:'Wheel · Tire System', subs:[] } ] },
  { code:'B', name:'차체', en:'Body', systems:[
    { name:'실내, 외부 트림, 장식', en:'Trim · Interior', subs:[] },
    { name:'도어, 트렁크, 주유구', en:'Door · Trunk System', subs:['윈도우','도어록','트렁크, 주유구'] },
    { name:'미러, 시트, 경음기', en:'Mirror · Seat · Horn', subs:[] },
    { name:'루프 개방, 컨버터블 탑', en:'Roof · Convertible', subs:['루프 개방 (선루프)','컨버터블, 탑'] },
    { name:'와이퍼, 와셔', en:'Wiper · Washer', subs:[] },
    { name:'안전 에어백 시스템', en:'Airbag / SRS', subs:[] },
    { name:'보안 및 잠금 시스템', en:'Immobilizer · Locking', subs:['핸들잠금, 원격 도어제어','이모빌라이져, 도난방지'] } ] },
  { code:'E', name:'전기', en:'Electrical', systems:[
    { name:'실내 온도 조절 시스템', en:'Temperature Control', subs:['공조기 제어 및 블로워 작동','에어컨, 히터 컨트롤','소음, 악취'] },
    { name:'계기판', en:'Instrument Cluster', subs:['상태 표시등, 서비스 리셋','작동 불능'] },
    { name:'운전자 지원 기능', en:'Driver Assistance', subs:['주차 보조 시스템','자율 주행, 차선 유지','교통, 텔레메틱 신호','카메라 디스플레이'] },
    { name:'정보 및 엔터테이먼트', en:'Infotainment', subs:[] },
    { name:'배터리', en:'Battery System', subs:['충전 시스템','암전류 (방전)','배터리 모니터링'] },
    { name:'라이트', en:'Light', subs:[] },
    { name:'모듈 통신 네트워크', en:'Module Network', subs:[] } ] }
];
var FOLDER_COMMON = { code:'G', name:'공통', en:'General', systems:[
    { name:'진단 기초·방법', en:'Diagnostic Basics', subs:[] },
    { name:'장비·툴', en:'Tools · Equipment', subs:[] },
    { name:'기타', en:'Others', subs:[] } ] };
var FOLDERS = FOLDERS_FALLBACK.concat([FOLDER_COMMON]);
// categories.json → FOLDERS. 계통 안의 항목이 group(소주제 묶음)을 가지면 그 묶음 이름이 소주제, 아니면 항목 이름이 소주제. leaf 계통은 소주제 없음
function foldersFromCats(j){
  if (!j || !Array.isArray(j.areas) || !j.areas.length) return null;
  var out = [];
  j.areas.forEach(function(a){
    if (!a || !a.part || !Array.isArray(a.systems)) return;
    out.push({ code:String(a.part), name:a.name || a.part, en:a.name_en || '', systems:a.systems.filter(function(sy){ return sy && sy.name; }).map(function(sy){
      var subs = [];
      if (!sy.leaf) (sy.items || []).forEach(function(it){ var k = it && (it.group || it.name); if (k && subs.indexOf(k) < 0) subs.push(k); });
      return { name:sy.name, en:sy.name_en || '', subs:subs };
    }) });
  });
  if (!out.length) return null;
  if (!out.some(function(f){ return f.code === 'G'; })) out.push(FOLDER_COMMON);
  return out;
}
function applyCatFolders(){
  return loadCats().then(function(j){ var f = foldersFromCats(j); if (f) FOLDERS = f; return FOLDERS; });
}

var root = document.getElementById('s9st-root');
if (!root) return;
var $  = function(s, el){ return (el || root).querySelector(s); };
var $$ = function(s, el){ return Array.prototype.slice.call((el || root).querySelectorAll(s)); };

if (!window.supabase || !window.supabase.createClient) {
  $('#s9st-boot').textContent = '라이브러리를 불러오지 못했습니다. 페이지를 새로고침해 주세요.';
  return;
}
var sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 's9-study-auth' } });

var S = { member:null, row:null, lessons:[], current:null, player:null, booted:false, unlockTimer:null, ytTimer:null,
          view:'latest', query:'', openSys:{},
          admin:null, adminLessons:[], editing:null, editMeta:{}, quiz:null };

/* ========= 공용 ========= */
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
function pad2(n){ return String(n).padStart(2, '0'); }
function fmtDate(iso){ if (!iso) return '-'; var d = new Date(iso); if (isNaN(d)) return '-'; return d.getFullYear() + '.' + pad2(d.getMonth()+1) + '.' + pad2(d.getDate()); }
function isToday(iso){ if (!iso) return false; var d = new Date(iso), n = new Date(); return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate(); }
function fmtDateTime(iso){ if (!iso) return ''; var d = new Date(iso); if (isNaN(d)) return ''; return fmtDate(iso) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); }
function toLocalInput(iso){ var d = iso ? new Date(iso) : null; if (!d || isNaN(d)) return ''; return d.getFullYear() + '-' + pad2(d.getMonth()+1) + '-' + pad2(d.getDate()) + 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); }
function isScheduled(l){ return !!(l.published && l.published_at && new Date(l.published_at).getTime() > Date.now()); }
function fmtDur(sec){ if (sec == null || isNaN(sec)) return ''; sec = Math.round(sec); var m = Math.floor(sec / 60), s = sec % 60; return m + '분' + (s ? ' ' + s + '초' : ''); }
function fmtSec(sec){ sec = Math.max(0, Math.round(sec || 0)); return pad2(Math.floor(sec / 60)) + ':' + pad2(sec % 60); }
function objOr(v){ return (v && typeof v === 'object' && !Array.isArray(v)) ? v : {}; }
function passOf(l){ return Number(l.pass_pct) || 0; }
function dispTitle(t){ return String(t || '').replace(/_/g, ' '); }
function folderOf(code){ return FOLDERS.filter(function(f){ return f.code === code; })[0] || FOLDERS[FOLDERS.length - 1]; }
function folderPath(l){ var f = folderOf(l.part); var p = [f.name]; if (l.system) p.push(l.system); if (l.subsystem) p.push(l.subsystem); return p.join(' › '); }
// 고장코드·증상 (검색용). 고장코드가 비어 있으면 제목·설명에서 P/B/C/U 코드를 찾아 씀
// 고장코드 형식: P/B/C/U + 숫자 + 3~5자리 (예: P0442, B1234, U0100, P240200). 밑줄·한글 옆에 붙어 있어도 인식
var CODE_RE = /(^|[^0-9A-Za-z])([PBCU][0-3][0-9A-F]{3,5})(?![0-9A-Za-z])/gi;
function extractCodes(text){
  var found = {}, order = [], m, s = String(text || '');
  CODE_RE.lastIndex = 0;
  while ((m = CODE_RE.exec(s)) !== null) { var c = m[2].toUpperCase(); if (!found[c]) { found[c] = 1; order.push(c); } }
  return order;
}
function codesOf(l){ var arr = Array.isArray(l.fault_codes) ? l.fault_codes.filter(Boolean) : []; return arr.length ? arr : extractCodes((l.title || '') + ' ' + (l.summary || '')); }
function symptomsOf(l){ return Array.isArray(l.symptoms) ? l.symptoms.filter(Boolean) : []; }
function normCode(s){ return String(s || '').toUpperCase().replace(/[^0-9A-Z가-힣]/g, ''); }
function hayOf(l){ var f = folderOf(l.part); return ['lesson ' + pad2(l.lesson_no), l.title, l.summary, f.name, l.system, l.subsystem, codesOf(l).join(' '), symptomsOf(l).join(' ')].filter(Boolean).join(' ').toLowerCase(); }
function matchesAll(l, tokens){ var hay = hayOf(l), hayN = normCode(hay); return tokens.every(function(t){ var n = normCode(t); return hay.indexOf(t) >= 0 || (n.length >= 2 && hayN.indexOf(n) >= 0); }); }
function hl(text, tokens){
  var s = esc(text); if (!tokens || !tokens.length) return s;
  tokens.forEach(function(t){ if (!t) return; var re = new RegExp('(' + esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'); s = s.replace(re, '<mark>$1</mark>'); });
  return s;
}
function chipsOf(l){
  return codesOf(l).map(function(c){ return '<span class="s9-chip s9-chip-code">' + esc(c) + '</span>'; })
    .concat(symptomsOf(l).map(function(s){ return '<span class="s9-chip">' + esc(s) + '</span>'; })).join('');
}
function showToast(msg, isErr){
  var t = $('#s9st-toast'); t.textContent = msg; t.classList.toggle('is-err', !!isErr); t.classList.add('is-on');
  clearTimeout(showToast._t); showToast._t = setTimeout(function(){ t.classList.remove('is-on'); }, 3600);
}
function show(name){
  $('#s9st-boot').hidden = true;
  $$('.s9-screen').forEach(function(s){ s.classList.toggle('is-on', s.dataset.screen === name); });
  if (name !== 'lesson') destroyPlayer();
  if (S.booted) { try { root.scrollIntoView({ behavior:'smooth', block:'start' }); } catch(e){} }
  S.booted = true;
}
function loadScript(src){
  return new Promise(function(res, rej){
    var s = document.createElement('script'); s.src = src; s.async = true;
    s.onload = res; s.onerror = rej; document.head.appendChild(s);
  });
}
function waitFor(test, ms){
  return new Promise(function(res, rej){
    var t0 = Date.now();
    (function tick(){ if (test()) return res(); if (Date.now() - t0 > ms) return rej(new Error('timeout')); setTimeout(tick, 120); })();
  });
}

/* ========= 데이터 ========= */
function fetchLessons(all){
  var q = sb.from('training_lessons').select(LESSON_COLS).eq('brand', BRAND);
  if (all) return q.order('lesson_no', { ascending:false });
  return q.eq('published', true).lte('published_at', new Date().toISOString()).order('published_at', { ascending:false, nullsFirst:false }).order('lesson_no', { ascending:false });
}
function normalizeRow(r){
  return { brand:BRAND, member_id:r.member_id, name:r.name || '', watched:objOr(r.watched), completed:objOr(r.completed), scores:objOr(r.scores), progress_pct:r.progress_pct || 0 };
}
function calcProgress(){
  var t = S.lessons.length; if (!t) return 0;
  var d = S.lessons.filter(function(l){ return !!S.row.completed[l.id]; }).length;
  return Math.min(100, Math.round(d / t * 100));
}
function mergeInto(local, remote){
  ['watched','completed'].forEach(function(k){
    Object.keys(remote[k]).forEach(function(id){ if (!local[k][id]) local[k][id] = remote[k][id]; });
  });
  Object.keys(remote.scores).forEach(function(id){
    var a = local.scores[id], b = remote.scores[id];
    if (!b) return;
    if (!a) { local.scores[id] = b; return; }
    if (b.at && (!a.at || b.at > a.at)) local.scores[id] = b;
  });
}
// 시청 기록 저장 (점수·완료는 서버 채점 함수가 기록)
async function saveRow(){
  var r = S.row;
  var cur = await sb.from('member_training').select('watched,completed,scores').eq('brand', BRAND).eq('member_id', r.member_id).maybeSingle();
  if (!cur.error && cur.data) mergeInto(r, normalizeRow(Object.assign({ member_id:r.member_id }, cur.data)));
  r.progress_pct = calcProgress();
  var res = await sb.from('member_training').upsert(
    { brand:BRAND, member_id:r.member_id, name:r.name, watched:r.watched, completed:r.completed, scores:r.scores, progress_pct:r.progress_pct },
    { onConflict:'brand,member_id' });
  if (res.error) { showToast('저장 실패: ' + res.error.message, true); return false; }
  return true;
}

/* ========= 입장 ========= */
function normName(s){ return String(s || '').trim().replace(/\s+/g, ' '); }
function memberIdOf(name, p4){ return name.replace(/\s+/g, '') + '-' + p4; }
async function enter(name, p4, silent){
  name = normName(name); p4 = String(p4 || '').trim();
  if (name.length < 2) { showToast('이름을 2자 이상 입력해 주세요', true); return false; }
  if (!/^\d{4}$/.test(p4)) { showToast('휴대폰 뒷 4자리를 숫자로 입력해 주세요', true); return false; }
  var id = memberIdOf(name, p4);
  var results = await Promise.all([
    sb.from('member_training').select('*').eq('brand', BRAND).eq('member_id', id).maybeSingle(),
    fetchLessons(false)
  ]);
  var m = results[0], l = results[1];
  if (m.error) { showToast('기록을 불러오지 못했습니다: ' + m.error.message, true); return false; }
  if (l.error) { showToast('강의 목록을 불러오지 못했습니다: ' + l.error.message, true); return false; }
  S.lessons = l.data || [];
  S.member = { name:name, p4:p4, id:id };
  S.row = m.data ? normalizeRow(m.data) : { brand:BRAND, member_id:id, name:name, watched:{}, completed:{}, scores:{}, progress_pct:0 };
  if (!m.data) await saveRow();                      // 첫 입장 시 참가자 줄 생성
  try { localStorage.setItem(LS_MEMBER, JSON.stringify({ name:name, p4:p4 })); } catch(e){}
  renderList(); show('list');
  if (!silent) showToast(name + '님, 환영합니다');
  return true;
}
async function refreshLessons(){
  var l = await fetchLessons(false);
  if (!l.error) S.lessons = l.data || [];
}

/* ========= 강의 목록: 최신 학습 + 파트별 ========= */
function lessonStatus(l){
  var r = S.row, sc = r.scores[l.id], n = (l.questions || []).length;
  if (r.completed[l.id]) return { cls:'done', label:'완료' + (sc ? ' · ' + sc.score + '점' : ''), cta:'다시 보기' };
  if (r.watched[l.id])   return { cls:'quiz', label: sc ? ('재도전 · ' + sc.score + '점') : (n ? '문제 풀기' : '시청 완료'), cta: n ? '문제 풀기' : '다시 보기' };
  return { cls:'new', label:'새 수업', cta:'수업 시작' };
}
function metaLine(l){
  var parts = [], codes = codesOf(l), sym = symptomsOf(l);
  if (codes.length) parts.push(codes.join(' '));
  if (sym.length) parts.push(sym.slice(0, 2).join(', ') + (sym.length > 2 ? ' 외' : ''));
  if (l.system) parts.push(l.system + (l.subsystem ? ' › ' + l.subsystem : ''));
  if (l.duration_sec) parts.push(fmtDur(l.duration_sec));
  var n = (l.questions || []).length; parts.push(n ? '문제 ' + n + '개' : '시청만');
  if (l.published_at) parts.push(fmtDate(l.published_at));
  return parts.join(' · ');
}
function lessonRow(l, tokens){
  var st = lessonStatus(l);
  return '<button type="button" class="s9-lesson is-' + st.cls + '" data-id="' + l.id + '">' +
    (l.thumbnail_url ? '<img class="s9-thumb" src="' + esc(l.thumbnail_url) + '" alt="" loading="lazy">' : '<div class="s9-lesson-no">' + pad2(l.lesson_no) + '</div>') +
    '<div class="s9-lesson-body"><div class="s9-lesson-title">' + (l.thumbnail_url ? '<span class="s9-qn">' + pad2(l.lesson_no) + '</span>' : '') + hl(dispTitle(l.title), tokens) + '</div>' +
    '<div class="s9-lesson-meta">' + hl(metaLine(l), tokens) + '</div></div>' +
    '<div class="s9-badge s9-badge-' + st.cls + '">' + esc(st.label) + '</div></button>';
}
function renderList(){
  $('#s9st-greet').textContent = S.member.name + '님';
  var total = S.lessons.length, done = S.lessons.filter(function(l){ return !!S.row.completed[l.id]; }).length;
  var pct = total ? Math.round(done / total * 100) : 0;
  $('#s9st-bar').style.width = pct + '%';
  $('#s9st-bar-label').textContent = '완료 ' + done + ' / ' + total + ' · ' + pct + '%';
  renderBody();
}
// 검색어가 있으면 검색 결과, 없으면 보기 모드(최신 학습 / 전체보기·목차)
function renderBody(){
  var q = S.query.trim();
  var results = $('#s9st-results'), latest = $('#s9st-latest'), groups = $('#s9st-groups'), toc = $('#s9st-toc');
  $('#s9st-q-clear').hidden = !q;
  $$('.s9-seg-btn').forEach(function(b){ b.classList.toggle('is-on', b.dataset.view === S.view); });
  if (q) { results.hidden = false; latest.hidden = true; groups.hidden = true; toc.hidden = true; renderSearch(q); return; }
  results.hidden = true;
  if (S.view === 'toc') { latest.hidden = true; groups.hidden = true; toc.hidden = false; renderToc(); }
  else { toc.hidden = true; latest.hidden = false; groups.hidden = false; renderLatest(); }
}
function renderSearch(q){
  var tokens = q.toLowerCase().split(/[\s,]+/).filter(Boolean);
  var hits = S.lessons.filter(function(l){ return matchesAll(l, tokens); });
  $('#s9st-results').innerHTML = '<div class="s9-eyebrow s9-section-eyebrow">SEARCH · "' + esc(q) + '" · ' + hits.length + '건</div>' +
    (hits.length ? '<div class="s9-lessons">' + hits.map(function(l){ return lessonRow(l, tokens); }).join('') + '</div>'
                 : '<div class="s9-empty">검색 결과가 없습니다. 고장코드(예: P240200)나 증상(예: 경고등), 차종(예: W213)으로 다시 찾아 보세요.</div>');
}
function tocItems(sys, items){
  if (!sys.subs.length) return '<div class="s9-lessons">' + items.map(function(l){ return lessonRow(l); }).join('') + '</div>';
  var by = {}; items.forEach(function(l){ var k = l.subsystem || ''; (by[k] = by[k] || []).push(l); });
  var html = '';
  [''].concat(sys.subs).forEach(function(k){
    if (!by[k]) return;
    html += '<div class="s9-toc-sub">' + esc(k || '계통 전체') + ' · ' + by[k].length + '</div><div class="s9-lessons">' + by[k].map(function(l){ return lessonRow(l); }).join('') + '</div>';
    delete by[k];
  });
  Object.keys(by).forEach(function(k){ html += '<div class="s9-toc-sub">' + esc(k) + ' · ' + by[k].length + '</div><div class="s9-lessons">' + by[k].map(function(l){ return lessonRow(l); }).join('') + '</div>'; });
  return html;
}
function renderToc(){
  var html = '<div class="s9-eyebrow s9-section-eyebrow">ALL LESSONS · 수업 목차 (다이어그램 분류) · ' + S.lessons.length + '편</div>';
  if (!S.lessons.length) html += '<div class="s9-empty">아직 올라온 수업이 없습니다.</div>';
  FOLDERS.forEach(function(fd){
    var inPart = S.lessons.filter(function(l){ return (l.part || 'G') === fd.code; });
    html += '<div class="s9-group"><div class="s9-group-head"><span class="s9-group-code">' + fd.code + '</span><span class="s9-group-name">' + esc(fd.name) + '</span><span class="s9-group-en">' + esc(fd.en) + '</span><span class="s9-group-cnt">' + inPart.length + '편</span></div><div class="s9-toc">';
    fd.systems.forEach(function(sys){
      var items = inPart.filter(function(l){ return l.system === sys.name; });
      var key = fd.code + '|' + sys.name, open = !!S.openSys[key] && items.length > 0;
      html += '<div class="s9-toc-sys' + (items.length ? '' : ' is-empty') + (open ? ' is-open' : '') + '">' +
        '<button type="button" class="s9-toc-row" data-key="' + esc(key) + '"' + (items.length ? '' : ' disabled') + '>' +
        '<span class="s9-toc-name">' + esc(sys.name) + '</span>' + (sys.en ? '<span class="s9-toc-en">' + esc(sys.en) + '</span>' : '') + (sys.subs.length ? '<span class="s9-toc-subs">' + esc(sys.subs.join(' · ')) + '</span>' : '') +
        '<span class="s9-toc-cnt">' + items.length + '</span><span class="s9-toc-chev">' + (open ? '−' : '+') + '</span></button>' +
        (open ? '<div class="s9-toc-body">' + tocItems(sys, items) + '</div>' : '') + '</div>';
    });
    var others = inPart.filter(function(l){ return !fd.systems.some(function(s){ return s.name === l.system; }); });
    if (others.length) html += '<div class="s9-toc-sys is-open"><div class="s9-toc-row"><span class="s9-toc-name">' + esc(others[0].system || '계통 미지정') + '</span><span class="s9-toc-cnt">' + others.length + '</span></div><div class="s9-toc-body"><div class="s9-lessons">' + others.map(function(l){ return lessonRow(l); }).join('') + '</div></div></div>';
    html += '</div></div>';
  });
  $('#s9st-toc').innerHTML = html;
}
function renderLatest(){
  var latestBox = $('#s9st-latest'), groupBox = $('#s9st-groups'), total = S.lessons.length;
  if (!total) {
    latestBox.innerHTML = '<div class="s9-empty">아직 올라온 수업이 없습니다. 새 수업이 올라오면 이곳에 표시됩니다.</div>';
    groupBox.innerHTML = ''; return;
  }
  // 최신 학습 (published_at 기준 가장 최근 1개)
  var latest = S.lessons[0], st = lessonStatus(latest), f = folderOf(latest.part);
  var today = isToday(latest.published_at);
  latestBox.innerHTML =
    '<div class="s9-eyebrow s9-section-eyebrow">LATEST · ' + (today ? '오늘 올라온 수업' : '최신 수업') + '</div>' +
    '<div class="s9-card s9-hero">' +
      (latest.thumbnail_url ? '<img class="s9-hero-img" src="' + esc(latest.thumbnail_url) + '" alt="">' : '') +
      '<div class="s9-hero-body">' +
        '<div class="s9-eyebrow">LESSON ' + pad2(latest.lesson_no) + ' · ' + esc(f.name) + (latest.system ? ' › ' + esc(latest.system) : '') + '</div>' +
        '<h3 class="s9-hero-title">' + esc(dispTitle(latest.title)) + '</h3>' +
        (latest.summary ? '<p class="s9-hero-sum">' + esc(latest.summary) + '</p>' : '') +
        '<div class="s9-chips">' +
          (today ? '<span class="s9-chip s9-chip-today">TODAY</span>' : '') +
          (latest.published_at ? '<span class="s9-chip">' + fmtDate(latest.published_at) + '</span>' : '') +
          (latest.duration_sec ? '<span class="s9-chip">' + fmtDur(latest.duration_sec) + '</span>' : '') +
          '<span class="s9-chip">' + ((latest.questions || []).length ? '문제 ' + latest.questions.length + '개' : '시청만') + '</span>' +
        '</div>' +
        '<div class="s9-hero-foot"><span class="s9-badge s9-badge-' + st.cls + '">' + esc(st.label) + '</span>' +
        '<button type="button" class="s9-btn s9-btn-primary s9-lesson-open" data-id="' + latest.id + '">' + esc(st.cta) + ' →</button></div>' +
      '</div></div>';
  // 지난 교육 자료 — 파트별
  var rest = S.lessons.slice(1);
  if (!rest.length) { groupBox.innerHTML = ''; return; }
  var html = '<div class="s9-eyebrow s9-section-eyebrow">ARCHIVE · 지난 수업 (파트별)</div>';
  FOLDERS.forEach(function(fd){
    var items = rest.filter(function(l){ return (l.part || 'G') === fd.code; });
    if (!items.length) return;
    html += '<div class="s9-group"><div class="s9-group-head"><span class="s9-group-code">' + fd.code + '</span><span class="s9-group-name">' + esc(fd.name) + '</span><span class="s9-group-en">' + esc(fd.en) + '</span><span class="s9-group-cnt">' + items.length + '편</span></div>' +
      '<div class="s9-lessons">' + items.map(lessonRow).join('') + '</div></div>';
  });
  groupBox.innerHTML = html;
}
function findLesson(id){ return S.lessons.filter(function(x){ return String(x.id) === String(id); })[0]; }

/* ========= 강의 화면 ========= */
function openLesson(l){
  S.current = l; destroyPlayer();
  $('#s9st-l-no').textContent = 'LESSON ' + pad2(l.lesson_no) + ' · ' + folderPath(l) + (passOf(l) ? ' · 합격 ' + passOf(l) + '점' : '');
  $('#s9st-l-title').textContent = dispTitle(l.title);
  var sm = $('#s9st-l-summary'); sm.textContent = l.summary || ''; sm.hidden = !l.summary;
  var ch = $('#s9st-l-chips'), chips = chipsOf(l); ch.innerHTML = chips; ch.hidden = !chips;
  show('lesson');
  renderVideo(l);
  renderQuizState();
}
function parseVideo(src){
  src = String(src || '').trim();
  var m = src.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i); if (m) src = m[1];
  var yt = src.match(/(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (yt) return { type:'youtube', id:yt[1] };
  var vm = src.match(/vimeo\.com\/(?:(?:channels\/[\w-]+|groups\/[\w-]+\/videos|album\/\d+\/video|showcase\/\d+\/video|manage\/videos|reviews\/[\w-]+\/videos|video)\/)?(\d{5,})(?:\/([a-f0-9]{8,}))?/i);
  if (vm) {
    var hash = vm[2] || ''; var h = src.match(/[?&]h=([a-f0-9]+)/i); if (h) hash = h[1];
    return { type:'vimeo', id:vm[1], hash:hash, review:/vimeo\.com\/reviews\//i.test(src), manage:/vimeo\.com\/manage\//i.test(src) };
  }
  if (/\.(mp4|webm|ogv|ogg|mov|m4v)(\?|#|$)/i.test(src)) return { type:'file', url:src };
  if (/^https?:\/\//i.test(src)) return { type:'iframe', url:src };
  return { type:'invalid' };
}
function canonicalVimeo(v){ return 'https://vimeo.com/' + v.id + (v.hash ? '/' + v.hash : ''); }
function makeIframe(src){
  var ifr = document.createElement('iframe'); ifr.src = src;
  ifr.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media'; ifr.setAttribute('allowfullscreen', '');
  ifr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  return ifr;
}
async function renderVideo(l){
  var box = $('#s9st-video'), st = $('#s9st-video-status'), v = parseVideo(l.video_url);
  box.innerHTML = ''; st.innerHTML = '';
  var already = !!S.row.watched[l.id];
  var manual = function(){
    st.innerHTML = '<p class="s9-note">영상을 끝까지 보셨다면 아래 버튼을 눌러 주세요.</p><button type="button" class="s9-btn s9-btn-gold s9-btn-block" id="s9st-watched">시청 완료</button>';
  };
  var auto = function(){
    st.innerHTML = '<p class="s9-note">' + (already ? '시청 완료한 영상입니다. 다시 보셔도 됩니다.' : '영상이 끝나면 아래 문제가 자동으로 열립니다.') + '</p>';
  };
  try {
    if (v.type === 'youtube') {
      var el = document.createElement('div'); el.id = 's9st-yt-' + l.id; box.appendChild(el);
      if (!(window.YT && window.YT.Player)) { loadScript('https://www.youtube.com/iframe_api').catch(function(){}); await waitFor(function(){ return window.YT && window.YT.Player; }, 8000); }
      if (S.current !== l) return;
      S.player = { type:'youtube', obj: new window.YT.Player(el.id, {
        videoId: v.id, playerVars: { rel:0, modestbranding:1, playsinline:1 },
        events: { onStateChange: function(e){
          if (e.data === window.YT.PlayerState.ENDED) onEnded();
          clearInterval(S.ytTimer);
          if (e.data === window.YT.PlayerState.PLAYING) S.ytTimer = setInterval(function(){ try { var o = S.player && S.player.obj; if (o && o.getDuration && o.getDuration() > 0 && o.getCurrentTime() / o.getDuration() >= 0.97) onEnded(); } catch(err){} }, 2000);
        } }
      }) };
      auto(); armUnlock(l);
    } else if (v.type === 'vimeo') {
      var ifr = makeIframe('https://player.vimeo.com/video/' + v.id + '?dnt=1' + (v.hash ? '&h=' + v.hash : '')); box.appendChild(ifr);
      if (!(window.Vimeo && window.Vimeo.Player)) { loadScript('https://player.vimeo.com/api/player.js').catch(function(){}); await waitFor(function(){ return window.Vimeo && window.Vimeo.Player; }, 8000); }
      if (S.current !== l) return;
      var p = new window.Vimeo.Player(ifr);
      p.on('ended', onEnded);
      p.on('timeupdate', function(d){ if (d && ((d.percent != null && d.percent >= 0.97) || (d.duration > 0 && d.seconds >= d.duration - 2))) onEnded(); });
      S.player = { type:'vimeo', obj:p };
      auto(); armUnlock(l);
    } else if (v.type === 'file') {
      var vd = document.createElement('video'); vd.controls = true; vd.playsInline = true; vd.setAttribute('playsinline', ''); vd.preload = 'metadata'; vd.src = v.url;
      vd.addEventListener('ended', onEnded);
      vd.addEventListener('timeupdate', function(){ if (vd.duration > 0 && vd.currentTime / vd.duration >= 0.97) onEnded(); });
      box.appendChild(vd); S.player = { type:'file', obj:vd };
      auto(); armUnlock(l);
    } else if (v.type === 'iframe') {
      box.appendChild(makeIframe(v.url));
      if (already) auto(); else manual();
    } else {
      box.innerHTML = '<div class="s9-empty" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:none;border:0;color:#fff">영상 주소가 올바르지 않습니다. 관리자에게 알려 주세요.</div>';
      if (!already) manual();
    }
  } catch (e) {
    if (S.current !== l) return;           // 플레이어 API를 못 불러온 경우: 기본 임베드 + 수동 버튼
    if (v.type === 'youtube') { box.innerHTML = ''; box.appendChild(makeIframe('https://www.youtube.com/embed/' + v.id + '?rel=0&playsinline=1')); }
    if (already) auto(); else manual();
  }
}
// 안전장치: 플레이어 신호가 안 와도 영상 길이의 80%(최소 1분)가 지나면 '문제 열기' 링크를 보여 줌
function armUnlock(l){
  clearTimeout(S.unlockTimer);
  if (!l || S.row.watched[l.id]) return;
  var secs = Math.max(60, Math.round((Number(l.duration_sec) || 600) * 0.8));
  S.unlockTimer = setTimeout(function(){
    if (S.current !== l || S.row.watched[l.id]) return;
    var st = $('#s9st-video-status'); if (!st || $('#s9st-watched')) return;
    st.insertAdjacentHTML('beforeend', '<p class="s9-note">영상을 끝까지 보셨는데 문제가 열리지 않나요? <button type="button" class="s9-link" id="s9st-watched">문제 열기</button></p>');
  }, secs * 1000);
}
function destroyPlayer(){
  clearTimeout(S.unlockTimer); clearInterval(S.ytTimer);
  var p = S.player; S.player = null;
  if (p) { try {
    if (p.type === 'file') { p.obj.pause(); p.obj.removeAttribute('src'); p.obj.load(); }
    else if (p.obj && typeof p.obj.destroy === 'function') p.obj.destroy();
  } catch(e){} }
  var box = $('#s9st-video'); if (box) box.innerHTML = '';
}
// 복습 시점으로 이동
function seekTo(sec){
  var p = S.player; sec = Math.max(0, Number(sec) || 0);
  try {
    if (p && p.type === 'vimeo') { p.obj.setCurrentTime(sec).then(function(){ return p.obj.play(); }).catch(function(){}); }
    else if (p && p.type === 'youtube') { p.obj.seekTo(sec, true); p.obj.playVideo(); }
    else if (p && p.type === 'file') { p.obj.currentTime = sec; p.obj.play().catch(function(){}); }
    else showToast('이 영상은 시점 이동을 지원하지 않습니다. ' + fmtSec(sec) + ' 부분을 찾아 보세요');
  } catch(e){}
  try { $('#s9st-video').scrollIntoView({ behavior:'smooth', block:'center' }); } catch(e){}
}
async function onEnded(){
  var l = S.current; if (!l || S.row.watched[l.id]) return;
  var at = new Date().toISOString();
  S.row.watched[l.id] = at;
  if (!(l.questions || []).length) S.row.completed[l.id] = at;   // 문제 없는 영상은 시청 = 완료
  renderQuizState();
  var ok = await saveRow();
  if (ok) showToast((l.questions || []).length ? '시청 완료! 아래 문제를 풀어 보세요' : '시청 완료! 기록이 저장되었습니다');
  try { $('#s9st-quiz-card').scrollIntoView({ behavior:'smooth', block:'start' }); } catch(e){}
}

/* ========= 문제 ========= */
function optText(l, qid, oid){
  var q = (l.questions || []).filter(function(x){ return x.id === qid; })[0]; if (!q || oid == null) return '';
  var o = (q.options || []).filter(function(x){ return x.id === oid; })[0]; return o ? o.text : '';
}
function renderQuizState(){
  var l = S.current, r = S.row, box = $('#s9st-quiz'), sc = r.scores[l.id], n = (l.questions || []).length;
  if (!n) {
    box.innerHTML = '<p class="s9-note">이 영상에는 등록된 문제가 없습니다. 끝까지 시청하면 완료로 기록됩니다.</p>' +
      (r.completed[l.id] ? '<div class="s9-result is-pass"><div class="s9-result-text">시청 완료 · ' + fmtDate(r.completed[l.id]) + '</div></div>' : '');
    return;
  }
  if (sc && (r.completed[l.id] || sc.attempts)) {
    var passed = !!r.completed[l.id];
    box.innerHTML = '<div class="s9-result ' + (passed ? 'is-pass' : 'is-fail') + '"><div class="s9-result-score">' + sc.score + '<span>점</span></div>' +
      '<div class="s9-result-text">' + (passed ? '이 강의를 완료했습니다' : '아직 합격 기준(' + passOf(l) + '점)에 못 미쳤습니다') +
      ' · 정답 ' + (sc.correct != null ? sc.correct : '-') + '/' + (sc.total || n) + (sc.at ? ' · ' + fmtDate(sc.at) : '') + (sc.attempts > 1 ? ' · ' + sc.attempts + '회 도전' : '') + '</div>' +
      '<div class="s9-row-gap s9-mt" style="justify-content:center"><button type="button" class="s9-btn s9-btn-ghost" id="s9st-retry">' + (passed ? '다시 풀어보기' : '다시 풀기') + '</button><button type="button" class="s9-btn s9-btn-primary" id="s9st-tolist">목록으로</button></div></div>';
    return;
  }
  if (r.watched[l.id]) { renderQuiz(l); return; }
  box.innerHTML = '<div class="s9-locked"><div class="s9-lock-icon">🔒</div><p>영상을 끝까지 시청하면 문제가 열립니다.</p></div>';
}
function renderQuiz(l){
  var qs = l.questions || [];
  $('#s9st-quiz').innerHTML = '<p class="s9-quiz-intro">' + qs.length + '문항 · 문항당 ' + (qs.length ? Math.round(100 / qs.length) : 0) + '점 · 모두 답한 뒤 제출하면 정답과 해설이 열립니다.</p>' +
    qs.map(function(q, i){
      return '<fieldset class="s9-q" data-qid="' + esc(q.id) + '"><legend><span class="s9-qn">Q' + (q.number != null ? q.number : i+1) + '</span>' + (q.difficulty_label ? '<span class="s9-diff">' + esc(q.difficulty_label) + '</span>' : '') + esc(q.prompt) + '</legend>' +
        (q.options || []).map(function(o){
          return '<label class="s9-choice"><input type="radio" name="s9st-q-' + l.id + '-' + esc(q.id) + '" value="' + esc(o.id) + '"><span class="s9-choice-n">' + esc(o.id) + '</span><span>' + esc(o.text) + '</span></label>';
        }).join('') + '</fieldset>';
    }).join('') + '<button type="button" class="s9-btn s9-btn-primary s9-btn-block s9-submit" id="s9st-submit">답안 제출</button>';
}
async function submitQuiz(){
  var l = S.current, qs = l.questions || [], answers = {}, missing = [];
  qs.forEach(function(q, i){
    var sel = $('input[name="s9st-q-' + l.id + '-' + q.id + '"]:checked');
    if (sel) answers[q.id] = sel.value; else missing.push(q);
  });
  if (missing.length) {
    showToast('아직 답하지 않은 문항: ' + missing.map(function(q){ return 'Q' + (q.number != null ? q.number : '?'); }).join(', '), true);
    $$('.s9-q').forEach(function(f){ f.classList.toggle('is-missing', missing.some(function(q){ return q.id === f.dataset.qid; })); });
    var first = $('.s9-q[data-qid="' + missing[0].id + '"]'); if (first) { try { first.scrollIntoView({ behavior:'smooth', block:'center' }); } catch(e){} }
    return;
  }
  var res = await sb.rpc('training_submit', { p_lesson_id:l.id, p_member_id:S.row.member_id, p_name:S.row.name, p_answers:answers });
  if (res.error) { showToast('채점 실패: ' + res.error.message, true); return; }
  var out = res.data || {};
  if (out.member) S.row = normalizeRow(out.member);
  renderResult(l, out);
  showToast(out.pass ? '기록이 저장되었습니다' : '기록이 저장되었습니다. 복습 후 다시 도전해 보세요');
}
function renderResult(l, out){
  var results = out.results || [], pass = !!out.pass, pp = Number(out.pass_pct) || 0;
  var rows = results.map(function(r){
    var q = (l.questions || []).filter(function(x){ return x.id === r.id; })[0] || {};
    var ok = !!r.is_correct;
    var btns = (r.video_review || []).map(function(v){
      return '<button type="button" class="s9-btn s9-btn-xs" data-seek="' + (Number(v.start_seconds) || 0) + '">▶ 영상 다시 보기 ' + esc(v.label || fmtSec(v.start_seconds)) + '</button>';
    }).join('');
    return '<div class="s9-rq ' + (ok ? 'is-ok' : 'is-no') + '">' +
      '<div class="s9-rq-head"><span class="s9-qn">Q' + (r.number != null ? r.number : '') + '</span>' + (q.difficulty_label ? '<span class="s9-diff">' + esc(q.difficulty_label) + '</span>' : '') + '<span class="s9-rq-text">' + esc(q.prompt || '') + '</span><span class="s9-rq-mark">' + (ok ? '정답' : '오답') + '</span></div>' +
      '<div class="s9-rq-ans">내 답: <b>' + esc(r.selected || '-') + '.</b> ' + esc(optText(l, r.id, r.selected)) +
        (ok ? '' : '<br>정답: <b>' + esc(r.correct_option_id || '') + '.</b> ' + esc(optText(l, r.id, r.correct_option_id))) + '</div>' +
      (r.explanation ? '<div class="s9-rq-box"><span class="s9-rq-label">해설</span>' + esc(r.explanation) + '</div>' : '') +
      (!ok && r.option_feedback ? '<div class="s9-rq-box is-fb"><span class="s9-rq-label">내가 고른 보기 풀이</span>' + esc(r.option_feedback) + '</div>' : '') +
      (r.learning_takeaway ? '<div class="s9-rq-box is-take"><span class="s9-rq-label">학습 포인트</span>' + esc(r.learning_takeaway) + '</div>' : '') +
      (btns ? '<div class="s9-rq-btns">' + btns + '</div>' : '') +
      '</div>';
  }).join('');
  $('#s9st-quiz').innerHTML = '<div class="s9-result ' + (pass ? 'is-pass' : 'is-fail') + '"><div class="s9-result-score">' + out.score + '<span>점</span></div>' +
    '<div class="s9-result-text">정답 ' + out.correct + ' / ' + out.total + (pp ? (pass ? ' · 합격 (기준 ' + pp + '점)' : ' · 합격 기준 ' + pp + '점 — 복습 후 다시 도전해 보세요') : '') + (out.attempts > 1 ? ' · ' + out.attempts + '회 도전' : '') + '</div></div>' +
    rows +
    '<div class="s9-row-gap s9-mt"><button type="button" class="s9-btn s9-btn-primary" id="s9st-tolist">목록으로</button><button type="button" class="s9-btn s9-btn-ghost" id="s9st-retry">다시 풀기</button></div>';
  try { $('#s9st-quiz-card').scrollIntoView({ behavior:'smooth', block:'start' }); } catch(e){}
}

/* ========= 관리자 ========= */
async function openAdmin(){
  show('admin');
  var ses = await sb.auth.getSession();
  var session = ses && ses.data ? ses.data.session : null;
  if (session) { S.admin = session.user; await renderAdmin(); }
  else {
    showAdminLogin(S.adminExpired ? '저장돼 있던 로그인이 끝났어요. 관리자 이메일과 비밀번호로 다시 로그인해 주세요.' : '');
    showToast('관리자 로그인 화면입니다');
    try { $('#s9st-ad-email').focus({ preventScroll:true }); } catch(e){}
  }
}
function showAdminLogin(msg){
  $('#s9st-admin-login').hidden = false; $('#s9st-admin-panel').hidden = true;
  var n = document.querySelector('#s9st-admin-login .s9-note');
  if (n) { n.textContent = msg || 'Supabase 프로젝트에 등록된 관리자 계정으로 로그인합니다.'; n.style.color = msg ? '#b42318' : ''; }
}
/* 저장된 로그인이 끝나면(다른 곳에서 로그아웃 등) 안내와 함께 로그인 창을 다시 보여 줌 */
try { sb.auth.onAuthStateChange(function(ev){ if (ev === 'SIGNED_OUT' && !S.adminLeaving) { S.adminExpired = true; S.admin = null; } }); } catch(e){}
async function adminLogin(email, pw){
  if (!email || !pw) { showToast('이메일과 비밀번호를 입력해 주세요', true); return; }
  var res = await sb.auth.signInWithPassword({ email:email, password:pw });
  if (res.error) { showToast(/invalid login/i.test(res.error.message) ? '로그인 실패: 이메일 또는 비밀번호가 맞지 않습니다' : '로그인 실패: ' + res.error.message, true); return; }
  S.admin = res.data.user; S.adminExpired = false; $('#s9st-ad-pw').value = '';
  await renderAdmin();
}
async function adminLogout(){
  S.adminLeaving = true;
  try { await sb.auth.signOut({ scope:'local' }); } finally { S.adminLeaving = false; }   /* 이 페이지만 로그아웃 — 다른 S9 페이지 로그인은 그대로 */
  S.admin = null; S.adminExpired = false;
  $('#s9st-admin-login').hidden = false; $('#s9st-admin-panel').hidden = true;
  showToast('로그아웃했습니다');
}
async function renderAdmin(){
  $('#s9st-admin-login').hidden = true; $('#s9st-admin-panel').hidden = false;
  $('#s9st-admin-email').textContent = (S.admin && S.admin.email) || '';
  await loadAdminLessons(); renderAdminLessons(); closeEditor(); setTab('lessons');
}
async function loadAdminLessons(){
  var res = await fetchLessons(true);
  if (res.error && /jwt|token/i.test(res.error.message)) {
    S.adminLeaving = true; try { await sb.auth.signOut({ scope:'local' }); } catch(e){} S.adminLeaving = false;
    S.admin = null; S.adminLessons = []; showAdminLogin('로그인이 만료됐어요. 다시 로그인해 주세요.'); return;
  }
  if (res.error) { showToast('강의 목록 오류: ' + res.error.message, true); S.adminLessons = []; return; }
  S.adminLessons = res.data || [];
}
function renderAdminLessons(){
  var box = $('#s9st-admin-lessons');
  if (!S.adminLessons.length) { box.innerHTML = '<div class="s9-empty">등록된 강의가 없습니다. "+ 영상 업로드"로 첫 영상을 올려 보세요.</div>'; return; }
  box.innerHTML = S.adminLessons.map(function(l){
    return '<div class="s9-lesson">' +
      (l.thumbnail_url ? '<img class="s9-thumb" src="' + esc(l.thumbnail_url) + '" alt="" loading="lazy">' : '<div class="s9-lesson-no">' + pad2(l.lesson_no) + '</div>') +
      '<div class="s9-lesson-body"><div class="s9-lesson-title">' + (l.thumbnail_url ? '<span class="s9-qn">' + pad2(l.lesson_no) + '</span>' : '') + esc(dispTitle(l.title)) + '</div>' +
      '<div class="s9-lesson-meta">' + esc(folderPath(l)) + (codesOf(l).length ? ' · ' + esc(codesOf(l).join(' ')) : '') + ' · 문제 ' + (l.questions || []).length + '개' + (l.duration_sec ? ' · ' + fmtDur(l.duration_sec) : '') + ' · ' + fmtDate(l.published_at || l.updated_at) + '</div></div>' +
      '<div class="s9-row-gap"><span class="s9-badge ' + (isScheduled(l) ? 's9-badge-quiz' : (l.published ? 's9-badge-done' : 's9-badge-off')) + '">' + (isScheduled(l) ? '예약 · ' + fmtDateTime(l.published_at) : (l.published ? '공개' : '비공개')) + '</span>' +
      '<button type="button" class="s9-btn s9-btn-ghost s9-btn-sm" data-edit="' + l.id + '">수정</button></div></div>';
  }).join('');
}
function setTab(name){
  $$('.s9-tab').forEach(function(t){ t.classList.toggle('is-on', t.dataset.tab === name); });
  $$('.s9-tabpane').forEach(function(p){ p.classList.toggle('is-on', p.dataset.pane === name); });
  if (name === 'members') renderMembers();
}

/* --- 폴더 선택 --- */
function fillSelect(sel, items, current, emptyLabel){
  sel.innerHTML = (emptyLabel ? '<option value="">' + esc(emptyLabel) + '</option>' : '') +
    items.map(function(it){ return '<option value="' + esc(it.value) + '"' + (it.value === current ? ' selected' : '') + '>' + esc(it.label) + '</option>'; }).join('');
}
function renderFolder(part, system, subsystem){
  var partSel = $('#s9st-e-part'), sysSel = $('#s9st-e-system'), subSel = $('#s9st-e-subsystem');
  fillSelect(partSel, FOLDERS.map(function(f){ return { value:f.code, label:f.name + ' (' + f.en + ')' }; }), part || 'P');
  var f = folderOf(partSel.value);
  fillSelect(sysSel, f.systems.map(function(s){ return { value:s.name, label:s.name }; }), system || (f.systems[0] && f.systems[0].name));
  var sys = f.systems.filter(function(s){ return s.name === sysSel.value; })[0];
  var subs = sys ? sys.subs : [];
  $('#s9st-e-sub-wrap').hidden = !subs.length;
  fillSelect(subSel, subs.map(function(s){ return { value:s, label:s }; }), subsystem || '', '선택 안 함 (계통 전체)');
}

/* --- 정비사례 분류 (2026-12-19) — 4분야 다이어그램·정비사례와 같은 코드. 목록은 s9aauto/s9a data/categories.json --- */
var CATS_URL = 'https://cdn.jsdelivr.net/gh/s9aauto/s9a@main/data/categories.json';
var CATS = null, CATS_LOADING = null;
function loadCats(){
  if (CATS) return Promise.resolve(CATS);
  if (!CATS_LOADING) CATS_LOADING = fetch(CATS_URL + '?t=' + Math.floor(Date.now() / 600000)).then(function(r){ return r.ok ? r.json() : null; }).then(function(j){ CATS = j; return j; }).catch(function(){ return null; });
  return CATS_LOADING;
}
function catItems(part){
  var a = CATS && (CATS.areas || []).filter(function(x){ return x.part === part; })[0];
  var out = [];
  (a ? a.systems : []).forEach(function(sy){
    if (sy.leaf || !sy.items.length) out.push({ code:sy.code, name:sy.name, system:sy.name });
    sy.items.forEach(function(it){ if (it.code) out.push({ code:it.code, name:(it.group ? it.group + ' › ' : '') + it.name, system:sy.name }); });
  });
  return out;
}
function pickedCats(){
  var box = $('#s9st-e-cats'); if (!box) return [];
  var other = (box.getAttribute('data-other') || '').split(',').filter(Boolean);
  return $$('#s9st-e-cats input[type=checkbox]:checked').map(function(c){ return c.value; }).concat(other);
}
function renderCats(selected){
  var box = $('#s9st-e-cats'); if (!box) return;
  if (!CATS) {
    box.innerHTML = '<div class="s9-note">분류표를 불러오는 중…</div>';
    loadCats().then(function(j){ if (j) renderCats(selected); else box.innerHTML = '<div class="s9-note is-err">분류표를 불러오지 못했습니다. 저장은 되지만 분류는 비어 있게 됩니다.</div>'; });
    return;
  }
  var part = $('#s9st-e-part').value, items = catItems(part), sel = selected ? selected.slice() : [];
  if (!selected && !(S.editing && S.editing.category_codes && S.editing.category_codes.length)) {   // 새 강의: 계통·세부 이름으로 추천
    var sub = ($('#s9st-e-sub-wrap').hidden ? '' : $('#s9st-e-subsystem').value) || '', sys = $('#s9st-e-system').value || '';
    items.forEach(function(it){ var nm = it.name.split(' › ').pop(); if ((sub && (nm === sub || it.name.indexOf(sub + ' › ') === 0)) || (!sub && it.name === sys)) sel.push(it.code); });
  }
  var inPart = items.map(function(it){ return it.code; });
  var other = sel.filter(function(c){ return inPart.indexOf(c) < 0; });
  box.setAttribute('data-other', other.join(','));   // 다른 파트 코드는 그대로 둠
  var bySys = {}, order = [];
  items.forEach(function(it){ if (!bySys[it.system]) { bySys[it.system] = []; order.push(it.system); } bySys[it.system].push(it); });
  box.innerHTML = order.map(function(sy){
    return '<div class="s9-cat-sys"><div class="s9-cat-sys-name">' + esc(sy) + '</div>' + bySys[sy].map(function(it){
      var label = (it.name === it.system) ? '계통 전체' : it.name;
      return '<label class="s9-check"><input type="checkbox" value="' + esc(it.code) + '"' + (sel.indexOf(it.code) >= 0 ? ' checked' : '') + '> ' + esc(label) + ' <span class="s9-cat-code">' + esc(it.code) + '</span></label>';
    }).join('') + '</div>';
  }).join('') + (other.length ? '<div class="s9-note">다른 파트 분류도 그대로 유지됩니다: ' + esc(other.join(' ')) + '</div>' : '');
}

/* --- 비메오 동기화 --- */
function setSync(msg, cls){ var el = $('#s9st-e-sync-status'); el.textContent = msg; el.className = 's9-note' + (cls ? ' ' + cls : ''); }
function renderThumb(){
  var box = $('#s9st-e-thumb'), m = S.editMeta;
  if (!m.thumbnail_url) { box.hidden = true; return; }
  box.hidden = false; $('#s9st-e-thumb-img').src = m.thumbnail_url;
  $('#s9st-e-thumb-txt').textContent = '썸네일 동기화됨' + (m.duration_sec ? ' · 영상 길이 ' + fmtDur(m.duration_sec) : '') + (m.vimeo_title ? ' · 비메오 제목: ' + m.vimeo_title : '');
}
async function syncVimeo(){
  var inp = $('#s9st-e-video'), v = parseVideo(inp.value);
  if (v.type === 'invalid') { setSync('영상 주소를 확인해 주세요 (http로 시작하는 링크).', 'is-err'); return; }
  if (v.type !== 'vimeo') { setSync('비메오 링크가 아니어서 자동 동기화는 건너뜁니다. 제목·설명은 직접 입력해 주세요.'); return; }
  var canon = canonicalVimeo(v); inp.value = canon;
  var hint = v.review ? ' 리뷰(reviews) 링크라 영상 번호만 가져왔습니다 — 영상이 비공개 링크(unlisted)면 "공유 › 링크"의 vimeo.com/번호/해시 주소가 필요합니다.' : '';
  setSync('비메오에서 정보를 불러오는 중…' + hint);
  var btn = $('#s9st-e-sync'); btn.disabled = true;
  try {
    var res = await fetch('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent(canon) + '&width=640');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    var d = await res.json();
    S.editMeta.thumbnail_url = d.thumbnail_url || null;
    S.editMeta.duration_sec = (d.duration != null) ? Math.round(Number(d.duration)) : null;
    S.editMeta.vimeo_title = d.title || ''; S.editMeta.vimeo_description = d.description || '';
    var t = $('#s9st-e-title'), s = $('#s9st-e-summary');
    if (!t.value.trim() && d.title) t.value = d.title;
    if (!s.value.trim() && d.description) s.value = d.description;
    suggestCodes(); renderThumb();
    setSync('동기화 완료: ' + (d.title || '(제목 없음)') + (S.editMeta.duration_sec ? ' · ' + fmtDur(S.editMeta.duration_sec) : '') + (t.value.trim() !== (d.title || '') && d.title ? ' — 제목은 입력된 값을 유지했습니다' : ''), 'is-ok');
    checkDuration();
  } catch (e) {
    setSync('비메오 정보를 가져오지 못했습니다 (' + e.message + '). 영상이 비공개이거나 리뷰 링크일 수 있습니다 — 비메오 "공유 › 링크"의 vimeo.com/번호(또는 번호/해시) 주소를 쓰거나, 제목·설명을 직접 입력해도 저장됩니다.', 'is-err');
  } finally { btn.disabled = false; }
}
function checkDuration(){
  var q = S.quiz, m = S.editMeta;
  if (!q || !q.quiz_meta || !q.quiz_meta.lesson || !m.duration_sec) return;
  var ref = Number(q.quiz_meta.lesson.video_duration_seconds);
  if (ref && Math.abs(ref - m.duration_sec) > 3) showToast('주의: 문제 파일 기준 영상 길이(' + fmtDur(ref) + ')와 비메오 영상 길이(' + fmtDur(m.duration_sec) + ')가 다릅니다. 복습 시점이 어긋날 수 있습니다', true);
}

/* --- 고장코드·증상 입력 --- */
function splitList(v, upper){
  var seen = {}, out = [];
  String(v || '').split(/[,;\n、]+/).forEach(function(x){ x = x.trim().replace(/\s+/g, ' '); if (upper) x = x.toUpperCase(); if (x && !seen[x]) { seen[x] = 1; out.push(x); } });
  return out;
}
function suggestCodes(){
  var inp = $('#s9st-e-codes'); if (inp.value.trim()) return;
  var found = extractCodes($('#s9st-e-title').value + ' ' + $('#s9st-e-summary').value);
  if (found.length) inp.value = found.join(', ');
}

/* --- 문제 파일(JSON) 가져오기 --- */
function importQuiz(json){
  if (!json || typeof json !== 'object' || Array.isArray(json)) throw new Error('JSON 형식이 아닙니다');
  var qs = json.questions, ak = json.answer_key;
  if (!Array.isArray(qs) || !qs.length) throw new Error('questions 배열이 없습니다. …_Quiz_Claude.json 파일인지 확인해 주세요');
  if (!ak || typeof ak !== 'object') throw new Error('answer_key 가 없습니다');
  var seen = {}, questions = [], answerKey = {}, counts = {};
  qs.forEach(function(q, i){
    var id = String(q.id || '').trim(); if (!id) throw new Error((i+1) + '번째 문항에 id가 없습니다');
    if (seen[id]) throw new Error('문항 id 중복: ' + id); seen[id] = 1;
    var prompt = String(q.prompt || '').trim(); if (!prompt) throw new Error(id + ' 질문(prompt)이 비어 있습니다');
    var opts = Array.isArray(q.options) ? q.options : [];
    if (opts.length < 2) throw new Error(id + ' 보기(options)가 2개 미만입니다');
    var oids = {};
    var options = opts.map(function(o, j){
      var oid = String(o.id || '').trim(), txt = String(o.text || '').trim();
      if (!oid || !txt) throw new Error(id + ' 보기 ' + (j+1) + '에 id 또는 text가 없습니다');
      if (oids[oid]) throw new Error(id + ' 보기 id 중복: ' + oid); oids[oid] = 1;
      return { id:oid, text:txt };
    });
    var key = ak[id];
    if (!key || !key.correct_option_id) throw new Error(id + ' 정답(correct_option_id)이 answer_key에 없습니다');
    if (!oids[key.correct_option_id]) throw new Error(id + ' 정답 ' + key.correct_option_id + '이(가) 보기에 없습니다');
    var num = (q.number != null && !isNaN(Number(q.number))) ? Number(q.number) : (i + 1);
    questions.push({ id:id, number:num, difficulty:q.difficulty || null, difficulty_label:q.difficulty_label || null, prompt:prompt, options:options });
    answerKey[id] = {
      correct_option_id: String(key.correct_option_id),
      explanation: key.explanation || '',
      option_feedback: objOr(key.option_feedback),
      learning_objective: q.learning_objective || '',
      learning_takeaway: key.learning_takeaway || '',
      video_review: (Array.isArray(key.video_review) ? key.video_review : []).filter(function(v){ return v && !isNaN(Number(v.start_seconds)); })
        .map(function(v){ return { start_seconds:Number(v.start_seconds), end_seconds:(v.end_seconds == null ? null : Number(v.end_seconds)), label:v.label || fmtSec(v.start_seconds) }; })
    };
    var dl = q.difficulty_label || q.difficulty || '-'; counts[dl] = (counts[dl] || 0) + 1;
  });
  questions.sort(function(a, b){ return a.number - b.number; });
  var warnings = [];
  if (json.settings && json.settings.question_count && Number(json.settings.question_count) !== questions.length) warnings.push('settings.question_count(' + json.settings.question_count + ')와 실제 문항 수(' + questions.length + ')가 다릅니다');
  var meta = { schema_version:json.schema_version || null, quiz_id:json.quiz_id || null, title:json.title || null, lesson:json.lesson || null, settings:json.settings || null, difficulty_plan:json.difficulty_plan || null };
  return { questions:questions, answer_key:answerKey, quiz_meta:meta, counts:counts, warnings:warnings };
}
function renderQuizBox(){
  var box = $('#s9st-e-quizbox'), q = S.quiz, l = S.editing;
  if (!q) {
    box.innerHTML = l && (l.questions || []).length
      ? '현재 등록된 문제 <b>' + l.questions.length + '개</b>' + (l.quiz_meta && l.quiz_meta.quiz_id ? ' · ' + esc(l.quiz_meta.quiz_id) : '') + ' — 그대로 유지됩니다. 바꾸려면 새 JSON 파일을 올리세요.'
      : '아직 올린 문제 파일이 없습니다. GPT가 만든 3개 파일 중 <b>…_Quiz_Claude.json</b>만 올리면 됩니다 (Answer_Guide.txt는 검토용, Claude_Prompt.txt는 작업 지시서).';
    return;
  }
  var m = q.quiz_meta || {}, ls = m.lesson || {};
  var cnt = Object.keys(q.counts).map(function(k){ return k + ' ' + q.counts[k]; }).join(' · ');
  box.innerHTML = '<b>문제 파일 확인됨</b> — 문항 ' + q.questions.length + '개 (' + esc(cnt) + ')' +
    '<ul>' + (m.quiz_id ? '<li>quiz_id: ' + esc(m.quiz_id) + '</li>' : '') + (m.title ? '<li>제목: ' + esc(m.title) + '</li>' : '') +
    (ls.video_filename ? '<li>영상 파일: ' + esc(ls.video_filename) + (ls.video_duration_seconds ? ' (' + fmtDur(ls.video_duration_seconds) + ')' : '') + '</li>' : '') +
    (ls.timeline_reference ? '<li>복습 시점 기준: ' + esc(ls.timeline_reference) + '</li>' : '') +
    q.warnings.map(function(w){ return '<li style="color:var(--no)">주의: ' + esc(w) + '</li>'; }).join('') + '</ul>' +
    '<button type="button" class="s9-link s9-mt-s" id="s9st-e-qprev-toggle">문항 미리보기 펼치기</button><div class="s9-qprev" id="s9st-e-qprev" hidden>' +
    q.questions.map(function(x){ return '<div class="s9-qprev-item"><b>Q' + x.number + '</b>' + (x.difficulty_label ? ' [' + esc(x.difficulty_label) + ']' : '') + ' ' + esc(x.prompt) + '<small>' + x.options.map(function(o){ return o.id + '. ' + esc(o.text); }).join(' / ') + '</small></div>'; }).join('') + '</div>';
}
function readQuizFile(file){
  if (!file) return;
  if (!/\.json$/i.test(file.name)) { showToast('JSON 파일만 올릴 수 있습니다 (…_Quiz_Claude.json)', true); $('#s9st-e-quizfile').value = ''; return; }
  var fr = new FileReader();
  fr.onload = function(){
    try {
      var json = JSON.parse(String(fr.result || ''));
      S.quiz = importQuiz(json);
      var t = $('#s9st-e-title'); if (!t.value.trim() && S.quiz.quiz_meta.title) t.value = S.quiz.quiz_meta.title;
      suggestCodes(); renderQuizBox(); showToast('문제 ' + S.quiz.questions.length + '개를 확인했습니다');
      checkDuration();
    } catch (e) { S.quiz = null; renderQuizBox(); showToast('문제 파일 오류: ' + e.message, true); $('#s9st-e-quizfile').value = ''; }
  };
  fr.onerror = function(){ showToast('파일을 읽지 못했습니다', true); };
  fr.readAsText(file, 'utf-8');
}

/* --- 강의 편집 --- */
function openEditor(l){
  S.editing = l || null; S.quiz = null;
  S.editMeta = { thumbnail_url: l ? (l.thumbnail_url || null) : null, duration_sec: l ? (l.duration_sec || null) : null, vimeo_title:'', vimeo_description:'' };
  var ed = $('#s9st-editor'); ed.hidden = false;
  $('#s9st-editor-eyebrow').textContent = l ? ('EDIT · LESSON ' + pad2(l.lesson_no)) : 'NEW LESSON · 영상 업로드';
  var nextNo = S.adminLessons.reduce(function(m, x){ return Math.max(m, x.lesson_no || 0); }, 0) + 1;
  $('#s9st-e-video').value = l ? l.video_url : '';
  $('#s9st-e-title').value = l ? l.title : '';
  $('#s9st-e-summary').value = l ? (l.summary || '') : '';
  $('#s9st-e-codes').value = l ? (Array.isArray(l.fault_codes) ? l.fault_codes.join(', ') : '') : '';
  $('#s9st-e-symptoms').value = l ? (Array.isArray(l.symptoms) ? l.symptoms.join(', ') : '') : '';
  if (l) suggestCodes();
  renderFolder(l ? l.part : 'P', l ? l.system : null, l ? l.subsystem : null);
  renderCats(l && Array.isArray(l.category_codes) ? l.category_codes : null);
  $('#s9st-e-no').value = l ? l.lesson_no : nextNo;
  $('#s9st-e-pass').value = l ? passOf(l) : 0;
  $('#s9st-e-pub').checked = l ? !!l.published : true;
  $('#s9st-e-sched').value = (l && isScheduled(l)) ? toLocalInput(l.published_at) : '';
  $('#s9st-e-quizfile').value = '';
  setSync(l ? '링크를 바꾸거나 "정보 불러오기"를 누르면 비메오 정보를 다시 가져옵니다.' : '링크를 붙여넣으면 비메오에서 제목·설명·썸네일·영상 길이를 가져옵니다.');
  renderThumb(); renderQuizBox();
  $('#s9st-e-delete').hidden = !l;
  try { ed.scrollIntoView({ behavior:'smooth', block:'start' }); } catch(e){}
}
function closeEditor(){ $('#s9st-editor').hidden = true; S.editing = null; S.quiz = null; S.editMeta = {}; }
async function saveLesson(){
  var video = $('#s9st-e-video').value.trim(), v = parseVideo(video);
  var title = $('#s9st-e-title').value.trim(), summary = $('#s9st-e-summary').value.trim();
  var part = $('#s9st-e-part').value, system = $('#s9st-e-system').value || null, subsystem = ($('#s9st-e-sub-wrap').hidden ? '' : $('#s9st-e-subsystem').value) || null;
  var no = parseInt($('#s9st-e-no').value, 10), pass = parseInt($('#s9st-e-pass').value, 10), published = $('#s9st-e-pub').checked;
  if (!video || v.type === 'invalid') return showToast('영상 링크를 확인해 주세요', true);
  if (v.type === 'vimeo') video = canonicalVimeo(v);
  if (!title) return showToast('제목을 입력해 주세요 (비메오 "정보 불러오기"로 채울 수 있습니다)', true);
  if (!(no > 0)) return showToast('회차 번호를 입력해 주세요', true);
  if (!(pass >= 0 && pass <= 100)) return showToast('합격 점수는 0~100 사이로 입력해 주세요', true);
  if (!S.editing && !S.quiz && !window.confirm('문제 파일 없이 영상만 등록할까요? (시청만 하면 완료 처리됩니다)')) return;
  var payload = { brand:BRAND, lesson_no:no, title:title, video_url:video, summary:summary || null, part:part, system:system, subsystem:subsystem,
                  fault_codes:splitList($('#s9st-e-codes').value, true), symptoms:splitList($('#s9st-e-symptoms').value, false), category_codes:pickedCats(),
                  thumbnail_url:S.editMeta.thumbnail_url || null, duration_sec:S.editMeta.duration_sec || null, pass_pct:pass, published:published };
  if (S.quiz) { payload.questions = S.quiz.questions; payload.answer_key = S.quiz.answer_key; payload.quiz_meta = S.quiz.quiz_meta; }
  var sched = $('#s9st-e-sched').value;
  if (sched) {
    var when = new Date(sched); if (isNaN(when)) return showToast('공개 예약 시각을 확인해 주세요', true);
    payload.published_at = when.toISOString();
  } else if (S.editing && isScheduled(S.editing)) {
    payload.published_at = new Date().toISOString();           // 예약을 지우면 즉시 공개
  }
  var btn = $('#s9st-e-save'); btn.disabled = true;
  var res = S.editing
    ? await sb.from('training_lessons').update(payload).eq('id', S.editing.id).select(LESSON_COLS).single()
    : await sb.from('training_lessons').insert(payload).select(LESSON_COLS).single();
  btn.disabled = false;
  if (res.error) {
    var msg = (res.error.code === '23505') ? '이미 있는 회차 번호입니다. 다른 번호를 입력해 주세요' : res.error.message;
    return showToast('저장 실패: ' + msg, true);
  }
  showToast(sched && new Date(sched).getTime() > Date.now() ? fmtDateTime(sched) + ' 공개 예약했습니다' : (S.editing ? '수정했습니다' : '새 강의를 등록했습니다'));
  closeEditor(); await loadAdminLessons(); renderAdminLessons();
}
async function deleteLesson(){
  if (!S.editing) return;
  if (!window.confirm(pad2(S.editing.lesson_no) + '회차 "' + S.editing.title + '"를 삭제할까요?\n참가자 기록에 남은 점수는 유지되지만 목록에서 사라집니다.')) return;
  var res = await sb.from('training_lessons').delete().eq('id', S.editing.id);
  if (res.error) return showToast('삭제 실패: ' + res.error.message, true);
  showToast('삭제했습니다'); closeEditor(); await loadAdminLessons(); renderAdminLessons();
}

/* --- 스터디 현황 --- */
async function renderMembers(){
  var tbl = $('#s9st-members');
  tbl.innerHTML = '<tbody><tr><td class="s9-td-dash">불러오는 중…</td></tr></tbody>';
  var res = await sb.from('member_training').select('*').eq('brand', BRAND).order('updated_at', { ascending:false });
  if (res.error) { tbl.innerHTML = '<tbody><tr><td class="s9-td-no">오류: ' + esc(res.error.message) + '</td></tr></tbody>'; return; }
  var rows = res.data || [];
  var lessons = S.adminLessons.slice().sort(function(a, b){ return a.lesson_no - b.lesson_no; });
  if (!rows.length) { tbl.innerHTML = '<tbody><tr><td class="s9-td-dash">아직 참가자가 없습니다.</td></tr></tbody>'; return; }
  var head = '<thead><tr><th>이름</th><th>완료</th>' + lessons.map(function(l){ return '<th title="' + esc(l.title) + '">' + pad2(l.lesson_no) + (l.published ? '' : '*') + '</th>'; }).join('') + '<th>최근</th></tr></thead>';
  var body = rows.map(function(r){
    var w = objOr(r.watched), c = objOr(r.completed), s = objOr(r.scores);
    var p4 = String(r.member_id || '').split('-').pop();
    var done = lessons.filter(function(l){ return !!c[l.id]; }).length;
    return '<tr><td class="s9-td-name">' + esc(r.name || r.member_id) + '<span class="s9-td-sub">' + esc(p4) + '</span></td><td>' + done + '/' + lessons.length + '</td>' +
      lessons.map(function(l){
        var sc = s[l.id];
        if (c[l.id]) return '<td class="s9-td-ok">' + (sc ? sc.score : '✓') + '</td>';
        if (sc) return '<td class="s9-td-no">' + sc.score + '</td>';
        if (w[l.id]) return '<td class="s9-td-w">시청</td>';
        return '<td class="s9-td-dash">–</td>';
      }).join('') + '<td class="s9-td-date">' + fmtDate(r.updated_at) + '</td></tr>';
  }).join('');
  tbl.innerHTML = head + '<tbody>' + body + '</tbody>';
}

/* ========= 이벤트 ========= */
$('#s9st-enter-form').addEventListener('submit', async function(e){
  e.preventDefault();
  var b = $('button[type=submit]', e.target); b.disabled = true;
  try { await enter($('#s9st-in-name').value, $('#s9st-in-p4').value, false); } finally { b.disabled = false; }
});
$('#s9st-in-p4').addEventListener('input', function(e){ e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4); });
$('#s9st-leave').addEventListener('click', function(){
  try { localStorage.removeItem(LS_MEMBER); } catch(e){}
  S.member = null; S.row = null; $('#s9st-in-name').value = ''; $('#s9st-in-p4').value = '';
  show('enter');
});
function onListClick(e){
  var b = e.target.closest('.s9-lesson, .s9-lesson-open'); if (!b) return;
  var l = findLesson(b.dataset.id); if (l) openLesson(l);
}
$('#s9st-latest').addEventListener('click', onListClick);
$('#s9st-groups').addEventListener('click', onListClick);
$('#s9st-results').addEventListener('click', onListClick);
$('#s9st-toc').addEventListener('click', function(e){
  var row = e.target.closest('.s9-toc-row[data-key]');
  if (row) { if (row.disabled) return; S.openSys[row.dataset.key] = !S.openSys[row.dataset.key]; renderToc(); return; }
  onListClick(e);
});
// 검색 · 보기 전환
var qTimer = null;
$('#s9st-q').addEventListener('input', function(e){
  S.query = e.target.value; clearTimeout(qTimer); qTimer = setTimeout(renderBody, 120);
});
$('#s9st-q').addEventListener('keydown', function(e){ if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
$('#s9st-q-clear').addEventListener('click', function(){ S.query = ''; $('#s9st-q').value = ''; renderBody(); $('#s9st-q').focus(); });
$('#s9st-seg').addEventListener('click', function(e){
  var b = e.target.closest('.s9-seg-btn'); if (!b) return;
  S.view = b.dataset.view; if (S.query) { S.query = ''; $('#s9st-q').value = ''; }
  renderBody();
});
$('#s9st-back').addEventListener('click', async function(){ await refreshLessons(); renderList(); show('list'); });
$('#s9st-video-status').addEventListener('click', function(e){ var b = e.target.closest('#s9st-watched'); if (b) { b.disabled = true; onEnded(); } });
$('#s9st-quiz').addEventListener('click', async function(e){
  var t = e.target.closest('button'); if (!t) return;
  var id = t.id;
  if (id === 's9st-submit') { t.disabled = true; try { await submitQuiz(); } finally { t.disabled = false; } }
  else if (id === 's9st-retry') { renderQuiz(S.current); try { $('#s9st-quiz-card').scrollIntoView({ behavior:'smooth', block:'start' }); } catch(err){} }
  else if (id === 's9st-tolist') { await refreshLessons(); renderList(); show('list'); }
  else if (t.dataset.seek != null) seekTo(t.dataset.seek);
});
// 관리자
$('#s9st-admin-link').addEventListener('click', openAdmin);
$('#s9st-admin-back').addEventListener('click', async function(){
  if (S.member) { await refreshLessons(); renderList(); show('list'); } else show('enter');
});
$('#s9st-admin-login-form').addEventListener('submit', async function(e){
  e.preventDefault();
  var b = $('button[type=submit]', e.target); b.disabled = true;
  try { await adminLogin($('#s9st-ad-email').value.trim(), $('#s9st-ad-pw').value); } finally { b.disabled = false; }
});
$('#s9st-logout').addEventListener('click', adminLogout);
$$('.s9-tab').forEach(function(t){ t.addEventListener('click', function(){ setTab(t.dataset.tab); }); });
$('#s9st-new-lesson').addEventListener('click', function(){ openEditor(null); });
$('#s9st-admin-lessons').addEventListener('click', function(e){
  var b = e.target.closest('[data-edit]'); if (!b) return;
  var l = S.adminLessons.filter(function(x){ return String(x.id) === b.dataset.edit; })[0]; if (l) openEditor(l);
});
$('#s9st-e-sync').addEventListener('click', syncVimeo);
$('#s9st-e-video').addEventListener('change', function(){ if ($('#s9st-e-video').value.trim()) syncVimeo(); });
$('#s9st-e-video').addEventListener('paste', function(){ setTimeout(function(){ if ($('#s9st-e-video').value.trim()) syncVimeo(); }, 50); });
$('#s9st-e-title').addEventListener('change', suggestCodes);
$('#s9st-e-summary').addEventListener('change', suggestCodes);
$('#s9st-e-part').addEventListener('change', function(){ renderFolder($('#s9st-e-part').value, null, null); renderCats(pickedCats()); });
$('#s9st-e-system').addEventListener('change', function(){ renderFolder($('#s9st-e-part').value, $('#s9st-e-system').value, null); });
$('#s9st-e-subsystem').addEventListener('change', function(){ renderCats(pickedCats()); });
$('#s9st-e-quizfile').addEventListener('change', function(e){ readQuizFile(e.target.files && e.target.files[0]); });
$('#s9st-e-quizbox').addEventListener('click', function(e){
  if (e.target.id === 's9st-e-qprev-toggle') { var p = $('#s9st-e-qprev'); p.hidden = !p.hidden; e.target.textContent = p.hidden ? '문항 미리보기 펼치기' : '문항 미리보기 접기'; }
});
$('#s9st-e-save').addEventListener('click', saveLesson);
$('#s9st-e-cancel').addEventListener('click', closeEditor);
$('#s9st-e-delete').addEventListener('click', deleteLesson);
$('#s9st-members-refresh').addEventListener('click', renderMembers);

/* ========= 시작 ========= */
(async function init(){
  // 다이어그램 분류표로 폴더를 맞춘다. 1.5초 안에 못 오면 복사본으로 먼저 열고, 오는 대로 목록을 다시 그린다
  var catsDone = false;
  var catsP = applyCatFolders().then(function(){ catsDone = true; });
  await Promise.race([catsP, new Promise(function(r){ setTimeout(r, 1500); })]);
  if (!catsDone) catsP.then(function(){
    if (S.member && $('.s9-screen[data-screen="list"]').classList.contains('is-on')) renderBody();
    if (S.admin && !$('#s9st-editor').hidden) renderFolder($('#s9st-e-part').value, $('#s9st-e-system').value, $('#s9st-e-sub-wrap').hidden ? null : $('#s9st-e-subsystem').value);
  });
  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(LS_MEMBER) || 'null'); } catch(e){}
  /* 주소 끝에 #admin 을 붙이면 바로 관리자 화면 (예: s9a.co.kr/s9study#admin) */
  if (/^#admin/i.test(location.hash)) { S.booted = true; await openAdmin(); return; }
  if (saved && saved.name && saved.p4) { try { if (await enter(saved.name, saved.p4, true)) return; } catch(e){} }
  show('enter');
})();
window.addEventListener('hashchange', function(){ if (/^#admin/i.test(location.hash)) openAdmin(); });
}

function ensureSupabase(cb){
  if (window.supabase && window.supabase.createClient) return cb();
  var existing = document.querySelector('script[data-s9-supabase]');
  if (existing) { existing.addEventListener('load', cb); return; }
  var s = document.createElement('script'); s.src = SUPABASE_JS; s.async = true; s.setAttribute('data-s9-supabase', '1');
  s.onload = cb;
  s.onerror = function(){ var r = document.getElementById(ROOT_ID); if (r) r.innerHTML = '<div class="s9-empty" style="margin:20px">라이브러리를 불러오지 못했습니다. 페이지를 새로고침해 주세요.</div>'; };
  document.head.appendChild(s);
}
function boot(){
  var root = document.getElementById(ROOT_ID);
  if (!root || root.getAttribute('data-s9-booted')) return;
  root.setAttribute('data-s9-booted', '1');
  root.classList.add('s9-study');
  root.innerHTML = TEMPLATE;
  ensureSupabase(widget);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

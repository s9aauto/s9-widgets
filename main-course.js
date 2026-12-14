/* 메인 교육 섹션 — 위젯 본체.
   아임웹 코드 위젯에는 아래 3줄만 둡니다:
     <div id="s9m3-root"></div>
     <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/s9aauto/s9-widgets@main/main-course.css">
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/s9-widgets@main/main-course.js"></script> */
(function(){
var ROOT_ID = 's9m3-root';
var TEMPLATE = "<div class=\"s9m3-band\">\n  <div class=\"s9m3\">\n    <p class=\"s9m3-eyebrow\">S9 Specialist Course<\/p>\n    <h2 class=\"s9m3-h2\">에스나인 자동차 정비 전문가 과정<\/h2>\n    <p class=\"s9m3-sub\">매일의 진단 수업과 전용진단기 자격증 과정으로 수입차 진단 실무를 완성합니다.<\/p>\n\n    <!-- 배선구의 정비 나침반 : 최신 수업 영상 배너 -->\n    <a class=\"s9m3-study\" id=\"s9m3Study\" href=\"https://s9a.co.kr/s9study\">\n      <div class=\"s9m3-study-main\">\n        <p class=\"s9m3-study-eyebrow\">배선구의 정비 나침반 · 믿고 의지할 수 있는 정비 사수<\/p>\n        <h3 class=\"s9m3-study-title\" id=\"s9m3StudyTitle\">새로운 수업 <em>듣기<\/em><\/h3>\n        <p class=\"s9m3-study-lesson\" id=\"s9m3StudyLesson\">정비사의 진단노트 — 새 수업 영상이 올라올 때마다 시청하고, 영상 뒤 학습 확인 문제를 풀어 학습 기록을 남깁니다.<\/p>\n        <div class=\"s9m3-study-meta\" id=\"s9m3StudyMeta\">\n          <span class=\"s9m3-chip\">구독자 전용<\/span>\n          <span class=\"s9m3-chip\">영상 + 학습 확인 문제<\/span>\n          <span class=\"s9m3-chip\">파워트레인 · 섀시 · 차체 · 전기 아카이브<\/span>\n        <\/div>\n        <span class=\"s9m3-study-cta\" id=\"s9m3StudyCta\">나침반 펼치기<\/span>\n      <\/div>\n      <div class=\"s9m3-study-visual\" id=\"s9m3StudyVisual\">\n        <svg class=\"s9m3-study-mark\" viewBox=\"250 269 500 462\" aria-hidden=\"true\"><polygon points=\"364.3,462.27 332.88,423.73 299.73,423.73 393.98,308.09 606.01,308.09 668.86,385.19 718.58,385.19 624.32,269.54 375.67,269.54 250,423.73 281.42,462.27\"/><polygon points=\"667.11,423.73 635.69,462.27 668.84,462.27 499.99,669.45 393.98,539.37 443.71,539.37 499.99,608.42 650.53,423.73 587.7,346.64 412.29,346.64 349.46,423.73 380.87,462.27 552.8,462.27 584.22,423.73 399.21,423.73 430.6,385.19 569.39,385.19 600.79,423.73 499.99,547.41 462.02,500.82 312.83,500.82 499.99,730.46 750,423.73\"/><\/svg>\n        <span class=\"s9m3-play\" aria-hidden=\"true\"><\/span>\n        <span class=\"s9m3-study-label\" id=\"s9m3StudyLabel\">S9 정비연구소 · 배선구의 정비 나침반<\/span>\n      <\/div>\n    <\/a>\n\n    <!-- XIO 전용진단기 활용 자격증 : 강조 카드 -->\n    <a class=\"s9m3-xio\" href=\"https://s9a.co.kr/XIO_lab\">\n      <div class=\"s9m3-xio-main\">\n        <div class=\"s9m3-xio-head\"><span class=\"s9m3-code\">S9-XIO<\/span><span class=\"s9m3-badge\">Certificate · 자격증 과정<\/span><\/div>\n        <p class=\"s9m3-tags\">XENTRY · ISTA · ODIS<\/p>\n        <h3 class=\"s9m3-xio-title\">XIO 전용진단기 활용 자격증<\/h3>\n        <p class=\"s9m3-xio-desc\">전용진단기를 활용해 차량의 진단, 견적, 작업까지 연결합니다.<\/p>\n        <span class=\"s9m3-key\">진단기 사용법을 넘어 실전형 전문가 과정<\/span>\n        <span class=\"s9m3-xio-cta\">자격증 과정 자세히 보기<\/span>\n      <\/div>\n      <div class=\"s9m3-xio-side\">\n        <p class=\"s9m3-xio-side-eyebrow\">Curriculum · 4 Steps<\/p>\n        <ul class=\"s9m3-xio-list\">\n          <li><i>01<\/i>Xentry 벤츠 진단 흐름 이해<\/li>\n          <li><i>02<\/i>Ista BMW 고장진단 및 정비정보 활용<\/li>\n          <li><i>03<\/i>Odis AUDI·VW 진단기 활용 및 매뉴얼<\/li>\n          <li><i>04<\/i>고장코드 진단 테스트플랜 견적 및 작업<\/li>\n        <\/ul>\n        <div class=\"s9m3-xio-brands\"><span>BENZ<\/span><span>BMW<\/span><span>AUDI · VW<\/span><\/div>\n      <\/div>\n    <\/a>\n  <\/div>\n<\/div>";
function section(){
  /* 정비 나침반 배너 — 최신 공개 수업 1개를 읽어 와 문구·썸네일을 채움 (실패하면 기본 문구 유지) */
  var SB_URL = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co';
  var SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkemNwam9ncXZocWtyYnZ6b3h4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMxNzE0MDIsImV4cCI6MjA5ODc0NzQwMn0.ukrc0ad42lQNy8yJxz8pkkOWu_hUJdtInzvAzyqxmDw';
  var BRAND  = 'diagnote';
  var PART   = { P:'파워트레인', C:'섀시', B:'차체', E:'전기', G:'공통' };

  var byId = function(id){ return document.getElementById(id); };
  if (!byId('s9m3Study') || !window.fetch) return;

  function pad2(n){ return String(n).padStart(2, '0'); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function fmtDate(iso){ var d = new Date(iso); return isNaN(d) ? '' : d.getFullYear() + '.' + pad2(d.getMonth()+1) + '.' + pad2(d.getDate()); }
  function isToday(iso){ var d = new Date(iso), n = new Date(); return !isNaN(d) && d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate(); }
  function fmtDur(s){ s = Math.round(Number(s) || 0); if (!s) return ''; var m = Math.floor(s / 60), r = s % 60; return m + '분' + (r ? ' ' + r + '초' : ''); }
  function chip(t, cls){ return '<span class="s9m3-chip' + (cls ? ' ' + cls : '') + '">' + esc(t) + '</span>'; }

  var url = SB_URL + '/rest/v1/training_lessons'
    + '?select=lesson_no,title,thumbnail_url,published_at,duration_sec,part,system,subsystem,questions'
    + '&brand=eq.' + BRAND + '&published=eq.true&published_at=lte.' + encodeURIComponent(new Date().toISOString())
    + '&order=published_at.desc.nullslast,lesson_no.desc&limit=1';

  fetch(url, { headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, Accept: 'application/json' } })
    .then(function(r){ if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function(rows){ var l = rows && rows[0]; if (l) apply(l); })
    .catch(function(){ /* 기본 문구 유지 */ });

  function apply(l){
    var today = isToday(l.published_at);
    byId('s9m3StudyTitle').innerHTML = today ? '오늘의 수업 <em>듣기</em>' : '새로운 수업 <em>듣기</em>';
    byId('s9m3StudyLesson').textContent = 'LESSON ' + pad2(l.lesson_no) + ' · ' + String(l.title || '').replace(/_/g, ' ');
    var chips = [];
    if (today) chips.push(chip('TODAY', 'is-today'));
    if (l.published_at) chips.push(chip(fmtDate(l.published_at)));
    if (l.duration_sec) chips.push(chip(fmtDur(l.duration_sec)));
    var n = Array.isArray(l.questions) ? l.questions.length : 0;
    chips.push(chip(n ? '학습 확인 문제 ' + n + '개' : '영상 시청'));
    chips.push(chip((PART[l.part] || '공통') + (l.system ? ' › ' + l.system : '')));
    byId('s9m3StudyMeta').innerHTML = chips.join('');
    byId('s9m3StudyCta').textContent = today ? '지금 듣기' : '나침반 펼치기';
    byId('s9m3StudyLabel').textContent = 'Lesson ' + pad2(l.lesson_no) + (today ? ' · Today' : ' · New');
    if (l.thumbnail_url) {
      var v = byId('s9m3StudyVisual'), img = document.createElement('img');
      img.src = l.thumbnail_url; img.alt = ''; img.loading = 'lazy';
      img.onload = function(){ v.classList.add('has-thumb'); };
      v.insertBefore(img, v.firstChild);
    }
  }
}
function boot(){
  var root = document.getElementById(ROOT_ID);
  if (!root || root.getAttribute('data-s9-booted')) return;
  root.setAttribute('data-s9-booted', '1');
  root.innerHTML = TEMPLATE;
  section();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

# s9-widgets — S9정비연구소 아임웹 위젯

아임웹 코드 위젯에는 로더 3줄만 두고, 실제 화면·동작은 이 저장소 파일이 jsDelivr로 서빙됩니다.
파일을 고쳐 push 한 뒤 아래 퍼지 주소를 브라우저로 한 번 열면 사이트에 반영됩니다 (아임웹은 손대지 않음).

| 위젯 | 아임웹 페이지 | 파일 | 로더 |
|---|---|---|---|
| 배선구의 정비 나침반 | s9a.co.kr/s9study | `study.css`, `study.js` | 아래 ① |
| 메인 교육 섹션 (나침반 배너 + XIO 자격증) | 메인 페이지 | `main-course.css`, `main-course.js` | 아래 ② |

## ① 나침반 로더
```html
<div id="s9st-root" class="s9-study"></div>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/s9aauto/s9-widgets@main/study.css">
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9-widgets@main/study.js"></script>
```

## ② 메인 교육 섹션 로더
```html
<div id="s9m3-root"></div>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/s9aauto/s9-widgets@main/main-course.css">
<script src="https://cdn.jsdelivr.net/gh/s9aauto/s9-widgets@main/main-course.js"></script>
```

## 수정 반영 (캐시 퍼지)
push 후 브라우저에서 한 번씩 열기:
- https://purge.jsdelivr.net/gh/s9aauto/s9-widgets@main/study.css
- https://purge.jsdelivr.net/gh/s9aauto/s9-widgets@main/study.js
- https://purge.jsdelivr.net/gh/s9aauto/s9-widgets@main/main-course.css
- https://purge.jsdelivr.net/gh/s9aauto/s9-widgets@main/main-course.js

퍼지를 안 하면 최대 12시간 뒤에 반영됩니다. 되돌리기는 GitHub 에서 이전 커밋으로 revert 후 다시 퍼지.

## 데이터
Supabase S9comms — `training_lessons`(수업) · `member_training`(학습 기록) · `training_submit()`(채점 RPC). 정답(answer_key)은 참가자 키로 읽을 수 없음.

## 로더와 .app (2026-12-21)
`study.js`·`main-course.js` 는 바뀌지 않는 로더입니다. 실제 화면은 `study.app.js`·`study.app.css`, `main-course.app.js`·`main-course.app.css` 이고, 로더가 10분마다 바뀌는 주소로 불러옵니다. 고칠 때는 .app 파일을 고치고 그 파일만 퍼지하세요. `study.css`·`main-course.css` 는 예전 위젯 줄 호환용으로 남겨 둔 것이라 고치지 않습니다.

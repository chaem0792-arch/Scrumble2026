# DuFlow (과제관리앱) — 지금까지 완성된 수준

학생들이 만든 결과물(요구사항 명세서, 홈 화면 문서, 로그인·성적확인 시안, 스프린트 로드맵)을
그대로 웹앱으로 옮겼습니다. **안 만든 기능은 새로 만들지 않았고**, 화면마다 🚧 상자와 `TODO` 주석으로 표시했습니다.

## 실행 방법
1. `index.html`(홈 화면)을 크롬으로 엽니다. 오른쪽 위 👤 를 누르면 로그인 화면으로 갑니다.
2. 아무것도 입력하지 않고 **Log In**만 눌러도 체험용 '김듀플' 계정으로 들어갑니다.
   처음 쓰는 아이디를 넣으면 그 이름으로 바로 들어가고, `Sign Up`으로 가입한 아이디는 비밀번호가 맞아야 들어갑니다.
   (데이터는 그 컴퓨터의 브라우저(localStorage)에만 저장됩니다.)

## 파일 구조 (로드맵의 "전체 파일 구조"를 따름)
```
login.html, register.html     로그인 / 회원가입
index.html                    홈 대시보드 (학생들이 만든 홈 화면 파일 그대로)
grade.html                    성적 확인
tasks.html ... meeting.html   🚧 아직 만들 화면 (안내 상자만 있음)
css/style.css                 공통 디자인
js/common.js                  로그인 확인, 사이드바/상단바 그리기, 🚧 안내 상자
js/data.js                    샘플 데이터 (홈 화면 문서·성적 시안의 내용)
assets/                       학생들이 만든 화면 시안 이미지
```

## ✅ 완성된 것 (학생 결과물에 있던 것)
| 화면 | 근거가 된 학생 결과물 |
|---|---|
| 로그인 (`login.html`) | 휴대폰 로그인 시안 이미지 (ASSIGN MANAGEMENT) |
| 회원가입 (`register.html`) — 아이디/비밀번호만 | SRS `REG01_SIGNUP01` |
| 로그인 안 하면 로그인 화면으로 보내기 | 로드맵 Sprint 1 (localStorage isLoggedIn) |
| 사이드바 메뉴 10개, 상단바 | "컴퓨터 홈 화면" 문서 |
| 홈 대시보드: 과제 자동 분류, AI 참여도 표, 제출함, 오늘 일정, 👤 프로필 메뉴 | 학생들이 만든 홈 화면 `index.html` (메뉴 링크만 연결) |
| 성적 확인: 학기 요약 4칸 + 과목별 성적 표 | "듀플로우 성적확인 창" 시안 (`PERF04_GRADECHECK`) |

※ 홈과 성적 화면의 숫자는 모두 **고정된 예시 데이터**(`js/data.js`)입니다.

## 🚧 남은 것 (로드맵 순서)
**Sprint 1 남은 것**
- 모바일 햄버거 메뉴 (지금은 화면이 좁으면 사이드바가 숨기만 함) — `css/style.css` 맨 아래
- 학교 선택 (`REG04_SCHOOL`), 이메일 인증 (`REG03_VERIFY01`), 소셜 로그인 (`REG02_SOCIAL01`)
- 비밀번호 암호화 저장 (`SEC01_ENCRYPTION`), 비밀번호 찾기

**Sprint 2** — `tasks.html` 내 과제, `task-detail.html` 과제 상세, `team.html` 칸반 보드, `calendar.html` 캘린더, 데이터 localStorage 저장

**Sprint 3** — `peer-review.html` 동료 평가, `review-result.html` 평가 결과 차트, `submit.html` 제출함, `professor.html` 교수 뷰

**Sprint 4** — `classify.html` AI 과제 자동 분류, `grade.html` 차트 추가, `settings.html` 설정/다크모드, `search.html` 검색

**로드맵에 아직 없는 것** — `professors.html` 교수 소개 (`PERF07`), `meeting.html` 화상회의 (`CONV01_MEETING`), AI 참여도 점수 실제 계산 (`PERF02`)

## 바이브코딩 팁
- 🚧 페이지 하나를 골라 AI에게 이렇게 부탁해 보세요:
  > "이 파일(tasks.html)의 🚧 안내 상자를 지우고, 거기 적힌 기능을 만들어 줘. css/style.css의 card, btn 클래스와 js/common.js의 renderLayout()은 그대로 써 줘."
- 코드 속 `TODO` 를 검색하면 할 일이 모두 나옵니다.

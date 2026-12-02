// DuFlow 공통 스크립트
// - 로그인 확인 (로드맵 Sprint 1: localStorage isLoggedIn 플래그)
// - 사이드바와 상단바를 모든 페이지에 똑같이 그려 줌 (로드맵의 _sidebar.html 역할)
// - 아직 안 만든 페이지에 "미완성" 안내를 그려 줌

// 사이드바 메뉴: 학생들이 만든 "컴퓨터 홈 화면" 문서의 메뉴 순서 그대로
const MENU = [
  { icon: "🏠", name: "홈", href: "index.html" },
  { icon: "📋", name: "내 과제", href: "tasks.html" },
  { icon: "👥", name: "팀 프로젝트", href: "team.html" },
  { icon: "📖", name: "과제 자동 분류", href: "classify.html" },
  { icon: "📂", name: "제출함", href: "submit.html" },
  { icon: "📅", name: "캘린더", href: "calendar.html" },
  { icon: "👨‍🏫", name: "교수 소개", href: "professors.html" },
  { icon: "📊", name: "성적 확인", href: "grade.html" },
  { icon: "🎥", name: "화상회의", href: "meeting.html" },
  { icon: "⚙", name: "설정", href: "settings.html" },
];

function currentUser() {
  return localStorage.getItem("duflow_currentUser") || "김듀플";
}

// 로그인 안 했으면 login.html 로 보내기
function requireLogin() {
  if (localStorage.getItem("duflow_loggedIn") !== "true") {
    location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem("duflow_loggedIn");
  localStorage.removeItem("duflow_currentUser");
  location.href = "login.html";
}

// 사이드바만 그리기 (홈 index.html 처럼 상단바를 따로 가진 페이지도 씀)
function renderSidebar() {
  const page = location.pathname.split("/").pop() || "index.html";

  const menuHtml = MENU.map(m =>
    `<a href="${m.href}" class="${m.href === page ? "active" : ""}">${m.icon} ${m.name}</a>`
  ).join("");

  document.getElementById("sidebar").innerHTML = `
    <div class="logo">DuFlow</div>
    <nav class="menu">${menuHtml}</nav>
    <div class="pro-box">
      <b>👑 DuFlow Pro</b><br>
      더 강력한 AI 기능 경험하기<br>
      <a href="#" onclick="alert('아직 준비 중이에요!'); return false;"><b>자세히 보기 →</b></a>
      <!-- TODO: DuFlow Pro 안내 페이지 (기획 필요) -->
    </div>`;
}

// 사이드바 + 상단바 그리기
// title: 페이지 제목, sub: 제목 아래 설명
function renderLayout(title, sub) {
  requireLogin();
  renderSidebar();

  // 상단바: 원본 "🔔 ✉ 👤 김듀플" 그대로. 👤 이름을 누르면 로그아웃/동아리 허브 메뉴가 열림
  document.getElementById("topbar").innerHTML = `
    <div>
      ${title ? `<h1>${title}</h1>` : ""}
      ${sub ? `<p>${sub}</p>` : ""}
    </div>
    <div class="top-icons">
      <!-- TODO(Sprint 4): 상단 검색창 → search.html?q= 로 전달 -->
      <span title="알림 (미구현)">🔔</span>
      <span title="메시지 (미구현)">✉</span>
      <span class="user user-menu" onclick="this.classList.toggle('open')">👤 ${currentUser()}
        <span class="dropdown">
          <a href="#" onclick="logout(); return false;">로그아웃</a>
          <a href="../../index.html">← 동아리 허브</a>
        </span>
      </span>
    </div>`;
}

// 아직 안 만든 페이지에 보여 줄 안내 상자
// todos: 이 페이지에서 만들어야 할 기능 목록 (로드맵과 요구사항 명세서에서 가져옴)
function renderTodo(sprint, todos, srsIds) {
  document.getElementById("content").innerHTML = `
    <div class="todo-box">
      <h2>🚧 아직 만들지 않은 화면이에요 <span class="todo-tag">${sprint}</span></h2>
      <p>이 화면에서 만들어야 할 기능:</p>
      <ul>${todos.map(t => `<li>${t}</li>`).join("")}</ul>
      ${srsIds ? `<p style="margin-top:10px;color:#888;font-size:13px">관련 요구사항: ${srsIds}</p>` : ""}
    </div>`;
}

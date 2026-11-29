// 공통 스크립트: 로그인 확인, 왼쪽 메뉴(사이드바) 그리기
// 사이드바 디자인은 학생들이 만든 "첫 화면(웹사이트버전)"을 그대로 따랐습니다.

const NAV = [
  { icon: "🏠", name: "홈", href: "index.html" },
  { icon: "🎤", name: "연습", href: "practice.html" },
  { icon: "📈", name: "기록", href: "history.html" },
  { icon: "⚙️", name: "설정", href: "settings.html" },
];

function currentUser() {
  return localStorage.getItem("aitalk_currentUser") || "김민수";
}

// 호칭 설정(AGT03_TITLE): 설정에서 정한 호칭이 없으면 "이름 님"
function userTitle() {
  return localStorage.getItem("aitalk_userTitle") || `${currentUser()} 님`;
}

function requireLogin() {
  if (localStorage.getItem("aitalk_isLoggedIn") !== "true") location.href = "login.html";
}

function logout() {
  localStorage.removeItem("aitalk_isLoggedIn");
  localStorage.removeItem("aitalk_currentUser");
  location.href = "login.html";
}

function renderSidebar() {
  requireLogin();
  const page = location.pathname.split("/").pop() || "index.html";
  const items = NAV.map(n => {
    const active = n.href === page;
    return `<a href="${n.href}" class="w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition ${
      active ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20" : "hover:bg-slate-800 text-slate-300"
    }"><span class="text-xl">${n.icon}</span>${n.name}</a>`;
  }).join("");

  document.getElementById("sidebar").innerHTML = `
    <div class="flex items-center gap-4 mb-12">
      <div class="w-14 h-14 rounded-2xl bg-indigo-500 flex items-center justify-center text-2xl font-bold shadow-lg shadow-indigo-500/30">AI</div>
      <div><p class="text-slate-400 text-sm">AI 대화 연습</p><h1 class="text-xl font-bold">Conversation</h1></div>
    </div>
    <nav class="space-y-3">${items}</nav>
    <!-- Bottom Profile (학생 원본 그대로). 누르면 로그아웃/동아리 허브 메뉴가 열림 -->
    <div class="mt-auto relative">
      <div id="profileMenu" class="hidden absolute bottom-full mb-2 left-0 right-0 bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden text-sm">
        <a href="#" onclick="logout(); return false;" class="block px-4 py-3 hover:bg-slate-700">로그아웃</a>
        <a href="../../index.html" class="block px-4 py-3 hover:bg-slate-700">← 동아리 허브</a>
      </div>
      <div onclick="document.getElementById('profileMenu').classList.toggle('hidden')" class="cursor-pointer bg-slate-800 rounded-3xl p-4 border border-slate-700">
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-indigo-500 flex items-center justify-center text-xl">🧠</div>
          <div>
            <p class="font-semibold">${currentUser()}</p>
            <p class="text-sm text-slate-400">Lv.12</p>
            <!-- TODO(AGT03_LEV): 레벨을 실제 점수로 계산하기 (지금은 고정값) -->
          </div>
        </div>
      </div>
    </div>`;
}

// 대화 기록(CONV01_HISTORY): localStorage("aitalk_history")에 배열로 저장
function loadHistory() {
  return JSON.parse(localStorage.getItem("aitalk_history") || "[]");
}
function saveHistory(list) {
  localStorage.setItem("aitalk_history", JSON.stringify(list));
}

// 미완성 안내 상자
function todoBox(title, items, srs) {
  return `<div class="border-2 border-dashed border-amber-400/60 bg-amber-400/5 rounded-3xl p-6">
    <h3 class="text-lg font-bold text-amber-300 mb-3">🚧 ${title}</h3>
    <ul class="list-disc pl-5 space-y-1 text-slate-300">${items.map(i => `<li>${i}</li>`).join("")}</ul>
    ${srs ? `<p class="text-xs text-slate-500 mt-3">관련 요구사항: ${srs}</p>` : ""}
  </div>`;
}

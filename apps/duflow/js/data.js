// DuFlow 샘플 데이터
// 학생들이 만든 "컴퓨터 홈 화면" 문서와 "성적 확인 창" 시안에 있던 내용을 그대로 옮겼습니다.
// TODO(Sprint 2): 로드맵대로 이 데이터를 localStorage(JSON)에 저장하고 읽어오도록 바꾸기

const DATA = {
  // 과제 자동 분류 (홈 화면 카드)
  classified: [
    { title: "국어교육론 과제", category: "국어교육" },
    { title: "교육공학 리포트", category: "교육공학" },
  ],

  // AI 참여도 분석 (팀원별)
  participation: [
    { name: "김듀플(나)", score: 92 },
    { name: "이서연", score: 85 },
    { name: "박지훈", score: 78 },
    { name: "최은지", score: 72 },
  ],

  // 제출함
  submissions: [
    { title: "국어교육론 과제", status: "done" },   // ✅ 제출완료
    { title: "교육공학 리포트", status: "planned" }, // ⏳ 제출예정
  ],

  // 오늘 일정
  today: [
    { time: "10:00", text: "국어교육론 과제 마감" },
    { time: "14:00", text: "팀 프로젝트 회의" },
    { time: "17:00", text: "교육공학 리포트 제출" },
  ],

  // 성적 확인 (2024-1학기)
  grades: {
    semester: "2024-1학기",
    gpa: 4.25, earned: 18, total: 72, rank: "12 / 98",
    subjects: [
      { name: "국어교육론 과제", prof: "이상원", credit: 3, grade: "A+", point: 4.5, type: "전공" },
      { name: "교육공학 리포트", prof: "박소연", credit: 3, grade: "A0", point: 4.0, type: "전공" },
      { name: "교육심리학 중간과제", prof: "정민재", credit: 3, grade: "B+", point: 3.5, type: "전공" },
      { name: "교직실무", prof: "최유리", credit: 3, grade: "A+", point: 4.5, type: "전공" },
      { name: "교육과정 및 평가", prof: "김태훈", credit: 3, grade: "A0", point: 4.0, type: "전공" },
      { name: "창의적 글쓰기", prof: "이혜진", credit: 2, grade: "A+", point: 4.5, type: "교양" },
      { name: "대학영어", prof: "정은지", credit: 1, grade: "P", point: null, type: "교양" },
    ],
  },
};

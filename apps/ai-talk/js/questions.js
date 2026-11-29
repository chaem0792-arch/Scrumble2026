// 대화 카테고리와 예시 질문
// 학생들이 Colab(대화연습.ipynb)에서 만든 파이썬 딕셔너리 conversation_categories 를
// 자바스크립트로 그대로 옮겼습니다.
// TODO(AGT02_CONV01): 질문을 더 늘리거나, AI가 질문을 직접 만들어 주게 바꾸기

const conversationCategories = {
  "면접": [
    "자기소개 부탁드립니다.",
    "본인의 장점과 단점은 무엇인가요?",
    "왜 이 회사에 지원하셨나요?",
  ],
  "친구": [
    "오늘 뭐 했어?",
    "요즘 재미있는 거 있어?",
    "주말에 같이 놀래?",
  ],
  "격식 있는 대화": [
    "최근 관심 있게 보고 계신 분야가 있으신가요?",
    "오늘 행사에 참석해 주셔서 감사합니다.",
    "의견을 말씀해 주시면 감사하겠습니다.",
  ],
  "외국어": {
    "영어": [
      "What do you usually do on weekends?",
      "Tell me about yourself.",
      "What is your favorite hobby?",
    ],
    "중국어": [
      "你周末通常做什么？",
      "请介绍一下你自己。",
      "你最喜欢的爱好是什么？",
    ],
    "일본어": [
      "週末は何をしますか？",
      "自己紹介をお願いします。",
      "趣味は何ですか？",
    ],
    "스페인어": [
      "¿Qué haces los fines de semana?",
      "Háblame de ti.",
      "¿Cuál es tu pasatiempo favorito?",
    ],
  },
};

// 화면에 보여 줄 카테고리 카드 정보 (학생들이 만든 첫 화면 디자인 그대로)
const CATEGORY_CARDS = [
  { key: "외국어", icon: "🌍", title: "외국어", desc: "영어·일본어 등 실전 회화 연습", color: "hover:border-indigo-500" },
  { key: "친구", icon: "💬", title: "친구 대화", desc: "자연스러운 일상 대화 연습", color: "hover:border-pink-500" },
  { key: "격식 있는 대화", icon: "🎩", title: "격식 대화", desc: "발표·회의·공식 자리 표현 익히기", color: "hover:border-amber-500" },
  { key: "면접", icon: "🧑‍💼", title: "면접", desc: "실전 질문 기반 답변 훈련", color: "hover:border-emerald-500" },
];

function randomPick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// 파이썬 get_conversation() 을 옮긴 함수
// category: 고른 카테고리, language: 외국어일 때 고른 언어
function getQuestion(category, language) {
  if (category === "외국어") {
    const lang = language || randomPick(Object.keys(conversationCategories["외국어"]));
    return { category, language: lang, question: randomPick(conversationCategories["외국어"][lang]) };
  }
  return { category, question: randomPick(conversationCategories[category]) };
}

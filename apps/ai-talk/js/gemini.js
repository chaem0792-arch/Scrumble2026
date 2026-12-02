// Gemini API 연결 (AGT02_CONV02: AI가 실제로 대답하기)
// =====================================================================
// ★ 여기에 Google AI Studio(https://aistudio.google.com/apikey)에서 받은 키를 붙여 넣으세요.
//   예: const GEMINI_API_KEY = "AIza...";
//   ⚠️ 이 파일은 누구나 볼 수 있어요. 키를 GitHub에 올리면 다른 사람이 쓸 수 있으니
//      올리기 전에 다시 빈칸("")으로 지워 주세요.
// =====================================================================
const GEMINI_API_KEY = "";

// 사용할 모델. 무료 등급에서 쓸 수 있는 가벼운 모델이에요.
// 이름이 바뀌어 오류가 나면 https://ai.google.dev/gemini-api/docs/models 에서 새 이름을 찾아 바꾸세요.
const GEMINI_MODEL = "gemini-flash-latest";

// AI에게 주는 역할 설명 (카테고리, 대화 상대, 상황을 넣어서 만들어요)
function buildSystemPrompt(session) {
  const lines = [
    "너는 학생의 대화 연습을 도와주는 대화 상대야.",
    `연습 종류: ${session.category}`,
  ];
  if (session.language) lines.push(`대화 언어: ${session.language}. 반드시 ${session.language}로만 대답해.`);
  else lines.push("대화 언어: 한국어");
  if (session.partner) lines.push(`너의 역할: ${session.partner}`);
  if (session.situation) lines.push(`상황: ${session.situation}`);
  lines.push(
    `학생을 부르는 호칭: ${userTitle()}`,
    "규칙:",
    "- 실제 사람처럼 역할에 맞는 말투로 자연스럽게 대답해.",
    "- 한 번에 1~3문장으로 짧게 말하고, 대화가 이어지도록 질문을 하나 덧붙여.",
    "- 학생의 대답을 평가하거나 점수를 매기지 마.",
    "- 폭력적이거나 부적절한 내용은 정중하게 다른 이야기로 돌려.",
    "- 학생에게 이름, 학교, 전화번호 같은 개인정보를 묻지 마."
  );
  return lines.join("\n");
}

// 지금까지의 대화를 Gemini 형식으로 바꿔서 보내고, AI의 대답 문장을 돌려줘요.
async function askGemini(session) {
  if (!GEMINI_API_KEY) {
    throw new Error("API 키가 아직 없어요. js/gemini.js 맨 위의 GEMINI_API_KEY 에 키를 넣어 주세요.");
  }

  // Gemini는 대화가 사용자 말로 시작해야 해서, 시작 신호를 하나 넣어 줘요.
  const contents = [{ role: "user", parts: [{ text: "(대화를 시작해 주세요)" }] }];
  for (const m of session.messages) {
    contents.push({ role: m.who === "me" ? "user" : "model", parts: [{ text: m.text }] });
  }

  let res;
  try {
    res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_API_KEY },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: buildSystemPrompt(session) }] },
          contents,
          generationConfig: { temperature: 0.8 },
        }),
      }
    );
  } catch (e) {
    throw new Error("인터넷 연결을 확인해 주세요. AI 서버에 연결하지 못했어요.");
  }

  if (!res.ok) {
    if (res.status === 429) throw new Error("지금 AI를 쓰는 사람이 많아요. 30초~1분 뒤에 다시 보내 주세요. (무료 사용량 한도)");
    if (res.status === 400 || res.status === 401 || res.status === 403) throw new Error("API 키가 올바르지 않아요. js/gemini.js 의 키를 다시 확인해 주세요.");
    if (res.status === 404) throw new Error("모델 이름을 찾을 수 없어요. js/gemini.js 의 GEMINI_MODEL 을 확인해 주세요.");
    if (res.status >= 500) throw new Error("AI 서버가 잠시 바빠요. 조금 뒤에 다시 보내 주세요.");
    throw new Error(`AI 응답을 받지 못했어요. (오류 코드 ${res.status})`);
  }

  const data = await res.json();
  const text = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("").trim();
  if (!text) throw new Error("AI가 이 내용에는 대답하지 않았어요. 다른 말로 다시 보내 볼까요?");
  return text;
}

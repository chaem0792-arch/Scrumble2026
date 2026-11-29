# 스크럼블 동아리 허브

`index.html`을 열면 팀별 웹앱으로 들어갈 수 있는 허브 홈이 나옵니다.

```
index.html          동아리 허브 홈
apps/duflow/        과제관리앱 팀 - DuFlow (시작: login.html)
apps/ai-talk/       AI 대화 연습 팀 - AI Conversation (시작: login.html)
```

- 모든 링크는 상대 경로라서, 폴더째 GitHub 저장소 루트에 올리고 GitHub Pages를 켜면 그대로 동작합니다.
- 각 앱 안의 `README.md`에 완성된 것과 남은 것이 정리돼 있습니다.
- 두 앱은 로그인 정보를 따로 저장합니다(localStorage 키 앞에 `duflow_`, `aitalk_`). 한 앱에서 로그인해도 다른 앱은 따로 로그인해야 합니다.
- 새 팀 앱을 추가하려면 `apps/새이름/` 폴더를 만들고 `index.html`에 카드를 하나 복사해 경로만 바꾸면 됩니다.

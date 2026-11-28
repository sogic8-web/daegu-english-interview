# 대구 초등임용 영어면접 · 실전 연습

대구광역시 공립 초등교사 임용 2차(3일차 영어수업실연 5점 + 영어면접 5점, 공고 제2025-612호)를 대비하는 **모바일 웹앱**입니다.
면접관이 영어로 질문하고, 구상·답변 시간을 재고, 답변을 채점해 모범 답변까지 보여 줍니다.

- 실행 파일: `index.html` (외부 라이브러리·빌드 도구 없이 단독 실행)
- 대상 화면: 390×844 (Android Chrome 세로 화면 기준), 데스크톱에서도 중앙 정렬로 동작
- 모든 기록은 브라우저 `localStorage`에만 저장되며 서버로 전송되지 않습니다.

## 빠른 실행

```bash
# 그냥 열기
open index.html            # 또는 파일을 브라우저로 드래그

# 로컬 서버 (음성인식은 https 또는 localhost에서만 동작)
python3 -m http.server 8000
# → http://localhost:8000
```

> **마이크(음성인식)**: Chrome은 `https://` 또는 `localhost`에서만 마이크를 허용합니다.
> `file://`로 열면 음성인식은 막히고, TTS·타이머·채점·직접 입력은 그대로 동작합니다.
> 배포(GitHub Pages) 주소로 열면 정상 동작합니다.

## 화면 흐름

| 단계 | 내용 |
|---|---|
| 홈 | 연습 모드 4종 · 영역 필터 · 21문항 목록 · 면접 예절(관리번호/종료 인사) · 기록 요약 |
| 1 질의 | 면접관 질문(영어 TTS 0.85x/1.0x/1.1x, 다시 듣기) · 한국어 핵심 요지 토글 · 평가 조건 |
| 2 구상 | 카운트다운 타이머 + 키워드 메모장(건너뛰기 가능) |
| 3 답변 | 실시간 음성인식(en-US) + 직접 입력/수정 · 남은 시간 바 · 30초 경고 · 자동 종료 |
| 4 평가 | 100점 루브릭, WPM·분량·문장 분석, 핵심 개념 커버리지, 개선 조언, 모범 답변(TTS·핵심 표현), AI 심층 평가(선택) |

### 연습 모드
| 모드 | 구상 | 답변 |
|---|---|---|
| 실전 모드 | 5:00 | 5:00 |
| 집중 모드 | 2:00 | 3:00 |
| 즉답 순발력 | 0:30 | 2:00 |
| 자유 연습 | 제한 없음 | 제한 없음 |

## 문제 은행 (21문항 · 4개 영역)

- **초등영어 교수·학습** (6): 말하기 불안, 수준별 지도, 스토리텔링 스키마, 게임 활동 과열·소외, 어휘 기억, 말하기 평가
- **대구 시책·미래교육** (5): IB PYP 탐구 연계, 질문하는 교실, AI 디지털교과서·에듀테크, 다문화·이중언어, 기초학력·1수업 2교사제
- **원어민 협력수업·학부모 소통** (5): Co-teaching 역할·갈등, 조기 사교육 의존, 시험 중심 요구 민원, 영어를 모르는 학부모와 성장 알림, 원어민 교사 생활지도 차이
- **교직관·자기성찰** (5): 강점·보완점, 핵심 가치, 실패 경험, 10년 후 비전, 지원 동기·기여

문항마다 영어 질문, 한국어 핵심 요지, 평가 조건(요구 개수), 구조 힌트 3개, 고득점 모범 답변(142~180단어)과 한국어 요약, 핵심 표현 3개, 채점 키워드가 들어 있습니다.

## 채점 엔진 (API 키 없이 동작)

100점 = 내용 35 + 구조 25 + 언어 20 + 전달력 20

- **내용**: 문항별 핵심 개념 키워드 커버리지, 요구 개수(First/Second/Finally 표지어) 충족, 분량
- **구조**: 두괄식 시작, 표지어 개수, 예시(“For example”), 종료 인사(“That’s all. Thank you.”), 문장 수
- **언어**: 추임새(um/you know), 최다 반복 어휘, 어휘 다양성(TTR), 문장 길이
- **전달력**: WPM(권장 105~155), 목표 시간 대비 실제 발화 시간
- 조언은 수치와 함께 문장으로 생성됩니다(예: “분당 175단어는 빠릅니다…”, “‘confidence’를 5회 반복했습니다…”).

### AI 심층 평가 (선택)
설정에서 **Groq(무료·카드 불필요)**, Gemini, OpenAI 중 하나를 골라 API 키를 넣으면 실제 면접관 관점의 채점, 문장 교정(Before → After), 맞춤 조언, 다음 연습 과제를 추가로 받습니다.

| 제공자 | 모델 | 무료 여부 | 키 발급 |
|---|---|---|---|
| **Groq** | `llama-3.3-70b-versatile` (기본) | 카드 등록 없이 하루 1,000회 | <https://console.groq.com/keys> |
| Gemini | Flash 계열 자동 선택 | 무료 한도 | <https://aistudio.google.com/apikey> |
| OpenAI | `gpt-4o-mini` | 유료 크레딧 | <https://platform.openai.com/api-keys> |

- Groq는 OpenAI 호환 Chat Completions(`https://api.groq.com/openai/v1/chat/completions`)로 호출하며 `response_format: {type:"json_object"}`를 쓰고, JSON 모드를 거부하는 모델이면 일반 응답으로 한 번 더 시도한 뒤 본문에서 JSON을 파싱합니다.
- 키는 제공자별로 나눠 `localStorage`에만 저장되고 서버로 보내지 않습니다. 제공자를 바꿔도 각 키·모델이 그대로 남습니다.
- 401/403(키), 429(한도, Groq는 하루/분당 구분), 404(모델) 오류를 한국어로 안내합니다.

### 연습 기록 초기화
설정 → **연습 기록 초기화**에서 두 단계 확인(→ 취소/전체 기록 지우기)을 거쳐 `history`를 비웁니다. 홈의 연습 횟수·평균 점수·최근 점수가 바로 `0 / – / –`으로 돌아가고, API 키·음성·응시번호 설정은 유지됩니다.

## 파일 구조

```
index.html        배포·실행용 단일 파일 (CSS·JS·문항 데이터 모두 포함)
build.py          src/ 조각을 index.html로 묶는 빌드 스크립트
src/shell.html    HTML 뼈대
src/styles.css    디자인 시스템
src/questions.js  문제 은행 21문항
src/app.js        화면·타이머·TTS/STT·채점·AI 평가
_src/             로컬 검증 스크립트(verify.py, verify2.py, verify3.py, shots.py) — 저장소에는 올리지 않음
```

빌드: `python3 build.py`

## GitHub Pages 배포

1. 공개 저장소를 만듭니다: `sogic8-web/daegu-english-interview`
2. 이 폴더의 `index.html`을 루트에 푸시합니다 (main 브랜치).
3. Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `/ (root)`
4. 주소: `https://sogic8-web.github.io/daegu-english-interview/`

```bash
git init && git add index.html README.md && git commit -m "대구 초등임용 영어면접 앱"
git branch -M main
git remote add origin https://github.com/sogic8-web/daegu-english-interview.git
git push -u origin main
```

## 검증 결과 (2026-11-28)

- Chromium 159, 390×844 모바일 뷰포트에서 홈 → 질의 → 구상 → 답변 → 평가 → 기록 → 설정 → 문제 은행 → 직접 질문 전 화면 순회
- 콘솔 오류 0건, `window.onerror` 0건
- 구상 타이머 종료 시 자동 전환, 음성인식 시작/정지, 영역 필터, 21문항 목록, 기록 저장/상세 확인
- 21문항 모범 답변 자체 채점 83~91점, 핵심 개념 커버리지 21문항 모두 100%
- Groq: 제공자 4종 표시·선택, 키 발급 링크(`target=_blank`), `localStorage` 저장·새로고침 유지, 제공자별 키 분리,
  요청 형식(엔드포인트·Bearer·`llama-3.3-70b-versatile`·`response_format`), 결선 테스트, 429 하루 한도 안내,
  결과 화면 AI 심층평가(JSON 폴백 파싱)까지 확인 — 모두 통과
- 연습 기록 초기화: 2단계 확인·취소 시 유지, 실행 시 `history` 비움, 홈 통계 `0 / – / –` 갱신, 키·설정 보존 — 모두 통과
- 실기기(Android Chrome) 음성인식·TTS 실호출과 실제 Groq 키 호출은 배포 후 확인 필요

## 한계

- 음성인식은 브라우저 Web Speech API라 인터넷 연결이 필요하고, 기기·브라우저에 따라 정확도가 다릅니다(iOS Safari는 14.5+).
- TTS 음성은 기기에 설치된 영어 음성을 사용합니다(목록은 설정에서 선택).
- 채점은 규칙 기반이라 의미의 정교한 평가는 AI 심층 평가(키 입력)가 보완합니다.

/* ============================================================
   대구광역시 초등교사 임용 2차 · 영어면접 문제 은행
   공고 제2025-612호(3일차 영어수업실연 5점 + 영어면접 5점) 기준
   ============================================================ */
'use strict';

const AREAS = [
  { id:'all',           name:'전체',              short:'전체' },
  { id:'teaching',      name:'초등영어 교수·학습', short:'교수·학습' },
  { id:'daegu',         name:'대구 시책·미래교육', short:'대구 시책' },
  { id:'communication', name:'협력수업·학부모 소통', short:'협력·소통' },
  { id:'identity',      name:'교직관·자기성찰',    short:'교직관' }
];

const PRESETS = [
  { id:'real',  name:'실전 모드',   icon:'🎯', prep:300, answer:300, desc:'구상 5분 · 답변 5분', sum:'10분' },
  { id:'focus', name:'집중 모드',   icon:'🧠', prep:120, answer:180, desc:'구상 2분 · 답변 3분', sum:'5분' },
  { id:'quick', name:'즉답 순발력', icon:'⚡', prep:30,  answer:120, desc:'준비 30초 · 답변 2분', sum:'2분 30초' },
  { id:'free',  name:'자유 연습',   icon:'🌱', prep:null, answer:null, desc:'시간 제한 없이', sum:'∞' }
];

/* k: [단어, 한국어 뜻] — 답변에서 확인하는 핵심 개념 */
const QUESTIONS = [
  /* ---------------- 1. 초등영어 교수·학습 ---------------- */
  {
    id:'T1', area:'teaching',
    tags:['말하기 불안','정의적 요인'],
    q:"Many elementary school students feel anxious about speaking English in class and stay silent even when they know the answer. As an English teacher, what three practical strategies would you use to lower their anxiety and build speaking confidence?",
    ko:"말하기 불안으로 침묵하는 학생들의 정의적 여과(affective filter)를 낮추고 발화 자신감을 길러 주는 실천 방안 3가지를, 구체적인 교실 활동과 함께 제시하는 문항입니다. ‘전략 3가지 + 구체적 활동’이 채점의 핵심입니다.",
    cond:'3가지 전략 + 각 전략의 구체적 교실 활동',
    condN:3,
    k:[['affective filter','정의적 여과'],['confiden','자신감'],['mistake','실수 허용'],['pair','짝활동'],['role-play','역할극'],['praise','칭찬'],['recast','리캐스트(간접 교정)'],['safe','안전한 분위기'],['small group','소집단']],
    hints:[
      '도입: “I will use three strategies to lower students’ affective filter.”',
      '전략마다 [근거 이론 1개] + [교실 장면 1개]를 짝지어 말하면 구체성이 살아납니다.',
      '마무리: “These small successes will build their confidence and help them see English as a tool for communication, not a test.”'
    ],
    model:`Thank you for the question. To help anxious students speak, I will use three strategies to lower the affective filter.

First, I will build a mistake-friendly classroom culture. At the beginning of the year, we agree on a class rule: "Mistakes are proof that you are trying," and I share my own English mistakes, so students see that accuracy is not the price of speaking and feel safe enough to try.

Second, I will start every lesson with low-stake pair work and small-group tasks such as information-gap activities and short role-plays with sentence frames. A quiet student can succeed with one line first, and success in a pair is much easier than success in front of the whole class.

Third, I will give feedback through recasting rather than correction. When a student says "He go to school," I respond, "Yes, he goes to school," and praise the message, not the grammar.

These small successes will build their confidence and help them see English as a tool for communication, not a test. That's all. Thank you.`,
    modelKo:'실수를 허용하는 학급 규칙으로 심리적 안전감을 만들고, 문장 틀을 준 짝 활동으로 작은 성공을 경험하게 하며, 직접 교정 대신 리캐스트로 의미를 먼저 칭찬한다는 3단 구조입니다.',
    expr:[['lower the affective filter','정의적 여과를 낮추다'],['low-stake pair work','부담 없는 짝 활동'],['praise the message, not the grammar','문법이 아니라 내용을 칭찬하다']]
  },
  {
    id:'T2', area:'teaching',
    tags:['수준별 지도','혼합 능력'],
    q:"Elementary English classes include students at very different levels, from those who already read English books to those who still struggle with the alphabet. How would you design instruction so that every student experiences growth? Give three strategies.",
    ko:"상·하 수준 차가 큰 학급에서 모든 학생이 성장하도록 수업을 설계하는 방안 3가지를 묻습니다. 같은 목표를 유지하면서 지원과 도전의 정도를 달리하는 ‘과제 층화’가 핵심 개념입니다.",
    cond:'3가지 방안 + 구체적 과제·활동 예시',
    condN:3,
    k:[['tiered','층화 과제'],['level','수준'],['group','모둠'],['station','스테이션'],['sentence frame','문장 틀'],['scaffold','발판'],['exit ticket','출구표'],['feedback','피드백'],['challenge','도전 과제']],
    hints:[
      '핵심 문장: “Keep one communicative goal, and vary the support and the challenge.”',
      '구체 예시는 한 차시 표현(예: “Can I have some water?”)을 정해 상·하위 과제를 대비시키면 좋습니다.',
      '평가로 마무리: “Support should follow evidence, not labels.”'
    ],
    model:`Thank you for the question. In a class with very different levels, my goal is to keep one topic and one communicative goal while varying the support and the challenge.

First, I will use tiered tasks built on the same situation. For example, in a lesson on "Can I have some water?", beginner groups use a picture menu and a sentence frame, while advanced groups order for a whole table and handle a problem in the order.

Second, I will use flexible grouping and learning stations: a teacher-led station for guided practice, a pair station for a role-play, and an independent station with a short listening task. Students move by readiness for that lesson, not by a fixed label.

Third, I will check understanding with a quick exit ticket at the end and give descriptive feedback to each group, so that scaffolding follows evidence, not labels.

When every student works at the edge of their own ability, the gap becomes a starting point rather than a limit. That's all. Thank you.`,
    modelKo:'하나의 의사소통 목표를 두고 과제만 층화하고, 준비도에 따른 유연한 모둠과 스테이션 수업을 운영하며, 출구표로 확인해 근거에 따라 지원한다는 구성입니다.',
    expr:[['tiered tasks','층화 과제'],['flexible grouping','유연한 모둠 편성'],['at the edge of their own ability','각자 능력의 한계 지점에서']]
  },
  {
    id:'T3', area:'teaching',
    tags:['스토리텔링','스키마 활성화'],
    q:"How would you activate students' background knowledge, or schema, before reading a picture book in an elementary English class? Give three specific activities.",
    ko:"그림책 읽기 전에 학생의 배경지식(스키마)을 활성화하는 구체적 활동 3가지를 묻습니다. 예측하기, 경험 연결하기, 핵심 어휘 사전 지도가 대표적인 답안 축입니다.",
    cond:'3가지 구체적 활동 + 수업 장면',
    condN:3,
    k:[['picture walk','그림 훑어보기'],['predict','예측하기'],['experience','경험 연결'],['sentence frame','문장 틀'],['key word','핵심 어휘'],['word web','단어 그물'],['gesture','제스처'],['curiosity','호기심'],['prior knowledge','사전 지식']],
    hints:[
      '읽기 전(pre-reading) 활동임을 분명히 밝히고 시작하세요.',
      '활동마다 학생이 실제로 하는 말(English)을 한 문장씩 인용하면 생생합니다.',
      '마무리: “Their own words and experiences belong in the lesson.”'
    ],
    model:`Thank you for the question. Before reading, I want to activate students' prior knowledge and connect the story to what they already know, so I use three schema-building activities.

First, I do a picture walk. We look at the cover and a few illustrations, and students predict with simple questions: "Who is this? Where are they? What will happen?" Predictions give them a reason to read.

Second, I use personal experience questions linked to the theme. Before a book about a lost toy, students talk in pairs about a time they lost something, using a sentence frame such as "I lost my ___ and I felt ___."

Third, I pre-teach five or six key words through realia, gestures, and a word web, and I let students add words they already know to the same web.

When students see that their own words and experiences belong in the lesson, they read with curiosity instead of anxiety. That's all. Thank you.`,
    modelKo:'표지와 그림으로 예측하는 picture walk, 주제와 연결된 개인 경험 나누기, 실물·제스처·단어 그물로 핵심 어휘를 미리 다지는 세 활동을 제시합니다.',
    expr:[['picture walk','그림 훑어보기'],['realia','실물 자료'],['a reason to read','읽을 이유']]
  },
  {
    id:'T4', area:'teaching',
    tags:['게임 활동','과열·소외 지도'],
    q:"English games can raise energy, but in some classes a few students dominate and get overly excited while others are left out. How would you manage a game activity so that it stays fair, safe, and productive? Give two or three strategies.",
    ko:"게임 활동에서 일부 학생이 과열되고 다른 학생이 소외되는 상황을 관리하는 방안을 묻습니다. 규칙·신호의 사전 약속, 모든 학생에게 역할 부여, 즉각적 모니터링과 조정이 핵심입니다.",
    cond:'2~3가지 방안 + 구체적 규칙·역할 예시',
    condN:3,
    k:[['rule','규칙'],['signal','신호'],['role','역할'],['cooperat','협력'],['monitor','순회 관찰'],['team','모둠'],['fair','공정'],['reflect','성찰'],['quiet','조용한 학생']],
    hints:[
      '문제 상황을 ‘활동 설계의 문제’로 재정의하면 전문성이 드러납니다.',
      '역할 예시(발화자·기록자·시간지기·격려자)를 영어로 또박또박 말하세요.',
      '마무리: “A good game ends with learning, not with noise.”'
    ],
    model:`Thank you for the question. Games work only when every student has a real role, so I plan three things before the activity starts.

First, I set the rules and the volume signal together with the class. We practice "voices at level two," and when I raise my hand, everyone stops and copies me. Clear routines keep the game fair and prevent most problems before they begin.

Second, I give every student a task. In a team game, each member has a role such as speaker, recorder, timekeeper, or encourager, and we give points for cooperation as well as for correct answers. This keeps the loudest student from carrying the team and gives a quiet student a safe way to participate.

Third, I monitor and intervene in the moment. If one team is dominating, I pause, praise the teams that are waiting and listening, and change the grouping for the next round. Afterwards, we reflect for one minute: what helped our team learn?

A good game ends with learning, not with noise. That's all. Thank you.`,
    modelKo:'학급과 함께 규칙과 소리 신호를 정해 연습하고, 발화자·기록자·시간지기 등 모든 학생에게 역할과 협력 점수를 부여하며, 과열 시 즉시 멈추고 칭찬과 모둠 재편으로 조정합니다.',
    expr:[['volume signal','소리 조절 신호'],['points for cooperation','협력 점수'],['in the moment','그 순간에 즉시']]
  },
  {
    id:'T5', area:'teaching',
    tags:['어휘 지도','기억 유지'],
    q:"Students often learn new English words for a test and forget them a week later. How would you help elementary students remember and actually use new vocabulary? Give three strategies.",
    ko:"시험 직후 잊히는 어휘를 오래 기억하고 실제로 사용하게 하는 방안 3가지를 묻습니다. 맥락 제시, 반복적 인출 연습, 의사소통 과제에서의 사용이 핵심 축입니다.",
    cond:'3가지 전략 + 구체적 활동',
    condN:3,
    k:[['context','맥락'],['retriev','인출'],['repeat','반복'],['word wall','단어 벽'],['word book','단어장'],['game','게임'],['communicat','의사소통'],['use','사용'],['review','복습']],
    hints:[
      '“단어 목록 암기”와 대비되는 방법임을 분명히 하세요.',
      '5분 게임(what’s missing, odd one out)처럼 짧고 자주 하는 활동을 예로 드세요.',
      '마무리: “When a word becomes a tool for communication, students own it.”'
    ],
    model:`Thank you for the question. Vocabulary stays when students meet it many times in meaningful situations, so I plan for repetition with purpose.

First, I present new words in context, not as a list. Students meet "delicious" in a short story about a lunch box, hear it in my voice, and see a picture, so the word is attached to a situation and a feeling.

Second, I plan repeated retrieval, not repeated copying. We use a word wall, five-minute games such as "What's missing?" and "Odd one out," and a personal word book where students draw a picture and write their own example sentence.

Third, I connect the words to speaking tasks, so students use them to do something: order food, describe a friend, or solve a problem in a pair. We also start the next class with a two-minute review game, so the words come back.

When a word becomes a tool for communication, students do not just memorize it — they make it their own. That's all. Thank you.`,
    modelKo:'단어를 이야기 맥락 속에서 제시하고, 단어 벽과 5분 게임·개인 단어장으로 반복 인출하며, 음식 주문·친구 묘사 같은 말하기 과제에서 실제로 쓰게 한다는 답안입니다.',
    expr:[['repeated retrieval','반복적 인출'],['in context','맥락 속에서'],['make it their own','자기 것으로 만들다']]
  },
  {
    id:'T6', area:'teaching',
    tags:['과정중심평가','말하기 평가'],
    q:"Speaking is difficult to assess fairly in a large elementary class. How would you assess students' English speaking in a way that is practical, fair, and helpful for learning? Give two or three strategies.",
    ko:"대규모 학급에서 말하기를 실용적·공정하게, 그리고 배움에 도움이 되도록 평가하는 방안을 묻습니다. 사전 루브릭 공유, 수업 중 관찰 체크리스트, 자기평가·녹음 포트폴리오가 핵심입니다.",
    cond:'2~3가지 방안 + 평가 도구 예시',
    condN:3,
    k:[['rubric','루브릭'],['checklist','체크리스트'],['observ','관찰'],['self-assessment','자기평가'],['peer','동료평가'],['recording','녹음'],['feedback','피드백'],['growth','성장']],
    hints:[
      '평가를 ‘수업 후 점수’가 아니라 ‘수업 중 피드백’으로 옮기는 관점을 보여 주세요.',
      '아이 눈높이 루브릭(3단계 그림) 예시를 영어로 짧게 인용하면 좋습니다.',
      '마무리: “Assessment becomes feedback for the next lesson, not a label.”'
    ],
    model:`Thank you for the question. I want assessment to be practical for me and useful for students, so I use three strategies.

First, I share a child-friendly rubric before the activity. Instead of a score, students see three statements: "I can say it with help," "I can say it in a sentence," and "I can keep the conversation going." When students know the target, they aim for it.

Second, I assess during pair work with a simple observation checklist on a tablet or a clipboard. I walk around, listen to four or five pairs each lesson, and record one strength and one next step, so assessment happens during learning rather than after it.

Third, I collect evidence over time through short audio recordings, self-assessment, and peer feedback. Students record a thirty-second role-play, listen to an earlier recording, and notice their own growth.

Assessment then becomes feedback for the next lesson, not a label for the student. That's all. Thank you.`,
    modelKo:'학생 눈높이의 3단계 루브릭을 미리 공유하고, 짝 활동 중 관찰 체크리스트로 강점과 다음 단계를 기록하며, 30초 녹음과 자기평가로 성장을 확인하게 한다는 답안입니다.',
    expr:[['child-friendly rubric','학생 눈높이 루브릭'],['observation checklist','관찰 체크리스트'],['one strength and one next step','강점 하나와 다음 단계 하나']]
  },

  /* ---------------- 2. 대구 시책·미래교육 ---------------- */
  {
    id:'D1', area:'daegu',
    tags:['IB PYP','탐구수업'],
    q:"Daegu has been leading IB education in Korea. How would you connect the IB PYP inquiry approach to your elementary English lessons? Give three specific ways.",
    ko:"대구의 IB PYP 탐구 접근을 초등 영어 수업에 연결하는 방안 3가지를 묻습니다. 중심 아이디어·핵심 개념으로 단원을 설계하고, 학생 주도성(선택·질문)을 부여하며, 학습자상과 연결한 성찰로 마무리하는 구조가 고득점 답안입니다.",
    cond:'3가지 방안 + PYP 요소(중심 아이디어·핵심 개념·학습자상 등)',
    condN:3,
    k:[['central idea','중심 아이디어'],['key concept','핵심 개념'],['inquir','탐구'],['agency','주도성'],['choice','선택'],['question','질문'],['reflect','성찰'],['learner profile','학습자상'],['scaffold','발판']],
    hints:[
      '도입에서 “Inquiry means students use English to ask and answer real questions.”로 프레임을 잡으세요.',
      '중심 아이디어 예시(동물의 생존 방식)를 하나 들어 개념-표현 연결을 보여 주세요.',
      '마무리: “English becomes the language of their thinking.”'
    ],
    model:`Thank you for the question. In an English lesson, inquiry means students use English to ask and answer real questions, so I connect PYP in three ways.

First, I plan around a central idea and key concepts rather than a list of expressions. For a unit on animals, the central idea might be "Animals survive in different ways," and students explore form, function, and connection while practicing "It has...," "It can...," and "It lives...".

Second, I give students agency and choice. They choose an animal, choose how to present it, and write their own inquiry questions on a wonder wall. My role is to model questions and provide language scaffolding, not to give answers.

Third, I close with reflection linked to the learner profile. Students say or write one sentence: "I was an inquirer because I asked..."

English becomes the language of their thinking, and the inquiry gives them something worth saying. That's all. Thank you.`,
    modelKo:'중심 아이디어와 핵심 개념 중심으로 단원을 설계하고, 동물 선택·발표 방식 선택·질문 작성으로 주도성을 부여하며, 학습자상과 연결한 한 문장 성찰로 마무리합니다.',
    expr:[['central idea','중심 아이디어'],['give students agency','학생에게 주도성을 부여하다'],['language scaffolding','언어적 발판']]
  },
  {
    id:'D2', area:'daegu',
    tags:['질문하는 교실','발문'],
    q:"Daegu encourages a 'classroom of questions.' In many English classes, however, only a few confident students ask questions. How would you build a classroom where all students ask questions in English? Give three strategies.",
    ko:"일부 학생만 질문하는 영어 수업에서 모든 학생이 영어로 질문하도록 만드는 방안 3가지를 묻습니다. 질문 문장 틀의 명시적 지도, 모든 학생이 참여하는 구조(생각-짝-나누기, 원더 월), 질문에 대한 교사의 가치 부여가 핵심입니다.",
    cond:'3가지 전략 + 구체적 질문 표현·활동',
    condN:3,
    k:[['question stem','질문 문장 틀'],['think-pair-share','생각-짝-나누기'],['wonder wall','원더 월'],['wait time','대기 시간'],['safe','안전'],['model','시범'],['valu','가치 부여'],['every student','모든 학생']],
    hints:[
      '질문도 ‘가르쳐야 하는 언어 기능’이라는 관점을 먼저 밝히세요.',
      '실제 문장 예: “What does ___ mean?”, “Why do you think ___?”',
      '마무리: “When questions are rewarded with attention, more students ask them.”'
    ],
    model:`Thank you for the question. A classroom of questions begins with safety and scaffolds, so I use three strategies.

First, I teach question-making explicitly. Students keep a question bank in their notebooks with question stems such as "What does ___ mean?", "Why do you think ___?", and "Can you say that again?", and we practice them in a thirty-second pair drill until they are automatic.

Second, I use structures that make asking normal and low-risk. With think-pair-share and a wonder wall, every student writes one question on a sticky note before anyone speaks aloud. I model my own question first, then I read several anonymously and we answer them together. Giving three to five seconds of wait time also makes a real difference.

Third, I respond to questions as valuable, not as interruptions. When a student asks something unexpected, I say "That is a great question," and we look it up together.

When questions are rewarded with attention, more students ask them. That's all. Thank you.`,
    modelKo:'질문 문장 틀을 노트에 두고 30초 짝 연습으로 자동화하고, 생각-짝-나누기와 원더 월로 모든 학생이 먼저 질문을 적게 하며, 예상 밖 질문을 칭찬하고 함께 찾아봄으로써 질문에 가치를 부여합니다.',
    expr:[['question stems','질문 문장 틀'],['wonder wall','질문 게시판'],['wait time','대기 시간']]
  },
  {
    id:'D3', area:'daegu',
    tags:['AI 디지털교과서','에듀테크'],
    q:"AI digital textbooks and edtech tools are spreading in elementary English classes. How would you use them to improve learning without losing the human side of teaching? Give three strategies.",
    ko:"AI 디지털교과서·에듀테크를 활용하되 교사의 인간적 연결(High-Touch)을 잃지 않는 방안 3가지를 묻습니다. 개별화 연습, 데이터를 형성평가 근거로 활용, 화면 이후의 상호작용·디지털 시민성 지도가 축입니다.",
    cond:'3가지 전략 + High-Touch 관점',
    condN:3,
    k:[['individual','개별화'],['pronunciation','발음'],['adaptive','적응형'],['data','데이터'],['dashboard','대시보드'],['formative','형성평가'],['high-touch','하이터치'],['interaction','상호작용'],['digital citizen','디지털 시민성']],
    hints:[
      '“기술=연습과 근거, 교사=관계와 판단”이라는 역할 구분으로 시작하면 명확합니다.',
      '데이터를 서열이 아닌 지원 계획으로 쓴다고 강조하세요.',
      '마무리: “Technology should shorten the distance to English, not to the teacher.”'
    ],
    model:`Thank you for the question. I see technology as a tool for practice and evidence, and the teacher as the one who builds relationship, so I use three strategies.

First, I use AI tools for individualized practice that a single teacher cannot provide: pronunciation feedback for each student, adaptive vocabulary review, and short speaking missions that students can repeat without embarrassment.
Second, I use the data as formative evidence, not as a ranking. The dashboard tells me who needs help with a specific sound or phrase, and I use that to plan tomorrow's small-group support.

Third, I protect high-touch time and real interaction. After every screen activity, students talk to a partner or to me, explain what they learned, and reflect on how they used the device. I also teach digital citizenship explicitly, such as screen time and respectful online language.

Technology should shorten the distance between a student and English, not between a student and the teacher. That's all. Thank you.`,
    modelKo:'AI로 발음·어휘 개별 연습을 제공하고, 대시보드 데이터를 서열이 아닌 내일의 소집단 지원 근거로 쓰며, 화면 활동 뒤에는 반드시 짝·교사와 말하고 성찰하는 하이터치 시간을 지킵니다.',
    expr:[['adaptive vocabulary review','적응형 어휘 복습'],['formative evidence','형성평가 근거'],['high-touch time','인간적 접촉 시간']]
  },
  {
    id:'D4', area:'daegu',
    tags:['다문화','이중언어'],
    q:"Your class includes students from multicultural and bilingual families. How would you support their English learning and help them feel that their language and culture are an asset? Give three strategies.",
    ko:"다문화·이중언어 가정 학생의 영어 학습을 지원하고, 그들의 언어와 문화가 자산임을 느끼게 하는 방안 3가지를 묻습니다. 시각 자료·문장 틀·모국어 허용, 버디 제도와 역할 부여, 문화를 수업 내용으로 다루기가 핵심입니다.",
    cond:'3가지 방안 + 구체적 지원 장면',
    condN:3,
    k:[['visual','시각 자료'],['sentence frame','문장 틀'],['first language','모국어'],['bilingual','이중언어'],['buddy','버디'],['role','역할'],['culture','문화'],['identity','정체성'],['inclus','포용']],
    hints:[
      '모국어를 ‘걸림돌’이 아니라 ‘디딤돌’로 규정하는 한 문장을 넣으세요.',
      '버디·역할 부여는 소외 예방과 발화 기회를 동시에 준다는 점을 설명하세요.',
      '마무리: “When a student’s identity is welcomed, participation grows.”'
    ],
    model:`Thank you for the question. For students from multicultural families, English class can be a place of confidence or of shame, so I plan three things.

First, I provide language support with visuals, gestures, and sentence frames, and I allow the use of their first language for thinking and for clarifying meaning. A bilingual glossary in their notebook is a bridge, not a crutch.

Second, I build a buddy system and small-group routines so that a new student always has one named partner and one clear role. This is a simple inclusive routine that lowers anxiety and prevents isolation.

Third, I treat their language and culture as content. Students can teach the class a greeting, a song, or a festival from their family's culture in simple English, and we add those words to our word wall.

When a student's identity is welcomed in the lesson, motivation and participation grow. That's all. Thank you.`,
    modelKo:'그림·문장 틀과 모국어 허용으로 의미를 잡게 하고, 버디와 역할 부여로 소외를 막으며, 가정의 인사말·노래·축제를 영어 수업 내용으로 초대해 정체성을 환영합니다.',
    expr:[['a bridge, not a crutch','목발이 아닌 다리'],['named partner','짝을 정해 준 동반자'],['identity is welcomed','정체성이 환영받는']]
  },
  {
    id:'D5', area:'daegu',
    tags:['기초학력','1수업 2교사제'],
    q:"Daegu runs a 'one class, two teachers' system and a basic academic skills support plan. How would you use a co-teacher to guarantee basic English skills for lower-level students? Give three strategies.",
    ko:"1수업 2교사제 협력교사와 함께 기초학력이 부족한 학생의 영어 기초를 보장하는 방안 3가지를 묻습니다. 조기 진단과 정보 공유, 활동별 역할 분담(스테이션), 단원 후 공동 점검과 수정이 핵심입니다.",
    cond:'3가지 전략 + 협력교사와의 구체적 역할 분담',
    condN:3,
    k:[['diagnos','진단'],['phonic','파닉스'],['station','스테이션'],['role','역할 분담'],['co-plan','공동 계획'],['consisten','일관성'],['small group','소집단'],['review','점검'],['basic','기초']],
    hints:[
      '“지원은 즉흥이 아니라 계획”이라는 문장으로 시작하면 좋습니다.',
      '스테이션 수업의 3개 코너를 구체적으로 설명하세요.',
      '마무리: “Two adults who share the same goal.”'
    ],
    model:`Thank you for the question. With a co-teacher, the most important thing is that our support is planned, not improvised, so I use three strategies.

First, we co-plan and diagnose early. In the first weeks, we check letter-sound knowledge, sight words, and basic expressions with a short individual check, and we share the results, so both of us know exactly which students need what.

Second, we divide roles by activity. In a station lesson, I lead the speaking station, my co-teacher leads a guided phonics and vocabulary station for the students who need it, and a third independent station uses listening tasks. We agree on the language and the feedback we will use before class, so students hear consistent messages.

Third, we review together after each unit: which students moved, which need small-group support, and what we will change.

Basic skills are guaranteed by consistent small steps and by two adults who share the same goal. That's all. Thank you.`,
    modelKo:'학기 초 문자-소리 지식과 기본 표현을 짧게 진단해 결과를 공유하고, 스테이션 수업에서 말하기·파닉스·듣기를 역할 분담하며, 단원 후 함께 점검해 다음 계획을 바꿉니다.',
    expr:[['letter-sound knowledge','문자와 소리의 관계'],['planned, not improvised','즉흥이 아닌 계획된'],['consistent messages','일관된 메시지']]
  },

  /* ---------------- 3. 원어민 협력수업·학부모 소통 ---------------- */
  {
    id:'C1', area:'communication',
    tags:['Co-teaching','역할 분담'],
    q:"In co-teaching with a native English teacher, roles can become unclear or conflicts can arise. How would you build an effective partnership and handle disagreement? Give three strategies.",
    ko:"원어민 교사와의 협력수업에서 역할을 명확히 하고 갈등을 조율하는 방안 3가지를 묻습니다. 사전 공동 계획과 서면 역할 합의, 상호 강점 활용, 갈등 시 ‘학생의 배움’으로 되돌아가기와 사후 성찰이 핵심입니다.",
    cond:'3가지 전략 + 갈등 조율 방식',
    condN:3,
    k:[['co-plan','공동 계획'],['role','역할'],['strength','강점'],['objective','목표'],['disagree','의견 차이'],['private','개별적'],['reflect','성찰'],['respect','존중'],['student learning','학생의 배움']],
    hints:[
      '갈등 해결의 기준을 “Which option gives students more speaking time?”처럼 질문형으로 제시하면 설득력이 큽니다.',
      '원어민: 발음·표현·문화 / 한국인: 발판·학급운영·평가로 강점을 나눠 말하세요.',
      '마무리: “Respect and a shared goal make co-teaching a real partnership.”'
    ],
    model:`Thank you for the question. A good co-teaching partnership is built before the lesson, so I use three practices.

First, we co-plan with clear roles. At the start of each unit, we agree on the learning objective, who leads which part, and who handles materials and assessment. We write it in a short shared plan, so nothing is left to assumption.

Second, we use each other's strengths. The native teacher models pronunciation, natural expressions, and cultural context; I design the scaffolding, manage the class, and connect the lesson to the curriculum and assessment.

Third, when we disagree, we return to student learning. We ask, "Which option gives students more speaking time and clearer feedback?" We try one option for a lesson, then reflect together. We also keep the disagreement private and the classroom consistent for students.

Respect and a shared goal make co-teaching a real partnership, not two lessons in one room. That's all. Thank you.`,
    modelKo:'단원마다 목표·담당 구간·평가 담당을 짧은 공동 계획서로 합의하고, 원어민은 발음·표현·문화, 한국인 교사는 발판·학급운영·평가로 강점을 나누며, 의견이 갈리면 학생의 말하기 기회를 기준으로 한 차시씩 실험하고 함께 성찰합니다.',
    expr:[['co-plan','공동으로 계획하다'],['nothing is left to assumption','추측에 맡기지 않다'],['keep the disagreement private','의견 차이는 학생 앞에서 드러내지 않다']]
  },
  {
    id:'C2', area:'communication',
    tags:['조기 사교육','학부모 소통'],
    q:"Some parents believe that early private English education is the only way for their child to succeed, and they pressure you to give more tests and homework. How would you communicate with them? Give two or three strategies.",
    ko:"조기 사교육 의존과 시험·숙제 압박에 대해 학부모와 소통하는 방안을 묻습니다. 공감적 경청, 시험이 아닌 수업 속 성장 근거 제시, 현실적인 가정 학습 루틴 제안과 조기 학습의 위험 설명이 핵심입니다.",
    cond:'2~3가지 방안 + 구체적 소통 방식',
    condN:3,
    k:[['listen','경청'],['acknowledg','인정'],['evidence','근거'],['record','기록'],['home','가정'],['routine','루틴'],['picture book','그림책'],['motivation','동기'],['partnership','동반자 관계']],
    hints:[
      '“Behind the pressure is a parent’s worry.”로 시작해 적대감을 없애세요.',
      '가정 루틴은 10분처럼 아주 작고 구체적으로 제시하세요.',
      '마무리: “The goal is to protect the child’s love of English.”'
    ],
    model:`Thank you for the question. Behind that pressure is a parent's worry about their child's future, so I start from understanding, not from argument.

First, I listen and acknowledge. I ask what they have seen at home and what worries them most. When a parent feels heard, the conversation can move forward.

Second, I show evidence of learning in class rather than more tests. I share a short record of what their child can now do — a pair conversation, a short recording, a piece of writing — and explain how it connects to the curriculum.

Third, I offer a realistic home routine instead of more academy time: ten minutes of listening to a story, reading a picture book together, or playing a word game. I also explain that a heavy early start can reduce motivation and speaking confidence later.

The goal is a partnership that protects the child's love of English. That's all. Thank you.`,
    modelKo:'학부모의 걱정을 먼저 인정하고, 시험 대신 짝 대화·녹음·쓰기 같은 수업 속 성장 근거를 보여 주며, 학원 시간 대신 10분 가정 루틴을 제안하고 조기 과잉 학습의 위험을 설명합니다.',
    expr:[['feels heard','자신의 말이 들렸다고 느끼다'],['evidence of learning','배움의 근거'],['protects the child\'s love of English','영어를 좋아하는 마음을 지킨다']]
  },
  {
    id:'C3', area:'communication',
    tags:['학부모 민원','평가 신뢰'],
    q:"A parent complains that your English class is 'too easy and not test-focused,' and demands more grammar and vocabulary drills. How would you respond and build trust? Give three strategies.",
    ko:"‘너무 쉽고 시험 중심이 아니다’라는 학부모의 요구에 어떻게 응답하고 신뢰를 쌓을지 묻습니다. 충분한 경청과 요구의 구체화, 교육과정과 성취기준에 근거한 설명, 아이에게 도움이 되는 절충안과 정기적 소통이 핵심입니다.",
    cond:'3가지 전략 + 교육과정 근거',
    condN:3,
    k:[['listen','경청'],['curriculum','교육과정'],['performance standard','성취기준'],['communica','의사소통'],['evidence','근거'],['compromise','절충안'],['open class','공개수업'],['trust','신뢰'],['progress','성장']],
    hints:[
      '요구를 ‘반박’하지 않고 ‘구체화’하는 첫 행동을 보여 주세요.',
      '2022 개정 교육과정의 의사소통 중심 지향을 근거로 제시하세요.',
      '마무리: “Trust grows when a parent sees professionalism and care.”'
    ],
    model:`Thank you for the question. I would respond with respect for the parent's concern and with clear professional reasoning.

First, I listen fully and thank them for raising it. Then I ask what they hope to see, because "test-focused" can mean different things to different parents.

Second, I explain the curriculum with evidence. In the 2022 revised curriculum, elementary English aims at communication, and the performance standards describe what students can do, such as asking and answering about daily life. I show examples of their child's speaking and explain how the activities build accuracy through use rather than through isolated drills.

Third, I offer a compromise that serves the child: a short weekly review sheet, a vocabulary game for home, and a promise to share progress regularly. I also invite them to an open class so they can see the learning themselves.

Trust grows when a parent sees both professionalism and genuine care for their child. That's all. Thank you.`,
    modelKo:'학부모의 우려를 충분히 듣고 요구를 구체화한 뒤, 2022 개정 교육과정의 의사소통 중심 성취기준과 아이의 실제 발화 예를 근거로 설명하고, 주간 복습지·가정 어휘 게임·공개수업 초대로 절충합니다.',
    expr:[['performance standards','성취기준'],['accuracy through use','사용을 통한 정확성'],['open class','공개수업']]
  },
  {
    id:'C4', area:'communication',
    tags:['학부모 상담','성장 알림'],
    q:"Many parents cannot understand English well, yet you need to explain their child's English progress. How would you communicate effectively with them? Give three strategies.",
    ko:"영어를 잘 모르는 학부모에게 자녀의 영어 성장을 효과적으로 전달하는 방안 3가지를 묻습니다. 설명은 한국어·예시는 영어, 언어가 적게 드는 증거(녹음·사진·can-do 체크), 예측 가능한 정기 소통 창구가 핵심입니다.",
    cond:'3가지 전략 + 구체적 소통 도구',
    condN:3,
    k:[['korean','한국어 설명'],['newsletter','학급 소식지'],['recording','녹음'],['photo','사진'],['checklist','체크리스트'],['can do','할 수 있음'],['regular','정기적'],['accessible','접근 가능한'],['partner','동반자']],
    hints:[
      '“부모가 이해할 수 있어야 소통”이라는 원칙을 첫 문장에 두세요.',
      '증거 자료는 언어의 양을 줄이고 정서를 전달합니다.',
      '마무리: “When parents know what is happening, they become partners.”'
    ],
    model:`Thank you for the question. Communication works only when parents can actually understand it, so I use three strategies.

First, I use Korean for explanations and keep English for examples. A short class newsletter in Korean explains what we learned and what parents can do at home, with two or three English expressions they can practice with their child.

Second, I use concrete evidence that needs little language: a thirty-second recording of their child's role-play, a photo of a group activity, or a simple "can do" checklist with a traffic-light mark. Parents can hear and see progress even without English.

Third, I make myself accessible and predictable. I keep a regular consultation window, answer messages within a day, and use the class app for short updates, not only for problems.

When parents know what is happening and how to help, they become partners in the child's learning. That's all. Thank you.`,
    modelKo:'한국어 소식지로 설명하고 연습할 영어 표현 2~3개를 함께 보내며, 30초 녹음·활동 사진·신호등 표시 can-do 체크로 언어 없이도 성장을 보여 주고, 정해진 상담 시간과 하루 내 답장으로 예측 가능한 소통을 만듭니다.',
    expr:[['traffic-light mark','신호등 표시'],['accessible and predictable','연락 가능하고 예측 가능한'],["partners in the child's learning",'배움의 동반자']]
  },
  {
    id:'C5', area:'communication',
    tags:['원어민 협력','생활지도'],
    q:"Your native English co-teacher uses a different style of classroom management, and students become noisy during his or her part of the lesson. How would you handle this as a team? Give two or three strategies.",
    ko:"원어민 교사의 생활지도 방식이 달라 수업 중 소란이 생길 때, 팀으로 해결하는 방안을 묻습니다. 비난 없는 사적 대화와 공통 루틴 3가지 합의, 함께 시범 보이며 연습, 수업 중 상호 지원과 사후 성찰이 핵심입니다.",
    cond:'2~3가지 전략 + 공동 루틴 예시',
    condN:3,
    k:[['private','사적 대화'],['routine','공통 루틴'],['signal','신호'],['consisten','일관성'],['model','시범'],['support','지원'],['reflect','성찰'],['without blame','비난 없이'],['security','안정감']],
    hints:[
      '학생에게는 ‘하나의 교실’로 보여야 한다는 원칙을 세우세요.',
      '시작·주의집중·마무리 세 루틴을 함께 정하는 예시가 좋습니다.',
      '마무리: “Consistency gives students security, and security makes participation possible.”'
    ],
    model:`Thank you for the question. Different styles are normal; what matters is that students experience one consistent classroom, so I would handle it as a team.

First, I would talk with my co-teacher privately and without blame. I would describe what I observed, ask how it felt from their side, and we would agree on three shared routines: how to start, how to get attention, and how to finish.

Second, we would make the routines visible and practice them together. A hand signal, a countdown, or a "stop, look, listen" chant works only when both teachers use it the same way, so we model it together at the start of the term.

Third, we would support each other in class. If the class becomes noisy during the native teacher's activity, I step in with the agreed signal rather than correcting in front of students, and afterwards we reflect briefly on what worked.

Consistency between teachers gives students security, and security makes participation possible. That's all. Thank you.`,
    modelKo:'원어민 교사와 비난 없이 사적으로 관찰한 사실을 나누고 시작·주의집중·마무리 세 루틴을 합의해 함께 시범 보이며, 수업 중에는 합의된 신호로 조용히 지원하고 사후에 짧게 성찰합니다.',
    expr:[['without blame','비난 없이'],['one consistent classroom','일관된 하나의 교실'],['step in','개입하다']]
  },

  /* ---------------- 4. 교직관·자기성찰 ---------------- */
  {
    id:'I1', area:'identity',
    tags:['강점·보완점','자기성찰'],
    q:"What are your greatest strengths and weaknesses as an elementary English teacher, and what are you doing to improve? Give specific examples.",
    ko:"초등 영어교사로서의 강점과 보완점, 그리고 개선을 위한 구체적 노력을 묻습니다. 강점은 교실 장면으로, 보완점은 근거(수업 영상 등)와 실행 중인 개선책으로 말해야 신뢰가 생깁니다.",
    cond:'강점·보완점 각각 + 구체적 예시와 개선 노력',
    condN:2,
    k:[['strength','강점'],['weakness','보완점'],['model','시범'],['sentence frame','문장 틀'],['reflect','성찰'],['video','수업 영상'],['student talk','학생 발화'],['improve','개선'],['evidence','근거']],
    hints:[
      '강점 1개 + 보완점 1개 + 개선 실행 1개로 균형을 잡으세요.',
      '보완점은 ‘노력 중’으로 끝내지 말고 측정 가능한 실행(예: 월 1회 녹화)을 붙이세요.',
      '마무리: “I am not a finished teacher, but I reflect with evidence.”'
    ],
    model:`Thank you for the question. My strength is patience and clear modeling with young learners. I break a task into small steps, model it myself, and give students a sentence frame so that they can succeed on the first try. In my teaching practicum, I used a picture-based routine with a third-grade class, and even the quietest student could say "I like apples" by the end of the lesson.

My weakness is that I tend to over-prepare and then speak too much, which takes speaking time away from students. I noticed it in my lesson video: I talked for almost half of the class. So I now write a "student talk goal" in every lesson plan, use pair work with a timer, and record myself once a month to check the balance.

I am not a finished teacher, but I do reflect with evidence and change the next lesson, and that is how I improve. That's all. Thank you.`,
    modelKo:'강점은 인내심과 명확한 시범(3학년 그림 루틴 사례), 보완점은 과잉 준비로 교사 발화가 많은 점이며, 수업 영상으로 확인한 뒤 ‘학생 발화 목표’를 수업계획에 쓰고 월 1회 녹화로 점검한다고 답합니다.',
    expr:[['student talk goal','학생 발화 목표'],['a finished teacher','완성된 교사'],['reflect with evidence','근거로 성찰하다']]
  },
  {
    id:'I2', area:'identity',
    tags:['핵심 가치','교직관'],
    q:"What is the core value you want to realize as an elementary English teacher? Explain it with a concrete classroom example.",
    ko:"초등 영어교사로서 실현하고 싶은 핵심 가치와 구체적 교실 사례를 묻습니다. ‘영어가 평가 대상이 아니라 연결의 도구’라는 가치를 세우고, 가족 소개 수업 장면처럼 실제 수업 예시로 뒷받침해야 합니다.",
    cond:'핵심 가치 1가지 + 구체적 수업 장면',
    condN:2,
    k:[['core value','핵심 가치'],['connect','연결'],['safe','안전'],['confiden','자신감'],['example','사례'],['meaning','의미'],['recast','리캐스트'],['fun','즐거움'],['judge','판단']],
    hints:[
      '가치는 한 문장으로 또렷하게: “English as a way to connect, not a subject to be judged.”',
      '수업 장면은 [활동 → 교사의 반응 → 학생의 말] 순서로 구체적으로.',
      '마무리: “That sentence is the outcome I care about most.”'
    ],
    model:`Thank you for the question. My core value is that every child should experience English as a way to connect with others, not as a subject to be judged. A child who is afraid of mistakes does not feel safe, stops speaking, and once speaking stops, learning stops too.

For example, in a lesson on introducing family, I ask students to draw a family photo and introduce one person in a simple sentence. I do not correct every error; I respond to the meaning first, then recast one form naturally. At the end, students ask each other one question, so the language is used for real curiosity.

When a student says, "Teacher, English is fun," I know the value is being realized. That sentence is the outcome I care about most, because confidence will outlast any test score. That's all. Thank you.`,
    modelKo:'영어를 ‘평가받는 과목’이 아니라 ‘연결의 도구’로 경험하게 하는 것이 핵심 가치입니다. 가족 소개 수업에서 그림을 활용해 한 문장으로 소개하고, 의미에 먼저 반응한 뒤 한 가지 형태만 리캐스트하며, 학생끼리 질문하게 합니다.',
    expr:[['a subject to be judged','평가받는 과목'],['respond to the meaning first','의미에 먼저 반응하다'],['outlast any test score','어떤 시험 점수보다 오래가다']]
  },
  {
    id:'I3', area:'identity',
    tags:['실패 경험','성장'],
    q:"Tell us about a time you failed or struggled in teaching or learning, and what you learned from it. Describe the situation, your response, and the result.",
    ko:"교수·학습에서의 실패 경험과 그로부터 배운 점을 상황-대응-결과 순으로 묻습니다. 게임 활동이 소란으로 끝난 사례처럼 구체적 상황을 제시하고, 원인을 학생 탓이 아닌 설계의 문제로 돌린 성찰을 보여 주는 것이 좋습니다.",
    cond:'상황·대응·결과 + 배운 점',
    condN:3,
    k:[['fail','실패'],['role','역할'],['design','설계'],['reflect','성찰'],['evidence','근거'],['learn','배움']],
    hints:[
      '실패를 인정하는 첫 문장이 오히려 신뢰를 만듭니다.',
      '“What role did each student have?” 같은 결정적 질문을 인용하면 장면이 살아납니다.',
      '마무리: “A failed lesson is the most useful data a teacher can get.”'
    ],
    model:`Thank you for the question. During my teaching practice, I planned a game for a fifth-grade class and was sure it would work. Within three minutes, the class was louder than the game: students were arguing about points, and two students had stopped participating. I felt embarrassed and, at first, I blamed the students' energy.

After the lesson, my supervising teacher asked me one question: "What role did each student have?" That question changed how I plan. The next week, I gave every student a role, set the volume signal before the activity, and gave points for cooperation. The same game worked, and the quiet students spoke.

What I learned is that engagement is designed, not wished for, and that a failed lesson is the most useful data a teacher can get. That failure taught me to reflect on the situation with evidence instead of blame. Since then, I write "roles" and "signal" in every activity plan. That's all. Thank you.`,
    modelKo:'5학년 게임 수업이 3분 만에 소란으로 끝난 경험을 말하고, 지도교사의 “각 학생의 역할은 무엇이었나?”라는 질문을 계기로 역할·신호·협력 점수를 설계해 같은 게임을 성공시킨 과정과 배움을 제시합니다.',
    expr:[['engagement is designed, not wished for','참여는 설계되는 것이지 바라는 것이 아니다'],['the most useful data','가장 유용한 자료'],['supervising teacher','지도교사']]
  },
  {
    id:'I4', area:'identity',
    tags:['미래 비전','AI 시대'],
    q:"How do you see the role of an elementary English teacher changing over the next ten years, and how will you prepare for it?",
    ko:"향후 10년 초등 영어교사의 역할 변화와 대비 방안을 묻습니다. 번역·AI 도구가 보편화될수록 교사의 가치는 정답 공급이 아니라 관계·비판적 사고·학습 방법 지도에 있다는 비전을 제시해야 합니다.",
    cond:'역할 변화 + 대비 방안',
    condN:3,
    k:[['ai','AI'],['translation','번역'],['relationship','관계'],['human','인간적'],['critical','비판적'],['intercultural','문화 간'],['how to learn','학습 방법'],['reflect','성찰'],['confidence','자신감']],
    hints:[
      '“도구는 바뀌어도 눈앞의 아이는 바뀌지 않는다”와 같은 한 문장을 남기세요.',
      '세 축(관계·비판적 사고·학습 방법)으로 나누면 듣기 쉽습니다.',
      '대비는 연수·협력수업·평가 연구처럼 구체적 행동으로.'
    ],
    model:`Thank you for the question. In ten years, translation and AI tools will be everywhere, so the value of an English teacher will not be in supplying correct sentences. It will be in building the confidence and the thinking that make a child want to communicate.

Three things will matter. First, human connection: a child speaks when they feel safe with the person in front of them, and no app replaces that relationship. Second, critical and intercultural thinking: students will need to judge information, understand other perspectives, and express their own ideas with respect. Third, learning how to learn: I will teach students to use AI tools wisely, to check and improve their own output rather than copy it.

To prepare, I will keep studying inquiry-based methods, co-teaching, and assessment, and I will keep reflecting on my own lessons with evidence.

The tools will change; the child in front of me will not. That's all. Thank you.`,
    modelKo:'AI·번역 도구가 보편화되어도 교사의 가치는 정답 공급이 아니라 관계, 비판적·문화 간 사고, 학습 방법 지도에 있다고 보고, 탐구수업·협력수업·평가 연구와 수업 성찰로 대비하겠다고 답합니다.',
    expr:[['supplying correct sentences','정답 문장을 공급하는 것'],['learning how to learn','배우는 방법을 배우기'],['no app replaces that relationship','어떤 앱도 그 관계를 대신하지 못한다']]
  },
  {
    id:'I5', area:'identity',
    tags:['지원 동기','기여'],
    q:"Why do you want to become an elementary English teacher in Daegu? What will you contribute to students and to the school?",
    ko:"대구 초등 영어교사 지원 동기와 학생·학교에 기여할 점을 묻습니다. 개인적 경험에서 출발한 진정성 있는 동기, 교실·동료·학교 공동체 세 층위의 기여, 그리고 성장 의지를 담아야 합니다.",
    cond:'지원 동기 + 기여 방안(학생·동료·학교)',
    condN:3,
    k:[['why','동기'],['experience','경험'],['speaking','말하기'],['colleague','동료'],['share','나눔'],['parent','학부모'],['grow','성장'],['contribute','기여'],['daegu','대구']],
    hints:[
      '동기는 한 장면(한 선생님의 따뜻한 반응)으로 시작하면 기억에 남습니다.',
      '기여는 교실 → 동료 → 학교 공동체 순으로 확장하세요.',
      '마무리: “The teacher I want to be for Daegu’s children.”'
    ],
    model:`Thank you for the question. I want to be an elementary English teacher because the early years decide whether a child sees English as a door or a wall. In my own experience, one teacher's warm response to my broken sentence made me keep trying, and that memory is why I chose this path.

In Daegu, I want to contribute in three ways. First, in the classroom, I will build a speaking-friendly environment where mistakes are treated as steps, using pair work, storytelling, and clear routines. Second, as a colleague, I will be a teacher who shares materials, joins co-teaching openly, and learns from experienced teachers. Third, for the school community, I will support students who need extra help and communicate honestly with parents.

I am not yet an expert, but I am consistent, reflective, and willing to grow with my students. That is the teacher I want to be for Daegu's children. That's all. Thank you.`,
    modelKo:'어린 시절 한 선생님의 따뜻한 반응이 영어를 계속하게 했던 경험을 동기로 제시하고, 교실에서는 말하기 친화적 환경, 동료에게는 자료 공유와 협력수업, 학교에는 학습 지원과 학부모 소통으로 기여하겠다고 답합니다.',
    expr:[['a door or a wall','문이 될지 벽이 될지'],['speaking-friendly','말하기에 우호적인'],['grow with my students','학생과 함께 성장하다']]
  }
];

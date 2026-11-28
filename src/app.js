/* ============================================================
   대구 초등 임용 2차 · 영어면접 — application
   순수 JS, 외부 의존성 없음. 모든 데이터는 이 브라우저에만 저장.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- error sink (검증용, 화면에는 보이지 않음) ---------- */
  window.__errs = [];
  window.addEventListener('error', function (e) { window.__errs.push(String((e && e.message) || e)); });
  window.addEventListener('unhandledrejection', function (e) {
    var r = e && e.reason;
    window.__errs.push('promise: ' + String((r && r.message) || r));
  });

  /* ---------- shortcuts ---------- */
  var view = document.getElementById('view');
  var topbar = document.getElementById('topbar');
  var LS = { settings: 'dg.eng.settings.v2', history: 'dg.eng.history.v2', memo: 'dg.eng.memo.' };

  var ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 00.34 1.87l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.7 1.7 0 00-1.87-.34 1.7 1.7 0 00-1.03 1.56V21a2 2 0 11-4 0v-.09A1.7 1.7 0 009 19.4a1.7 1.7 0 00-1.87.34l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.7 1.7 0 004.6 15a1.7 1.7 0 00-1.56-1.03H3a2 2 0 110-4h.09A1.7 1.7 0 004.6 9a1.7 1.7 0 00-.34-1.87l-.06-.06a2 2 0 112.83-2.83l.06.06A1.7 1.7 0 009 4.6h.09A1.7 1.7 0 0010.6 3V3a2 2 0 114 0v.09a1.7 1.7 0 001.03 1.56 1.7 1.7 0 001.87-.34l.06-.06a2 2 0 112.83 2.83l-.06.06A1.7 1.7 0 0019.4 9v.09a1.7 1.7 0 001.56 1.03H21a2 2 0 110 4h-.09A1.7 1.7 0 0019.4 15z"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7"/><path d="M18.5 5.5a9 9 0 010 13"/></svg>',
    stop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" stroke="none"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0013 0"/><path d="M12 18v3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
  };

  /* ---------- settings ---------- */
  var AI_PROVIDERS = ['off', 'groq', 'gemini', 'openai'];
  var AI_NAME = { off: '사용 안 함', groq: 'Groq', gemini: 'Gemini', openai: 'OpenAI' };
  var GROQ_MODEL = 'openai/gpt-oss-120b';
  var GROQ_MODELS_URL = 'https://api.groq.com/openai/v1/models';
  var GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
  var GROQ_KEY_URL = 'https://console.groq.com/keys';

  var DEFAULT_SETTINGS = {
    candidate: '',
    rate: 1,
    voice: '',
    autoPlay: true,
    autoAdvance: true,
    countWarn: true,
    aiProvider: 'off',
    aiKey: '',
    aiModel: '',
    aiKeys: { groq: '', gemini: '', openai: '' },
    aiModels: { groq: '', gemini: '', openai: '' }
  };

  function loadSettings() {
    var s;
    try {
      var raw = localStorage.getItem(LS.settings);
      s = Object.assign({}, DEFAULT_SETTINGS, raw ? JSON.parse(raw) : {});
    } catch (e) { s = Object.assign({}, DEFAULT_SETTINGS); }
    /* 제공자별 키·모델 저장소. 예전 단일 aiKey/aiModel은 현재 제공자 자리로 옮긴다. */
    s.aiKeys = Object.assign({ groq: '', gemini: '', openai: '' }, s.aiKeys || {});
    s.aiModels = Object.assign({ groq: '', gemini: '', openai: '' }, s.aiModels || {});
    if (AI_PROVIDERS.indexOf(s.aiProvider) < 0) s.aiProvider = 'off';
    if (s.aiProvider === 'off') {
      s.aiKey = ''; s.aiModel = '';
    } else {
      if (s.aiKey && !s.aiKeys[s.aiProvider]) s.aiKeys[s.aiProvider] = s.aiKey;
      if (s.aiModel && !s.aiModels[s.aiProvider]) s.aiModels[s.aiProvider] = s.aiModel;
      s.aiKey = s.aiKeys[s.aiProvider] || '';
      s.aiModel = s.aiModels[s.aiProvider] || '';
    }
    return s;
  }

  function aiName(p) { return AI_NAME[p || SET.aiProvider] || 'AI'; }
  function saveSettings(s) {
    try { localStorage.setItem(LS.settings, JSON.stringify(s)); } catch (e) {}
  }
  var SET = loadSettings();

  function loadHistory() {
    try { var r = localStorage.getItem(LS.history); return r ? JSON.parse(r) : []; } catch (e) { return []; }
  }
  function saveHistoryList(list) {
    try { localStorage.setItem(LS.history, JSON.stringify(list.slice(0, 80))); } catch (e) {}
  }

  /* ---------- state ---------- */
  var S = {
    screen: 'home',
    presetId: 'real',
    area: 'all',
    qid: null,
    custom: null,
    memo: '',
    answer: '',
    answerStart: 0,
    answerSec: 0,
    result: null,
    ai: null,
    aiBusy: false,
    aiError: '',
    detailId: null,
    showModel: false,
    showKo: false,
    resetConfirm: false,
    tid: null,
    warned: false,
    finished: false
  };

  function preset() {
    for (var i = 0; i < PRESETS.length; i++) if (PRESETS[i].id === S.presetId) return PRESETS[i];
    return PRESETS[0];
  }
  function currentQ() {
    if (S.qid === 'custom') return S.custom;
    for (var i = 0; i < QUESTIONS.length; i++) if (QUESTIONS[i].id === S.qid) return QUESTIONS[i];
    return null;
  }
  function pool() {
    if (S.area === 'all') return QUESTIONS.slice();
    return QUESTIONS.filter(function (q) { return q.area === S.area; });
  }
  function areaName(id) {
    for (var i = 0; i < AREAS.length; i++) if (AREAS[i].id === id) return AREAS[i].short;
    return '';
  }

  /* ---------- utils ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function mmss(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function fmtDate(iso) {
    try {
      var d = new Date(iso);
      var p = function (n) { return (n < 10 ? '0' : '') + n; };
      return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    } catch (e) { return ''; }
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  var toastEl = null;
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  function beep(freq, dur) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!S.ac) S.ac = new AC();
      var ac = S.ac;
      if (ac.state === 'suspended') ac.resume();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = freq || 760;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.16, ac.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + (dur || 0.25));
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (dur || 0.25) + 0.02);
    } catch (e) {}
  }
  function vibrate(p) {
    try { if (navigator.vibrate) navigator.vibrate(p || 30); } catch (e) {}
  }

  /* ---------- speech synthesis ---------- */
  var VOICES = [];
  function loadVoices() {
    try { VOICES = (window.speechSynthesis && speechSynthesis.getVoices()) || []; } catch (e) { VOICES = []; }
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    try { speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {}
  }
  function pickVoice() {
    if (!VOICES.length) loadVoices();
    if (!VOICES.length) return null;
    if (SET.voice) {
      for (var i = 0; i < VOICES.length; i++) if (VOICES[i].voiceURI === SET.voice || VOICES[i].name === SET.voice) return VOICES[i];
    }
    var prefs = ['Google US English', 'Samantha', 'Microsoft Aria', 'Microsoft Zira', 'Karen', 'Daniel', 'Alex'];
    for (var p = 0; p < prefs.length; p++) {
      for (var j = 0; j < VOICES.length; j++) {
        if (VOICES[j].name && VOICES[j].name.indexOf(prefs[p]) === 0 && /^en/.test(VOICES[j].lang || '')) return VOICES[j];
      }
    }
    for (var k = 0; k < VOICES.length; k++) if (/^en-US/i.test(VOICES[k].lang || '')) return VOICES[k];
    for (var m = 0; m < VOICES.length; m++) if (/^en/i.test(VOICES[m].lang || '')) return VOICES[m];
    return null;
  }
  function speaking() {
    try { return !!(window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)); } catch (e) { return false; }
  }
  function stopSpeak() {
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    document.querySelectorAll('.tts-play .ic').forEach(function (el) { el.innerHTML = ICON.speaker; });
  }
  function speak(text, rate) {
    if (!('speechSynthesis' in window) || !text) { toast('이 브라우저는 음성 읽기를 지원하지 않습니다.'); return; }
    stopSpeak();
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = rate || SET.rate || 1;
      u.pitch = 1;
      var v = pickVoice();
      if (v) u.voice = v;
      u.onend = function () { document.querySelectorAll('.tts-play .ic').forEach(function (el) { el.innerHTML = ICON.speaker; }); };
      u.onerror = function () {};
      speechSynthesis.speak(u);
    } catch (e) { toast('음성 읽기를 시작하지 못했습니다.'); }
  }

  /* ---------- speech recognition ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var R = { rec: null, active: false, interim: '', restarts: 0, last: 0 };

  function micVisual(on) {
    var mic = document.getElementById('micBtn');
    if (mic) mic.classList.toggle('rec', !!on);
    var st = document.getElementById('micState');
    if (st) st.textContent = on ? '듣는 중' : '대기';
  }
  function setHint(html) {
    var el = document.getElementById('micHint');
    if (el) el.innerHTML = html;
  }
  function updateInterim(txt) {
    R.interim = txt || '';
    var box = document.getElementById('liveBox');
    var body = document.getElementById('liveText');
    if (!box) return;
    if (R.interim) {
      box.classList.add('show');
      if (body) body.textContent = R.interim;
    } else {
      box.classList.remove('show');
      if (body) body.textContent = '';
    }
  }
  function appendAnswer(t) {
    var ta = document.getElementById('answerText');
    t = String(t || '').replace(/\s+/g, ' ').trim();
    if (!t) return;
    if (ta) {
      var cur = ta.value.trim();
      ta.value = cur ? cur + ' ' + t : t;
      S.answer = ta.value;
      ta.scrollTop = ta.scrollHeight;
      updateWC();
    } else {
      S.answer = (S.answer ? S.answer + ' ' : '') + t;
    }
  }
  function updateWC() {
    var ta = document.getElementById('answerText');
    var el = document.getElementById('wc');
    if (!ta || !el) return;
    var n = (ta.value.match(/[A-Za-z0-9'’]+/g) || []).length;
    el.textContent = n + ' words';
  }

  function startRec() {
    if (R.active) return;
    if (!SR) {
      setHint('이 브라우저는 음성인식을 지원하지 않습니다. 아래에 <b>직접 입력</b>해 주세요.');
      return;
    }
    try {
      var rec = new SR();
      rec.lang = 'en-US';
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.onresult = function (e) {
        var interim = '';
        for (var i = e.resultIndex; i < e.results.length; i++) {
          var res = e.results[i];
          var t = res[0] && res[0].transcript;
          if (res.isFinal) appendAnswer(t);
          else interim += t;
        }
        updateInterim(interim);
      };
      rec.onerror = function (e) {
        var err = e && e.error;
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          R.active = false; micVisual(false);
          setHint('마이크 권한이 차단되었습니다. 주소창의 자물쇠에서 마이크를 허용하거나 <b>직접 입력</b>하세요.');
        } else if (err === 'network') {
          setHint('음성인식은 <b>인터넷 연결</b>이 필요합니다. 지금은 직접 입력으로 이어가세요.');
        } else if (err === 'audio-capture') {
          R.active = false; micVisual(false);
          setHint('마이크를 찾지 못했습니다. 직접 입력해 주세요.');
        }
      };
      rec.onend = function () {
        if (!R.active) return;
        var now = Date.now();
        if (now - R.last < 500) R.restarts++; else R.restarts = 0;
        R.last = now;
        if (R.restarts > 10) {
          R.active = false; micVisual(false);
          setHint('음성인식이 반복 종료되었습니다. <b>직접 입력</b>으로 이어가세요.');
          return;
        }
        setTimeout(function () {
          if (!R.active) return;
          try { rec.start(); } catch (e) {}
        }, 220);
      };
      rec.start();
      R.rec = rec; R.active = true; R.restarts = 0; R.last = Date.now();
      micVisual(true);
      setHint('영어로 말하면 <b>자동으로 기록</b>됩니다. 탭하면 일시정지합니다.');
    } catch (err) {
      setHint('음성인식을 시작하지 못했습니다. <b>직접 입력</b>해 주세요.');
    }
  }
  function stopRec() {
    R.active = false;
    try { if (R.rec) R.rec.stop(); } catch (e) {}
    R.rec = null;
    micVisual(false);
    updateInterim('');
    setHint('일시정지되었습니다. 다시 탭하면 이어서 인식합니다.');
  }

  /* ---------- timer ---------- */
  function stopTimer() {
    if (S.tid) { clearInterval(S.tid); S.tid = null; }
  }
  function runTimer(opts) {
    stopTimer();
    var start = Date.now();
    var total = opts.total || 0;
    var tick = function () {
      var el = (Date.now() - start) / 1000;
      var remain = total ? Math.max(0, total - el) : null;
      opts.onTick && opts.onTick(el, remain);
      if (total && remain <= 0) { stopTimer(); opts.onEnd && opts.onEnd(); }
    };
    tick();
    S.tid = setInterval(tick, 200);
  }

  /* ============================================================
     평가 엔진 (기본 내장 루브릭 — API 키 없이 동작)
     ============================================================ */
  var STOP = {};
  ('a an the and or but so to of in on at by for with from as is are was were be been being do does did ' +
    'have has had i you he she it we they me him her us them my your his its our their this that these those ' +
    'there here not no yes can could will would shall should may might must about into over under than then ' +
    'just very also too more most much many some any all each every other such own same what which who whom ' +
    'whose when where why how because while during before after up down out off again once only both few ' +
    'if than that’s it’s i’m you’re we’re they’re don’t doesn’t didn’t can’t won’t').split(/\s+/).forEach(function (w) { STOP[w] = 1; });

  var MARK = {
    first: /\b(first(ly)?|to begin with|first of all)\b/,
    second: /\b(second(ly)?|next|after that|then)\b/,
    third: /\b(third(ly)?|finally|last(ly)?|last of all)\b/,
    example: /\b(for example|for instance|such as|to illustrate|e\.g\.)/,
    concl: /\b(in conclusion|to sum up|to conclude|in short|to wrap up|that'?s all|that is all|thank you)\b/,
    hedge: /\b(i think|i believe|in my opinion|as a teacher)\b/
  };

  function normTxt(s) {
    return ' ' + String(s || '').toLowerCase()
      .replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  }
  function hitKey(nText, key) {
    var k = String(key || '').toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!k) return false;
    var safe = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var re = new RegExp('\\b' + safe + '[a-z]{0,5}\\b');
    return re.test(nText);
  }

  var KEY_LABEL = {
    confiden: 'confidence', cooperat: 'cooperation', retriev: 'retrieval', observ: 'observation',
    personaliz: 'personalization', diagnos: 'diagnosis', phonic: 'phonics', consisten: 'consistent',
    acknowledg: 'acknowledgment', communica: 'communication', reflect: 'reflection', predict: 'prediction'
  };

  function evaluate(q, text, seconds, p) {
    var t = String(text || '').trim();
    var ws = (t.match(/[A-Za-z0-9'’]+/g) || []);
    var wc = ws.length;
    var mins = Math.max(seconds, 1) / 60;
    var wpm = wc / mins;
    var nText = normTxt(t);
    var targetSec = (p && p.answer) ? p.answer : 0;
    var effectiveSec = targetSec ? Math.min(targetSec, 180) : 0;
    var targetWords = effectiveSec ? Math.round((effectiveSec / 60) * 130) : 190;

    /* 키워드 */
    var keys = (q && q.k) || [];
    var hits = keys.map(function (kv) {
      return { w: KEY_LABEL[kv[0]] || kv[0], stem: kv[0], ko: kv[1], hit: hitKey(nText, kv[0]) };
    });
    var hitN = hits.filter(function (x) { return x.hit; }).length;
    var coverage = keys.length ? hitN / keys.length : null;

    /* 구조 표지어 */
    var has = {
      first: MARK.first.test(nText), second: MARK.second.test(nText), third: MARK.third.test(nText),
      example: MARK.example.test(nText), concl: MARK.concl.test(nText), hedge: MARK.hedge.test(nText)
    };
    var enumCount = (has.first ? 1 : 0) + (has.second ? 1 : 0) + (has.third ? 1 : 0);
    var condN = (q && q.condN) ? q.condN : 3;
    var condRatio = clamp(enumCount / condN, 0, 1);
    if (condN === 2 && enumCount >= 2) condRatio = 1;

    /* 문장·어휘 */
    var sents = t.split(/[.!?]+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 2; });
    var sCount = sents.length;
    var avgLen = sCount ? wc / sCount : wc;
    var lower = ws.map(function (w) { return w.toLowerCase(); });
    var content = lower.filter(function (w) { return !STOP[w] && w.length > 2; });
    var uniq = {};
    content.forEach(function (w) { uniq[w] = (uniq[w] || 0) + 1; });
    var top = { w: '', n: 0 };
    Object.keys(uniq).forEach(function (k) { if (uniq[k] > top.n) top = { w: k, n: uniq[k] }; });
    var ttr = content.length >= 40 ? (Object.keys(uniq).length / content.length) : null;

    var fillers = (nText.match(/\b(um+|uh+|erm+|you know|kind of|sort of)\b/g) || []).length;

    /* --- 점수 --- */
    var lengthRatio = clamp(wc / Math.max(50, targetWords), 0, 1);
    var covTerm = coverage != null ? coverage : lengthRatio;
    var contentScore = 35 * (0.60 * covTerm + 0.25 * condRatio + 0.15 * lengthRatio);

    var st = 0;
    st += enumCount >= 3 ? 8 : enumCount === 2 ? 6 : enumCount === 1 ? 4 : 1;
    var opensWell = wc > 20 && !/^(yes|yeah|okay|ok|um|uh|hmm|so)\b/.test(t.toLowerCase());
    st += opensWell ? 5 : 2;
    st += has.example ? 4 : 1;
    st += has.concl ? 4 : 1;
    st += sCount >= 5 ? 4 : sCount >= 3 ? 3 : 1;
    var structureScore = st;

    var lg = 20;
    lg -= Math.min(6, fillers);
    if (top.n >= 5) lg -= Math.min(4, top.n - 4);
    if (ttr != null && ttr < 0.38) lg -= 2;
    if (wc < 40) lg -= 5;
    if (avgLen > 30) lg -= 1;
    var languageScore = clamp(lg, 0, 20);

    var dv = 0;
    if (wc === 0) { dv = 0; }
    else if (wpm >= 105 && wpm <= 155) dv = 10;
    else if ((wpm >= 85 && wpm < 105) || (wpm > 155 && wpm <= 175)) dv = 7;
    else if ((wpm >= 60 && wpm < 85) || (wpm > 175 && wpm <= 200)) dv = 4;
    else dv = 2;
    if (targetSec > 0) {
      var r = seconds / targetSec;
      dv += (r >= 0.5 && wc >= 140) ? 10 : r >= 0.35 ? 7 : r >= 0.2 ? 4 : 1;
    } else {
      dv += wc >= 110 ? 10 : wc >= 70 ? 8 : wc >= 40 ? 5 : wc > 0 ? 2 : 0;
    }
    var deliveryScore = clamp(dv, 0, 20);

    var total = Math.round(clamp(contentScore + structureScore + languageScore + deliveryScore, 0, 100));
    if (wc === 0) total = 0;

    var grade, gdesc;
    if (total >= 90) { grade = 'A+'; gdesc = '실전 상위권 — 이대로 유지하면 됩니다'; }
    else if (total >= 80) { grade = 'A'; gdesc = '좋은 답변 — 디테일을 다듬으면 최상위권'; }
    else if (total >= 70) { grade = 'B+'; gdesc = '기본기는 충분 — 구조와 근거를 보강하세요'; }
    else if (total >= 60) { grade = 'B'; gdesc = '방향은 맞지만 요구 조건 충족이 아쉽습니다'; }
    else if (total >= 45) { grade = 'C'; gdesc = '틀을 다시 잡고 반복 연습이 필요합니다'; }
    else { grade = 'D'; gdesc = '답변 분량과 구조부터 채워 보세요'; }

    /* --- 강점 --- */
    var strengths = [], fixes = [];
    if (coverage != null && coverage >= 0.7) strengths.push('핵심 개념을 ' + hitN + '/' + keys.length + '개 담았습니다. 문항의 의도에서 벗어나지 않았습니다.');
    if (enumCount >= condN) strengths.push((condN >= 3 ? '세' : '두') + ' 가지 구조가 표지어로 분명히 드러납니다. 면접관이 답변을 따라가기 쉽습니다.');
    if (has.example) strengths.push('“For example” 뒤에 구체적 장면을 붙여 추상적 주장에 머물지 않았습니다.');
    if (has.concl) strengths.push('종료 신호(“That’s all. Thank you.”)를 갖춰 면접 예절을 지켰습니다.');
    if (wpm >= 100 && wpm <= 160) strengths.push('분당 ' + Math.round(wpm) + '단어로 듣기 편한 속도입니다.');
    if (sCount >= 4 && avgLen <= 24) strengths.push('문장이 길지 않아 구어로 전달하기에 적절합니다.');
    if (!strengths.length && wc > 0) strengths.push('답변을 끝까지 완성했습니다. 이제 구조와 근거를 붙이면 점수가 크게 오릅니다.');

    /* --- 개선 --- */
    if (wc === 0) {
      fixes.push('답변이 비어 있습니다. 마이크로 말하거나 직접 입력한 뒤 평가해 주세요.');
    } else {
      var miss = hits.filter(function (h) { return !h.hit; }).slice(0, 3)
        .map(function (h) { return '‘' + h.ko + '(’' + h.w + '‘)'; });
      if (coverage != null && coverage < 0.75 && miss.length) {
        fixes.push('빠진 핵심 개념: ' + miss.join(', ') + '. 다음 답변에서는 이 표현을 한 번씩 소리 내어 넣어 보세요.');
      }
      if (enumCount < condN) {
        fixes.push('문항은 ' + condN + '가지를 요구했는데 구분된 개수는 ' + enumCount + '개입니다. “First / Second / Finally”로 개수를 분명히 표시하세요.');
      }
      if (!has.example) fixes.push('주장 뒤에 “For example, in my class…”로 시작하는 교실 장면을 하나 넣으면 설득력이 확 올라갑니다.');
      if (!has.concl) fixes.push('마지막에 “That’s all. Thank you.”를 또박또박 붙이세요. 대구 2차는 종료 인사까지가 답변입니다.');
      if (targetSec > 0 && seconds < targetSec * 0.35) {
        fixes.push('목표 ' + mmss(targetSec) + ' 중 ' + mmss(seconds) + '만 말했습니다. 근거·예시·기대 효과를 붙여 ' + mmss(targetSec * 0.6) + ' 이상을 채우세요.');
      }
      if (targetSec === 0 && wc < 100) fixes.push('단어 수가 ' + wc + '개입니다. 2분 답변이면 200단어 이상이 적당합니다.');
      if (wpm > 170) fixes.push('분당 ' + Math.round(wpm) + '단어는 빠릅니다. 문장 사이에 반 박자 쉼을 넣어 130~150단어로 낮추세요.');
      if (wpm > 0 && wpm < 90) fixes.push('분당 ' + Math.round(wpm) + '단어로 느립니다. 외운 문장을 끊지 말고 한 호흡에 이어 말하는 연습을 하세요.');
      if (fillers >= 4) fixes.push('“um / you know” 같은 추임새가 ' + fillers + '회 나옵니다. 침묵 1초가 추임새보다 훨씬 좋게 들립니다.');
      if (top.n >= 5 && top.w) fixes.push('‘' + top.w + '’를 ' + top.n + '회 반복했습니다. 같은 뜻을 다른 표현으로 바꿔 보세요.');
      if (sCount < 3) fixes.push('문장이 ' + sCount + '개뿐입니다. 한 문장에 내용을 몰아넣지 말고 근거 단위로 끊어 말하세요.');
      if (!fixes.length) fixes.push('시간·분량·구조가 모두 안정적입니다. 이제 발음과 억양에 힘을 주고, 문항별 맞춤 표현을 다듬으세요.');
    }

    return {
      total: total, grade: grade, gdesc: gdesc,
      parts: {
        content: Math.round(contentScore), structure: Math.round(structureScore),
        language: Math.round(languageScore), delivery: Math.round(deliveryScore)
      },
      words: wc, seconds: Math.round(seconds), wpm: Math.round(wpm), targetWords: targetWords,
      sentences: sCount, avgSentence: Math.round(avgLen * 10) / 10,
      coverage: coverage, hits: hits, enumCount: enumCount, condN: condN,
      markers: has, fillers: fillers, topRepeat: top, ttr: ttr,
      strengths: strengths, fixes: fixes
    };
  }

  /* ============================================================
     렌더링
     ============================================================ */
  var STEP_LABEL = ['질의', '구상', '답변', '평가'];

  function stepsBar(n) {
    var html = '<div class="steps" aria-hidden="true">';
    for (var i = 1; i <= 4; i++) {
      var cls = i === n ? 'on' : i < n ? 'done' : '';
      html += '<div class="st ' + cls + '"><i></i>' + STEP_LABEL[i - 1] + '</div>';
    }
    return html + '</div>';
  }

  function subtitleFor(screen) {
    if (screen === 'home') return '공고 제2025-612호 · 3일차 영어면접';
    if (screen === 'history') return '연습 기록';
    if (screen === 'settings') return '설정';
    if (screen === 'bank') return '문제 은행 ' + QUESTIONS.length + '문항';
    if (screen === 'detail') return '기록 상세';
    if (screen === 'q') return '1단계 · 면접관 질의';
    if (screen === 'prep') return '2단계 · 구상';
    if (screen === 'answer') return '3단계 · 영어 답변';
    if (screen === 'result') return '4단계 · 평가와 조언';
    return '';
  }

  function renderTop() {
    var back = S.screen !== 'home';
    topbar.innerHTML =
      '<div class="topbar-in">' +
        (back ? '<button class="icon-btn" data-act="back" aria-label="뒤로 가기">' + ICON.back + '</button>' : '') +
        '<div class="brand">' +
          '<div class="brand-mark">D</div>' +
          '<div class="brand-txt"><b>대구 초등임용 영어면접</b><span>' + esc(subtitleFor(S.screen)) + '</span></div>' +
        '</div>' +
        '<div class="topbar-sp"></div>' +
        '<button class="icon-btn" data-act="go" data-screen="history" aria-label="연습 기록">' + ICON.clock + '</button>' +
        '<button class="icon-btn" data-act="go" data-screen="settings" aria-label="설정">' + ICON.gear + '</button>' +
      '</div>';
  }

  function render() {
    stopTimer();
    renderTop();
    var fn = {
      home: renderHome, q: renderQ, prep: renderPrep, answer: renderAnswer, result: renderResult,
      history: renderHistory, settings: renderSettings, bank: renderBank, detail: renderDetail
    }[S.screen] || renderHome;
    view.innerHTML = fn();
    if (S.screen === 'home') afterHome();
    if (S.screen === 'q') afterQ();
    if (S.screen === 'prep') afterPrep();
    if (S.screen === 'answer') afterAnswer();
    if (S.screen === 'result') afterResult();
    window.scrollTo(0, 0);
  }

  /* ---------------- home ---------------- */
  function avgScore() {
    var his = loadHistory();
    if (!his.length) return null;
    var sum = 0;
    his.forEach(function (h) { sum += h.score || 0; });
    return Math.round(sum / his.length);
  }

  function renderHome() {
    var his = loadHistory();
    var last = his[0];
    var avg = avgScore();
    var p = preset();
    var list = pool();
    var pick = list[Math.floor(Math.random() * list.length)] || QUESTIONS[0];

    var modes = PRESETS.map(function (m) {
      var big = m.prep ? mmss(m.prep) : '∞';
      var small = m.prep ? '구상' : '자유';
      return '<button class="mode ' + (m.id === S.presetId ? 'on' : '') + '" data-act="preset" data-id="' + m.id + '">' +
        '<div class="m-top"><b>' + m.name + '</b><span class="m-ico">' + m.icon + '</span></div>' +
        '<div class="m-time ' + (m.prep ? '' : 'm-free') + '">' + big + '<small>' + small + '</small></div>' +
        '<div class="m-desc">' + (m.answer ? '답변 ' + mmss(m.answer) : '시간 제한 없음') + '</div>' +
        '</button>';
    }).join('');

    var areaChips = AREAS.map(function (a) {
      var n = a.id === 'all' ? QUESTIONS.length : QUESTIONS.filter(function (q) { return q.area === a.id; }).length;
      return '<button class="chip ' + (S.area === a.id ? 'on' : '') + '" data-act="area" data-id="' + a.id + '">' + a.name + ' ' + n + '</button>';
    }).join('');

    var rows = list.slice(0, 8).map(function (q, i) {
      return '<button class="qitem" data-act="open" data-id="' + q.id + '">' +
        '<span class="qn">' + (i + 1) + '</span>' +
        '<span style="min-width:0;flex:1"><span class="qt">' + esc(q.q) + '</span>' +
        '<span class="qa">' + areaName(q.area) + ' · ' + q.tags.join(' · ') + '</span></span>' +
        '<span class="qm">' + ICON.arrow + '</span></button>';
    }).join('');

    return '' +
      '<div class="hero">' +
        '<div class="eyebrow"><span class="dot"></span>대구광역시교육청 자체 출제 · 3일차</div>' +
        '<h1>영어면접, <em>실전처럼</em><br>연습하는 곳</h1>' +
        '<p>면접관이 영어로 질문하고, 구상−답변 시간을 재고, 답변을 채점해 모범 답변까지 보여 줍니다. 21개 문항 · 4개 영역.</p>' +
        '<div class="stat-strip">' +
          '<div class="stat"><b class="mono">' + his.length + '</b><span>연습 횟수</span></div>' +
          '<div class="stat"><b class="mono">' + (avg == null ? '–' : avg) + '</b><span>평균 점수</span></div>' +
          '<div class="stat"><b class="mono">' + (last ? Math.round(last.score) : '–') + '</b><span>최근 점수</span></div>' +
        '</div>' +
      '</div>' +

      '<div class="section-h"><h2>연습 모드</h2><span>대구 2차는 구상 10분 · 평가 10분(실연+면접)</span></div>' +
      '<div class="modes">' + modes + '</div>' +

      '<div class="start-card">' +
        '<div class="sc-q">' + (S.area === 'all' ? '오늘의 추천 문항' : areaName(S.area) + ' 문항') + '</div>' +
        '<h3>' + esc(pick.q.length > 150 ? pick.q.slice(0, 150) + '…' : pick.q) + '</h3>' +
        '<div class="sc-meta"><span>' + p.name + '</span><span>' + areaName(pick.area) + '</span><span>' + pick.cond + '</span></div>' +
        '<button class="btn" data-act="start" data-id="' + pick.id + '">이 문항으로 시작 ' + ICON.arrow + '</button>' +
      '</div>' +

      '<div class="section-h"><h2>영역별 문제</h2><span>' + list.length + '문항</span><span style="flex:1"></span><button class="link" data-act="go" data-screen="bank">문제 은행 전체 ' + ICON.arrow + '</button></div>' +
      '<div class="chips scroll">' + areaChips + '</div>' +
      '<div class="qlist mt-s">' + rows + '</div>' +
      (list.length > 8 ? '<button class="btn btn-ghost mt-s" data-act="go" data-screen="bank">' + list.length + '문항 전체 보기</button>' : '') +

      '<div class="card pad mt-l">' +
        '<div class="row"><span class="badge b">면접 예절</span><span class="sp"></span>' +
        '<button class="link" data-act="go" data-screen="settings">응시번호 설정 ' + ICON.arrow + '</button></div>' +
        '<p class="sub" style="margin-top:9px">평가실 입실 시 <b>성명·수험번호는 말하지 않고 관리번호만</b> 말합니다. 답변을 마치면 반드시 종료 인사를 합니다.</p>' +
        '<div class="notice" style="margin-top:10px;display:block">' +
          '<div style="font-family:var(--serif);font-size:13.5px;line-height:1.6;color:#16223B">' +
          '“Good morning. I am candidate number <b>' + esc(SET.candidate || '15') + '</b>.”<br>' +
          '“That’s all. Thank you.”</div>' +
        '</div>' +
      '</div>' +

      '<button class="btn btn-ghost mt" data-act="custom">✍️ 직접 입력한 질문으로 연습</button>' +

      '<p class="footer-note">대구광역시교육청 공고 제2025-612호(3일차 영어수업실연 5점 + 영어면접 5점)와<br>기출 유형을 바탕으로 만든 연습용 앱입니다. 실제 출제 문항과 다를 수 있습니다.<br>모든 기록은 이 기기 브라우저에만 저장됩니다.</p>';
  }

  function afterHome() { /* no-op */ }

  function afterQ() {
    if (!SET.autoPlay) return;
    var q = currentQ();
    if (q && q.q) setTimeout(function () { if (S.screen === 'q') speak(q.q, SET.rate); }, 260);
  }

  /* ---------------- step 1: question ---------------- */
  function renderQ() {
    var q = currentQ();
    if (!q) { S.screen = 'home'; return renderHome(); }
    var p = preset();
    var ko = S.showKo;
    return stepsBar(1) +
      '<div class="qcard mt">' +
        '<div class="q-top"><span class="q-num">' + (q.id === 'custom' ? 'MY Q' : q.id) + '</span>' +
        '<span class="badge v">' + areaName(q.area) + '</span>' +
        (q.tags || []).map(function (t) { return '<span class="chip tag">' + esc(t) + '</span>'; }).join('') +
        '</div>' +
        '<p class="q-en">' + esc(q.q) + '</p>' +
        '<div class="q-ko ' + (ko ? 'show' : '') + '">' + esc(q.ko) + '</div>' +
        '<div class="q-cond"><span>📌</span><span><b>평가 조건</b> · ' + esc(q.cond) + '</span></div>' +
      '</div>' +

      '<div class="tts-bar">' +
        '<button class="tts-play" data-act="tts" data-what="q"><span class="ic">' + ICON.speaker + '</span>면접관 질문 듣기</button>' +
        '<div class="speeds">' +
          [0.85, 1, 1.1].map(function (r) {
            return '<button class="' + (Math.abs(SET.rate - r) < 0.01 ? 'on' : '') + '" data-act="rate" data-v="' + r + '">' + r.toFixed(2).replace(/0$/, '') + 'x</button>';
          }).join('') +
        '</div>' +
        '<button class="btn btn-xs btn-ghost" data-act="toggleKo">' + (ko ? '핵심 요지 닫기' : '한국어 핵심 요지') + '</button>' +
      '</div>' +

      '<div class="notice mt">' +
        '<span>🎙</span><span><b>실전 진행</b> · 질문을 들은 뒤 ' + (p.prep ? '구상 ' + mmss(p.prep) : '구상') + ' 후 ' + (p.answer ? '답변 ' + mmss(p.answer) : '답변') + '이 주어집니다. 답변은 영어로 말하면 자동 기록되고, 직접 타이핑해 고칠 수 있습니다.</span>' +
      '</div>' +

      '<div class="mt-l">' +
        (p.prep
          ? '<button class="btn btn-primary" data-act="toPrep">구상 시작 · ' + mmss(p.prep) + '</button>'
          : '<button class="btn btn-primary" data-act="toAnswer">바로 답변 시작</button>') +
        '<div class="btn-row mt-s">' +
          '<button class="btn btn-ghost" data-act="go" data-screen="home">다른 문항</button>' +
          '<button class="btn btn-ghost" data-act="tts" data-what="model">모범 답변 미리 듣기</button>' +
        '</div>' +
      '</div>';
  }

  /* ---------------- step 2: prep ---------------- */
  function renderPrep() {
    var q = currentQ(); if (!q) { S.screen = 'home'; return renderHome(); }
    var p = preset();
    var memo = '';
    try { memo = localStorage.getItem(LS.memo + q.id) || ''; } catch (e) {}
    if (S.memo) memo = S.memo;
    return stepsBar(2) +
      '<div class="q-mini tall"><b>QUESTION</b>' + esc(q.q) + '</div>' +
      '<div class="timer-wrap">' +
        '<div class="timer-label">🧠 구상 시간' + (p.prep ? '' : ' · 자유') + '</div>' +
        '<div class="timer mono" id="tTime">' + (p.prep ? mmss(p.prep) : '00:00') + '</div>' +
        '<div class="timer-sub" id="tSub">' + (p.prep ? '키워드만 적고 구조를 정하세요' : '충분히 생각한 뒤 답변을 시작하세요') + '</div>' +
        '<div class="progress"><i id="tBar"></i></div>' +
        '<div class="timer-foot"><span id="tFootL">' + (p.prep ? '남은 시간' : '경과') + '</span><span id="tFootR">' + (p.prep ? mmss(p.prep) : '제한 없음') + '</span></div>' +
      '</div>' +

      '<div class="card pad mt">' +
        '<div class="memo-lab" style="margin:0 0 7px"><b class="h3">구상 메모</b><span class="tiny">답변 화면에는 보이지 않습니다</span></div>' +
        '<textarea class="memo" id="memoBox" placeholder="First · Second · Finally / 예시로 쓸 교실 장면 / 마지막 문장">' + esc(memo) + '</textarea>' +
        '<p class="tiny" style="margin-top:7px">예: ① mistake-friendly rule ② sentence-frame pair work ③ recast → “English is fun”</p>' +
      '</div>' +

      '<div class="mt">' +
        '<button class="btn btn-primary" data-act="toAnswer">답변 시작' + (p.answer ? ' · ' + mmss(p.answer) : '') + '</button>' +
        '<button class="btn btn-ghost mt-s" data-act="toAnswer">구상 건너뛰기</button>' +
      '</div>' +
      '<p class="footer-note">구상 시간이 끝나면 자동으로 답변 화면으로 넘어갑니다.</p>';
  }

  function afterPrep() {
    var p = preset();
    var ta = document.getElementById('memoBox');
    if (ta) {
      ta.addEventListener('input', function () {
        S.memo = ta.value;
        try { localStorage.setItem(LS.memo + (S.qid || ''), ta.value); } catch (e) {}
      });
    }
    S.warned = false;
    runTimer({
      total: p.prep || 0,
      onTick: function (el, remain) {
        var t = document.getElementById('tTime');
        var b = document.getElementById('tBar');
        var sub = document.getElementById('tSub');
        var footR = document.getElementById('tFootR');
        if (!t) return;
        if (p.prep) {
          t.textContent = mmss(remain);
          if (b) b.style.width = clamp((el / p.prep) * 100, 0, 100) + '%';
          if (footR) footR.textContent = mmss(remain);
          if (!S.warned && remain <= 30) {
            S.warned = true;
            if (SET.countWarn) { beep(680, 0.18); vibrate(20); toast('구상 시간 30초 남았습니다'); }
          }
          if (remain <= 10 && t) t.classList.add('danger');
        } else {
          t.textContent = mmss(el);
        }
      },
      onEnd: function () {
        beep(880, 0.45); vibrate([40, 60, 40]);
        toast('구상 시간 종료');
        setTimeout(function () {
          if (S.screen === 'prep') { if (SET.autoAdvance) go('answer'); }
        }, 700);
      }
    });
  }

  /* ---------------- step 3: answer ---------------- */
  function renderAnswer() {
    var q = currentQ(); if (!q) { S.screen = 'home'; return renderHome(); }
    var p = preset();
    return stepsBar(3) +
      '<div class="q-mini one"><b>QUESTION</b>' + esc(q.q) + '</div>' +
      '<div class="timer-wrap" style="padding-top:16px">' +
        '<div class="timer-label">🎙 영어 답변' + (p.answer ? ' · 목표 ' + mmss(p.answer) : ' · 자유') + '</div>' +
        '<div class="timer mono" id="tTime">' + (p.answer ? mmss(p.answer) : '00:00') + '</div>' +
        '<div class="timer-sub" id="tSub">' + (p.answer ? '시간이 끝나면 자동으로 평가로 넘어갑니다' : '말이 끝나면 아래 버튼으로 마무리하세요') + '</div>' +
        '<div class="progress"><i id="tBar"></i></div>' +
        '<div class="timer-foot"><span id="tFootL">' + (p.answer ? '남은 시간' : '경과') + '</span><span id="tFootR">' + (p.answer ? mmss(p.answer) : '제한 없음') + '</span></div>' +
      '</div>' +

      '<div class="rec-zone">' +
        '<button class="mic" id="micBtn" data-act="mic" aria-label="음성 인식 시작 또는 정지">' + ICON.mic + '</button>' +
        '<div class="mic-hint" id="micHint">탭하여 <b>영어로 말하기</b>를 시작하세요</div>' +
        '<div class="tiny" id="micState" style="margin-top:4px;font-weight:700;color:var(--muted-2)">대기</div>' +
      '</div>' +

      '<div class="live" id="liveBox"><div class="lv-lab">LIVE</div><div id="liveText"></div></div>' +

      '<div class="answer-box">' +
        '<div class="answer-head"><b class="h3">내 답변</b>' +
          '<span class="row" style="gap:8px"><button class="btn btn-xs btn-ghost" data-act="appendClosing">종료 인사 넣기</button>' +
          '<span class="wc" id="wc">0 words</span></span></div>' +
        '<textarea id="answerText" placeholder="음성인식이 되지 않으면 여기에 영어로 직접 입력하세요.&#10;예: Thank you for the question. I will use three strategies..."></textarea>' +
      '</div>' +

      '<div class="notice warn"><span>⏱</span><span>시간이 끝난 뒤 말을 이어가면 감점됩니다. 핵심만 남기고 <b>“That’s all. Thank you.”</b>로 끝내세요.</span></div>' +

      '<div class="mt">' +
        '<button class="btn btn-dark" data-act="finish">답변 종료하고 평가 받기</button>' +
        '<button class="btn btn-ghost mt-s" data-act="go" data-screen="q">질문 다시 보기</button>' +
      '</div>';
  }

  function afterAnswer() {
    var p = preset();
    S.answerStart = Date.now();
    S.finished = false;
    S.warned = false;
    var ta = document.getElementById('answerText');
    if (ta) {
      ta.value = S.answer || '';
      updateWC();
      ta.addEventListener('input', function () { S.answer = ta.value; updateWC(); });
    }
    var q = currentQ();
    if (!q) return;
    runTimer({
      total: p.answer || 0,
      onTick: function (el, remain) {
        var t = document.getElementById('tTime');
        var b = document.getElementById('tBar');
        var footR = document.getElementById('tFootR');
        if (!t) return;
        if (p.answer) {
          t.textContent = mmss(remain);
          if (b) b.style.width = clamp((el / p.answer) * 100, 0, 100) + '%';
          if (footR) footR.textContent = mmss(remain);
          if (remain <= 30) { t.classList.add('warn'); if (b) b.classList.add('warn'); }
          if (!S.warned && remain <= 30 && SET.countWarn) {
            S.warned = true; beep(680, 0.18); vibrate(20); toast('30초 남았습니다 — 마무리를 준비하세요');
          }
          if (remain <= 10) { t.classList.remove('warn'); t.classList.add('danger'); if (b) { b.classList.remove('warn'); b.classList.add('danger'); } }
        } else {
          t.textContent = mmss(el);
          if (remain == null) { /* free */ }
        }
      },
      onEnd: function () {
        beep(880, 0.5); vibrate([50, 70, 50]);
        toast('답변 시간 종료');
        if (SET.autoAdvance) finishAnswer(true);
      }
    });
  }

  function finishAnswer(auto) {
    if (S.finished) return;
    S.finished = true;
    var ta = document.getElementById('answerText');
    if (ta) S.answer = ta.value;
    var sec = Math.max(1, (Date.now() - (S.answerStart || Date.now())) / 1000);
    var p = preset();
    if (p.answer) sec = Math.min(sec, p.answer + 0.5);
    S.answerSec = sec;
    stopRec();
    stopSpeak();
    var q = currentQ();
    S.result = evaluate(q, S.answer, sec, p);

    /* 기록 저장 */
    try {
      var his = loadHistory();
      his.unshift({
        id: 'h' + Date.now(),
        qid: S.qid,
        qtext: q ? q.q : '',
        area: q ? q.area : '',
        cond: q ? q.cond : '',
        condN: q ? q.condN : 3,
        keys: q ? q.k : [],
        preset: S.presetId,
        date: new Date().toISOString(),
        seconds: Math.round(sec),
        words: S.result.words,
        score: S.result.total,
        text: S.answer
      });
      saveHistoryList(his);
    } catch (e) {}

    S.ai = null; S.aiError = '';
    go('result');
  }

  /* ---------------- step 4: result ---------------- */
  function ringSVG(pct) {
    var r = 42, c = 2 * Math.PI * r;
    var off = c * (1 - pct / 100);
    return '<div class="ring"><svg viewBox="0 0 96 96">' +
      '<circle class="track" cx="48" cy="48" r="' + r + '" fill="none" stroke-width="7"/>' +
      '<circle class="val" cx="48" cy="48" r="' + r + '" fill="none" stroke-width="7" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + c.toFixed(1) + '" data-off="' + off.toFixed(1) + '"/>' +
      '</svg><div class="in"><div><b>' + pct + '</b><span> / 100</span></div></div></div>';
  }

  function rubricRow(label, val, max, cls) {
    var pct = Math.round((val / max) * 100);
    return '<div class="rub-row"><div class="rub-top"><b>' + label + '</b><span>' + val + ' / ' + max + '</span></div>' +
      '<div class="rub-bar"><i class="' + cls + '" data-w="' + pct + '"></i></div></div>';
  }

  function renderResult() {
    var q = currentQ(), r = S.result;
    if (!r || !q) { S.screen = 'home'; return renderHome(); }
    var p = preset();

    var kw = (r.hits || []).map(function (h) {
      return '<span class="kw ' + (h.hit ? 'hit' : 'miss') + '" title="' + esc(h.ko) + '">' + esc(h.w) + '</span>';
    }).join('') || '<span class="tiny">이 문항은 키워드 채점을 하지 않습니다.</span>';

    var strengths = r.strengths.map(function (s) {
      return '<div class="adv good"><span class="n">✓</span><span>' + esc(s) + '</span></div>';
    }).join('');
    var fixes = r.fixes.map(function (s, i) {
      return '<div class="adv warn"><span class="n">' + (i + 1) + '</span><span>' + esc(s) + '</span></div>';
    }).join('');

    var modelBlock = S.showModel ? (
      '<div class="card pad mt">' +
        '<div class="row"><b class="h3">고득점 모범 답변</b><span class="sp"></span>' +
        '<button class="btn btn-xs btn-soft" data-act="tts" data-what="model">' + ICON.speaker + ' 듣기</button></div>' +
        '<p class="sub">' + esc(q.modelKo) + '</p>' +
        '<div class="model-en mt-s" id="modelBox">' + highlight(q.model, q.expr) + '</div>' +
        '<div class="exp">' + (q.expr || []).map(function (e) {
          return '<div class="exp-row"><b>' + esc(e[0]) + '</b><span>' + esc(e[1]) + '</span></div>';
        }).join('') + '</div>' +
        '<div class="divider"></div>' +
        '<div class="kv"><span>내 답변</span><b>' + r.words + ' words · ' + mmss(r.seconds) + '</b></div>' +
        '<div class="kv"><span>모범 답변</span><b>' + (q.model.match(/[A-Za-z0-9'’]+/g) || []).length + ' words</b></div>' +
        '<div class="kv"><span>구조 표지어</span><b>' + r.enumCount + '개 / 요구 ' + r.condN + '가지</b></div>' +
      '</div>'
    ) : (
      '<button class="btn btn-soft mt" data-act="showModel">📖 모범 답변과 핵심 표현 보기</button>'
    );

    return stepsBar(4) +
      '<div class="score-hero mt">' +
        '<div class="sh-top">' + ringSVG(r.total) +
          '<div class="sh-txt"><div class="grade">' + r.grade + ' · RUBRIC</div>' +
          '<h2>' + esc(r.gdesc) + '</h2>' +
          '<p>' + esc(q.cond) + '</p></div>' +
        '</div>' +
        '<div class="sh-meta">' +
          '<span>⏱ ' + mmss(r.seconds) + ' / ' + (p.answer ? mmss(p.answer) : '자유') + '</span>' +
          '<span>💬 ' + r.words + ' words</span>' +
          '<span>⚡ ' + r.wpm + ' WPM</span>' +
          '<span>🏷 ' + areaName(q.area) + '</span>' +
        '</div>' +
      '</div>' +

      '<div class="card pad mt">' +
        '<div class="row" style="margin-bottom:12px"><b class="h3">루브릭 점수</b><span class="sp"></span>' +
        '<span class="badge ' + (r.total >= 80 ? 't' : r.total >= 60 ? 'b' : 'a') + '">' + (r.total >= 80 ? '상위권' : r.total >= 60 ? '안정권' : '보완 필요') + '</span></div>' +
        '<div class="rubric">' +
          rubricRow('내용 충족', r.parts.content, 35, 'c1') +
          rubricRow('구조·논리', r.parts.structure, 25, 'c2') +
          rubricRow('언어·표현', r.parts.language, 20, 'c3') +
          rubricRow('전달력·시간', r.parts.delivery, 20, 'c4') +
        '</div>' +
        '<div class="metrics mt">' +
          '<div class="metric"><b>' + r.wpm + '</b><span>WPM</span><em>권장 120~150</em></div>' +
          '<div class="metric"><b>' + r.words + '</b><span>단어 수</span><em>목표 ' + r.targetWords + '±</em></div>' +
          '<div class="metric"><b>' + r.sentences + '</b><span>문장 수</span><em>평균 ' + r.avgSentence + '단어</em></div>' +
        '</div>' +
      '</div>' +

      '<div class="card pad mt">' +
        '<div class="row"><b class="h3">핵심 개념 커버리지</b><span class="sp"></span><span class="tiny">' + (r.coverage != null ? Math.round(r.coverage * 100) + '%' : '—') + '</span></div>' +
        '<div class="kw-grid mt-s">' + kw + '</div>' +
        '<p class="tiny" style="margin-top:9px">점선 표시는 답변에 등장하지 않은 개념입니다. 한국어 뜻은 길게 눌러 확인하세요.</p>' +
      '</div>' +

      '<div class="card pad mt">' +
        '<div class="row" style="margin-bottom:11px"><b class="h3">잘한 점</b><span class="sp"></span><span class="badge t">KEEP</span></div>' +
        '<div class="advice">' + strengths + '</div>' +
        '<div class="divider"></div>' +
        '<div class="row" style="margin-bottom:11px"><b class="h3">구체적 개선 조언</b><span class="sp"></span><span class="badge a">NEXT</span></div>' +
        '<div class="advice">' + fixes + '</div>' +
      '</div>' +

      '<div class="ai-card mt" id="aiCard">' + aiCardHTML() + '</div>' +

      modelBlock +

      '<div class="mt-l">' +
        '<button class="btn btn-primary" data-act="again">이 문항 다시 답변하기</button>' +
        '<div class="btn-row mt-s">' +
          '<button class="btn btn-ghost" data-act="next">다음 문항</button>' +
          '<button class="btn btn-ghost" data-act="go" data-screen="home">홈으로</button>' +
        '</div>' +
      '</div>';
  }

  function highlight(text, exprs) {
    var out = esc(text);
    (exprs || []).forEach(function (e) {
      var en = String(e[0] || '');
      if (!en) return;
      try {
        var re = new RegExp('(' + en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/&#39;/g, "['’]") + ')', 'gi');
        out = out.replace(re, '<mark>$1</mark>');
      } catch (err) {}
    });
    return out;
  }

  function aiCardHTML() {
    var hasKey = SET.aiProvider !== 'off' && SET.aiKey;
    if (!hasKey) {
      return '<div class="ai-head"><span class="ai-orb">✦</span><b class="h3">AI 심층 평가</b><span class="sp"></span><span class="badge v">선택</span></div>' +
        '<p class="sub" style="margin-top:8px">Groq(무료) · Gemini · OpenAI API 키를 넣으면 실제 면접관 관점의 정밀 채점, 문장 교정(Before → After), 맞춤 조언을 받을 수 있습니다. 기본 루브릭 평가는 키 없이도 그대로 동작합니다.</p>' +
        '<button class="btn btn-sm btn-soft mt-s" data-act="go" data-screen="settings">API 키 설정하기</button>';
    }
    if (S.aiBusy) {
      return '<div class="ai-head"><span class="ai-orb">✦</span><b class="h3">AI 심층 평가</b><span class="sp"></span><span class="badge v">분석 중</span></div>' +
        '<div class="ai-loading mt-s"><span class="spinner"></span><span>면접관 관점으로 답변을 분석하고 있습니다…</span></div>';
    }
    if (S.aiError) {
      return '<div class="ai-head"><span class="ai-orb">✦</span><b class="h3">AI 심층 평가</b><span class="sp"></span><span class="badge r">오류</span></div>' +
        '<p class="sub" style="margin-top:8px;color:var(--rose)">' + esc(S.aiError) + '</p>' +
        '<div class="btn-row mt-s"><button class="btn btn-sm btn-soft" data-act="ai">다시 시도</button>' +
        '<button class="btn btn-sm btn-ghost" data-act="go" data-screen="settings">설정 확인</button></div>';
    }
    var a = S.ai;
    if (!a) {
      return '<div class="ai-head"><span class="ai-orb">✦</span><b class="h3">AI 심층 평가</b><span class="sp"></span><span class="badge v">준비됨</span></div>' +
        '<p class="sub" style="margin-top:8px">' + aiName() + '로 문장 교정과 맞춤 조언을 받습니다.</p>' +
        '<button class="btn btn-sm btn-soft mt-s" data-act="ai">AI 심층 평가 받기</button>';
    }
    var corrections = (a.corrections || []).slice(0, 4).map(function (c) {
      return '<div class="corr"><div class="cb">' + esc(c.before || '') + '</div>' +
        '<div class="ca">' + esc(c.after || '') + '</div>' +
        (c.why ? '<div class="cw">' + esc(c.why) + '</div>' : '') + '</div>';
    }).join('');
    return '<div class="ai-head"><span class="ai-orb">✦</span><b class="h3">AI 심층 평가</b><span class="sp"></span>' +
      '<span class="badge v">' + esc(a.band || '') + ' · ' + (a.total != null ? a.total : '—') + '점</span></div>' +
      (a.summary ? '<p class="ai-body" style="margin-top:9px">' + esc(a.summary) + '</p>' : '') +
      (a.strengths && a.strengths.length ? '<div class="mt-s"><b class="tiny" style="color:var(--violet)">STRENGTHS</b><div class="advice" style="margin-top:5px">' +
        a.strengths.map(function (s) { return '<div class="adv good"><span class="n">✓</span><span>' + esc(s) + '</span></div>'; }).join('') + '</div></div>' : '') +
      (a.improvements && a.improvements.length ? '<div class="mt-s"><b class="tiny" style="color:var(--violet)">IMPROVE</b><div class="advice" style="margin-top:5px">' +
        a.improvements.map(function (s, i) { return '<div class="adv"><span class="n">' + (i + 1) + '</span><span>' + esc(s) + '</span></div>'; }).join('') + '</div></div>' : '') +
      (corrections ? '<div class="mt-s"><b class="tiny" style="color:var(--violet)">CORRECTIONS</b><div class="correct" style="margin-top:5px">' + corrections + '</div></div>' : '') +
      (a.nextDrill ? '<div class="notice mt-s" style="background:#fff;border-color:#DDD6FE"><span>🎯</span><span><b>다음 연습</b> · ' + esc(a.nextDrill) + '</span></div>' : '') +
      '<button class="btn btn-xs btn-ghost mt-s" data-act="ai">다시 평가</button>';
  }

  function afterResult() {
    requestAnimationFrame(function () {
      var v = document.querySelector('.ring .val');
      if (v) v.style.strokeDashoffset = v.getAttribute('data-off');
      document.querySelectorAll('.rub-bar i').forEach(function (el) {
        el.style.width = el.getAttribute('data-w') + '%';
      });
    });
  }

  /* ---------------- history ---------------- */
  function renderHistory() {
    var his = loadHistory();
    var avg = avgScore();
    var body;
    if (!his.length) {
      body = '<div class="empty"><span class="e-ico">🗂</span>아직 연습 기록이 없습니다.<br>문항을 하나 골라 첫 답변을 남겨 보세요.</div>';
    } else {
      body = his.map(function (h) {
        var g = h.score >= 80 ? 'a' : h.score >= 60 ? 'b' : h.score >= 45 ? 'c' : 'd';
        return '<button class="hitem" data-act="detail" data-id="' + h.id + '" style="width:100%;text-align:left">' +
          '<span class="hscore ' + g + '">' + Math.round(h.score) + '</span>' +
          '<span style="min-width:0;flex:1"><span class="hq">' + esc(h.qtext) + '</span>' +
          '<span class="hm">' + fmtDate(h.date) + ' · ' + areaName(h.area) + ' · ' + mmss(h.seconds) + ' · ' + h.words + ' words</span></span>' +
          '<span class="qm" style="color:#CBD5E1">' + ICON.arrow + '</span></button>';
      }).join('');
    }
    return '<div class="hero" style="padding-top:16px"><h1 style="font-size:21px">연습 기록</h1>' +
      '<p>' + his.length + '회 연습 · 평균 ' + (avg == null ? '–' : avg) + '점 · 기록은 이 브라우저에만 저장됩니다.</p></div>' +
      '<div class="card pad mt-s">' + body + '</div>' +
      (his.length ? '<button class="btn btn-ghost mt" data-act="clearHistory">기록 모두 지우기</button>' : '') +
      '<button class="btn btn-primary mt-s" data-act="go" data-screen="home">연습하러 가기</button>';
  }

  function renderDetail() {
    var his = loadHistory();
    var h = null;
    for (var i = 0; i < his.length; i++) if (his[i].id === S.detailId) h = his[i];
    if (!h) { S.screen = 'history'; return renderHistory(); }
    var q = { q: h.qtext, cond: h.cond, condN: h.condN, k: (h.keys || []), area: h.area };
    for (var j = 0; j < QUESTIONS.length; j++) if (QUESTIONS[j].id === h.qid) q = QUESTIONS[j];
    var p = { answer: h.preset === 'free' ? 0 : PRESETS.filter(function (x) { return x.id === h.preset; })[0] ? PRESETS.filter(function (x) { return x.id === h.preset; })[0].answer : 300 };
    var r = evaluate(q, h.text || '', h.seconds || 1, p);
    var kw = r.hits.map(function (x) {
      return '<span class="kw ' + (x.hit ? 'hit' : 'miss') + '">' + esc(x.w) + '</span>';
    }).join('');
    return '<div class="card pad mt">' +
      '<div class="row"><span class="badge v">' + fmtDate(h.date) + '</span><span class="badge b">' + areaName(h.area) + '</span><span class="sp"></span><b class="mono" style="font-size:19px">' + Math.round(h.score) + '점</b></div>' +
      '<p class="q-en" style="font-size:14.5px;margin-top:10px">' + esc(h.qtext) + '</p>' +
      '<div class="kv mt-s"><span>답변 시간</span><b>' + mmss(h.seconds) + '</b></div>' +
      '<div class="kv"><span>단어 수</span><b>' + h.words + '</b></div>' +
      '<div class="kv"><span>속도</span><b>' + r.wpm + ' WPM</b></div>' +
      '</div>' +
      '<div class="card pad mt"><b class="h3">내 답변</b>' +
      '<p class="sub" style="white-space:pre-wrap;color:var(--ink-2);font-size:13px;margin-top:8px">' + (h.text ? esc(h.text) : '(답변 없음)') + '</p>' +
      (kw ? '<div class="kw-grid mt">' + kw + '</div>' : '') +
      '</div>' +
      '<div class="card pad mt"><b class="h3">당시 개선 조언</b><div class="advice mt-s">' +
      r.fixes.map(function (s, i) { return '<div class="adv warn"><span class="n">' + (i + 1) + '</span><span>' + esc(s) + '</span></div>'; }).join('') +
      '</div></div>' +
      '<div class="btn-row mt-l"><button class="btn btn-ghost" data-act="go" data-screen="history">목록</button>' +
      '<button class="btn btn-primary" data-act="start" data-id="' + h.qid + '">이 문항 다시 연습</button></div>' +
      (h.qid && h.qid !== 'custom' ? '<button class="btn btn-soft mt-s" data-act="open" data-id="' + h.qid + '">모범 답변·힌트 다시 보기</button>' : '');
  }

  /* ---------------- settings ---------------- */
  function renderSettings() {
    var voices = VOICES.filter(function (v) { return /^en/i.test(v.lang || ''); });
    var his = loadHistory();
    var voiceOpts = '<option value="">자동 (기기 기본 영어 음성)</option>' + voices.map(function (v) {
      return '<option value="' + esc(v.voiceURI) + '" ' + (SET.voice === v.voiceURI ? 'selected' : '') + '>' + esc(v.name + ' · ' + v.lang) + '</option>';
    }).join('');

    var p = SET.aiProvider;
    var keyPlaceholder = p === 'groq' ? 'gsk_...' : p === 'gemini' ? 'AIza...' : p === 'openai' ? 'sk-...' : '제공자를 먼저 선택하세요';
    var modelPlaceholder = p === 'groq' ? GROQ_MODEL + ' (기본)' : p === 'gemini' ? '자동 선택 (권장)' : p === 'openai' ? 'gpt-4o-mini' : '';
    var modelHint = p === 'groq'
      ? '비워 두면 ' + GROQ_MODEL + '로 평가합니다.'
      : p === 'gemini' ? '비워 두면 사용 가능한 Flash 계열 모델을 자동으로 찾습니다.'
      : p === 'openai' ? '비워 두면 gpt-4o-mini로 평가합니다.'
      : '제공자를 선택하면 모델을 정할 수 있습니다.';
    var providerHint = p === 'groq'
      ? 'OpenAI 호환 API · 무료 등급이라 결제 정보가 필요 없습니다.'
      : p === 'gemini' ? 'Google AI Studio 키 · 무료 한도 안에서 사용합니다.'
      : p === 'openai' ? 'OpenAI 키 · 크레딧이 있어야 동작합니다.'
      : 'Groq는 카드 등록 없이 무료로 하루 1,000회까지 쓸 수 있어 가장 간단합니다.';

    return '<div class="hero" style="padding-top:16px"><h1 style="font-size:21px">설정</h1>' +
      '<p>면접 진행 방식과 음성, AI 평가를 조정합니다. 모든 값은 이 브라우저에만 저장됩니다.</p></div>' +

      '<div class="card pad mt">' +
        '<b class="h3">응시 정보</b>' +
        '<div class="field"><label>관리번호 (입실 인사에 사용)</label>' +
        '<input class="input" id="setCandidate" inputmode="numeric" placeholder="예: 15" value="' + esc(SET.candidate) + '">' +
        '<div class="hint">“Good morning. I am candidate number ' + esc(SET.candidate || '15') + '.” — 성명·수험번호는 말하지 않습니다.</div></div>' +
      '</div>' +

      '<div class="card pad mt">' +
        '<b class="h3">면접관 음성</b>' +
        '<div class="field"><label>음성 속도</label><div class="seg" id="rateSeg">' +
          [0.85, 1, 1.1].map(function (r) {
            return '<button class="' + (Math.abs(SET.rate - r) < 0.01 ? 'on' : '') + '" data-act="rate" data-v="' + r + '">' + r.toFixed(2).replace(/0$/, '') + 'x</button>';
          }).join('') + '</div>' +
          '<div class="hint">실제 면접관은 또박또박 말합니다. 1.0x로 듣고 익숙해지면 1.1x로도 연습해 보세요.</div></div>' +
        '<div class="field"><label>음성 선택</label><select class="input" id="setVoice">' + voiceOpts + '</select>' +
          '<div class="hint">목록이 비어 있으면 기기의 기본 영어 음성을 사용합니다.</div></div>' +
        '<div class="field"><button class="btn btn-sm btn-ghost" data-act="testVoice">🔊 음성 미리 듣기</button></div>' +
      '</div>' +

      '<div class="card pad mt">' +
        '<b class="h3">진행 방식</b>' +
        '<div class="switch"><div><div class="s-t">질문 자동 읽기</div><div class="s-d">문항 화면에 들어가면 질문을 영어로 읽어 줍니다</div></div>' +
        '<div class="tog ' + (SET.autoPlay ? 'on' : '') + '" data-act="toggle" data-k="autoPlay" role="switch" aria-checked="' + SET.autoPlay + '"></div></div>' +
        '<div class="switch"><div><div class="s-t">시간 종료 시 자동 전환</div><div class="s-d">시간이 끝나면 자동으로 다음 단계로 넘어갑니다</div></div>' +
        '<div class="tog ' + (SET.autoAdvance ? 'on' : '') + '" data-act="toggle" data-k="autoAdvance" role="switch" aria-checked="' + SET.autoAdvance + '"></div></div>' +
        '<div class="switch"><div><div class="s-t">30초 남음 알림</div><div class="s-d">소리와 진동으로 마무리 시점을 알려 줍니다</div></div>' +
        '<div class="tog ' + (SET.countWarn ? 'on' : '') + '" data-act="toggle" data-k="countWarn" role="switch" aria-checked="' + SET.countWarn + '"></div></div>' +
      '</div>' +

      '<div class="card pad mt">' +
        '<div class="row"><b class="h3">AI 심층 평가</b><span class="sp"></span><span class="badge v">선택</span></div>' +
        '<p class="tiny" style="margin-top:6px">키 없이도 기본 루브릭 평가가 동작합니다. 키를 넣으면 실제 면접관 관점의 채점·문장 교정·맞춤 조언을 추가로 받습니다. 키는 <b>이 브라우저(localStorage)</b>에만 저장되며 서버로 보내지 않습니다.</p>' +
        '<div class="field"><label>제공자</label><div class="seg">' +
          AI_PROVIDERS.map(function (k) {
            return '<button class="' + (p === k ? 'on' : '') + '" data-act="provider" data-v="' + k + '">' + AI_NAME[k] + (k === 'groq' ? '<i class="seg-free">무료</i>' : '') + '</button>';
          }).join('') + '</div>' +
          '<div class="hint">' + providerHint + '</div></div>' +
        '<div class="field"><label>API 키</label>' +
          '<input class="input" id="setAiKey" type="password" autocomplete="off" spellcheck="false" placeholder="' + keyPlaceholder + '" value="' + esc(SET.aiKey) + '">' +
          '<div class="hint">' +
            (p === 'groq' ? '<b>카드 등록 없이 무료로 하루 1,000회까지</b> 사용 가능 · 키는 이 브라우저에만 저장됩니다.' :
             p === 'gemini' ? '발급: aistudio.google.com/apikey' :
             p === 'openai' ? '발급: platform.openai.com/api-keys' :
             '제공자를 선택한 뒤 키를 넣어 주세요.') +
          '</div></div>' +
        (p === 'groq' ? '<a class="keylink" href="' + GROQ_KEY_URL + '" target="_blank" rel="noopener"><span class="kl-t">Groq API 키 발급받기</span><span class="kl-u">console.groq.com/keys ↗</span></a>' : '') +
        '<div class="field"><label>모델 (선택)</label>' +
          '<input class="input" id="setAiModel" placeholder="' + modelPlaceholder + '" value="' + esc(SET.aiModel) + '">' +
          '<div class="hint">' + modelHint + '</div></div>' +
        '<div class="btn-row mt-s"><button class="btn btn-sm btn-soft" data-act="saveSettings">설정 저장</button>' +
        '<button class="btn btn-sm btn-ghost" data-act="testAI">연결 테스트</button></div>' +
      '</div>' +

      '<div class="card pad mt" id="resetCard">' +
        '<div class="row"><b class="h3">연습 기록 초기화</b><span class="sp"></span><span class="badge ' + (his.length ? 'b' : 't') + '">' + his.length + '회</span></div>' +
        '<p class="tiny" style="margin-top:6px">홈의 <b>연습 횟수·평균 점수·최근 점수</b>와 연습 기록 목록이 모두 지워집니다. API 키·음성·응시번호 설정은 그대로 남습니다.</p>' +
        (S.resetConfirm
          ? '<div class="notice warn" style="margin-top:10px;display:block"><b>정말 지울까요?</b> 연습 기록 ' + his.length + '건과 모든 점수가 사라지며 되돌릴 수 없습니다.</div>' +
            '<div class="btn-row mt-s"><button class="btn btn-sm btn-ghost" data-act="resetCancel">취소</button>' +
            '<button class="btn btn-sm btn-danger" data-act="resetDo"' + (his.length ? '' : ' disabled') + '>전체 기록 지우기</button></div>'
          : '<button class="btn btn-sm btn-danger-soft mt-s" data-act="resetAsk"' + (his.length ? '' : ' disabled') + '>전체 점수·연습 기록 초기화</button>' +
            (his.length ? '' : '<div class="hint">아직 지울 연습 기록이 없습니다.</div>')) +
      '</div>' +

      '<button class="btn btn-primary mt" data-act="saveClose">저장하고 닫기</button>' +
      '<p class="footer-note">음성인식·음성읽기는 브라우저 기능이라 기기와 브라우저에 따라 동작이 다릅니다.<br>Chrome(Android)에서 가장 안정적으로 동작합니다.</p>';
  }

  /* ---------------- bank ---------------- */
  function renderBank() {
    var groups = AREAS.filter(function (a) { return a.id !== 'all'; }).map(function (a) {
      var qs = QUESTIONS.filter(function (q) { return q.area === a.id; });
      return '<div class="section-h"><h2>' + a.name + '</h2><span>' + qs.length + '문항</span></div>' +
        '<div class="qlist">' + qs.map(function (q, i) {
          return '<button class="qitem" data-act="open" data-id="' + q.id + '"><span class="qn">' + (i + 1) + '</span>' +
            '<span style="min-width:0;flex:1"><span class="qt">' + esc(q.q) + '</span>' +
            '<span class="qa">' + q.tags.join(' · ') + ' · ' + q.cond + '</span></span>' +
            '<span class="qm">' + ICON.arrow + '</span></button>';
        }).join('') + '</div>';
    }).join('');
    return '<div class="hero" style="padding-top:16px"><h1 style="font-size:21px">문제 은행</h1>' +
      '<p>' + QUESTIONS.length + '문항 · 기출 유형과 대구 시책을 반영했습니다. 문항을 누르면 핵심 요지·구조 힌트·모범 답변을 볼 수 있습니다.</p></div>' +
      groups;
  }

  /* ---------------- bottom sheet ---------------- */
  function openSheet(qid) {
    var q = null;
    for (var i = 0; i < QUESTIONS.length; i++) if (QUESTIONS[i].id === qid) q = QUESTIONS[i];
    if (!q) return;
    var host = document.getElementById('overlay');
    host.innerHTML =
      '<div class="mask show" data-act="closeSheet"><div class="sheet" data-stop="1">' +
        '<div class="grab"></div>' +
        '<div class="sheet-h"><span class="badge v">' + areaName(q.area) + '</span>' +
          '<button class="icon-btn" data-act="closeSheet" aria-label="닫기">✕</button></div>' +
        '<p class="q-en" style="font-size:15.5px">' + esc(q.q) + '</p>' +
        '<div class="q-cond" style="margin-top:12px"><span>📌</span><span><b>평가 조건</b> · ' + esc(q.cond) + '</span></div>' +
        '<div class="notice mt-s" style="display:block"><b>한국어 핵심 요지</b><br>' + esc(q.ko) + '</div>' +
        '<div class="divider"></div>' +
        '<b class="h3">구조 힌트</b>' +
        '<div class="advice mt-s">' + q.hints.map(function (h, i) {
          return '<div class="adv"><span class="n">' + (i + 1) + '</span><span>' + esc(h) + '</span></div>';
        }).join('') + '</div>' +
        '<div class="divider"></div>' +
        '<div class="row"><b class="h3">모범 답변</b><span class="sp"></span>' +
          '<button class="btn btn-xs btn-soft" data-act="ttsModel" data-id="' + q.id + '">' + ICON.speaker + ' 듣기</button></div>' +
        '<div class="model-en mt-s">' + highlight(q.model, q.expr) + '</div>' +
        '<div class="exp">' + q.expr.map(function (e) {
          return '<div class="exp-row"><b>' + esc(e[0]) + '</b><span>' + esc(e[1]) + '</span></div>';
        }).join('') + '</div>' +
        '<button class="btn btn-primary mt" data-act="start" data-id="' + q.id + '">이 문항으로 연습 시작</button>' +
      '</div></div>';
  }
  function closeSheet() {
    var host = document.getElementById('overlay');
    if (host) host.innerHTML = '';
    stopSpeak();
  }

  function openCustom() {
    var host = document.getElementById('overlay');
    host.innerHTML =
      '<div class="mask show" data-act="closeSheet"><div class="sheet" data-stop="1">' +
        '<div class="grab"></div>' +
        '<div class="sheet-h"><b class="h3">직접 질문으로 연습</b><button class="icon-btn" data-act="closeSheet" aria-label="닫기">✕</button></div>' +
        '<p class="tiny">영어 면접 질문을 그대로 붙여 넣으세요. 요구 개수를 고르면 채점 기준에 반영됩니다.</p>' +
        '<div class="field"><label>질문 (English)</label>' +
        '<textarea id="customQ" style="min-height:104px" placeholder="e.g. How would you teach phonics to struggling readers in Grade 3? Give three strategies."></textarea></div>' +
        '<div class="field"><label>요구 개수</label><div class="seg" id="customN">' +
          '<button class="on" data-act="customN" data-v="2">2가지</button>' +
          '<button data-act="customN" data-v="3">3가지</button>' +
          '<button data-act="customN" data-v="0">제한 없음</button></div></div>' +
        '<button class="btn btn-primary mt" data-act="startCustom">이 질문으로 시작</button>' +
      '</div></div>';
    customN = 2;
  }

  /* ============================================================
     AI 평가
     ============================================================ */
  function AIError(status, detail) {
    this.status = status; this.detail = detail || '';
  }
  var autoModel = '';

  function aiPrompt(q, text, r, p) {
    var keys = (q.k || []).map(function (x) { return (KEY_LABEL[x[0]] || x[0]) + '(' + x[1] + ')'; }).join(', ');
    return '당신은 대구광역시 초등교사 임용 2차 영어면접의 수석 면접위원입니다.\n' +
      '지원자가 아래 문항에 영어로 구두 답변했습니다. 실제 면접관 관점에서 냉정하고 구체적으로 평가하고, 반드시 JSON만 출력하세요.\n\n' +
      '[문항]\n' + q.q + '\n\n' +
      '[요구 조건] ' + (q.cond || '') + ' (' + (q.condN || 3) + '가지)\n' +
      '[핵심 개념] ' + (keys || '(지정 없음)') + '\n' +
      '[답변 시간] ' + Math.round(r.seconds) + '초 / 권장 ' + (p.answer ? p.answer + '초' : '자유') + ' / ' + r.words + '단어 / ' + r.wpm + ' WPM\n' +
      '[답변]\n' + (text || '(빈 답변)') + '\n\n' +
      '평가 기준: ① 문항이 요구한 조건의 개수와 내용 충족 ② 논리 구조(두괄식, 표지어, 구체적 예시) ③ 영어 표현의 정확성·유창성 ④ 전달력(속도·분량·자신감).\n' +
      '배점: total 100점, parts는 content 35 / structure 25 / language 20 / delivery 20 만점.\n\n' +
      '출력 JSON 스키마:\n' +
      '{"band":"A+","total":88,"parts":{"content":32,"structure":21,"language":17,"delivery":18},' +
      '"summary":"두 문장 총평","strengths":["..."],"improvements":["가장 중요한 개선 3가지, 실행 방법 포함"],' +
      '"corrections":[{"before":"지원자 답변의 실제 문장","after":"교정 문장","why":"이유(한국어)"}],' +
      '"missing":["빠진 핵심 개념"],"nextDrill":"다음 연습에서 할 한 가지"}\n\n' +
      '규칙: corrections는 최대 4개이며 before는 답변에 실제로 있는 문장만. 답변이 비었거나 너무 짧으면 그 사실을 summary에 분명히 쓰세요. 한국어로 서술하되 영어 표현은 그대로 인용하세요. JSON 외의 텍스트는 출력하지 마세요.';
  }

  function parseAIJson(txt) {
    var s = String(txt || '').trim();
    s = s.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    var a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a >= 0 && b > a) s = s.slice(a, b + 1);
    return JSON.parse(s);
  }

  async function geminiPick(key) {
    if (autoModel) return autoModel;
    var res = await fetch('https://generativelanguage.googleapis.com/v1beta/models?key=' + encodeURIComponent(key));
    if (!res.ok) throw new AIError(res.status, await res.text().catch(function () { return ''; }));
    var j = await res.json();
    var cands = (j.models || []).filter(function (m) {
      return (m.supportedGenerationMethods || []).indexOf('generateContent') >= 0 && !/embedding|aqa/i.test(m.name || '');
    });
    if (!cands.length) throw new AIError(404, 'no model');
    cands.sort(function (a, b) { return scoreModel(b.name) - scoreModel(a.name); });
    return cands[0].name.replace(/^models\//, '');
  }
  function scoreModel(name) {
    name = name || ''; var s = 0;
    if (/flash/.test(name)) s += 10;
    if (/2\.5/.test(name)) s += 6;
    if (/lite|8b|small/i.test(name)) s -= 4;
    if (/exp|preview/.test(name)) s -= 2;
    return s;
  }

  async function callGemini(prompt) {
    var key = SET.aiKey;
    var model = SET.aiModel || await geminiPick(key);
    var body = {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.35, responseMimeType: 'application/json', maxOutputTokens: 2048 }
    };
    var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(key);
    var res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (res.status === 404 && SET.aiModel) {
      autoModel = ''; SET.aiModel = '';
      model = await geminiPick(key);
      url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(key);
      res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    }
    if (!res.ok) throw new AIError(res.status, await res.text().catch(function () { return ''; }));
    var j = await res.json();
    var parts = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
    var txt = parts.map(function (p) { return p.text || ''; }).join('');
    if (!txt) throw new AIError(204, 'empty');
    return { model: model, text: txt };
  }

  async function callOpenAI(prompt) {
    var model = SET.aiModel || 'gpt-4o-mini';
    var body = {
      model: model,
      temperature: 0.35,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'You are a strict but fair elementary English interview examiner. Reply with JSON only.' },
        { role: 'user', content: prompt }
      ]
    };
    var res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + SET.aiKey },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new AIError(res.status, await res.text().catch(function () { return ''; }));
    var j = await res.json();
    var txt = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    if (!txt) throw new AIError(204, 'empty');
    return { model: model, text: txt };
  }

  async function discoverGroqModels() {
    try {
      var res = await fetch(GROQ_MODELS_URL, {
        headers: { Authorization: 'Bearer ' + SET.aiKey }
      });
      if (!res.ok) return [];
      var j = await res.json();
      var list = (j.data || [])
        .map(function (m) { return m.id || ''; })
        .filter(function (id) {
          return id && !/whisper|tts|playai|guard|safeguard|orpheus|distil-whisper/i.test(id);
        });
      var pref = ['openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'qwen/qwen3-32b', 'llama-3.1-8b-instant', 'openai/gpt-oss-20b'];
      list.sort(function (a, b) {
        var ia = pref.indexOf(a), ib = pref.indexOf(b);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      });
      return list;
    } catch (e) { return []; }
  }

  async function callGroq(prompt) {
    var model = SET.aiModel || GROQ_MODEL;
    var messages = [
      { role: 'system', content: 'You are a strict but fair elementary English interview examiner. Reply with JSON only.' },
      { role: 'user', content: prompt }
    ];
    async function send(m, jsonMode) {
      var body = { model: m, temperature: 0.35, max_tokens: 2048, messages: messages };
      if (jsonMode) body.response_format = { type: 'json_object' };
      var res = await fetch(GROQ_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + SET.aiKey },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw new AIError(res.status, await res.text().catch(function () { return ''; }));
      var j = await res.json();
      var txt = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
      if (!txt) throw new AIError(204, 'empty');
      return { model: m, text: txt };
    }
    try {
      return await send(model, true);
    } catch (err) {
      if (err && err.status === 400) return await send(model, false);
      if (err && err.status === 404) {
        var cands = await discoverGroqModels();
        var tried = {}; tried[model] = true;
        var fallbacks = cands.concat(['openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'llama-3.1-8b-instant']);
        for (var i = 0; i < fallbacks.length; i++) {
          var cand = fallbacks[i];
          if (!cand || tried[cand]) continue;
          tried[cand] = true;
          try {
            var out = await send(cand, true);
            SET.aiModel = cand; SET.aiModels.groq = cand; saveSettings(SET);
            return out;
          } catch (e2) {
            if (e2 && e2.status === 400) {
              var out2 = await send(cand, false);
              SET.aiModel = cand; SET.aiModels.groq = cand; saveSettings(SET);
              return out2;
            }
            if (!e2 || e2.status !== 404) throw e2;
          }
        }
      }
      throw err;
    }
  }

  function aiErrorText(err) {
    var st = err && err.status;
    var d = String((err && err.detail) || '');
    if (st === 429 && SET.aiProvider === 'groq') {
      return /per day|rpd|daily/i.test(d)
        ? 'Groq 무료 하루 한도(1,000회)를 모두 썼습니다(429). 내일 다시 시도하거나 다른 제공자 키를 넣어 주세요.'
        : 'Groq 무료 사용 한도에 걸렸습니다(429). 분당 요청 한도이니 잠시 후 다시 시도해 주세요.';
    }
    if (/quota|credit|billing|insufficient/i.test(d) && st === 429) return 'API 사용 한도 또는 크레딧이 부족합니다(429). 결제·잔액을 확인하거나 다른 키를 넣어 주세요.';
    if (st === 401 || st === 403) return 'API 키가 올바르지 않거나 권한이 없습니다(' + st + '). 설정에서 키를 확인해 주세요.';
    if (st === 429) return 'API 사용 한도에 걸렸습니다(429). 잠시 후 다시 시도하세요.';
    if (st === 404) return '모델을 찾지 못했습니다(404). 설정의 모델을 비워 자동 선택으로 두거나 다른 모델명을 넣어 주세요.';
    if (st === 204) return 'AI가 빈 응답을 보냈습니다. 다시 시도해 주세요.';
    if (!st) return '네트워크 오류로 AI에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요.';
    return 'AI 평가에 실패했습니다(' + st + '). 잠시 후 다시 시도해 주세요.';
  }

  async function runAI() {
    if (S.aiBusy) return;
    var q = currentQ(), r = S.result;
    if (!q || !r) return;
    if (!SET.aiKey || SET.aiProvider === 'off') { toast('설정에서 API 키를 먼저 입력하세요'); S.screen = 'settings'; render(); return; }
    S.aiBusy = true; S.aiError = ''; S.ai = null;
    var card = document.getElementById('aiCard');
    if (card) card.innerHTML = aiCardHTML();
    var p = preset();
    try {
      var prompt = aiPrompt(q, S.answer, r, p);
      var out = (SET.aiProvider === 'gemini') ? await callGemini(prompt)
        : (SET.aiProvider === 'groq') ? await callGroq(prompt)
        : await callOpenAI(prompt);
      var data = parseAIJson(out.text);
      data.__model = out.model;
      S.ai = data;
    } catch (err) {
      S.aiError = aiErrorText(err);
    }
    S.aiBusy = false;
    if (S.screen === 'result') {
      var c2 = document.getElementById('aiCard');
      if (c2) c2.innerHTML = aiCardHTML();
    }
  }

  async function testAI() {
    readSettingsFromDom();
    if (!SET.aiKey || SET.aiProvider === 'off') { toast('제공자와 API 키를 먼저 입력하세요'); return; }
    toast('연결을 확인하는 중입니다…');
    try {
      var out;
      if (SET.aiProvider === 'gemini') {
        out = await callGemini('Reply with exactly this JSON: {"ok":true}');
      } else if (SET.aiProvider === 'groq') {
        out = await callGroq('Reply with exactly this JSON: {"ok":true}');
      } else {
        out = await callOpenAI('Reply with exactly this JSON: {"ok":true}');
      }
      var j = parseAIJson(out.text);
      toast('연결 성공 · ' + out.model + (j && j.ok ? '' : ''));
    } catch (err) {
      toast(aiErrorText(err));
    }
  }

  /* ============================================================
     이벤트
     ============================================================ */
  var customN = 2;

  function go(screen) {
    if (S.screen === 'settings') readSettingsFromDom();
    stopSpeak();
    if (screen !== 'answer') stopRec();
    if (S.screen === 'home' && screen !== 'home') {
      try { history.pushState({ s: screen }, ''); } catch (e) {}
    }
    S.screen = screen;
    if (screen === 'q') S.showKo = false;
    render();
  }

  function startQuestion(id) {
    closeSheet();
    var q = null;
    if (id === 'custom') q = S.custom;
    else for (var i = 0; i < QUESTIONS.length; i++) if (QUESTIONS[i].id === id) q = QUESTIONS[i];
    if (!q) {
      if (id === 'custom') toast('직접 입력한 질문은 다시 입력해야 합니다');
      go('home');
      return;
    }
    S.qid = id;
    S.memo = '';
    S.answer = '';
    S.result = null; S.ai = null; S.aiError = '';
    S.showModel = false;
    go('q');
  }

  function nextQuestion() {
    var list = pool();
    if (!list.length) list = QUESTIONS;
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].id === S.qid) idx = i;
    var next = list[(idx + 1) % list.length];
    startQuestion(next.id);
  }

  function readSettingsFromDom() {
    var c = document.getElementById('setCandidate');
    if (c) SET.candidate = c.value.trim();
    var k = document.getElementById('setAiKey');
    if (k) {
      SET.aiKey = k.value.trim();
      if (SET.aiProvider !== 'off') SET.aiKeys[SET.aiProvider] = SET.aiKey;
    }
    var m = document.getElementById('setAiModel');
    if (m) {
      SET.aiModel = m.value.trim();
      if (SET.aiProvider !== 'off') SET.aiModels[SET.aiProvider] = SET.aiModel;
    }
    var v = document.getElementById('setVoice');
    if (v) SET.voice = v.value;
    saveSettings(SET);
  }

  function clearHistory() {
    saveHistoryList([]);
    toast('연습 기록을 모두 지웠습니다');
    render();
  }

  /* 설정의 전체 점수·연습 기록 초기화 — 키·음성·응시번호는 그대로 둔다 */
  function resetAllScores() {
    var n = loadHistory().length;
    saveHistoryList([]);
    S.resetConfirm = false;
    toast(n ? '연습 기록 ' + n + '건과 점수를 모두 지웠습니다' : '지울 연습 기록이 없습니다');
    render();
  }

  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    var id = t.getAttribute('data-id');
    var v = t.getAttribute('data-v');

    if (t.hasAttribute('data-stop')) { ev.stopPropagation(); }

    switch (act) {
      case 'go':
        go(t.getAttribute('data-screen'));
        break;
      case 'back':
        if (S.screen === 'q' || S.screen === 'prep' || S.screen === 'answer') go('home');
        else if (S.screen === 'result') go('home');
        else if (S.screen === 'detail') go('history');
        else go('home');
        break;
      case 'preset':
        S.presetId = id; render(); break;
      case 'area':
        S.area = id; render(); break;
      case 'start':
        startQuestion(id); break;
      case 'open':
        openSheet(id); break;
      case 'closeSheet':
        if (ev.target.closest('.sheet') && t.classList.contains('mask')) break;
        closeSheet(); break;
      case 'custom':
        openCustom(); break;
      case 'customN':
        customN = parseInt(v, 10);
        document.querySelectorAll('#customN button').forEach(function (b) { b.classList.toggle('on', b === t); });
        break;
      case 'startCustom':
        var ta = document.getElementById('customQ');
        var txt = ta ? ta.value.trim() : '';
        if (!txt) { toast('질문을 입력해 주세요'); return; }
        S.custom = {
          id: 'custom', area: 'all', tags: ['직접 입력'], q: txt,
          ko: '직접 입력한 질문입니다. 요구 개수에 맞춰 답변 구조를 만드세요.',
          cond: customN ? customN + '가지 방안 + 구체적 예시' : '자유 구성 (두 가지 이상 구조화)',
          condN: customN || 2,
          k: [],
          hints: ['두괄식으로 결론을 먼저 말하고, “First / Second / Finally”로 개수를 드러내세요.', '각 방안에 교실 장면(누가·언제·어떻게)을 하나씩 붙이세요.', '“That’s all. Thank you.”로 종료하세요.'],
          model: '', modelKo: '직접 입력 문항은 AI 심층 평가(설정에서 키 입력)를 사용하면 문장 교정과 맞춤 모범 표현을 받을 수 있습니다.',
          expr: []
        };
        startQuestion('custom');
        break;
      case 'toPrep':
        stopSpeak(); go('prep'); break;
      case 'toAnswer':
        stopSpeak(); go('answer');
        if (SR) setTimeout(function () { if (S.screen === 'answer' && !R.active) startRec(); }, 350);
        break;
      case 'mic':
        if (R.active) stopRec(); else startRec();
        break;
      case 'appendClosing':
        var ta2 = document.getElementById('answerText');
        if (!ta2) break;
        if (/that'?s all/i.test(ta2.value)) { toast('이미 종료 인사가 있습니다'); break; }
        ta2.value = (ta2.value.trim() ? ta2.value.trim() + ' ' : '') + "That's all. Thank you.";
        S.answer = ta2.value; updateWC();
        break;
      case 'finish':
        finishAnswer(false); break;
      case 'tts':
        var what = t.getAttribute('data-what');
        var q = currentQ();
        if (!q) break;
        if (speaking()) { stopSpeak(); break; }
        if (what === 'model') {
          if (q.model) speak(q.model, SET.rate);
          else toast('이 문항에는 기본 모범 답변이 없습니다');
        } else speak(q.q, SET.rate);
        break;
      case 'ttsModel':
        var qm = null;
        for (var i2 = 0; i2 < QUESTIONS.length; i2++) if (QUESTIONS[i2].id === id) qm = QUESTIONS[i2];
        if (qm) speak(qm.model, SET.rate);
        break;
      case 'rate':
        SET.rate = parseFloat(v); saveSettings(SET);
        document.querySelectorAll('.speeds button, #rateSeg button').forEach(function (b) {
          b.classList.toggle('on', Math.abs(parseFloat(b.getAttribute('data-v')) - SET.rate) < 0.01);
        });
        toast('속도 ' + SET.rate + 'x');
        break;
      case 'toggleKo':
        S.showKo = !S.showKo;
        var box = document.querySelector('.q-ko');
        if (box) box.classList.toggle('show', S.showKo);
        break;
      case 'showModel':
        S.showModel = true; render(); break;
      case 'again':
        S.answer = ''; S.result = null; S.ai = null; S.aiError = '';
        go('answer');
        if (SR) setTimeout(function () { if (S.screen === 'answer' && !R.active) startRec(); }, 350);
        break;
      case 'next':
        nextQuestion(); break;
      case 'ai':
        runAI(); break;
      case 'detail':
        S.detailId = id; go('detail'); break;
      case 'clearHistory':
        clearHistory(); break;
      case 'resetAsk':
        readSettingsFromDom();
        S.resetConfirm = true; render(); break;
      case 'resetCancel':
        readSettingsFromDom();
        S.resetConfirm = false; render(); break;
      case 'resetDo':
        resetAllScores(); break;
      case 'provider':
        readSettingsFromDom();               /* 지금 제공자의 키·모델을 먼저 저장하고 */
        SET.aiProvider = v;
        SET.aiKey = v === 'off' ? '' : (SET.aiKeys[v] || '');
        SET.aiModel = v === 'off' ? '' : (SET.aiModels[v] || '');
        S.resetConfirm = false;
        saveSettings(SET); render(); break;
      case 'toggle':
        readSettingsFromDom();
        var k = t.getAttribute('data-k');
        SET[k] = !SET[k]; saveSettings(SET);
        t.classList.toggle('on', SET[k]);
        t.setAttribute('aria-checked', String(SET[k]));
        break;
      case 'saveSettings':
        readSettingsFromDom();
        toast('저장했습니다');
        if (S.screen !== 'settings') go('home');
        break;
      case 'saveClose':
        readSettingsFromDom();
        toast('저장했습니다');
        go('home');
        break;
      case 'testAI':
        testAI(); break;
      case 'testVoice':
        speak('Good morning. I am candidate number ' + (SET.candidate || '15') + '. Thank you for the question.', SET.rate);
        break;
    }
  });

  /* 시트 배경 클릭만 닫기 */
  document.addEventListener('mousedown', function (ev) {
    var mask = ev.target.closest('.mask');
    if (mask && !ev.target.closest('.sheet')) closeSheet();
  });

  document.addEventListener('change', function (ev) {
    if (ev.target.id === 'setAiKey' || ev.target.id === 'setAiModel' || ev.target.id === 'setCandidate' || ev.target.id === 'setVoice') {
      readSettingsFromDom();
    }
  });

  /* 브라우저 뒤로가기 = 앱 안에서 홈으로 */
  history.replaceState({ s: 'home' }, '');
  window.addEventListener('popstate', function () {
    if (S.screen !== 'home') go('home');
  });

  /* ---------- start ---------- */
  render();

  /* 테스트·디버깅용 (화면에는 노출되지 않음) */
  window.__app = {
    state: S, go: go, start: startQuestion, finish: finishAnswer,
    evaluate: evaluate, questions: QUESTIONS, settings: SET, openSheet: openSheet
  };
})();

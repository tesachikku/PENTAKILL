const MAX_STAGE = 5;
const HIT_PAUSE_MS = 760;
const CAMPAIGN_URL = "https://Pentakill-Challenge.gg";
const APP_DOWNLOAD_URL = "https://myloveactor.onelink.me/CmEy/j7b7ba2g";
const FEEDBACK_LABELS = ["HIT!", "DOUBLE!!", "TRIPLE!!", "QUADRA!!", "PENTAKILL!!"];
const PLAYERS = [
  { id: "oner", ko: "오너", en: "Oner", ja: "オーナー", vi: "Oner", image: "assets/players/oner.png" },
  { id: "faker", ko: "페이커", en: "Faker", ja: "フェイカー", vi: "Faker", image: "assets/players/faker.png" },
  { id: "gumayusi", ko: "구마유시", en: "Gumayusi", ja: "グマユシ", vi: "Gumayusi", image: "assets/players/gumayusi.png" },
  { id: "keria", ko: "케리아", en: "Keria", ja: "ケリア", vi: "Keria", image: "assets/players/keria.png" },
  { id: "doran", ko: "도란", en: "Doran", ja: "ドラン", vi: "Doran", image: "assets/players/doran.png" },
  { id: "chovy", ko: "쵸비", en: "Chovy", ja: "チョビー", vi: "Chovy", image: "assets/players/chovy.png" },
];
const RESULT_POSTERS = {
  oner: {
    ko: "assets/ko/결과지_오너_ko.jpg",
    en: "assets/en/결과지_오너_en.jpg",
    ja: "assets/ja/결과지_오너_ja.jpg",
  },
  faker: {
    ko: "assets/ko/결과지_페이커_ko.jpg",
    en: "assets/en/결과지_페이커_en.jpg",
    ja: "assets/ja/결과지_페이커_ja.jpg",
  },
  gumayusi: {
    ko: "assets/ko/결과지_구마유시_ko.jpg",
    en: "assets/en/결과지_구마유시_en.jpg",
    ja: "assets/ja/결과지_구마유시_ja.jpg",
  },
  keria: {
    ko: "assets/ko/결과지_케리아_ko.jpg",
    en: "assets/en/결과지_케리아_en.jpg",
    ja: "assets/ja/결과지_케리아_ja.jpg",
  },
  doran: {
    ko: "assets/ko/결과지_도란_ko.jpg",
    en: "assets/en/결과지_도란_en.jpg",
    ja: "assets/ja/결과지_도란_ja.jpg",
  },
  chovy: {
    ko: "assets/ko/결과지_쵸비_ko.jpg",
    en: "assets/en/결과지_쵸비_en.jpg",
    ja: "assets/ja/결과지_쵸비_ja.jpg",
  },
};
const TRANSLATIONS = {
  ko: {
    htmlLang: "ko",
    attack: "공격",
    retry: "다시",
    touchToAttack: "터치해서 공격",
    ready: "공격 버튼을 누르면 시작합니다",
    aim: "보라색 구간에 맞춰 공격하세요",
    campaignTitle: "최애돌 셀럽",
    campaignSubtitle: "펜타킬 광고 챌린지",
    resultCampaignTitle: "최애돌 셀럽 : 펜타킬 광고 챌린지",
    modalTitle: "ACE 달성!",
    modalDesc: "최애 선수를 선택하고 결과지를 만들어보세요.",
    imagePick: "선수를 선택하면 이미지가 표시됩니다",
    imagePending: "이미지 준비중",
    makeResult: "결과지 만들기",
    makingResult: "생성중",
    later: "나중에",
    save: "결과 저장",
    share: "공유",
    close: "닫기",
    defeatTitle: "패배!",
    defeatDesc: "펜타킬에 실패했습니다.",
    retryGame: "다시 하기",
    adGift: "펜타킬 광고 선물하러 가기",
    shareTitle: "펜타킬 광고 챌린지",
    shareText: "최애돌 셀럽 : 펜타킬 광고 챌린지",
    selectPlayerFirst: "최애 선수를 먼저 선택하세요.",
    resultPogLabel: "PLAYER OF THE GAME /",
    resultDateLabel: "DATE /",
    resultClearTime: "CLEAR TIME /",
    resultAdImage: "펜타킬 하이커 스테이션 광고",
    resultStagesLine1: "내부 미디어보드  ·  외부 미디어보드",
    resultStagesLine2: "실린더 A/B  ·  하이커스테이지",
    resultGiftCtaLines: ["지금 바로 {brand}에서 투표하고", "펜타킬 광고 {name}에게 {gift} 🎁"],
    resultTwitterCta: "{time} 기록 X에 자랑하기 🔥 ✅",
    randomCopies: [
      "ACE {name}, 펜타킬 완성!",
      "{name}, 펜타킬로 증명한 LEGEND의 시작!",
      "GOAT {name}의 완벽한 펜타킬!",
      "{name}, 펜타킬로 써 내려간 LEGEND의 기록!",
      "{name}, 펜타킬로 입증한 ACE의 존재감!",
    ],
    shareLines: [
      "🔥 최애돌 셀럽 : 펜타킬 광고 챌린지 🔥",
      "",
      "⚔️ {time} 만에 펜타킬 달성 완료! 🎮",
      "🏆 {name}에게 역대급 글로벌 광고를 선물해보세요🎁",
      "",
      "🎮 지금 펜타킬에 도전하고 최애 선수에게 광고 선물하기! 👇🏻",
      "{url}",
      "",
      "#최애돌셀럽 #{name} #펜타킬챌린지 #하이커스테이션",
    ],
    time: "TIME",
    bestTime: "BEST",
    timingSuffix: "타이밍",
    ace: "ACE",
    miss: "MISS!",
    fail: "실패",
    perfectCount: "PERFECT",
    top: "TOP",
    quality: { PERFECT: "PERFECT", GREAT: "GREAT", HIT: "HIT" },
    kills: [
      { count: "1킬", label: "킬", location: "내부 미디어보드" },
      { count: "2킬", label: "더블 킬", location: "외부 미디어보드" },
      { count: "3킬", label: "트리플 킬", location: "실린더 A" },
      { count: "4킬", label: "쿼드라 킬", location: "실린더 B" },
      { count: "5킬", label: "펜타 킬", location: "HIKR 스테이지" },
    ],
  },
  en: {
    htmlLang: "en",
    attack: "ATTACK",
    retry: "Retry",
    touchToAttack: "Tap to attack",
    ready: "Tap attack to start",
    aim: "Attack inside the purple zone",
    campaignTitle: "Choeaedol Celeb",
    campaignSubtitle: "Penta Kill Ad Challenge",
    resultCampaignTitle: "Choeaedol Celeb : Penta Kill Ad Challenge",
    modalTitle: "ACE Achieved!",
    modalDesc: "Select your favorite player to create a result card.",
    imagePick: "Select a player to preview image",
    imagePending: "Image coming soon",
    makeResult: "Create card",
    makingResult: "Creating",
    later: "Later",
    save: "Save result",
    share: "Share",
    close: "Close",
    defeatTitle: "Defeat!",
    defeatDesc: "You missed the Penta Kill.",
    retryGame: "Try Again",
    adGift: "Gift a Penta Kill ad",
    shareTitle: "Penta Kill Ad Challenge",
    shareText: "Choeaedol Celeb : Penta Kill Ad Challenge",
    selectPlayerFirst: "Select a player first.",
    resultPogLabel: "PLAYER OF THE GAME /",
    resultDateLabel: "DATE /",
    resultClearTime: "CLEAR TIME /",
    resultAdImage: "Penta Kill HIKR Station Ad",
    resultStagesLine1: "Internal Media Board  ·  External Media Board",
    resultStagesLine2: "Cylinder A/B  ·  HIKR Stage",
    resultGiftCtaLines: ["Vote now on {brand}", "and {gift} a Penta Kill ad to {name} 🎁"],
    resultTwitterCta: "Share your {time} record on X 🔥 ✅",
    randomCopies: [
      "ACE {name}, Penta Kill complete!",
      "{name}, the start of a LEGEND proven by Penta Kill!",
      "GOAT {name}'s perfect Penta Kill!",
      "{name}, a LEGEND record written by Penta Kill!",
      "{name}, ACE presence proven by Penta Kill!",
    ],
    shareLines: [
      "🔥 Choeaedol Celeb : Penta Kill Ad Challenge 🔥",
      "",
      "⚔️ Penta Kill cleared in {time}! 🎮",
      "🏆 Gift {name} a global ad campaign 🎁",
      "",
      "🎮 Take the Penta Kill challenge and gift your favorite player an ad! 👇🏻",
      "{url}",
      "",
      "#ChoeaedolCeleb #{name} #PentaKillChallenge #HIKRStation",
    ],
    time: "TIME",
    bestTime: "BEST",
    timingSuffix: "Timing",
    ace: "ACE",
    miss: "MISS!",
    fail: "Failed",
    perfectCount: "PERFECT",
    top: "TOP",
    quality: { PERFECT: "PERFECT", GREAT: "GREAT", HIT: "HIT" },
    kills: [
      { count: "1 Kill", label: "Kill", location: "Internal Media Board" },
      { count: "2 Kills", label: "Double Kill", location: "External Media Board" },
      { count: "3 Kills", label: "Triple Kill", location: "Cylinder A" },
      { count: "4 Kills", label: "Quadra Kill", location: "Cylinder B" },
      { count: "5 Kills", label: "Penta Kill", location: "HIKR Stage" },
    ],
  },
  ja: {
    htmlLang: "ja",
    attack: "攻撃",
    retry: "もう一度",
    touchToAttack: "タップして攻撃",
    ready: "攻撃ボタンでスタート",
    aim: "紫のゾーンに合わせて攻撃",
    campaignTitle: "最愛ドルスター",
    campaignSubtitle: "ペンタキル広告チャレンジ",
    resultCampaignTitle: "最愛ドルスター：ペンタキル広告チャレンジ",
    modalTitle: "ACE達成!",
    modalDesc: "推し選手を選んで結果カードを作りましょう。",
    imagePick: "選手を選ぶと画像が表示されます",
    imagePending: "画像準備中",
    makeResult: "結果カード作成",
    makingResult: "作成中",
    later: "あとで",
    save: "結果を保存",
    share: "共有",
    close: "閉じる",
    defeatTitle: "敗北!",
    defeatDesc: "ペンタキルに失敗しました。",
    retryGame: "もう一度",
    adGift: "ペンタキル広告を贈る",
    shareTitle: "ペンタキル広告チャレンジ",
    shareText: "最愛ドルスター：ペンタキル広告チャレンジ",
    selectPlayerFirst: "先に選手を選んでください。",
    resultPogLabel: "PLAYER OF THE GAME /",
    resultDateLabel: "DATE /",
    resultClearTime: "CLEAR TIME /",
    resultAdImage: "ペンタキルHIKRステーション広告",
    resultStagesLine1: "内部メディアボード  ·  外部メディアボード",
    resultStagesLine2: "シリンダーA/B  ·  HIKRステージ",
    resultGiftCtaLines: ["今すぐ{brand}で投票して", "{name}にペンタキル広告を{gift} 🎁"],
    resultTwitterCta: "{time}の記録をXで自慢する 🔥 ✅",
    randomCopies: [
      "ACE {name}、ペンタキル完成!",
      "{name}、ペンタキルで証明したLEGENDの始まり!",
      "GOAT {name}の完璧なペンタキル!",
      "{name}、ペンタキルで刻んだLEGENDの記録!",
      "{name}、ペンタキルで証明したACEの存在感!",
    ],
    shareLines: [
      "🔥 最愛ドルスター：ペンタキル広告チャレンジ 🔥",
      "",
      "⚔️ {time}でペンタキル達成完了! 🎮",
      "🏆 {name}にグローバル広告を贈ろう🎁",
      "",
      "🎮 今すぐペンタキルに挑戦して推し選手に広告を贈る! 👇🏻",
      "{url}",
      "",
      "#最愛ドルスター #{name} #ペンタキルチャレンジ #HIKRステーション",
    ],
    time: "TIME",
    bestTime: "BEST",
    timingSuffix: "タイミング",
    ace: "ACE",
    miss: "ミス!",
    fail: "失敗",
    perfectCount: "PERFECT",
    top: "TOP",
    quality: { PERFECT: "PERFECT", GREAT: "GREAT", HIT: "HIT" },
    kills: [
      { count: "1キル", label: "キル", location: "内部メディアボード" },
      { count: "2キル", label: "ダブルキル", location: "外部メディアボード" },
      { count: "3キル", label: "トリプルキル", location: "シリンダーA" },
      { count: "4キル", label: "クアドラキル", location: "シリンダーB" },
      { count: "5キル", label: "ペンタキル", location: "HIKRステージ" },
    ],
  },
  vi: {
    htmlLang: "vi",
    attack: "Tấn công",
    retry: "Lại",
    touchToAttack: "Chạm để tấn công",
    ready: "Nhấn tấn công để bắt đầu",
    aim: "Tấn công khi trúng vùng tím",
    campaignTitle: "Choeaedol Celeb",
    campaignSubtitle: "Thử thách quảng cáo Penta Kill",
    resultCampaignTitle: "Choeaedol Celeb : Thử thách quảng cáo Penta Kill",
    modalTitle: "Đạt ACE!",
    modalDesc: "Chọn tuyển thủ yêu thích để tạo thẻ kết quả.",
    imagePick: "Chọn tuyển thủ để xem ảnh",
    imagePending: "ảnh đang chuẩn bị",
    makeResult: "Tạo thẻ kết quả",
    makingResult: "Đang tạo",
    later: "Để sau",
    save: "Lưu kết quả",
    share: "Chia sẻ",
    close: "Đóng",
    defeatTitle: "Thất bại!",
    defeatDesc: "Bạn chưa đạt Penta Kill.",
    retryGame: "Chơi lại",
    adGift: "Tặng quảng cáo Penta Kill",
    shareTitle: "Thử thách quảng cáo Penta Kill",
    shareText: "Choeaedol Celeb : Thử thách quảng cáo Penta Kill",
    selectPlayerFirst: "Vui lòng chọn tuyển thủ trước.",
    resultPogLabel: "PLAYER OF THE GAME /",
    resultDateLabel: "DATE /",
    resultClearTime: "CLEAR TIME /",
    resultAdImage: "Quảng cáo Penta Kill tại HIKR Station",
    resultStagesLine1: "Bảng media trong nhà  ·  Bảng media ngoài trời",
    resultStagesLine2: "Cylinder A/B  ·  Sân khấu HIKR",
    resultGiftCtaLines: ["Bình chọn ngay trên {brand}", "và {gift} quảng cáo Penta Kill cho {name} 🎁"],
    resultTwitterCta: "Khoe kỷ lục {time} trên X 🔥 ✅",
    randomCopies: [
      "ACE {name}, hoàn thành Penta Kill!",
      "{name}, khởi đầu LEGEND được chứng minh bằng Penta Kill!",
      "Penta Kill hoàn hảo của GOAT {name}!",
      "{name}, kỷ lục LEGEND được viết bằng Penta Kill!",
      "{name}, sự hiện diện ACE được chứng minh bằng Penta Kill!",
    ],
    shareLines: [
      "🔥 Choeaedol Celeb : Thử thách quảng cáo Penta Kill 🔥",
      "",
      "⚔️ Hoàn thành Penta Kill trong {time}! 🎮",
      "🏆 Hãy tặng {name} một quảng cáo toàn cầu đỉnh cao🎁",
      "",
      "🎮 Thử thách Penta Kill ngay và tặng quảng cáo cho tuyển thủ yêu thích! 👇🏻",
      "{url}",
      "",
      "#ChoeaedolCeleb #{name} #PentaKillChallenge #HIKRStation",
    ],
    time: "TIME",
    bestTime: "BEST",
    timingSuffix: "Timing",
    ace: "ACE",
    miss: "MISS!",
    fail: "Thất bại",
    perfectCount: "PERFECT",
    top: "TOP",
    quality: { PERFECT: "PERFECT", GREAT: "GREAT", HIT: "HIT" },
    kills: [
      { count: "1 Kill", label: "Kill", location: "Bảng media trong nhà" },
      { count: "2 Kills", label: "Double Kill", location: "Bảng media ngoài trời" },
      { count: "3 Kills", label: "Triple Kill", location: "Cylinder A" },
      { count: "4 Kills", label: "Quadra Kill", location: "Cylinder B" },
      { count: "5 Kills", label: "Penta Kill", location: "Sân khấu HIKR" },
    ],
  },
};
const STAGES = [
  { zone: 25, speed: 52, grace: 1.05 },
  { zone: 19, speed: 65, grace: 0.78 },
  { zone: 14, speed: 80, grace: 0.55 },
  { zone: 10.5, speed: 96, grace: 0.36 },
  { zone: 7.2, speed: 112, grace: 0.2 },
];
const STAGE_BACKGROUNDS = [
  "assets/01_킬_내부미디어.jpg",
  "assets/02_더블 킬_외부미디어.jpg",
  "assets/03_트리플 쿼드라킬_실린더 ab.jpg",
  "assets/03_트리플 쿼드라킬_실린더 ab.jpg",
  "assets/04_펜타킬_스테이지.jpg",
];
const PLAYER_POSE_ASSETS = {
  idle: ["assets/레티_측면.png", "assets/player-character.png", "assets/character-player.png", "assets/hero-character.png"],
  attack: ["assets/레티_공격.png"],
};
const BATTLE_LAYER_ASSETS = {
  enemy: ["assets/enemy-character2.png", "assets/enemy-character.png", "assets/enemy-character1.png", "assets/character-enemy.png", "assets/target-character.png"],
};
const STAGE_ENEMY_ASSETS = [
  "assets/enemy-character2.png",
  "assets/enemy-character1.png",
  "assets/enemy-character2.png",
  "assets/enemy-character2.png",
  "assets/enemy-character1.png",
];
const ATTACK_EFFECTS = ["oner-mint", "faker-gold", "gumayusi-red", "keria-sky", "doran-green", "chovy-purple"];
const ENEMY_FORMATION = [
  { right: 16, bottom: 13, size: 22, z: 5, opacity: 1 },
  { right: 6, bottom: 20, size: 18, z: 4, opacity: 0.94 },
  { right: 26, bottom: 22, size: 17, z: 3, opacity: 0.92 },
  { right: 12, bottom: 32, size: 15, z: 2, opacity: 0.88 },
  { right: 31, bottom: 35, size: 14, z: 1, opacity: 0.84 },
];
const STAGE_ENEMY_FORMATIONS = [
  [{ right: 15, bottom: 22, size: 27.2, z: 5, opacity: 1 }],
  [{ right: 15, bottom: 18, size: 34.7, z: 5, opacity: 1 }],
  [
    { right: 4, bottom: 20, size: 30.4, z: 5, opacity: 1 },
    { right: 32, bottom: 35, size: 19.2, z: 4, opacity: 0.96 },
  ],
  [
    { right: 4, bottom: 20, size: 30.4, z: 5, opacity: 1 },
    { right: 32, bottom: 35, size: 19.2, z: 4, opacity: 0.96 },
  ],
  [{ right: 15, bottom: 18, size: 34.7, z: 5, opacity: 1 }],
];
const arena = document.querySelector("#arena");
const battleFrame = document.querySelector(".battle-frame");
const battleStage = document.querySelector(".battle-stage");
const battleBg = document.querySelector(".battle-bg");
const playerCharacter = document.querySelector(".player-character");
const enemyCharacter = document.querySelector(".enemy-character");
const track = document.querySelector("#track");
const pointer = document.querySelector("#pointer");
const successZone = document.querySelector("#successZone");
const playButton = document.querySelector("#playButton");
const statusText = document.querySelector("#statusText");
const subText = document.querySelector("#subText");
const campaignTitle = document.querySelector("#campaignTitle");
const campaignSubtitle = document.querySelector("#campaignSubtitle");
const stageLabel = document.querySelector("#stageLabel");
const topTimer = document.querySelector("#topTimer");
const bestLabel = document.querySelector("#bestLabel");
const attackText = document.querySelector("#attackText");
const feedbackPop = document.querySelector("#feedbackPop");
const screenFlash = document.querySelector("#screenFlash");
const particleLayer = document.querySelector("#particleLayer");
const languageButtons = [...document.querySelectorAll("[data-lang]")];
const combos = [...document.querySelectorAll(".combo")];
const favoriteModal = document.querySelector("#favoriteModal");
const defeatModal = document.querySelector("#defeatModal");
const resultModal = document.querySelector("#resultModal");
const modalTitle = document.querySelector("#modalTitle");
const modalDesc = document.querySelector("#modalDesc");
const playerGrid = document.querySelector("#playerGrid");
const makeResultButton = document.querySelector("#makeResultButton");
const skipResultButton = document.querySelector("#skipResultButton");
const defeatTitle = document.querySelector("#defeatTitle");
const defeatDesc = document.querySelector("#defeatDesc");
const defeatRetryButton = document.querySelector("#defeatRetryButton");
const resultCanvas = document.querySelector("#resultCanvas");
const saveResultButton = document.querySelector("#saveResultButton");
const giftResultButton = document.querySelector("#giftResultButton");
const shareResultButton = document.querySelector("#shareResultButton");
const closeResultButton = document.querySelector("#closeResultButton");
const resultContext = resultCanvas.getContext("2d");

const state = {
  running: false,
  ended: false,
  cleared: false,
  stage: 1,
  position: 0,
  direction: 1,
  speed: 40,
  zoneStart: 35,
  zoneWidth: 30,
  grace: 1,
  lastFrame: 0,
  perfects: 0,
  startTime: 0,
  clearTimeMs: 0,
  lang: localStorage.getItem("pentakillLang") || "ko",
  bestStage: Number(localStorage.getItem("pentakillBestStage") || localStorage.getItem("pentakillBest") || 0),
  bestTimeMs: Number(localStorage.getItem("pentakillBestTimeMs") || 0),
  audioContext: null,
  inputLocked: false,
  inputLockTimer: 0,
  hitPaused: false,
  pauseStarted: 0,
  feedbackTimer: 0,
  lastTimerLabelUpdate: 0,
  selectedPlayerId: localStorage.getItem("pentakillSelectedPlayer") || "",
  lastResultBlob: null,
  isRenderingResult: false,
  clearDate: "",
  resultCopyIndex: 0,
  enemySrc: "",
  playerIdleSrc: "",
  playerAttackSrc: "",
  stageEffects: [],
};

function t() {
  return TRANSLATIONS[state.lang] || TRANSLATIONS.ko;
}

function killStage(stageNumber) {
  return t().kills[stageNumber - 1];
}

function playerName(player) {
  return player[state.lang] || player.ko;
}

function selectedPlayer() {
  return PLAYERS.find((player) => player.id === state.selectedPlayerId) || null;
}

function resultPosterSrc(player) {
  const posters = RESULT_POSTERS[player.id] || {};
  const posterLang = state.lang === "vi" ? "en" : state.lang;
  return posters[posterLang] || posters.en || posters.ko || "";
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function shuffledAttackEffects() {
  return [...ATTACK_EFFECTS].sort(() => Math.random() - 0.5);
}

function formatTime(milliseconds) {
  if (!milliseconds) return "--.--s";
  return `${(milliseconds / 1000).toFixed(2)}s`;
}

function formatClockTime(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor((milliseconds || 0) / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (value) => String(value).padStart(2, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function formatShareSeconds(milliseconds) {
  const seconds = ((milliseconds || 0) / 1000).toFixed(2);
  const suffixes = { ko: "초", en: "s", ja: "秒", vi: " giây" };
  return `${seconds}${suffixes[state.lang] || suffixes.ko}`;
}

function formatDate(date = new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatDateOnly(dateText = state.clearDate || formatDate()) {
  return String(dateText).split(" ")[0] || formatDate().split(" ")[0];
}

function fillTemplate(text, values) {
  return String(text).replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return entities[char];
  });
}

function highlightHtml(value, className = "cta-highlight") {
  return `<span class="${className}">${escapeHtml(value)}</span>`;
}

function ctaBrandName() {
  const names = {
    ko: "최애돌 셀럽",
    en: "Choeaedol Celeb",
    ja: "最愛ドルスター",
    vi: "Choeaedol Celeb",
  };
  return names[state.lang] || names.ko;
}

function ctaGiftText() {
  const labels = {
    ko: "선물하기",
    en: "gift",
    ja: "贈る",
    vi: "tặng",
  };
  return labels[state.lang] || labels.ko;
}

function resultGiftCtaHtml(name, time) {
  const values = {
    name: escapeHtml(name),
    time: escapeHtml(time),
    brand: highlightHtml(ctaBrandName()),
    gift: highlightHtml(ctaGiftText()),
  };
  return (t().resultGiftCtaLines || TRANSLATIONS.ko.resultGiftCtaLines)
    .map((line) => fillTemplate(line, values))
    .join("<br>");
}

function resultShareCtaHtml(name, time) {
  const template = t().resultTwitterCta || TRANSLATIONS.ko.resultTwitterCta;
  return fillTemplate(template, {
    name: escapeHtml(name),
    time: highlightHtml(time, "cta-time"),
  });
}

function resultCopy(name) {
  const copies = t().randomCopies || TRANSLATIONS.ko.randomCopies;
  const template = copies[state.resultCopyIndex % copies.length] || copies[0];
  return fillTemplate(template, { name });
}

function shareMessage(name, url = CAMPAIGN_URL) {
  const lines = t().shareLines || TRANSLATIONS.ko.shareLines;
  return lines.map((line) => fillTemplate(line, { name, time: formatShareSeconds(state.clearTimeMs), url })).join("\n");
}

function replayClass(element, className) {
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}

function feedbackLabel(stageNumber) {
  return FEEDBACK_LABELS[stageNumber - 1] || "HIT!";
}

function showFeedback(text, type) {
  feedbackPop.textContent = text;
  feedbackPop.className = "feedback-pop";
  void feedbackPop.offsetWidth;
  feedbackPop.classList.add(type === "miss" ? "show-miss" : type === "clear" ? "show-clear" : "show-hit");
}

function flashTrack(type) {
  replayClass(track, type === "miss" ? "track-fail" : "track-success");
  if (type !== "miss") replayClass(successZone, "zone-spark");
}

function createParticles(count, isClear = false) {
  const colors = isClear ? ["#fff4a8", "#ffd95f", "#ff9f43", "#ffffff"] : ["#fff176", "#ffd95f", "#c95bf3", "#ffffff"];
  const centerX = isClear ? 50 : 50 + randomBetween(-10, 10);
  const centerY = isClear ? 42 : 50 + randomBetween(-8, 8);

  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    const angle = randomBetween(-160, -20) * (Math.PI / 180);
    const distance = randomBetween(isClear ? 80 : 42, isClear ? 170 : 105);
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    particle.className = "particle";
    particle.style.setProperty("--x", `${centerX}%`);
    particle.style.setProperty("--y", `${centerY}%`);
    particle.style.setProperty("--dx", `${dx}px`);
    particle.style.setProperty("--dy", `${dy}px`);
    particle.style.setProperty("--size", `${randomBetween(6, isClear ? 13 : 10)}px`);
    particle.style.setProperty("--duration", `${randomBetween(460, isClear ? 900 : 680)}ms`);
    particle.style.setProperty("--color", colors[Math.floor(Math.random() * colors.length)]);
    particleLayer.appendChild(particle);
    window.setTimeout(() => particle.remove(), 1200);
  }
}

function createAttackEffect(stageNumber) {
  const effectName = state.stageEffects[stageNumber - 1] || ATTACK_EFFECTS[Math.floor(Math.random() * ATTACK_EFFECTS.length)];
  const effect = document.createElement("span");
  effect.className = `attack-effect effect-${effectName}`;
  battleStage.appendChild(effect);
  window.setTimeout(() => effect.remove(), 1200);
}

function showPlayerAttackPose() {
  if (!state.playerAttackSrc || playerCharacter.hidden) return;
  playerCharacter.src = state.playerAttackSrc;
  playerCharacter.classList.add("attack-pose");
  window.setTimeout(() => {
    if (state.playerIdleSrc) playerCharacter.src = state.playerIdleSrc;
    playerCharacter.classList.remove("attack-pose");
  }, HIT_PAUSE_MS);
}

function triggerHitEffects(stageNumber, label) {
  showFeedback(feedbackLabel(stageNumber), stageNumber === MAX_STAGE ? "clear" : "hit");
  replayClass(arena, "tap-shake");
  flashTrack("hit");
  showPlayerAttackPose();
  createAttackEffect(stageNumber);
  createParticles(stageNumber === MAX_STAGE ? 24 : 14, stageNumber === MAX_STAGE);
  if (stageNumber === MAX_STAGE) replayClass(screenFlash, "flash-clear");
}

function triggerMissEffects() {
  showFeedback("MISS", "miss");
  flashTrack("miss");
}

function syncViewportHeight() {
  document.documentElement.style.setProperty("--app-height", `${window.innerHeight * 0.01}px`);
}

function applyEnemySlot(element, slot) {
  element.style.setProperty("--enemy-right", `${slot.right}%`);
  element.style.setProperty("--enemy-bottom", `${slot.bottom}%`);
  element.style.setProperty("--enemy-size", `${slot.size}%`);
  element.style.setProperty("--enemy-z", slot.z);
  element.style.setProperty("--enemy-opacity", slot.opacity);
  element.style.animationDelay = `${randomBetween(-0.5, 0.2).toFixed(2)}s`;
}

function enemySrcForStage(stageNumber) {
  return STAGE_ENEMY_ASSETS[stageNumber - 1] || state.enemySrc;
}

function enemyFormationForStage(stageNumber) {
  return STAGE_ENEMY_FORMATIONS[stageNumber - 1] || ENEMY_FORMATION.slice(0, Math.max(1, Math.min(MAX_STAGE, stageNumber)));
}

function renderEnemyFormation(stageNumber = state.stage) {
  battleStage.querySelectorAll(".enemy-clone").forEach((enemy) => enemy.remove());
  const src = enemySrcForStage(stageNumber);
  const slots = enemyFormationForStage(stageNumber);
  if (!src || !slots.length) {
    enemyCharacter.hidden = true;
    return;
  }

  enemyCharacter.src = src;
  enemyCharacter.hidden = false;
  applyEnemySlot(enemyCharacter, slots[0]);

  for (let index = 1; index < slots.length; index += 1) {
    const clone = enemyCharacter.cloneNode(false);
    clone.className = "battle-character enemy-character enemy-clone";
    clone.hidden = false;
    clone.alt = "";
    clone.src = src;
    applyEnemySlot(clone, slots[index]);
    battleStage.appendChild(clone);
  }
}

function setStageBackground(stageNumber) {
  const src = STAGE_BACKGROUNDS[stageNumber - 1] || STAGE_BACKGROUNDS[0] || "assets/stage-bg.png";
  if (battleBg.dataset.src === src) return;
  battleBg.dataset.src = src;
  battleBg.hidden = false;
  battleBg.onerror = () => {
    battleBg.onerror = null;
    battleBg.src = "assets/stage-bg.png";
  };
  battleBg.src = src;
}

function prepareStage(stageNumber, showTarget = true) {
  const config = STAGES[stageNumber - 1];
  const currentKill = killStage(stageNumber);
  const speedJitter = randomBetween(0.97, 1.13);
  state.stage = stageNumber;
  state.zoneWidth = config.zone;
  state.grace = config.grace + (window.matchMedia("(pointer: coarse)").matches ? 0.25 : 0);
  state.zoneStart = randomBetween(3, 97 - config.zone);
  state.speed = config.speed * speedJitter;
  state.direction = Math.random() > 0.5 ? 1 : -1;
  state.position = randomBetween(6, 94);
  state.lastFrame = performance.now();

  successZone.style.left = `${state.zoneStart}%`;
  successZone.style.width = `${state.zoneWidth}%`;
  pointer.style.left = `${state.position}%`;
  stageLabel.textContent = currentKill.count;
  setStageBackground(stageNumber);
  renderEnemyFormation(stageNumber);
  if (state.running && showTarget) {
    statusText.textContent = currentKill.count;
    subText.textContent = currentKill.location;
  }
  updateComboUI();
}

function updateComboUI() {
  combos.forEach((combo, index) => {
    combo.textContent = t().kills[index].label;
    combo.classList.toggle("done", index < state.stage - 1 || state.cleared);
    combo.classList.toggle("active", index === state.stage - 1 && !state.ended && !state.cleared);
  });
}

function updateScoreLabel() {
  bestLabel.textContent = `${t().bestTime} ${formatTime(state.bestTimeMs)}`;
  const currentTime = state.running
    ? (state.hitPaused ? state.pauseStarted : performance.now()) - state.startTime
    : state.clearTimeMs;
  topTimer.textContent = state.running || state.ended ? `${t().time} ${formatTime(currentTime)}` : `${t().time} --.--s`;
  campaignTitle.textContent = t().campaignTitle;
  campaignSubtitle.textContent = t().campaignSubtitle;
  attackText.textContent = t().attack;
  modalTitle.textContent = t().modalTitle;
  modalDesc.textContent = t().modalDesc;
  makeResultButton.textContent = t().makeResult;
  makeResultButton.disabled = !state.selectedPlayerId || state.isRenderingResult;
  skipResultButton.textContent = t().later;
  defeatTitle.textContent = t().defeatTitle;
  defeatDesc.textContent = t().defeatDesc;
  defeatRetryButton.textContent = t().retryGame;
  saveResultButton.textContent = t().save;
  const player = selectedPlayer();
  const name = player ? playerName(player) : "";
  const time = formatShareSeconds(state.clearTimeMs);
  giftResultButton.innerHTML = resultGiftCtaHtml(name, time);
  shareResultButton.innerHTML = resultShareCtaHtml(name, time);
  closeResultButton.textContent = t().close;
}

function setBest(stageValue) {
  state.bestStage = Math.max(state.bestStage, stageValue);
  if (state.clearTimeMs && (!state.bestTimeMs || state.clearTimeMs < state.bestTimeMs)) {
    state.bestTimeMs = state.clearTimeMs;
    localStorage.setItem("pentakillBestTimeMs", String(state.bestTimeMs));
  }
  localStorage.setItem("pentakillBestStage", String(state.bestStage));
  updateScoreLabel();
}

function getHitQuality() {
  const zoneEnd = state.zoneStart + state.zoneWidth;
  const didHit = state.position >= state.zoneStart - state.grace && state.position <= zoneEnd + state.grace;

  if (!didHit) return null;

  const zoneCenter = state.zoneStart + state.zoneWidth / 2;
  const distanceFromCenter = Math.abs(state.position - zoneCenter);
  const normalizedDistance = distanceFromCenter / (state.zoneWidth / 2);

  if (normalizedDistance <= 0.25) return "PERFECT";
  if (normalizedDistance <= 0.58) return "GREAT";
  return "HIT";
}

function startGame() {
  window.clearTimeout(state.inputLockTimer);
  state.running = true;
  state.ended = false;
  state.cleared = false;
  state.inputLocked = false;
  state.hitPaused = false;
  state.pauseStarted = 0;
  state.perfects = 0;
  state.clearTimeMs = 0;
  state.stageEffects = shuffledAttackEffects();
  state.startTime = performance.now();
  arena.className = "arena";
  window.clearTimeout(state.feedbackTimer);
  closeFavoriteModal();
  closeResultModal();
  closeDefeatModal();
  particleLayer.innerHTML = "";
  feedbackPop.className = "feedback-pop";
  screenFlash.className = "screen-flash";
  statusText.textContent = killStage(1).count;
  subText.textContent = t().aim;
  updateScoreLabel();
  prepareStage(1);
}

function finishGame(success) {
  state.running = false;
  state.ended = true;
  state.hitPaused = false;
  arena.classList.remove("hit", "miss", "clear");

  if (success) {
    state.cleared = true;
    state.clearTimeMs = performance.now() - state.startTime;
    state.clearDate = formatDate();
    state.resultCopyIndex = Math.floor(Math.random() * t().randomCopies.length);
    setBest(MAX_STAGE);
    statusText.textContent = t().ace;
    subText.textContent = `${killStage(MAX_STAGE).label} · ${formatTime(state.clearTimeMs)}`;
    arena.classList.add("clear");
    updateComboUI();
    triggerHitEffects(MAX_STAGE, killStage(MAX_STAGE).label);
    playTone(740, 0.2, "triangle");
    setTimeout(() => playTone(990, 0.24, "triangle"), 120);
    window.setTimeout(openFavoriteModal, 920);
    return;
  }

  setBest(state.stage - 1);
  statusText.textContent = t().defeatTitle;
  subText.textContent = `${killStage(state.stage).count} ${t().fail} · ${killStage(state.stage).location}`;
  arena.classList.add("miss");
  triggerMissEffects();
  playTone(130, 0.24, "sawtooth");
  window.setTimeout(openDefeatModal, 320);
}

function handleHit() {
  if (state.inputLocked) return;
  state.inputLocked = true;
  window.clearTimeout(state.inputLockTimer);
  state.inputLockTimer = window.setTimeout(() => {
    state.inputLocked = false;
  }, 90);

  if (state.audioContext?.state === "suspended") {
    state.audioContext.resume();
  }

  if (!state.running) {
    startGame();
    return;
  }

  const quality = getHitQuality();

  if (!quality) {
    finishGame(false);
    return;
  }

  if (quality === "PERFECT") state.perfects += 1;
  updateScoreLabel();

  const currentKill = killStage(state.stage);
  arena.classList.remove("hit");
  void arena.offsetWidth;
  arena.classList.add("hit");
  if (state.stage !== MAX_STAGE) {
    triggerHitEffects(state.stage, currentKill.label);
  }
  statusText.textContent = currentKill.label;
  subText.textContent = `${t().quality[quality]} · ${currentKill.location}`;
  playTone(quality === "PERFECT" ? 520 + state.stage * 110 : 330 + state.stage * 96, 0.12, "square");

  if (state.stage === MAX_STAGE) {
    finishGame(true);
    return;
  }

  const nextStage = state.stage + 1;
  const pauseStarted = performance.now();
  state.hitPaused = true;
  state.pauseStarted = pauseStarted;
  window.clearTimeout(state.inputLockTimer);
  setBest(state.stage);
  state.inputLockTimer = window.setTimeout(() => {
    if (!state.running || state.ended) return;
    state.startTime += performance.now() - pauseStarted;
    state.hitPaused = false;
    prepareStage(nextStage, false);
    state.inputLocked = false;
  }, HIT_PAUSE_MS);

  window.clearTimeout(state.feedbackTimer);
  state.feedbackTimer = window.setTimeout(() => {
    if (!state.running || state.ended) return;
    const nextKill = killStage(state.stage);
    statusText.textContent = nextKill.count;
    subText.textContent = nextKill.location;
  }, HIT_PAUSE_MS + 120);
}

function refreshLanguageUI() {
  document.documentElement.lang = t().htmlLang;
  document.title = t().resultCampaignTitle;
  playButton.setAttribute("aria-label", t().attack);
  languageButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === state.lang);
  });
  updateScoreLabel();
  updateComboUI();
  if (!favoriteModal.hidden) {
    renderPlayerOptions();
  }

  if (!state.running && !state.ended) {
    stageLabel.textContent = killStage(1).count;
    statusText.textContent = killStage(1).count;
    subText.textContent = t().ready;
    return;
  }

  if (state.running) {
    const currentKill = killStage(state.stage);
    stageLabel.textContent = currentKill.count;
    statusText.textContent = currentKill.count;
    subText.textContent = currentKill.location;
    return;
  }

  if (state.ended) {
    if (state.cleared) {
      const finalKill = killStage(MAX_STAGE);
      stageLabel.textContent = finalKill.count;
      statusText.textContent = t().ace;
      subText.textContent = `${finalKill.label} · ${formatTime(state.clearTimeMs)}`;
    } else {
      const failedKill = killStage(state.stage);
      stageLabel.textContent = failedKill.count;
      statusText.textContent = t().defeatTitle;
      subText.textContent = `${failedKill.count} ${t().fail} · ${failedKill.location}`;
    }

    if (!resultModal.hidden && state.selectedPlayerId) {
      renderResultCard().catch(() => {});
    }
  }
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  state.lang = lang;
  localStorage.setItem("pentakillLang", lang);
  refreshLanguageUI();
}

function openFavoriteModal() {
  if (!state.cleared || !state.ended) return;
  renderPlayerOptions();
  favoriteModal.hidden = false;
}

function closeFavoriteModal() {
  favoriteModal.hidden = true;
}

function openResultModal() {
  resultModal.hidden = false;
}

function closeResultModal() {
  resultModal.hidden = true;
}

function openDefeatModal() {
  if (state.cleared || !state.ended) return;
  defeatModal.hidden = false;
}

function closeDefeatModal() {
  defeatModal.hidden = true;
}

function renderPlayerOptions() {
  playerGrid.innerHTML = "";
  PLAYERS.forEach((player) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "player-option";
    button.classList.toggle("active", player.id === state.selectedPlayerId);
    button.textContent = playerName(player);
    button.addEventListener("click", () => selectPlayer(player.id));
    playerGrid.appendChild(button);
  });
}

function selectPlayer(playerId) {
  state.selectedPlayerId = playerId;
  localStorage.setItem("pentakillSelectedPlayer", playerId);
  makeResultButton.disabled = false;
  renderPlayerOptions();
}

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

async function setFirstAvailableImage(element, candidates, hideWhenMissing = true) {
  for (const src of candidates) {
    const image = await loadImage(src);
    if (!image) continue;
    element.src = src;
    element.hidden = false;
    return src;
  }

  if (hideWhenMissing) element.hidden = true;
  return "";
}

async function initBattleLayers() {
  const playerSrc = await setFirstAvailableImage(playerCharacter, PLAYER_POSE_ASSETS.idle);
  const playerAttackImage = await loadImage(PLAYER_POSE_ASSETS.attack[0]);
  const enemySrc = await setFirstAvailableImage(enemyCharacter, BATTLE_LAYER_ASSETS.enemy);
  state.playerIdleSrc = playerSrc;
  state.playerAttackSrc = playerAttackImage ? PLAYER_POSE_ASSETS.attack[0] : "";
  state.enemySrc = enemySrc;
  renderEnemyFormation(state.stage);

  battleFrame.classList.toggle("layered", Boolean(playerSrc || enemySrc));
}

function drawRoundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function drawCoverImage(context, image, x, y, width, height) {
  const scale = Math.max(width / image.width, height / image.height);
  const sourceWidth = width / scale;
  const sourceHeight = height / scale;
  const sourceX = (image.width - sourceWidth) / 2;
  const sourceY = (image.height - sourceHeight) / 2;
  context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
}

function drawCenteredText(context, text, x, y, maxWidth, fontSize, weight = 900, minFontSize = 18) {
  context.save();
  context.textAlign = "center";
  context.font = `${weight} ${fontSize}px Pretendard, Arial, sans-serif`;
  while (context.measureText(text).width > maxWidth && fontSize > minFontSize) {
    fontSize -= 2;
    context.font = `${weight} ${fontSize}px Pretendard, Arial, sans-serif`;
  }
  context.fillText(text, x, y);
  context.restore();
}

function wrapText(context, text, maxWidth) {
  const paragraphs = String(text).split("\n");
  const lines = [];

  paragraphs.forEach((paragraph) => {
    const words = paragraph.split(/\s+/).filter(Boolean);
    let line = "";

    words.forEach((word) => {
      const testLine = line ? `${line} ${word}` : word;
      if (context.measureText(testLine).width <= maxWidth) {
        line = testLine;
        return;
      }
      if (line) lines.push(line);
      line = word;
    });

    if (line) lines.push(line);
  });

  return lines;
}

function drawCenteredWrappedText(
  context,
  text,
  x,
  centerY,
  maxWidth,
  fontSize,
  weight = 900,
  minFontSize = 18,
  maxLines = 2,
) {
  let lines = [];
  let currentFontSize = fontSize;

  do {
    context.font = `${weight} ${currentFontSize}px Pretendard, Arial, sans-serif`;
    lines = wrapText(context, text, maxWidth);
    if (lines.length <= maxLines) break;
    currentFontSize -= 2;
  } while (currentFontSize > minFontSize);

  while (lines.some((line) => context.measureText(line).width > maxWidth) && currentFontSize > minFontSize) {
    currentFontSize -= 2;
    context.font = `${weight} ${currentFontSize}px Pretendard, Arial, sans-serif`;
    lines = wrapText(context, text, maxWidth);
  }

  const visibleLines = lines.slice(0, maxLines);
  const lineHeight = currentFontSize * 1.18;
  const firstY = centerY - ((visibleLines.length - 1) * lineHeight) / 2;
  context.save();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = `${weight} ${currentFontSize}px Pretendard, Arial, sans-serif`;
  visibleLines.forEach((line, index) => {
    context.fillText(line, x, firstY + index * lineHeight);
  });
  context.restore();
}

function drawCenteredLineSet(context, lines, x, centerY, maxWidth, fontSize, weight = 900, minFontSize = 18) {
  let currentFontSize = fontSize;

  do {
    context.font = `${weight} ${currentFontSize}px Pretendard, Arial, sans-serif`;
    if (lines.every((line) => context.measureText(line).width <= maxWidth)) break;
    currentFontSize -= 2;
  } while (currentFontSize > minFontSize);

  const lineHeight = currentFontSize * 1.18;
  const firstY = centerY - ((lines.length - 1) * lineHeight) / 2;
  context.save();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = `${weight} ${currentFontSize}px Pretendard, Arial, sans-serif`;
  lines.forEach((line, index) => {
    context.fillText(line, x, firstY + index * lineHeight);
  });
  context.restore();
}

async function renderResultCard() {
  const player = selectedPlayer();
  if (!player) {
    modalDesc.textContent = t().selectPlayerFirst;
    throw new Error("Player selection is required.");
  }
  let posterImage = await loadImage(resultPosterSrc(player));
  if (!posterImage) posterImage = await loadImage(player.image);
  if (!posterImage) posterImage = await loadImage("assets/battle-scene.png");
  const name = playerName(player);
  const resultDate = formatDateOnly(state.clearDate || formatDate());
  const copyLine = resultCopy(name);
  const clearTime = formatShareSeconds(state.clearTimeMs);

  const canvas = resultCanvas;
  canvas.width = 600;
  canvas.height = 900;
  const context = resultContext;
  context.clearRect(0, 0, canvas.width, canvas.height);

  if (posterImage) {
    drawCoverImage(context, posterImage, 0, 0, canvas.width, canvas.height);
  } else {
    const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "#21113e");
    gradient.addColorStop(1, "#0c0718");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }

  context.save();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#ffffff";
  context.shadowColor = "rgba(0, 0, 0, 0.72)";
  context.shadowBlur = 3;
  context.shadowOffsetY = 2;
  drawCenteredWrappedText(context, copyLine, 300, 762, 520, 22, 1000, 15, 2);
  drawCenteredText(context, `DATE ${resultDate}`, 300, 820, 420, 22, 1000, 15);
  context.font = "italic 1000 45px Pretendard, Arial, sans-serif";
  while (context.measureText(`CLEAR TIME ${clearTime}`).width > 540) {
    const currentSize = Number(context.font.match(/(\d+)px/)?.[1] || 45);
    if (currentSize <= 30) break;
    context.font = `italic 1000 ${currentSize - 2}px Pretendard, Arial, sans-serif`;
  }
  context.fillText(`CLEAR TIME ${clearTime}`, 300, 864);
  context.restore();

  state.lastResultBlob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
  if (!state.lastResultBlob) {
    throw new Error("Result image could not be created.");
  }
}

async function makeResultCard() {
  if (state.isRenderingResult) return;
  state.isRenderingResult = true;
  makeResultButton.textContent = t().makingResult;
  makeResultButton.disabled = true;
  await new Promise((resolve) => requestAnimationFrame(resolve));
  await renderResultCard();
  closeFavoriteModal();
  openResultModal();
  state.isRenderingResult = false;
  updateScoreLabel();
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 500);
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function saveViaNativeBridge(blob, filename) {
  const dataUrl = await blobToDataUrl(blob);
  const payload = { type: "saveImage", filename, mimeType: blob.type, dataUrl };

  if (typeof window.saveImageToAlbum === "function") {
    await window.saveImageToAlbum(payload);
    return true;
  }

  if (window.webkit?.messageHandlers?.saveImage) {
    window.webkit.messageHandlers.saveImage.postMessage(payload);
    return true;
  }

  if (window.ReactNativeWebView?.postMessage) {
    window.ReactNativeWebView.postMessage(JSON.stringify(payload));
    return true;
  }

  return false;
}

async function shareImageFile(blob, filename, title = t().shareTitle, text = t().shareText) {
  const file = new File([blob], filename, { type: blob.type || "image/jpeg" });
  if (!navigator.share || (navigator.canShare && !navigator.canShare({ files: [file] }))) return false;
  await navigator.share({ title, text, files: [file] });
  return true;
}

async function saveResultCard() {
  if (!state.lastResultBlob) await renderResultCard();
  const filename = `ace-result-${formatTime(state.clearTimeMs).replace(".", "-")}.jpg`;
  const player = selectedPlayer();
  const name = player ? playerName(player) : "";

  if (await saveViaNativeBridge(state.lastResultBlob, filename)) return;

  try {
    if (await shareImageFile(state.lastResultBlob, filename, t().shareTitle, shareMessage(name))) return;
  } catch (error) {
    if (error?.name === "AbortError") return;
  }

  downloadBlob(state.lastResultBlob, filename);
}

async function shareResultCard() {
  if (!state.lastResultBlob) await renderResultCard();
  const filename = `ace-result-${formatTime(state.clearTimeMs).replace(".", "-")}.jpg`;
  const player = selectedPlayer();
  const name = player ? playerName(player) : "";
  const shareText = shareMessage(name);

  try {
    if (await shareImageFile(state.lastResultBlob, filename, t().shareTitle, shareText)) return;
  } catch (error) {
    if (error?.name === "AbortError") return;
  }

  const intentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
  window.open(intentUrl, "_blank", "noopener,noreferrer");
}

function tick(time) {
  if (state.running && !state.hitPaused) {
    const delta = (time - state.lastFrame) / 1000;
    state.lastFrame = time;
    state.position += state.direction * state.speed * delta;

    if (state.position >= 100) {
      state.position = 100;
      state.direction = -1;
    } else if (state.position <= 0) {
      state.position = 0;
      state.direction = 1;
    }

    pointer.style.left = `${state.position}%`;
    if (time - state.lastTimerLabelUpdate > 100) {
      state.lastTimerLabelUpdate = time;
      updateScoreLabel();
    }
  }

  requestAnimationFrame(tick);
}

function playTone(frequency, duration, type) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  state.audioContext ||= new AudioContext();
  const now = state.audioContext.currentTime;
  const oscillator = state.audioContext.createOscillator();
  const gain = state.audioContext.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  oscillator.connect(gain);
  gain.connect(state.audioContext.destination);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.11, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.03);
}

function handlePrimaryInput(event) {
  event.preventDefault();
  handleHit();
}

if (window.PointerEvent) {
  playButton.addEventListener("pointerdown", handlePrimaryInput, { passive: false });
} else {
  playButton.addEventListener("touchstart", handlePrimaryInput, { passive: false });
  playButton.addEventListener("click", handlePrimaryInput);
}

window.addEventListener("contextmenu", (event) => event.preventDefault());
languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
makeResultButton.addEventListener("click", () => {
  makeResultCard()
    .catch(() => {})
    .finally(() => {
      state.isRenderingResult = false;
      updateScoreLabel();
    });
});
skipResultButton.addEventListener("click", closeFavoriteModal);
defeatRetryButton.addEventListener("click", startGame);
saveResultButton.addEventListener("click", () => {
  saveResultCard().catch(() => {});
});
giftResultButton.addEventListener("click", () => {
  window.location.href = window.PENTAKILL_GIFT_URL || APP_DOWNLOAD_URL;
});
shareResultButton.addEventListener("click", () => {
  shareResultCard().catch(() => {});
});
closeResultButton.addEventListener("click", closeResultModal);
window.addEventListener("keydown", (event) => {
  if (event.code !== "Space" && event.code !== "Enter") return;
  event.preventDefault();
  handleHit();
});
window.addEventListener("resize", syncViewportHeight);
window.addEventListener("orientationchange", () => {
  window.setTimeout(syncViewportHeight, 250);
});

syncViewportHeight();
window.setLanguage = setLanguage;
refreshLanguageUI();
initBattleLayers();
prepareStage(1);
requestAnimationFrame(tick);

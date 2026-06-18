/* 加载 data/content.json，按 day 查词，四个板块共用 */
let _contentCache = null;

async function loadContent() {
  if (_contentCache) return _contentCache;
  const res = await fetch('data/content.json');
  _contentCache = await res.json();
  return _contentCache;
}

async function getWordByDay(day) {
  const content = await loadContent();
  for (const ep of content.episodes) {
    const word = ep.words.find((w) => w.day === day);
    if (word) return { ...word, episode: ep };
  }
  return null;
}

function speakEnglish(text) {
  if (!('speechSynthesis' in window)) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-GB';
  const voices = speechSynthesis.getVoices();
  const ukVoice = voices.find((v) => v.lang === 'en-GB');
  if (ukVoice) utter.voice = ukVoice;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

window.S100Content = { loadContent, getWordByDay, speakEnglish };

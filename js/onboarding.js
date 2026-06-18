/* 首次访问引导，看过后用 localStorage 记住；❓ 按钮可重新触发 */
const ONBOARDING_KEY = 's100.onboarded';

const ONBOARDING_CONTENT = {
  checkin: {
    emoji: '✅',
    title: 'Day by Day',
    titleZh: '每天打卡，养成开口习惯',
    body: '100 天，每天花几分钟开口说英语，在这里记录你的连续打卡天数。',
  },
  sound: {
    emoji: '🔊',
    title: 'Train Your Ear',
    titleZh: '正音室：练发音、辨音',
    body: '针对容易读错的音，做针对性的发音练习。',
  },
  shadow: {
    emoji: '🎧',
    title: 'Shadow It',
    titleZh: '跟读库：地道表达跟读',
    body: '挑选地道的英文素材，跟着读、模仿语音语调。',
  },
  speak: {
    emoji: '🗣️',
    title: 'Just Speak',
    titleZh: '开口说：自由表达练习',
    body: '给一个话题或场景，限时说出你的想法，越开口越自然。',
  },
};

function buildOnboardingOverlay(theme) {
  const content = ONBOARDING_CONTENT[theme] || ONBOARDING_CONTENT.checkin;
  const overlay = document.createElement('div');
  overlay.className = 'onboarding-overlay hidden';
  overlay.id = 'onboarding-overlay';
  overlay.innerHTML = `
    <div class="onboarding-card">
      <span class="emoji">${content.emoji}</span>
      <h2>${content.title}</h2>
      <div class="page-title-zh" style="margin-bottom:12px;">${content.titleZh}</div>
      <p>${content.body}</p>
      <button class="btn" id="onboarding-close-btn">Got it 知道了</button>
    </div>
  `;
  document.body.appendChild(overlay);

  const helpBtn = document.createElement('button');
  helpBtn.className = 'help-btn';
  helpBtn.id = 'help-btn';
  helpBtn.textContent = '❓';
  document.body.appendChild(helpBtn);

  document.getElementById('onboarding-close-btn').addEventListener('click', () => {
    overlay.classList.add('hidden');
    localStorage.setItem(ONBOARDING_KEY, 'true');
  });

  helpBtn.addEventListener('click', () => {
    overlay.classList.remove('hidden');
  });

  if (!localStorage.getItem(ONBOARDING_KEY)) {
    overlay.classList.remove('hidden');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  buildOnboardingOverlay(document.body.dataset.theme);
});

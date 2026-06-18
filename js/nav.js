/* 渲染底部导航并高亮当前页 */
const NAV_ITEMS = [
  { href: 'index.html', emoji: '✅', en: 'Check-in', zh: '打卡', key: 'checkin' },
  { href: 'sound.html', emoji: '🔊', en: 'Sound', zh: '正音室', key: 'sound' },
  { href: 'shadow.html', emoji: '🎧', en: 'Shadow', zh: '跟读库', key: 'shadow' },
  { href: 'speak.html', emoji: '🗣️', en: 'Speak', zh: '开口说', key: 'speak' },
];

function renderBottomNav() {
  const current = document.body.dataset.theme;
  const nav = document.createElement('nav');
  nav.className = 'bottom-nav';
  nav.innerHTML = NAV_ITEMS.map(item => `
    <a href="${item.href}" class="${item.key === current ? 'active' : ''}">
      <span class="nav-emoji">${item.emoji}</span>
      <span class="nav-label-en">${item.en}</span>
      <span class="nav-label-zh">${item.zh}</span>
    </a>
  `).join('');
  document.body.appendChild(nav);
}

document.addEventListener('DOMContentLoaded', renderBottomNav);

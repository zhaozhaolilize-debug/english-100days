/* 四个板块共用的 localStorage 封装 */
const STORAGE_KEY = 's100.progress';

const DEFAULT_PROGRESS = {
  checkin: { daysCompleted: [] }, // 'YYYY-MM-DD' 数组，累计打卡天数 = daysCompleted.length
  sound: { itemsCompleted: [] },
  shadow: { itemsCompleted: [] },
  speak: { itemsCompleted: [] },
};

function getProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PROGRESS);
    return { ...structuredClone(DEFAULT_PROGRESS), ...JSON.parse(raw) };
  } catch (e) {
    return structuredClone(DEFAULT_PROGRESS);
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function todayStr() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function isCheckedInToday() {
  const progress = getProgress();
  return progress.checkin.daysCompleted.includes(todayStr());
}

function checkInToday() {
  const progress = getProgress();
  const today = todayStr();
  if (!progress.checkin.daysCompleted.includes(today)) {
    progress.checkin.daysCompleted.push(today);
    progress.checkin.daysCompleted.sort();
    saveProgress(progress);
  }
  return progress.checkin.daysCompleted.length;
}

function getCheckinStreak() {
  const days = new Set(getProgress().checkin.daysCompleted);
  let streak = 0;
  let cursor = new Date();
  // 如果今天没打卡，从昨天开始数连续天数
  if (!days.has(todayStr())) {
    cursor.setDate(cursor.getDate() - 1);
  }
  const pad = (n) => String(n).padStart(2, '0');
  while (true) {
    const key = `${cursor.getFullYear()}-${pad(cursor.getMonth() + 1)}-${pad(cursor.getDate())}`;
    if (days.has(key)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

window.S100Storage = {
  getProgress,
  saveProgress,
  todayStr,
  isCheckedInToday,
  checkInToday,
  getCheckinStreak,
};

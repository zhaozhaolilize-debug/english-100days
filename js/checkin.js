const TOTAL_DAYS = 100;

async function renderTodayWord(completed) {
  const todayDay = Math.min(completed + 1, TOTAL_DAYS);
  const word = await window.S100Content.getWordByDay(todayDay);
  if (!word) return;
  document.getElementById('word-en').textContent = word.word;
  document.getElementById('word-ipa').textContent = word.ipa;
  document.getElementById('word-cn').textContent = `${word.cn} · ${word.note}`;
  document.getElementById('speak-btn').onclick = () => window.S100Content.speakEnglish(word.word);
}

function renderCheckin() {
  const { isCheckedInToday, getCheckinStreak, getProgress } = window.S100Storage;
  const completed = getProgress().checkin.daysCompleted.length;

  document.getElementById('checkin-count').textContent = completed;
  document.getElementById('checkin-streak').textContent = getCheckinStreak();
  document.getElementById('progress-fill').style.width = `${Math.min(completed, TOTAL_DAYS)}%`;
  document.getElementById('progress-eyebrow').textContent = `Day ${Math.min(completed, TOTAL_DAYS)} / ${TOTAL_DAYS}`;

  const grid = document.getElementById('day-grid');
  grid.innerHTML = '';
  for (let i = 1; i <= TOTAL_DAYS; i++) {
    const cell = document.createElement('div');
    cell.className = 'day-cell' + (i <= completed ? ' filled' : '');
    cell.textContent = i;
    grid.appendChild(cell);
  }

  renderTodayWord(completed);

  const btn = document.getElementById('checkin-btn');
  if (isCheckedInToday()) {
    btn.textContent = '✓ Checked in 今天已打卡';
    btn.disabled = true;
  } else if (completed >= TOTAL_DAYS) {
    btn.textContent = '🎉 100 Days Done 已完成挑战';
    btn.disabled = true;
  } else {
    btn.textContent = 'Check in 打卡';
    btn.disabled = false;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderCheckin();
  document.getElementById('checkin-btn').addEventListener('click', () => {
    window.S100Storage.checkInToday();
    renderCheckin();
  });
});

// achievements.js — desbloqueio e renderização de conquistas

function checkAchievements() {
  let newlyUnlocked = [];
  ACHIEVEMENTS.forEach(a => {
    const already = state.unlockedAchievements.includes(a.id);
    if (!already && a.check(state)) {
      state.unlockedAchievements.push(a.id);
      newlyUnlocked.push(a);
    }
  });
  if (newlyUnlocked.length > 0) {
    save();
    newlyUnlocked.forEach(a => showToast(`${a.icon} Conquista desbloqueada: ${a.label}`));
  }
}

function renderAchievementsTab() {
  const container = document.getElementById('achievementsContainer');
  if (!container) return;
  container.innerHTML = '';

  const unlockedCount = state.unlockedAchievements.length;
  const totalCount = ACHIEVEMENTS.length;
  const summary = document.getElementById('achievementsSummary');
  if (summary) summary.textContent = `${unlockedCount}/${totalCount} desbloqueadas`;

  ACHIEVEMENTS.forEach(a => {
    const isUnlocked = state.unlockedAchievements.includes(a.id);
    const card = document.createElement('div');
    card.className = 'achievement-card' + (isUnlocked ? ' unlocked' : ' locked');
    card.innerHTML = `
      <div class="achievement-icon">${isUnlocked ? a.icon : '🔒'}</div>
      <div class="achievement-body">
        <div class="achievement-label">${a.label}</div>
        <div class="achievement-desc">${a.desc}</div>
      </div>
    `;
    container.appendChild(card);
  });
}

// quests.js — desafios semanais (resetam toda segunda-feira)

function questProgress(q) {
  if (q.kind === 'auto') {
    let count = 0;
    const start = new Date(state.weekStart + 'T00:00:00');
    for (const [dateStr, done] of Object.entries(state.dailyLog)) {
      const d = new Date(dateStr + 'T00:00:00');
      if (done && d >= start) count++;
    }
    return Math.min(count, q.target);
  }
  const qState = state.quests[q.id] || { progress: 0 };
  return Math.min(qState.progress || 0, q.target);
}

function isQuestClaimed(qId) { return !!(state.quests[qId] && state.quests[qId].claimed); }

function incrementQuest(qId) {
  const q = QUESTS.find(x => x.id === qId);
  if (!state.quests[qId]) state.quests[qId] = { progress: 0, claimed: false };
  if (state.quests[qId].claimed) return;
  state.quests[qId].progress = Math.min((state.quests[qId].progress || 0) + q.step, q.target);
  checkQuestCompletion(q);
  save();
  renderAll();
}

function checkQuestCompletion(q) {
  const progress = questProgress(q);
  if (!state.quests[q.id]) state.quests[q.id] = { progress: 0, claimed: false };
  if (progress >= q.target && !state.quests[q.id].claimed) {
    state.quests[q.id].claimed = true;
    state.xp[q.attr] += q.xp;
    state.gold += q.gold;
    state.stats.totalQuestsCompleted = (state.stats.totalQuestsCompleted || 0) + 1;
    showToast(`Quest completa! +${q.xp} XP · +${q.gold} 🪙`);
    checkAchievements();
  }
}

function renderQuestsTab() {
  const weekLabel = document.getElementById('questsWeekLabel');
  if (weekLabel) weekLabel.textContent = `semana de ${state.weekStart.split('-').reverse().join('/')}`;

  const questsContainer = document.getElementById('questsContainer');
  if (!questsContainer) return;
  questsContainer.innerHTML = '';

  QUESTS.forEach(q => {
    const meta = ATTRS[q.attr];
    const progress = questProgress(q);
    if (q.kind === 'auto') checkQuestCompletion(q);
    const claimed = isQuestClaimed(q.id);
    const pct = Math.round((progress / q.target) * 100);
    const card = document.createElement('div');
    card.className = 'quest-card' + (claimed ? ' claimed' : '');
    card.innerHTML = `
      <div class="quest-top">
        <div>
          <div class="quest-label">${q.label}</div>
          <div class="quest-tag" style="color:${meta.color}">${meta.icon} ${meta.name}</div>
        </div>
        <div class="quest-reward">
          ${claimed ? '<span class="quest-claimed-tag">✓ Concluída</span>' : `<span style="color:${meta.color}">+${q.xp} XP</span><br><span style="color:#E8A33D">+${q.gold} 🪙</span>`}
        </div>
      </div>
      <div class="quest-progress-row">
        <div class="quest-bar-bg"><div class="quest-bar-fill" style="width:${pct}%;background:${meta.color}"></div></div>
        <div class="quest-progress-text">${progress}/${q.target} ${q.unit}</div>
        ${q.kind === 'counter' ? `<button class="quest-btn" ${claimed ? 'disabled' : ''} onclick="incrementQuest('${q.id}')">+</button>` : ''}
      </div>
    `;
    questsContainer.appendChild(card);
  });
  save();
}

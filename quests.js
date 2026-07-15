// missions.js — missões diárias com dificuldade progressiva + desafios surpresa

function toggleMission(id) {
  const wasChecked = !!state.checkedToday[id];
  const mission = DAILIES.find(d => d.id === id);
  const tier = currentTier();
  const entry = mission.tiers[tier - 1];
  state.checkedToday[id] = !wasChecked;

  if (!wasChecked) {
    state.xp[mission.attr] += entry.xp;
    state.gold += entry.gold;
    state.stats.totalDailiesCompleted = (state.stats.totalDailiesCompleted || 0) + 1;
    state.stats.dailiesByAttr[mission.attr] = (state.stats.dailiesByAttr[mission.attr] || 0) + 1;
    showToast(`+${entry.xp} XP (${ATTRS[mission.attr].name}) · +${entry.gold} 🪙`);
    checkAchievements();
  } else {
    state.xp[mission.attr] = Math.max(0, state.xp[mission.attr] - entry.xp);
    state.gold = Math.max(0, state.gold - entry.gold);
  }
  save();
  renderAll();
}

function toggleSurprise() {
  if (!state.todaysSurprise || state.todaysSurprise.claimed) return;
  const s = state.todaysSurprise;
  s.claimed = true;
  state.xp[s.attr] += s.xp;
  state.gold += s.gold;
  showToast(`⭐ Desafio surpresa! +${s.xp} XP · +${s.gold} 🪙`);
  save();
  renderAll();
}

function renderDailiesTab() {
  const missionsContainer = document.getElementById('missionsContainer');
  if (!missionsContainer) return;
  missionsContainer.innerHTML = '';

  const tier = currentTier();
  const tierNote = document.getElementById('tierNote');
  if (tierNote) {
    tierNote.textContent = `Dificuldade atual: nível ${tier}/5 · as missões evoluem com seu Nível Global`;
  }

  if (state.todaysSurprise) {
    const s = state.todaysSurprise;
    const meta = ATTRS[s.attr];
    const card = document.createElement('div');
    card.className = 'mission-row' + (s.claimed ? ' done' : '');
    card.style.borderColor = '#E8A33D';
    card.onclick = () => toggleSurprise();
    card.innerHTML = `
      <div class="mission-check" style="${s.claimed ? 'background:#E8A33D;border-color:#E8A33D;color:#12151A;' : 'border-color:#E8A33D;'}">${s.claimed ? '✓' : '⭐'}</div>
      <div class="mission-body">
        <div class="mission-label ${s.claimed ? 'done' : ''}">${s.label}</div>
        <div class="mission-tag" style="color:#E8A33D">⭐ Desafio Surpresa · ${meta.icon} ${meta.name}</div>
      </div>
      <div class="mission-reward">
        <span style="color:#E8A33D">+${s.xp} XP</span>
        <span style="color:#E8A33D">+${s.gold} 🪙</span>
      </div>
    `;
    missionsContainer.appendChild(card);
  }

  let doneCount = 0;
  DAILIES.forEach(d => {
    const isDone = !!state.checkedToday[d.id];
    if (isDone) doneCount++;
    const meta = ATTRS[d.attr];
    const entry = d.tiers[tier - 1];
    const row = document.createElement('div');
    row.className = 'mission-row' + (isDone ? ' done' : '');
    row.onclick = () => toggleMission(d.id);
    row.innerHTML = `
      <div class="mission-check">${isDone ? '✓' : ''}</div>
      <div class="mission-body">
        <div class="mission-label ${isDone ? 'done' : ''}">${entry.label}</div>
        <div class="mission-tag" style="color:${meta.color}">${meta.icon} ${meta.name}</div>
      </div>
      <div class="mission-reward">
        <span style="color:${meta.color}">+${entry.xp} XP</span>
        <span style="color:#E8A33D">+${entry.gold} 🪙</span>
      </div>
    `;
    missionsContainer.appendChild(row);
  });
  const progressEl = document.getElementById('missionsProgress');
  if (progressEl) progressEl.textContent = `${doneCount}/${DAILIES.length}`;
}

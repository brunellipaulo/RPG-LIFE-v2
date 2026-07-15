// objectives.js — metas de longo prazo com barra de progresso (ex: emagrecer, ler N livros, economizar R$X)

function addObjective() {
  const labelInput = document.getElementById('newObjectiveLabel');
  const currentInput = document.getElementById('newObjectiveCurrent');
  const targetInput = document.getElementById('newObjectiveTarget');
  const unitInput = document.getElementById('newObjectiveUnit');
  const typeInput = document.getElementById('newObjectiveType');

  const label = labelInput.value.trim();
  const current = parseFloat(currentInput.value);
  const target = parseFloat(targetInput.value);
  const unit = unitInput.value.trim() || '';
  const type = typeInput.value; // 'increase' ou 'decrease'

  if (!label || isNaN(current) || isNaN(target)) return;

  state.objectives.push({
    id: 'obj-' + Date.now(),
    label, unit, type,
    startValue: current,
    current,
    target,
    completed: false,
    createdDate: todayStr(),
  });

  labelInput.value = '';
  currentInput.value = '';
  targetInput.value = '';
  unitInput.value = '';
  save();
  renderObjectivesTab();
}

function updateObjectiveProgress(id, newValue) {
  const obj = state.objectives.find(o => o.id === id);
  if (!obj || obj.completed) return;
  obj.current = newValue;

  const reached = obj.type === 'decrease' ? obj.current <= obj.target : obj.current >= obj.target;
  if (reached && !obj.completed) {
    obj.completed = true;
    state.stats.totalObjectivesCompleted = (state.stats.totalObjectivesCompleted || 0) + 1;
    showToast(`🎯 Objetivo concluído: ${obj.label}!`);
    checkAchievements();
  }
  save();
  renderObjectivesTab();
}

function deleteObjective(id) {
  state.objectives = state.objectives.filter(o => o.id !== id);
  save();
  renderObjectivesTab();
}

function objectiveProgressPct(obj) {
  if (obj.type === 'decrease') {
    const total = obj.startValue - obj.target;
    if (total <= 0) return 100;
    return Math.max(0, Math.min(100, Math.round(((obj.startValue - obj.current) / total) * 100)));
  }
  const total = obj.target - obj.startValue;
  if (total <= 0) return 100;
  return Math.max(0, Math.min(100, Math.round(((obj.current - obj.startValue) / total) * 100)));
}

function renderObjectivesTab() {
  const container = document.getElementById('objectivesContainer');
  if (!container) return;
  container.innerHTML = '';

  if (state.objectives.length === 0) {
    container.innerHTML = `<div class="mono" style="color:#5B6472;font-size:12px;padding:20px 0;text-align:center;">nenhum objetivo cadastrado ainda</div>`;
    return;
  }

  state.objectives.forEach(obj => {
    const pct = objectiveProgressPct(obj);
    const card = document.createElement('div');
    card.className = 'objective-card' + (obj.completed ? ' completed' : '');
    card.innerHTML = `
      <div class="objective-top">
        <div class="objective-label">${obj.completed ? '✅ ' : ''}${obj.label}</div>
        <button class="delete-reward" onclick="deleteObjective('${obj.id}')">✕</button>
      </div>
      <div class="objective-progress-row">
        <div class="quest-bar-bg"><div class="quest-bar-fill" style="width:${pct}%;background:${obj.completed ? '#4FD1AE' : '#E8A33D'}"></div></div>
        <div class="quest-progress-text">${pct}%</div>
      </div>
      <div class="objective-values mono">
        ${obj.current}${obj.unit} → meta: ${obj.target}${obj.unit}
      </div>
      ${!obj.completed ? `
        <div class="objective-update-row">
          <input type="number" step="0.1" class="profile-input" id="update-${obj.id}" placeholder="novo valor atual">
          <button class="weight-btn" onclick="updateObjectiveProgress('${obj.id}', parseFloat(document.getElementById('update-${obj.id}').value))">Atualizar</button>
        </div>
      ` : ''}
    `;
    container.appendChild(card);
  });
}

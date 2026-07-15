// player.js — perfil do personagem: nome, avatar, peso, livro atual, hobby atual

function updateProfileField(field, value) {
  state.profile[field] = value;
  save();
  if (field === 'name' || field === 'avatar') renderHeroProfile();
}

function selectAvatar(emoji) {
  state.profile.avatar = emoji;
  save();
  renderHeroProfile();
  renderProfileTab();
}

function registerWeight() {
  const input = document.getElementById('weightInput');
  const val = parseFloat(input.value);
  if (!val || val <= 0) return;
  state.weightLog[todayStr()] = val;
  input.value = '';
  save();
  showToast(`Peso registrado: ${val} kg`);
  renderProfileTab();
}

function renderHeroProfile() {
  const nameEl = document.getElementById('profileNameDisplay');
  const avatarEl = document.getElementById('profileAvatarDisplay');
  if (nameEl) nameEl.textContent = state.profile.name || 'Aventureiro';
  if (avatarEl) avatarEl.textContent = state.profile.avatar || '🧙';
}

function renderProfileTab() {
  const nameInput = document.getElementById('profileName');
  const goalInput = document.getElementById('weightGoalInput');
  const bookInput = document.getElementById('currentBookInput');
  const hobbyInput = document.getElementById('currentHobbyInput');
  if (!nameInput) return;

  nameInput.value = state.profile.name || '';
  goalInput.value = state.profile.weightGoal ?? '';
  bookInput.value = state.profile.currentBook || '';
  hobbyInput.value = state.profile.currentHobby || '';

  const avatarRow = document.getElementById('avatarRow');
  avatarRow.innerHTML = AVATAR_OPTIONS.map(a =>
    `<div class="avatar-option ${state.profile.avatar === a ? 'selected' : ''}" onclick="selectAvatar('${a}')">${a}</div>`
  ).join('');

  const weightDates = Object.keys(state.weightLog).sort();
  const insightRow = document.getElementById('weightInsightRow');
  const chartDiv = document.getElementById('weightChart');

  if (weightDates.length === 0) {
    insightRow.innerHTML = '';
    chartDiv.innerHTML = `<div class="mono" style="color:#5B6472;font-size:12px;padding:60px 0;text-align:center;">registre seu peso pra começar a ver a evolução</div>`;
    return;
  }

  const first = state.weightLog[weightDates[0]];
  const last = state.weightLog[weightDates[weightDates.length - 1]];
  const diff = (last - first).toFixed(1);
  const diffLabel = diff > 0 ? `+${diff} kg` : `${diff} kg`;

  let goalHtml = '';
  if (state.profile.weightGoal) {
    const remaining = (last - state.profile.weightGoal).toFixed(1);
    goalHtml = `
      <div class="insight-card">
        <div class="insight-label mono">FALTA PRA META</div>
        <div class="insight-value">${remaining > 0 ? remaining + ' kg' : 'meta atingida! 🎉'}</div>
      </div>`;
  }

  insightRow.innerHTML = `
    <div class="insight-card">
      <div class="insight-label mono">PESO ATUAL</div>
      <div class="insight-value">${last} kg</div>
    </div>
    <div class="insight-card">
      <div class="insight-label mono">DESDE O INÍCIO</div>
      <div class="insight-value">${diffLabel}</div>
    </div>
    ${goalHtml}
  `;

  const formatDate = (d) => d.slice(8, 10) + '/' + d.slice(5, 7);
  const dataset = [{ name: 'Peso', color: '#4FD1AE', data: weightDates.map(d => state.weightLog[d]) }];
  chartDiv.innerHTML = buildLineChartSVG(weightDates.map(formatDate), dataset, false);
}

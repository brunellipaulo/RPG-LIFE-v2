// app.js — orquestração geral: dashboard, abas, inicialização

let currentTab = 'dailies';

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  ['dailies', 'quests', 'shop', 'history', 'profile', 'achievements', 'objectives'].forEach(t => {
    const el = document.getElementById('tab-' + t);
    if (el) el.style.display = t === tab ? 'block' : 'none';
  });
  if (tab === 'history') renderHistoryCharts();
  if (tab === 'profile') renderProfileTab();
  if (tab === 'achievements') renderAchievementsTab();
  if (tab === 'objectives') renderObjectivesTab();
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

function renderDashboard() {
  renderHeroProfile();
  const totalXp = Object.values(state.xp).reduce((a, b) => a + b, 0);
  const globalLvl = levelFromXp(totalXp);

  document.getElementById('globalLevel').textContent = globalLvl.level;
  document.getElementById('globalLevelName').textContent = globalTitle(globalLvl.level);
  document.getElementById('globalXpBar').style.width = globalLvl.pct + '%';
  document.getElementById('globalXpText').textContent = `${globalLvl.current} / ${globalLvl.needed} XP`;
  document.getElementById('globalXpPct').textContent = globalLvl.pct + '%';
  document.getElementById('goldAmount').textContent = state.gold;
  document.getElementById('streakText').textContent = `${state.streak || 0} dia${state.streak === 1 ? '' : 's'} de sequência`;

  const attrsContainer = document.getElementById('attrsContainer');
  attrsContainer.innerHTML = '';
  Object.entries(ATTRS).forEach(([key, meta]) => {
    const lvl = levelFromXp(state.xp[key]);
    const card = document.createElement('div');
    card.className = 'attr-card';
    card.innerHTML = `
      <div class="attr-top">
        <div class="attr-name">${meta.icon} ${meta.name}</div>
        <div class="attr-lvl">Nv. ${lvl.level} · ${lvl.current}/${lvl.needed}</div>
      </div>
      <div class="attr-bar-bg"><div class="attr-bar-fill" style="width:${lvl.pct}%;background:${meta.color}"></div></div>
    `;
    attrsContainer.appendChild(card);
  });
}

function renderAll() {
  renderDashboard();
  renderDailiesTab();
  renderQuestsTab();
  renderShopTab();
  checkAchievements();
  if (currentTab === 'history') renderHistoryCharts();
  if (currentTab === 'profile') renderProfileTab();
  if (currentTab === 'achievements') renderAchievementsTab();
  if (currentTab === 'objectives') renderObjectivesTab();
}

function handleBackupFileSelect(event) {
  const file = event.target.files[0];
  if (file) importBackup(file);
  event.target.value = '';
}

document.addEventListener('DOMContentLoaded', () => {
  load();
  renderAll();
  switchTab('dailies');

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js').catch(err => {
      console.warn('Service worker não registrado:', err);
    });
  }
});

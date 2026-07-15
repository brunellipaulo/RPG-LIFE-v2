// shop.js — loja de recompensas (padrão + personalizadas)

function addReward() {
  const labelInput = document.getElementById('newRewardLabel');
  const costInput = document.getElementById('newRewardCost');
  const label = labelInput.value.trim();
  const cost = parseInt(costInput.value, 10);
  if (!label || !cost || cost <= 0) return;
  state.customRewards.push({ id: 'custom-' + Date.now(), label, cost, custom: true });
  labelInput.value = '';
  costInput.value = '';
  save();
  renderShopTab();
}

function deleteReward(id) {
  state.customRewards = state.customRewards.filter(r => r.id !== id);
  save();
  renderShopTab();
}

function redeemReward(id) {
  const all = [...DEFAULT_REWARDS, ...state.customRewards];
  const reward = all.find(r => r.id === id);
  if (!reward || state.gold < reward.cost) return;
  state.gold -= reward.cost;
  state.redeemedLog.unshift({ label: reward.label, cost: reward.cost, date: todayStr() });
  state.redeemedLog = state.redeemedLog.slice(0, 8);
  state.stats.totalRedeemed = (state.stats.totalRedeemed || 0) + 1;
  showToast(`Resgatado: ${reward.label}`);
  checkAchievements();
  save();
  renderAll();
}

function renderShopTab() {
  const rewardsContainer = document.getElementById('rewardsContainer');
  if (!rewardsContainer) return;
  rewardsContainer.innerHTML = '';

  [...DEFAULT_REWARDS, ...state.customRewards].forEach(r => {
    const canAfford = state.gold >= r.cost;
    const card = document.createElement('div');
    card.className = 'reward-card';
    card.innerHTML = `
      <div>
        <div class="reward-label">${r.label}</div>
        <div class="reward-cost">🪙 ${r.cost}</div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        <button class="redeem-btn" ${canAfford ? '' : 'disabled'} onclick="redeemReward('${r.id}')">Resgatar</button>
        ${r.custom ? `<button class="delete-reward" onclick="deleteReward('${r.id}')">✕</button>` : ''}
      </div>
    `;
    rewardsContainer.appendChild(card);
  });

  const logDiv = document.getElementById('redeemedLog');
  if (logDiv) {
    if (state.redeemedLog.length) {
      logDiv.innerHTML = '<div class="mono" style="margin-bottom:6px;">RESGATADO RECENTEMENTE</div>' +
        state.redeemedLog.map(r => `${r.date.split('-').reverse().join('/')} — ${r.label} (🪙 ${r.cost})`).join('<br>');
    } else {
      logDiv.innerHTML = '';
    }
  }
}

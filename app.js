/* animations.css — transições suaves do LifeRPG */

.xp-bar-fill, .attr-bar-fill, .quest-bar-fill {
  transition: width 0.4s ease;
}

.mission-row, .quest-btn, .redeem-btn, .reset-btn, .avatar-option, .tab, .backup-btn {
  transition: all 0.15s ease;
}

.mission-row:active, .quest-btn:active {
  transform: scale(0.98);
}

.toast {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.mission-check {
  transition: all 0.15s ease;
}

.container > * {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

.achievement-card.unlocked {
  animation: unlockPulse 0.6s ease;
}

@keyframes unlockPulse {
  0% { transform: scale(1); }
  30% { transform: scale(1.02); box-shadow: 0 0 0 4px rgba(232, 163, 61, 0.15); }
  100% { transform: scale(1); }
}

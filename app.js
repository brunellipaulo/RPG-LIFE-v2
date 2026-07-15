<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>LifeRPG — Seu personagem, sua vida</title>
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#12151A">
<link rel="apple-touch-icon" href="icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/animations.css">
</head>
<body>
<div class="container">
  <div class="eyebrow mono">LIFERPG · V8</div>
  <h1>Seu personagem, sua vida</h1>
  <p class="subtitle">Missões, quests, conquistas e objetivos em formato de RPG</p>

  <div class="hero-card">
    <div class="hero-top">
      <div class="level-badge">
        <div class="level-circle" id="globalLevel">1</div>
        <div class="level-info">
          <div class="level-title mono"><span id="profileNameDisplay">Aventureiro</span> · NÍVEL GLOBAL</div>
          <div class="level-name" id="globalLevelName">Aventureiro Iniciante</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="profile-avatar-display" id="profileAvatarDisplay">🧙</span>
        <div class="gold-badge">🪙 <span id="goldAmount">0</span></div>
      </div>
    </div>
    <div class="xp-bar-bg"><div class="xp-bar-fill" id="globalXpBar" style="width:0%"></div></div>
    <div class="xp-label mono"><span id="globalXpText">0 / 100 XP</span><span id="globalXpPct">0%</span></div>
    <div class="streak-row">🔥 <span id="streakText">0 dias de sequência</span></div>
  </div>

  <div class="attrs-title mono">ATRIBUTOS</div>
  <div id="attrsContainer"></div>

  <div class="tabs">
    <div class="tab active" data-tab="dailies" onclick="switchTab('dailies')">Diárias</div>
    <div class="tab" data-tab="quests" onclick="switchTab('quests')">Quests</div>
    <div class="tab" data-tab="shop" onclick="switchTab('shop')">Loja</div>
    <div class="tab" data-tab="objectives" onclick="switchTab('objectives')">Metas</div>
    <div class="tab" data-tab="achievements" onclick="switchTab('achievements')">Conquistas</div>
    <div class="tab" data-tab="history" onclick="switchTab('history')">Histórico</div>
    <div class="tab" data-tab="profile" onclick="switchTab('profile')">Perfil</div>
  </div>

  <div id="tab-dailies">
    <div class="section-title mono">
      <span>MISSÕES DE HOJE</span>
      <span id="missionsProgress">0/6</span>
    </div>
    <div id="tierNote" class="mono" style="font-size:11px;color:#5B6472;margin-bottom:12px;"></div>
    <div id="missionsContainer"></div>
    <div class="mono" style="font-size:11px;color:#5B6472;margin-top:10px;">as missões evoluem no seu ritmo — ajuste como quiser, o objetivo é consistência, não perfeição</div>
  </div>

  <div id="tab-quests" style="display:none;">
    <div class="section-title mono">
      <span>QUESTS DA SEMANA</span>
      <span id="questsWeekLabel"></span>
    </div>
    <div id="questsContainer"></div>
  </div>

  <div id="tab-shop" style="display:none;">
    <div class="section-title mono"><span>LOJA DE RECOMPENSAS</span></div>
    <div class="add-reward-form">
      <input type="text" name="label" id="newRewardLabel" placeholder="Nova recompensa (ex: 1 episódio de série)">
      <input type="number" name="cost" id="newRewardCost" placeholder="🪙" min="1">
      <button onclick="addReward()">+</button>
    </div>
    <div id="rewardsContainer"></div>
    <div class="redeemed-log" id="redeemedLog"></div>
  </div>

  <div id="tab-objectives" style="display:none;">
    <div class="section-title mono"><span>OBJETIVOS DE LONGO PRAZO</span></div>
    <div class="add-objective-form">
      <input type="text" class="profile-input" id="newObjectiveLabel" placeholder="ex: Emagrecer, Ler 12 livros, Economizar R$10.000" style="margin-bottom:10px;">
      <div class="row">
        <input type="number" step="0.1" class="profile-input" id="newObjectiveCurrent" placeholder="valor atual">
        <input type="number" step="0.1" class="profile-input" id="newObjectiveTarget" placeholder="meta">
      </div>
      <input type="text" class="profile-input" id="newObjectiveUnit" placeholder="unidade (ex: kg, livros, R$)" style="margin-bottom:10px;">
      <select id="newObjectiveType">
        <option value="increase">Progresso é subir até a meta (ex: livros, dinheiro, km)</option>
        <option value="decrease">Progresso é descer até a meta (ex: peso)</option>
      </select>
      <button class="weight-btn" style="width:100%;" onclick="addObjective()">Adicionar Objetivo</button>
    </div>
    <div id="objectivesContainer"></div>
  </div>

  <div id="tab-achievements" style="display:none;">
    <div class="section-title mono">
      <span>CONQUISTAS</span>
      <span id="achievementsSummary" class="mono"></span>
    </div>
    <div id="achievementsContainer"></div>
  </div>

  <div id="tab-history" style="display:none;">
    <div class="section-title mono"><span>SUA EVOLUÇÃO</span></div>
    <div class="insight-row" id="insightRow"></div>
    <div class="chart-card">
      <div class="chart-card-title mono">XP ACUMULADO POR ATRIBUTO (ÚLTIMOS 30 DIAS)</div>
      <div class="chart-wrap" id="xpLineChart"></div>
      <div class="chart-legend" id="lineLegend"></div>
    </div>
    <div class="chart-card">
      <div class="chart-card-title mono">XP GANHO POR DIA (ÚLTIMOS 14 DIAS)</div>
      <div class="chart-wrap" id="dailyBarChart"></div>
    </div>
  </div>

  <div id="tab-profile" style="display:none;">
    <div class="section-title mono"><span>SEU PERSONAGEM</span></div>

    <div class="profile-card">
      <div class="profile-field-label mono">NOME DO PERSONAGEM</div>
      <input class="profile-input" id="profileName" type="text" placeholder="Como te chamam nessa jornada?" oninput="updateProfileField('name', this.value)">

      <div class="profile-field-label mono">AVATAR</div>
      <div class="avatar-row" id="avatarRow"></div>
    </div>

    <div class="profile-card">
      <div class="profile-field-label mono">💪 PESO ATUAL (KG)</div>
      <div class="weight-row">
        <input class="profile-input" id="weightInput" type="number" step="0.1" placeholder="ex: 92.5">
        <button class="weight-btn" onclick="registerWeight()">Registrar</button>
      </div>
      <div class="profile-field-label mono" style="margin-top:14px;">META DE PESO (KG) — opcional</div>
      <input class="profile-input" id="weightGoalInput" type="number" step="0.1" placeholder="ex: 90" oninput="updateProfileField('weightGoal', this.value ? parseFloat(this.value) : null)">
      <div class="profile-insight-row" id="weightInsightRow"></div>
      <div class="chart-wrap" id="weightChart" style="height:180px;"></div>
    </div>

    <div class="profile-card">
      <div class="profile-field-label mono">🧠 LIVRO / CURSO ATUAL</div>
      <input class="profile-input" id="currentBookInput" type="text" placeholder="ex: O Poder do Hábito — cap. 4" oninput="updateProfileField('currentBook', this.value)">

      <div class="profile-field-label mono">🎨 HOBBY EM PRÁTICA</div>
      <input class="profile-input" id="currentHobbyInput" type="text" placeholder="ex: Violão, desenho, xadrez..." oninput="updateProfileField('currentHobby', this.value)" style="margin-bottom:0;">
    </div>

    <div class="profile-card">
      <div class="profile-field-label mono">💾 BACKUP</div>
      <div class="backup-row">
        <button class="backup-btn" onclick="exportBackup()">Exportar backup</button>
        <button class="backup-btn" onclick="document.getElementById('backupFileInput').click()">Importar backup</button>
      </div>
      <input type="file" id="backupFileInput" accept="application/json" style="display:none;" onchange="handleBackupFileSelect(event)">
    </div>
  </div>

  <div style="text-align:center;">
    <button class="reset-btn" onclick="resetAll()">Zerar tudo</button>
  </div>

  <div class="footer-note mono">progresso salvo neste navegador · diárias resetam todo dia, quests toda segunda</div>
</div>

<div class="toast" id="toast"></div>

<script src="js/data.js"></script>
<script src="js/storage.js"></script>
<script src="js/charts.js"></script>
<script src="js/achievements.js"></script>
<script src="js/objectives.js"></script>
<script src="js/player.js"></script>
<script src="js/missions.js"></script>
<script src="js/quests.js"></script>
<script src="js/shop.js"></script>
<script src="js/app.js"></script>
</body>
</html>

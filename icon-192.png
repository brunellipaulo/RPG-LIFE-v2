// data.js — constantes do jogo (conteúdo, não lógica)

const STORAGE_KEY = 'liferpg-v7';

const ATTRS = {
  FIT: { name: 'Vitalidade', color: '#4FD1AE', icon: '💪' },
  NUT: { name: 'Nutrição', color: '#E8A33D', icon: '🥗' },
  INT: { name: 'Mente & Intelecto', color: '#7DAEFF', icon: '🧠' },
  LAI: { name: 'Espírito & Lazer', color: '#C08CE8', icon: '🎨' },
  FIN: { name: 'Riqueza', color: '#F2D34F', icon: '💰' },
};

const AVATAR_OPTIONS = ['🧙', '🦸', '🥷', '🧑‍🚀', '⚔️', '🐉', '🏹', '🛡️'];

const GLOBAL_TITLES = [
  [1, 'Aventureiro Iniciante'], [5, 'Explorador Dedicado'], [10, 'Guerreiro da Rotina'],
  [15, 'Mestre dos Hábitos'], [25, 'Lenda Pessoal'],
];

const DAILIES = [
  { id: 'd1', attr: 'FIT', tiers: [
    { label: 'Caminhar 30 min ou treino em casa 20 min', xp: 15, gold: 3 },
    { label: 'Caminhar 40 min ou treino em casa 25 min', xp: 18, gold: 4 },
    { label: 'Caminhar 45 min ou treino em casa 30 min', xp: 20, gold: 4 },
    { label: 'Caminhar 50 min ou treino em casa 35 min', xp: 22, gold: 5 },
    { label: 'Caminhar 60 min ou treino em casa 40 min', xp: 25, gold: 5 },
  ]},
  { id: 'd2', attr: 'NUT', tiers: [
    { label: 'Beber 2L de água', xp: 5, gold: 1 },
    { label: 'Beber 2,5L de água', xp: 6, gold: 1 },
    { label: 'Beber 3L de água', xp: 7, gold: 2 },
    { label: 'Beber 3L de água', xp: 7, gold: 2 },
    { label: 'Beber 3L de água', xp: 7, gold: 2 },
  ]},
  { id: 'd3', attr: 'NUT', tiers: [
    { label: 'Fazer 1 refeição limpa (sem processados)', xp: 10, gold: 2 },
    { label: 'Fazer 2 refeições limpas (sem processados)', xp: 14, gold: 3 },
    { label: 'Fazer 2 refeições limpas (sem processados)', xp: 14, gold: 3 },
    { label: 'Fazer todas as refeições limpas do dia', xp: 18, gold: 4 },
    { label: 'Fazer todas as refeições limpas do dia', xp: 18, gold: 4 },
  ]},
  { id: 'd4', attr: 'INT', tiers: [
    { label: 'Ler ou estudar por 15 min', xp: 10, gold: 2 },
    { label: 'Ler ou estudar por 20 min', xp: 12, gold: 2 },
    { label: 'Ler ou estudar por 30 min', xp: 15, gold: 3 },
    { label: 'Ler ou estudar por 40 min', xp: 18, gold: 4 },
    { label: 'Ler ou estudar por 45 min', xp: 20, gold: 4 },
  ]},
  { id: 'd5', attr: 'LAI', tiers: [
    { label: '10 min de hobby ou relaxamento', xp: 5, gold: 1 },
    { label: '15 min de hobby ou relaxamento', xp: 6, gold: 1 },
    { label: '20 min de hobby ou relaxamento', xp: 7, gold: 2 },
    { label: '20 min de hobby ou relaxamento', xp: 7, gold: 2 },
    { label: '25 min de hobby ou relaxamento', xp: 8, gold: 2 },
  ]},
  { id: 'd6', attr: 'FIN', tiers: [
    { label: 'Registrar os gastos do dia', xp: 5, gold: 1 },
    { label: 'Registrar os gastos do dia', xp: 5, gold: 1 },
    { label: 'Registrar e categorizar os gastos do dia', xp: 7, gold: 2 },
    { label: 'Registrar e categorizar os gastos do dia', xp: 7, gold: 2 },
    { label: 'Registrar gastos e revisar o orçamento da semana', xp: 9, gold: 2 },
  ]},
];

const SURPRISE_POOL = [
  { id: 's1', attr: 'LAI', label: 'Anote 3 coisas pelas quais você é grato hoje', xp: 15, gold: 4 },
  { id: 's2', attr: 'NUT', label: 'Prepare uma refeição nova que você nunca fez', xp: 15, gold: 4 },
  { id: 's3', attr: 'LAI', label: 'Ligue ou mande mensagem pra alguém que você não fala há um tempo', xp: 15, gold: 4 },
  { id: 's4', attr: 'INT', label: 'Organize sua mesa de estudos ou espaço de trabalho', xp: 12, gold: 3 },
  { id: 's5', attr: 'FIT', label: 'Faça uma caminhada em um lugar novo pra você', xp: 15, gold: 4 },
  { id: 's6', attr: 'FIN', label: 'Revise seus gastos do mês e identifique 1 economia possível', xp: 18, gold: 5 },
  { id: 's7', attr: 'INT', label: 'Aprenda uma palavra nova em outro idioma', xp: 10, gold: 2 },
  { id: 's8', attr: 'LAI', label: 'Passe 15 min sem celular, só relaxando', xp: 12, gold: 3 },
  { id: 's9', attr: 'FIT', label: 'Alongue-se por 10 min antes de dormir', xp: 10, gold: 2 },
  { id: 's10', attr: 'INT', label: 'Leia uma notícia sobre um tema totalmente novo pra você', xp: 10, gold: 2 },
];

const QUESTS = [
  { id: 'q1', attr: 'FIT', label: 'Correr/caminhar 5 km acumulados na semana', target: 5, unit: 'km', step: 1, xp: 35, gold: 8, kind: 'counter' },
  { id: 'q2', attr: 'FIT', label: 'Completar 4 treinos em casa na semana', target: 4, unit: 'treinos', step: 1, xp: 35, gold: 8, kind: 'counter' },
  { id: 'q3', attr: 'NUT', label: '5 dias de refeições limpas na semana', target: 5, unit: 'dias', step: 1, xp: 30, gold: 7, kind: 'counter' },
  { id: 'q4', attr: 'INT', label: 'Concluir 1 capítulo de livro ou 1 aula de curso', target: 1, unit: 'concluído', step: 1, xp: 25, gold: 6, kind: 'counter' },
  { id: 'q5', attr: 'LAI', label: '2 sessões de hobby/lazer de qualidade', target: 2, unit: 'sessões', step: 1, xp: 20, gold: 5, kind: 'counter' },
  { id: 'q6', attr: 'FIN', label: 'Não estourar o orçamento semanal', target: 1, unit: 'confirmado', step: 1, xp: 30, gold: 7, kind: 'counter' },
  { id: 'q7', attr: 'FIT', label: 'Bônus Épico: completar as diárias em 6 de 7 dias', target: 6, unit: 'dias', xp: 50, gold: 12, kind: 'auto' },
];

const DEFAULT_REWARDS = [
  { id: 'r1', label: 'Assistir 1 episódio de série', cost: 50, custom: false },
  { id: 'r2', label: '30 min de videogame', cost: 40, custom: false },
  { id: 'r3', label: 'Pedir comida delivery (sem culpa)', cost: 150, custom: false },
  { id: 'r4', label: 'Comprar algo pequeno (até R$50)', cost: 300, custom: false },
  { id: 'r5', label: 'Dia de folga total das diárias (sem quebrar streak)', cost: 500, custom: false },
];

// V8 — Conquistas: cada uma tem uma função check(state) que avalia se foi desbloqueada
const ACHIEVEMENTS = [
  { id: 'ach1', icon: '🥉', label: 'Primeiros Passos', desc: 'Complete sua primeira missão diária',
    check: (s) => (s.stats.totalDailiesCompleted || 0) >= 1 },
  { id: 'ach2', icon: '🥈', label: 'Sequência de Ferro', desc: '7 dias seguidos de sequência',
    check: (s) => (s.stats.maxStreak || 0) >= 7 },
  { id: 'ach3', icon: '🥈', label: 'Um Mês de Disciplina', desc: '30 dias seguidos de sequência',
    check: (s) => (s.stats.maxStreak || 0) >= 30 },
  { id: 'ach4', icon: '🥇', label: 'Guerreiro Experiente', desc: '100 missões de Vitalidade completadas',
    check: (s) => ((s.stats.dailiesByAttr && s.stats.dailiesByAttr.FIT) || 0) >= 100 },
  { id: 'ach5', icon: '🥇', label: 'Sábio', desc: 'Alcance nível 10 em Mente & Intelecto',
    check: (s) => levelFromXp(s.xp.INT).level >= 10 },
  { id: 'ach6', icon: '👑', label: 'Mestre da Disciplina', desc: 'Alcance o Nível Global 25',
    check: (s) => levelFromXp(Object.values(s.xp).reduce((a, b) => a + b, 0)).level >= 25 },
  { id: 'ach7', icon: '🥉', label: 'Primeira Quest', desc: 'Complete sua primeira quest semanal',
    check: (s) => (s.stats.totalQuestsCompleted || 0) >= 1 },
  { id: 'ach8', icon: '🥈', label: 'Comprador Consciente', desc: 'Resgate 5 recompensas na loja',
    check: (s) => (s.stats.totalRedeemed || 0) >= 5 },
  { id: 'ach9', icon: '🥇', label: 'Objetivo Alcançado', desc: 'Complete seu primeiro Objetivo de longo prazo',
    check: (s) => (s.stats.totalObjectivesCompleted || 0) >= 1 },
];

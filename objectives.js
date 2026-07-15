// charts.js — gráficos desenhados em SVG puro (sem bibliotecas externas)

function buildLineChartSVG(labels, datasets, startAtZero = true) {
  const W = 660, H = 200, padL = 34, padR = 10, padT = 10, padB = 24;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const allValues = datasets.flatMap(ds => ds.data);
  let minVal = startAtZero ? 0 : Math.min(...allValues);
  let maxVal = Math.max(startAtZero ? 10 : (Math.max(...allValues) + 0.001), ...allValues);
  if (!startAtZero) {
    const pad = (maxVal - minVal) * 0.15 || 1;
    minVal -= pad;
    maxVal += pad;
  }
  const range = maxVal - minVal || 1;
  const n = labels.length;

  const xFor = (i) => padL + (n <= 1 ? 0 : (i / (n - 1)) * innerW);
  const yFor = (v) => padT + innerH - ((v - minVal) / range) * innerH;

  let gridLines = '';
  for (let g = 0; g <= 4; g++) {
    const gy = padT + (g / 4) * innerH;
    gridLines += `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="#22272F" stroke-width="1" />`;
  }

  let paths = '';
  datasets.forEach(ds => {
    if (ds.data.length === 0) return;
    const points = ds.data.map((v, i) => `${xFor(i)},${yFor(v)}`).join(' ');
    paths += `<polyline points="${points}" fill="none" stroke="${ds.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />`;
    ds.data.forEach((v, i) => {
      paths += `<circle cx="${xFor(i)}" cy="${yFor(v)}" r="2.5" fill="${ds.color}" />`;
    });
  });

  let xLabels = '';
  const step = Math.max(1, Math.floor(n / 6));
  labels.forEach((lbl, i) => {
    if (i % step === 0 || i === n - 1) {
      xLabels += `<text x="${xFor(i)}" y="${H - 6}" font-size="9" fill="#5B6472" text-anchor="middle" font-family="monospace">${lbl}</text>`;
    }
  });

  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%;">${gridLines}${paths}${xLabels}</svg>`;
}

function buildBarChartSVG(labels, values) {
  const W = 660, H = 200, padL = 24, padR = 10, padT = 10, padB = 24;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const maxVal = Math.max(10, ...values);
  const n = values.length;
  const barW = (innerW / n) * 0.6;
  const gap = (innerW / n) * 0.4;

  let gridLines = '';
  for (let g = 0; g <= 4; g++) {
    const gy = padT + (g / 4) * innerH;
    gridLines += `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="#22272F" stroke-width="1" />`;
  }

  let bars = '';
  values.forEach((v, i) => {
    const x = padL + i * (innerW / n) + gap / 2;
    const barH = (v / maxVal) * innerH;
    const y = padT + innerH - barH;
    bars += `<rect x="${x}" y="${y}" width="${barW}" height="${Math.max(1, barH)}" fill="#E8A33D" rx="3" />`;
  });

  let xLabels = '';
  const step = Math.max(1, Math.floor(n / 7));
  labels.forEach((lbl, i) => {
    if (i % step === 0 || i === n - 1) {
      const x = padL + i * (innerW / n) + (innerW / n) / 2;
      xLabels += `<text x="${x}" y="${H - 6}" font-size="9" fill="#5B6472" text-anchor="middle" font-family="monospace">${lbl}</text>`;
    }
  });

  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%;">${gridLines}${bars}${xLabels}</svg>`;
}

function renderHistoryCharts() {
  const dates = Object.keys(state.historyLog).sort();
  const last30 = dates.slice(-30);
  const last14 = dates.slice(-14);

  const attrEntries = Object.entries(state.xp);
  const strongest = attrEntries.reduce((a, b) => (b[1] > a[1] ? b : a));
  const weakest = attrEntries.reduce((a, b) => (b[1] < a[1] ? b : a));
  const insightRow = document.getElementById('insightRow');
  if (insightRow) {
    insightRow.innerHTML = `
      <div class="insight-card">
        <div class="insight-label mono">MAIS FORTE</div>
        <div class="insight-value">${ATTRS[strongest[0]].icon} ${ATTRS[strongest[0]].name}</div>
      </div>
      <div class="insight-card">
        <div class="insight-label mono">PRECISA DE ATENÇÃO</div>
        <div class="insight-value">${ATTRS[weakest[0]].icon} ${ATTRS[weakest[0]].name}</div>
      </div>
    `;
  }

  const formatDate = (d) => d.slice(8, 10) + '/' + d.slice(5, 7);
  const lineChartEl = document.getElementById('xpLineChart');
  const barChartEl = document.getElementById('dailyBarChart');
  const legendEl = document.getElementById('lineLegend');
  if (!lineChartEl || !barChartEl) return;

  if (last30.length === 0) {
    lineChartEl.innerHTML = `<div class="mono" style="color:#5B6472;font-size:12px;padding:80px 0;text-align:center;">ainda sem histórico — volte amanhã</div>`;
    barChartEl.innerHTML = '';
    if (legendEl) legendEl.innerHTML = '';
    return;
  }

  const lineDatasets = Object.entries(ATTRS).map(([key, meta]) => ({
    name: meta.name,
    color: meta.color,
    data: last30.map(d => (state.historyLog[d] ? (state.historyLog[d][key] || 0) : 0)),
  }));

  lineChartEl.innerHTML = buildLineChartSVG(last30.map(formatDate), lineDatasets);
  if (legendEl) {
    legendEl.innerHTML = Object.entries(ATTRS).map(([key, meta]) =>
      `<span class="chart-legend-item"><span class="chart-legend-dot" style="background:${meta.color}"></span>${meta.name}</span>`
    ).join('');
  }

  const dailyTotals = last14.map((d) => {
    const idxInDates = dates.indexOf(d);
    const todayTotal = Object.values(state.historyLog[d]).reduce((a, b) => a + b, 0);
    const prevDate = dates[idxInDates - 1];
    const prevTotal = prevDate ? Object.values(state.historyLog[prevDate]).reduce((a, b) => a + b, 0) : 0;
    return Math.max(0, todayTotal - prevTotal);
  });

  barChartEl.innerHTML = buildBarChartSVG(last14.map(formatDate), dailyTotals);
}

// app.js — lógica principal do controle de fatura

// ——— state ———
let lancamentos = [];

function init() {
  const saved = localStorage.getItem('joana_lancamentos');
  lancamentos = saved ? JSON.parse(saved) : [...LANCAMENTOS_BASE];
  buildFilters();
  renderDashboard();
  renderFluxo();
  renderLanc();
}

// ——— helpers ———
const brl = v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2});
const sumByCat = items => {
  const s = {};
  items.forEach(l => s[l.cat] = (s[l.cat]||0) + l.val);
  return Object.entries(s).sort((a,b) => b[1]-a[1]);
};

// ——— navigation ———
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelectorAll('.nav-tab').forEach((t, i) => {
    if (['dashboard','fluxo','lancamentos','upload'][i] === name) t.classList.add('active');
  });
}

// ——— dashboard ———
function renderDashboard() {
  const parcelas = lancamentos.filter(l => l.tipo === 'Parcelado').reduce((a,l) => a+l.val, 0);
  const despesas = lancamentos.filter(l => l.tipo === 'Despesa').reduce((a,l) => a+l.val, 0);
  const ext = 621.05;
  document.getElementById('m-parcelas').textContent = brl(parcelas);
  document.getElementById('m-despesas').textContent = brl(despesas);
  document.getElementById('m-ext').textContent = brl(ext);

  const cats = sumByCat(lancamentos);
  const total = lancamentos.reduce((a,l) => a+l.val, 0);

  // bars
  const barsEl = document.getElementById('cat-bars');
  barsEl.innerHTML = cats.map(([cat, val]) => `
    <div class="cat-row">
      <div class="cat-dot" style="background:${CAT_COLORS[cat]||'#888'}"></div>
      <div class="cat-name">${cat}</div>
      <div class="cat-bar-wrap"><div class="cat-bar" style="width:${(val/cats[0][1]*100).toFixed(1)}%;background:${CAT_COLORS[cat]||'#888'}"></div></div>
      <div class="cat-pct">${(val/total*100).toFixed(1)}%</div>
      <div class="cat-val">${brl(val)}</div>
    </div>`).join('');

  // legend
  document.getElementById('legend').innerHTML = cats.map(([cat]) =>
    `<span class="leg-item"><span class="leg-dot" style="background:${CAT_COLORS[cat]||'#888'}"></span>${cat}</span>`
  ).join('');

  // pie chart
  if (window._pieChart) window._pieChart.destroy();
  window._pieChart = new Chart(document.getElementById('pieChart'), {
    type: 'doughnut',
    data: {
      labels: cats.map(([c]) => c),
      datasets: [{
        data: cats.map(([,v]) => +v.toFixed(0)),
        backgroundColor: cats.map(([c]) => CAT_COLORS[c]||'#888'),
        borderWidth: 3,
        borderColor: '#0f0f0f',
        hoverBorderColor: '#fff',
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '68%',
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ` ${brl(ctx.parsed)} (${(ctx.parsed/total*100).toFixed(1)}%)` } }
      }
    }
  });

  // top items
  const sorted = [...lancamentos].sort((a,b) => b.val-a.val).slice(0,8);
  document.getElementById('top-items').innerHTML = sorted.map(l => `
    <div class="top-item">
      <div class="top-dot" style="background:${CAT_COLORS[l.cat]||'#888'}"></div>
      <div class="top-desc">${l.desc}</div>
      <div class="top-val">${brl(l.val)}</div>
    </div>`).join('');
}

// ——— fluxo projetado ———
function renderFluxo() {
  const meses = ['Jul/26','Ago/26','Set/26','Out/26','Nov/26','Dez/26','Jan/27','Feb/27','Mar/27','Abr/27'];
  const recTotal = Object.values(RECORRENTES_MENSAIS).reduce((a,v) => a+v, 0);

  // calcular parcelas por mês
  const parcelasPorMes = Array(10).fill(0);
  PARCELAS_FUTURAS.forEach(p => {
    for (let m = 0; m < Math.min(p.meses, 10); m++) {
      parcelasPorMes[m] += p.val;
    }
  });

  const totalPorMes = parcelasPorMes.map(p => +(p + recTotal).toFixed(0));
  const minFatura = parcelasPorMes.map(p => +p.toFixed(0));

  // chart
  if (window._fluxoChart) window._fluxoChart.destroy();
  window._fluxoChart = new Chart(document.getElementById('fluxoChart'), {
    type: 'bar',
    data: {
      labels: meses,
      datasets: [
        {
          label: 'Gastos recorrentes estimados',
          data: Array(10).fill(recTotal),
          backgroundColor: 'rgba(55,138,221,0.55)',
          borderColor: '#378ADD',
          borderWidth: 1.5,
          stack: 'a',
        },
        {
          label: 'Parcelas já contratadas',
          data: minFatura,
          backgroundColor: 'rgba(212,83,126,0.75)',
          borderColor: '#D4537E',
          borderWidth: 1.5,
          stack: 'a',
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: {
        x: { stacked: true, ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: {
          stacked: true,
          ticks: { color: '#888', callback: v => 'R$' + (v/1000).toFixed(0) + 'k' },
          grid: { color: 'rgba(255,255,255,0.08)' }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: {
          label: ctx => ` ${ctx.dataset.label}: ${brl(ctx.parsed.y)}`,
          footer: items => `Total projetado: ${brl(items.reduce((a,i) => a + i.parsed.y, 0))}`
        }}
      }
    }
  });

  // tabela de parcelas futuras
  const wrap = document.getElementById('fluxo-table-wrap');
  let html = `<div class="table-wrap"><table class="data-table">
    <thead><tr><th>Descrição</th><th>Categoria</th><th>Valor/mês</th>${meses.map(m=>`<th class="num">${m}</th>`).join('')}</tr></thead>
    <tbody>`;

  PARCELAS_FUTURAS.filter(p => p.meses > 0).forEach(p => {
    html += `<tr>
      <td>${p.desc}</td>
      <td><span class="badge" style="--c:${CAT_COLORS[p.cat]||'#888'}">${p.cat}</span></td>
      <td class="num">${brl(p.val)}</td>
      ${meses.map((_, i) => i < p.meses
        ? `<td class="num has-val">${brl(p.val)}</td>`
        : `<td class="num empty">—</td>`
      ).join('')}
    </tr>`;
  });

  html += `</tbody><tfoot><tr>
    <td colspan="3"><strong>Total parcelas</strong></td>
    ${minFatura.map(v => `<td class="num total-row">${brl(v)}</td>`).join('')}
  </tr><tr>
    <td colspan="3"><strong>+ Recorrentes est.</strong></td>
    ${Array(10).fill(0).map(() => `<td class="num rec-row">${brl(recTotal)}</td>`).join('')}
  </tr><tr>
    <td colspan="3"><strong>Fatura projetada</strong></td>
    ${totalPorMes.map(v => `<td class="num proj-row">${brl(v)}</td>`).join('')}
  </tr></tfoot></table></div>`;

  wrap.innerHTML = html;
}

// ——— lançamentos ———
function buildFilters() {
  const cats = [...new Set(lancamentos.map(l => l.cat))].sort();
  const sel = document.getElementById('f-cat');
  cats.forEach(c => { const o = document.createElement('option'); o.value = c; o.text = c; sel.appendChild(o); });
}

function renderLanc() {
  const cat = document.getElementById('f-cat').value;
  const tipo = document.getElementById('f-tipo').value;
  const q = document.getElementById('f-search').value.toLowerCase();
  let items = lancamentos;
  if (cat) items = items.filter(l => l.cat === cat);
  if (tipo) items = items.filter(l => l.tipo === tipo);
  if (q) items = items.filter(l => l.desc.toLowerCase().includes(q));
  items = [...items].sort((a,b) => b.val-a.val);

  const tbody = document.getElementById('lanc-body');
  tbody.innerHTML = items.map(l => `
    <tr>
      <td class="mono">${l.data||'—'}</td>
      <td>${l.desc}</td>
      <td><span class="badge" style="--c:${CAT_COLORS[l.cat]||'#888'}">${l.cat}</span></td>
      <td class="muted">${l.tipo}</td>
      <td class="num mono">${brl(l.val)}</td>
    </tr>`).join('');

  const tot = items.reduce((a,l) => a+l.val, 0);
  document.getElementById('f-total').textContent = `${items.length} itens · ${brl(tot)}`;
}

// ——— importar CSV ———
function importCSV() {
  const raw = document.getElementById('csv-input').value.trim();
  const status = document.getElementById('import-status');
  if (!raw) { status.textContent = 'Cole o CSV antes de importar.'; return; }
  const lines = raw.split('\n').filter(Boolean);
  const novos = [];
  const erros = [];
  lines.forEach((line, i) => {
    const parts = line.split(',');
    if (parts.length < 5) { erros.push(`Linha ${i+1}: colunas insuficientes`); return; }
    const [data, desc, cat, tipo, val] = parts.map(s => s.trim());
    const v = parseFloat(val.replace(',','.'));
    if (isNaN(v)) { erros.push(`Linha ${i+1}: valor inválido "${val}"`); return; }
    novos.push({data, desc, cat, tipo, val: v});
  });
  if (novos.length) {
    lancamentos = [...lancamentos, ...novos];
    localStorage.setItem('joana_lancamentos', JSON.stringify(lancamentos));
    renderDashboard();
    renderLanc();
    status.className = 'import-ok';
    status.textContent = `✓ ${novos.length} lançamento(s) importado(s) com sucesso.`;
  }
  if (erros.length) {
    status.className = 'import-err';
    status.textContent = erros.join(' | ');
  }
}

init();

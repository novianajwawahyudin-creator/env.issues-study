// ── SPA PAGE ROUTER ─────────────────────────────────────────────────
function showPage(id) {
  // hide all pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active','fade-in');
  });
  // show target
  const target = document.getElementById('page-' + id);
  if (!target) return;
  target.classList.add('active');
  // trigger animation on next frame
  requestAnimationFrame(() => target.classList.add('fade-in'));
  // update nav active state
  document.querySelectorAll('#nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === id);
  });
  // scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // re-run scroll reveal for this page
  observeReveals();
  // init matching if quiz page
  if (id === 'quiz' && typeof initMatching === 'function') {
    setTimeout(initMatching, 100);
  }
  // re-init quiz if navigating to quiz page
  if (id === 'quiz') renderQuiz();
}

function observeReveals() {
  const reveals = document.querySelectorAll('.page.active .reveal:not(.visible)');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach(el => obs.observe(el));
}

// HAMBURGER
document.addEventListener('DOMContentLoaded', () => {
  const ham = document.getElementById('nav-hamburger');
  const links = document.getElementById('nav-links');
  if (ham && links) {
    ham.addEventListener('click', () => links.classList.toggle('open'));
    // close menu on link click
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => links.classList.remove('open'));
    });
  }
  // smooth anchor scroll inside material page
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const t = document.querySelector(a.getAttribute('href'));
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  // show home by default
  showPage('home');
});



  
  // Store all editable elements on load
  const _editables = [];
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[contenteditable]').forEach(el => {
      _editables.push(el);
    });
  });

  function toggleEdit() {
    editMode = !editMode;
    const btn = document.getElementById('toggle-edit');
    const bar = document.getElementById('edit-bar');

    if (editMode) {
      document.body.classList.add('edit-mode');
      _editables.forEach(el => el.setAttribute('contenteditable', 'true'));
      btn.textContent = '✕';
      btn.classList.add('on');
      btn.title = 'Exit Edit Mode';
      bar.classList.add('visible');
    } else {
      document.body.classList.remove('edit-mode');
      _editables.forEach(el => el.setAttribute('contenteditable', 'false'));
      btn.textContent = '✏️';
      btn.classList.remove('on');
      btn.title = 'Edit Content';
      bar.classList.remove('visible');
    }
  }

  // SCROLL REVEAL
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => observer.observe(el));

  // SMOOTH SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ===== QUIZ LOGIC ===== */
  const quizData = [
    // ── TOPIC A: Environmental Health ───────────────────────────────
    {
      q: "🌍 PHENOMENON CHECK: Only 11% of Indonesians have clean water available at all times, yet Indonesia is an archipelago surrounded by water. What is the MOST likely reason for this gap?",
      opts: [
        "Indonesia has too little rainfall to collect water",
        "Poor water distribution systems and contamination of water sources",
        "Indonesians prefer buying bottled water over tap water",
        "All Indonesian rivers are too polluted to treat"
      ],
      ans: 1,
      exp: "The gap is primarily due to poor water distribution infrastructure and widespread contamination — not a lack of water itself. 40% of groundwater is contaminated with E. coli, and many areas lack piped water systems."
    },
    {
      q: "A water source is considered safe if it is at least how many meters away from any waste or sewage site?",
      opts: ["5 meters","10 meters","15 meters","20 meters"],
      ans: 1,
      exp: "A water source is considered safe if it is at least 10 meters away from any waste or sewage to prevent contamination."
    },
    {
      q: "In the context of fashion, what does 'upcycling' mean?",
      opts: [
        "Buying new expensive branded clothes",
        "Donating old clothes to charity",
        "Transforming old clothes into new, valuable items",
        "Washing clothes with eco-friendly detergent"
      ],
      ans: 2,
      exp: "Upcycling means creatively transforming old or discarded clothing into new, valuable items — reducing textile waste and extending the life of materials."
    },
    // ── TOPIC B: Climate Change ──────────────────────────────────────
    {
      q: "🔬 INQUIRY THINKING: A student claims that 'using the internet has no environmental impact.' Based on what you've learned, how would you respond?",
      opts: [
        "They are correct — digital activity produces no physical emissions",
        "They are wrong — the IT sector generates 3–4% of global carbon emissions through server energy use",
        "They are partially right — only video streaming produces emissions",
        "They are wrong — but only social media apps are the problem"
      ],
      ans: 1,
      exp: "The IT sector generates 3–4% of global carbon emissions (IEA, 2023). Every stream, scroll, and online game uses server energy — this is known as a digital carbon footprint. The student's claim is incorrect."
    },
    {
      q: "What percentage of global greenhouse gas emissions is attributed to livestock farming?",
      opts: ["7%","10%","14.5%","20%"],
      ans: 2,
      exp: "Livestock farming — especially cattle — accounts for 14.5% of global greenhouse gas emissions, making dietary choices an important factor in climate action."
    },
    {
      q: "By how much can cycling instead of driving reduce personal carbon emissions?",
      opts: ["Up to 30%","Up to 50%","Up to 67%","Up to 80%"],
      ans: 2,
      exp: "Cycling instead of driving can reduce personal carbon emissions by up to 67% — making it one of the most impactful individual lifestyle changes for the climate."
    },
    // ── TOPIC C: Energy Crisis ───────────────────────────────────────
    {
      q: "🔬 INQUIRY THINKING: Indonesia has vast geothermal reserves, yet still relies heavily on fossil fuels. If you were analyzing this as a research problem, what would be the most logical hypothesis for why this is the case?",
      opts: [
        "Indonesia has not yet discovered its geothermal potential",
        "Geothermal energy produces more emissions than coal",
        "High upfront infrastructure costs and existing fossil fuel dependency create barriers to transition",
        "The Indonesian government prefers nuclear energy over geothermal"
      ],
      ans: 2,
      exp: "The most logical hypothesis is that high infrastructure investment costs and existing fossil fuel dependency create economic and political barriers to rapid transition — a classic challenge in energy policy, not a lack of resources."
    },
    {
      q: "Which alternative energy source uses steam from the Earth's core to drive turbines?",
      opts: ["Biogas","Bioethanol","Geothermal","Waste-to-Energy"],
      ans: 2,
      exp: "Geothermal energy (PLTPB) harnesses steam from the Earth's core to drive turbines. Indonesia sits on one of the world's largest geothermal reserves."
    },
    // ── TOPIC D: Food Availability ───────────────────────────────────
    {
      q: "🌍 PHENOMENON CHECK: Indonesia wastes 23–48 million tons of food per year, yet has a 'moderate' hunger score. What does this paradox BEST illustrate?",
      opts: [
        "Indonesia produces too little food to feed its population",
        "Food security is not just about production — it is also about fair distribution and reducing waste",
        "The Global Hunger Index is an inaccurate measure for Indonesia",
        "Indonesian people are not educated about nutrition"
      ],
      ans: 1,
      exp: "This paradox illustrates that food security depends not just on how much food is produced, but on how fairly it is distributed and how little is wasted. Singapore, with little farmland, shows that distribution matters enormously."
    },
    {
      q: "How much food is wasted globally every year according to the FAO?",
      opts: ["500 million tons","1.3 billion tons","2.5 billion tons","3.8 billion tons"],
      ans: 1,
      exp: "According to the FAO, 1.3 billion tons of food is wasted globally every year — worsening both food insecurity and climate change through methane emissions from decomposing food."
    },
    // ── SDG 13: Climate Action ───────────────────────────────────────
    {
      q: "🌱 SDG CONNECTION: SDG 13 calls for urgent action on climate change. Which of the following student actions DIRECTLY contributes to SDG 13 Target 13.3 (improving climate education and awareness)?",
      opts: [
        "Buying a new electric car",
        "Sharing knowledge about climate change with peers and family",
        "Investing in renewable energy companies",
        "Moving to a country with better environmental policies"
      ],
      ans: 1,
      exp: "SDG 13 Target 13.3 focuses on improving education and awareness about climate change. Sharing knowledge with peers and family is a direct, accessible action that every student can take — and it multiplies impact across communities."
    },
    {
      q: "🌱 SDG CONNECTION: The water filtration experiment you conducted connects most directly to which SDG?",
      opts: [
        "SDG 4 — Quality Education",
        "SDG 6 — Clean Water and Sanitation",
        "SDG 11 — Sustainable Cities",
        "SDG 17 — Partnerships for the Goals"
      ],
      ans: 1,
      exp: "SDG 6 — Clean Water and Sanitation — directly aligns with the water filtration experiment. Access to clean water is a global challenge, and understanding filtration technology is a practical step toward achieving SDG 6, especially in underserved communities in Indonesia."
    }
  ];

  let currentQ = 0, score = 0, answered = false;
  let userAnswers = new Array(quizData.length).fill(null);

  function renderQuiz() {
    const q = quizData[currentQ];
    document.getElementById('quiz-progress-text').textContent = `Question ${currentQ + 1} of ${quizData.length}`;
    document.getElementById('quiz-progress-bar').style.width = ((currentQ + 1) / quizData.length * 100) + '%';
    document.getElementById('quiz-question').textContent = q.q;

    const optsEl = document.getElementById('quiz-options');
    optsEl.innerHTML = '';
    q.opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.innerHTML = `<span class="opt-letter">${String.fromCharCode(65+i)}</span><span>${opt}</span>`;
      if (userAnswers[currentQ] !== null) {
        if (i === q.ans) btn.classList.add('correct');
        else if (i === userAnswers[currentQ]) btn.classList.add('wrong');
        btn.disabled = true;
      }
      btn.addEventListener('click', () => selectAnswer(i));
      optsEl.appendChild(btn);
    });

    const expEl = document.getElementById('quiz-explanation');
    if (userAnswers[currentQ] !== null) {
      expEl.style.display = 'block';
      expEl.innerHTML = `<span class="exp-icon">${userAnswers[currentQ] === q.ans ? '✅' : '❌'}</span><span>${q.exp}</span>`;
    } else {
      expEl.style.display = 'none';
    }

    document.getElementById('quiz-prev').disabled = currentQ === 0;
    document.getElementById('quiz-next').style.display = currentQ < quizData.length - 1 ? 'inline-flex' : 'none';
    document.getElementById('quiz-submit').style.display = currentQ === quizData.length - 1 && userAnswers[currentQ] !== null ? 'inline-flex' : 'none';
  }

  function selectAnswer(i) {
    if (userAnswers[currentQ] !== null) return;
    userAnswers[currentQ] = i;
    if (i === quizData[currentQ].ans) score++;
    renderQuiz();
    if (currentQ === quizData.length - 1) {
      document.getElementById('quiz-submit').style.display = 'inline-flex';
    }
  }

  function showResults() {
    const pct = Math.round(score / quizData.length * 100);
    let grade, msg, color;
    if (pct >= 90) { grade = 'Excellent! 🏆'; msg = 'Outstanding! You have a deep understanding of environmental issues.'; color = '#52b788'; }
    else if (pct >= 70) { grade = 'Good Job! 🌟'; msg = 'Well done! Review a few areas and you\'ll master this topic.'; color = '#48cae4'; }
    else if (pct >= 50) { grade = 'Keep Going! 📚'; msg = 'You\'re getting there! Re-read the material and try again.'; color = '#c9a84c'; }
    else { grade = 'Try Again! 💪'; msg = 'Don\'t give up! Go back through the content carefully and retry.'; color = '#e76f51'; }

    document.getElementById('quiz-main').style.display = 'none';
    const res = document.getElementById('quiz-results');
    res.style.display = 'block';
    res.innerHTML = `
      <div class="result-circle" style="border-color:${color}">
        <div class="result-num" style="color:${color}">${pct}<span>%</span></div>
        <div class="result-raw">${score} / ${quizData.length}</div>
      </div>
      <h3 class="result-grade" style="color:${color}">${grade}</h3>
      <p class="result-msg">${msg}</p>
      <div class="result-breakdown">
        ${quizData.map((q,i) => `
          <div class="rb-item ${userAnswers[i] === q.ans ? 'rb-correct' : 'rb-wrong'}">
            <span class="rb-icon">${userAnswers[i] === q.ans ? '✓' : '✗'}</span>
            <span class="rb-q">Q${i+1}: ${q.q.substring(0,55)}...</span>
          </div>
        `).join('')}
      </div>
      <button class="quiz-nav-btn" onclick="restartQuiz()">🔄 Try Again</button>
    `;
  }

  function restartQuiz() {
    currentQ = 0; score = 0;
    userAnswers = new Array(quizData.length).fill(null);
    document.getElementById('quiz-results').style.display = 'none';
    document.getElementById('quiz-main').style.display = 'block';
    renderQuiz();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderQuiz();
    document.getElementById('quiz-prev').addEventListener('click', () => { if(currentQ > 0){ currentQ--; renderQuiz(); } });
    document.getElementById('quiz-next').addEventListener('click', () => { if(currentQ < quizData.length-1){ currentQ++; renderQuiz(); } });
    document.getElementById('quiz-submit').addEventListener('click', showResults);
  });

function switchTab(id) {
  document.querySelectorAll('.curr-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.curr-tab-pane').forEach(p => p.classList.remove('active'));
  document.querySelector(`[onclick="switchTab('${id}')"]`).classList.add('active');
  document.getElementById('tab-' + id).classList.add('active');
  observeReveals();
}


// TAB SWITCHER
function switchTab(id) {
  document.querySelectorAll('.curr-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.curr-tab-pane').forEach(p => p.classList.remove('active'));
  const btn = document.querySelector('.curr-tab[onclick="switchTab(\''+id+'\')"]');
  if(btn) btn.classList.add('active');
  const pane = document.getElementById('tab-' + id);
  if(pane) { pane.classList.add('active'); observeReveals(); }
}
// ── PDF EXPORT ────────────────────────────────────────────────────────────────
function exportWorksheetPDF() {
  const name  = document.getElementById('pdf-name').value.trim()  || '___________________';
  const cls   = document.getElementById('pdf-class').value.trim() || '___________________';
  const group = document.getElementById('pdf-group').value.trim() || '___________________';
  const date  = new Date().toLocaleDateString('id-ID', { day:'2-digit', month:'long', year:'numeric' });

  // Collect all textarea answers
  const textareas = document.querySelectorAll('#page-experiment textarea');
  const answers = Array.from(textareas).map(ta => ta.value.trim() || '(no answer)');

  // Collect checked parameters
  const checkboxes = document.querySelectorAll('#page-experiment input[type="checkbox"]');
  const checkedItems = Array.from(checkboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.parentElement.textContent.trim())
    .join(', ') || '(none selected)';

  // Collect data table inputs
  const tableInputs = document.querySelectorAll('#page-experiment table input');
  const tableData = Array.from(tableInputs).map(inp => inp.value.trim() || '—');

  const questions = [
    { stage: 'Stage 1 — Problem Orientation', label: 'Q1. What is the core problem that needs to be solved?' },
    { stage: 'Stage 1 — Problem Orientation', label: 'Q2. What do you already know about water filtration? What do you need to find out?' },
    { stage: 'Stage 2 — Organizing the Learning', label: 'Q3. List the materials you will use (in order from top to bottom):' },
    { stage: 'Stage 2 — Organizing the Learning', label: 'Q4. Hypothesis — I predict that my filter will...' },
    { stage: 'Stage 2 — Organizing the Learning', label: 'Q5. Measurement parameters selected: ' + checkedItems },
    { stage: 'Stage 4 — Developing & Presenting Results', label: 'Q6. Did your water become clearer after filtration?' },
    { stage: 'Stage 4 — Developing & Presenting Results', label: 'Q7. Which material worked best in your filter?' },
    { stage: 'Stage 4 — Developing & Presenting Results', label: 'Q8. Was your hypothesis correct?' },
    { stage: 'Stage 4 — Developing & Presenting Results', label: 'Q9. Could your filter help the village? What are its limitations?' },
    { stage: 'Stage 5 — Reflection & Evaluation', label: 'Q10. Most important thing learned:' },
    { stage: 'Stage 5 — Reflection & Evaluation', label: 'Q11. What would you improve next time?' },
    { stage: 'Stage 5 — Reflection & Evaluation', label: 'Q12. One action you commit to for clean water access:' },
  ];

  // Build data table HTML
  const obsLabels = ['Water Color', 'Odor', 'Clarity (1–5)', 'Sediment'];
  let tableHTML = `<table><thead><tr>
    <th style="width:28%">Observation</th>
    <th>Before Filter</th><th>After Pass 1</th><th>After Pass 2</th>
  </tr></thead><tbody>`;
  for (let r = 0; r < 4; r++) {
    tableHTML += `<tr><td><strong>${obsLabels[r]}</strong></td>`;
    for (let c = 0; c < 3; c++) tableHTML += `<td>${tableData[r * 3 + c] || '—'}</td>`;
    tableHTML += `</tr>`;
  }
  tableHTML += `</tbody></table>`;

  // Build Q&A HTML
  let qaHTML = '';
  let lastStage = '';
  questions.forEach((q, i) => {
    if (q.stage !== lastStage) {
      qaHTML += `<div class="stage-header">${q.stage}</div>`;
      lastStage = q.stage;
    }
    const isCheckbox = i === 4;
    const ans = isCheckbox ? checkedItems : (answers[i > 4 ? i - 1 : i] || '(no answer)');
    qaHTML += `<div class="qa-block">
      <div class="question">${q.label}</div>
      <div class="answer">${ans}</div>
    </div>`;
  });

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Water Filtration Worksheet — ${name}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap');
  * { box-sizing:border-box; margin:0; padding:0; }
  body { font-family:'DM Sans',sans-serif; font-size:11pt; color:#1a1a1a; background:white; }
  .page { padding:24mm 22mm 20mm; max-width:210mm; margin:0 auto; }

  .header { border-bottom:3px solid #2d6a4f; padding-bottom:14px; margin-bottom:18px; display:flex; justify-content:space-between; align-items:flex-end; }
  .header-left h1 { font-family:'Playfair Display',serif; font-size:22pt; color:#1b4332; line-height:1.1; }
  .header-left h1 span { color:#52b788; font-style:italic; }
  .header-left p { font-family:'Space Mono',monospace; font-size:8pt; color:#52b788; letter-spacing:2px; text-transform:uppercase; margin-top:4px; }
  .header-right { text-align:right; font-size:8.5pt; color:#555; line-height:1.8; }

  .info-box { display:grid; grid-template-columns:1fr 1fr 1fr; border:1.5px solid #2d6a4f; border-radius:8px; overflow:hidden; margin-bottom:20px; }
  .info-cell { padding:10px 14px; border-right:1px solid #d8f3dc; }
  .info-cell:last-child { border-right:none; }
  .info-cell .lbl { font-family:'Space Mono',monospace; font-size:7.5pt; color:#40916c; letter-spacing:1.5px; text-transform:uppercase; margin-bottom:3px; }
  .info-cell .val { font-size:11pt; font-weight:600; color:#1b4332; border-bottom:1px solid #b7e4c7; padding-bottom:2px; min-height:20px; }

  .stage-header { background:#2d6a4f; color:white; font-family:'Space Mono',monospace; font-size:8.5pt; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; padding:8px 14px; margin:18px 0 10px; border-radius:6px; }
  .qa-block { margin-bottom:11px; padding:10px 14px; border:1px solid #d8f3dc; border-left:4px solid #52b788; border-radius:0 6px 6px 0; background:#f9fffe; page-break-inside:avoid; }
  .question { font-weight:600; color:#1b4332; font-size:10pt; margin-bottom:5px; }
  .answer { color:#333; font-size:10.5pt; line-height:1.6; white-space:pre-wrap; min-height:18px; }

  .data-section { margin:18px 0 6px; }
  table { width:100%; border-collapse:collapse; margin-top:10px; font-size:10pt; }
  th { background:#2d6a4f; color:white; padding:8px 10px; text-align:left; font-family:'Space Mono',monospace; font-size:8pt; letter-spacing:1px; }
  td { padding:8px 10px; border-bottom:1px solid #d8f3dc; vertical-align:top; }
  tr:nth-child(even) td { background:#f0faf4; }

  .footer { margin-top:28px; padding-top:12px; border-top:2px solid #d8f3dc; display:flex; justify-content:space-between; font-size:8pt; color:#888; font-family:'Space Mono',monospace; }
  .sdg-badge { display:inline-block; background:#d8f3dc; color:#1b4332; font-family:'Space Mono',monospace; font-size:8pt; font-weight:700; padding:4px 10px; border-radius:20px; margin-bottom:16px; }

  @media print {
    body { -webkit-print-color-adjust:exact; print-color-adjust:exact; }
    .page { padding:15mm 18mm; }
  }
</style>
</head>
<body>
<div class="page">
  <div class="header">
    <div class="header-left">
      <p>🧪 Problem-Based Experiment · Science Grade IX</p>
      <h1>Simple Water <span>Filtration</span></h1>
    </div>
    <div class="header-right">
      Environmental Issues · Chapter 6<br>
      IPA SMP/MTs Kelas IX<br>
      Date: ${date}
    </div>
  </div>

  <div class="sdg-badge">🌱 SDG 6 — Clean Water and Sanitation</div>

  <div class="info-box">
    <div class="info-cell"><div class="lbl">Student Name</div><div class="val">${name}</div></div>
    <div class="info-cell"><div class="lbl">Class</div><div class="val">${cls}</div></div>
    <div class="info-cell"><div class="lbl">Group</div><div class="val">${group}</div></div>
  </div>

  ${qaHTML}

  <div class="data-section">
    <div class="stage-header">Stage 3 — Guided Investigation · Observation Data</div>
    ${tableHTML}
  </div>

  <div class="footer">
    <span>Environmental Issues Website · novianajwawahyudin-creator.github.io</span>
    <span>IPSE EDU · Universitas Pendidikan Indonesia</span>
  </div>
</div>
</body>
</html>`;

  // Open in new tab and trigger print dialog (Save as PDF)
  const win = window.open('', '_blank');
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => { win.print(); }, 800);

  // Button feedback
  const btn = document.getElementById('pdf-btn');
  btn.textContent = '✓ PDF Ready!';
  btn.style.background = '#52b788';
  setTimeout(() => {
    btn.textContent = '⬇ DOWNLOAD PDF';
    btn.style.background = 'linear-gradient(135deg, var(--green-mid), var(--green-bright))';
  }, 3000);
}

// ══════════════════════════════════════════════════════════════════
// MATCHING QUIZ
// ══════════════════════════════════════════════════════════════════
const matchingData = [
  {
    title: "Match the Environmental Issue to its SDG",
    instructions: "Drag or click each item on the LEFT, then click the matching item on the RIGHT.",
    pairs: [
      { left: "💧 Water contamination affecting health", right: "SDG 6 — Clean Water & Sanitation" },
      { left: "🌡️ Rising global temperatures from emissions", right: "SDG 13 — Climate Action" },
      { left: "⚡ Indonesia's fossil fuel dependency", right: "SDG 7 — Affordable & Clean Energy" },
      { left: "🍚 23–48 million tons of food wasted/year", right: "SDG 2 — Zero Hunger" },
      { left: "📚 Science education for sustainability", right: "SDG 4 — Quality Education" },
    ]
  },
  {
    title: "Match the Term to its Definition",
    instructions: "Click a term on the LEFT, then click its definition on the RIGHT.",
    pairs: [
      { left: "🌿 Upcycling", right: "Transforming old materials into new, valuable items" },
      { left: "🌍 Carbon Footprint", right: "Total greenhouse gas emissions caused by an individual or activity" },
      { left: "🌱 Geothermal Energy", right: "Energy harnessed from heat inside the Earth" },
      { left: "🦠 E. coli Contamination", right: "Bacterial pollution found in 40% of Indonesian groundwater" },
      { left: "🏭 Greenhouse Effect", right: "Trapping of heat in the atmosphere by CO₂ and other gases" },
    ]
  },
  {
    title: "Match the Cause to its Environmental Effect",
    instructions: "Click a CAUSE on the left, then click the matching EFFECT on the right.",
    pairs: [
      { left: "🚗 Burning fossil fuels", right: "Increased CO₂ → global warming" },
      { left: "🗑️ Open waste dumping", right: "Soil & groundwater contamination" },
      { left: "👗 Fast fashion overproduction", right: "Massive textile waste in landfills" },
      { left: "🌾 Deforestation for agriculture", right: "Loss of biodiversity & carbon sinks" },
      { left: "🍔 Industrial livestock farming", right: "14.5% of global greenhouse gas emissions" },
    ]
  }
];

let matchState = {
  currentSet: 0,
  selectedLeft: null,
  matched: [],
  attempts: 0,
  score: 0,
  totalSets: matchingData.length,
  setScores: []
};

function initMatching() {
  matchState = {
    currentSet: 0,
    selectedLeft: null,
    matched: [],
    attempts: 0,
    score: 0,
    totalSets: matchingData.length,
    setScores: []
  };
  renderMatchingSet();
}

function renderMatchingSet() {
  const container = document.getElementById('matching-container');
  if (!container) return;
  
  const data = matchingData[matchState.currentSet];
  const shuffledRight = [...data.pairs].sort(() => Math.random() - 0.5);
  
  matchState.selectedLeft = null;
  matchState.matched = [];
  matchState.attempts = 0;

  container.innerHTML = `
    <div style="margin-bottom:20px;">
      <div style="font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;color:var(--sky);text-transform:uppercase;margin-bottom:6px;">
        Set ${matchState.currentSet + 1} of ${matchState.totalSets}
      </div>
      <h3 style="font-family:'Playfair Display',serif;font-size:1.3rem;font-weight:700;color:white;margin-bottom:6px;">${data.title}</h3>
      <p style="color:rgba(255,255,255,0.6);font-size:0.9rem;">${data.instructions}</p>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;" id="matching-grid">
      <div id="left-col" style="display:flex;flex-direction:column;gap:10px;"></div>
      <div id="right-col" style="display:flex;flex-direction:column;gap:10px;"></div>
    </div>
    <div id="match-feedback" style="margin-top:16px;min-height:36px;"></div>
    <div id="match-progress" style="margin-top:12px;font-family:'Space Mono',monospace;font-size:11px;color:rgba(255,255,255,0.5);"></div>
  `;

  const leftCol = document.getElementById('left-col');
  const rightCol = document.getElementById('right-col');

  data.pairs.forEach((pair, i) => {
    const leftBtn = document.createElement('button');
    leftBtn.className = 'match-btn match-left';
    leftBtn.dataset.index = i;
    leftBtn.textContent = pair.left;
    leftBtn.onclick = () => selectLeft(i, leftBtn);
    leftCol.appendChild(leftBtn);
  });

  shuffledRight.forEach((pair, i) => {
    const rightBtn = document.createElement('button');
    rightBtn.className = 'match-btn match-right';
    rightBtn.dataset.text = pair.right;
    rightBtn.textContent = pair.right;
    rightBtn.onclick = () => selectRight(pair.right, rightBtn);
    rightCol.appendChild(rightBtn);
  });

  updateMatchProgress();
}

function selectLeft(index, btn) {
  // Deselect previous
  document.querySelectorAll('.match-left').forEach(b => b.classList.remove('match-selected'));
  if (matchState.matched.includes(index)) return;
  matchState.selectedLeft = index;
  btn.classList.add('match-selected');
}

function selectRight(rightText, btn) {
  if (matchState.selectedLeft === null) {
    showMatchFeedback('👆 Please select an item on the LEFT first!', 'warning');
    return;
  }
  if (btn.classList.contains('match-correct')) return;

  const data = matchingData[matchState.currentSet];
  const correctRight = data.pairs[matchState.selectedLeft].right;
  matchState.attempts++;

  if (rightText === correctRight) {
    // Correct!
    matchState.score++;
    matchState.matched.push(matchState.selectedLeft);
    
    // Mark both buttons
    const leftBtns = document.querySelectorAll('.match-left');
    leftBtns[matchState.selectedLeft].classList.add('match-correct');
    leftBtns[matchState.selectedLeft].classList.remove('match-selected');
    btn.classList.add('match-correct');
    
    matchState.selectedLeft = null;
    showMatchFeedback('✅ Correct! Great match!', 'correct');

    // Check if all matched
    if (matchState.matched.length === data.pairs.length) {
      setTimeout(() => finishMatchSet(), 800);
    }
  } else {
    // Wrong
    btn.classList.add('match-wrong');
    setTimeout(() => btn.classList.remove('match-wrong'), 700);
    showMatchFeedback('❌ Not quite — try a different match!', 'wrong');
  }
  updateMatchProgress();
}

function showMatchFeedback(msg, type) {
  const el = document.getElementById('match-feedback');
  if (!el) return;
  const colors = { correct: '#52b788', wrong: '#e76f51', warning: '#f4e1a0' };
  el.innerHTML = `<div style="background:rgba(255,255,255,0.08);border-left:4px solid ${colors[type]||'#888'};border-radius:0 8px 8px 0;padding:10px 16px;color:white;font-size:0.92rem;">${msg}</div>`;
}

function updateMatchProgress() {
  const el = document.getElementById('match-progress');
  if (!el) return;
  const data = matchingData[matchState.currentSet];
  el.textContent = `Matched: ${matchState.matched.length} / ${data.pairs.length}`;
}

function finishMatchSet() {
  const data = matchingData[matchState.currentSet];
  const acc = Math.round((matchState.score / data.pairs.length) * 100);
  matchState.setScores.push({ title: data.title, score: matchState.score, total: data.pairs.length, acc });

  const container = document.getElementById('matching-container');
  const isLast = matchState.currentSet >= matchState.totalSets - 1;

  container.innerHTML += `
    <div style="margin-top:20px;background:rgba(82,183,136,0.12);border:1px solid rgba(82,183,136,0.3);border-radius:12px;padding:20px;text-align:center;">
      <div style="font-size:2rem;margin-bottom:8px;">${acc >= 80 ? '🏆' : acc >= 60 ? '🌟' : '📚'}</div>
      <div style="font-family:'Playfair Display',serif;font-size:1.2rem;color:var(--green-bright);font-weight:700;margin-bottom:6px;">
        Set Complete! ${matchState.score}/${data.pairs.length} correct
      </div>
      <div style="color:rgba(255,255,255,0.6);font-size:0.9rem;margin-bottom:16px;">Accuracy: ${acc}%</div>
      ${isLast 
        ? `<button onclick="showMatchResults()" style="background:var(--green-bright);color:var(--green-deep);border:none;border-radius:8px;padding:12px 28px;font-family:'Space Mono',monospace;font-weight:700;font-size:0.9rem;cursor:pointer;letter-spacing:1px;">🎯 See Final Results</button>`
        : `<button onclick="nextMatchSet()" style="background:var(--green-bright);color:var(--green-deep);border:none;border-radius:8px;padding:12px 28px;font-family:'Space Mono',monospace;font-weight:700;font-size:0.9rem;cursor:pointer;letter-spacing:1px;">Next Set →</button>`
      }
    </div>
  `;
}

function nextMatchSet() {
  matchState.currentSet++;
  matchState.score = 0;
  renderMatchingSet();
}

function showMatchResults() {
  const container = document.getElementById('matching-container');
  const totalScore = matchState.setScores.reduce((a, s) => a + s.score, 0);
  const totalPossible = matchState.setScores.reduce((a, s) => a + s.total, 0);
  const pct = Math.round((totalScore / totalPossible) * 100);

  container.innerHTML = `
    <div style="text-align:center;padding:20px 0;">
      <div style="font-size:3rem;margin-bottom:12px;">${pct >= 80 ? '🏆' : pct >= 60 ? '🌟' : '📚'}</div>
      <div style="font-family:'Playfair Display',serif;font-size:1.8rem;color:var(--green-bright);font-weight:700;margin-bottom:6px;">
        ${totalScore} / ${totalPossible}
      </div>
      <div style="font-size:1.1rem;color:white;margin-bottom:20px;">Overall Accuracy: ${pct}%</div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:24px;text-align:left;">
        ${matchState.setScores.map(s => `
          <div style="background:rgba(255,255,255,0.07);border-radius:8px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;">
            <span style="color:rgba(255,255,255,0.75);font-size:0.88rem;">${s.title}</span>
            <span style="color:var(--green-bright);font-family:'Space Mono',monospace;font-size:0.9rem;font-weight:700;">${s.score}/${s.total}</span>
          </div>
        `).join('')}
      </div>
      <button onclick="initMatching()" style="background:var(--green-bright);color:var(--green-deep);border:none;border-radius:8px;padding:12px 28px;font-family:'Space Mono',monospace;font-weight:700;font-size:0.9rem;cursor:pointer;letter-spacing:1px;">🔄 Try Again</button>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('matching-container')) initMatching();
});

import './style.css';

document.querySelector('#app').innerHTML = `
  <div class="app-shell">

    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">Z</div>
        <div>
          <h1>ZAREG</h1>
          <span>INTELLIGENT TRADING</span>
        </div>
      </div>

      <div class="nav-label">MAIN MENU</div>

      <nav>
        <button class="nav-item active">◈ Dashboard</button>
        <button class="nav-item">⌁ Auto Scanner</button>
        <button class="nav-item">◉ Manual Analysis</button>
        <button class="nav-item">◷ Trade History</button>
        <button class="nav-item">◈ Capital Manager</button>
        <button class="nav-item">♧ Smart Alerts</button>
      </nav>

      <div class="sidebar-bottom">
        <button class="nav-item">⚙ Settings</button>
        <div class="system-status">
          <span class="status-dot"></span>
          <span>Technical Engine</span>
          <strong>READY</strong>
        </div>
      </div>
    </aside>

    <main class="main-content">

      <header class="topbar">
        <div>
          <div class="eyebrow">WELCOME TO</div>
          <h2>Trading Intelligence Center</h2>
        </div>

        <div class="top-actions">
          <span class="ai-status">AI <b>OFFLINE</b></span>
          <button class="language-btn">EN ▾</button>
        </div>
      </header>

      <section class="welcome">
        <div>
          <span class="eyebrow">ZAREG INTELLIGENCE SYSTEM</span>
          <h2>See the Market.<br/><em>Understand the Move.</em></h2>
          <p>Advanced multi-market technical analysis.</p>
        </div>
        <div class="welcome-symbol">Z</div>
      </section>

      <section class="section-heading">
        <div>
          <span class="eyebrow">CONTROL CENTER</span>
          <h2>Analysis Workspace</h2>
        </div>
        <span class="live-label">● SYSTEM READY</span>
      </section>

      <section class="action-grid">
        <article class="action-card scanner-card">
          <div class="card-icon">⌁</div>
          <span class="eyebrow">AUTOMATIC MODE</span>
          <h3>Auto Scanner</h3>
          <p>Scan available markets and rank potential opportunities.</p>
          <button class="primary-btn" id="scanner-btn">START SCANNER ↗</button>
        </article>

        <article class="action-card manual-card">
          <div class="card-icon">◉</div>
          <span class="eyebrow">MANUAL MODE</span>
          <h3>Manual Analysis</h3>
          <p>Upload a chart screenshot for technical analysis.</p>
          <button class="secondary-btn" id="manual-btn">OPEN ANALYSIS ↗</button>
        </article>
      </section>

      <section class="section-heading">
        <div>
          <span class="eyebrow">MARKET INTELLIGENCE</span>
          <h2>Market Overview</h2>
        </div>
        <span class="muted">Waiting for data connection</span>
      </section>

      <section class="market-grid">
        <div class="market-card">
          <span>FOREX</span>
          <strong>—</strong>
          <small>Data unavailable</small>
        </div>
        <div class="market-card">
          <span>CRYPTO</span>
          <strong>—</strong>
          <small>Data unavailable</small>
        </div>
        <div class="market-card">
          <span>STOCKS</span>
          <strong>—</strong>
          <small>Data unavailable</small>
        </div>
        <div class="market-card">
          <span>GOLD</span>
          <strong>—</strong>
          <small>Data unavailable</small>
        </div>
        <div class="market-card">
          <span>INDICES</span>
          <strong>—</strong>
          <small>Data unavailable</small>
        </div>
      </section>

      <section class="section-heading">
        <div>
          <span class="eyebrow">SIGNAL MONITOR</span>
          <h2>Analysis Status</h2>
        </div>
      </section>

      <section class="signal-panel">
        <div class="signal-main">
          <span class="eyebrow">CURRENT SIGNAL</span>
          <strong>WAIT</strong>
          <p>No verified market data available yet.</p>
        </div>
        <div class="signal-details">
          <div><span>Asset</span><b>—</b></div>
          <div><span>Agreement</span><b>—</b></div>
          <div><span>Duration</span><b>—</b></div>
          <div><span>Reference price</span><b>—</b></div>
        </div>
      </section>

      <footer>
        ZAREG © 2026 · SMART ANALYSIS PLATFORM
        <span>Analysis only · No automatic real trades</span>
      </footer>

    </main>
  </div>
`;

document.querySelector('#scanner-btn').addEventListener('click', () => {
  alert('Scanner will be activated after market data integration.');
});

document.querySelector('#manual-btn').addEventListener('click', () => {
  alert('Manual analysis will be activated after the analysis engine integration.');
});

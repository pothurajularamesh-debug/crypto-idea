import "./style.css";

const $ = (s) => document.querySelector(s);
const money = (n) => "₹" + Number(n).toLocaleString("en-IN", {maximumFractionDigits: 2});
const initial = { balance: 10000, trades: [], watchlist: ["BTC/USDT","ETH/USDT","RELIANCE","TCS"], premiumDemo: false };
let state = load();

function load() {
  try { return {...initial, ...JSON.parse(localStorage.getItem("ci-state") || "{}")}; }
  catch { return {...initial}; }
}
function save() { localStorage.setItem("ci-state", JSON.stringify(state)); }
function nav(active) {
  return `<nav class="tabs">
    ${["Home","Signals","Practice","Premium","Learn"].map(x=>`<button class="tab ${active===x?"active":""}" data-tab="${x}">${x}</button>`).join("")}
  </nav>`;
}
function shell(content, active="Home") {
  $("#app").innerHTML = `<div class="wrap">
    <header><div class="brand"><div class="mark">↗</div><div><b>CRYPTO IDEA</b><small>LEARN · PRACTICE · IMPROVE</small></div></div><span class="demo-pill">PAPER MODE</span></header>
    ${content}${nav(active)}
    <footer>Educational demo only · No live trading · No profit guarantees</footer>
  </div>`;
  document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>render(b.dataset.tab));
}
function card(title, body, extra="") { return `<section class="card ${extra}"><h2>${title}</h2>${body}</section>`; }
function render(page="Home") {
  if (page==="Home") {
    shell(`<section class="hero"><div><span class="eyebrow">YOUR LEARNING DASHBOARD</span><h1>Trade smarter.<br><em>Practice safely.</em></h1><p>Explore educational market setups and learn with virtual funds.</p><button class="primary" id="startPractice">Start paper trading</button></div><div class="hero-art">↗</div></section>
      <div class="stats">
        <div class="stat"><small>VIRTUAL BALANCE</small><b>${money(state.balance)}</b></div>
        <div class="stat"><small>PRACTICE TRADES</small><b>${state.trades.length}</b></div>
        <div class="stat"><small>MEMBERSHIP</small><b>${state.premiumDemo?"Demo Premium":"Basic"}</b></div>
      </div>
      ${card("Explore Crypto Idea", `<div class="feature-grid"><button data-go="Signals"><strong>◈ Signals</strong><small>Sample setups</small></button><button data-go="Practice"><strong>▤ Paper trading</strong><small>Virtual portfolio</small></button><button data-go="Premium"><strong>♛ Premium</strong><small>₹199 / month</small></button><button data-go="Learn"><strong>⌘ Learn</strong><small>Trading basics</small></button></div>`)}
      ${card("Important", `<p class="muted">This starter app uses sample educational content. It does not connect to live prices, execute orders, or collect subscription payments.</p>`)}`);
    $("#startPractice").onclick=()=>render("Practice");
    document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>render(b.dataset.go));
  } else if (page==="Signals") {
    shell(`<div class="page-head"><span class="eyebrow">LEARNING LAB</span><h1>Signal examples</h1><p>Illustrative examples only — not current market signals.</p></div>
      <div class="signal-list">
        ${signalCard("BTC/USDT","LONG","15 min","Trend-following example")}
        ${signalCard("ETH/USDT","SHORT","1 hour","Resistance-rejection lesson")}
        ${signalCard("RELIANCE","LONG","1 day","Support-zone lesson")}
      </div>`, page);
    document.querySelectorAll("[data-explain]").forEach(b=>b.onclick=()=>alert("Learning note: identify trend, support/resistance and invalidation before evaluating a setup. This is not a live recommendation."));
  } else if (page==="Practice") {
    shell(`${`<div class="page-head"><span class="eyebrow">SIMULATOR</span><h1>Paper trading</h1><p>Use virtual funds to understand position sizing and trade journaling.</p></div>`}
      ${card("Virtual portfolio", `<div class="balance">${money(state.balance)}</div><small class="muted">Starting virtual balance: ₹10,000</small><div class="form-grid"><label>Asset<select id="asset"><option>BTC/USDT</option><option>ETH/USDT</option><option>SOL/USDT</option><option>RELIANCE</option><option>TCS</option><option>INFY</option></select></label><label>Direction<select id="direction"><option>LONG</option><option>SHORT</option></select></label><label>Virtual amount (₹)<input id="amount" type="number" min="100" max="${state.balance}" step="100" value="500"></label></div><button class="primary full" id="openTrade">Record practice trade</button><button class="secondary full" id="reset">Reset virtual balance</button>`)}
      ${card("Practice journal", state.trades.length ? `<div class="journal">${state.trades.slice().reverse().map(t=>`<div class="journal-row"><div><b>${esc(t.asset)} · ${esc(t.direction)}</b><small>${new Date(t.date).toLocaleString()}</small></div><strong>${money(t.amount)}</strong></div>`).join("")}</div>` : `<p class="muted">No practice trades yet. Your entries will appear here.</p>`)}`, page);
    $("#openTrade").onclick=()=>{
      const amount=Number($("#amount").value);
      if (!Number.isFinite(amount)||amount<100||amount>state.balance) return alert("Enter an amount between ₹100 and your available virtual balance.");
      state.balance-=amount;
      state.trades.push({asset:$("#asset").value,direction:$("#direction").value,amount,date:Date.now()});
      save(); render("Practice");
    };
    $("#reset").onclick=()=>{if(confirm("Reset the demo portfolio to ₹10,000 and clear the journal?")){state.balance=10000;state.trades=[];save();render("Practice");}};
  } else if (page==="Premium") {
    shell(`<div class="page-head"><span class="eyebrow">MEMBERSHIP</span><h1>Premium learning</h1><p>More learning tools, still paper trading only.</p></div>
      <section class="price-card"><span class="crown">♛</span><h2>Premium</h2><div class="price">₹199 <small>/ month</small></div><p class="muted">Proposed subscription price</p><ul><li>Expanded educational signal examples</li><li>Crypto and Indian-stock watchlists</li><li>Risk/reward learning calculator</li><li>Paper-trading journal</li><li>Advanced chart lessons</li></ul><button class="primary full" id="activate">Preview Premium access</button><small class="muted">Demo only. No payment is taken and no paid subscription is created.</small></section>
      ${card("Payment status", `<p>${state.premiumDemo?'<span class="success">Premium demo preview enabled</span>':'No active paid subscription'}</p><p class="muted">A secure server, payment provider, subscription verification and applicable compliance review are required before accepting payments.</p>`)}`, page);
    $("#activate").onclick=()=>{state.premiumDemo=true;save();render("Premium");};
  } else {
    shell(`<div class="page-head"><span class="eyebrow">BEGINNER GUIDE</span><h1>Learn the basics</h1><p>Build understanding before evaluating any market setup.</p></div>
      ${card("1. Market trend", "<p class='muted'>Learn the difference between uptrends, downtrends and sideways markets. A trend is context, not a guarantee.</p>")}
      ${card("2. Support and resistance", "<p class='muted'>Study areas where price has previously paused or changed direction. These are zones, not exact predictions.</p>")}
      ${card("3. Risk and reward", "<p class='muted'>Understand how a planned exit, possible loss and potential reward relate. Never assume a target will be reached.</p>")}
      ${card("4. Trading journal", "<p class='muted'>Record the reason for a practice trade and review what you learned, not just whether it won or lost.</p>")}`, page);
  }
}
function signalCard(asset, dir, tf, note) {
  return `<section class="card signal"><div><b>${asset}</b><small>${tf} · SAMPLE LESSON</small></div><span class="tag ${dir==="LONG"?"green":"red"}">${dir}</span><p>${note}</p><button class="text-btn" data-explain>Read learning note →</button></section>`;
}
function esc(s) { return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
render();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("/sw.js").catch(()=>{});

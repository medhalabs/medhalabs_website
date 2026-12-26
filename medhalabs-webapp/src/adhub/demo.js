// The clickable AdMedha demo, copied from Medha-AdHub/docs/showcase/iswot-adhub-demo.html.
// Every brand, campaign and number in it is invented, so its "sample data" label must stay.
import "./demo.css";

const SHELL = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="amd-i-layout-dashboard" viewBox="0 0 24 24"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></symbol>
  <symbol id="amd-i-store" viewBox="0 0 24 24"><path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"/><path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"/><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"/></symbol>
  <symbol id="amd-i-megaphone" viewBox="0 0 24 24"><path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"/><path d="M8 6v8"/></symbol>
  <symbol id="amd-i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></symbol>
  <symbol id="amd-i-chart-column" viewBox="0 0 24 24"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></symbol>
  <symbol id="amd-i-sparkles" viewBox="0 0 24 24"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></symbol>
  <symbol id="amd-i-plug" viewBox="0 0 24 24"><path d="M12 22v-5"/><path d="M15 8V2"/><path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z"/><path d="M9 8V2"/></symbol>
  <symbol id="amd-i-credit-card" viewBox="0 0 24 24"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></symbol>
  <symbol id="amd-i-settings" viewBox="0 0 24 24"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></symbol>
  <symbol id="amd-i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></symbol>
  <symbol id="amd-i-share-2" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></symbol>
  <symbol id="amd-i-music-2" viewBox="0 0 24 24"><circle cx="8" cy="18" r="4"/><path d="M12 18V2l7 4"/></symbol>
  <symbol id="amd-i-users" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></symbol>
  <symbol id="amd-i-circle-play" viewBox="0 0 24 24"><path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"/><circle cx="12" cy="12" r="10"/></symbol>
  <symbol id="amd-i-message-circle" viewBox="0 0 24 24"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></symbol>
  <symbol id="amd-i-ghost" viewBox="0 0 24 24"><path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/></symbol>
  <symbol id="amd-i-x" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol>
  <symbol id="amd-i-pin" viewBox="0 0 24 24"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></symbol>
  <symbol id="amd-i-messages-square" viewBox="0 0 24 24"><path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"/></symbol>
  <symbol id="amd-i-indian-rupee" viewBox="0 0 24 24"><path d="M6 3h12"/><path d="M6 8h12"/><path d="m6 13 8.5 8"/><path d="M6 13h3"/><path d="M9 13c6.667 0 6.667-10 0-10"/></symbol>
  <symbol id="amd-i-trending-up" viewBox="0 0 24 24"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></symbol>
  <symbol id="amd-i-eye" viewBox="0 0 24 24"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></symbol>
  <symbol id="amd-i-mouse-pointer" viewBox="0 0 24 24"><path d="M12.586 12.586 19 19"/><path d="M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z"/></symbol>
  <symbol id="amd-i-coins" viewBox="0 0 24 24"><path d="M13.744 17.736a6 6 0 1 1-7.48-7.48"/><path d="M15 6h1v4"/><path d="m6.134 14.768.866-.5 2 3.464"/><circle cx="16" cy="8" r="6"/></symbol>
  <symbol id="amd-i-arrow-left" viewBox="0 0 24 24"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></symbol>
  <symbol id="amd-art" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="#b45309"/><circle cx="200" cy="200" r="150" fill="#d97706"/>
    <g fill="none" stroke="#fef3c7" stroke-width="7" stroke-linecap="round"><path d="M170 146c-12-12 12-20 0-34"/><path d="M200 146c-12-12 12-20 0-34"/><path d="M230 146c-12-12 12-20 0-34"/></g>
    <path d="M138 166h124l-16 116a14 14 0 0 1-14 12h-64a14 14 0 0 1-14-12z" fill="#7c2d12"/><ellipse cx="200" cy="166" rx="62" ry="13" fill="#fde68a"/>
    <path d="M143 202h114l-3 20H146z" fill="#9a3412"/>
  </symbol>
</svg>

<div class="app">
  <div class="side">
    <div class="brand"><span class="mark">M</span>AdMedha</div>
    <nav class="nav" aria-label="Demo screens"></nav>
  </div>
  <div class="main">
    <div class="bar">
      <strong>iSwot AdHub</strong>
      <!-- Keep this label: the workspace and every number in it are examples, not customer results. -->
      <span class="tag">Demo workspace, sample data</span>
    </div>
    <div class="view"></div>
  </div>
</div>

<dialog aria-labelledby="amd-dlg"></dialog>`;

/** Draws the demo inside `root` and returns a function that removes it. */
export function mountDemo(root) {
  root.innerHTML = SHELL;
  const listening = new AbortController();
  var app = root.querySelector('.app'), nav = root.querySelector('.nav');
  var view = root.querySelector('.view'), dialog = root.querySelector('dialog');

  var ic = function (name, color) {
    return '<svg class="ic" aria-hidden="true"' + (color ? ' style="color:' + color + '"' : '') + '><use href="#amd-i-' + name + '"/></svg>';
  };
  var art = function (ratio) {
    return '<svg class="art" style="aspect-ratio:' + ratio + '" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sample ad picture of a cup of chai"><use href="#amd-art"/></svg>';
  };
  var num = function (n) { return n.toLocaleString('en-IN'); };
  var inr = function (n) { return '₹' + num(n); };
  var pct = function (part, whole) { return (part / whole * 100).toFixed(2) + '%'; };

  // ---------- Sample data. Totals are worked out from these rows. ----------
  var P = {
    facebook: { name: 'Facebook / Instagram', icon: 'share-2', color: '#3b82f6' },
    whatsapp: { name: 'WhatsApp Ads', icon: 'message-circle', color: '#4ade80' },
    google: { name: 'Google Ads', icon: 'globe', color: '#60a5fa' },
    youtube: { name: 'YouTube Ads', icon: 'circle-play', color: '#f87171' }
  };
  var campaigns = [
    { name: 'Winter Chai Launch', status: 'active', desc: 'Masala and ginger chai for the cold months', brand: 'Sample Tea Co.', product: 'Masala chai, 250 g', audience: 'Tea lovers in metros',
      split: { facebook: 30000, whatsapp: 25000, google: 20000, youtube: 0 }, spend: { facebook: 22000, whatsapp: 18000, google: 18000 },
      ads: [
        { title: 'Ginger chai sampler', text: 'Six blends, one box. Free delivery this week.', status: 'draft', image: true },
        { title: 'Masala chai, 250 g', text: 'Slow-roasted spices, ready in two minutes.', status: 'active', image: true },
        { title: 'Brewed in two minutes', text: 'A short video on making the perfect cup.', status: 'paused', video: true }
      ] },
    { name: 'New Year Fitness Offer', status: 'active', desc: 'First class free for new members', brand: 'Sample Fitness Studio', product: 'Monthly membership', audience: 'New members nearby',
      split: { facebook: 20000, whatsapp: 0, google: 25000, youtube: 15000 }, spend: { google: 18000, facebook: 12000, youtube: 9000 },
      ads: [
        { title: 'First class free', text: 'Try any class before you join.', status: 'active' },
        { title: '30-second studio tour', text: 'See the space before you visit.', status: 'active', video: true }
      ] },
    { name: 'Gift Box Retargeting', status: 'paused', imported: true, budget: 10000, desc: 'Brings back people who viewed the gift box', brand: 'Sample Tea Co.', product: 'Chai gift box', audience: 'Tea lovers in metros',
      spend: { facebook: 8000 },
      ads: [
        { title: 'Chai gift box', text: 'Wrapped and ready to send.', status: 'paused' },
        { title: 'Gift box, two days left', text: 'Order now for delivery in time.', status: 'rejected' }
      ] },
    { name: 'Republic Day Sale', status: 'draft', desc: 'Planned for January', brand: 'Sample Tea Co.', product: 'Masala chai, 250 g', audience: 'Tea lovers in metros',
      split: { facebook: 12500, whatsapp: 12500, google: 0, youtube: 0 }, spend: {}, ads: [] }
  ];
  campaigns.forEach(function (c) {
    if (!c.split) return;
    c.on = {};
    Object.keys(P).forEach(function (p) { c.on[p] = c.split[p] > 0; });
  });
  var totals = { spend: 105000, revenue: 147000, impressions: 700000, clicks: 10850, conversions: 435 };
  var roi = Math.round((totals.revenue - totals.spend) / totals.spend * 100) + '%';

  var asks = [
    { q: 'How did my ads do in the last 7 days?', looked: 'metrics',
      a: '<p>Your ads spent <strong>24,500.00</strong> and brought in <strong>102 conversions</strong>, about 240.20 each. They were shown 1,63,000 times and got 2,540 clicks, a click-through rate of 1.6%.</p>' },
    { q: 'Which platform has the lowest cost per click this month?', looked: 'metrics',
      a: '<p><strong>WhatsApp</strong>, at 6.00 a click. Google is the highest at 18.00.</p>' +
        table(['Platform', 'Spend', 'Clicks', 'Cost per click'], [['WhatsApp', '18,000.00', '3,000', '6.00'], ['Facebook / Instagram', '42,000.00', '5,250', '8.00'], ['YouTube', '9,000.00', '600', '15.00'], ['Google', '36,000.00', '2,000', '18.00']]) },
    { q: 'Which campaigns spent the most this month?', looked: 'metrics, campaigns',
      a: '<p><strong>Winter Chai Launch</strong> spent the most: 58,000.00, or 55.2% of the total.</p>' +
        table(['Campaign', 'Spend', 'Conversions', 'Cost per conversion'], [['Winter Chai Launch', '58,000.00', '275', '210.91'], ['New Year Fitness Offer', '39,000.00', '120', '325.00'], ['Gift Box Retargeting', '8,000.00', '40', '200.00']]) },
    { q: 'Are any of my ads rejected, and why?', looked: 'ads',
      a: '<p>Yes, one. <strong>Gift box, two days left</strong> was rejected on Facebook / Instagram. The reason given: the ad promises a deadline that the landing page doesn\'t mention.</p>' }
  ];

  var plans = [
    { name: 'Free', INR: 0, USD: 0, credits: 100, rows: ['1 seat', '1 ad account per platform', '3 ad platforms', 'Up to ₹50,000 ad spend a month'] },
    { name: 'Starter', INR: 1999, USD: 29, credits: 1500, rows: ['2 seats', '1 ad account per platform', 'All ad platforms', 'Up to ₹5 lakh ad spend a month'] },
    { name: 'Growth', INR: 5999, USD: 79, credits: 5000, rows: ['5 seats', '3 ad accounts per platform', 'All ad platforms', 'Up to ₹25 lakh ad spend a month'] },
    { name: 'Agency', INR: 14999, USD: 199, credits: 15000, rows: ['Unlimited seats', '5 ad accounts per platform', 'All ad platforms', 'Up to ₹1 crore ad spend a month'] },
    { name: 'Enterprise', INR: 49999, USD: 599, credits: 50000, from: true, rows: ['Unlimited seats', '25 ad accounts per platform', 'All ad platforms', 'No ad spend limit'] }
  ];

  // ---------- State ----------
  var state = { view: 'dashboard', campaign: 0, asked: [], message: '', interval: 'month', currency: 'INR' };

  // ---------- Pieces ----------
  function table(head, rows) {
    return '<div class="scroll"><table><thead><tr>' + head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function head(title, sub) { return '<div><h3 tabindex="-1">' + title + '</h3><p class="muted">' + sub + '</p></div>'; }
  function tile(label, value, icon) { return '<div class="panel pad tile"><p>' + label + (icon ? ic(icon) : '') + '</p><p>' + value + '</p></div>'; }
  function pill(status) {
    var cls = { active: 'active', 'pending approval': 'pending', rejected: 'rejected', Imported: 'imported' }[status] || '';
    return '<span class="pill ' + cls + '">' + status + '</span>';
  }
  function bars(rows) {
    var max = Math.max.apply(null, rows.map(function (r) { return r.value; }));
    return '<ul class="bars">' + rows.map(function (r) {
      return '<li><span>' + r.label + '</span><span class="track"><span class="fill" style="width:' + (r.value / max * 100) + '%"></span></span><b>' + r.text + '</b></li>';
    }).join('') + '</ul>';
  }
  function budget(c) {
    return c.split ? Object.keys(P).reduce(function (sum, p) { return sum + (c.on[p] ? c.split[p] : 0); }, 0) : c.budget;
  }
  function spent(c) { return Object.keys(c.spend).reduce(function (sum, p) { return sum + c.spend[p]; }, 0); }
  function note() { return '<div role="status">' + (state.message ? '<p class="note">' + state.message + '</p>' : '') + '</div>'; }

  function adRow(ad, ci, ai) {
    var act = { draft: ['publish', 'Publish', 'alt'], 'pending approval': ['approve', 'Approve &amp; launch', ''], active: ['pause', 'Pause', 'alt'], paused: ['resume', 'Resume', 'alt'] }[ad.status];
    return '<li class="ad"><div class="thumb">' + (ad.image ? art('1') : ic(ad.video ? 'circle-play' : 'target')) + '</div><div><p>' + ad.title + '</p><p class="muted small">' + ad.text + '</p><div class="pills">' + pill(ad.status) + '</div></div>' +
      (act ? '<div class="act"><button class="btn ' + act[2] + '" data-do="' + act[0] + '" data-c="' + ci + '" data-a="' + ai + '" aria-label="' + act[1] + ': ' + ad.title + '">' + act[1] + '</button></div>' : '') + '</li>';
  }

  // ---------- Screens ----------
  var screens = {
    dashboard: { label: 'Dashboard', icon: 'layout-dashboard', draw: function () {
      return head('Dashboard', 'Overview of your ad performance this month') +
        '<div class="grid c5">' + tile('Total spend', inr(totals.spend), 'indian-rupee') + tile('ROI', roi, 'trending-up') + tile('Impressions', num(totals.impressions), 'eye') + tile('Clicks', num(totals.clicks), 'mouse-pointer') +
        tile('Active campaigns', campaigns.filter(function (c) { return c.status === 'active'; }).length, 'megaphone') + '</div>' +
        '<div class="panel"><h4>Recent campaigns</h4><div class="rows">' + campaigns.map(function (c, i) {
          return '<button class="link" data-open="' + i + '"><span>' + c.name + '<br><span class="muted small">Budget: ' + inr(budget(c)) + '</span></span>' + pill(c.status) + '</button>';
        }).join('') + '</div></div>';
    } },
    brands: { label: 'Brands', icon: 'store', draw: function () {
      var brand = function (name, colors, tone, products, audiences) {
        var list = function (title, items) {
          return '<div><p class="muted small">' + title + '</p><ul>' + items.map(function (x) { return '<li style="margin-top:6px">' + x[0] + '<br><span class="muted small">' + x[1] + '</span></li>'; }).join('') + '</ul></div>';
        };
        return '<div class="panel pad grid" style="align-content:start"><div><h4>' + colors.map(function (c) { return '<span class="dot" style="background:' + c + '"></span>'; }).join('') + ' ' + name + '</h4><p class="muted small" style="margin-top:4px">' + tone + '</p></div>' + list('Products', products) + list('Audiences', audiences) + '</div>';
      };
      return head('Brands', 'What you advertise and who you advertise to. Campaigns reuse a brand\'s products and audiences.') + '<div class="grid c2">' +
        brand('Sample Tea Co.', ['#b45309', '#fde68a'], 'Warm and simple. Ads in English and Hindi.', [['Masala chai, 250 g', 'INR 349'], ['Chai gift box', 'INR 899']], [['Tea lovers in metros', 'IN · Pune, Bengaluru, Delhi · ages 25–45 · into tea, cooking']]) +
        brand('Sample Fitness Studio', ['#0f766e', '#a7f3d0'], 'Friendly, no pressure. Ads in English.', [['Monthly membership', 'INR 2,499']], [['New members nearby', 'IN · Pune · ages 18–40 · into fitness, yoga']]) + '</div>';
    } },
    campaigns: { label: 'Campaigns', icon: 'megaphone', draw: function () {
      return head('Campaigns', 'Manage your ad campaigns') + '<div class="grid c2">' + campaigns.map(function (c, i) {
        return '<button class="panel cardbtn" data-open="' + i + '"><span class="row" style="align-items:flex-start"><strong>' + c.name + '</strong><span style="display:flex;gap:4px">' + (c.imported ? pill('Imported') : '') + pill(c.status) + '</span></span>' +
          '<span class="muted small">' + c.desc + '</span><span class="muted small">Budget: ' + inr(budget(c)) + '</span></button>';
      }).join('') + '</div>';
    } },
    campaign: { parent: 'campaigns', draw: function () {
      var c = campaigns[state.campaign], ci = state.campaign, spendTotal = spent(c);
      var rows = Object.keys(c.spend).map(function (p) { return { label: P[p].name, value: c.spend[p], text: inr(c.spend[p]) }; });
      return '<button class="back" data-go="campaigns">' + ic('arrow-left') + 'Campaigns</button>' +
        '<div><h3 tabindex="-1">' + c.name + '</h3><p class="muted">' + c.desc + '</p><p class="muted small" style="margin-top:6px">Status: ' + c.status + ' · Spend: ' + inr(spendTotal) + '</p></div>' +
        (c.imported ? '<p class="note sky">Imported from a connected ad account. Its results sync here and its ads can be paused or resumed.</p>' : '') + note() +
        (rows.length ? '<div class="panel"><h4>Spend by platform this month</h4><div class="pad">' + bars(rows) + '</div></div>' : '') +
        '<div class="panel pad grid c3">' + [['Brand', c.brand], ['Product', c.product], ['Audience', c.audience]].map(function (x) { return '<div><p class="muted small">' + x[0] + '</p><p>' + x[1] + '</p></div>'; }).join('') + '</div>' +
        (c.split ? '<div class="panel pad grid"><div class="row"><div><h4>Platform budget split</h4><p class="muted small">Edit any amount, or switch a platform off to share its budget with the rest.</p></div><div style="text-align:right"><p class="muted small">Total</p><strong data-total>' + inr(budget(c)) + '</strong></div></div><ul class="split">' +
          Object.keys(P).map(function (p) {
            return '<li class="' + (c.on[p] ? '' : 'off') + '"><button class="switch" role="switch" aria-checked="' + c.on[p] + '" aria-label="Use ' + P[p].name + '" data-switch="' + p + '"></button>' + ic(P[p].icon, P[p].color) + '<span class="pname">' + P[p].name + '</span><label class="money">₹<input type="number" min="0" step="500" inputmode="numeric" aria-label="' + P[p].name + ' budget in rupees" data-budget="' + p + '" value="' + (c.on[p] ? c.split[p] : '') + '"' + (c.on[p] ? '' : ' disabled') + '></label></li>';
          }).join('') + '</ul></div>' : '') +
        '<div class="panel"><h4>Ads (' + c.ads.length + ')</h4>' + (c.ads.length ? '<ul class="rows">' + c.ads.map(function (ad, ai) { return adRow(ad, ci, ai); }).join('') + '</ul>' : '<p class="pad muted">No ads in this campaign yet</p>') + '</div>';
    } },
    ads: { label: 'Ads', icon: 'target', draw: function () {
      var ad = campaigns[0].ads[0];
      var pv = function (p, html) { return '<div><p class="pvname">' + ic(P[p].icon, P[p].color) + P[p].name + '</p>' + html + '</div>'; };
      var who = function (sub) { return '<div class="t who"><span></span><div><strong>Sample Tea Co.</strong><br>' + sub + '</div></div>'; };
      return head('Ads', 'Write an ad once and see it on every platform before it goes out') + note() +
        '<div class="panel"><h4>Winter Chai Launch</h4><ul class="rows">' + campaigns[0].ads.map(function (a, ai) { return adRow(a, 0, ai); }).join('') + '</ul></div>' +
        '<div class="panel"><h4>Platform previews: ' + ad.title + '</h4><div class="pad grid c3" style="align-items:start">' +
        pv('facebook', '<div class="pv">' + who('Sponsored') + '<p class="t" style="padding-top:0">' + ad.text + '</p>' + art('1') + '<div class="t"><strong>' + ad.title + '</strong><br><span class="cta">Shop now</span></div></div>') +
        pv('whatsapp', '<div class="pv wa">' + who('WhatsApp Business') + art('1') + '<div class="t"><strong>' + ad.title + '</strong><br>' + ad.text + '</div><span class="cta">Send message</span></div>') +
        pv('google', '<div class="pv google"><p class="t">Ad · www.example.com</p>' + art('1.91') + '<div class="t"><strong>' + ad.title + '</strong><br>' + ad.text + '<br><span class="cta">Shop now</span></div></div>') +
        '</div></div>';
    } },
    analytics: { label: 'Analytics', icon: 'chart-column', draw: function () {
      return head('Analytics', 'Unified performance metrics across all platforms') +
        '<div class="grid c4 tiles">' + tile('Spend', inr(totals.spend)) + tile('ROI', roi) + tile('Impressions', num(totals.impressions)) + tile('Conversions', num(totals.conversions)) + '</div>' +
        '<div class="panel"><h4>Performance overview</h4><div class="pad grid">' + bars([
          { label: 'Impressions', value: totals.impressions, text: num(totals.impressions) },
          { label: 'Clicks', value: totals.clicks, text: num(totals.clicks) },
          { label: 'Conversions', value: totals.conversions, text: num(totals.conversions) }
        ]) + '<p class="muted small">' + pct(totals.clicks, totals.impressions) + ' of impressions became clicks, and ' + pct(totals.conversions, totals.clicks) + ' of clicks became conversions.</p></div></div>';
    } },
    ask: { label: 'Ask', icon: 'sparkles', draw: function () {
      var left = asks.map(function (x, i) { return i; }).filter(function (i) { return state.asked.indexOf(i) < 0; });
      return head('Ask', 'Ask about your campaigns, ads and results in plain words.') +
        '<div class="chat" aria-live="polite">' + state.asked.map(function (i) {
          return '<p class="q">' + asks[i].q + '</p><div class="panel a">' + asks[i].a + '<p class="muted small">Looked up: ' + asks[i].looked + '</p></div>';
        }).join('') + '</div>' +
        (left.length ? '<div class="grid c2 sugg">' + left.map(function (i) { return '<button class="panel" data-ask="' + i + '">' + asks[i].q + '</button>'; }).join('') + '</div>' : '<button class="btn alt" style="justify-self:start" data-ask="reset">New chat</button>') +
        '<p class="muted small">These are sample answers. In the app you type your own question, and each answer uses 1 credit. Ask only reads your data; it never changes anything.</p>';
    } },
    platforms: { label: 'Platforms', icon: 'plug', draw: function () {
      var card = function (p, account, extra) {
        return '<div class="panel pad plat">' + ic(P[p].icon, P[p].color) + '<div><h4>' + P[p].name + '</h4><p class="muted small">1 account connected</p><p style="margin-top:10px;font-size:14px">' + account + '</p><p class="muted small">' + extra + '</p></div></div>';
      };
      return head('Platform accounts', 'Connect your own ad accounts. Campaigns you already run can be imported.') + '<div class="grid c2">' +
        card('facebook', 'Sample Meta account', 'Imported 1 campaign and 2 ads. Results sync automatically.') +
        card('whatsapp', 'Sample WhatsApp number', 'Click-to-WhatsApp ads, run through Meta.') +
        card('google', 'Sample Google Ads account', 'Results sync automatically.') +
        card('youtube', 'Sample Google Ads account', 'Runs through Google Ads, on YouTube placements only.') + '</div>' +
        '<div class="panel"><h4>Coming soon</h4><ul class="pad grid c3">' + [['music-2', 'TikTok Ads', '#f472b6'], ['users', 'LinkedIn Ads', '#38bdf8'], ['ghost', 'Snapchat Ads', '#fde047'], ['x', 'X Ads', '#cbd5e1'], ['pin', 'Pinterest Ads', '#fb7185'], ['messages-square', 'Reddit Ads', '#fb923c']].map(function (x) {
          return '<li style="display:flex;align-items:center;gap:10px" class="muted">' + ic(x[0], x[2]) + x[1] + '</li>';
        }).join('') + '</ul></div>';
    } },
    billing: { label: 'Billing', icon: 'credit-card', draw: function () {
      var year = state.interval === 'year', cur = state.currency;
      var seg = function (key, value, label) { return '<button data-set="' + key + '" data-value="' + value + '" aria-pressed="' + (state[key] === value) + '">' + label + '</button>'; };
      return head('Billing', 'Your plan, credits and usage for this workspace') +
        '<div class="grid c3">' + '<div class="panel pad tile"><p>Current plan</p><p>Growth</p></div><div class="panel pad tile"><p>Credits' + ic('coins') + '</p><p>4,812</p></div>' +
        '<div class="panel pad small"><p class="muted">Usage</p><p>3 of 5 seats</p><p>4 ad platforms</p><p>1 of 3 ad accounts per platform</p></div></div>' +
        '<div class="row" style="flex-wrap:wrap"><h4>Plans</h4><div class="seg">' + seg('interval', 'month', 'Monthly') + seg('interval', 'year', 'Yearly (2 months free)') + seg('currency', 'INR', '₹ INR') + seg('currency', 'USD', '$ USD') + '</div></div>' +
        '<div class="grid c5 plans">' + plans.map(function (p) {
          var price = p[cur] * (year ? 10 : 1);
          return '<div class="panel plan' + (p.name === 'Growth' ? ' on' : '') + '"><h4>' + p.name + '</h4><p class="price">' + (p.from ? 'From ' : '') + (cur === 'INR' ? inr(price) : '$' + price.toLocaleString('en-US')) + '<span> /' + state.interval + '</span></p><ul><li>' + num(p.credits * (year ? 12 : 1)) + ' credits per ' + state.interval + '</li>' +
            p.rows.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '<li>No fee on ad spend</li></ul></div>';
        }).join('') + '</div>';
    } },
    settings: { label: 'Settings', icon: 'settings', draw: function () {
      return head('Settings', 'Workspace and team') + '<div class="panel"><h4>Members (3)</h4><ul class="rows">' +
        [['owner@example.com', 'owner', 'Full control. Can\'t be removed.'], ['admin@example.com', 'admin', 'Manages the team and ad accounts, and approves ads to go live.'], ['member@example.com', 'member', 'Builds campaigns and ads, and publishes them for approval.']].map(function (m) {
          return '<li class="pad row"><div><p>' + m[0] + '</p><p class="muted small">' + m[2] + '</p></div>' + pill(m[1]) + '</li>';
        }).join('') + '</ul></div><p class="muted small">Everyone in a workspace shares its campaigns, ads and ad accounts.</p>';
    } }
  };

  // ---------- Drawing and events ----------
  nav.innerHTML = Object.keys(screens).filter(function (k) { return screens[k].label; }).map(function (k) {
    return '<button data-go="' + k + '">' + ic(screens[k].icon) + screens[k].label + '</button>';
  }).join('');

  function draw() {
    view.innerHTML = screens[state.view].draw();
    var current = screens[state.view].parent || state.view;
    nav.querySelectorAll('button').forEach(function (b) {
      if (b.dataset.go !== current) { b.removeAttribute('aria-current'); return; }
      b.setAttribute('aria-current', 'page');
      nav.scrollLeft = b.offsetLeft - nav.offsetLeft - 48; // on phones the tabs scroll sideways
    });
  }
  function go(name, moveFocus) {
    state.view = name;
    state.message = '';
    draw();
    if (app.getBoundingClientRect().top < 0) app.scrollIntoView({ block: 'start' });
    if (moveFocus) view.querySelector('h3').focus({ preventScroll: true });
  }
  // Redraw in place and put focus back on the matching control.
  function redraw(selector) {
    draw();
    var el = selector && view.querySelector(selector);
    if (el) el.focus({ preventScroll: true });
  }

  function togglePlatform(c, p) {
    var names = Object.keys(P), total = budget(c), rest;
    c.on[p] = !c.on[p];
    rest = names.filter(function (x) { return c.on[x]; });
    if (!rest.length) { c.on[p] = true; return; }
    var pool = c.on[p] ? total : c.split[p], each = Math.floor(pool / rest.length);
    if (!c.on[p]) c.split[p] = 0;
    rest.forEach(function (x, i) {
      var part = i === rest.length - 1 ? pool - each * i : each;
      c.split[x] = c.on[p] ? part : c.split[x] + part;
    });
  }

  function openPublish(ci, ai) {
    var c = campaigns[ci], ad = c.ads[ai];
    var list = Object.keys(P).filter(function (p) { return c.on[p]; });
    dialog.innerHTML = '<h4 id="amd-dlg">Publish ad</h4><p class="muted small" style="margin-top:4px">' + ad.title + '</p><p class="small" style="margin-top:12px">The ad is created paused on each platform. Nothing spends until you approve it.</p><div class="opts">' +
      list.map(function (p) { return '<label><input type="checkbox" checked>' + ic(P[p].icon, P[p].color) + P[p].name + '</label>'; }).join('') +
      '</div><div class="acts"><button class="btn" data-confirm></button><button class="btn alt" data-close>Cancel</button></div>';
    var confirm = dialog.querySelector('[data-confirm]');
    var count = function () { return dialog.querySelectorAll('input:checked').length; };
    var label = function () { var n = count(); confirm.disabled = !n; confirm.textContent = 'Publish paused to ' + n + ' platform' + (n === 1 ? '' : 's'); };
    label();
    dialog.onchange = label;
    dialog.querySelector('[data-close]').onclick = function () { dialog.close(); };
    confirm.onclick = function () {
      var n = count();
      ad.status = 'pending approval';
      state.message = 'Published to ' + n + ' platform' + (n === 1 ? '' : 's') + '. The ad is paused until you approve it.';
      dialog.close();
      redraw('[data-do="approve"][data-a="' + ai + '"]');
    };
    dialog.showModal();
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || dialog.contains(b)) return;
    var d = b.dataset, c = campaigns[state.campaign];
    if (d.go) go(d.go, !nav.contains(b));
    else if (d.open) { state.campaign = +d.open; go('campaign', true); }
    else if (d.ask) {
      if (d.ask === 'reset') state.asked = []; else state.asked.push(+d.ask);
      redraw('[data-ask]');
    }
    else if (d.set) { state[d.set] = d.value; redraw('[data-set="' + d.set + '"][data-value="' + d.value + '"]'); }
    else if (d.switch) { togglePlatform(c, d.switch); redraw('[data-switch="' + d.switch + '"]'); }
    else if (d.do === 'publish') openPublish(+d.c, +d.a);
    else if (d.do) {
      campaigns[d.c].ads[d.a].status = d.do === 'pause' ? 'paused' : 'active';
      state.message = { approve: 'Approved. The ad is going live.', pause: 'Ad pause requested.', resume: 'Ad resume requested.' }[d.do];
      redraw('[data-c="' + d.c + '"][data-a="' + d.a + '"]');
    }
  }, { signal: listening.signal });
  root.addEventListener('input', function (e) {
    var p = e.target.dataset.budget;
    if (!p) return;
    var c = campaigns[state.campaign];
    c.split[p] = Math.max(0, Math.round(+e.target.value || 0));
    view.querySelector('[data-total]').textContent = inr(budget(c));
  }, { signal: listening.signal });

  draw();

  return () => {
    listening.abort();
    root.innerHTML = "";
  };
}

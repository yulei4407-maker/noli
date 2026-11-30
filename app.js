/* 诺里 NOLI · 手机网页原型（纯原生 JS，无依赖） */
(function () {
  'use strict';

  const D = window.NOLI_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const view = $('#view');
  const tabbar = $('#tabbar');

  /* 苹果风格细线图标 */
  const ICON = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    share: '<path d="M12 14.5V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5.5 11.5V19a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-7.5"/>',
    pin: '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    down: '<path d="m7 10 5 5 5-5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    fork: '<path d="M7 3v6.5a2 2 0 0 0 2 2V21M11 3v6.5a2 2 0 0 1-2 2M9 3v5.5"/><path d="M17 21V3c-2.2 1.2-3.5 3.8-3.5 7v3.5H17"/>',
    review: '<path d="M4.5 5.5h15a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4.5 3.5V16.5h-1a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/><path d="M8.5 10h7M8.5 13h4"/>',
    photo: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 4.5-4.5 3.5 3.5 2.5-2.5L20 18"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    wallet: '<rect x="3.5" y="6" width="17" height="13" rx="2.5"/><path d="M3.5 10h17M16 14.5h1.5"/>',
    route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    right: '<path d="m9 5 7 7-7 7"/>'
  };
  const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ''}</svg>`;
  const actionbar = $('#actionbar');

  const LS = { reviews: 'noli_reviews_v1', favs: 'noli_favs_v1', nick: 'noli_nick_v1', theme: 'noli_theme_v1', glass: 'noli_glass_v1' };
  const SPICY = ['不辣', '微辣', '中辣', '特辣', '变态辣'];
  const PORTION = ['偏少', '适中', '偏多'];
  const WAIT = ['不用等', '10 分钟内', '10–30 分钟', '30 分钟以上'];
  const AVATARS = ['🐱', '🐰', '🐻', '🐼', '🦊', '🐶', '🐹', '🐨'];

  /* ---------- 本地存储 ---------- */
  function load(key, def) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v == null ? def : v;
    } catch (e) { return def; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) { return false; }
  }
  const myReviews = () => load(LS.reviews, []);
  const favs = () => load(LS.favs, []);
  const nick = () => load(LS.nick, '留学生小猫');

  /* 外观：跟随系统 / 浅色 / 深色 */
  const THEMES = [['auto', '跟随系统'], ['light', '浅色'], ['dark', '深色']];
  const darkMQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme() {
    const t = load(LS.theme, 'auto');
    const root = document.documentElement;
    if (t === 'light' || t === 'dark') root.dataset.theme = t; else delete root.dataset.theme;
    const dark = t === 'dark' || (t !== 'light' && darkMQ && darkMQ.matches);
    $$('meta[name="theme-color"]').forEach(m => { m.setAttribute('content', dark ? '#000000' : '#F2F2F7'); m.removeAttribute('media'); });
  }
  if (darkMQ && darkMQ.addEventListener) darkMQ.addEventListener('change', applyTheme);

  /* 导航栏透明度：0 = 磨砂，100 = 全透；默认 90 */
  function applyGlass() {
    const v = Math.max(0, Math.min(100, Number(load(LS.glass, 90)) || 0));
    document.documentElement.style.setProperty('--t', (v / 100).toFixed(2));
    return v;
  }

  /* ---------- 工具 ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  const won = n => '₩' + Number(n).toLocaleString('ko-KR');
  const getR = id => D.restaurants.find(r => r.id === id);
  function today() {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function avatarOf(name) {
    let h = 0;
    for (const ch of String(name)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return AVATARS[h % AVATARS.length];
  }
  function reviewsOf(rid) {
    const mine = myReviews().map(r => Object.assign({}, r, { mine: true }));
    return mine.concat(D.seedReviews)
      .filter(r => !rid || r.rid === rid)
      .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || 0) - (a.createdAt || 0));
  }
  function ratingOf(r) {
    const list = reviewsOf(r.id);
    const sum = list.reduce((s, x) => s + Number(x.rating || 0), 0);
    return (r.baseRating * 5 + sum) / (5 + list.length); // 基础分 + 评价加权
  }
  const fmtRating = n => n.toFixed(1);
  function stars(n) {
    const k = Math.round(n);
    return '<span class="stars">' + '★'.repeat(k) + '<span class="star-off">' + '★'.repeat(5 - k) + '</span></span>';
  }
  function spicyText(n) {
    n = Number(n);
    return n === 0 ? '不辣' : '🌶'.repeat(n) + ' ' + SPICY[n];
  }
  function mode(arr) {
    const m = {};
    let best = null;
    arr.forEach(v => { m[v] = (m[v] || 0) + 1; if (best === null || m[v] > m[best]) best = v; });
    return best;
  }

  /* 小猫厨师吉祥物（线条版，和 App 图标同一只）：线条颜色跟随文字颜色，浅色/深色模式自动切换 */
  function mascot(cls = '') {
    return `<svg class="mascot ${cls}" viewBox="8 0 84 96" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22.5 46L19 20L41 33.5"/><path d="M77.5 46L81 20L59 33.5"/>
        <ellipse cx="50" cy="62" rx="33" ry="28"/>
        <path d="M38 30V22C31 21 30 10 39 9C41 2 59 2 61 9C70 10 69 21 62 22V30Z"/>
      </g>
      <circle cx="39" cy="60" r="3.8" fill="currentColor"/><circle cx="61" cy="60" r="3.8" fill="currentColor"/>
      <path d="M47.5 67h5l-2.5 3z" fill="#FF8FA8" stroke="#FF8FA8" stroke-width="1.6" stroke-linejoin="round"/>
    </svg>`;
  }

  /* 美食图：真实照片(dataURL) 或 渐变 + emoji 占位图 */
  function ph(photo, opt = {}) {
    const style = opt.style || '';
    const attr = opt.zoom ? ' data-zoom="1"' : '';
    const inner = opt.inner || '';
    if (typeof photo === 'string') {
      return `<div class="ph"${attr} style="${style}">${inner}<img src="${photo}" alt="用户上传的照片"></div>`;
    }
    const p = photo || { e: '🍽️', a: '#FFD3E4', b: '#FF8FB8' };
    return `<div class="ph"${attr} style="--a:${p.a};--b:${p.b};${style}">${inner}<span class="em">${p.e}</span></div>`;
  }

  function topbar(title, right) {
    return `<div class="topbar"><button class="icon-btn" data-act="back" aria-label="返回">${ic('back')}</button><h1>${title}</h1>${right || '<span class="spacer"></span>'}</div>`;
  }

  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('show'), 2000);
  }

  /* 页内确认 / 输入弹窗（替代 confirm / prompt） */
  function ask(msg, opt = {}) {
    return new Promise(resolve => {
      const m = $('#modal'), inp = $('#mInput');
      $('#mMsg').textContent = msg;
      inp.hidden = opt.input === undefined;
      inp.value = opt.input || '';
      m.hidden = false;
      if (!inp.hidden) inp.focus();
      const done = ok => {
        m.hidden = true;
        $('#mYes').onclick = $('#mNo').onclick = null;
        resolve(inp.hidden ? ok : (ok ? inp.value : null));
      };
      $('#mYes').onclick = () => done(true);
      $('#mNo').onclick = () => done(false);
    });
  }

  /* ---------- 卡片组件 ---------- */
  function shopCard(r, o = {}) {
    const n = reviewsOf(r.id).length;
    const rank = o.rank ? `<span class="rank">TOP ${o.rank}</span>` : '';
    return `<div class="card shop" data-go="#/r/${r.id}">
      ${ph(r.cover, { inner: rank })}
      <div class="info">
        <div class="name">${esc(r.name)} <span class="ko">${esc(r.nameKo)}</span></div>
        <div class="meta"><span class="rating">★ ${fmtRating(ratingOf(r))}</span><span>${n} 条评价</span><span>人均 ${won(r.avgPrice)}</span><span>${r.distance} km</span></div>
        <div class="tags">${r.tags.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>
        <div class="dish-line">招牌：${r.dishes.slice(0, 2).map(d => `${esc(d.zh)} ${esc(d.ko)}`).join(' · ')}</div>
        ${o.reason ? `<div class="reason">${o.reason}</div>` : ''}
      </div>
    </div>`;
  }

  function reviewCard(rv, o = {}) {
    const r = getR(rv.rid);
    const photos = (rv.photos || []).map(p => ph(p, { zoom: true })).join('');
    return `<div class="card review" id="rv-${esc(rv.id)}">
      <div class="rv-head">
        <div class="avatar">${avatarOf(rv.user)}</div>
        <div class="who"><b>${esc(rv.user)}${rv.mine ? '<span class="mine">我</span>' : ''}</b><span class="small muted">${stars(rv.rating)}</span></div>
        ${rv.mine && o.deletable ? `<button class="link-btn" data-del="${esc(rv.id)}">删除</button>` : ''}
      </div>
      <div class="rv-grid">
        <div><span>菜品：</span>${esc(rv.dish)}</div>
        <div><span>辣度：</span>${spicyText(rv.spicy)}</div>
        <div><span>份量：</span>${esc(rv.portion)}</div>
        <div><span>等位：</span>${esc(rv.wait)}</div>
        <div style="grid-column:1/-1"><span>就餐日期：</span>${esc(rv.date)}</div>
      </div>
      <p class="rv-text">${esc(rv.text)}</p>
      ${photos ? `<div class="rv-photos">${photos}</div>` : ''}
      ${o.showShop && r ? `<div class="rv-shop" data-go="#/r/${r.id}">${esc(r.name)}${ic('right', 'sm')}</div>` : ''}
    </div>`;
  }

  const demoNote = '<p class="demo-note">※ 原型演示：所有餐厅与评价均为示例数据，不是真实商户信息</p>';

  /* ================= 页面 ================= */

  /* 1. 首页 */
  function pageHome() {
    const near = D.restaurants.filter(r => r.distance <= 5).sort((a, b) => a.distance - b.distance).slice(0, 3);
    const hot = D.restaurants
      .map(r => ({ r, s: ratingOf(r) }))
      .sort((a, b) => b.s - a.s)
      .flatMap(x => x.r.dishes.slice(0, 2).map(d => ({ r: x.r, d, s: x.s })))
      .slice(0, 8);

    view.innerHTML = `<div class="page">
      <div class="home-head">
        <div class="logo">${mascot()}<div><b>诺里</b> <span>NOLI</span><div class="small muted" style="line-height:1">东国大学 WISE 留学生美食</div></div></div>
        <button class="loc" data-act="loc">${ic('pin')}庆州${ic('down', 'sm')}</button>
      </div>
      <form class="search" id="homeSearch">
        ${ic('search')}<input name="q" placeholder="搜餐厅 / 菜名，例如：麻辣烫、짜장면" autocomplete="off">
        <button type="submit">搜索</button>
      </form>
      <div class="banner" data-go="#/nearby">
        <h3>在韩国也能吃到<br>家乡的味道</h3>
        <p>校区 5km 内的中文餐厅<br>一键找到</p>
        <span class="go">去找店</span>
        ${mascot()}
      </div>
      <div class="card entries">
        <button class="entry" data-go="#/nearby"><span class="ei">${ic('pin')}</span>附近找店</button>
        <button class="entry" data-go="#/list"><span class="ei">${ic('fork')}</span>中文餐厅</button>
        <button class="entry" data-go="#/reviews"><span class="ei">${ic('review')}</span>用户评价</button>
        <button class="entry" data-go="#/discover"><span class="ei">${ic('photo')}</span>图片发现</button>
      </div>

      <div class="section-title"><h2>附近好店</h2><a class="more" href="#/nearby">查看全部</a></div>
      ${near.map(r => shopCard(r)).join('')}

      <div class="section-title"><h2>热门推荐</h2><a class="more" href="#/discover">更多</a></div>
      <div class="hscroll">
        ${hot.map(x => `<div class="card hot" data-go="#/r/${x.r.id}">
          ${ph(x.d.photo)}
          <div class="body"><div class="t">${esc(x.d.zh)}</div><div class="k">${esc(x.d.ko)} · ${won(x.d.price)}</div>
          <div class="small"><span class="rating">★ ${fmtRating(x.s)}</span> <span class="muted">${esc(x.r.name)}</span></div></div>
        </div>`).join('')}
      </div>
      ${demoNote}
    </div>`;

    $('#homeSearch').onsubmit = e => {
      e.preventDefault();
      const q = e.target.q.value.trim();
      go('/list' + (q ? '?q=' + encodeURIComponent(q) : ''));
    };
  }

  /* 2. 附近找店 */
  const nearbyState = { cuisine: '全部', price: '全部', dist: 5 };
  const PRICES = [
    { k: '全部', t: () => true },
    { k: '₩1万以下', t: p => p < 10000 },
    { k: '₩1–2万', t: p => p >= 10000 && p < 20000 },
    { k: '₩2万以上', t: p => p >= 20000 }
  ];
  function reasonOf(r) {
    const out = [];
    if (r.distance <= 1) out.push('离校区最近');
    if (ratingOf(r) >= 4.6) out.push('同学口碑好');
    if (r.avgPrice < 10000) out.push('学生党友好');
    if (!out.length) out.push('留学生常去');
    return out.join(' · ');
  }
  function pageNearby() {
    const cuisines = ['全部'].concat([...new Set(D.restaurants.map(r => r.cuisine))]);
    const pins = D.restaurants.filter(r => r.distance <= 5).map(r => {
      const rad = r.angle * Math.PI / 180;
      const x = 50 + Math.cos(rad) * r.distance / 5 * 40;
      const y = 50 + Math.sin(rad) * r.distance / 5 * 40;
      return `<div class="pin" data-pin="${r.id}" data-go="#/r/${r.id}" style="left:${x}%;top:${y}%"><b>${esc(r.name)}</b><i></i></div>`;
    }).join('');

    view.innerHTML = topbar('附近找店') + `<div class="page">
      <div class="map">
        <div class="road" style="left:0;right:0;top:62%;height:8px"></div>
        <div class="road" style="top:0;bottom:0;left:38%;width:8px"></div>
        <div class="ring"></div><span class="ring-label">5 km</span>
        <div class="me">东国大学 WISE</div>
        ${pins}
      </div>
      <div class="card filters">
        <div class="frow"><label>菜系</label><div class="opts" data-f="cuisine">${cuisines.map(c => `<button class="opt" data-v="${c}">${c}</button>`).join('')}</div></div>
        <div class="frow"><label>价格</label><div class="opts" data-f="price">${PRICES.map(p => `<button class="opt" data-v="${p.k}">${p.k}</button>`).join('')}</div></div>
        <div class="frow"><label>距离</label><div class="range"><span class="small muted">0.5</span><input type="range" id="dist" min="0.5" max="5" step="0.5" value="${nearbyState.dist}"><output id="distOut"></output></div></div>
      </div>
      <div id="nearbyResults"></div>
      ${demoNote}
    </div>`;

    $$('.opts', view).forEach(group => {
      group.onclick = e => {
        const b = e.target.closest('.opt');
        if (!b) return;
        nearbyState[group.dataset.f] = b.dataset.v;
        renderNearby();
      };
    });
    $('#dist').oninput = e => { nearbyState.dist = Number(e.target.value); renderNearby(); };
    renderNearby();
  }
  function renderNearby() {
    const s = nearbyState;
    $$('.opts', view).forEach(g => $$('.opt', g).forEach(b => b.classList.toggle('on', b.dataset.v === s[g.dataset.f])));
    $('#distOut').textContent = s.dist + ' km';
    const pt = PRICES.find(p => p.k === s.price).t;
    const list = D.restaurants.filter(r =>
      (s.cuisine === '全部' || r.cuisine === s.cuisine) && pt(r.avgPrice) && r.distance <= s.dist);
    $$('.pin', view).forEach(p => p.classList.toggle('dim', !list.some(r => r.id === p.dataset.pin)));

    const score = r => ratingOf(r) * 20 - r.distance * 3 + Math.min(reviewsOf(r.id).length, 10) * 0.5;
    const top = list.slice().sort((a, b) => score(b) - score(a)).slice(0, 3);
    const all = list.slice().sort((a, b) => a.distance - b.distance);
    const box = $('#nearbyResults');

    if (!list.length) {
      box.innerHTML = `<div class="empty">${mascot()}没有符合条件的餐厅<br><span class="small">试试放宽距离或价格吧～</span></div>`;
      return;
    }
    box.innerHTML = `<div class="top3"><h3>${mascot()}为你推荐前三家</h3>
        ${top.map((r, i) => shopCard(r, { rank: i + 1, reason: reasonOf(r) })).join('')}
      </div>
      <div class="section-title"><h2>全部结果 · ${list.length} 家</h2><span class="more">按距离排序</span></div>
      ${all.map(r => shopCard(r)).join('')}`;
  }

  /* 中文餐厅列表 / 搜索 */
  function pageList(_, q) {
    const kw = (q.get('q') || '').trim();
    view.innerHTML = topbar('中文餐厅') + `<div class="page">
      <div class="search" style="margin-top:0">${ic('search')}<input id="listQ" placeholder="搜餐厅 / 菜名 / 韩文名" value="${esc(kw)}" autocomplete="off"></div>
      <div id="listBox" style="margin-top:14px"></div>
      ${demoNote}
    </div>`;
    const render = () => {
      const k = $('#listQ').value.trim().toLowerCase();
      const res = D.restaurants.filter(r => !k || [r.name, r.nameKo, r.cuisine, ...r.tags, ...r.dishes.flatMap(d => [d.zh, d.ko])]
        .some(t => t.toLowerCase().includes(k)))
        .sort((a, b) => ratingOf(b) - ratingOf(a));
      $('#listBox').innerHTML = res.length
        ? `<div class="small muted" style="margin:0 0 8px 4px">${k ? `“${esc(k)}” 的` : '全部'}结果：${res.length} 家（按评分排序）</div>` + res.map(r => shopCard(r)).join('')
        : `<div class="empty">${mascot()}没找到“${esc(k)}”<br><span class="small">换个关键词试试，比如：拉面、마라탕</span></div>`;
    };
    $('#listQ').oninput = render;
    render();
  }

  /* 用户评价 */
  let reviewsFilter = '全部';
  function pageReviews() {
    view.innerHTML = topbar('用户评价') + `<div class="page">
      <div class="rv-tabs" id="rvTabs">${['全部', '有图', '我的'].map(t => `<button class="opt" data-v="${t}">${t}</button>`).join('')}</div>
      <div id="rvBox"></div>
      ${demoNote}
    </div>`;
    const render = () => {
      $$('#rvTabs .opt').forEach(b => b.classList.toggle('on', b.dataset.v === reviewsFilter));
      let list = reviewsOf();
      if (reviewsFilter === '有图') list = list.filter(r => r.photos && r.photos.length);
      if (reviewsFilter === '我的') list = list.filter(r => r.mine);
      $('#rvBox').innerHTML = list.length ? list.map(r => reviewCard(r, { showShop: true, deletable: true })).join('')
        : `<div class="empty">${mascot()}还没有评价<br><a class="link-btn" href="#/post">去写第一条 ›</a></div>`;
    };
    $('#rvTabs').onclick = e => { const b = e.target.closest('.opt'); if (b) { reviewsFilter = b.dataset.v; render(); } };
    view._rerender = render;
    render();
  }

  /* 3. 餐厅详情 */
  function pageDetail(id, q) {
    const r = getR(id);
    if (!r) {
      view.innerHTML = topbar('餐厅详情') + `<div class="empty">${mascot()}找不到这家餐厅</div>`;
      return;
    }
    const list = reviewsOf(r.id);
    const sumHtml = list.length ? `<div class="rv-grid" style="margin-top:0">
        <div><span>常点：</span>${esc(mode(list.map(x => x.dish)))}</div>
        <div><span>辣度：</span>${spicyText(Math.round(list.reduce((s, x) => s + Number(x.spicy), 0) / list.length))}</div>
        <div><span>份量：</span>${esc(mode(list.map(x => x.portion)))}</div>
        <div><span>等位：</span>${esc(mode(list.map(x => x.wait)))}</div>
      </div>` : '';

    view.innerHTML = `<div class="page">
      <div class="hero">
        ${ph(r.cover, { inner: `<div class="bar"><button class="icon-btn" data-act="back" aria-label="返回">${ic('back')}</button><button class="icon-btn" data-act="share" aria-label="分享">${ic('share')}</button></div><span class="demo">示例数据</span>` })}
      </div>
      <div class="card detail-head">
        <h1>${esc(r.name)}</h1>
        <div class="ko">${esc(r.nameKo)}</div>
        <div class="score">${stars(ratingOf(r))}<span class="rating">${fmtRating(ratingOf(r))}</span><span class="small muted">${list.length} 条评价</span></div>
        <div class="tags" style="display:flex;gap:4px;flex-wrap:wrap">${r.tags.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>
        <p class="intro">${esc(r.intro)}</p>
      </div>

      <div class="card info">
        <div class="info-row"><span class="k">${ic('pin')}</span><span class="v">${esc(r.address)}</span><button class="act" data-act="copy">复制</button></div>
        <div class="info-row"><span class="k">${ic('clock')}</span><span class="v">${esc(r.hours)}</span></div>
        <div class="info-row"><span class="k">${ic('wallet')}</span><span class="v">人均 <b>${won(r.avgPrice)}</b>（约 ${Math.round(r.avgPrice / 190)} 元人民币）</span></div>
        <div class="info-row"><span class="k">${ic('route')}</span><span class="v">距东国大学 WISE 校区 <b>${r.distance} km</b></span></div>
      </div>

      <div class="section-title"><h2>代表菜</h2><span class="more">中文说明 + 韩文原名，点菜直接给店员看</span></div>
      <div class="card">
        ${r.dishes.map(d => `<div class="dish">${ph(d.photo)}
          <div><div><span class="zh">${esc(d.zh)}</span><span class="kr">${esc(d.ko)}</span></div><div class="d">${esc(d.desc)}</div></div>
          <span class="p">${won(d.price)}</span></div>`).join('')}
      </div>

      <div class="section-title"><h2>实用评价 · ${list.length}</h2><a class="more" href="#/post?rid=${r.id}">写评价</a></div>
      ${sumHtml ? `<div class="card" style="padding:10px;margin-bottom:10px"><div class="small" style="font-weight:800;margin:0 0 6px 2px">同学们说</div>${sumHtml}</div>` : ''}
      <div class="rv-tabs" id="rvTabs">${['全部', '有图', '我的'].map(t => `<button class="opt" data-v="${t}">${t}</button>`).join('')}</div>
      <div id="rvBox"></div>
      ${demoNote}
    </div>`;

    let filter = '全部';
    const render = () => {
      $$('#rvTabs .opt').forEach(b => b.classList.toggle('on', b.dataset.v === filter));
      let l = reviewsOf(r.id);
      if (filter === '有图') l = l.filter(x => x.photos && x.photos.length);
      if (filter === '我的') l = l.filter(x => x.mine);
      $('#rvBox').innerHTML = l.length ? l.map(x => reviewCard(x, { deletable: true })).join('')
        : `<div class="empty">${mascot()}暂无评价，来做第一个吃螃蟹的人吧</div>`;
    };
    $('#rvTabs').onclick = e => { const b = e.target.closest('.opt'); if (b) { filter = b.dataset.v; render(); } };
    view._rerender = () => pageDetail(id, new URLSearchParams());
    render();

    view.onclick = e => {
      const a = e.target.closest('[data-act]');
      if (!a) return;
      if (a.dataset.act === 'copy') {
        const done = () => toast('地址已复制');
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(r.address).then(done, () => toast('复制失败，请长按地址手动复制'));
        else toast('当前环境不支持一键复制，请长按地址手动复制');
      }
      if (a.dataset.act === 'share') toast('分享功能为原型演示');
    };

    // 底部操作栏
    tabbar.classList.add('hidden');
    actionbar.style.display = '';
    const renderBar = () => {
      const on = favs().includes(r.id);
      actionbar.innerHTML = `<button class="fav" id="favBtn">${ic('heart', on ? 'filled' : '')}${on ? '已收藏' : '收藏'}</button>
        <a class="btn" href="#/post?rid=${r.id}">写评价</a>`;
      $('#favBtn').onclick = () => {
        const f = favs();
        const i = f.indexOf(r.id);
        if (i >= 0) f.splice(i, 1); else f.push(r.id);
        save(LS.favs, f);
        toast(i >= 0 ? '已取消收藏' : '已收藏');
        renderBar();
      };
    };
    renderBar();

    // 刚发布的评价：滚动并高亮
    const nid = q.get('new');
    if (nid) {
      requestAnimationFrame(() => {
        const el = document.getElementById('rv-' + nid);
        if (el) {
          el.style.boxShadow = '0 0 0 2px #FF6FA5, 0 6px 18px rgba(240,71,138,.25)';
          el.scrollIntoView({ block: 'center', behavior: 'smooth' });
        }
      });
    }
  }

  /* 4. 发布评价 */
  function pagePost(_, q) {
    const st = {
      rid: getR(q.get('rid')) ? q.get('rid') : '',
      user: nick(), rating: 0, dish: '', spicy: null, portion: '适中', wait: '不用等',
      date: today(), text: '', photos: []
    };
    const opts = (arr, key) => arr.map(v => `<button type="button" class="opt" data-k="${key}" data-v="${v}">${v}</button>`).join('');

    view.innerHTML = topbar('发布评价') + `<div class="page">
      <div class="card" style="padding:12px 14px;display:flex;gap:10px;align-items:center;margin-bottom:12px">
        ${mascot()}<div class="small">写下<b>真实、实用</b>的体验，帮助刚来庆州的同学少踩坑～<br><span class="muted">评价仅保存在本机浏览器中</span></div>
      </div>
      <form class="card form" id="postForm" novalidate>
        <div class="field" data-field="rid">
          <label>去了哪家店 <em>*</em></label>
          <select class="select" id="fRid"><option value="">请选择餐厅</option>
            ${D.restaurants.map(r => `<option value="${r.id}" ${r.id === st.rid ? 'selected' : ''}>${esc(r.name)}（${esc(r.nameKo)}）</option>`).join('')}
          </select>
          <div class="err">请选择餐厅</div>
        </div>
        <div class="field" data-field="rating">
          <label>总体评分 <em>*</em></label>
          <div class="star-pick" id="fStars">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-s="${i}" aria-label="${i} 星">★</button>`).join('')}<span class="lbl" id="starLbl">点击打分</span></div>
          <div class="err">请给个评分吧</div>
        </div>
        <div class="field" data-field="dish">
          <label>点了什么菜 <em>*</em></label>
          <input class="input" id="fDish" maxlength="40" placeholder="例如：麻婆豆腐 / 마파두부">
          <div class="quick" id="dishQuick"></div>
          <div class="err">请填写菜品</div>
        </div>
        <div class="field" data-field="spicy">
          <label>辣度 <em>*</em> <small>对中国胃来说</small></label>
          <div class="chili-pick">${SPICY.map((s, i) => `<button type="button" class="opt" data-k="spicy" data-v="${i}">${i ? '🌶'.repeat(i) + ' ' : ''}${s}</button>`).join('')}</div>
          <div class="err">请选择辣度</div>
        </div>
        <div class="field">
          <label>份量</label>
          <div class="chili-pick">${opts(PORTION, 'portion')}</div>
        </div>
        <div class="field">
          <label>等位情况</label>
          <div class="chili-pick">${opts(WAIT, 'wait')}</div>
        </div>
        <div class="field" data-field="date">
          <label>就餐日期 <em>*</em></label>
          <input class="input" type="date" id="fDate" value="${st.date}" max="${today()}">
          <div class="err">请选择不晚于今天的日期</div>
        </div>
        <div class="field" data-field="text">
          <label>说说体验 <em>*</em> <small>口味、服务、要不要提前订位…</small></label>
          <textarea class="textarea" id="fText" maxlength="500" placeholder="至少 5 个字～"></textarea>
          <div class="count"><span id="textCount">0</span> / 500</div>
          <div class="err">至少写 5 个字哦</div>
        </div>
        <div class="field">
          <label>上传照片 <small>最多 3 张，会自动压缩</small></label>
          <div class="uploader" id="uploader"></div>
          <input type="file" id="fFile" accept="image/*" multiple hidden>
        </div>
        <div class="field">
          <label>昵称</label>
          <input class="input" id="fNick" maxlength="16" value="${esc(st.user)}">
        </div>
      </form>
      ${demoNote}
    </div>`;

    const form = $('#postForm');
    form.onsubmit = e => e.preventDefault();
    const syncOpts = () => $$('.opt[data-k]', form).forEach(b => b.classList.toggle('on', String(st[b.dataset.k]) === b.dataset.v));
    const syncStars = () => {
      $$('#fStars button').forEach(b => b.classList.toggle('on', Number(b.dataset.s) <= st.rating));
      $('#starLbl').textContent = st.rating ? ['', '踩雷了', '一般般', '还不错', '很好吃', '超级推荐！'][st.rating] : '点击打分';
    };
    const renderQuick = () => {
      const r = getR(st.rid);
      $('#dishQuick').innerHTML = r ? r.dishes.map(d => `<button type="button" class="chip" data-dish="${esc(d.zh)}">${esc(d.zh)} ${esc(d.ko)}</button>`).join('') : '<span class="small muted">选择餐厅后可快速选菜</span>';
    };
    const renderPhotos = () => {
      $('#uploader').innerHTML = st.photos.map((p, i) => `<div class="thumb"><img src="${p}" alt=""><button type="button" data-rm="${i}" aria-label="删除">✕</button></div>`).join('')
        + (st.photos.length < 3 ? '<button type="button" class="add" id="addPhoto"><b>+</b>添加照片</button>' : '');
    };
    const clearErr = name => { const f = $(`[data-field="${name}"]`, form); if (f) f.classList.remove('invalid'); };

    form.onclick = e => {
      const o = e.target.closest('.opt[data-k]');
      if (o) { const k = o.dataset.k; st[k] = k === 'spicy' ? Number(o.dataset.v) : o.dataset.v; syncOpts(); clearErr(k); return; }
      const s = e.target.closest('[data-s]');
      if (s) { st.rating = Number(s.dataset.s); syncStars(); clearErr('rating'); return; }
      const d = e.target.closest('[data-dish]');
      if (d) { st.dish = d.dataset.dish; $('#fDish').value = st.dish; clearErr('dish'); return; }
      const rm = e.target.closest('[data-rm]');
      if (rm) { st.photos.splice(Number(rm.dataset.rm), 1); renderPhotos(); return; }
      if (e.target.closest('#addPhoto')) $('#fFile').click();
    };
    $('#fRid').onchange = e => { st.rid = e.target.value; renderQuick(); clearErr('rid'); };
    $('#fDish').oninput = e => { st.dish = e.target.value; clearErr('dish'); };
    $('#fDate').onchange = e => { st.date = e.target.value; clearErr('date'); };
    $('#fText').oninput = e => { st.text = e.target.value; $('#textCount').textContent = st.text.length; clearErr('text'); };
    $('#fNick').oninput = e => { st.user = e.target.value; };
    $('#fFile').onchange = async e => {
      const files = Array.from(e.target.files || []).slice(0, 3 - st.photos.length);
      e.target.value = '';
      for (const f of files) {
        try { st.photos.push(await compressImage(f)); }
        catch (err) { toast('有一张图片读取失败'); }
      }
      renderPhotos();
    };

    syncOpts(); syncStars(); renderQuick(); renderPhotos();

    tabbar.classList.add('hidden');
    actionbar.style.display = '';
    actionbar.innerHTML = '<button class="btn block" id="submitBtn">发布评价</button>';
    $('#submitBtn').onclick = () => {
      const bad = [];
      if (!st.rid) bad.push('rid');
      if (!st.rating) bad.push('rating');
      if (!st.dish.trim()) bad.push('dish');
      if (st.spicy === null) bad.push('spicy');
      if (!st.date || st.date > today()) bad.push('date');
      if (st.text.trim().length < 5) bad.push('text');
      $$('[data-field]', form).forEach(f => f.classList.toggle('invalid', bad.includes(f.dataset.field)));
      if (bad.length) {
        $(`[data-field="${bad[0]}"]`, form).scrollIntoView({ block: 'center', behavior: 'smooth' });
        toast('还有必填项没完成哦');
        return;
      }
      const user = st.user.trim() || '留学生小猫';
      const rv = {
        id: 'u' + Date.now(), rid: st.rid, user, rating: st.rating, dish: st.dish.trim(),
        spicy: st.spicy, portion: st.portion, wait: st.wait, date: st.date,
        text: st.text.trim(), photos: st.photos.slice(), createdAt: Date.now()
      };
      const list = myReviews();
      list.unshift(rv);
      if (!save(LS.reviews, list)) {
        toast('本地存储空间不足，请减少照片后重试');
        return;
      }
      save(LS.nick, user);
      toast('发布成功，谢谢分享');
      go('/r/' + st.rid + '?new=' + rv.id, true);
    };
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onerror = reject;
      fr.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const max = 720;
          const s = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.round(img.width * s);
          c.height = Math.round(img.height * s);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', 0.72));
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  /* 5. 图片发现：瀑布流 */
  let discoverCat = '全部';
  function pageDiscover() {
    const cats = ['全部'].concat([...new Set(D.restaurants.map(r => r.cuisine))]);
    view.innerHTML = topbar('图片发现') + `<div class="page">
      <div class="rv-tabs opts" id="dcTabs" style="margin-bottom:12px">${cats.map(c => `<button class="opt" data-v="${c}">${c}</button>`).join('')}</div>
      <div class="masonry" id="masonry"></div>
      ${demoNote}
    </div>`;
    const H = [190, 140, 230, 165, 210, 150, 250, 175];
    const render = () => {
      $$('#dcTabs .opt').forEach(b => b.classList.toggle('on', b.dataset.v === discoverCat));
      const items = [];
      myReviews().forEach(rv => (rv.photos || []).forEach(p => items.push({ photo: p, title: rv.dish, sub: rv.user, rid: rv.rid, badge: '同学实拍' })));
      D.restaurants.forEach(r => {
        r.dishes.forEach(d => items.push({ photo: d.photo, title: d.zh, sub: d.ko, rid: r.id }));
        items.push({ photo: r.cover, title: r.name, sub: r.nameKo, rid: r.id, badge: '店铺' });
      });
      // 打散排列（固定种子，保证每次一致）
      items.sort((a, b) => hash(a.title + a.rid) - hash(b.title + b.rid));
      const shown = items.filter(it => discoverCat === '全部' || (getR(it.rid) || {}).cuisine === discoverCat);
      $('#masonry').innerHTML = shown.map((it, i) => {
        const r = getR(it.rid);
        return `<div class="card tile" data-go="#/r/${it.rid}">
          ${ph(it.photo, { style: `height:${H[i % H.length]}px`, inner: it.badge ? `<span class="badge">${it.badge}</span>` : '' })}
          <div class="cap"><b>${esc(it.title)}</b><div class="s"><span>${esc(it.sub)}</span><span>${esc(r ? r.name : '')}</span></div></div>
        </div>`;
      }).join('');
    };
    $('#dcTabs').onclick = e => { const b = e.target.closest('.opt'); if (b) { discoverCat = b.dataset.v; render(); } };
    render();
  }
  function hash(s) { let h = 7; for (const ch of s) h = (h * 131 + ch.charCodeAt(0)) % 100003; return h; }

  /* 消息 */
  function pageMessages() {
    const mine = myReviews();
    const msgs = [];
    if (mine.length) msgs.push({ a: '🐾', t: '评价已发布', p: `你在「${getR(mine[0].rid) ? getR(mine[0].rid).name : ''}」的评价已经展示在餐厅详情页啦`, time: '刚刚', dot: true });
    msgs.push(
      { a: mascot(), t: '诺里小助手', p: '欢迎来到诺里！在韩国也能吃到家乡的味道 🥢', time: '今天', dot: !mine.length },
      { a: '🎁', t: '新店上线', p: '「小辣椒麻辣烫」已加入，快去看看同学们的评价（示例消息）', time: '昨天' },
      { a: '💗', t: '互动消息', p: '小鹿同学 觉得你的评价很有用（示例消息）', time: '11-25' },
      { a: '📢', t: '系统公告', p: '本应用为课程原型，餐厅数据均为示例，不代表真实商户', time: '11-20' }
    );
    view.innerHTML = `<div class="topbar"><span class="spacer"></span><h1>消息</h1><span class="spacer"></span></div><div class="page">
      ${msgs.map(m => `<div class="card msg"><div class="avatar">${m.a}</div><div class="body"><b>${m.t}</b><p>${esc(m.p)}</p></div><div class="time">${m.time}<br>${m.dot ? '<span class="dot"></span>' : ''}</div></div>`).join('')}
    </div>`;
    $$('.msg .avatar .mascot', view).forEach(s => { s.style.width = '40px'; s.style.height = '40px'; });
  }

  /* 我的 */
  function pageMe() {
    const mine = reviewsOf().filter(r => r.mine);
    const fav = favs().map(getR).filter(Boolean);
    const photoCount = mine.reduce((s, r) => s + (r.photos || []).length, 0);
    view.innerHTML = `<div class="topbar"><span class="spacer"></span><h1>我的</h1><span class="spacer"></span></div><div class="page">
      <div class="profile">${mascot()}<div style="flex:1"><h2>${esc(nick())}</h2><p>东国大学 WISE 校区 · 庆州</p></div><button class="loc" data-act="nick" style="color:var(--pink-deep)">改昵称</button></div>
      <div class="card stats"><div><b>${mine.length}</b><span>我的评价</span></div><div><b>${fav.length}</b><span>收藏</span></div><div><b>${photoCount}</b><span>照片</span></div></div>

      <div class="section-title"><h2>我的收藏</h2></div>
      ${fav.length ? fav.map(r => shopCard(r)).join('') : `<div class="card empty" style="padding:20px">还没有收藏，去 <a class="link-btn" href="#/nearby">附近找店</a> 看看</div>`}

      <div class="section-title"><h2>我的评价</h2><a class="more" href="#/post">写评价</a></div>
      ${mine.length ? mine.map(r => reviewCard(r, { showShop: true, deletable: true })).join('') : `<div class="card empty" style="padding:20px">还没有写过评价</div>`}

      <div class="section-title"><h2>外观</h2></div>
      <div class="seg" id="themeSeg" role="radiogroup" aria-label="外观">${THEMES.map(([v, t]) => `<button class="seg-btn${load(LS.theme, 'auto') === v ? ' on' : ''}" data-theme-v="${v}" role="radio" aria-checked="${load(LS.theme, 'auto') === v}">${t}</button>`).join('')}</div>

      <div class="card glass-ctl">
        <div class="glass-ctl-head"><label for="glassT">导航栏透明度</label><output id="glassOut">${applyGlass()}</output></div>
        <input type="range" id="glassT" min="0" max="100" step="1" value="${applyGlass()}" aria-describedby="glassHint">
        <div class="glass-ctl-ends" id="glassHint"><span>磨砂</span><span>全透</span></div>
      </div>

      <div style="margin-top:28px"><button class="btn ghost block" data-act="clear">清除本机数据</button></div>
      ${demoNote}
    </div>`;
    view._rerender = pageMe;
    $('#glassT').oninput = e => {
      save(LS.glass, Number(e.target.value));
      $('#glassOut').textContent = applyGlass();
    };
    $('#themeSeg').onclick = e => {
      const b = e.target.closest('[data-theme-v]');
      if (!b) return;
      save(LS.theme, b.dataset.themeV);
      applyTheme();
      $$('#themeSeg .seg-btn').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
    };
  }

  /* ================= 路由 ================= */
  const PAGES = { home: pageHome, nearby: pageNearby, list: pageList, reviews: pageReviews, r: pageDetail, post: pagePost, discover: pageDiscover, messages: pageMessages, me: pageMe };
  const TAB_OF = { home: 'home', list: 'home', reviews: 'home', discover: 'home', nearby: 'nearby', post: 'post', messages: 'messages', me: 'me' };
  /* 页面内导航栈：不依赖 hash 路由，地址栏只同步一个简单的 #名字（如 #nearby、#r-weilai） */
  const stack = [];

  function go(path, replace) {
    path = String(path).replace(/^#/, '');
    if (replace && stack.length) stack[stack.length - 1] = path; else stack.push(path);
    route(path);
  }
  function goBack() {
    if (stack.length > 1) { stack.pop(); route(stack[stack.length - 1]); }
    else { stack.length = 0; go('/home'); }
  }
  function hashToPath(h) {
    h = (h || '').replace(/^#/, '');
    if (!h) return '/home';
    if (h.startsWith('/')) return h;
    const [name, ...rest] = h.split('-');
    return '/' + name + (rest.length ? '/' + rest.join('-') : '');
  }

  function route(raw) {
    const [path, qs = ''] = raw.split('?');
    const parts = path.split('/').filter(Boolean);
    const name = PAGES[parts[0]] ? parts[0] : 'home';
    view.onclick = null;
    view._rerender = null;
    tabbar.classList.remove('hidden');
    actionbar.style.display = 'none';
    actionbar.innerHTML = '';
    view.scrollTop = 0;
    PAGES[name](parts[1] ? decodeURIComponent(parts[1]) : '', new URLSearchParams(qs));
    if (!new URLSearchParams(qs).get('new')) view.scrollTop = 0;
    $$('.tab', tabbar).forEach(t => t.classList.toggle('active', t.dataset.tab === TAB_OF[name]));
    if (typeof setCompact === 'function') setCompact(false);
    positionLens();
    const plain = name + (name === 'r' && parts[1] ? '-' + parts[1] : '');
    try { history.replaceState(null, '', '#' + plain); } catch (e) { /* 忽略 */ }
  }

  /* 全局点击：跳转 / 返回 / 放大图片 / 删除评价 等 */
  document.addEventListener('click', e => {
    const zoom = e.target.closest('[data-zoom]');
    if (zoom) {
      $('#lbContent').innerHTML = zoom.outerHTML.replace(' data-zoom="1"', '');
      $('#lightbox').classList.add('show');
      return;
    }
    if (e.target.closest('#lightbox')) { $('#lightbox').classList.remove('show'); return; }

    const del = e.target.closest('[data-del]');
    if (del) {
      ask('确定删除这条评价吗？').then(ok => {
        if (!ok) return;
        save(LS.reviews, myReviews().filter(r => r.id !== del.dataset.del));
        toast('已删除');
        if (view._rerender) view._rerender();
      });
      return;
    }

    const act = e.target.closest('[data-act]');
    if (act) {
      const a = act.dataset.act;
      if (a === 'back') {
        goBack();
      } else if (a === 'loc') {
        toast('当前城市：庆州（原型仅支持庆州）');
      } else if (a === 'nick') {
        ask('修改昵称（最多 16 字）', { input: nick() }).then(v => {
          if (v && v.trim()) { save(LS.nick, v.trim().slice(0, 16)); pageMe(); toast('昵称已更新'); }
        });
      } else if (a === 'clear') {
        ask('将删除本机保存的评价、收藏和昵称，确定吗？').then(ok => {
          if (!ok) return;
          [LS.reviews, LS.favs, LS.nick].forEach(k => { try { localStorage.removeItem(k); } catch (err) { /* 忽略 */ } });
          toast('已清除本机数据');
          pageMe();
        });
      }
      return;
    }

    const link = e.target.closest('a[href^="#/"]');
    if (link) { e.preventDefault(); go(link.getAttribute('href')); return; }

    const target = e.target.closest('[data-go]');
    if (target) go(target.dataset.go);
  });

  /* 电脑端左侧说明 */
  $('#sideNote').innerHTML = `${mascot()}<h2>诺里 NOLI</h2>
    <p>面向东国大学 WISE 校区中国留学生的中文餐厅点评 App · 手机网页原型</p>
    <p>试试：附近找店筛选 → 进入详情 → 写一条评价（保存在本机浏览器）</p>
    <p class="small">※ 所有餐厅与评价均为示例数据，不是真实商户信息。</p>`;

  /* ================= 底部导航：液态玻璃泡 =================
     用弹簧物理驱动，位置、宽度、拉伸都是连续的，可以随时被打断：
     - 点击：玻璃泡带一点回弹滑过去，移动时被拉长
     - 按住拖动：玻璃泡鼓起来变成“放大镜”，跟着手指走，经过的图标被放大；松手吸附到最近一项
     - 往下滚动页面：导航栏收成小胶囊；往上滚或回到顶部时展开
     中间的“发布”按钮不参与吸附，点它照常进入发布页。 */
  tabbar.insertAdjacentHTML('afterbegin', '<span class="tab-lens" aria-hidden="true"><i class="tab-shine"></i></span>');
  const lens = $('.tab-lens', tabbar);
  const lensTabs = () => $$('.tab:not(.tab-post)', tabbar);
  const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const L = { x: 0, w: 0, vx: 0, vw: 0, tx: 0, tw: 0, p: 1, vp: 0, tp: 1, ready: false, raf: 0, last: 0, follow: 0 };
  let drag = null, suppressClick = false;

  function lensTarget() {
    const t = lensTabs().find(x => x.classList.contains('active'));
    return t ? { x: t.offsetLeft, w: t.offsetWidth } : null;
  }
  function kick() {
    if (L.raf) return;
    L.last = performance.now();
    L.raf = requestAnimationFrame(step);
  }
  function step(now) {
    const dt = Math.min(Math.max((now - L.last) / 1000, 0), 1 / 30);
    L.last = now;
    // 导航栏在伸缩时，目标位置跟着实时更新
    if (L.follow > now && !drag) { const t = lensTarget(); if (t) { L.tx = t.x; L.tw = t.w; } }
    const K = drag ? 560 : 320, D = drag ? 40 : 23;          // 拖动时更跟手，松手后带一点回弹
    L.vx += (K * (L.tx - L.x) - D * L.vx) * dt; L.x += L.vx * dt;
    L.vw += (360 * (L.tw - L.w) - 30 * L.vw) * dt; L.w += L.vw * dt;
    L.vp += (460 * (L.tp - L.p) - 20 * L.vp) * dt; L.p += L.vp * dt;
    render();
    const settled = !drag && L.follow < now &&
      Math.abs(L.tx - L.x) < 0.3 && Math.abs(L.vx) < 5 &&
      Math.abs(L.tw - L.w) < 0.3 && Math.abs(L.vw) < 5 &&
      Math.abs(L.tp - L.p) < 0.002 && Math.abs(L.vp) < 0.03;
    if (settled) {
      L.x = L.tx; L.w = L.tw; L.p = L.tp; L.vx = L.vw = L.vp = 0;
      render(); L.raf = 0; return;
    }
    L.raf = requestAnimationFrame(step);
  }
  function render() {
    const sx = 1 + Math.min(Math.abs(L.vx) / 2200, 0.38);   // 移动越快拉得越长
    const sy = 1 - (sx - 1) * 0.45;                          // 横向拉长时纵向略微压扁
    lens.style.width = L.w.toFixed(2) + 'px';
    lens.style.transform = `translateX(${L.x.toFixed(2)}px) scale(${(sx * L.p).toFixed(4)}, ${(sy * L.p).toFixed(4)})`;
    // 高光跟着位置和速度移动
    const barW = tabbar.clientWidth || 1;
    const shine = 25 + (L.x + L.w / 2) / barW * 50 - Math.max(-14, Math.min(14, L.vx / 50));
    lens.style.setProperty('--shine-x', shine.toFixed(1) + '%');
    // 按住时，玻璃泡经过的图标被放大，像透过放大镜
    const cx = L.x + L.w / 2, mag = Math.max(0, Math.min(1, (L.p - 1) / 0.14));
    lensTabs().forEach(t => {
      const d = Math.abs(t.offsetLeft + t.offsetWidth / 2 - cx);
      const m = mag > 0.01 ? 1 + 0.18 * mag * Math.max(0, 1 - d / (L.w * 0.9)) : 1;
      t.style.setProperty('--mag', m.toFixed(3));
    });
  }
  function positionLens(instant) {
    requestAnimationFrame(() => {
      const t = lensTarget();
      if (!t || tabbar.classList.contains('hidden')) { lens.style.opacity = '0'; return; }
      lens.style.opacity = '1';
      L.tx = t.x; L.tw = t.w;
      if (!L.ready || instant === true || reduceMotion) {
        L.x = t.x; L.w = t.w; L.vx = L.vw = 0; L.ready = true; render(); return;
      }
      kick();
    });
  }
  function nearestTab(cx) {
    let best = null, bd = Infinity;
    lensTabs().forEach(t => {
      const d = Math.abs(t.offsetLeft + t.offsetWidth / 2 - cx);
      if (d < bd) { bd = d; best = t; }
    });
    return best;
  }
  const barX = clientX => clientX - tabbar.getBoundingClientRect().left;

  tabbar.addEventListener('pointerdown', e => {
    if (e.button > 0 || e.target.closest('.tab-post')) return;
    drag = { startX: e.clientX, moved: false, under: null };
    if (!reduceMotion) { L.tp = 1.06; kick(); }              // 一按下，玻璃泡轻轻鼓起来
  });
  tabbar.addEventListener('pointermove', e => {
    if (!drag) return;
    if (!drag.moved && Math.abs(e.clientX - drag.startX) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      tabbar.classList.add('dragging');
      lens.style.opacity = '1';
      L.tp = reduceMotion ? 1 : 1.14;
      // 真正开始拖动后才接管手指，这样普通点击不受影响
      try { tabbar.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
    }
    const w = L.tw || L.w || 60, pad = 5;
    const min = pad, max = tabbar.clientWidth - pad - w;
    let x = barX(e.clientX) - w / 2;
    if (x < min) x = min - Math.min((min - x) * 0.2, 10);     // 拖出两头有橡皮筋阻力，最多多走 10px
    if (x > max) x = max + Math.min((x - max) * 0.2, 10);
    L.tx = x;
    if (reduceMotion) { L.x = x; render(); } else kick();
    const t = nearestTab(x + w / 2);
    if (t !== drag.under) {
      lensTabs().forEach(x2 => x2.classList.toggle('under', x2 === t));
      drag.under = t;
      try { if (navigator.vibrate) navigator.vibrate(6); } catch (err) { /* 忽略 */ }
    }
  });
  function endDrag(e, cancelled) {
    if (!drag) return;
    const d = drag; drag = null;
    try { tabbar.releasePointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
    tabbar.classList.remove('dragging');
    lensTabs().forEach(t => t.classList.remove('under'));
    L.tp = 1; kick();
    if (!d.moved) return;                                     // 普通点击：交给点击处理
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 350);
    const t = !cancelled && nearestTab(L.x + L.w / 2);
    if (t && !t.classList.contains('active')) go(t.getAttribute('href'));
    else positionLens();
  }
  tabbar.addEventListener('pointerup', e => endDrag(e, false));
  tabbar.addEventListener('pointercancel', e => endDrag(e, true));
  // 拖动结束后浏览器还会补发一次点击，拦掉它
  tabbar.addEventListener('click', e => {
    if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; }
  }, true);
  window.addEventListener('resize', () => positionLens(true));

  /* 往下滚收起成小胶囊，往上滚展开 */
  let lastTop = 0;
  function setCompact(on) {
    if (tabbar.classList.contains('compact') === on) return;
    tabbar.classList.toggle('compact', on);
    L.follow = performance.now() + 650;
    kick();
  }
  view.addEventListener('scroll', () => {
    const top = view.scrollTop, dy = top - lastTop;
    lastTop = top;
    if (tabbar.classList.contains('hidden') || drag) return;
    if (top > 120 && dy > 6) setCompact(true);
    else if (dy < -6 || top < 60) setCompact(false);
  }, { passive: true });

  /* 离线缓存：放到网上（https）以后才会启用，双击本地文件打开时自动跳过 */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* 注册失败不影响使用 */ }); });
  }
  // 从桌面图标打开时（独立 App 模式）给页面加个标记，样式里可以单独调整
  const standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  if (standalone) document.documentElement.classList.add('standalone');

  applyTheme();
  applyGlass();
  go(hashToPath(location.hash));
})();

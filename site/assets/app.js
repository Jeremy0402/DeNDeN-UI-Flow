/* =========================================================================
   DeNDeN UI Flow 圖解（前端）
   不需要建置工具或套件；資料來自 data/flows.js（window.HC_DATA，由 scripts/build.mjs 產生）
   網址：#/                            首頁（所有入口）
         #/f/<教學>/<流程>/<第幾步>      逐步看
         #/f/<教學>/<流程>/all          整頁看（所有步驟與說明一次列出）
         #/f/<教學>/<流程>/video/<第幾支> 實測影片
         #/f/<教學>/<流程>/faq/<第幾題>   常見問題
         #/e/<第幾個>                   看畫面找問題
         #/s/<關鍵字>                   搜尋結果
   ========================================================================= */
(() => {
  'use strict';

  const D = window.HC_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* 無痕模式存不了，不影響使用 */ } },
  };


  /* ---------- 線條圖示（與 AI-Knowledge-Base、AmpGO-Campaign-Catalog 同一套，單色、跟著文字顏色） ---------- */
  const ICONS = {
    phone: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    arrowDown: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    steps: '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="10 9 13 12 10 15"/>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    chevL: '<polyline points="15 18 9 12 15 6"/>',
    chevR: '<polyline points="9 18 15 12 9 6"/>',
    chevD: '<polyline points="6 9 12 15 18 9"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  };
  const ic = (name) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

  /* ---------- 資料 ---------- */
  const chMap = Object.fromEntries(D.channels.map((c) => [c.id, c]));
  const flows = D.flows;
  let channel = store.get('uf.channel') || 'all';
  if (channel !== 'all' && !chMap[channel]) channel = 'all';
  const inCh = (f) => channel === 'all' || f.channel === channel;
  const plain = (runs) => (runs || []).map((r) => r.s).join('');
  const flowHref = (f, pos) => `#/f/${f.gid}/${encodeURIComponent(f.title)}${pos ? `/${pos}` : ''}`;
  const findFlow = (gid, title) => flows.find((f) => f.gid === gid && f.title === title);
  // 內容搬家或合併後的舊網址（content/site.json 的 redirects）
  const redirectFlow = (gid, title) => {
    const to = (D.redirects || {})[`${gid}/${title}`] || (D.redirects || {})[gid];
    if (!to) return null;
    const [g, ...t] = to.split('/');
    return findFlow(g, t.join('/'));
  };
  // 檢視方式：逐步看（一次一個畫面）／整頁看（所有步驟一次列出，適合客服快速掃描、複製說明）
  let mode = store.get('uf.mode') === 'page' ? 'page' : 'step';
  // 最近看過的流程（只存在這台瀏覽器）
  const recent = (() => { try { return JSON.parse(store.get('uf.recent') || '[]').filter((id) => flows.some((f) => f.id === id)); } catch { return []; } })();
  const touchRecent = (f) => { const k = recent.indexOf(f.id); if (k >= 0) recent.splice(k, 1); recent.unshift(f.id); recent.length = Math.min(recent.length, 6); store.set('uf.recent', JSON.stringify(recent)); };
  // 通路標記：有 emoji 就用 emoji（與其他渲染器一致），沒有才退回色點
  const chMark = (c) => (c.logo ? `<img class="ch-logo" src="${esc(c.logo)}" alt="" width="20" height="20">` : c.emoji ? `<span class="ch-emoji" aria-hidden="true">${c.emoji}</span>` : `<span class="ch-dot" style="--ch:${c.color}"></span>`);
  const thumb = (im) => (im ? im.th || im.src : '');
  const stepTitle = (f, i) => plain(f.steps[i].title) || (f.steps.length === 1 ? f.title : `第 ${i + 1} 個畫面`);
  const stepNo = (f, i) => f.steps[i].label || String(i + 1);
  // 截圖呈現方式：手機截圖固定同樣寬度；比手機螢幕長的，在同樣大小的框裡捲動；寬圖不裁切
  const shotKind = (im) => { const r = im.h && im.w ? im.h / im.w : 2.165; return r > 2.3 ? 'long' : r < 1.3 ? 'wide' : 'phone'; };
  const KIND = {
    trouble: { h: '異常排解', hint: '充電或付款不順時，照步驟處理' },
    flow: { h: '操作流程', hint: '一般使用時會看到的畫面' },
    info: { h: '說明與常見問題', hint: '' },
  };
  const KINDS = ['trouble', 'flow', 'info'];
  const flowMeta = (f) => [f.steps.length ? `${f.steps.length} 步` : '文字說明', f.videos?.length && '影片', f.faq.length && `${f.faq.length} 題問答`].filter(Boolean).join('・');

  /* ---------- 文字 ---------- */
  function inline(text) {
    let h = esc(text);
    h = h.replace(/(https?:\/\/[^\s<>「」，。）)]+)/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
    h = h.replace(/【([^】\n]{1,40})】/g, (all, x) => (x.length > 14 ? `<strong>【${x}】</strong>` : `<span class="ui">${x}</span>`));
    // 連結只來自 Lark 文件上設定的超連結（與底表一致），不再依文字自動比對加連結
    return h;
  }
  const runsHTML = (runs) => (runs || []).map((r) => {
    let h = r.href
      ? `<a href="${esc(r.href)}"${/^https?:/.test(r.href) ? ' target="_blank" rel="noopener"' : ''}>${esc(r.s)}</a>`
      : inline(r.s);
    if (r.b) h = `<strong>${h}</strong>`;
    if (r.mark) h = `<mark>${h}</mark>`;
    return h;
  }).join('');

  function blocksHTML(blocks) {
    return (blocks || []).map((b) => {
      const ind = b.ind ? ` class="ind-${Math.min(b.ind, 2)}"` : '';
      if (b.t === 'p') return `<p${ind}>${runsHTML(b.r)}</p>`;
      if (b.t === 'h') return `<h3>${runsHTML(b.r)}</h3>`;
      if (b.t === 'tip') return `<div class="callout"><span class="callout-ic">${ic('bulb')}</span><div>${runsHTML(b.r.map((x) => ({ ...x, s: x.s.replace(/\n\s*💡\s*/g, '\n') })))}</div></div>`;
      if (b.t === 'warn') return `<div class="callout warn"><span class="callout-ic">${ic('alert')}</span><div>${runsHTML(b.r)}</div></div>`;
      if (b.t === 'ul' || b.t === 'ol') {
        return `<${b.t}${ind}>${b.items.map((it) => `<li${it.n ? ` value="${it.n}"` : ''}>${runsHTML(it.r)}${it.kids ? blocksHTML(it.kids) : ''}</li>`).join('')}</${b.t}>`;
      }
      if (b.t === 'img') {
        const dims = b.w ? ` width="${b.w}" height="${b.h}"` : '';
        const img = `<img src="${esc(b.big ? b.src : thumb(b))}" alt="${esc(b.caption || '')}"${dims} loading="lazy" decoding="async">`;
        return `<figure class="blk-img${b.big ? ' big' : ''}"><button type="button" data-zoom="${esc(b.src)}" data-cap="${esc(b.caption || '')}" aria-label="放大圖片">${img}</button>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
      }
      if (b.t === 'youtube') return `<figure class="blk-video yt"><iframe src="https://www.youtube-nocookie.com/embed/${esc(b.id)}?rel=0&playsinline=1" title="${esc(b.name || '影片')}" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><figcaption><a href="https://www.youtube.com/shorts/${esc(b.id)}" target="_blank" rel="noopener">在 YouTube 開啟</a></figcaption></figure>`;
      return '';
    }).join('');
  }

  // 複製給用戶用的純文字（貼到 LINE、客服系統）
  function blocksText(blocks, pre = '') {
    return (blocks || []).flatMap((b) => {
      if (b.t === 'p' || b.t === 'h') return [pre + plain(b.r)];
      if (b.t === 'tip') return [`${pre}💡 ${plain(b.r)}`];
      if (b.t === 'warn') return [`${pre}⚠️ ${plain(b.r)}`];
      if (b.t === 'ul' || b.t === 'ol') return b.items.flatMap((it, k) => [`${pre}${b.t === 'ol' ? `${it.n || k + 1}. ` : '・'}${plain(it.r)}`, ...(it.kids ? [blocksText(it.kids, `${pre}　`)] : [])]);
      return [];
    }).filter((x) => x.trim()).join('\n');
  }
  const stepText = (f, k) => {
    const st = f.steps[k];
    const body = blocksText(st.body);
    return `${stepNo(f, k)}. ${stepTitle(f, k)}${body ? `\n${body}` : ''}`;
  };
  function flowText(f) {
    const out = [`【${f.title}】`];
    if (f.intro.length) out.push(blocksText(f.intro));
    f.chapters.forEach((c) => {
      if (c.title && f.chapters.length > 1) out.push('', `■ ${c.title}`);
      for (let k = c.start; k <= c.end; k++) out.push(stepText(f, k));
    });
    return out.join('\n');
  }

  const faqText = (it) => `Q：${it.q}\nA：${blocksText(it.a)}`;
  function faqHTML(f, open) {
    let last = null;
    return f.faq.map((it, k) => {
      const g = it.group && it.group !== last ? `<div class="faq-group">${esc(it.group)}</div>` : '';
      last = it.group || last;
      return `${g}<details class="faq" id="q${k + 1}"${k === open ? ' open' : ''}><summary>${inline(it.q)}</summary><div class="qa"><div class="prose">${blocksHTML(it.a)}</div>${copyBtn('data-copyfaq', k, '複製問答')}</div></details>`;
    }).join('');
  }

  /* ---------- 共用元件 ---------- */
  // 資料更新時間：Lark 內容最後一次有變動的時間（build 時比對內容指紋產生，見 scripts/build.mjs）。
  // 舊版資料沒有 updatedAt 時退回 builtAt
  const UPDATED_AT = new Date(D.updatedAt || D.builtAt);
  const pad2 = (n) => String(n).padStart(2, '0');
  const fmtDay = (d) => `${pad2(d.getMonth() + 1)}/${pad2(d.getDate())}`;
  const fmtStamp = (d) => (isNaN(d) ? '未知' : `${fmtDay(d)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`);
  const note = () => (D.site.banner ? `<p class="note">${ic('info')}<span>${esc(D.site.banner)}</span></p>` : '');
  const footer = () => `<footer class="footer">${note()}<p>資料更新於 ${esc(fmtStamp(UPDATED_AT))}（Lark 內容最後一次變動的時間）</p></footer>`;
  const QUICK = ['無法拔槍', '扣款失敗', '發票', '隨插即充', '抽獎', 'QR Code', '折扣券', '錯誤畫面'];

  const copyBtn = (attr, val, label, cls = 'mini') => `<button type="button" class="${cls}" ${attr}="${esc(val)}">${ic('copy')}<span>${label}</span></button>`;
  const linkBtn = (href, label = '複製連結', cls = 'mini') => `<button type="button" class="${cls}" data-copy="${esc(href)}">${ic('link')}<span>${label}</span></button>`;
  const chSeg = () => (D.channels.length > 1 ? `<div class="seg ch-seg" role="group" aria-label="通路">${[{ id: 'all', name: '全部' }, ...D.channels].map((c) => `<button type="button" data-ch="${c.id}" aria-pressed="${channel === c.id}">${c.color ? chMark(c) : ''}<span>${esc(c.name)}</span></button>`).join('')}</div>` : '');

  // 一張截圖。full＝載入原圖（逐步看），否則用縮圖（整頁看）
  function shotHTML(im, alt, { full = false, no = 0, lazy = true } = {}) {
    const kind = shotKind(im);
    const cap = `${alt}${im.caption ? `：${im.caption}` : ''}`;
    return `<figure class="ph ${kind}"><div class="ph-view"${full ? ` style="background-image:url('${esc(thumb(im))}')"` : ''}><button type="button" data-zoom="${esc(im.src)}" data-cap="${esc(cap)}" aria-label="放大畫面：${esc(cap)}"><img src="${esc(full ? im.src : thumb(im))}" alt="${esc(cap)}"${im.w ? ` width="${im.w}" height="${im.h}"` : ''}${lazy ? ' loading="lazy"' : ''} decoding="async"></button></div>
      ${kind === 'long' ? `<span class="ph-more">${ic('arrowDown')}往下捲看完整畫面</span>` : ''}${no || im.caption ? `<figcaption>${no ? `<b>${no}</b>` : ''}${esc(im.caption || '')}</figcaption>` : ''}</figure>`;
  }

  /* ---------- 首頁：所有入口放在同一個畫面 ---------- */
  function flowCard(f) {
    const desc = plain((f.intro.find((b) => b.r) || (f.blocks || []).find((b) => b.r) || {}).r).split('\n')[0];
    return `<a class="fcard" href="${flowHref(f)}">
      <span class="fc-txt"><strong>${esc(f.title)}</strong>${desc ? `<span class="fc-desc">${esc(desc)}</span>` : ''}<span class="fc-meta">${channel === 'all' && D.channels.length > 1 ? chMark(chMap[f.channel]) : ''}${esc(flowMeta(f))}</span></span>
      <span class="fc-img${f.cover ? '' : ' none'}">${f.cover ? `<img src="${esc(f.cover)}" alt="" loading="lazy">` : ic('file')}</span></a>`;
  }

  const lookupsInCh = () => D.lookups.filter((l) => inCh(flows.find((f) => f.id === l.flow)));
  const lookupTile = (l, k, on) => `<a class="tile${on ? ' on' : ''}" href="#/e/${k}"${on ? ' aria-current="true"' : ''}><span class="tile-img" style="--fy:${l.focus ?? 40}%${l.focus === undefined ? '' : ';--z:1'}"><img src="${esc(thumb(l.img))}" alt="" loading="lazy"></span><span class="tile-t">${esc(l.title.replace(/^【[^】]+】/, ''))}</span></a>`;

  const recentFlows = () => recent.map((id) => flows.find((f) => f.id === id)).filter((f) => f && inCh(f));

  function viewHome() {
    const ls = lookupsInCh();
    const rec = recentFlows().slice(0, 4);
    const sections = KINDS.map((k) => {
      const list = flows.filter((f) => inCh(f) && f.kind === k);
      return list.length ? `<section class="sec"><div class="sec-h"><h2>${KIND[k].h}</h2><span>${KIND[k].hint}</span></div><div class="cards">${list.map(flowCard).join('')}</div></section>` : '';
    }).join('');
    return `<div class="wrap home">
      <div class="home-h"><div><h1>${esc(D.site.subtitle || D.site.title)}</h1>${note()}</div>${chSeg()}</div>
      <div class="chips"><span class="chips-l">常查</span>${QUICK.map((q) => `<a href="#/s/${encodeURIComponent(q)}">${esc(q)}</a>`).join('')}</div>
      ${rec.length ? `<div class="chips"><span class="chips-l">最近</span>${rec.map((f) => `<a href="${flowHref(f)}">${esc(f.title)}</a>`).join('')}</div>` : ''}
      ${ls.length ? `<section class="sec"><div class="sec-h"><h2>用戶停在哪個畫面？</h2><span>點一樣的畫面，直接看原因和處理方式</span></div><div class="tiles">${ls.map((l, k) => lookupTile(l, k)).join('')}</div></section>` : ''}
      ${sections || `<div class="empty"><div class="big">${ic('inbox')}</div>這個通路目前還沒有流程</div>`}
      <footer class="footer"><p>資料更新於 ${esc(fmtStamp(UPDATED_AT))}（Lark 內容最後一次變動的時間）</p></footer></div>`;
  }

  /* ---------- 流程頁：左邊步驟目錄，右邊畫面與說明 ---------- */
  const modeSeg = (f, r) => `<div class="seg mode-seg" role="group" aria-label="檢視方式">
      <a href="${flowHref(f, typeof r.pos === 'number' ? r.pos : 1)}" data-mode="step" aria-pressed="${r.tab === 'step'}">逐步看</a>
      <a href="${flowHref(f)}/all${typeof r.pos === 'number' && r.pos > 1 ? `/${r.pos}` : ''}" data-mode="page" aria-pressed="${r.tab === 'all'}">整頁看</a></div>`;

  function tocHTML(f, r) {
    const item = (href, on, no, label, key) => `<a class="toc-i${on ? ' on' : ''}" href="${href}" data-toc="${key}"${on ? ' aria-current="step"' : ''}><span class="n">${no}</span><span>${label}</span></a>`;
    const steps = f.chapters.map((c) => {
      const rows = [];
      for (let k = c.start; k <= c.end; k++) rows.push(item(r.tab === 'all' ? `${flowHref(f)}/all/${k + 1}` : flowHref(f, k + 1), r.tab === 'step' && r.pos === k + 1, esc(stepNo(f, k)), esc(stepTitle(f, k)), k + 1));
      return `${c.title && f.chapters.length > 1 ? `<div class="toc-h">${esc(c.title)}</div>` : ''}${rows.join('')}`;
    }).join('');
    const more = [
      ...(f.steps.length ? f.videos || [] : []).map((v, k) => item(`${flowHref(f)}/video/${k + 1}`, r.tab === 'video' && r.sub === k, ic('play'), esc(v.name || '實測影片'), `v${k}`)),
      f.steps.length && f.faq.length ? item(`${flowHref(f)}/faq`, r.tab === 'faq', ic('chat'), `常見問題<small>${f.faq.length}</small>`, 'faq') : '',
    ].join('');
    return `${steps}${more ? `<div class="toc-h">更多</div>${more}` : ''}`;
  }

  // 複製、換步驟時只換右半邊，目錄的捲動位置和鍵盤焦點都留著
  function stepHTML(f, r) {
    const n = f.steps.length;
    const i = r.pos - 1;
    const st = f.steps[i];
    const ch = f.chapters[st.ch];
    const alt = `${stepNo(f, i)}. ${stepTitle(f, i)}`;
    const many = st.imgs.length;
    const count = st.label ? `步驟 ${st.label} / ${f.steps[n - 1].label}` : `步驟 ${i + 1} / ${n}`;
    const nf = nextFlow(f);
    const next = i < n - 1
      ? `<a class="btn primary go" href="${flowHref(f, i + 2)}"><span><small>下一步</small>${esc(stepTitle(f, i + 1))}</span>${ic('chevR')}</a>`
      : nf ? `<a class="btn go" href="${flowHref(nf)}"><span><small>這個流程看完了，接著看</small>${esc(nf.title)}</span>${ic('chevR')}</a>` : '';
    return `<article class="stp n${Math.min(many, 3)}" data-kind="${many === 1 ? shotKind(st.imgs[0]) : ''}">
      ${many ? `<div class="shots" id="stage"${many > 1 ? ' data-many' : ''}>${st.imgs.map((im, k) => shotHTML(im, alt, { full: true, no: many > 1 ? k + 1 : 0, lazy: false })).join('')}</div>` : ''}
      <header class="stp-h"><div class="eyebrow">${ch.title && f.chapters.length > 1 ? `<b>${esc(ch.title)}</b>` : ''}<span>${count}</span></div><h2>${st.title ? runsHTML(st.title) : esc(stepTitle(f, i))}</h2></header>
      <div class="stp-b">
        <div class="prose">${blocksHTML(st.body)}${i === ch.end ? blocksHTML(ch.outro) : ''}</div>
        <div class="acts">${copyBtn('data-copystep', i, '複製說明', 'mini strong')}${linkBtn(flowHref(f, i + 1))}</div>
        ${i === 0 && f.intro.length ? `<div class="aside prose"><div class="t">關於這個流程</div>${blocksHTML(f.intro)}</div>` : ''}
        ${i === ch.start && ch.intro.length ? `<div class="aside prose"><div class="t">先了解</div>${blocksHTML(ch.intro)}</div>` : ''}
        <nav class="pager" aria-label="換步驟"><a class="btn icon${i ? '' : ' off'}" href="${i ? flowHref(f, i) : '#'}" aria-label="上一步"${i ? '' : ' aria-disabled="true" tabindex="-1"'}>${ic('chevL')}</a>${next}</nav>
      </div></article>`;
  }

  function boardHTML(f) {
    const firstUse = new Map();   // 同一條流程裡重複出現的截圖，只在第一次完整顯示
    const chapters = f.chapters.map((c) => {
      const cards = [];
      for (let k = c.start; k <= c.end; k++) {
        const s = f.steps[k];
        const alt = `${stepNo(f, k)}. ${stepTitle(f, k)}`;
        const shots = s.imgs.map((im, j) => {
          const seen = firstUse.get(im.src);
          if (seen === undefined) { firstUse.set(im.src, k); return shotHTML(im, alt, { no: s.imgs.length > 1 ? j + 1 : 0 }); }
          return `<button type="button" class="same" data-zoom="${esc(im.src)}" data-cap="${esc(alt)}">${ic('phone')}<span>畫面和步驟 ${esc(stepNo(f, seen))} 相同，點一下看圖</span></button>`;
        }).join('');
        cards.push(`<article class="bd bd-${Math.min(s.imgs.length, 3)}" id="s${k + 1}">
          ${shots ? `<div class="bd-shots">${shots}</div>` : ''}
          <div class="bd-txt"><h3><span class="n">${esc(stepNo(f, k))}</span><span>${s.title ? runsHTML(s.title) : esc(stepTitle(f, k))}</span></h3>
          <div class="prose">${blocksHTML(s.body)}</div>${copyBtn('data-copystep', k, '複製')}</div></article>`);
      }
      return `<section class="bd-ch">${c.title && f.chapters.length > 1 ? `<h2>${esc(c.title)}</h2>` : ''}
        ${c.intro.length ? `<div class="aside prose">${blocksHTML(c.intro)}</div>` : ''}
        <div class="bd-grid">${cards.join('')}</div>${c.outro.length ? `<div class="prose bd-out">${blocksHTML(c.outro)}</div>` : ''}</section>`;
    }).join('');
    return `<div class="board"><div class="acts bar">${copyBtn('data-copyall', 1, `複製全部 ${f.steps.length} 步`, 'mini strong')}${linkBtn(`${flowHref(f)}/all`)}</div>
      ${f.intro.length ? `<div class="prose lead">${blocksHTML(f.intro)}</div>` : ''}${chapters}
      ${f.faq.length ? `<section class="bd-ch" id="faq"><h2>常見問題</h2><div class="faqs">${faqHTML(f)}</div></section>` : ''}</div>`;
  }

  function videoHTML(f, k) {
    const v = f.videos[k];
    const name = v.name || '實測影片';
    return `<article class="stp n1"><div class="shots"><figure class="ph phone video"><div class="ph-view" id="vframe"><button type="button" data-play="${esc(v.id)}" data-name="${esc(`${f.title}・${name}`)}" aria-label="播放：${esc(name)}">${f.cover ? `<img src="${esc(f.cover)}" alt="">` : ''}<span class="play">${ic('play')}</span></button></div></figure></div>
      <header class="stp-h"><div class="eyebrow"><span>影片</span></div><h2>${esc(name)}</h2></header>
      <div class="stp-b"><div class="prose"><p>${esc(f.title)}的實際操作錄影，點畫面開始播放。</p></div>
        <div class="acts"><button type="button" class="mini strong" data-copyurl="https://www.youtube.com/shorts/${esc(v.id)}">${ic('link')}<span>複製影片連結</span></button><a class="mini" href="https://www.youtube.com/shorts/${esc(v.id)}" target="_blank" rel="noopener">在 YouTube 開啟</a></div></div></article>`;
  }

  // 沒有截圖步驟：直接當文章看
  const articleHTML = (f, r) => `<article class="article"><h2>${esc(f.title)}</h2><div class="acts bar">${f.blocks?.length ? copyBtn('data-copyarticle', 1, '複製全文', 'mini strong') : ''}${linkBtn(flowHref(f))}</div>
      ${f.blocks?.length ? `<div class="prose">${blocksHTML(f.blocks)}</div>` : ''}${f.faq.length ? `<div class="faqs">${faqHTML(f, r.tab === 'faq' ? r.sub : -1)}</div>` : ''}</article>`;

  const nextFlow = (f) => { const same = flows.filter((x) => x.gid === f.gid); return same[same.indexOf(f) + 1]; };
  const mainHTML = (f, r) => (!f.steps.length ? articleHTML(f, r)
    : r.tab === 'all' ? boardHTML(f)
      : r.tab === 'video' ? videoHTML(f, r.sub)
        : r.tab === 'faq' ? `<div class="faqs solo"><h2>常見問題</h2>${faqHTML(f, r.sub)}</div>`
          : stepHTML(f, r));

  // 手機底部操作列：上一步／目錄／下一步
  function barHTML(f, r) {
    if (!f.steps.length) return '';
    const mid = (label) => `<button type="button" class="mid" data-sheet="1" aria-haspopup="dialog">${label}${ic('list')}</button>`;
    if (r.tab !== 'step') return mid('步驟目錄');
    const i = r.pos - 1, n = f.steps.length;
    const nf = nextFlow(f);
    return `<a class="btn icon${i ? '' : ' off'}" href="${i ? flowHref(f, i) : '#'}" aria-label="上一步">${ic('chevL')}</a>${mid(`${esc(stepNo(f, i))} / ${esc(f.steps[n - 1].label || n)}`)}
      ${i < n - 1 ? `<a class="btn primary" href="${flowHref(f, i + 2)}">下一步${ic('chevR')}</a>` : nf ? `<a class="btn primary" href="${flowHref(nf)}">下一個流程${ic('chevR')}</a>` : ''}`;
  }

  function viewFlow(f, r) {
    const c = chMap[f.channel];
    const title = `<button type="button" class="fl-title" data-flowmenu="1" aria-haspopup="dialog" title="切換流程"><span>${esc(f.title)}</span>${ic('chevD')}</button>`;
    return `<div class="fl${f.steps.length ? '' : ' plain'}" data-flow="${esc(f.id)}" data-tab="${r.tab}">
      <div class="fl-bar"><a class="back" href="#/" aria-label="回流程總覽">${ic('chevL')}</a>${title}${f.steps.length ? modeSeg(f, r) : ''}</div>
      <aside class="side" id="side" aria-label="步驟目錄">
        <div class="side-h"><a class="back" href="#/">${ic('chevL')}流程總覽</a><h1>${title}</h1><div class="side-m">${c ? `${chMark(c)}${esc(c.name)}・` : ''}${esc(flowMeta(f))}</div>${f.steps.length ? modeSeg(f, r) : ''}</div>
        ${f.steps.length ? `<nav class="toc" id="toc" aria-label="步驟">${tocHTML(f, r)}</nav>` : ''}
        <div class="side-f">${note()}</div>
      </aside>
      <section class="main" id="main">${mainHTML(f, r)}</section>
      <div class="fl-foot">${footer()}</div>
      <div class="mbar" id="mbar">${barHTML(f, r)}</div></div>`;
  }

  // 切換流程的選單（電腦版是下拉選單，手機是底部面板）
  const menuHTML = (cur) => `<div class="menu-h">切換流程</div>${KINDS.map((k) => {
    const list = flows.filter((f) => f.kind === k);
    return list.length ? `<div class="toc-h">${KIND[k].h}</div>${list.map((f) => `<a class="menu-i${f === cur ? ' on' : ''}" href="${flowHref(f)}"${f === cur ? ' aria-current="page"' : ''}>${chMark(chMap[f.channel])}<span>${esc(f.title)}</span><small>${f.steps.length ? `${f.steps.length} 步` : ''}</small></a>`).join('')}` : '';
  }).join('')}`;

  /* ---------- 看畫面找問題 ---------- */
  const lookupText = (l) => `【${l.title.replace(/^【[^】]+】/, '')}】\n${l.cause ? `原因：${l.cause}\n處理方式：${l.fix}` : blocksText(l.body)}`;
  function viewLookup(sel) {
    const ls = lookupsInCh();
    const head = `<div class="home-h"><div><h1>用戶停在哪個畫面？</h1><p class="sub">請用戶傳截圖，或問畫面上的標題，再點一樣的畫面。</p></div>${chSeg()}</div>`;
    if (!ls.length) return `<div class="wrap">${head}<div class="empty"><div class="big">${ic('search')}</div>這個通路目前沒有可以對照的畫面</div></div>`;
    const k = Math.min(Math.max(sel, 0), ls.length - 1);
    const l = ls[k];
    const f = flows.find((x) => x.id === l.flow);
    // 處理方式用流程裡的原文，文件內的連結才點得到（l.fix 是給複製用的純文字）
    const fix = l.cause && f.steps[l.pos - 1].body.filter((b) => b.t === 'p' && !/^\s*原因[：:]/.test(plain(b.r)))
      .map((b, j) => runsHTML(j ? b.r : b.r.map((x, i) => (i ? x : { ...x, s: x.s.replace(/^\s*建議[：:]\s*/, '') })))).join('\n');
    const body = l.cause
      ? `<dl class="kv"><dt>原因</dt><dd>${inline(l.cause)}</dd><dt>怎麼處理</dt><dd>${fix || inline(l.fix)}</dd></dl>`
      : `<div class="prose">${blocksHTML(l.body)}</div>`;
    return `<div class="wrap">${head}
      <div class="lk"><div class="tiles">${ls.map((x, j) => lookupTile(x, j, j === k)).join('')}</div>
        <div class="lk-d" id="lk-d">${shotHTML(l.img, l.title, { full: true, lazy: false })}
          <div class="lk-t"><h2>${esc(l.title.replace(/^【[^】]+】/, ''))}</h2>${body}
          <div class="acts">${copyBtn('data-copylookup', k, '複製說明', 'mini strong')}<a class="mini" href="${flowHref(f, l.pos)}"><span>看完整流程：${esc(f.title)}</span>${ic('chevR')}</a></div></div></div>
      </div>${footer()}</div>`;
  }

  /* ---------- 搜尋 ---------- */
  const PUNCT = /[\s​.,，。、:：;；!！?？()（）「」『』【】\[\]\-_/|｜~～·・'"“”‘’…]+/g;
  const norm = (s) => String(s || '').normalize('NFKC').toLowerCase().replace(PUNCT, '');
  const SYN = (D.synonyms || []).map((g) => g.map(norm).filter(Boolean));
  const FILLER = /(請問|怎麼辦|怎麼|如何|為什麼|為何|能不能|可不可以|是不是|可以|一直|我的|我們|我|你|要|嗎|呢|吧|啊|了|的|啦|喔|耶)/g;
  const textOf = (blocks) => (blocks || []).map((b) => (b.r ? plain(b.r) : b.items ? b.items.map((it) => `${plain(it.r)} ${textOf(it.kids)}`).join(' ') : '')).join(' ');

  const docs = [];
  const addDoc = (d) => { d.nt = norm(d.title); d.nb = norm(d.body); d.all = d.nt + d.nb; docs.push(d); };
  flows.forEach((f) => {
    addDoc({ kind: 'flow', f, title: f.title, body: `${f.guide} ${textOf(f.intro)} ${textOf(f.blocks)} ${f.chapters.map((c) => `${c.title || ''} ${textOf(c.intro)} ${textOf(c.outro)}`).join(' ')}`, href: flowHref(f), img: f.steps[0]?.imgs[0] });
    f.steps.forEach((s, k) => addDoc({ kind: 'step', f, k, title: stepTitle(f, k), body: `${textOf(s.body)} ${s.imgs.map((m) => m.caption || '').join(' ')} ${f.chapters[s.ch].title || ''}`, href: flowHref(f, k + 1), img: s.imgs[0] }));
    f.faq.forEach((q, k) => addDoc({ kind: 'faq', f, k, title: q.q, body: textOf(q.a), href: `${flowHref(f)}/faq/${k + 1}` }));
  });

  function expand(term) {
    const t = norm(term);
    const alts = new Set([t]);
    SYN.forEach((grp) => { if (grp.some((x) => t === x || (x.length >= 2 && t.includes(x)))) grp.forEach((x) => alts.add(x)); });
    return [...alts].filter(Boolean);
  }
  function termScore(d, alts) {
    let best = 0;
    // alts[0] 是使用者打的字，其他是同義詞：打的字直接命中時，排在同義詞命中的前面
    alts.forEach((a, j) => {
      if (d.nt.includes(a)) best = Math.max(best, d.nt === a ? 18 : j ? 10 : 15);
      else if (d.nb.includes(a)) best = Math.max(best, j ? 3 : 5);
    });
    if (best) return best;
    // 模糊比對：去掉口語贅字與疊字（轉圈圈 → 轉圈）後再比，最後才看雙字詞覆蓋率
    const core = alts[0].replace(FILLER, '').replace(/(.)\1+/gu, '$1');
    if (core.length >= 2 && core !== alts[0]) {
      if (d.nt.includes(core)) return 8;
      if (d.nb.includes(core)) return 4;
    }
    if (core.length >= 3) {
      const grams = [];
      for (let j = 0; j < core.length - 1; j++) grams.push(core.slice(j, j + 2));
      const hit = grams.filter((g) => d.all.includes(g)).length / grams.length;
      if (hit >= 0.6) return 1 + 3 * hit;
    }
    return 0;
  }
  function search(q) {
    const terms = q.trim().split(/\s+/).filter(Boolean).map(expand);
    const hits = [];
    for (const d of docs) {
      if (!inCh(d.f)) continue;
      let total = 0;
      let ok = terms.length > 0;
      for (const alts of terms) { const s = termScore(d, alts); if (!s) { ok = false; break; } total += s; }
      if (!ok) continue;
      // 流程名稱就命中時優先；只在內文命中時降權，避免蓋過真正的那一步
      if (d.kind === 'flow') total *= terms.every((alts) => alts.some((a) => d.nt.includes(a))) ? 1.4 : 0.5;
      hits.push({ d, score: total });
    }
    hits.sort((a, b) => b.score - a.score);
    const seen = new Set(hits.filter((h) => h.d.kind === 'step').map((h) => h.d.f.id));
    return {
      list: hits.filter((h) => !(h.d.kind === 'flow' && seen.has(h.d.f.id) && h.score < 14)).slice(0, 40).map((h) => h.d),
      words: [...new Set([q.trim(), ...q.trim().split(/\s+/), ...terms.flat()])].filter(Boolean),
    };
  }
  function highlight(text, words) {
    const ws = [...words].sort((a, b) => b.length - a.length).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!ws.length) return esc(text);
    return String(text).split(new RegExp(`(${ws.join('|')})`, 'gi')).map((p, j) => (j % 2 ? `<mark>${esc(p)}</mark>` : esc(p))).join('');
  }
  function snippet(text, words) {
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    const lower = t.toLowerCase();
    let pos = -1;
    for (const w of words) { const p = lower.indexOf(w.toLowerCase()); if (p >= 0 && (pos < 0 || p < pos)) pos = p; }
    const start = Math.max(0, pos - 30);
    return (start > 0 ? '…' : '') + t.slice(start, start + 110) + (t.length > start + 110 ? '…' : '');
  }
  const hitHTML = (d, words, attrs = '') => {
    const where = d.kind === 'step' ? `${d.f.title}・步驟 ${stepNo(d.f, d.k)}` : d.kind === 'faq' ? `${d.f.title}・常見問題` : `整個流程・${flowMeta(d.f)}`;
    const cover = d.kind === 'flow' ? d.f.cover : d.img && thumb(d.img);
    return `<a class="hit" href="${d.href}"${attrs}><span class="hit-img${cover ? '' : ' none'}">${cover ? `<img src="${esc(cover)}" alt="" loading="lazy">` : ic(d.kind === 'faq' ? 'chat' : 'file')}</span>
      <span class="hit-t"><strong>${highlight(d.title, words)}</strong><span class="hit-s">${highlight(snippet(d.body, words), words)}</span><span class="hit-w">${chMark(chMap[d.f.channel])}${esc(where)}</span></span></a>`;
  };
  function viewSearch(q) {
    const { list, words } = search(q);
    const chName = channel === 'all' ? '' : `（只搜尋 ${chMap[channel].name}）`;
    return `<div class="wrap results"><div class="home-h"><div><h1>「${esc(q)}」</h1><p class="sub">${list.length ? `找到 ${list.length} 個畫面、流程或問答${chName}` : ''}</p></div>${chSeg()}</div>
      ${list.length ? `<div class="hits">${list.map((d) => hitHTML(d, words)).join('')}</div>` : `<div class="empty"><div class="big">${ic('search')}</div>找不到相關內容${chName}。<br>換個說法試試看，例如：${QUICK.slice(0, 4).map((x) => `<a href="#/s/${encodeURIComponent(x)}">${esc(x)}</a>`).join('、')}${channel !== 'all' ? '<br><br><button class="btn" type="button" data-ch="all">改搜尋全部通路</button>' : ''}</div>`}
      ${footer()}</div>`;
  }

  /* ---------- 搜尋面板：打字就出現答案，↑↓ 選、Enter 打開 ---------- */
  let spotAt = 0;
  function renderSpot() {
    const v = $('#q').value.trim();
    spotFor = v;
    const el = $('#spot');
    if (!v) {
      const rec = recentFlows().slice(0, 5);
      el.innerHTML = `<div class="toc-h">常查</div><div class="chips">${QUICK.map((q) => `<a href="#/s/${encodeURIComponent(q)}">${esc(q)}</a>`).join('')}</div>
        ${rec.length ? `<div class="toc-h">最近看過</div>${rec.map((f) => `<a class="menu-i" href="${flowHref(f)}">${chMark(chMap[f.channel])}<span>${esc(f.title)}</span><small>${esc(f.steps.length ? `${f.steps.length} 步` : '')}</small></a>`).join('')}` : ''}`;
      return;
    }
    const { list, words } = search(v);
    spotAt = 0;
    el.innerHTML = list.length
      ? `<div class="hits" role="listbox" aria-label="搜尋結果">${list.slice(0, 7).map((d, k) => hitHTML(d, words, ` role="option" id="hit${k}" aria-selected="${k === 0}"`)).join('')}</div>
        <a class="spot-all" href="#/s/${encodeURIComponent(v)}">看全部 ${list.length} 個結果${ic('chevR')}</a>`
      : `<div class="spot-none">找不到「${esc(v)}」${channel === 'all' ? '，換個說法試試看' : `<button type="button" class="mini" data-ch="all">改搜尋全部通路</button>`}</div>`;
    $('#q').setAttribute('aria-activedescendant', list.length ? 'hit0' : '');
  }
  let spotFor = null;
  // 按 Enter 時，面板內容可能還停在上一個字：先補算，已經是最新的就保留目前選到的那一項
  const renderSpot0 = () => { if (spotFor !== $('#q').value.trim()) renderSpot(); };
  function openSpot(open) {
    if (open) renderSpot();
    $('#spot').hidden = !open;
    $('#q').setAttribute('aria-expanded', String(open));
    if (!open) $('#q').removeAttribute('aria-activedescendant');
  }
  function moveSpot(delta) {
    const opts = [...document.querySelectorAll('#spot [role="option"]')];
    if (!opts.length) return;
    spotAt = (spotAt + delta + opts.length) % opts.length;
    opts.forEach((o, k) => o.setAttribute('aria-selected', String(k === spotAt)));
    opts[spotAt].scrollIntoView({ block: 'nearest' });
    $('#q').setAttribute('aria-activedescendant', opts[spotAt].id);
  }

  /* ---------- 路由 ---------- */
  function parseRoute() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter((x) => x !== '').map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
    if (parts[0] === 'f') {
      let f = findFlow(parts[1], parts[2]);
      const moved = !f && redirectFlow(parts[1], parts[2]);
      if (moved) { f = moved; parts.length = 3; history.replaceState(null, '', flowHref(f)); }
      if (f) {
        const n = f.steps.length;
        const sub = Math.max((Number(parts[4]) || 0) - 1, -1);
        if (parts[3] === 'faq' && f.faq.length) return { view: 'flow', f, tab: 'faq', sub };
        if (!n) return { view: 'flow', f, tab: 'article', sub: -1 };
        if (parts[3] === 'video' && f.videos?.length) return { view: 'flow', f, tab: 'video', sub: Math.min(Math.max(sub, 0), f.videos.length - 1) };
        const at = Math.min(Math.max(Number(parts[3] === 'all' ? parts[4] : parts[3]) || 0, 0), n);
        // 沒指定第幾步：照使用者上次選的檢視方式打開
        if (parts[3] === 'all' || (!at && mode === 'page')) return { view: 'flow', f, tab: 'all', pos: at };
        return { view: 'flow', f, tab: 'step', pos: at || 1 };
      }
    }
    if (parts[0] === 'e') return { view: 'lookup', sel: Number(parts[1]) || 0, picked: parts.length > 1 };
    if (parts[0] === 's') return { view: 'search', q: parts.slice(1).join('/') };
    return { view: 'home' };
  }

  const titleOf = (r) => (r.view === 'flow' ? (r.tab === 'step' ? `${stepTitle(r.f, r.pos - 1)}（${r.f.title} ${stepNo(r.f, r.pos - 1)}/${r.f.steps.at(-1).label || r.f.steps.length}）` : r.tab === 'faq' ? `${r.f.title}・常見問題` : r.f.title)
    : r.view === 'lookup' ? '看畫面找問題' : r.view === 'search' ? `搜尋：${r.q}` : null);

  let lastView = null;
  function render() {
    const r = parseRoute();
    const old = $('.fl');
    const sameFlow = r.view === 'flow' && old?.dataset.flow === r.f.id;
    closeMenus();
    if (r.view === 'flow') touchRecent(r.f);
    document.body.dataset.view = r.view;

    if (sameFlow && (old.dataset.tab === 'all') === (r.tab === 'all')) {
      // 同一條流程換步驟：只換畫面與說明，目錄不重畫
      if (r.tab !== 'all') {
        $('#main').innerHTML = mainHTML(r.f, r);
        $('#mbar').innerHTML = barHTML(r.f, r);
        document.querySelectorAll('.mode-seg').forEach((el) => { el.outerHTML = modeSeg(r.f, r); });
      }
      old.dataset.tab = r.tab;
      markToc(r.tab === 'step' || r.tab === 'all' ? r.pos : r.tab === 'video' ? `v${r.sub}` : r.tab);
    } else {
      $('#app').innerHTML = r.view === 'flow' ? viewFlow(r.f, r) : r.view === 'lookup' ? viewLookup(r.sel) : r.view === 'search' ? viewSearch(r.q) : viewHome();
      if (r.view === 'flow' && r.tab !== 'all') centerToc();
    }

    const title = titleOf(r);
    document.title = title ? `${title}｜${D.site.title}` : D.site.title;
    document.querySelectorAll('.top-nav a').forEach((a) => a.classList.toggle('on', (a.dataset.nav === 'e' && r.view === 'lookup') || (a.dataset.nav === 'home' && r.view === 'home')));
    const q = $('#q');
    if (document.activeElement !== q) q.value = r.view === 'search' ? r.q : '';
    $('#q-clear').hidden = !q.value;

    // 捲動位置：換步驟回到畫面頂端（手機停在流程列，不會再看到頁首）；其他換頁回到最上面
    if (r.view === 'flow' && r.tab === 'all' && r.pos) document.getElementById(`s${r.pos}`)?.scrollIntoView({ block: 'start' });
    else if (sameFlow) { const top = $('.fl').offsetTop; if (scrollY > top) scrollTo(0, top); }
    else if (r.view === 'lookup' && lastView === 'lookup' && r.picked) { if (innerWidth <= 900) $('#lk-d')?.scrollIntoView({ block: 'start' }); }
    else scrollTo(0, 0);
    if (r.view === 'flow' && r.tab === 'faq' && r.sub >= 0) document.getElementById(`q${r.sub + 1}`)?.scrollIntoView({ block: 'center' });
    lastView = r.view;

    spyAt = null;
    if (r.view === 'flow' && r.tab === 'all' && !r.pos) spyBoard();
    if (r.view === 'flow' && r.tab === 'step') {
      // 先載入前後一步的圖，換步驟時不用等
      for (const k of [r.pos, r.pos - 2]) r.f.steps[k]?.imgs.forEach((im) => { new Image().src = im.src; });
    }
  }

  function markToc(key) {
    document.querySelectorAll('#toc .toc-i').forEach((a) => {
      const on = a.dataset.toc === String(key);
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
    });
    centerToc();
  }
  // 目錄太長時（例如 40 步），讓目前這一步保持在看得到的位置；只捲目錄自己，不動整頁
  function centerToc() {
    const toc = $('#toc'), on = toc?.querySelector('.on');
    if (!on) return;
    const y = on.offsetTop - toc.offsetTop;
    if (y < toc.scrollTop + 40 || y + on.offsetHeight > toc.scrollTop + toc.clientHeight - 40) toc.scrollTop = y - toc.clientHeight / 2;
  }
  // 整頁看：捲到哪一步，目錄就標到哪一步（第一個還沒完全捲過去的步驟）
  let spyWait = 0;
  let spyAt = null;
  function spyBoard() {
    spyWait = 0;
    const cards = [...document.querySelectorAll('.bd')];
    const line = innerHeight * 0.3;
    const at = cards.find((el) => el.getBoundingClientRect().bottom > line) || cards.at(-1);
    if (at && at.id !== spyAt) { spyAt = at.id; markToc(at.id.slice(1)); }
  }
  addEventListener('scroll', () => { if (!spyWait && $('.fl')?.dataset.tab === 'all') spyWait = setTimeout(spyBoard, 80); }, { passive: true });

  /* ---------- 互動 ---------- */
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove('show'), 1600);
  }
  async function copyText(text, btn, msg = '已複製') {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    toast(msg);
    if (!btn?.isConnected || btn.classList.contains('done')) return;
    const html = btn.innerHTML;
    btn.classList.add('done');
    btn.innerHTML = `${ic('check')}<span>已複製</span>`;
    setTimeout(() => { btn.classList.remove('done'); btn.innerHTML = html; }, 1400);
  }

  let zoomTrigger = null;
  let gallery = [];
  function zoom(trigger) {
    if ($('#lightbox').hidden) { zoomTrigger = trigger; gallery = [...document.querySelectorAll('#app [data-zoom]')]; }
    $('#lb-img').src = trigger.dataset.zoom;
    $('#lb-img').alt = $('#lb-cap').textContent = trigger.dataset.cap || '';
    $('#lightbox').hidden = false;
    $('#lightbox').dataset.at = gallery.indexOf(trigger);
    document.querySelectorAll('.lb-nav').forEach((b) => { b.hidden = gallery.length < 2; });
    $('.lb-scroll').scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (!$('#lightbox').contains(document.activeElement)) $('.lb-close').focus();
  }
  const zoomBy = (d) => { if (gallery.length > 1) zoom(gallery[(Number($('#lightbox').dataset.at) + d + gallery.length) % gallery.length]); };
  function unzoom() {
    $('#lightbox').hidden = true;
    document.body.style.overflow = '';
    zoomTrigger?.focus();
  }

  // 切換流程選單、手機步驟面板：同一時間只開一個
  let menuTrigger = null;
  function openMenu(btn) {
    const f = parseRoute().f;
    const m = $('#menu');
    m.innerHTML = menuHTML(f);
    m.hidden = false;
    $('#scrim').hidden = false;
    menuTrigger = btn;
    if (innerWidth > 900) { const b = btn.getBoundingClientRect(); m.style.left = `${b.left - 8}px`; m.style.top = `${b.bottom + 6}px`; } else m.removeAttribute('style');
    const on = m.querySelector('.on');
    if (on) { m.scrollTop = on.offsetTop - m.clientHeight / 2; on.focus({ preventScroll: true }); }
  }
  function openSheet(btn) {
    $('#side').classList.add('open');
    $('#scrim').hidden = false;
    menuTrigger = btn;
    centerToc();
    $('#toc .on')?.focus({ preventScroll: true });
  }
  const menusOpen = () => !$('#scrim').hidden;
  function closeMenus(refocus) {
    if (!menusOpen()) return;
    $('#menu').hidden = true;
    $('#scrim').hidden = true;
    $('#side')?.classList.remove('open');
    if (refocus) menuTrigger?.focus();
  }

  function step(delta) {
    const r = parseRoute();
    if (r.view === 'lookup') {
      const to = r.sel + delta;
      if (to >= 0 && to < lookupsInCh().length) location.hash = `#/e/${to}`;
      return;
    }
    if (r.view !== 'flow' || r.tab !== 'step') return;
    const to = r.pos + delta;
    if (to >= 1 && to <= r.f.steps.length) location.hash = flowHref(r.f, to);
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#search')) openSpot(false);
    const t = e.target.closest('[data-ch],[data-copy],[data-copystep],[data-copyall],[data-copyfaq],[data-copylookup],[data-copyarticle],[data-copyurl],[data-play],[data-mode],[data-zoom],[data-lb],[data-flowmenu],[data-sheet],.lb-close,#q-clear,#scrim,#theme-btn,#spot a,#menu a,#toc a');
    if (!t) return;
    const r = parseRoute();
    const d = t.dataset;
    if (d.mode) { mode = d.mode; store.set('uf.mode', mode); return; }   // 連結照常換頁，只記住偏好
    if (t.id === 'scrim') { closeMenus(true); return; }
    // 點到目前所在的那一項時網址不會變，不會觸發重畫，要自己收起來
    if (t.matches('#spot a')) { openSpot(false); $('#q').blur(); return; }
    if (t.matches('#menu a, #toc a')) { if (t.getAttribute('href') === location.hash) render(); closeMenus(); return; }
    if (d.flowmenu) { if (menusOpen()) closeMenus(true); else openMenu(t); return; }
    if (d.sheet) { openSheet(t); return; }
    if (d.copystep) return void copyText(stepText(r.f, Number(d.copystep)), t, '已複製說明，可以直接貼給用戶');
    if (d.copyall) return void copyText(flowText(r.f), t, `已複製「${r.f.title}」全部 ${r.f.steps.length} 個步驟`);
    if (d.copyfaq) return void copyText(faqText(r.f.faq[Number(d.copyfaq)]), t, '已複製問答');
    if (d.copyarticle) return void copyText(`【${r.f.title}】\n${blocksText(r.f.blocks)}`, t, `已複製「${r.f.title}」全文`);
    if (d.copylookup) return void copyText(lookupText(lookupsInCh()[Number(d.copylookup)]), t, '已複製原因與處理方式');
    if (d.copyurl) return void copyText(d.copyurl, t, '已複製影片連結');
    if (d.copy) return void copyText(`${location.href.split('#')[0]}${d.copy}`, t, '已複製連結');
    if (d.play) {
      $('#vframe').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(d.play)}?rel=0&playsinline=1&autoplay=1" title="${esc(d.name)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      return;
    }
    if (d.ch) {
      channel = d.ch;
      store.set('uf.channel', channel);
      if (t.closest('#spot')) { renderSpot(); $('#q').focus(); }
      render();
      return;
    }
    if (d.lb) return void zoomBy(Number(d.lb));
    if (d.zoom) return void zoom(t);
    if (t.classList.contains('lb-close')) return void unzoom();
    if (t.id === 'theme-btn') { theme = THEMES[(THEMES.findIndex(([id]) => id === theme) + 1) % THEMES.length][0]; store.set('uf.theme', theme); applyTheme(); toast(`外觀：${THEMES.find(([id]) => id === theme)[2]}`); return; }
    if (t.id === 'q-clear') { $('#q').value = ''; t.hidden = true; $('#q').focus(); openSpot(true); }
  });
  $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') unzoom(); });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#q').focus(); $('#q').select(); return; }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!$('#lightbox').hidden) {
      if (e.key === 'Escape') unzoom();
      else if (e.key === 'ArrowRight') zoomBy(1);
      else if (e.key === 'ArrowLeft') zoomBy(-1);
      return;
    }
    if (menusOpen()) { if (e.key === 'Escape') closeMenus(true); return; }
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) return;
    if (e.key === '/') { e.preventDefault(); $('#q').focus(); }
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key.toLowerCase() === 'c') $('#main .strong, #lk-d .strong')?.click();
  });

  // 長截圖捲動後，把「往下捲」的提示收起來（scroll 事件不會往上傳，所以用 capture）
  document.addEventListener('scroll', (e) => { if (e.target.classList?.contains('ph-view')) e.target.parentElement.classList.toggle('moved', e.target.scrollTop > 8); }, { capture: true, passive: true });

  // 手機：在畫面上左右滑動換步驟（一步有好幾張圖時，左右滑是看下一張）
  let touch = null;
  document.addEventListener('touchstart', (e) => { touch = e.target.closest('#stage:not([data-many])') ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.x;
    const dy = e.changedTouches[0].clientY - touch.y;
    touch = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  });

  let timer = null;
  $('#q').addEventListener('focus', () => openSpot(true));
  $('#q').addEventListener('input', () => {
    $('#q-clear').hidden = !$('#q').value;
    clearTimeout(timer);
    timer = setTimeout(() => openSpot(true), 90);
  });
  $('#q').addEventListener('keydown', (e) => {
    if (e.isComposing || e.keyCode === 229) return;   // 注音選字中的 Enter／方向鍵不處理
    if (e.key === 'ArrowDown') { e.preventDefault(); moveSpot(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveSpot(-1); }
    else if (e.key === 'Escape') { openSpot(false); $('#q').blur(); }
    else if (e.key === 'Enter' && $('#q').value.trim()) {
      clearTimeout(timer);
      renderSpot0();
      const hit = document.querySelectorAll('#spot [role="option"]')[spotAt];
      location.hash = hit ? hit.getAttribute('href') : `#/s/${encodeURIComponent($('#q').value.trim())}`;
      openSpot(false);
      $('#q').blur();
    }
  });
  $('#search').addEventListener('focusout', (e) => { if (e.relatedTarget && !$('#search').contains(e.relatedTarget)) openSpot(false); });

  /* ---------- 近期更新（比照 AI-Knowledge-Base 的公告膠囊） ----------
     公告由 scripts/build.mjs 在 Lark 內容有變動時自動比對產生，這裡只負責顯示。
     已讀紀錄存在這台瀏覽器；超過 NOTICE_FRESH_DAYS 天的公告仍會列出，但不算未讀，
     避免第一次打開的人看到一長串紅點。 */
  const NOTICES = D.notices || [];
  const NOTICE_FRESH_DAYS = 14;
  const readNotices = new Set((() => { try { return JSON.parse(store.get('uf.notices.read') || '[]'); } catch { return []; } })());
  const isUnread = (n) => !readNotices.has(n.id) && Date.now() - new Date(n.at) < NOTICE_FRESH_DAYS * 864e5;
  const saveRead = () => store.set('uf.notices.read', JSON.stringify([...readNotices].filter((id) => NOTICES.some((n) => n.id === id))));

  // 第一次來的人不需要被一整串舊更新的紅點嚇到：只有之後新增的異動才算未讀
  if (store.get('uf.notices.read') === null) { NOTICES.forEach((n) => readNotices.add(n.id)); saveRead(); }

  function renderNotices() {
    const unread = NOTICES.filter(isUnread).length;
    $('#notices-badge').hidden = !unread;
    $('#notices-badge').textContent = unread > 9 ? '9+' : String(unread);
    $('#notices-markall').hidden = !unread;
    $('#notices-sync').textContent = `資料更新於 ${fmtStamp(UPDATED_AT)}，內容有變動時才會更新這個時間。`;
    let lastDay = '';
    $('#notices-list').innerHTML = NOTICES.length ? NOTICES.map((n) => {
      const day = fmtDay(new Date(n.at));
      const head = day !== lastDay ? `<div class="notice-date">${esc(day)}</div>` : '';
      lastDay = day;
      return `${head}<a class="notice-item${isUnread(n) ? ' unread' : ''}" href="${esc(n.href)}" data-notice="${esc(n.id)}"><span class="notice-dot"></span>
        <span class="notice-body"><span class="notice-row1"><span class="notice-tag tag-${n.tag === '新增' ? 'new' : 'mod'}">${esc(n.tag)}</span><span class="notice-title">${esc(n.title)}</span></span>
        <span class="notice-note">${esc(n.note)}</span></span><span class="notice-go">${ic('arrowRight')}</span></a>`;
    }).join('') : '<div class="notices-empty">目前沒有更新紀錄。<br>之後 Lark 內容有變動時，會自動列在這裡。</div>';
  }
  function toggleNotices(open = $('#notices-panel').hidden) {
    $('#notices-panel').hidden = !open;
    $('#notices-chip').setAttribute('aria-expanded', String(open));
    if (open) renderNotices();
  }
  $('#notices-chip').addEventListener('click', (e) => { e.stopPropagation(); toggleNotices(); });
  $('#notices-panel').addEventListener('click', (e) => {
    e.stopPropagation();
    const item = e.target.closest('[data-notice]');
    if (item) { readNotices.add(item.dataset.notice); saveRead(); renderNotices(); toggleNotices(false); }
  });
  $('#notices-markall').addEventListener('click', () => { NOTICES.forEach((n) => readNotices.add(n.id)); saveRead(); renderNotices(); });
  document.addEventListener('click', () => { if (!$('#notices-panel').hidden) toggleNotices(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#notices-panel').hidden) { toggleNotices(false); $('#notices-chip').focus(); } });

  const THEMES = [['auto', 'monitor', '跟隨系統'], ['light', 'sun', '淺色'], ['dark', 'moon', '深色']];
  let theme = store.get('uf.theme') || 'auto';
  function applyTheme() {
    if (theme === 'auto') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
    const [, icon, name] = THEMES.find(([id]) => id === theme) || THEMES[0];
    $('#theme-btn').innerHTML = ic(icon);
    $('#theme-btn').title = `外觀：${name}`;
    $('#theme-btn').setAttribute('aria-label', `外觀：${name}，點一下切換`);
  }

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (/[?&]theme=(light|dark)/.test(location.search)) theme = location.search.match(/theme=(\w+)/)[1];
  applyTheme();
  $('#brand-title').textContent = D.site.title;
  $('#notices-label').textContent = isNaN(UPDATED_AT) ? '近期更新' : `${fmtDay(UPDATED_AT)} 更新`;
  renderNotices();
  $('#skip').addEventListener('click', (e) => { e.preventDefault(); $('#app').focus(); });
  window.addEventListener('hashchange', render);
  render();
})();

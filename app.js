(() => {
  'use strict';
  let language = 'zh';
  try { language = localStorage.getItem('academic-language') === 'en' ? 'en' : 'zh'; } catch (_) {}
  let filter = 'featured';
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const t = (zh, en) => language === 'en' ? en : zh;
  const localized = (p, field) => language === 'en' && p[field + 'En'] ? p[field + 'En'] : p[field];
  const sourceUrl = p => p.doi ? 'https://doi.org/' + p.doi : (p.url || 'https://scholar.google.com/scholar?q=' + encodeURIComponent(p.title));
  const citation = p => `${p.authors.replace(/\*/g, '')}. ${p.year || (p.status === 'accepted' ? t('录用待刊', 'Forthcoming') : t('工作论文', 'Working paper'))}. ${p.title}.${p.journal ? ' ' + p.journal : ''}${p.issue ? ', ' + p.issue : ''}.${p.doi ? ' https://doi.org/' + p.doi : ''}`;
  const names = s => esc(s).replace(/Daohan Zhang|Zhang, D\.|张道涵/g, '<strong>$&</strong>');
  let toastTimer;
  function toast(text) { $('toast').textContent = text; $('toast').classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.remove('visible'), 2600); }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast(t('已复制', 'Copied')); }
    catch (_) { $('citation-text').value = text; $('citation-dialog').showModal(); $('citation-text').focus(); $('citation-text').select(); }
  }
  function renderPapers() {
    const query = $('paper-search').value.trim().toLocaleLowerCase();
    const papers = ACADEMIC.publications.filter(p => (filter === 'all' || (filter === 'featured' ? p.featured : p.status === filter)) && (!query || [p.title,p.titleEn,p.authors,p.authorsEn,p.journal,p.journalEn,p.year].join(' ').toLocaleLowerCase().includes(query)));
    if (filter !== 'featured') papers.sort((a,b) => (b.year || 0) - (a.year || 0));
    $('paper-count').textContent = t(`显示 ${papers.length} 篇`, `${papers.length} paper${papers.length === 1 ? '' : 's'}`);
    $('paper-list').innerHTML = papers.length ? papers.map(p => {
      const working = p.status === 'working';
      const contribution = [p.cofirst ? t('共同第一作者','Equal contribution') : '', p.corresponding ? t('通讯作者','Corresponding author') : ''].filter(Boolean).join(' · ');
      const link = working ? 'mailto:' + ACADEMIC.email + '?subject=' + encodeURIComponent('Paper request: ' + p.title) : sourceUrl(p);
      return `<article class="paper" id="paper-${p.id}"><div class="paper-year">${p.year || `<span class="paper-tag">${working ? t('工作论文','Working paper') : t('录用待刊','Accepted')}</span>`}</div><div class="paper-body"><h3 class="paper-title"><a href="${esc(link)}" ${working ? '' : 'target="_blank" rel="noopener noreferrer"'}>${esc(localized(p,'title'))}</a></h3><p class="paper-authors">${names(localized(p,'authors'))}</p>${p.journal ? `<p class="paper-journal"><em>${esc(localized(p,'journal'))}</em>${p.issue ? ' · ' + esc(p.issue) : ' · ' + t('录用待刊','Forthcoming')}</p>` : ''}${contribution ? `<p class="paper-contribution">${esc(contribution)}</p>` : ''}${p.note ? `<p class="paper-note">${esc(localized(p,'note'))}</p>` : ''}<div class="paper-actions"><a href="${esc(link)}" ${working ? '' : 'target="_blank" rel="noopener noreferrer"'}>${working ? t('邮件索取论文','Request paper') : p.doi || p.url ? t('期刊页面','Publication page') : t('学术检索','Find paper')}</a>${working ? '' : `<button data-cite="${p.id}">${t('复制引用','Copy citation')}</button>`}</div>${p.summary ? `<details><summary>${t('研究概述','Research overview')}</summary><p>${esc(localized(p,'summary'))}</p></details>` : ''}</div></article>`;
    }).join('') : `<p class="paper-empty">${t('当前分类中没有匹配的论文，可尝试其他关键词或切换到“全部”。','No matching papers in this category. Try another search or select All.')}</p>`;
    $('show-all').hidden = filter !== 'featured' || !!query;
    $('translation-note').hidden = language !== 'en';
    document.querySelectorAll('[data-filter]').forEach(button => { const selected = button.dataset.filter === filter; button.classList.toggle('active', selected); button.setAttribute('aria-pressed', String(selected)); });
  }
  function renderGrants() {
    $('grant-list').innerHTML = ACADEMIC.grants.map(g => `<article class="grant"><h3>${esc(language === 'en' ? g.en : g.title)}</h3><p>${esc(language === 'en' ? g.agencyEn : g.agency)} · ${t('参与','Participant')}</p><p class="grant-meta">${esc(g.code)} &nbsp;|&nbsp; ${esc(g.dates)}</p></article>`).join('');
  }
  const bilingualElements = [...document.querySelectorAll('[data-en]')];
  bilingualElements.forEach(el => el.dataset.zh = el.textContent);
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    document.title = t('张道涵 | Daohan Zhang · 学术主页', 'Daohan Zhang | Academic Website');
    bilingualElements.forEach(el => el.textContent = next === 'en' ? el.dataset.en : el.dataset.zh);
    $('language-toggle').textContent = next === 'en' ? '中文' : 'EN';
    $('language-toggle').setAttribute('aria-label', next === 'en' ? '切换至中文' : 'Switch to English');
    $('paper-search').placeholder = t('搜索标题、作者或期刊', 'Search title, author or journal');
    $('paper-search').setAttribute('aria-label', t('搜索论文', 'Search papers'));
    $('menu-toggle').setAttribute('aria-label', t('切换导航菜单','Toggle navigation'));
    $('main-nav').setAttribute('aria-label', t('主导航','Main navigation'));
    $('close-dialog').setAttribute('aria-label', t('关闭','Close'));
    document.querySelectorAll('a[href="cv.html"],a[href="cv-en.html"]').forEach(link => link.href = language === 'en' ? 'cv-en.html' : 'cv.html');
    try { localStorage.setItem('academic-language', language); } catch (_) {}
    renderPapers(); renderGrants();
  }
  $('language-toggle').addEventListener('click', () => setLanguage(language === 'zh' ? 'en' : 'zh'));
  $('paper-search').addEventListener('input', renderPapers);
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => { filter = button.dataset.filter; renderPapers(); }));
  $('show-all').addEventListener('click', () => { filter = 'all'; renderPapers(); document.querySelector('.paper-toolbar').scrollIntoView({behavior:'smooth',block:'start'}); });
  $('paper-list').addEventListener('click', event => { const button = event.target.closest('[data-cite]'); if (button) { const p = ACADEMIC.publications.find(p => p.id === button.dataset.cite); if (p) copy(citation(p)); } });
  $('copy-email').addEventListener('click', () => copy(ACADEMIC.email));
  $('close-dialog').addEventListener('click', () => $('citation-dialog').close());
  $('citation-dialog').addEventListener('click', event => { if (event.target === $('citation-dialog')) { const r = event.target.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) event.target.close(); } });
  $('menu-toggle').addEventListener('click', () => { const open = $('main-nav').classList.toggle('open'); $('menu-toggle').setAttribute('aria-expanded', String(open)); });
  $('main-nav').addEventListener('click', event => { if (event.target.closest('a')) { $('main-nav').classList.remove('open'); $('menu-toggle').setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', event => { if(event.key === 'Escape') { $('main-nav').classList.remove('open'); $('menu-toggle').setAttribute('aria-expanded','false'); } });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { document.querySelectorAll('#main-nav a').forEach(link => { const current = link.hash === '#' + entry.target.id; link.classList.toggle('current', current); if (current) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); }); } }); }, {rootMargin:'-15% 0px -65% 0px'});
    document.querySelectorAll('section[id]').forEach(section => observer.observe(section));
  }
  setLanguage(language);
})();

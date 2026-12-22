// 이용자용 안내. 「매매 전략(신규 설계)」 탭이 열리기 전까지 메뉴와 「오픈 예정」 안내만 보여 줍니다.
// 순위 계산, 순위 자료, 관리자 자료를 읽는 코드는 이 파일에 없습니다(관리자 컴퓨터에서만 strategy-design.js를 불러옵니다).
// 운영 대시보드는 왼쪽 메뉴를 나중에 그리므로, 메뉴가 생길 때까지 기다렸다가 같은 파일을 다시 불러온다.
(() => {
  const script = document.currentScript;
  if (!script || window.__sdNoticeBoot) return;
  const need = () => document.querySelector('#jk3-sub button[title="매매 전략"]');
  if (need()) return;
  window.__sdNoticeBoot = true;
  const obs = new MutationObserver(() => {
    if (!need()) return;
    obs.disconnect();
    const again = document.createElement('script');
    again.src = script.src;
    document.body.appendChild(again);
  });
  obs.observe(document.documentElement, {childList: true, subtree: true});
})();
(() => {
  'use strict';

  const page = document.getElementById('page-strategy-design');
  const shell = document.getElementById('jk3');
  const menu = document.getElementById('jk3-sub');
  const previous = menu?.querySelector('button[title="매매 전략"]');
  if (!page || !shell || !previous || menu.querySelector('button[title="매매 전략(신규 설계)"]')) return;

  const title = '매매 전략(신규 설계)';
  const route = '#strategy-design';
  const root = page.querySelector('#strategy-design-host').attachShadow({mode: 'open'});
  root.innerHTML = '<style>' +
    ':host{display:block}' +
    'p{margin:0;padding:clamp(36px,7vw,88px) 20px;border-radius:14px;background:var(--card,#fff);color:var(--t1,#111);text-align:center;' +
    'font:600 clamp(19px,2vw,24px)/1.55 Pretendard,"Malgun Gothic",sans-serif;word-break:keep-all}' +
    '</style><p role="status">오픈 예정</p>';

  const navButton = document.createElement('button');
  navButton.type = 'button'; navButton.className = 'jk3-mi'; navButton.title = title;
  navButton.setAttribute('aria-controls', page.id);
  navButton.innerHTML = previous.querySelector('svg').outerHTML + '<span>' + title + '</span>';
  previous.after(navButton);

  let visible = false;
  function show() {
    visible = true;
    document.querySelectorAll('.page').forEach(p => { if (p !== page) p.style.display = 'none'; });
    document.querySelectorAll('body > .nav .nav-tab.active').forEach(t => t.classList.remove('active'));
    menu.querySelectorAll('.jk3-mi.on').forEach(b => b.classList.remove('on'));
    page.style.display = 'block'; navButton.classList.add('on'); navButton.setAttribute('aria-current', 'page');
    document.documentElement.setAttribute('data-jk3', 'strategy-design');
    document.getElementById('jk3-h1').textContent = title;
    shell.classList.remove('jk3-open'); window.scrollTo(0, 0);
    if (location.hash !== route) history.replaceState(null, '', location.pathname + location.search + route);
  }
  function hide() {
    if (!visible) return;
    visible = false;
    navButton.classList.remove('on'); navButton.removeAttribute('aria-current'); page.style.display = 'none';
    if (location.hash === route) history.replaceState(null, '', location.pathname + location.search);
  }
  navButton.addEventListener('click', show);
  document.addEventListener('click', e => {
    const b = e.target.closest?.('#jk3 .jk3-mi, body > .nav .nav-tab');
    if (b && b !== navButton) hide();
  }, true);

  function enterFromLink() {
    if (location.hash !== route) return;
    const expand = shell.querySelector('[aria-label="종합 옵션 대시보드 하위 메뉴 열기"]');
    if (expand && getComputedStyle(menu).display === 'none') expand.click();
    navButton.click();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enterFromLink); else enterFromLink();
  window.addEventListener('hashchange', enterFromLink);
})();

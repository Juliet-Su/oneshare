// Будує бокове меню зі структури window.NAV_TREE (_nav/tree.js).
//
// Кожна сторінка підключає так:
//   <script src="<шлях-до-кореня>_nav/tree.js"></script>
//   <script src="<шлях-до-кореня>_nav/nav.js"
//           data-root="<шлях-до-кореня>"
//           data-page="<шлях-від-кореня-до-цієї-сторінки>"></script>
//
// data-root працює і з диска, і на GitHub Pages, бо це завжди
// відносний шлях від поточного файлу до кореня репо.
(function () {
  var script = document.currentScript;
  var root = script.getAttribute('data-root') || './';
  var currentPage = script.getAttribute('data-page') || '';
  var brand = script.getAttribute('data-brand') || 'OneShare';
  var RAIL_KEY = 'oneshare-nav-rail';

  var SVG = {
    home: '<path d="M3.5 10.6 12 3.6l8.5 7"/><path d="M5.8 9.4V20h12.4V9.4"/>',
    search: '<circle cx="11" cy="11" r="6.6"/><path d="m19.8 19.8-3.9-3.9"/>',
    doc: '<path d="M6.5 3.5h7l4.5 4.5v12h-11.5z"/><path d="M13.5 3.5V8H18"/>',
    layers: '<path d="m12 3.6 8.4 4.5-8.4 4.5-8.4-4.5z"/><path d="m4 13 8 4.3 8-4.3"/>',
    chevron: '<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>'
  };

  function icon(name, cls) {
    if (!SVG[name]) return null;
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.6');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('class', cls);
    svg.innerHTML = SVG[name];
    return svg;
  }

  function injectCss() {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = root + '_nav/nav.css';
    document.head.appendChild(link);
  }

  function renderPage(page, depth) {
    var li = document.createElement('li');
    li.className = 'nav-item';

    var row = document.createElement('div');
    row.className = 'nav-row';

    var hasKids = page.children && page.children.length;

    if (hasKids) {
      var toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'nav-toggle';
      toggle.setAttribute('aria-label', 'Згорнути або розгорнути');
      toggle.appendChild(icon('chevron', 'nav-chevron'));
      toggle.addEventListener('click', function (e) {
        e.preventDefault();
        li.classList.toggle('is-collapsed');
      });
      row.appendChild(toggle);
    } else if (depth === 0) {
      var spacer = document.createElement('span');
      spacer.className = 'nav-toggle-spacer';
      row.appendChild(spacer);
    }

    var a = document.createElement('a');
    a.className = 'nav-link';
    a.href = root + page.path;

    if (page.icon) {
      var ic = icon(page.icon, 'nav-icon');
      if (ic) a.appendChild(ic);
    }

    var label = document.createElement('span');
    label.className = 'nav-label';
    label.textContent = page.title;
    a.appendChild(label);
    row.appendChild(a);
    li.appendChild(row);

    if (page.path === currentPage) li.classList.add('nav-current');

    if (hasKids) {
      // Розділи поточної сторінки розгорнуті, чужі — згорнуті.
      if (page.path !== currentPage) li.classList.add('is-collapsed');
      var ul = document.createElement('ul');
      ul.className = 'nav-children';
      page.children.forEach(function (child) {
        ul.appendChild(renderPage(child, depth + 1));
      });
      li.appendChild(ul);
    }

    return li;
  }

  function render() {
    var nav = document.createElement('nav');
    nav.id = 'site-nav';
    nav.className = 'site-nav';

    var head = document.createElement('div');
    head.className = 'nav-head';

    var brandLink = document.createElement('a');
    brandLink.className = 'nav-brand';
    brandLink.href = root + 'index.html';
    brandLink.textContent = brand;
    head.appendChild(brandLink);

    var collapse = document.createElement('button');
    collapse.type = 'button';
    collapse.className = 'nav-collapse';
    collapse.setAttribute('aria-label', 'Згорнути навігатор');
    var chev = icon('chevron', 'nav-chevron');
    chev.style.transform = 'rotate(90deg)';
    collapse.appendChild(chev);
    collapse.addEventListener('click', function () {
      var rail = nav.classList.toggle('is-rail');
      document.body.classList.toggle('nav-rail', rail);
      try { localStorage.setItem(RAIL_KEY, rail ? '1' : '0'); } catch (e) {}
    });
    head.appendChild(collapse);
    nav.appendChild(head);

    var list = document.createElement('ul');
    list.className = 'nav-list';
    (window.NAV_TREE || []).forEach(function (page) {
      list.appendChild(renderPage(page, 0));
    });
    nav.appendChild(list);

    document.body.insertBefore(nav, document.body.firstChild);
    document.body.classList.add('has-site-nav');

    try {
      if (localStorage.getItem(RAIL_KEY) === '1') {
        nav.classList.add('is-rail');
        document.body.classList.add('nav-rail');
      }
    } catch (e) {}
  }

  injectCss();
  if (document.body) {
    render();
  } else {
    document.addEventListener('DOMContentLoaded', render);
  }
})();

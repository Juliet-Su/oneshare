// Будує бокове меню зі структури window.NAV_TREE (_nav/tree.js).
// Кожна сторінка підключає так:
//   <script src="<шлях-до-кореня>_nav/tree.js"></script>
//   <script src="<шлях-до-кореня>_nav/nav.js"
//           data-root="<шлях-до-кореня>"
//           data-page="<шлях-від-кореня-до-цієї-сторінки>"></script>
// data-root працює і з диска, і на GitHub Pages, бо це завжди
// відносний шлях від поточного файлу до кореня репо.
(function () {
  var script = document.currentScript;
  var root = script.getAttribute('data-root') || './';
  var currentPage = script.getAttribute('data-page') || '';

  function injectCss() {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = root + '_nav/nav.css';
    document.head.appendChild(link);
  }

  function renderPage(page, depth) {
    var li = document.createElement('li');
    li.className = 'nav-page';
    // Відступ додає кожен рівень окремо: вкладений список уже лежить
    // усередині батьківського li, тож множити на depth не можна — подвоїться.
    li.style.paddingLeft = (depth ? 14 : 0) + 'px';

    var a = document.createElement('a');
    a.href = root + page.path;
    a.textContent = page.title;
    if (page.path === currentPage) {
      a.classList.add('nav-current');
    }
    li.appendChild(a);

    if (page.children && page.children.length) {
      var childUl = document.createElement('ul');
      childUl.className = 'nav-children';
      page.children.forEach(function (child) {
        childUl.appendChild(renderPage(child, depth + 1));
      });
      li.appendChild(childUl);
    }
    return li;
  }

  function renderTree(tree) {
    var ul = document.createElement('ul');
    ul.className = 'nav-branches';
    (tree || []).forEach(function (branch) {
      var branchLi = document.createElement('li');
      branchLi.className = 'nav-branch';

      var label = document.createElement('div');
      label.className = 'nav-branch-label';
      label.textContent = branch.branch;
      branchLi.appendChild(label);

      var pagesUl = document.createElement('ul');
      pagesUl.className = 'nav-pages';
      (branch.pages || []).forEach(function (page) {
        pagesUl.appendChild(renderPage(page, 0));
      });
      branchLi.appendChild(pagesUl);

      ul.appendChild(branchLi);
    });
    return ul;
  }

  function render() {
    var nav = document.createElement('nav');
    nav.id = 'site-nav';
    nav.className = 'site-nav';

    var home = document.createElement('a');
    home.href = root + 'index.html';
    home.className = 'nav-home';
    home.textContent = 'OneShare';
    if (currentPage === 'index.html') {
      home.classList.add('nav-current');
    }
    nav.appendChild(home);

    nav.appendChild(renderTree(window.NAV_TREE));

    document.body.insertBefore(nav, document.body.firstChild);
    document.body.classList.add('has-site-nav');
  }

  injectCss();
  if (document.body) {
    render();
  } else {
    document.addEventListener('DOMContentLoaded', render);
  }
})();

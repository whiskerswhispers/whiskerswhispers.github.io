// Language switcher for the site: little flags at the top of every page, and the first visit
// goes to the reader's language (if we have it). To add a language: add it to LANGS, then create
// the folder with the translated pages (e.g. cat-pile/es/privacy.html) and add the page names to PAGES.
(function () {
  var FLAGS = {
    it: '<svg viewBox="0 0 3 2" aria-hidden="true"><path fill="#009246" d="M0 0h1v2H0z"/><path fill="#fff" d="M1 0h1v2H1z"/><path fill="#ce2b37" d="M2 0h1v2H2z"/></svg>',
    en: '<svg viewBox="0 0 60 30" aria-hidden="true"><clipPath id="uk-s"><path d="M0,0 v30 h60 v-30 z"/></clipPath><clipPath id="uk-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><g clip-path="url(#uk-s)"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#uk-t)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></svg>'
  };
  var LANGS = [
    { code: 'it', name: 'Italiano', dir: '' },
    { code: 'en', name: 'English', dir: 'en/' }
  ];
  // the same page in every language (file name inside each language folder)
  var PAGES = { privacy: { it: 'privacy.html', en: 'privacy.html' }, terms: { it: 'termini.html', en: 'terms.html' }, home: { it: '', en: '' } };

  var html = document.documentElement;
  var cur = html.getAttribute('lang') || 'it';
  var page = html.getAttribute('data-page') || 'home';
  var root = html.getAttribute('data-root') || './';      // path from this page to the Italian folder of this section
  function urlFor(code) {
    var L = LANGS.filter(function (l) { return l.code === code; })[0];
    var file = (PAGES[page] && PAGES[page][code]) || '';
    return root + L.dir + file;
  }
  function remember(code) { try { localStorage.setItem('ww-lang', code); } catch (e) {} }

  // first visit: if the reader's language is one we have and it is not this page's, go there
  var chosen = null; try { chosen = localStorage.getItem('ww-lang'); } catch (e) {}
  if (!chosen) {
    var want = ((navigator.languages && navigator.languages[0]) || navigator.language || 'it').slice(0, 2).toLowerCase();
    var have = LANGS.some(function (l) { return l.code === want; }) ? want : (want === 'it' ? 'it' : 'en');
    if (have !== cur) { remember(have); location.replace(urlFor(have)); return; }
    remember(cur);
  }

  var box = document.createElement('div');
  box.className = 'langs';
  box.setAttribute('aria-label', 'Lingua / Language');
  box.innerHTML = LANGS.map(function (l) {
    return '<a href="' + urlFor(l.code) + '" hreflang="' + l.code + '" lang="' + l.code + '" title="' + l.name + '"' +
      (l.code === cur ? ' aria-current="true"' : '') + ' data-code="' + l.code + '">' + FLAGS[l.code] + '<span>' + l.code.toUpperCase() + '</span></a>';
  }).join('');
  box.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a) remember(a.getAttribute('data-code')); });
  var main = document.querySelector('main');
  main.insertBefore(box, main.firstChild);
})();

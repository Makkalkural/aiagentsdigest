(function () {
  var article = document.querySelector('article');
  if (!article) return;
  var heads = Array.prototype.slice.call(article.querySelectorAll('h2, h3'));
  article.querySelectorAll('table').forEach(function (table) {
    if (table.parentElement && table.parentElement.classList.contains('table-wrap')) return;
    var label = 'Comparison table';
    for (var i = heads.length - 1; i >= 0; i--) {
      if (heads[i].compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING) {
        label = 'Table: ' + heads[i].textContent.trim();
        break;
      }
    }
    var wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', label);
    table.querySelectorAll('thead th, tr:first-child th').forEach(function (th) { th.setAttribute('scope', 'col'); });
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });
})();

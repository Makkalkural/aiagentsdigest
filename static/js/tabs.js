(function () {
  var h2 = document.getElementById('picks-by-team-size-use-case-and-budget');
  if (!h2) return;
  var labels = [
    { key: 'Team size', start: 'By team size' },
    { key: 'Use case', start: 'By use case' },
    { key: 'Budget', start: 'By budget' },
    { key: 'Team type', start: 'By team type' }
  ];
  var groups = labels.map(function () { return []; });
  var node = h2.nextElementSibling, current = -1;
  while (node && node.tagName !== 'H2') {
    var text = node.tagName === 'P' ? node.textContent.trim() : '';
    for (var i = 0; i < labels.length; i++) {
      if (text.indexOf(labels[i].start) === 0) { current = i; break; }
    }
    if (current >= 0) groups[current].push(node);
    node = node.nextElementSibling;
  }
  if (groups.some(function (g) { return g.length === 0; })) {
    console.warn('Filter tabs not built: a section label changed.');
    return;
  }

  var bar = document.createElement('div');
  bar.className = 'filter-tabs';
  bar.setAttribute('role', 'tablist');
  bar.setAttribute('aria-label', 'Filter picks');
  var buttons = labels.map(function (l, idx) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'filter-tab';
    b.setAttribute('role', 'tab');
    b.id = 'tab-' + idx;
    b.setAttribute('aria-controls', 'panel-' + idx);
    b.textContent = l.key;
    b.addEventListener('click', function () { show(idx); });
    b.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = (idx + 1) % labels.length;
      if (e.key === 'ArrowLeft') n = (idx - 1 + labels.length) % labels.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = labels.length - 1;
      if (n !== null) { e.preventDefault(); buttons[n].focus(); show(n); }
    });
    bar.appendChild(b);
    return b;
  });

  var panels = groups.map(function (nodes, idx) {
    var panel = document.createElement('div');
    panel.id = 'panel-' + idx;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', 'tab-' + idx);
    nodes[0].parentNode.insertBefore(panel, nodes[0]);
    nodes.forEach(function (n) { panel.appendChild(n); });
    return panel;
  });

  h2.parentNode.insertBefore(bar, h2.nextSibling);

  function show(idx) {
    buttons.forEach(function (b, i) {
      var on = i === idx;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
      b.classList.toggle('on', on);
    });
    panels.forEach(function (p, i) { p.hidden = i !== idx; });
    if (history.replaceState) history.replaceState(null, '', '#' + labels[idx].key.toLowerCase().replace(/ /g, '-'));
  }
  show(0);
})();

try {
  var _temaCbvi = localStorage.getItem('cbvi_tema');
  document.documentElement.setAttribute('data-theme', (_temaCbvi === 'apple' || _temaCbvi === 'campo') ? _temaCbvi : 'original');
} catch (e) { document.documentElement.setAttribute('data-theme', 'original'); }

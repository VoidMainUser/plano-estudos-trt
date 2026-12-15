(function () {
  try {
    var saved = localStorage.getItem('trt4-tema');
    var theme = saved === 'light' || saved === 'dark' ? saved : null;
    if (!theme) {
      theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();

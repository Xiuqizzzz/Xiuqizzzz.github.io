function updatePostLanguage() {
  const lang = location.hash === '#zh' ? 'zh-CN' : 'en';
  document.documentElement.lang = lang;
  document.title = document.querySelector('article h1:lang(' + lang + ')').textContent + ' - Tommy Zhu';
}

updatePostLanguage();
window.addEventListener('hashchange', updatePostLanguage);

// YouTube embeds need an HTTP referrer. Local files keep the direct video link.
if (location.protocol === 'https:' || location.protocol === 'http:') {
  document.querySelectorAll('figure template').forEach(player => {
    player.replaceWith(player.content);
  });
}

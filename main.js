
// Theme toggle - remembers preference in localStorage
(function(){
  const root = document.documentElement;
  const toggle = () => {
    const theme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', theme);
    localStorage.setItem('nj_theme', theme);
  }
  const init = () => {
    const saved = localStorage.getItem('nj_theme') || 'dark';
    root.setAttribute('data-theme', saved);
    document.getElementById('themeToggle').addEventListener('click', toggle);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

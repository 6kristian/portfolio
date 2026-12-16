const saved = (() => {
  try {
    return localStorage.getItem('kf-theme');
  } catch {
    return null;
  }
})();

const dark = saved === 'dark' || (!saved && matchMedia('(prefers-color-scheme: dark)').matches);
document.documentElement.classList.toggle('dark', dark);
document.documentElement.dataset.theme = dark ? 'dark' : 'light';

const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
themeMeta?.setAttribute('content', dark ? '#0B1120' : '#F8FAFC');

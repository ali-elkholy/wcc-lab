(async () => {
  const allowed = ['41.130.249.28', '196.129.153.115'];
  const page = document.documentElement;
  page.style.visibility = 'hidden';

  try {
    const res = await fetch('https://api.ipify.org?format=json', { cache: 'no-store' });
    const { ip } = await res.json();
    if (!allowed.includes(ip)) throw new Error('blocked');
    page.style.visibility = '';
  } catch {
    window.stop();
    page.innerHTML = '<body><h1>Access denied</h1></body>';
    page.style.visibility = '';
  }
})();

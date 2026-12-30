(async () => {
  const listUrl = new URL('../../allowed-ips.json', document.currentScript.src);
  listUrl.searchParams.set('t', Date.now());
  const page = document.documentElement;
  page.style.visibility = 'hidden';

  const getJson = async url => {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(res.status);
    return res.json();
  };
  const deny = reason => {
    window.stop();
    page.innerHTML = '<body style="font-family:system-ui;text-align:center;padding:3rem"><h1>Access denied</h1><p></p></body>';
    page.querySelector('p').textContent = reason;
    page.style.visibility = '';
  };

  let list, ip;
  try { list = await getJson(listUrl); }
  catch { return deny('Could not read allowed-ips.json'); }
  try { ip = (await getJson('https://api.ipify.org?format=json')).ip; }
  catch { return deny('Could not detect your IP address (api.ipify.org blocked?)'); }

  if (!list.map(s => s.trim()).includes(ip)) return deny('Your IP address: ' + ip);
  page.style.visibility = '';
})();

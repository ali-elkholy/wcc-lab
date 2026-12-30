(async () => {
  const CONTACT_EMAIL = 'your-email@example.com'; // ضع إيميلك هنا
  const logoUrl = new URL('../img/logo-quadratech.jpg', document.currentScript.src);
  const listUrl = new URL('../../allowed-ips.json', document.currentScript.src);
  listUrl.searchParams.set('t', Date.now());
  const page = document.documentElement;
  page.style.visibility = 'hidden';

  const getJson = async url => {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(res.status);
    return res.json();
  };
  const deny = (reason, ip) => {
    window.stop();
    const mail = 'mailto:' + CONTACT_EMAIL +
      '?subject=' + encodeURIComponent('QTIT Labs access request') +
      '&body=' + encodeURIComponent('Hello,\n\nPlease add me to QTIT Labs.\nName: \nCompany: \nIP address: ' + (ip || 'unknown'));
    page.innerHTML = `<head><meta name="viewport" content="width=device-width, initial-scale=1"><title>Access restricted | QTIT Labs</title><style>
      body{margin:0;min-height:100vh;display:grid;place-items:center;padding:20px;box-sizing:border-box;background:linear-gradient(135deg,#0E3959,#0A1A24 55%,#840F2A);font-family:system-ui,sans-serif;color:#0A1A24;text-align:center}
      main{width:100%;max-width:440px;box-sizing:border-box;background:#F5F4EF;border-radius:22px;padding:36px 28px;box-shadow:0 30px 70px -30px #000}
      img{width:64px;border-radius:12px;background:#fff;padding:4px}
      h1{font-size:28px;margin:18px 0 8px}
      p{line-height:1.6;color:#4a5a66}
      code{display:block;margin:16px 0;padding:12px;border:1px dashed #c9c6bb;border-radius:10px;font-size:15px}
      a{display:inline-block;padding:13px 24px;border-radius:10px;background:#840F2A;color:#fff;text-decoration:none;font-weight:600}
      small{display:block;margin-top:16px;color:#6b7780}
    </style></head><body><main><img alt="QuadraTech"><h1>Access restricted</h1>
      <p>These labs are available to approved networks only. Contact us and we will add you.</p>
      <code></code><a>Request access</a><small></small></main></body>`;
    page.querySelector('img').src = logoUrl;
    page.querySelector('code').textContent = reason;
    page.querySelector('a').href = mail;
    page.querySelector('small').textContent = 'Or email us: ' + CONTACT_EMAIL;
    page.style.visibility = '';
  };

  let list, ip;
  try { list = await getJson(listUrl); }
  catch { return deny('Could not read allowed-ips.json'); }
  try { ip = (await getJson('https://api.ipify.org?format=json')).ip; }
  catch { return deny('Could not detect your IP address (api.ipify.org blocked?)'); }

  if (!list.map(s => s.trim()).includes(ip)) return deny('Your IP address: ' + ip, ip);
  page.style.visibility = '';
})();

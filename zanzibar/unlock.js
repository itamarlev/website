'use strict';
(() => {
  const payloadURL = new URL('plan.enc', document.currentScript.src);
  let files;
  let accessCode;
  const baseURL = new URL('./', payloadURL);
  const script = text => `<script>${text.replace(/<\/script/gi, '<\\/script')}<\/script>`;
  function languagePreference() {
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested === 'en' || requested === 'he') return requested;
    try { return localStorage.getItem('zanzibar-2027-language') === 'en' ? 'en' : 'he'; }
    catch { return 'he'; }
  }
  function privateURL(language) {
    const url = new URL(baseURL);
    url.searchParams.set('lang', language);
    url.hash = new URLSearchParams({key:accessCode}).toString();
    return url.href;
  }
  function render(language) {
    try { localStorage.setItem('zanzibar-2027-language', language); } catch {}
    history.replaceState(null, '', privateURL(language));
    let html = files[language === 'he' ? 'he/index.html' : 'index.html'];
    html = html.replace(/<script\b[^>]*src=["'][^"']+["'][^>]*>\s*<\/script>/gi, '');
    html = html.replace(/<link\b[^>]*rel=["'](?:stylesheet|alternate)["'][^>]*>/gi, '');
    html = html.replace(/src=["'](?:\.\.\/)?turaco\.webp["']/g, `src="data:image/webp;base64,${files['turaco.webp']}"`);
    const css = files['styles.css'] + '\n' + files['rtl.css'];
    html = html.replace('</head>', `<meta name="referrer" content="no-referrer"><style>${css}</style></head>`);
    html = html.replace('</body>', script(files['he-content.js']) + script(`(function(){\n${files['plan.js']}\n})();`) + script('window.__bindZanzibarPage();') + '</body>');
    document.open(); document.write(html); document.close();
    window.scrollTo(0, 0);
  }
  window.__bindZanzibarPage = () => {
    document.querySelectorAll('[data-language]').forEach(link => {
      link.href = privateURL(link.dataset.language);
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault(); render(link.dataset.language);
      });
    });
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', event => {
        const target = document.getElementById(link.getAttribute('href').slice(1));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
      });
    });
    const copy = document.createElement('button');
    const hebrew = document.documentElement.lang === 'he';
    copy.type = 'button'; copy.className = 'print';
    copy.textContent = hebrew ? 'העתקת הקישור הפרטי' : 'Copy private link';
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(privateURL(document.documentElement.lang));
        copy.textContent = hebrew ? 'הקישור הועתק' : 'Link copied';
      } catch { copy.textContent = hebrew ? 'אפשר להעתיק את כתובת העמוד' : 'Copy the page address instead'; }
    });
    document.querySelector('.topbar').append(copy);
  };
  async function unlock(token) {
    const message = document.getElementById('message');
    const button = document.getElementById('unlock-button');
    button.disabled = true; message.textContent = 'פותחים את התוכנית…';
    try {
      if (!crypto.subtle) throw new Error('Secure browser required');
      if (!/^[A-Za-z0-9_-]{43}$/.test(token)) throw new Error('Invalid code');
      const rawKey = Uint8Array.from(atob(token.replace(/-/g, '+').replace(/_/g, '/') + '='), value => value.charCodeAt(0));
      const key = await crypto.subtle.importKey('raw', rawKey, 'AES-GCM', false, ['decrypt']);
      const response = await fetch(payloadURL, {credentials:'same-origin'});
      if (!response.ok) throw new Error('Plan unavailable');
      const data = new Uint8Array(await response.arrayBuffer());
      const plaintext = await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)}, key, data.slice(12));
      files = JSON.parse(new TextDecoder().decode(plaintext));
      accessCode = token;
      render(languagePreference());
    } catch {
      message.textContent = 'לא ניתן לפתוח את התוכנית. בדקו את הקוד ואת החיבור, והשתמשו בדפדפן עדכני עם כתובת HTTPS.';
      button.disabled = false;
    }
  }
  document.getElementById('unlock-form').addEventListener('submit', event => {
    event.preventDefault(); unlock(document.getElementById('access-code').value.trim());
  });
  const fragmentCode = new URLSearchParams(location.hash.slice(1)).get('key');
  if (fragmentCode) unlock(fragmentCode);
})();

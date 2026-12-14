/* Preserve the latest tagged/external visit while a visitor browses the site. */
(() => {
  const key = 'prestige_visit_v1';
  const fields = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const clean = value => String(value || '').replace(/[\x00-\x1f\x7f]/g, '').slice(0, 160);
  let saved;
  try { saved = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch {}
  let host = '';
  try { host = new URL(document.referrer).hostname.toLowerCase(); } catch {}
  const internal = host === location.hostname || ['prestige-code.ru', 'www.prestige-code.ru'].includes(host);
  const params = new URLSearchParams(location.search);
  const tagged = Boolean(params.get('utm_source'));
  const matches = domain => host === domain || host.endsWith('.' + domain);
  let source = 'direct_or_unknown';
  if (tagged) source = clean(params.get('utm_source')).toLowerCase();
  else if (!internal && host) {
    if (matches('instagram.com')) source = 'instagram';
    else if (['vk.com', 'vk.ru'].some(matches)) source = 'vk';
    else if (['t.me', 'telegram.org', 'telegram.me'].some(matches)) source = 'telegram';
    else if (['yandex.ru', 'ya.ru', 'google.com', 'google.ru', 'bing.com'].some(matches)) source = 'search';
    else source = 'referral';
  }
  let visit = saved;
  if (!visit || tagged || (!internal && host)) {
    visit = { source, landing_page:location.pathname.slice(0, 240), referrer_host:internal ? '' : host };
    fields.forEach(field => { visit[field] = clean(params.get(field)); });
    try { sessionStorage.setItem(key, JSON.stringify(visit)); } catch {}
  }
  window.PRESTIGE_VISIT = Object.freeze(visit);
})();

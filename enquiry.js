(() => {
  const form = document.getElementById('trial-form');
  if (!form) return;
  // Static preview has no PHP. Route to the matching live form before collecting any personal data.
  if (location.hostname === 'maretdangaeva.github.io') {
    const link = document.createElement('a');
    const page = location.pathname.split('/').pop() || 'index.html';
    const target = new URL('https://prestige-code.ru/');
    if (['scratch','minecraft','roblox','unity','ai-programming','ai-games'].some(key => page === key + '.html')) target.pathname = '/' + page;
    const visit = window.PRESTIGE_VISIT || {};
    for (const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']) {
      if (visit[key]) target.searchParams.set(key, visit[key]);
    }
    target.hash = 'trial';
    link.className = 'button live-trial';
    link.href = target.href;
    link.textContent = 'Записаться на сайте школы →';
    form.replaceWith(link);
    return;
  }
  form.querySelectorAll('input, textarea').forEach(input => input.classList.add('ym-disable-keys'));
  const contactField = document.getElementById('contact-value');
  const contactLabel = document.getElementById('contact-label');
  const status = document.getElementById('form-status');
  const submit = form.querySelector('[type="submit"]');
  const originalLabel = submit.textContent;
  let pending = false;
  let request = null;
  const trap = document.createElement('input');
  trap.type = 'text'; trap.name = 'website'; trap.tabIndex = -1;
  trap.autocomplete = 'off'; trap.setAttribute('aria-hidden', 'true');
  trap.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden';
  form.append(trap);
  function show(message, state) {
    status.textContent = message; status.dataset.state = state; status.hidden = false;
  }
  function updateContactMethod(hideStatus = true) {
    const method = form.querySelector('[name="contact-method"]:checked').value;
    const telegram = method === 'telegram';
    contactLabel.textContent = telegram ? 'Телефон или имя пользователя' : 'Номер телефона';
    contactField.type = telegram ? 'text' : 'tel';
    contactField.inputMode = telegram ? 'text' : 'tel';
    contactField.autocomplete = telegram ? 'off' : 'tel';
    contactField.placeholder = telegram ? '@username или +7 (999) 000-00-00' : '+7 (999) 000-00-00';
    contactField.setCustomValidity('');
    if (hideStatus) status.hidden = true;
  }
  function randomId() {
    return [...crypto.getRandomValues(new Uint8Array(16))].map(byte => byte.toString(16).padStart(2, '0')).join('');
  }
  form.querySelectorAll('[name="contact-method"]').forEach(input => input.addEventListener('change', () => {
    request = null; updateContactMethod();
  }));
  form.addEventListener('input', event => {
    event.target.setCustomValidity?.(''); request = null; status.hidden = true;
  });
  form.addEventListener('change', () => { if (!pending) request = null; });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending) return;
    const name = document.getElementById('parent-name');
    if (!name.value.trim()) name.setCustomValidity('Введите ваше имя');
    const contact = contactField.value.trim();
    const method = form.querySelector('[name="contact-method"]:checked').value;
    const digits = contact.replace(/\D/g, '');
    const phone = /^\+?[\d\s().-]+$/.test(contact) && digits.length >= 10 && digits.length <= 15;
    const handle = method === 'telegram' && /^@[a-zA-Z0-9_]{3,32}$/.test(contact);
    if (!phone && !handle) contactField.setCustomValidity(method === 'telegram' ? 'Укажите телефон или @username' : 'Укажите номер телефона');
    if (!form.reportValidity()) return;
    const endpoint = window.PRESTIGE_ENQUIRY?.endpoint || '';
    if (endpoint !== '/api/enquiry.php') {
      show('Форма пока подключается. Напишите нам в WhatsApp или MAX по номеру +7 (999) 399-22-02.', 'error');
      return;
    }
    const data = new FormData(form);
    request ||= { id:randomId(), receipt:randomId() };
    const payload = new URLSearchParams({
      name:name.value.trim(), email:String(data.get('email') || '').trim(), method, contact,
      course:String(data.get('course') || 'Помогите выбрать'), format:String(data.get('format') || 'help'),
      page:location.pathname, requestId:request.id, receipt:request.receipt, consent:'yes', website:trap.value,
    });
    const visit = window.PRESTIGE_VISIT || {};
    ['source','utm_source','utm_medium','utm_campaign','utm_content','utm_term','landing_page','referrer_host'].forEach(key => {
      payload.set(key, String(visit[key] || '').slice(0, key === 'landing_page' ? 240 : 160));
    });
    pending = true;
    const controls = [...form.elements].map(element => [element, element.disabled]);
    controls.forEach(([element]) => { element.disabled = true; });
    form.setAttribute('aria-busy', 'true'); submit.textContent = 'Отправляем…';
    show('Сохраняем вашу заявку…', 'pending');
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 35000);
      let result;
      try {
        const response = await fetch(endpoint, { method:'POST', credentials:'same-origin', body:payload, signal:controller.signal, referrerPolicy:'same-origin' });
        result = await response.json();
        if (!response.ok || result?.ok !== true || result.accepted !== true || result.id !== request.id) throw new Error('NOT_CONFIRMED');
      } finally { clearTimeout(timeout); }
      try {
        window.ym?.(115082305, 'reachGoal', 'lead_success', {
          course:payload.get('course'), format:payload.get('format'), page:location.pathname, source:payload.get('source'),
        });
      } catch { /* Analytics must never interrupt a confirmed application. */ }
      form.reset(); request = null; updateContactMethod(false);
      show('Заявка принята! Мы свяжемся с вами выбранным способом.', 'success');
    } catch {
      show('Не удалось подтвердить отправку. Данные сохранены в форме. Попробуйте ещё раз или напишите нам в WhatsApp или MAX.', 'error');
    } finally {
      pending = false;
      controls.forEach(([element, disabled]) => { element.disabled = disabled; });
      submit.disabled = false; submit.textContent = originalLabel; form.removeAttribute('aria-busy');
    }
  });
  updateContactMethod(); submit.disabled = false;
})();

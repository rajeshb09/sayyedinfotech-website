(function () {
  'use strict';

  var PHONE = '919987211223';
  var DISPLAY_PHONE = '9987211223';
  var THEME_KEY = 'sayyedinfotech-theme';

  function cleanText(value) {
    return String(value || '').replace(/\s+/g, ' ').trim();
  }

  function openWhatsApp(message) {
    var url = 'https://wa.me/' + PHONE;
    if (message) url += '?text=' + encodeURIComponent(message.slice(0, 1800));
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function formMessage(form, heading) {
    var lines = [heading || 'Hi Sayyedinfotech, I would like to get in touch.'];
    if (!form) return lines[0];

    Array.prototype.forEach.call(form.elements || [], function (field) {
      if (!field.name || field.disabled || /^(submit|button|reset|password|file)$/i.test(field.type || '')) return;
      if (/^(checkbox|radio)$/i.test(field.type || '') && !field.checked) return;
      var value = cleanText(field.value);
      if (!value) return;
      var label = field.labels && field.labels.length ? cleanText(field.labels[0].textContent) : field.name;
      if (/consent|agree/i.test(field.name + ' ' + label)) return;
      lines.push(label.replace(/\s*\*\s*$/, '') + ': ' + value);
    });

    lines.push('Phone: ' + DISPLAY_PHONE);
    return lines.join('\n');
  }

  function openForForm(form, heading) {
    if (form && typeof form.checkValidity === 'function' && !form.checkValidity()) {
      if (typeof form.reportValidity === 'function') form.reportValidity();
      return;
    }
    openWhatsApp(formMessage(form, heading));
  }

  function addThemeToggle() {
    var header = document.querySelector('.tt-fs-header__inner');
    if (!header || document.getElementById('site-theme-toggle')) return;

    var button = document.createElement('button');
    button.type = 'button';
    button.id = 'site-theme-toggle';
    button.className = 'site-theme-toggle';
    button.setAttribute('aria-label', 'Switch to dark mode');
    button.innerHTML = '<svg class="site-theme-icon site-theme-icon--moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/></svg><svg class="site-theme-icon site-theme-icon--sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg><span class="site-theme-label">Dark mode</span>';
    var menuButton = header.querySelector('.tt-fs-nav__toggle');
    if (menuButton) menuButton.insertAdjacentElement('afterend', button);
    else header.appendChild(button);

    function applyTheme(theme) {
      var dark = theme === 'dark';
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('aria-pressed', dark ? 'true' : 'false');
      var label = button.querySelector('.site-theme-label');
      if (label) label.textContent = dark ? 'Light mode' : 'Dark mode';
      try { window.localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (_) {}
    }

    var storedTheme = 'light';
    try { storedTheme = window.localStorage.getItem(THEME_KEY) || 'light'; } catch (_) {}
    applyTheme(storedTheme);
    button.addEventListener('click', function () {
      applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  function addFloatingActions() {
    if (document.getElementById('site-contact-dock')) return;
    var dock = document.createElement('div');
    dock.id = 'site-contact-dock';
    dock.className = 'site-contact-dock';
    dock.innerHTML = '<a class="site-call-link" href="tel:+91' + DISPLAY_PHONE + '" aria-label="Call ' + DISPLAY_PHONE + '" title="Call ' + DISPLAY_PHONE + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l2 5-2.2 1.7a15 15 0 0 0 4.5 4.5L16 12l5 2v3c0 1.1-.9 2-2 2C10.2 19 5 13.8 5 5c0-1.1.9-2 2-2Z"/></svg><span>Call ' + DISPLAY_PHONE + '</span></a><a class="site-whatsapp-link" href="https://wa.me/' + PHONE + '" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ' + DISPLAY_PHONE + '" title="WhatsApp ' + DISPLAY_PHONE + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4A8 8 0 1 1 20 11.7Z"/><path d="M9 8.5c.3-.5.6-.5.9-.5l.6 1.4c.1.3.1.5-.1.7l-.5.6c.5 1 1.3 1.8 2.3 2.3l.6-.5c.2-.2.4-.2.7-.1l1.4.6c.3.1.3.5.2.8-.2.8-.8 1.3-1.5 1.4-1.2.2-2.8-.7-4.2-2.1-1.4-1.4-2.3-3-2.1-4.2.1-.7.6-1.3 1.4-1.5Z"/></svg><span>WhatsApp ' + DISPLAY_PHONE + '</span></a>';
    document.body.appendChild(dock);
  }

  function installWhatsAppRouting() {
    document.addEventListener('click', function (event) {
      var control = event.target && event.target.closest ? event.target.closest('a,button,[role="button"]') : null;
      if (!control) return;

      var label = cleanText(control.innerText || control.getAttribute('aria-label') || control.title).toLowerCase();
      var overlay = (control.getAttribute('data-overlay-key') || '').toLowerCase();
      var id = (control.id || '').toLowerCase();

      if (id === 'ticket-submit' || /^(submit ticket|send ticket)$/i.test(label)) {
        event.preventDefault();
        event.stopImmediatePropagation();
        var ticket = [
          'Hi Sayyedinfotech, I need support with an IT issue.',
          'Subject: ' + (document.getElementById('ticket-subject') || {}).value,
          'Priority: ' + (document.getElementById('ticket-priority') || {}).value,
          'Details: ' + (document.getElementById('ticket-details') || {}).value,
          'Phone: ' + DISPLAY_PHONE
        ].filter(function (line) { return !/:\s*(undefined)?\s*$/.test(line); }).join('\n');
        openWhatsApp(ticket);
        return;
      }

      if (/raise.*ticket|ticket.*whatsapp/i.test(label) || overlay === 'ticket-form' || id === 'support-band-ticket-btn') {
        event.preventDefault();
        event.stopImmediatePropagation();
        openWhatsApp('Hi Sayyedinfotech, I need to raise a support ticket. Please help me.');
        return;
      }

      if (/chat with.*assistant|open the assistant|open assistant|talk to a human/i.test(label) || overlay === 'ai-chat' || id === 'support-band-chat-btn' || id === 'ai-chat-drawer-handoff-btn') {
        event.preventDefault();
        event.stopImmediatePropagation();
        openWhatsApp('Hi Sayyedinfotech, I would like to chat with your support team.');
        return;
      }

      if (/^book a call$/i.test(label) && !control.classList.contains('tt-fs-nav__link')) {
        event.preventDefault();
        event.stopImmediatePropagation();
        window.location.href = 'tel:+91' + DISPLAY_PHONE;
      }
    }, true);

    document.addEventListener('submit', function (event) {
      var form = event.target;
      if (!form || !form.id) return;
      var id = form.id.toLowerCase();
      var heading = '';
      if (/ai-chat|ai-form/.test(id)) heading = 'Hi Sayyedinfotech, I have a question for your support team.';
      else if (/quick-raise|ticket/.test(id)) heading = 'Hi Sayyedinfotech, I would like to raise a support ticket.';
      else if (/book|booking/.test(id)) heading = 'Hi Sayyedinfotech, I would like to book a call.';
      else if (/contact|enquiry/.test(id)) heading = 'Hi Sayyedinfotech, I would like to make an enquiry.';
      else return;

      event.preventDefault();
      event.stopImmediatePropagation();
      openForForm(form, heading);
    }, true);
  }

  function start() {
    addThemeToggle();
    addFloatingActions();
    installWhatsAppRouting();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();

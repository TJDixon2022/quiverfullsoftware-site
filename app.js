(() => {
  const toggle = document.querySelector('.menu-toggle'), nav = document.querySelector('.navlinks');
  if (toggle && nav) {
    const close = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); };
    toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key==='Escape' && nav.classList.contains('open')) { close(); toggle.focus(); } });
  }
  const inquiry = document.getElementById('inquiry');
  if (inquiry) inquiry.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(inquiry);
    const subject = 'QuiverFull Software project inquiry' + (f.get('company') ? ' — ' + f.get('company') : '');
    const body = 'Hello Tim,\n\nI would like to discuss a software project.\n\nName: ' + f.get('name') + '\nCompany: ' + (f.get('company') || 'Not provided') + '\nEmail: ' + f.get('email') + '\n\nProject:\n' + f.get('project') + '\n\nThank you.';
    const mail = 'mailto:admin@quiverfullsoftware.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    const status = document.getElementById('form-status');
    status.hidden = false; status.textContent = 'Your inquiry is ready. Review and send it from your email app. If it does not open, email us directly at admin@quiverfullsoftware.com.';
    location.href = mail;
  });
})();

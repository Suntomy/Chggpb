/*
 * Global Pilgrim Bank — browser-side demo controller
 * Simulation only. This file does not connect to a bank or move money.
 */
(() => {
  'use strict';

  const DEMO_USERS = {
    customer: { username: '3855158987', password: 'GPB2024', name: 'Demo Customer', accountType: 'Customer' },
    admin: { username: 'admin', password: 'admin123', name: 'Demo Administrator', accountType: 'Administrator' }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  let activeMode = 'customer';

  function showMessage(message, isError = false) {
    const target = $('#loginErr');
    if (!target) return;
    target.textContent = message;
    target.style.color = isError ? '#c0392b' : '#237a45';
  }

  function setMode(mode) {
    activeMode = mode === 'admin' ? 'admin' : 'customer';
    $$('[data-mode]').forEach(button => {
      const active = button.dataset.mode === activeMode;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
    });
    const accountField = $('#acctField');
    const accountInput = $('#loginAcct');
    const passwordLabel = $('#pwLabel');
    if (accountField) accountField.hidden = activeMode === 'admin';
    if (accountInput) accountInput.value = activeMode === 'admin' ? 'admin' : '3855158987';
    if (passwordLabel) passwordLabel.textContent = 'Password';
    const passwordInput = $('#loginPw');
    if (passwordInput) passwordInput.value = activeMode === 'admin' ? '' : 'GPB2024';
    showMessage('');
  }

  function enterApp(user) {
    const login = $('#loginView');
    const app = $('#appView');
    if (login) login.hidden = true;
    if (app) app.hidden = false;
    document.body.classList.add('authenticated');

    const avatar = $('#avatar');
    if (avatar) avatar.textContent = user.accountType === 'Administrator' ? 'AD' : 'DC';

    $$('.admin-only').forEach(element => {
      element.hidden = user.accountType !== 'Administrator';
    });

    const name = $('#ovAcctName');
    if (name) name.textContent = user.name;
    const account = $('#ovAcctNo');
    if (account) account.textContent = user.accountType === 'Customer' ? user.username : 'ADMIN';
    const type = $('#ovAcctType');
    if (type) type.textContent = user.accountType;
    const status = $('#ovStatus');
    if (status) status.textContent = 'DEMO';
    const balance = $('#ovBalance');
    if (balance) balance.textContent = '₦0.00';
    navigate('overview');
  }

  function navigate(page) {
    const target = $(`#page-${CSS.escape(page)}`);
    if (!target) return;
    $$('.page').forEach(section => section.classList.toggle('active', section === target));
    $$('[data-page]').forEach(button => button.classList.toggle('active', button.dataset.page === page));
    const title = $(`[data-page="${CSS.escape(page)}"]`);
    const heading = $('#pageTitle');
    if (heading && title) heading.textContent = title.textContent.trim();
    $('#sidebar')?.classList.remove('open');
  }

  function signOut() {
    const login = $('#loginView');
    const app = $('#appView');
    if (app) app.hidden = true;
    if (login) login.hidden = false;
    const password = $('#loginPw');
    if (password) password.value = '';
    showMessage('You have signed out.');
  }

  function updateClock() {
    const clock = $('#clockPill');
    if (clock) clock.textContent = new Date().toLocaleTimeString();
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Keep the sign-in screen visible until valid demo credentials are entered.
    if ($('#appView')) $('#appView').hidden = true;
    if ($('#loginView')) $('#loginView').hidden = false;

    $$('[data-mode]').forEach(button => button.addEventListener('click', () => setMode(button.dataset.mode)));

    $('#loginForm')?.addEventListener('submit', event => {
      event.preventDefault();
      const username = ($('#loginAcct')?.value || '').trim();
      const password = ($('#loginPw')?.value || '').trim();
      const user = DEMO_USERS[activeMode];
      if (username !== user.username || password !== user.password) {
        showMessage('Invalid demo credentials. Check the credentials shown on this page.', true);
        return;
      }
      showMessage('');
      enterApp(user);
    });

    $$('[data-page]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.page)));
    $('#logoutBtn')?.addEventListener('click', signOut);
    $('#menuBtn')?.addEventListener('click', () => $('#sidebar')?.classList.toggle('open'));

    const resizeMenu = () => {
      const menu = $('#menuBtn');
      if (menu) menu.style.display = window.innerWidth <= 900 ? 'inline-flex' : 'none';
    };
    window.addEventListener('resize', resizeMenu);
    resizeMenu();
    updateClock();
    window.setInterval(updateClock, 1000);

    // Expose only harmless navigation helpers for existing inline UI controls.
    window.GPB = Object.freeze({ navigate, signOut, environment: 'DEMO' });
  });
})();

/* Shanze Partners — newsletter subscribe popup.
   Every "Subscribe" button in the footer opens a small email form.
   Signups are emailed to admin@shanzepartners.com through Web3Forms
   (the same service and access key used by the contact form). */
(function () {
  var ACCESS_KEY = 'fa662c1e-9307-4de8-a17e-70a370f8a824';
  var ZH = /^zh/i.test(document.documentElement.lang || '');
  var T = ZH ? {
    kicker: 'Shanze Partners PLLC',
    title: '随时了解最新动态',
    text: '订阅后，我们将通过电子邮件向您发送案例成果、法律观点和事务所动态。',
    name: '姓名', optional: '（选填）', email: '电子邮箱', go: '订阅',
    fine: '我们仅会使用您的电子邮箱发送事务所资讯。您可随时回复任何一封邮件退订。订阅不会建立律师与客户关系，我们发送的内容为一般性信息，不构成法律意见。律师广告。',
    close: '关闭', invalid: '请输入有效的电子邮箱地址。', busy: '订阅中…',
    ok: '谢谢——您已成功订阅。', fail: '出现问题，请重试，或发送邮件至 admin@shanzepartners.com。',
    subject: '新的订阅者 — Shanze Partners 网站（中文页面）'
  } : {
    kicker: 'Shanze Partners PLLC',
    title: 'Stay informed',
    text: 'Subscribe to receive case results, legal insights, and firm news by email.',
    name: 'Name', optional: '(optional)', email: 'Email', go: 'Subscribe',
    fine: 'We will use your email only to send firm updates. You can unsubscribe at any time by replying to any message. Subscribing does not create an attorney&ndash;client relationship, and our updates are general information, not legal advice. Attorney advertising.',
    close: 'Close', invalid: 'Please enter a valid email address.', busy: 'Subscribing…',
    ok: 'Thank you — you are subscribed.', fail: 'Something went wrong. Please try again, or email admin@shanzepartners.com.',
    subject: 'New newsletter subscriber — Shanze Partners website'
  };

  var css = '\
  .sub-overlay{position:fixed;inset:0;z-index:9999;background:rgba(26,22,22,.62);display:none;align-items:center;justify-content:center;padding:20px;}\
  .sub-overlay.open{display:flex;}\
  .sub-box{position:relative;width:100%;max-width:460px;background:#f7f4ef;color:#1a1616;padding:38px 34px 30px;box-shadow:0 24px 60px rgba(0,0,0,.35);font-family:"Archivo","Helvetica Neue",Arial,sans-serif;}\
  .sub-close{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;background:transparent;font-size:26px;line-height:1;color:#1a1616;cursor:pointer;}\
  .sub-close:hover{color:#8B2E2E;}\
  .sub-kicker{font-size:11px;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#8B2E2E;margin:0 0 10px;}\
  .sub-title{font-family:"Fraunces",Georgia,serif;font-weight:500;font-size:28px;line-height:1.15;margin:0 0 10px;}\
  .sub-text{font-size:15px;line-height:1.55;color:#3a3434;margin:0 0 20px;}\
  .sub-box label{display:block;font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;margin-bottom:6px;}\
  .sub-box input[type=email],.sub-box input[type=text]{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:12px 14px;border:1px solid rgba(26,22,22,.35);background:#fff;color:#1a1616;margin-bottom:14px;}\
  .sub-box input:focus{outline:2px solid #8B2E2E;outline-offset:1px;}\
  .sub-go{width:100%;font:inherit;font-weight:700;font-size:13px;letter-spacing:.26em;text-transform:uppercase;color:#f7f4ef;background:#1a1616;border:0;padding:14px 20px;cursor:pointer;}\
  .sub-go:hover{background:#8B2E2E;}\
  .sub-go[disabled]{opacity:.6;cursor:default;}\
  .sub-fine{font-size:12px;line-height:1.5;color:#6a6262;margin:14px 0 0;}\
  .sub-status{font-size:14px;margin:12px 0 0;min-height:1em;}\
  .sub-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0;}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var overlay = document.createElement('div');
  overlay.className = 'sub-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'subTitle');
  overlay.innerHTML =
    '<div class="sub-box">' +
      '<button type="button" class="sub-close" aria-label="' + T.close + '">&times;</button>' +
      '<p class="sub-kicker">' + T.kicker + '</p>' +
      '<h2 class="sub-title" id="subTitle">' + T.title + '</h2>' +
      '<p class="sub-text">' + T.text + '</p>' +
      '<form id="subForm" novalidate>' +
        '<input type="hidden" name="access_key" value="' + ACCESS_KEY + '">' +
        '<input type="hidden" name="subject" value="' + T.subject + '">' +
        '<input type="hidden" name="from_name" value="Shanze Partners Website">' +
        '<input type="hidden" name="source_page" value="">' +
        '<input type="checkbox" name="botcheck" class="sub-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<label for="subName">' + T.name + ' <span style="font-weight:400;letter-spacing:0;text-transform:none;">' + T.optional + '</span></label>' +
        '<input type="text" id="subName" name="name" autocomplete="name">' +
        '<label for="subEmail">' + T.email + '</label>' +
        '<input type="email" id="subEmail" name="email" autocomplete="email" required>' +
        '<button type="submit" class="sub-go">' + T.go + '</button>' +
        '<p class="sub-status" id="subStatus" role="status" aria-live="polite"></p>' +
      '</form>' +
      '<p class="sub-fine">' + T.fine + '</p>' +
    '</div>';
  document.body.appendChild(overlay);

  var form = overlay.querySelector('#subForm');
  var status = overlay.querySelector('#subStatus');
  var btn = overlay.querySelector('.sub-go');
  var lastFocus = null;

  function open() {
    lastFocus = document.activeElement;
    status.textContent = '';
    overlay.classList.add('open');
    setTimeout(function () { overlay.querySelector('#subEmail').focus(); }, 30);
  }
  function close() {
    overlay.classList.remove('open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  var triggers = document.querySelectorAll('.subscribe');
  for (var i = 0; i < triggers.length; i++) triggers[i].addEventListener('click', open);

  overlay.querySelector('.sub-close').addEventListener('click', close);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) close();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = form.elements['email'].value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.style.color = '#b3261e';
      status.textContent = T.invalid;
      return;
    }
    form.elements['source_page'].value = location.href;
    btn.disabled = true;
    var label = btn.textContent;
    btn.textContent = T.busy;
    status.textContent = '';

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.success) {
          status.style.color = '#2e7d32';
          status.textContent = T.ok;
          form.reset();
          setTimeout(close, 2600);
        } else {
          throw new Error('failed');
        }
      })
      .catch(function () {
        status.style.color = '#b3261e';
        status.textContent = T.fail;
      })
      .then(function () {
        btn.disabled = false;
        btn.textContent = label;
      });
  });
})();

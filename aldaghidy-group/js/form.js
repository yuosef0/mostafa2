/**
 * form.js
 * WhatsApp order form builder
 */

(function initForm() {
  const form = document.getElementById('order-form');
  const btn = document.getElementById('btn-whatsapp');
  if (!btn) return;

  function getVal(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }

  function markInvalid(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('invalid');
    el.addEventListener('input', () => el.classList.remove('invalid'), { once: true });
  }

  btn.addEventListener('click', () => {
    const name   = getVal('f-name');
    const phone  = getVal('f-phone');
    const city   = getVal('f-city');
    const type   = getVal('f-type');
    const area   = getVal('f-area');
    const budget = getVal('f-budget');
    const notes  = getVal('f-notes');

    let valid = true;

    if (!name)  { markInvalid('f-name');  valid = false; }
    if (!phone) { markInvalid('f-phone'); valid = false; }

    if (!valid) {
      // Scroll to first invalid field
      const firstInvalid = document.querySelector('.f-group input.invalid, .f-group select.invalid');
      if (firstInvalid) firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const lines = [
      '🏪 *طلب تجهيز محل – الدغيدي جروب*',
      '━━━━━━━━━━━━━━━━━━',
      `👤 *الاسم:* ${name}`,
      `📞 *الهاتف:* ${phone}`,
      `📍 *المنطقة:* ${city  || 'لم يحدد'}`,
      `🏪 *نوع المحل:* ${type  || 'لم يحدد'}`,
      `📐 *المساحة:* ${area  || 'لم تحدد'}`,
      `💰 *الميزانية:* ${budget || 'لم تحدد'}`,
      `📝 *ملاحظات:* ${notes || 'لا يوجد'}`,
      '━━━━━━━━━━━━━━━━━━',
      '⏰ طلب جديد من الموقع الإلكتروني',
    ];

    const msg = lines.join('\n');
    window.open('https://wa.me/201012422031?text=' + encodeURIComponent(msg), '_blank');
  });
})();

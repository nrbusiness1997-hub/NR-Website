(function () {
  'use strict';
  var T = {
    hi: {
      nav_features:'फ़ीचर', nav_pricing:'प्राइसिंग', nav_about:'हमारे बारे में', nav_demo:'डेमो बुक करें',
      hero_title:'मेडिकल स्टोर का पूरा हिसाब, एक ही सॉफ़्टवेयर में',
      hero_sub:'GST बिलिंग, पत्ती और खुली गोली की बिक्री, स्टॉक, एक्सपायरी और सप्लायर बिल। सब कुछ वैसे चलता है जैसे आपकी दुकान में चलता है।',
      hero_cta1:'फ़्री डेमो बुक करें', hero_cta2:'प्राइसिंग देखें', hero_note:'बिना इंटरनेट भी चलता है। हर स्टोर का डेटा अलग और सुरक्षित।', total:'कुल',
      t1:'बिना इंटरनेट भी चलता है', t2:'हर स्टोर का डेटा अलग', t3:'OTP लॉगिन और रोज़ का बैकअप', t4:'एक्सपायर दवा बिक नहीं सकती',
      feat_h:'आपकी दुकान के लिए सब कुछ',
      f1t:'तेज़ GST बिलिंग', f1d:'कुछ सेकंड में बिल बनाएं, GST अपने आप जुड़ता है।',
      f2t:'पत्ती + खुली गोली', f2d:'पूरी पत्ती या एक-एक गोली, दोनों की बिक्री आसान।',
      f3t:'स्टॉक मैनेजमेंट', f3d:'कौन सी दवा कितनी बची है, हमेशा पता रहे।',
      f4t:'एक्सपायरी मैनेजमेंट', f4d:'एक्सपायरी से पहले अलर्ट, एक्सपायर दवा बिल में नहीं जाएगी।',
      f5t:'सप्लायर बिल', f5d:'सप्लायर की खरीद और हिसाब एक जगह।',
      f6t:'WhatsApp पर बिल', f6d:'ग्राहक को बिल सीधे WhatsApp पर भेजें।',
      price_h:'प्राइसिंग', price_sub:'सभी प्लान पर 20% छूट + 1 महीना फ्री', off:'20% छूट', mq:'🔥 सीमित समय का ऑफर: सभी प्लान पर 20% छूट + हर प्लान पर 1 महीना फ्री!', p3:'3 महीने', p6:'6 महीने', p12:'12 महीने', p12p:'12 महीने Pro',
      best:'बेस्ट वैल्यू', choose:'यह प्लान लें', renew:'12 महीने का प्लान रिन्यू कराने पर ₹1,000 तक की सीधी छूट।',
      about_h:'हमारे बारे में', about_p:'NR Capitals मेडिकल स्टोर वालों के लिए बनाया गया आसान सॉफ़्टवेयर है। हमारा मकसद है कि आपका हिसाब सही रहे और आपका समय बचे।',
      form_h:'फ़्री डेमो बुक करें', l_name:'आपका नाम', l_shop:'दुकान का नाम', l_phone:'मोबाइल नंबर', l_city:'शहर',
      l_slot:'डेमो का समय', l_plan:'पसंदीदा प्लान', l_msg:'संदेश (वैकल्पिक)', submit:'डेमो बुक करें',
      ok:'धन्यवाद! हम जल्दी आपसे संपर्क करेंगे।', bad:'कुछ गड़बड़ हुई, कृपया फिर कोशिश करें.', title:'NR Capitals - मेडिकल स्टोर सॉफ़्टवेयर'
    },
    en: {
      nav_features:'Features', nav_pricing:'Pricing', nav_about:'About Us', nav_demo:'Book Demo',
      hero_title:"Your medical store's complete accounts, in one software",
      hero_sub:'GST billing, strip and loose tablet sales, stock, expiry and supplier bills. Everything works just the way your shop works.',
      hero_cta1:'Book Free Demo', hero_cta2:'See Pricing', hero_note:"Works even without internet. Every store's data is separate and secure.", total:'Total',
      t1:'Works without internet', t2:"Every store's data is separate", t3:'OTP login and daily backup', t4:'Expired medicine cannot be sold',
      feat_h:'Everything your shop needs',
      f1t:'Fast GST Billing', f1d:'Make a bill in seconds, GST is added automatically.',
      f2t:'Strip + Loose Tablet', f2d:'Sell a full strip or a single tablet, both are easy.',
      f3t:'Stock Management', f3d:'Always know how much of each medicine is left.',
      f4t:'Expiry Management', f4d:'Alerts before expiry, expired medicine cannot go into a bill.',
      f5t:'Supplier Bills', f5d:'Supplier purchases and accounts in one place.',
      f6t:'Bills on WhatsApp', f6d:'Send the bill to your customer directly on WhatsApp.',
      price_h:'Pricing', price_sub:'20% OFF on all plans + 1 Month FREE', off:'20% OFF', mq:'🔥 Limited time offer: 20% OFF on all plans + 1 month FREE on every plan!', p3:'3 Months', p6:'6 Months', p12:'12 Months', p12p:'12 Months Pro',
      best:'BEST VALUE', choose:'Choose this plan', renew:'Get up to ₹1,000 off when you renew a 12-month plan.',
      about_h:'About Us', about_p:'NR Capitals is easy software made for medical stores. Our goal is to keep your accounts right and save your time.',
      form_h:'Book a Free Demo', l_name:'Your name', l_shop:'Shop name', l_phone:'Mobile number', l_city:'City',
      l_slot:'Demo time', l_plan:'Preferred plan', l_msg:'Message (optional)', submit:'Book Demo',
      ok:'Thank you! We will contact you soon.', bad:'Something went wrong, please try again.', title:'NR Capitals - Medical Store Software'
    }
  };
  var lang = 'hi';
  try { lang = localStorage.getItem('nr_lang') === 'en' ? 'en' : 'hi'; } catch (_) {}
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  function setLang(l) {
    lang = l;
    all('[data-i18n]').forEach(function (el) { el.textContent = T[l][el.getAttribute('data-i18n')]; });
    all('#lang button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === l); });
    document.documentElement.lang = l; document.title = T[l].title;
    try { localStorage.setItem('nr_lang', l); } catch (_) {}
  }
  $('#lang').addEventListener('click', function (e) { if (e.target.dataset.lang) setLang(e.target.dataset.lang); });
  setLang(lang);

  // ---- tracking ----
  var vid; try { vid = localStorage.getItem('nr_vid'); if (!vid) { vid = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('nr_vid', vid); } } catch (_) { vid = 'x' + Date.now(); }
  function post(url, data) {
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  }
  post('/api/visit', { vid: vid, ref: document.referrer, path: location.pathname, lang: navigator.language, screen: screen.width + 'x' + screen.height }).catch(function () {});
  all('[data-demo]').forEach(function (a) { a.addEventListener('click', function () { post('/api/event', { vid: vid, name: 'click_book_demo', label: a.textContent.trim() }).catch(function () {}); }); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { post('/api/event', { vid: vid, name: 'view_pricing' }).catch(function () {}); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe($('#pricing'));
  }

  // ---- plan buttons fill the form ----
  all('[data-plan]').forEach(function (a) { a.addEventListener('click', function () { $('select[name=plan]').value = a.dataset.plan; }); });

  // ---- demo form ----
  var form = $('#demoForm'), msg = $('#formMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    all('.err').forEach(function (x) { x.textContent = ''; });
    msg.className = 'msg'; msg.textContent = '';
    var d = {}; new FormData(form).forEach(function (v, k) { d[k] = v; }); d.vid = vid;
    post('/api/demo', d).then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (x) {
        if (x.j.ok) { form.reset(); msg.className = 'msg ok'; msg.textContent = T[lang].ok; return; }
        if (x.j.errors) { Object.keys(x.j.errors).forEach(function (k) { var el = $('[data-e=' + k + ']'); if (el) el.textContent = x.j.errors[k]; }); return; }
        msg.className = 'msg bad'; msg.textContent = x.j.error || T[lang].bad;
      }).catch(function () { msg.className = 'msg bad'; msg.textContent = T[lang].bad; });
  });
})();

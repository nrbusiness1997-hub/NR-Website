(function () {
  'use strict';

  var T = {
    hi: {
      title: 'NR Capitals — मेडिकल स्टोर सॉफ़्टवेयर',
      nav_features: 'सुविधाएँ', nav_video: 'वीडियो', nav_pricing: 'प्लान', nav_book: 'फ्री डेमो',
      hero_chip: 'Smart Pharmacy · Smart Business',
      hero_h1: 'अब मेडिकल स्टोर मैनेजमेंट होगा पहले से भी आसान!',
      hero_p: 'बिलिंग, स्टॉक, एक्सपायरी और सप्लायर बिल — सब कुछ एक ही सॉफ़्टवेयर में।',
      hero_cta1: 'फ्री डेमो बुक करें', hero_cta2: 'वीडियो देखें',
      feat_title: 'एक ही सॉफ़्टवेयर में पाएँ',
      f1_t: 'तेज़ GST बिलिंग', f1_d: 'कुछ ही सेकंड में बिल बनाएँ और प्रिंट करें। स्टोर का नाम, GSTIN, बैच और GST बिल पर साफ़ दिखता है।',
      f2_t: 'पत्ती + खुली गोली बिलिंग', f2_d: 'पूरी पत्ती बेचें या सिर्फ़ 2 गोली — रेट अपने आप निकल जाता है।',
      f3_t: 'स्टॉक मैनेजमेंट', f3_d: 'स्टॉक वैसे दिखता है जैसे दुकान में गिनते हैं — जैसे 49 पत्ती + 8 गोली। Excel या बिल की फ़ोटो से स्टॉक जोड़ें।',
      f4_t: 'एक्सपायरी मैनेजमेंट', f4_d: 'LOW STOCK और EXPIRING की रंगीन चेतावनी। एक्सपायर दवा बिक नहीं सकती।',
      f5_t: 'सप्लायर बिल मैनेजमेंट', f5_d: 'सप्लायर अपने लॉगिन से माल की लिस्ट भेजता है, आप जाँचकर Confirm दबाएँ — माल सीधे स्टॉक में।',
      f6_t: 'WhatsApp पर बिल शेयर', f6_d: 'एक बटन से ग्राहक को बिल भेजें। Excel/CSV रिपोर्ट अकाउंटेंट के लिए।',
      video_title: '5 मिनट से कम में पूरा सॉफ़्टवेयर देखें',
      why_title: 'और भी ख़ास बातें',
      w1: 'दुकान के कंप्यूटर पर बिलिंग, स्टॉक, रिपोर्ट और प्रिंट बिना इंटरनेट चलते हैं',
      w2: 'उसी Wi-Fi पर दूसरा कंप्यूटर या मोबाइल भी जोड़ें',
      w3: 'हर स्टोर का डेटा पूरी तरह अलग और सुरक्षित, OTP से लॉगिन',
      w4: 'रोज़ का Backup — पेनड्रॉइव या Google Drive में',
      price_title: 'स्पेशल सब्सक्रिप्शन ऑफ़र',
      p3: '3 महीने', p6: '6 महीने', p12: '12 महीने', p12p: '12 महीने Pro', best: 'BEST VALUE',
      free_month: 'हर प्लान पर +1 महीना FREE!',
      loy_t: 'Loyalty Renewal Offer', loy_big: '₹1,000 तक की सीधी छूट!',
      loy_d: 'पूरे साल (12 महीने) का प्लान लेकर रिन्यूअल कराने पर।',
      form_title: 'FREE डेमो बुक करें', form_sub: 'नीचे जानकारी भरें, हम आपसे जल्दी संपर्क करेंगे।',
      l_name: 'आपका नाम *', l_shop: 'दुकान का नाम *', l_phone: 'मोबाइल नंबर *', l_city: 'शहर',
      l_slot: 'डेमो का समय', l_plan: 'पसंदीदा प्लान', l_msg: 'कोई सवाल या संदेश',
      ph_phone: '10 अंकों का मोबाइल नंबर',
      o_any: 'कोई भी समय', o_morning: 'सुबह', o_afternoon: 'दोपहर', o_evening: 'शाम', o_notsure: 'अभी तय नहीं',
      btn_send: 'डेमो बुक करें', btn_sending: 'भेज रहे हैं…',
      err_name: 'अपना नाम लिखें।', err_shop: 'दुकान का नाम लिखें।', err_phone: '10 अंकों का सही मोबाइल नंबर लिखें।',
      err_net: 'कुछ गड़बड़ हो गई। कृपया थोड़ी देर बाद फिर कोशिश करें।',
      err_many: 'बहुत बार कोशिश हो गई। थोड़ी देर बाद फिर कोशिश करें।',
      ok: '✅ धन्यवाद! आपकी डेमो बुकिंग मिल गई है। हम जल्दी आपसे संपर्क करेंगे।',
      foot_t: 'स्मार्ट फार्मेसी, स्मार्ट बिज़नेस', lang_btn: 'English'
    },
    en: {
      title: 'NR Capitals — Medical Store Software',
      nav_features: 'Features', nav_video: 'Video', nav_pricing: 'Plans', nav_book: 'Free Demo',
      hero_chip: 'Smart Pharmacy · Smart Business',
      hero_h1: 'Medical store management, easier than ever!',
      hero_p: 'Billing, stock, expiry and supplier bills — all in one software.',
      hero_cta1: 'Book a free demo', hero_cta2: 'Watch video',
      feat_title: 'Everything in one software',
      f1_t: 'Fast GST billing', f1_d: 'Make and print a bill in seconds. Store name, GSTIN, batch and GST are shown clearly on the bill.',
      f2_t: 'Strip + loose tablet billing', f2_d: 'Sell a full strip or just 2 tablets — the rate is calculated automatically.',
      f3_t: 'Stock management', f3_d: 'Stock is shown the way a shop counts it — like 49 strips + 8 tabs. Add stock from Excel or a photo of the bill.',
      f4_t: 'Expiry management', f4_d: 'Coloured LOW STOCK and EXPIRING warnings. Expired medicine cannot be sold.',
      f5_t: 'Supplier bill management', f5_d: 'Your supplier sends the item list from his own login; you check and press Confirm — goods go straight into stock.',
      f6_t: 'WhatsApp bill sharing', f6_d: 'Send the bill to the customer with one button. Excel/CSV reports for your accountant.',
      video_title: 'See the whole software in under 5 minutes',
      why_title: 'More good things',
      w1: 'On the shop computer, billing, stock, reports and printing work without internet',
      w2: 'Connect a second computer or mobile on the same Wi-Fi',
      w3: 'Every store’s data is fully separate and secure, login with OTP',
      w4: 'Daily backup — to a pendrive or Google Drive',
      price_title: 'Special subscription offers',
      p3: '3 Months', p6: '6 Months', p12: '12 Months', p12p: '12 Months Pro', best: 'BEST VALUE',
      free_month: '+1 Month FREE on every plan!',
      loy_t: 'Loyalty Renewal Offer', loy_big: 'Up to ₹1,000 instant discount!',
      loy_d: 'When you renew with the full-year (12 months) plan.',
      form_title: 'Book your FREE demo', form_sub: 'Fill in the details below and we will contact you soon.',
      l_name: 'Your name *', l_shop: 'Shop name *', l_phone: 'Mobile number *', l_city: 'City',
      l_slot: 'Preferred demo time', l_plan: 'Preferred plan', l_msg: 'Any question or message',
      ph_phone: '10-digit mobile number',
      o_any: 'Any time', o_morning: 'Morning', o_afternoon: 'Afternoon', o_evening: 'Evening', o_notsure: 'Not decided yet',
      btn_send: 'Book demo', btn_sending: 'Sending…',
      err_name: 'Please enter your name.', err_shop: 'Please enter your shop name.', err_phone: 'Please enter a valid 10-digit mobile number.',
      err_net: 'Something went wrong. Please try again in a while.',
      err_many: 'Too many attempts. Please try again in a while.',
      ok: '✅ Thank you! Your demo request has been received. We will contact you soon.',
      foot_t: 'Smart Pharmacy, Smart Business', lang_btn: 'हिन्दी'
    }
  };

  var lang = 'hi';
  try { var s = localStorage.getItem('lang'); if (s === 'en' || s === 'hi') lang = s; } catch (e) {}

  function t(k) { return (T[lang] && T[lang][k]) || T.hi[k] || k; }

  function apply() {
    document.documentElement.lang = lang;
    document.title = t('title');
    var i, els = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute('data-i18n'));
    els = document.querySelectorAll('[data-i18n-ph]');
    for (i = 0; i < els.length; i++) els[i].setAttribute('placeholder', t(els[i].getAttribute('data-i18n-ph')));
    var b = document.getElementById('lang-btn');
    if (b) b.textContent = t('lang_btn');
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent('langchange'));
  }

  window.I18N = { t: t, get lang() { return lang; }, set: setLang };

  document.addEventListener('DOMContentLoaded', function () {
    apply();
    var b = document.getElementById('lang-btn');
    if (b) b.addEventListener('click', function () { setLang(lang === 'hi' ? 'en' : 'hi'); });
  });
})();

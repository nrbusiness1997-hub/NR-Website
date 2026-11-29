(function () {
  'use strict';

  var T = {
    hi: {
      admin: 'एडमिन डैशबोर्ड', refresh: 'रिफ्रेश', lang_btn: 'English',
      t_demos: 'डेमो रिक्वेस्ट', t_visits: 'विज़िटर', t_events: 'क्लिक / गतिविधि',
      csv: 'CSV डाउनलोड (डेमो)', empty: 'अभी कोई डेटा नहीं है।', err: 'डेटा लोड नहीं हुआ। पेज रिफ्रेश करें।',
      updated: 'अपडेट:',
      s_visitsToday: 'आज के विज़िट', s_uniqueToday: 'आज के यूनिक विज़िटर', s_visitsAll: 'कुल विज़िट',
      s_uniqueAll: 'कुल यूनिक विज़िटर', s_demos: 'डेमो बुकिंग', s_sawPricing: 'प्लान सेक्शन देखा', s_clickedDemo: 'डेमो बटन क्लिक',
      c_time: 'समय', c_name: 'नाम', c_shop: 'दुकान', c_phone: 'मोबाइल', c_city: 'शहर', c_slot: 'समय पसंद',
      c_plan: 'प्लान', c_msg: 'संदेश', c_device: 'डिवाइस', c_source: 'कहाँ से आया', c_ip: 'IP', c_lang: 'भाषा',
      c_event: 'इवेंट', c_label: 'लेबल', wa: 'WhatsApp'
    },
    en: {
      admin: 'Admin Dashboard', refresh: 'Refresh', lang_btn: 'हिन्दी',
      t_demos: 'Demo requests', t_visits: 'Visitors', t_events: 'Clicks / activity',
      csv: 'Download CSV (demos)', empty: 'No data yet.', err: 'Could not load data. Please refresh the page.',
      updated: 'Updated:',
      s_visitsToday: 'Visits today', s_uniqueToday: 'Unique visitors today', s_visitsAll: 'Total visits',
      s_uniqueAll: 'Total unique visitors', s_demos: 'Demo bookings', s_sawPricing: 'Saw pricing section', s_clickedDemo: 'Clicked demo button',
      c_time: 'Time', c_name: 'Name', c_shop: 'Shop', c_phone: 'Mobile', c_city: 'City', c_slot: 'Preferred time',
      c_plan: 'Plan', c_msg: 'Message', c_device: 'Device', c_source: 'Source', c_ip: 'IP', c_lang: 'Language',
      c_event: 'Event', c_label: 'Label', wa: 'WhatsApp'
    }
  };
  var lang = 'hi';
  try { var s = localStorage.getItem('adminLang'); if (s === 'en' || s === 'hi') lang = s; } catch (e) {}
  var t = function (k) { return T[lang][k] || k; };

  var COLS = {
    demos: ['t', 'name', 'shop', 'phone', 'city', 'slot', 'plan', 'message'],
    visits: ['t', 'device', 'source', 'ip', 'lang'],
    events: ['t', 'name', 'label', 'ip']
  };
  var HEAD = {
    t: 'c_time', name: 'c_name', shop: 'c_shop', phone: 'c_phone', city: 'c_city', slot: 'c_slot', plan: 'c_plan',
    message: 'c_msg', device: 'c_device', source: 'c_source', ip: 'c_ip', lang: 'c_lang'
  };
  var tab = 'demos', data = null, updatedAt = null;
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, text, cls) {
    var e = document.createElement(tag);
    if (text != null) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  function fmt(iso) {
    var d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  }

  function applyStatic() {
    document.documentElement.lang = lang;
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute('data-i18n'));
    $('lang-btn').textContent = t('lang_btn');
  }

  function renderStats() {
    var box = $('stats'); box.textContent = '';
    if (!data) return;
    ['visitsToday', 'uniqueToday', 'visitsAll', 'uniqueAll', 'demos', 'sawPricing', 'clickedDemo'].forEach(function (k) {
      var c = el('div', null, 'stat');
      c.appendChild(el('div', String(data.totals[k] || 0), 'n'));
      c.appendChild(el('div', t('s_' + k), 'l'));
      box.appendChild(c);
    });
  }

  function renderTable() {
    var tbl = $('tbl'); tbl.textContent = '';
    var rows = data ? data[tab] : [];
    $('empty').hidden = !data || rows.length > 0;
    if (!data || !rows.length) return;
    var cols = COLS[tab];
    var thead = el('thead'), hr = el('tr');
    cols.forEach(function (c) { hr.appendChild(el('th', t(tab === 'events' && c === 'name' ? 'c_event' : (HEAD[c] || 'c_label')))); });
    if (tab === 'demos') hr.appendChild(el('th', t('wa')));
    thead.appendChild(hr); tbl.appendChild(thead);
    var tb = el('tbody');
    rows.forEach(function (r) {
      var tr = el('tr');
      cols.forEach(function (c) {
        var v = r[c] == null ? '' : r[c];
        var td = el('td', c === 't' ? fmt(v) : String(v));
        if (c === 'message') td.className = 'msg';
        tr.appendChild(td);
      });
      if (tab === 'demos') {
        var td = el('td'), ph = String(r.phone || '').replace(/\D/g, '');
        if (ph) {
          var a = el('a', t('wa'), 'wa');
          a.href = 'https://wa.me/91' + ph; a.target = '_blank'; a.rel = 'noopener';
          td.appendChild(a);
        }
        tr.appendChild(td);
      }
      tb.appendChild(tr);
    });
    tbl.appendChild(tb);
  }

  function renderUpdated() { $('updated').textContent = updatedAt ? t('updated') + ' ' + updatedAt.toLocaleTimeString() : ''; }
  function renderAll() { applyStatic(); renderStats(); renderTable(); renderUpdated(); }

  function load() {
    fetch('/api/admin/data', { cache: 'no-store', credentials: 'same-origin' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { data = j; updatedAt = new Date(); $('err').hidden = true; renderAll(); })
      .catch(function () { $('err').hidden = false; });
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyStatic();
    $('refresh').addEventListener('click', load);
    $('lang-btn').addEventListener('click', function () {
      lang = lang === 'hi' ? 'en' : 'hi';
      try { localStorage.setItem('adminLang', lang); } catch (e) {}
      renderAll();
    });
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].addEventListener('click', function (e) {
      tab = e.currentTarget.getAttribute('data-tab');
      for (var j = 0; j < tabs.length; j++) tabs[j].classList.toggle('on', tabs[j] === e.currentTarget);
      renderTable();
    });
    load();
    setInterval(load, 30000);
  });
})();

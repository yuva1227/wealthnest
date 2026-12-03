(function () {
  'use strict';

  var STORAGE_KEY = 'wealthnest';

  function getTodayDate() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function getSampleEntries() {
    var today = getTodayDate();
    return [
      { id: 'sample-1', type: 'income', amount: 7500, date: today, reason: 'Money from home' },
      { id: 'sample-2', type: 'expense', amount: 80, date: today, reason: 'Food' },
      { id: 'sample-3', type: 'expense', amount: 70, date: today, reason: 'Travel' },
      { id: 'sample-4', type: 'expense', amount: 40, date: today, reason: 'Stationery' }
    ];
  }

  function handleResetHook() {
    var params = new URLSearchParams(window.location.search);
    var isReset = params.get('reset') === '1';
    if (isReset) {
      window.localStorage.removeItem(STORAGE_KEY);
      window.history.replaceState(null, '', window.location.pathname);
    }
    return isReset;
  }

  function loadEntries(isReset) {
    var raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== null) {
      try {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      } catch (_err) {
        return [];
      }
    }
    if (isReset) {
      return [];
    }
    var samples = getSampleEntries();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(samples));
    return samples;
  }

  function renderEntries(entries) {
    var listEl = document.getElementById('entryList');
    var countEl = document.getElementById('entryCount');

    countEl.textContent = entries.length === 1 ? '1 entry' : entries.length + ' entries';
    listEl.textContent = '';

    if (entries.length === 0) {
      var emptyItem = document.createElement('li');
      emptyItem.className = 'empty-note';
      emptyItem.textContent = 'No entries saved yet.';
      listEl.appendChild(emptyItem);
      return;
    }

    entries.forEach(function (entry) {
      var li = document.createElement('li');
      li.className = 'entry-item';

      var info = document.createElement('div');
      info.className = 'entry-info';

      var reason = document.createElement('div');
      reason.className = 'entry-reason';
      reason.textContent = entry.reason;

      var meta = document.createElement('div');
      meta.className = 'entry-meta';

      var badge = document.createElement('span');
      badge.className = 'entry-badge ' + (entry.type === 'income' ? 'is-income' : 'is-expense');
      badge.textContent = entry.type === 'income' ? 'Received' : 'Expense';

      var dateText = document.createElement('span');
      dateText.textContent = entry.date;

      meta.appendChild(badge);
      meta.appendChild(dateText);

      info.appendChild(reason);
      info.appendChild(meta);

      var amount = document.createElement('div');
      amount.className = 'entry-amount ' + (entry.type === 'income' ? 'is-income' : 'is-expense');
      amount.textContent = (entry.type === 'income' ? '+' : '-') + entry.amount;

      li.appendChild(info);
      li.appendChild(amount);
      listEl.appendChild(li);
    });
  }

  var didReset = handleResetHook();
  var entries = loadEntries(didReset);
  renderEntries(entries);
}());

(function () {
  'use strict';

  var STORAGE_KEY = 'wealthnest';

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function formatRs(value) {
    var num = round2(Number(value) || 0);
    var sign = num < 0 ? '-' : '';
    var abs = Math.abs(num);
    var text = Math.abs(abs - Math.round(abs)) < 0.005 ? String(Math.round(abs)) : abs.toFixed(2);
    return sign + '₹' + text;
  }

  function getTodayDate() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function getDaysInMonth(year, month) {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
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

  function loadAppData(isReset) {
    var raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== null) {
      try {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.entries)) {
          return {
            entries: parsed.entries,
            savingsGoal: Math.max(0, Number(parsed.savingsGoal) || 0)
          };
        }
        if (Array.isArray(parsed)) {
          return { entries: parsed, savingsGoal: 2000 };
        }
      } catch (_err) {
        return { entries: [], savingsGoal: 2000 };
      }
    }
    if (isReset) {
      return { entries: [], savingsGoal: 2000 };
    }
    var initial = { entries: getSampleEntries(), savingsGoal: 2000 };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }

  function saveAppData(data) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  var didReset = handleResetHook();
  var appData = loadAppData(didReset);

  var els = {
    balanceHero: document.getElementById('balanceHero'),
    currentBalance: document.getElementById('currentBalance'),
    totalReceived: document.getElementById('totalReceived'),
    totalSpent: document.getElementById('totalSpent'),
    maxExpense: document.getElementById('maxExpense'),
    maxExpenseNote: document.getElementById('maxExpenseNote'),
    minExpense: document.getElementById('minExpense'),
    minExpenseNote: document.getElementById('minExpenseNote'),

    entryForm: document.getElementById('entryForm'),
    btnExpense: document.getElementById('btnExpense'),
    btnIncome: document.getElementById('btnIncome'),
    entryType: document.getElementById('entryType'),
    entryAmount: document.getElementById('entryAmount'),
    entryDate: document.getElementById('entryDate'),
    entryReason: document.getElementById('entryReason'),
    formMessage: document.getElementById('formMessage'),

    predictorMonthLabel: document.getElementById('predictorMonthLabel'),
    estMonthEndBalance: document.getElementById('estMonthEndBalance'),
    possibleSavings: document.getElementById('possibleSavings'),
    predictorPaceText: document.getElementById('predictorPaceText'),
    savingsGoalInput: document.getElementById('savingsGoalInput'),
    goalStatusText: document.getElementById('goalStatusText'),

    entryCount: document.getElementById('entryCount'),
    entryList: document.getElementById('entryList')
  };

  function setEntryType(type) {
    var isExpense = type !== 'income';
    els.entryType.value = isExpense ? 'expense' : 'income';
    els.btnExpense.classList.toggle('is-active', isExpense);
    els.btnExpense.setAttribute('aria-pressed', String(isExpense));
    els.btnIncome.classList.toggle('is-active', !isExpense);
    els.btnIncome.setAttribute('aria-pressed', String(!isExpense));
  }

  function computeDashboard(entries) {
    var received = 0;
    var spent = 0;
    var maxExp = null;
    var minExp = null;

    for (var i = 0; i < entries.length; i += 1) {
      var e = entries[i];
      var amt = Number(e.amount) || 0;
      if (e.type === 'income') {
        received += amt;
      } else {
        spent += amt;
        if (!maxExp || amt > maxExp.amount) {
          maxExp = { amount: round2(amt), reason: e.reason, date: e.date };
        }
        if (!minExp || amt < minExp.amount) {
          minExp = { amount: round2(amt), reason: e.reason, date: e.date };
        }
      }
    }

    return {
      totalReceived: round2(received),
      totalSpent: round2(spent),
      currentBalance: round2(received - spent),
      maxExpense: maxExp,
      minExpense: minExp
    };
  }

  function pickActiveMonth(entries, todayStr) {
    var latestMonth = '';
    for (var i = 0; i < entries.length; i += 1) {
      var d = entries[i].date || '';
      if (/^\d{4}-\d{2}-\d{2}$/.test(d)) {
        var m = d.slice(0, 7);
        if (!latestMonth || m > latestMonth) {
          latestMonth = m;
        }
      }
    }
    return latestMonth || todayStr.slice(0, 7);
  }

  function computePrediction(entries, goal) {
    var todayStr = getTodayDate();
    var todayMonth = todayStr.slice(0, 7);
    var todayDay = Number(todayStr.slice(8, 10));
    var monthStr = pickActiveMonth(entries, todayStr);

    var parts = monthStr.split('-').map(Number);
    var daysInMonth = getDaysInMonth(parts[0], parts[1]);

    var received = 0;
    var spent = 0;
    var maxEntryDay = 0;
    var maxExpenseDay = 0;

    for (var i = 0; i < entries.length; i += 1) {
      var e = entries[i];
      if (!e.date || e.date.slice(0, 7) !== monthStr) {
        continue;
      }
      var day = Number(e.date.slice(8, 10));
      if (day > maxEntryDay) {
        maxEntryDay = day;
      }
      var amt = Number(e.amount) || 0;
      if (e.type === 'income') {
        received += amt;
      } else {
        spent += amt;
        if (day > maxExpenseDay) {
          maxExpenseDay = day;
        }
      }
    }

    var daysElapsed;
    if (monthStr === todayMonth) {
      daysElapsed = Math.max(todayDay, maxEntryDay);
    } else {
      daysElapsed = maxExpenseDay || maxEntryDay || daysInMonth;
    }
    daysElapsed = Math.max(1, Math.min(daysInMonth, daysElapsed));
    var daysRemaining = Math.max(0, daysInMonth - daysElapsed);

    var dailyPace = round2(spent / daysElapsed);
    var projectedRemainingSpend = round2(dailyPace * daysRemaining);
    var estEndBalance = round2(received - spent - projectedRemainingSpend);
    var possibleSavings = round2(Math.max(0, estEndBalance));
    var cleanGoal = Math.max(0, Number(goal) || 0);
    var diff = round2(possibleSavings - cleanGoal);

    return {
      monthStr: monthStr,
      daysInMonth: daysInMonth,
      daysElapsed: daysElapsed,
      daysRemaining: daysRemaining,
      spent: round2(spent),
      dailyPace: dailyPace,
      estEndBalance: estEndBalance,
      possibleSavings: possibleSavings,
      goal: round2(cleanGoal),
      goalDiff: diff
    };
  }

  function renderDashboard() {
    var stats = computeDashboard(appData.entries);
    els.currentBalance.textContent = formatRs(stats.currentBalance);
    els.balanceHero.classList.toggle('is-negative', stats.currentBalance < 0);
    els.totalReceived.textContent = formatRs(stats.totalReceived);
    els.totalSpent.textContent = formatRs(stats.totalSpent);

    if (stats.maxExpense) {
      els.maxExpense.textContent = formatRs(stats.maxExpense.amount);
      els.maxExpenseNote.textContent = stats.maxExpense.reason;
    } else {
      els.maxExpense.textContent = '—';
      els.maxExpenseNote.textContent = 'No expenses yet';
    }

    if (stats.minExpense) {
      els.minExpense.textContent = formatRs(stats.minExpense.amount);
      els.minExpenseNote.textContent = stats.minExpense.reason;
    } else {
      els.minExpense.textContent = '—';
      els.minExpenseNote.textContent = 'No expenses yet';
    }
  }

  function renderPredictor() {
    var pred = computePrediction(appData.entries, appData.savingsGoal);
    els.predictorMonthLabel.textContent = pred.monthStr + ' (' + pred.daysInMonth + ' days)';
    els.estMonthEndBalance.textContent = formatRs(pred.estEndBalance);
    els.estMonthEndBalance.className = 'stat-value ' + (pred.estEndBalance >= 0 ? 'is-income' : 'is-expense');
    els.possibleSavings.textContent = formatRs(pred.possibleSavings);

    if (pred.spent === 0 && appData.entries.length === 0) {
      els.predictorPaceText.textContent = 'Add income and expenses to see your daily spending pace.';
    } else {
      els.predictorPaceText.textContent =
        'Day ' + pred.daysElapsed + ' of ' + pred.daysInMonth +
        ': spending ' + formatRs(pred.dailyPace) + ' per day (' +
        pred.daysRemaining + ' days left).';
    }

    if (pred.goal <= 0) {
      els.goalStatusText.textContent = 'Enter a savings goal above to check your target.';
      els.goalStatusText.className = 'goal-status';
    } else if (pred.goalDiff < 0) {
      var shortBy = Math.abs(pred.goalDiff);
      els.goalStatusText.textContent =
        'You are ' + formatRs(shortBy) + ' short of your ' + formatRs(pred.goal) + ' goal.';
      els.goalStatusText.className = 'goal-status is-short';
    } else {
      els.goalStatusText.textContent =
        'On track to meet your ' + formatRs(pred.goal) + ' goal (extra ' + formatRs(pred.goalDiff) + ').';
      els.goalStatusText.className = 'goal-status is-met';
    }
  }

  function renderEntries() {
    var entries = appData.entries;
    els.entryCount.textContent = entries.length === 1 ? '1 entry' : entries.length + ' entries';
    els.entryList.textContent = '';

    if (entries.length === 0) {
      var emptyItem = document.createElement('li');
      emptyItem.className = 'empty-note';
      emptyItem.textContent = 'No entries saved yet.';
      els.entryList.appendChild(emptyItem);
      return;
    }

    var sorted = entries.slice().sort(function (a, b) {
      if (a.date !== b.date) {
        return a.date < b.date ? 1 : -1;
      }
      return 0;
    });

    var frag = document.createDocumentFragment();
    sorted.forEach(function (entry) {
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

      var right = document.createElement('div');
      right.className = 'entry-right';

      var amount = document.createElement('div');
      amount.className = 'entry-amount ' + (entry.type === 'income' ? 'is-income' : 'is-expense');
      amount.textContent = (entry.type === 'income' ? '+' : '-') + formatRs(entry.amount);

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-delete';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', function () {
        appData.entries = appData.entries.filter(function (item) {
          return item.id !== entry.id;
        });
        saveAppData(appData);
        renderAll();
      });

      right.appendChild(amount);
      right.appendChild(delBtn);

      li.appendChild(info);
      li.appendChild(right);
      frag.appendChild(li);
    });

    els.entryList.appendChild(frag);
  }

  function renderAll() {
    renderDashboard();
    renderPredictor();
    renderEntries();
  }

  function validateEntry(amountRaw, dateRaw, reasonRaw) {
    var amountStr = String(amountRaw || '').trim();
    var reasonStr = String(reasonRaw || '').trim();
    var dateStr = String(dateRaw || '').trim();

    if (!amountStr || !reasonStr) {
      return { ok: false, message: 'Please fill in both amount and reason.' };
    }

    if (!/^-?\d+(\.\d+)?$/.test(amountStr)) {
      return { ok: false, message: 'Please enter a valid number for amount.' };
    }

    var amountNum = Number(amountStr);
    if (amountNum === 0) {
      return { ok: false, message: 'No amount present' };
    }

    if (!Number.isFinite(amountNum) || amountNum < 0) {
      return { ok: false, message: 'Please enter an amount greater than 0.' };
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      return { ok: false, message: 'Please pick a valid date.' };
    }

    return {
      ok: true,
      entry: {
        id: 'tx-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
        type: els.entryType.value === 'income' ? 'income' : 'expense',
        amount: round2(amountNum),
        date: dateStr,
        reason: reasonStr
      }
    };
  }

  els.btnExpense.addEventListener('click', function () {
    setEntryType('expense');
  });

  els.btnIncome.addEventListener('click', function () {
    setEntryType('income');
  });

  els.entryForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var result = validateEntry(els.entryAmount.value, els.entryDate.value, els.entryReason.value);
    if (!result.ok) {
      els.formMessage.className = 'form-message';
      els.formMessage.textContent = result.message;
      return;
    }

    appData.entries.unshift(result.entry);
    saveAppData(appData);

    els.formMessage.className = 'form-message is-ok';
    els.formMessage.textContent = 'Saved.';
    els.entryAmount.value = '';
    els.entryReason.value = '';
    renderAll();
  });

  els.savingsGoalInput.addEventListener('input', function () {
    var raw = String(els.savingsGoalInput.value || '').trim();
    if (/^\d+(\.\d+)?$/.test(raw)) {
      appData.savingsGoal = round2(Number(raw));
    } else {
      appData.savingsGoal = 0;
    }
    saveAppData(appData);
    renderPredictor();
  });

  els.entryDate.value = getTodayDate();
  els.savingsGoalInput.value = String(appData.savingsGoal);
  setEntryType('expense');
  renderAll();
}());

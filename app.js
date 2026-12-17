'use strict';
/* CRM Sales Pipeline Dashboard — front-end demo with sample data.
   Pure logic functions are exported for Node tests; DOM code runs only in browser. */

var STAGES = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'];
var OPEN_STAGES = ['New', 'Contacted', 'Qualified', 'Proposal'];
var SOURCES = ['Website', 'Instagram DM', 'Referral', 'Email Outreach', 'Walk-in'];
var STAGE_PROBABILITY = { New: 10, Contacted: 25, Qualified: 50, Proposal: 75, Won: 100, Lost: 0 };
var STORAGE_KEY = 'crm-pipeline-dashboard-v1';

/* ---------- i18n (AtlasI18n runtime in i18n.js; stage/source IDs stay English) ---------- */

function t(key, vars) {
  var I = (typeof AtlasI18n !== 'undefined') ? AtlasI18n : null;
  if (I && typeof I.t === 'function') return I.t(key, vars);
  return key;
}
function currentLang() {
  var I = (typeof AtlasI18n !== 'undefined') ? AtlasI18n : null;
  return (I && I.lang === 'ja') ? 'ja' : 'en';
}
function stageLabel(stage) { return t('stage.' + stage); }
function sourceLabel(source) { return t('source.' + source); }
function fmtDate(iso) {
  if (!iso) return '—';
  if (currentLang() !== 'ja') return iso;
  var parts = String(iso).split('-');
  if (parts.length !== 3) return iso;
  return new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })
    .format(new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
}

/* Seed leads are stored canonically (English); company/note display localizes by
   seed ID only while the stored value still equals the canonical seed value.
   Person names stay; user edits are never translated. */
var SEED_CANONICAL = {};
seedLeads().forEach(function (l) { SEED_CANONICAL[l.id] = { company: l.company, note: l.note }; });
function displayCompany(lead) {
  var c = lead && SEED_CANONICAL[lead.id];
  if (c && lead.company === c.company) return t('seed.' + lead.id + '.company');
  return lead ? lead.company : '';
}
function displayNote(lead) {
  var c = lead && SEED_CANONICAL[lead.id];
  if (c && lead.note === c.note) return t('seed.' + lead.id + '.note');
  return lead ? (lead.note || '') : '';
}

function stageProbability(stage) {
  return Object.prototype.hasOwnProperty.call(STAGE_PROBABILITY, stage) ? STAGE_PROBABILITY[stage] : 10;
}
function isOpen(lead) { return OPEN_STAGES.indexOf(lead.stage) !== -1; }
function totalPipelineValue(leads) {
  return leads.filter(function (l) { return l.stage !== 'Lost'; })
    .reduce(function (s, l) { return s + (Number(l.value) || 0); }, 0);
}
function weightedForecast(leads) {
  return Math.round(leads.filter(isOpen).reduce(function (s, l) {
    var p = (l.probability == null ? stageProbability(l.stage) : Number(l.probability)) / 100;
    return s + (Number(l.value) || 0) * p;
  }, 0));
}
function wonRevenue(leads) {
  return leads.filter(function (l) { return l.stage === 'Won'; })
    .reduce(function (s, l) { return s + (Number(l.value) || 0); }, 0);
}
function winRate(leads) {
  var won = leads.filter(function (l) { return l.stage === 'Won'; }).length;
  var lost = leads.filter(function (l) { return l.stage === 'Lost'; }).length;
  if (won + lost === 0) return 0;
  return Math.round((won / (won + lost)) * 100);
}
function averageDealSize(leads) {
  if (!leads.length) return 0;
  return Math.round(leads.reduce(function (s, l) { return s + (Number(l.value) || 0); }, 0) / leads.length);
}
/* Share of all leads currently in each stage (%), plus reach-through for open stages. */
function stageConversion(leads) {
  var total = leads.length || 1;
  return STAGES.map(function (stage) {
    var count = leads.filter(function (l) { return l.stage === stage; }).length;
    return { stage: stage, count: count, percent: Math.round((count / total) * 100) };
  });
}
function columnTotals(leads, stage) {
  var inStage = leads.filter(function (l) { return l.stage === stage; });
  return { count: inStage.length, value: inStage.reduce(function (s, l) { return s + (Number(l.value) || 0); }, 0) };
}
function todayString(now) {
  var d = now ? new Date(now) : new Date();
  var m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + m + '-' + day;
}
function dueFollowUps(leads, today) {
  var t = today || todayString();
  return leads.filter(function (l) {
    return isOpen(l) && l.followUp && l.followUp <= t;
  }).map(function (l) {
    return Object.assign({}, l, { overdue: l.followUp < t, dueToday: l.followUp === t });
  }).sort(function (a, b) { return a.followUp < b.followUp ? -1 : 1; });
}
function moveStage(lead, direction) {
  var i = STAGES.indexOf(lead.stage);
  var next = i + direction;
  if (next < 0 || next >= STAGES.length) return lead.stage;
  return STAGES[next];
}
function formatINR(n) {
  n = Number(n) || 0;
  if (n >= 100000) return '₹' + (n / 100000).toFixed(n % 100000 === 0 ? 0 : 2).replace(/\.?0+$/, '') + 'L';
  if (n >= 1000) return '₹' + Math.round(n / 1000) + 'k';
  return '₹' + n.toLocaleString('en-IN');
}
function fullINR(n) { return '₹' + (Number(n) || 0).toLocaleString('en-IN'); }

function offsetDate(days) {
  var d = new Date(); d.setDate(d.getDate() + days); return todayString(d);
}
function seedLeads() {
  var raw = [
    ['Priya Sharma', 'Sharma Dental Clinic — Website revamp', 'priya@sharmadental.in', 45000, 'Qualified', 'Website', 6, 0, 'Shared portfolio; wants online booking'],
    ['Rahul Verma', 'FitTrack Gym — Landing page + ads', '+91 98XXX 21045', 35000, 'Proposal', 'Instagram DM', 4, -2, 'Proposal sent; follow up on pricing'],
    ['Ananya Gupta', 'GlowSkin Studio — E-commerce store', 'ananya@glowskin.example', 120000, 'Proposal', 'Referral', 9, 1, 'Demo call done; discussing payment gateway'],
    ['Vikram Mehta', 'Mehta Electronics — CRM setup', '+91 99XXX 88412', 80000, 'Contacted', 'Walk-in', 12, 0, 'Visited store; needs billing + lead tracking'],
    ['Sneha Iyer', 'Iyer Legal — Website + SEO', 'sneha@iyerlegal.example', 60000, 'New', 'Website', 14, 2, 'Enquiry via contact form'],
    ['Arjun Singh', 'Singh Transport — Fleet dashboard', '+91 97XXX 33120', 200000, 'Qualified', 'Referral', 18, 3, 'Needs driver tracking; budget approved in principle'],
    ['Kavita Rao', 'Kavita Boutique — Instagram shop', 'kavita@boutique.example', 25000, 'Contacted', 'Instagram DM', 7, -1, 'Asked for catalogue page pricing'],
    ['Mohd. Faizan', 'Faizan Foods — Online ordering site', '+91 96XXX 77098', 55000, 'New', 'Email Outreach', 11, 0, 'Replied to outreach email; call scheduled'],
    ['Neha Kapoor', 'Kapoor Interiors — Portfolio site', 'neha@kapoorinteriors.example', 40000, 'Won', 'Website', -3, -6, 'Advance received; kickoff done'],
    ['Rohan Malhotra', 'Malhotra Realty — Lead gen funnel', '+91 98XXX 55231', 150000, 'Won', 'Referral', -8, -10, 'Delivered; asking for maintenance plan'],
    ['Divya Nair', 'Nair Tutoring — Course website', 'divya@nairtutoring.example', 30000, 'Lost', 'Email Outreach', -5, -9, 'Went with another vendor on price'],
    ['Amit Chauhan', 'Chauhan Auto Care — Booking system', '+91 99XXX 10467', 70000, 'Qualified', 'Walk-in', 8, 0, 'Wants service reminders on WhatsApp']
  ];
  return raw.map(function (r, i) {
    return {
      id: 'lead-' + (i + 1), name: r[0], company: r[1], contact: r[2], value: r[3],
      stage: r[4], source: r[5], probability: stageProbability(r[4]),
      expectedClose: offsetDate(r[6]), followUp: offsetDate(r[7]), note: r[8]
    };
  });
}

/* ---------------- Browser UI ---------------- */
if (typeof document !== 'undefined') {
  var leads = [];
  function load() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      leads = saved ? JSON.parse(saved) : seedLeads();
      if (!Array.isArray(leads) || !leads.length) leads = seedLeads();
    } catch (e) { leads = seedLeads(); }
    save();
  }
  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(leads)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(id) { return document.getElementById(id); }

  function filtered() {
    var q = $('search').value.trim().toLowerCase(), src = $('source-filter').value;
    return leads.filter(function (l) {
      var hay = (l.name + ' ' + l.company + ' ' + displayCompany(l) + ' ' + l.note + ' ' + displayNote(l) + ' ' + l.contact + ' ' + stageLabel(l.stage) + ' ' + sourceLabel(l.source)).toLowerCase();
      var hit = !q || hay.indexOf(q) !== -1;
      return hit && (!src || l.source === src);
    });
  }

  function renderStats() {
    $('stat-total').textContent = fullINR(totalPipelineValue(leads));
    $('stat-forecast').textContent = fullINR(weightedForecast(leads));
    $('stat-won').textContent = fullINR(wonRevenue(leads));
    $('stat-winrate').textContent = winRate(leads) + '%';
    $('stat-avg').textContent = fullINR(averageDealSize(leads));
    var bars = $('conversion-bars');
    bars.innerHTML = '';
    stageConversion(leads).forEach(function (c) {
      var row = document.createElement('div');
      row.className = 'bar-row';
      row.innerHTML = '<span>' + esc(stageLabel(c.stage)) + '</span><span class="bar"><i></i></span><span>' + c.percent + '%</span>';
      row.querySelector('i').style.width = c.percent + '%';
      bars.appendChild(row);
    });
  }

  function renderDue() {
    var due = dueFollowUps(leads);
    $('due-count').textContent = due.length;
    $('due-list').innerHTML = due.length ? due.map(function (l) {
      var when = l.overdue ? t('due.overdue', { date: fmtDate(l.followUp) }) : t('due.today', { date: fmtDate(l.followUp) });
      return '<div class="due-item' + (l.overdue ? ' overdue' : '') + '" data-id="' + esc(l.id) + '" tabindex="0"><span><strong>' + esc(displayCompany(l)) + '</strong> · ' + esc(l.name) + ' · ' + esc(stageLabel(l.stage)) + '</span><span class="tag ' + (l.overdue ? 'red' : 'amber') + '">' + esc(when) + '</span></div>';
    }).join('') : '<p class="muted">' + esc(t('due.empty')) + '</p>';
    document.querySelectorAll('.due-item').forEach(function (el) {
      el.addEventListener('click', function () { openPanel(el.getAttribute('data-id')); });
    });
  }

  function cardHTML(l) {
    var idx = STAGES.indexOf(l.stage);
    var due = isOpen(l) && l.followUp && l.followUp <= todayString();
    return '<article class="card" draggable="true" data-id="' + esc(l.id) + '" tabindex="0" aria-label="' + esc(displayCompany(l)) + '">' +
      '<h4>' + esc(displayCompany(l)) + '</h4>' +
      '<p><strong class="card-name">' + esc(l.name) + '</strong>' + (l.contact ? ' · ' + esc(l.contact) : '') + '</p>' +
      '<p class="val">' + fullINR(l.value) + ' · ' + esc(t('card.probability', { p: l.probability })) + '</p>' +
      '<div class="prob"><i data-w="' + esc(l.probability) + '"></i></div>' +
      '<p>' + esc(t('card.close', { date: fmtDate(l.expectedClose) })) + ' · ' + esc(t('card.followUp', { date: fmtDate(l.followUp) })) + (due ? ' <span class="tag red">' + esc(t('card.dueTag')) + '</span>' : '') + '</p>' +
      '<p>' + esc(displayNote(l)) + '</p>' +
      '<div class="row"><span class="tag">' + esc(sourceLabel(l.source)) + '</span><span class="move">' +
      '<button type="button" data-move="-1" data-id="' + esc(l.id) + '" aria-label="' + esc(t('card.movePrev')) + '" ' + (idx === 0 ? 'disabled' : '') + '>◀</button>' +
      '<button type="button" data-move="1" data-id="' + esc(l.id) + '" aria-label="' + esc(t('card.moveNext')) + '" ' + (idx === STAGES.length - 1 ? 'disabled' : '') + '>▶</button>' +
      '</span></div></article>';
  }

  function renderBoard() {
    var list = filtered();
    $('board').innerHTML = STAGES.map(function (stage) {
      var totals = columnTotals(list, stage);
      var cards = list.filter(function (l) { return l.stage === stage; }).map(cardHTML).join('') || '<p class="muted">' + esc(t('board.noLeads')) + '</p>';
      return '<section class="column" data-stage="' + stage + '"><h3>' + esc(stageLabel(stage)) + '</h3><div class="col-meta">' + esc(t('board.colMeta', { n: totals.count, value: fullINR(totals.value) })) + '</div>' + cards + '</section>';
    }).join('');
    document.querySelectorAll('.prob i[data-w]').forEach(function (el) { el.style.width = el.getAttribute('data-w') + '%'; });
    bindBoard();
  }

  function setStage(id, stage) {
    var l = leads.find(function (x) { return x.id === id; }); if (!l) return;
    l.stage = stage; l.probability = stageProbability(stage); save(); render();
  }

  function bindBoard() {
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', card.getAttribute('data-id')); e.dataTransfer.effectAllowed = 'move'; });
      card.addEventListener('click', function (e) { if (!e.target.closest('[data-move]')) openPanel(card.getAttribute('data-id')); });
      card.addEventListener('keydown', function (e) { if (e.key === 'Enter') openPanel(card.getAttribute('data-id')); });
    });
    document.querySelectorAll('[data-move]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var l = leads.find(function (x) { return x.id === btn.getAttribute('data-id'); });
        if (l) setStage(l.id, moveStage(l, Number(btn.getAttribute('data-move'))));
      });
    });
    document.querySelectorAll('.column').forEach(function (col) {
      col.addEventListener('dragover', function (e) { e.preventDefault(); col.classList.add('drag-over'); });
      col.addEventListener('dragleave', function () { col.classList.remove('drag-over'); });
      col.addEventListener('drop', function (e) {
        e.preventDefault(); col.classList.remove('drag-over');
        var id = e.dataTransfer.getData('text/plain'); if (id) setStage(id, col.getAttribute('data-stage'));
      });
    });
  }

  function render() { renderStats(); renderDue(); renderBoard(); }

  function openPanel(id) {
    var l = id ? leads.find(function (x) { return x.id === id; }) : null;
    $('panel-title').textContent = l ? t('panel.detailsTitle') : t('panel.addTitle');
    $('f-id').value = l ? l.id : '';
    $('f-name').value = l ? l.name : ''; $('f-company').value = l ? displayCompany(l) : '';
    $('f-contact').value = l ? l.contact : ''; $('f-value').value = l ? l.value : '';
    $('f-stage').value = l ? l.stage : 'New';
    $('f-probability').value = l ? l.probability : stageProbability('New');
    $('f-source').value = l ? l.source : 'Website';
    $('f-close').value = l ? l.expectedClose : offsetDate(14);
    $('f-followup').value = l ? l.followUp : offsetDate(2);
    $('f-note').value = l ? displayNote(l) : '';
    $('delete-lead').classList.toggle('hidden', !l);
    $('panel-overlay').classList.remove('hidden');
    $('f-name').focus();
  }
  function closePanel() { $('panel-overlay').classList.add('hidden'); }

  function buildStageOptions() {
    var cur = $('f-stage').value || 'New';
    $('f-stage').innerHTML = STAGES.map(function (s) { return '<option value="' + s + '">' + esc(stageLabel(s)) + '</option>'; }).join('');
    $('f-stage').value = STAGES.indexOf(cur) >= 0 ? cur : 'New';
  }

  function init() {
    buildStageOptions();
    $('f-stage').addEventListener('change', function () { $('f-probability').value = stageProbability($('f-stage').value); });
    load(); render();
    $('search').addEventListener('input', renderBoard);
    $('source-filter').addEventListener('change', renderBoard);
    $('open-add').addEventListener('click', function () { openPanel(null); });
    $('close-panel').addEventListener('click', closePanel);
    $('cancel-panel').addEventListener('click', closePanel);
    $('panel-overlay').addEventListener('click', function (e) { if (e.target === $('panel-overlay')) closePanel(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePanel(); });
    $('reset-data').addEventListener('click', function () { leads = seedLeads(); save(); render(); });
    $('delete-lead').addEventListener('click', function () {
      var id = $('f-id').value; leads = leads.filter(function (l) { return l.id !== id; }); save(); closePanel(); render();
    });
    document.addEventListener('atlas:langchange', function () {
      buildStageOptions();
      if (!$('panel-overlay').classList.contains('hidden')) {
        $('panel-title').textContent = $('f-id').value ? t('panel.detailsTitle') : t('panel.addTitle');
      }
      render();
    });
    $('lead-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var id = $('f-id').value;
      var data = {
        name: $('f-name').value.trim(), company: $('f-company').value.trim(), contact: $('f-contact').value.trim(),
        value: Number($('f-value').value) || 0, stage: $('f-stage').value,
        probability: Math.max(0, Math.min(100, Number($('f-probability').value) || stageProbability($('f-stage').value))),
        source: $('f-source').value, expectedClose: $('f-close').value, followUp: $('f-followup').value, note: $('f-note').value.trim()
      };
      if (id) {
        var canon = SEED_CANONICAL[id];
        if (canon && data.company === t('seed.' + id + '.company')) data.company = canon.company;
        if (canon && data.note === t('seed.' + id + '.note')) data.note = canon.note;
        Object.assign(leads.find(function (l) { return l.id === id; }), data);
      }
      else { data.id = 'lead-' + Date.now(); leads.unshift(data); }
      save(); closePanel(); render();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}

if (typeof module !== 'undefined') {
  module.exports = { STAGES, SOURCES, stageProbability, weightedForecast, totalPipelineValue, wonRevenue, winRate, averageDealSize, stageConversion, columnTotals, dueFollowUps, moveStage, formatINR, fullINR, seedLeads, todayString, stageLabel, sourceLabel, fmtDate, displayCompany, displayNote, isOpen };
}

'use strict';
/* CRM Sales Pipeline Dashboard — front-end demo with sample data.
   Pure logic functions are exported for Node tests; DOM code runs only in browser. */

var STAGES = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'];
var OPEN_STAGES = ['New', 'Contacted', 'Qualified', 'Proposal'];
var SOURCES = ['Website', 'Instagram DM', 'Referral', 'Email Outreach', 'Walk-in'];
var STAGE_PROBABILITY = { New: 10, Contacted: 25, Qualified: 50, Proposal: 75, Won: 100, Lost: 0 };
var STORAGE_KEY = 'crm-pipeline-dashboard-v1';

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
      var hit = !q || (l.name + ' ' + l.company + ' ' + l.note + ' ' + l.contact).toLowerCase().indexOf(q) !== -1;
      return hit && (!src || l.source === src);
    });
  }

  function renderStats() {
    $('stat-total').textContent = fullINR(totalPipelineValue(leads));
    $('stat-forecast').textContent = fullINR(weightedForecast(leads));
    $('stat-won').textContent = fullINR(wonRevenue(leads));
    $('stat-winrate').textContent = winRate(leads) + '%';
    $('stat-avg').textContent = fullINR(averageDealSize(leads));
    $('conversion-bars').innerHTML = stageConversion(leads).map(function (c) {
      return '<div class="bar-row"><span>' + c.stage + '</span><span class="bar"><i style="width:' + c.percent + '%"></i></span><span>' + c.percent + '%</span></div>';
    }).join('');
  }

  function renderDue() {
    var due = dueFollowUps(leads);
    $('due-count').textContent = due.length;
    $('due-list').innerHTML = due.length ? due.map(function (l) {
      return '<div class="due-item' + (l.overdue ? ' overdue' : '') + '" data-id="' + esc(l.id) + '" tabindex="0"><span><strong>' + esc(l.company) + '</strong> · ' + esc(l.name) + ' · ' + esc(l.stage) + '</span><span class="tag ' + (l.overdue ? 'red' : 'amber') + '">' + (l.overdue ? 'Overdue · ' : 'Due today · ') + esc(l.followUp) + '</span></div>';
    }).join('') : '<p class="muted">Nothing due. Nice.</p>';
    document.querySelectorAll('.due-item').forEach(function (el) {
      el.addEventListener('click', function () { openPanel(el.getAttribute('data-id')); });
    });
  }

  function cardHTML(l) {
    var idx = STAGES.indexOf(l.stage);
    var due = isOpen(l) && l.followUp && l.followUp <= todayString();
    return '<article class="card" draggable="true" data-id="' + esc(l.id) + '" tabindex="0" aria-label="' + esc(l.company) + '">' +
      '<h4>' + esc(l.company) + '</h4>' +
      '<p><strong style="color:var(--text)">' + esc(l.name) + '</strong>' + (l.contact ? ' · ' + esc(l.contact) : '') + '</p>' +
      '<p class="val">' + fullINR(l.value) + ' · ' + esc(l.probability) + '% probability</p>' +
      '<div class="prob"><i style="width:' + esc(l.probability) + '%"></i></div>' +
      '<p>Close: ' + esc(l.expectedClose || '—') + ' · Follow-up: ' + esc(l.followUp || '—') + (due ? ' <span class="tag red">due</span>' : '') + '</p>' +
      '<p>' + esc(l.note || '') + '</p>' +
      '<div class="row"><span class="tag">' + esc(l.source) + '</span><span class="move">' +
      '<button type="button" data-move="-1" data-id="' + esc(l.id) + '" aria-label="Move to previous stage" ' + (idx === 0 ? 'disabled' : '') + '>◀</button>' +
      '<button type="button" data-move="1" data-id="' + esc(l.id) + '" aria-label="Move to next stage" ' + (idx === STAGES.length - 1 ? 'disabled' : '') + '>▶</button>' +
      '</span></div></article>';
  }

  function renderBoard() {
    var list = filtered();
    $('board').innerHTML = STAGES.map(function (stage) {
      var t = columnTotals(list, stage);
      var cards = list.filter(function (l) { return l.stage === stage; }).map(cardHTML).join('') || '<p class="muted">No leads</p>';
      return '<section class="column" data-stage="' + stage + '"><h3>' + stage + '</h3><div class="col-meta">' + t.count + ' leads · ' + fullINR(t.value) + '</div>' + cards + '</section>';
    }).join('');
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
    $('panel-title').textContent = l ? 'Lead details' : 'Add lead';
    $('f-id').value = l ? l.id : '';
    $('f-name').value = l ? l.name : ''; $('f-company').value = l ? l.company : '';
    $('f-contact').value = l ? l.contact : ''; $('f-value').value = l ? l.value : '';
    $('f-stage').value = l ? l.stage : 'New';
    $('f-probability').value = l ? l.probability : stageProbability('New');
    $('f-source').value = l ? l.source : 'Website';
    $('f-close').value = l ? l.expectedClose : offsetDate(14);
    $('f-followup').value = l ? l.followUp : offsetDate(2);
    $('f-note').value = l ? l.note : '';
    $('delete-lead').classList.toggle('hidden', !l);
    $('panel-overlay').classList.remove('hidden');
    $('f-name').focus();
  }
  function closePanel() { $('panel-overlay').classList.add('hidden'); }

  document.addEventListener('DOMContentLoaded', function () {
    $('f-stage').innerHTML = STAGES.map(function (s) { return '<option>' + s + '</option>'; }).join('');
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
    $('lead-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var id = $('f-id').value;
      var data = {
        name: $('f-name').value.trim(), company: $('f-company').value.trim(), contact: $('f-contact').value.trim(),
        value: Number($('f-value').value) || 0, stage: $('f-stage').value,
        probability: Math.max(0, Math.min(100, Number($('f-probability').value) || stageProbability($('f-stage').value))),
        source: $('f-source').value, expectedClose: $('f-close').value, followUp: $('f-followup').value, note: $('f-note').value.trim()
      };
      if (id) { Object.assign(leads.find(function (l) { return l.id === id; }), data); }
      else { data.id = 'lead-' + Date.now(); leads.unshift(data); }
      save(); closePanel(); render();
    });
  });
}

if (typeof module !== 'undefined') {
  module.exports = { STAGES, SOURCES, stageProbability, weightedForecast, totalPipelineValue, wonRevenue, winRate, averageDealSize, stageConversion, columnTotals, dueFollowUps, moveStage, formatINR, seedLeads, todayString };
}

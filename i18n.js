/* AtlasI18n runtime — canonical contract for The Builder's Atlas family.
   API: window.AtlasI18n = { lang, t(key, vars), setLang(lang), apply(root?), onChange(fn) }
   Event: document CustomEvent('atlas:langchange', {detail:{lang}})
   Static: data-i18n (textContent), data-i18n-html (trusted dict HTML),
           data-i18n-attr="aria-label:key;placeholder:key;title:key;alt:key",
           data-i18n-meta="key" on <title>/meta (title textContent, meta content).
   Switcher: .lang-switch > .lang-btn[data-lang="en"|"ja"], aria-pressed synced.
   Storage: localStorage 'atlas-lang'. Canonical IDs (stages/sources/lead IDs) stay English. */
(function(){
"use strict";
var DICT = {
en:{
"meta.title":"The Sales Floor — CRM Sales Pipeline Dashboard | Suryansh Thakur",
"meta.description":"Workshop No. 5 of The Builder's Atlas: a front-end CRM sales pipeline demo with sample data. Kanban stages, weighted forecast, follow-up reminders. Built by Suryansh Thakur.",
"meta.ogTitle":"The Sales Floor — CRM Sales Pipeline Dashboard",
"meta.ogDescription":"Front-end demo with fictional sample data: Kanban pipeline stages, weighted forecast, and follow-up reminders. Runs entirely in your browser.",
"common.langEnAria":"Switch language to English",
"common.langJaAria":"言語を日本語に切り替える",
"common.themeAria":"Toggle light and dark theme",
"common.theme":"Theme",
"common.brandAria":"The Builder's Atlas — portfolio projects",
"common.stripText":"Workshop No. 5 — a Suryansh Thakur build · Part of The Builder's Atlas",
"common.backToAtlas":"← Back to the Atlas",
"common.footerBuilt":"Built by Suryansh Thakur — front-end demo, runs entirely in your browser. Part of The Builder's Atlas.",
"common.footerPortfolio":"Portfolio — The Builder's Atlas",
"common.paletteAria":"Demo palette: ember amber accent on the Midnight Atlas base",
"common.footerNote":"Front-end demo — not connected to a real CRM. Sample data only — all leads are fictional and stored locally in your browser (localStorage).",
"header.eyebrow":"Workshop No. 5 · The Sales Floor — CRM / Sales Ops",
"header.title":"CRM Sales Pipeline Dashboard",
"header.sub":"Front-end demo · sample data · stored in your browser",
"stats.aria":"Pipeline statistics",
"stats.total":"Total pipeline value",
"stats.totalHint":"Open + won deals",
"stats.forecast":"Weighted forecast",
"stats.forecastHint":"Σ value × probability (open)",
"stats.won":"Won revenue",
"stats.wonHint":"Closed-won deals",
"stats.winRate":"Win rate",
"stats.winRateHint":"Won ÷ (Won + Lost)",
"stats.avg":"Avg. deal size",
"stats.avgHint":"Across all leads",
"stats.conversion":"Conversion by stage",
"toolbar.aria":"Search and actions",
"toolbar.searchPlaceholder":"Search company, person, note…",
"toolbar.searchAria":"Search leads",
"toolbar.sourceAria":"Filter by source",
"toolbar.allSources":"All sources",
"toolbar.addLead":"+ Add lead",
"toolbar.reset":"Reset sample data",
"due.aria":"Follow-up reminders",
"due.title":"⏰ Due today / Overdue",
"due.empty":"Nothing due. Nice.",
"due.overdue":"Overdue · {date}",
"due.today":"Due today · {date}",
"board.aria":"Sales pipeline board",
"board.hint":"Tip: drag cards between columns, or use ◀ ▶ on a card. Click a card to view / edit details.",
"board.noLeads":"No leads",
"board.colMeta":"{n} leads · {value}",
"card.probability":"{p}% probability",
"card.close":"Close: {date}",
"card.followUp":"Follow-up: {date}",
"card.dueTag":"due",
"card.movePrev":"Move to previous stage",
"card.moveNext":"Move to next stage",
"stage.New":"New",
"stage.Contacted":"Contacted",
"stage.Qualified":"Qualified",
"stage.Proposal":"Proposal",
"stage.Won":"Won",
"stage.Lost":"Lost",
"source.Website":"Website",
"source.Instagram DM":"Instagram DM",
"source.Referral":"Referral",
"source.Email Outreach":"Email Outreach",
"source.Walk-in":"Walk-in",
"panel.addTitle":"Add lead",
"panel.detailsTitle":"Lead details",
"panel.close":"Close",
"panel.name":"Person name *",
"panel.namePlaceholder":"e.g. Priya Sharma",
"panel.company":"Company / deal *",
"panel.companyPlaceholder":"e.g. Sharma Dental Clinic — Website revamp",
"panel.contact":"Contact",
"panel.contactPlaceholder":"Phone or email",
"panel.value":"Deal value (₹) *",
"panel.probability":"Probability %",
"panel.stage":"Stage",
"panel.source":"Source",
"panel.expectedClose":"Expected close",
"panel.followUp":"Follow-up date",
"panel.note":"Last activity note",
"panel.notePlaceholder":"e.g. Sent proposal, awaiting reply",
"panel.save":"Save lead",
"panel.delete":"Delete",
"panel.cancel":"Cancel",
"seed.lead-1.company":"Sharma Dental Clinic — Website revamp",
"seed.lead-1.note":"Shared portfolio; wants online booking",
"seed.lead-2.company":"FitTrack Gym — Landing page + ads",
"seed.lead-2.note":"Proposal sent; follow up on pricing",
"seed.lead-3.company":"GlowSkin Studio — E-commerce store",
"seed.lead-3.note":"Demo call done; discussing payment gateway",
"seed.lead-4.company":"Mehta Electronics — CRM setup",
"seed.lead-4.note":"Visited store; needs billing + lead tracking",
"seed.lead-5.company":"Iyer Legal — Website + SEO",
"seed.lead-5.note":"Enquiry via contact form",
"seed.lead-6.company":"Singh Transport — Fleet dashboard",
"seed.lead-6.note":"Needs driver tracking; budget approved in principle",
"seed.lead-7.company":"Kavita Boutique — Instagram shop",
"seed.lead-7.note":"Asked for catalogue page pricing",
"seed.lead-8.company":"Faizan Foods — Online ordering site",
"seed.lead-8.note":"Replied to outreach email; call scheduled",
"seed.lead-9.company":"Kapoor Interiors — Portfolio site",
"seed.lead-9.note":"Advance received; kickoff done",
"seed.lead-10.company":"Malhotra Realty — Lead gen funnel",
"seed.lead-10.note":"Delivered; asking for maintenance plan",
"seed.lead-11.company":"Nair Tutoring — Course website",
"seed.lead-11.note":"Went with another vendor on price",
"seed.lead-12.company":"Chauhan Auto Care — Booking system",
"seed.lead-12.note":"Wants service reminders on WhatsApp"
},
ja:{
"meta.title":"営業フロア — CRM営業パイプラインダッシュボード | スーリヤンシュ・タークル",
"meta.description":"ビルダーズ・アトラスのワークショップ No. 5：サンプルデータを使ったフロントエンドCRM営業パイプラインのデモです。カンバン形式のステージ、加重予測、フォローアップのリマインダーを備えています。スーリヤンシュ・タークル制作。",
"meta.ogTitle":"営業フロア — CRM営業パイプラインダッシュボード",
"meta.ogDescription":"架空のサンプルデータを使うフロントエンドデモ：カンバン形式のパイプライン、加重予測、フォローアップのリマインダー。ブラウザ内だけで動作します。",
"common.langEnAria":"Switch language to English",
"common.langJaAria":"言語を日本語に切り替える",
"common.themeAria":"テーマを切り替える",
"common.theme":"テーマ",
"common.brandAria":"ビルダーズ・アトラス — ポートフォリオのプロジェクト",
"common.stripText":"ワークショップ No. 5 — スーリヤンシュ・タークル制作 · ビルダーズ・アトラスの一部",
"common.backToAtlas":"← アトラスへ戻る",
"common.footerBuilt":"スーリヤンシュ・タークル制作 — フロントエンドデモです。ブラウザ内だけで動作します。ビルダーズ・アトラスの一部です。",
"common.footerPortfolio":"ポートフォリオ — ビルダーズ・アトラス",
"common.paletteAria":"デモの配色：ミッドナイト・アトラスの地色にエンバーアンバーのアクセント",
"common.footerNote":"フロントエンドデモ — 実際のCRMには接続されていません。サンプルデータのみで、リードはすべて架空のもので、ブラウザ内（localStorage）に保存されます。",
"header.eyebrow":"ワークショップ No. 5 · 営業フロア — CRM／営業オペレーション",
"header.title":"CRM営業パイプラインダッシュボード",
"header.sub":"フロントエンドデモ · サンプルデータ · ブラウザ内に保存されます",
"stats.aria":"パイプライン統計",
"stats.total":"パイプライン総額",
"stats.totalHint":"進行中＋成約の案件",
"stats.forecast":"加重予測",
"stats.forecastHint":"Σ 金額 × 確率（進行中）",
"stats.won":"成約売上",
"stats.wonHint":"成約済みの案件",
"stats.winRate":"成約率",
"stats.winRateHint":"成約 ÷（成約＋失注）",
"stats.avg":"平均案件規模",
"stats.avgHint":"全リードの平均",
"stats.conversion":"ステージ別コンバージョン",
"toolbar.aria":"検索と操作",
"toolbar.searchPlaceholder":"会社名、担当者、メモで検索…",
"toolbar.searchAria":"リードを検索",
"toolbar.sourceAria":"流入元で絞り込み",
"toolbar.allSources":"すべての流入元",
"toolbar.addLead":"+ リードを追加",
"toolbar.reset":"サンプルデータをリセット",
"due.aria":"フォローアップのリマインダー",
"due.title":"⏰ 本日期限／期限超過",
"due.empty":"期限のものはありません。順調です。",
"due.overdue":"期限超過 · {date}",
"due.today":"本日期限 · {date}",
"board.aria":"営業パイプラインボード",
"board.hint":"ヒント：カードを列の間でドラッグするか、カードの ◀ ▶ を使ってください。カードをクリックすると詳細の表示・編集ができます。",
"board.noLeads":"リードがありません",
"board.colMeta":"{n}件 · {value}",
"card.probability":"確率 {p}%",
"card.close":"成約予定：{date}",
"card.followUp":"フォローアップ：{date}",
"card.dueTag":"期限",
"card.movePrev":"前のステージへ移動",
"card.moveNext":"次のステージへ移動",
"stage.New":"新規",
"stage.Contacted":"コンタクト済み",
"stage.Qualified":"商談化",
"stage.Proposal":"提案中",
"stage.Won":"成約",
"stage.Lost":"失注",
"source.Website":"ウェブサイト",
"source.Instagram DM":"Instagram DM",
"source.Referral":"紹介",
"source.Email Outreach":"メール営業",
"source.Walk-in":"来店",
"panel.addTitle":"リードを追加",
"panel.detailsTitle":"リード詳細",
"panel.close":"閉じる",
"panel.name":"担当者名 *",
"panel.namePlaceholder":"例：Priya Sharma",
"panel.company":"会社／案件 *",
"panel.companyPlaceholder":"例：Sharma Dental Clinic — ウェブサイトリニューアル",
"panel.contact":"連絡先",
"panel.contactPlaceholder":"電話番号またはメールアドレス",
"panel.value":"案件金額（₹）*",
"panel.probability":"確率 %",
"panel.stage":"ステージ",
"panel.source":"流入元",
"panel.expectedClose":"成約予定日",
"panel.followUp":"フォローアップ日",
"panel.note":"直近の活動メモ",
"panel.notePlaceholder":"例：提案書を送付済み、返信待ち",
"panel.save":"リードを保存",
"panel.delete":"削除",
"panel.cancel":"キャンセル",
"seed.lead-1.company":"Sharma Dental Clinic — ウェブサイトリニューアル",
"seed.lead-1.note":"ポートフォリオを共有済み。オンライン予約を希望",
"seed.lead-2.company":"FitTrack Gym — ランディングページ＋広告",
"seed.lead-2.note":"提案書を送付済み。価格についてフォローアップ",
"seed.lead-3.company":"GlowSkin Studio — ECストア",
"seed.lead-3.note":"デモ通話済み。決済ゲートウェイについて協議中",
"seed.lead-4.company":"Mehta Electronics — CRM構築",
"seed.lead-4.note":"店舗を訪問済み。請求とリード管理が必要",
"seed.lead-5.company":"Iyer Legal — ウェブサイト＋SEO",
"seed.lead-5.note":"問い合わせフォームからの照会",
"seed.lead-6.company":"Singh Transport — 車両管理ダッシュボード",
"seed.lead-6.note":"ドライバー追跡が必要。予算は原則承認済み",
"seed.lead-7.company":"Kavita Boutique — Instagramショップ",
"seed.lead-7.note":"カタログページの価格を問い合わせ",
"seed.lead-8.company":"Faizan Foods — オンライン注文サイト",
"seed.lead-8.note":"営業メールに返信あり。通話を予約済み",
"seed.lead-9.company":"Kapoor Interiors — ポートフォリオサイト",
"seed.lead-9.note":"前金を受領済み。キックオフ完了",
"seed.lead-10.company":"Malhotra Realty — リード獲得ファネル",
"seed.lead-10.note":"納品済み。保守プランを問い合わせ中",
"seed.lead-11.company":"Nair Tutoring — 講座ウェブサイト",
"seed.lead-11.note":"価格面で他社を選定",
"seed.lead-12.company":"Chauhan Auto Care — 予約システム",
"seed.lead-12.note":"WhatsAppでの整備リマインダーを希望"
}
};
var LD_JA = {};
var listeners = [];
var ldEn = {};
var hasDOM = (typeof document !== 'undefined' && typeof window !== 'undefined');
function resolveLang(){
  try{
    var q = new URLSearchParams(location.search).get('lang');
    if(q==='ja'||q==='en'){ try{localStorage.setItem('atlas-lang',q);}catch(e){} return q; }
    var s = null; try{ s = localStorage.getItem('atlas-lang'); }catch(e){}
    if(s==='ja'||s==='en') return s;
    var nav = (navigator.language||'').toLowerCase();
    if(nav.indexOf('ja')===0) return 'ja';
  }catch(e){}
  return 'en';
}
var lang = 'en';
if(hasDOM){
  lang = document.documentElement.getAttribute('data-lang');
  if(lang!=='ja'&&lang!=='en') lang = resolveLang();
}
function t(key, vars){
  var d = DICT[lang]||{};
  var s = (key in d) ? d[key] : (DICT.en[key]!==undefined ? DICT.en[key] : key);
  if(vars){ s = s.replace(/\{(\w+)\}/g, function(m,n){ return vars[n]!==undefined?String(vars[n]):m; }); }
  return s;
}
function applyAttrs(el){
  var spec = el.getAttribute('data-i18n-attr'); if(!spec) return;
  spec.split(';').forEach(function(pair){
    var i = pair.indexOf(':'); if(i<0) return;
    var attr = pair.slice(0,i).trim(), key = pair.slice(i+1).trim();
    if(attr&&key) el.setAttribute(attr, t(key));
  });
}
function applyMeta(root){
  root.querySelectorAll('[data-i18n-meta]').forEach(function(el){
    var key = el.getAttribute('data-i18n-meta');
    if(el.tagName==='TITLE'){ el.textContent = t(key); }
    else { el.setAttribute('content', t(key)); }
  });
}
function applyJsonLd(){
  Object.keys(LD_JA).forEach(function(id){
    var el = document.getElementById(id); if(!el) return;
    if(!(id in ldEn)) ldEn[id] = el.textContent;
    el.textContent = (lang==='ja') ? JSON.stringify(LD_JA[id]) : ldEn[id];
  });
}
function syncSwitcher(){
  document.querySelectorAll('.lang-btn').forEach(function(b){
    var bl = b.getAttribute('data-lang');
    b.setAttribute('aria-pressed', bl===lang ? 'true' : 'false');
    b.setAttribute('aria-label', t(bl==='ja' ? 'common.langJaAria' : 'common.langEnAria'));
  });
}
function apply(root){
  if(!hasDOM) return;
  root = root || document;
  try{
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    root.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = t(el.getAttribute('data-i18n')); });
    root.querySelectorAll('[data-i18n-html]').forEach(function(el){ el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    root.querySelectorAll('[data-i18n-attr]').forEach(applyAttrs);
    applyMeta(root);
    applyJsonLd();
    syncSwitcher();
  }catch(e){ /* never leave page broken: English static HTML remains */ }
}
function captureView(){
  var focus=null;
  try{
    var ae=document.activeElement;
    if(ae && ae!==document.body){
      focus={id:ae.id||'', selStart:null, selEnd:null};
      try{ focus.selStart=ae.selectionStart; focus.selEnd=ae.selectionEnd; }catch(e){}
    }
  }catch(e){}
  return {x:window.scrollX||0, y:window.scrollY||0, focus:focus};
}
function restoreView(v){
  if(!v) return;
  var f=v.focus;
  if(f && f.id){
    var el=document.getElementById(f.id);
    if(el && document.activeElement!==el){
      try{ el.focus({preventScroll:true}); }catch(e){ try{ el.focus(); }catch(e2){} }
      try{ if(f.selStart!==null && f.selStart!==undefined && el.setSelectionRange) el.setSelectionRange(f.selStart, f.selEnd); }catch(e){}
    }
  }
  try{ window.scrollTo(v.x, v.y); }catch(e){}
  if(window.requestAnimationFrame) requestAnimationFrame(function(){ try{ window.scrollTo(v.x, v.y); }catch(e){} });
}
function setLang(next){
  if(next!=='ja'&&next!=='en') return;
  var view = hasDOM ? captureView() : null;
  lang = next;
  if(hasDOM){
    try{ localStorage.setItem('atlas-lang', lang); }catch(e){}
    try{
      var u = new URL(location.href);
      u.searchParams.set('lang', lang);
      history.replaceState(null, '', u.toString());
    }catch(e){}
    apply(document);
    var ev; try{ ev = new CustomEvent('atlas:langchange', {detail:{lang:lang}}); }catch(e){ ev = document.createEvent('CustomEvent'); ev.initCustomEvent('atlas:langchange', true, false, {lang:lang}); }
    document.dispatchEvent(ev);
    var wev; try{ wev = new CustomEvent('atlas:langchange', {detail:{lang:lang}}); }catch(e){ wev = document.createEvent('CustomEvent'); wev.initCustomEvent('atlas:langchange', true, false, {lang:lang}); }
    window.dispatchEvent(wev);
  }
  listeners.slice().forEach(function(fn){ try{ fn(lang); }catch(e){} });
  if(hasDOM) restoreView(view);
}
function onChange(fn){ if(typeof fn==='function') listeners.push(fn); }
if(hasDOM){
  document.addEventListener('click', function(e){
    var b = e.target && e.target.closest ? e.target.closest('.lang-btn') : null;
    if(b) setLang(b.getAttribute('data-lang'));
  });
  window.AtlasI18n = { get lang(){ return lang; }, t:t, setLang:setLang, apply:apply, onChange:onChange };
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded', function(){ apply(document); }); }
  else { apply(document); }
}
if(typeof module!=='undefined' && module.exports){ module.exports = { DICT:DICT, LD_JA:LD_JA, t:t, setLang:setLang, getLang:function(){ return lang; } }; }
})();

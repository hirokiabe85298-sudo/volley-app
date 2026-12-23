/**
 * 先生の朝刊（Webアプリ版）サーバー側のプログラム
 * このファイルの中身を Apps Script の「コード.gs」にすべて貼り付けてください。
 *
 * ・毎朝、Googleニュースから記事を自動で集めて「記事」シートに保存します（無料で動きます）。
 * ・何を集めるかは「設定」シートで変えられます（検索語・件数など）。
 * ・「記事」「メモ」シートは手で編集しないでください。
 * ・最初に一度だけ、上のメニューで関数「setup」を選んで ▶実行 を押してください。
 */
var APP_TITLE = '先生の朝刊';
var APP_URL = 'https://raw.githubusercontent.com/hirokiabe85298-sudo/volley-app/main/shimbun/index.html';
var APP_CACHE = 600;     // 画面を使い回す秒数（10分）
var APP_PART = 30000;    // キャッシュ1件あたりの文字数
var TZ = 'Asia/Tokyo';
var SH_SET = '設定', SH_ART = '記事', SH_NOTE = 'メモ';
var PAPERS = ['教育ニュース', 'バレー部', '進路指導', '生徒指導'];

// 「設定」シートの最初の中身（あとからシートで自由に変えられます）
// 新聞 / 欄 / 検索語 / 最大件数 / 発行（毎日 or 月曜）
var DEFAULT_SETTINGS = [
  ['教育ニュース', '文科省・政策', '文部科学省 when:2d', 3, '毎日'],
  ['教育ニュース', '大学入試・高校', '大学入試 OR 高校教育 when:2d', 2, '毎日'],
  ['教育ニュース', '福岡の教育', '福岡県教育委員会 OR 北九州市教育委員会 when:3d', 2, '毎日'],
  ['教育ニュース', 'いじめ・不登校', 'いじめ OR 不登校 学校 when:2d', 2, '毎日'],
  ['教育ニュース', '部活動・働き方', '部活動 地域展開 OR 教員 働き方 when:3d', 2, '毎日'],
  ['バレー部', '福岡の高校バレー', '福岡 高校 バレーボール when:7d', 3, '毎日'],
  ['バレー部', '全国の高校バレー', '春高バレー OR 高校バレー when:3d', 3, '毎日'],
  ['バレー部', '中学バレー', '中学 バレーボール 福岡 when:14d', 2, '毎日'],
  ['バレー部', '練習・指導', 'バレーボール 練習 指導者 when:14d', 2, '毎日'],
  ['進路指導', '大学入試', '共通テスト OR 総合型選抜 OR 学校推薦型選抜 when:7d', 4, '月曜'],
  ['進路指導', '県内・近隣大学', '北九州市立大学 OR 下関市立大学 OR 九州工業大学 OR 福岡教育大学 OR 九州大学 when:7d', 4, '月曜'],
  ['進路指導', '就職・専門学校', '高卒 求人 OR 就職内定率 OR 専門学校 福岡 when:14d', 3, '月曜'],
  ['進路指導', '小論文の時事テーマ', '生成AI 教育 OR 少子化 OR 地方創生 OR 人口減少 when:7d', 3, '月曜'],
  ['生徒指導', '関わり方・教育相談', '生徒指導 OR 教育相談 OR スクールカウンセラー when:7d', 3, '月曜'],
  ['生徒指導', 'いじめ・不登校', 'いじめ 第三者委員会 OR 不登校 支援 when:7d', 3, '月曜'],
  ['生徒指導', 'ICT・SNS', 'SNS 生徒 トラブル OR スマホ 学校 ルール when:7d', 2, '月曜'],
  ['生徒指導', '学校の安全', '学校 安全 事故 OR 校外学習 安全 when:7d', 2, '月曜']
];

/* ======================= 画面の配信 ======================= */
function doGet() {
  var html = appHtml_();
  var out = html ? HtmlService.createHtmlOutput(html) : HtmlService.createHtmlOutputFromFile('index');
  return out
    .setTitle(APP_TITLE)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function appHtml_() {
  var c = CacheService.getScriptCache();
  try {
    var n = Number(c.get('app_n') || 0);
    if (n > 0) {
      var keys = [];
      for (var i = 0; i < n; i++) keys.push('app_' + i);
      var got = c.getAll(keys), parts = [];
      for (var j = 0; j < n; j++) { if (got['app_' + j] == null) { parts = null; break; } parts.push(got['app_' + j]); }
      if (parts) return parts.join('');
    }
  } catch (e) {}
  var html = null;
  try {
    var r = UrlFetchApp.fetch(APP_URL + '?t=' + Math.floor(Date.now() / 60000), { muteHttpExceptions: true });
    if (r.getResponseCode() === 200) {
      var h = r.getContentText('UTF-8');
      if (h.indexOf('id="main"') > 0) html = h;
    }
  } catch (e) {}
  if (html) {
    try {
      var obj = {}, k = 0;
      for (var p = 0; p < html.length; p += APP_PART) { obj['app_' + k] = html.slice(p, p + APP_PART); k++; }
      obj.app_n = String(k);
      c.putAll(obj, APP_CACHE);
    } catch (e) {}
  }
  return html;
}

/** 画面の「最新版にする」から呼ばれる */
function vbRefresh() {
  CacheService.getScriptCache().remove('app_n');
  return true;
}

/* ======================= 初回セットアップ ======================= */
/** 最初に一度だけ実行：シートを作り、毎朝6時台の自動作成をオンにします */
function setup() {
  ss_();
  sheet_(SH_SET);
  sheet_(SH_ART);
  sheet_(SH_NOTE);
  setTrigger_(true);
  return '準備ができました。毎朝6時台に自動で新聞を作ります。';
}

function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }

function sheet_(name) {
  var ss = ss_(), sh = ss.getSheetByName(name);
  if (sh) return sh;
  sh = ss.insertSheet(name);
  if (name === SH_SET) {
    sh.getRange(1, 1, 1, 5).setValues([['新聞', '欄', '検索語（Googleニュース）', '最大件数', '発行（毎日／月曜）']]).setFontWeight('bold');
    sh.getRange(2, 1, DEFAULT_SETTINGS.length, 5).setValues(DEFAULT_SETTINGS);
    sh.setFrozenRows(1);
    sh.setColumnWidth(3, 460);
  } else if (name === SH_ART) {
    sh.getRange(1, 1, 1, 8).setValues([['発行日', '新聞', '欄', '見出し', '出典', '記事の日時', 'URL', '（このシートは編集しないでください）']]).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else if (name === SH_NOTE) {
    sh.getRange(1, 1, 1, 3).setValues([['キー', 'メモ', '更新日時（このシートは編集しないでください）']]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function setTrigger_(on) {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'collectDaily') ScriptApp.deleteTrigger(t);
  });
  if (on) {
    ScriptApp.newTrigger('collectDaily').timeBased().everyDays(1).atHour(6).inTimezone(TZ).create();
  }
}

/* ======================= 記事を集める ======================= */
function today_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'); }

function settings_() {
  var v = sheet_(SH_SET).getDataRange().getValues().slice(1);
  return v.filter(function (r) { return r[0] && r[2]; }).map(function (r) {
    return { paper: String(r[0]).trim(), section: String(r[1] || '').trim(), q: String(r[2]).trim(),
             max: Math.max(1, Math.min(10, Number(r[3]) || 3)), freq: String(r[4] || '毎日').trim() };
  });
}

/** 毎朝トリガーから呼ばれる */
function collectDaily() {
  var monday = Utilities.formatDate(new Date(), TZ, 'u') === '1';
  var papers = {};
  settings_().forEach(function (s) {
    if (s.freq.indexOf('月') === 0 && !monday) return;
    papers[s.paper] = true;
  });
  Object.keys(papers).forEach(function (p) { collectPaper_(p, today_()); });
}

/** 画面の「今すぐ集める」から呼ばれる（合言葉が必要な場合あり） */
function collectNow(paper, k) {
  auth_(k);
  if (PAPERS.indexOf(paper) < 0 && !settings_().some(function (s) { return s.paper === paper; })) throw new Error('新聞の名前が見つかりません');
  var n = collectPaper_(paper, today_());
  return { date: today_(), count: n };
}

function collectPaper_(paper, date) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var sh = sheet_(SH_ART);
    var all = sh.getDataRange().getValues();
    // 同じ日の同じ新聞は作り直す。過去14日に載せた記事は載せない
    var seen = {}, limit = Utilities.formatDate(new Date(Date.now() - 14 * 864e5), TZ, 'yyyy-MM-dd');
    for (var i = all.length - 1; i >= 1; i--) {
      var d = fmtDate_(all[i][0]);
      if (all[i][1] === paper && d === date) { sh.deleteRow(i + 1); continue; }
      if (all[i][1] === paper && d >= limit) { seen[normTitle_(all[i][3])] = 1; seen[all[i][6]] = 1; }
    }
    var rows = [];
    settings_().filter(function (s) { return s.paper === paper; }).forEach(function (s) {
      var items = fetchNews_(s.q), got = 0;
      for (var j = 0; j < items.length && got < s.max; j++) {
        var it = items[j], key = normTitle_(it.title);
        if (!key || seen[key] || seen[it.link]) continue;
        seen[key] = 1; seen[it.link] = 1;
        rows.push([date, paper, s.section, it.title, it.source, it.pub, it.link]);
        got++;
      }
    });
    if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, 7).setValues(rows);
    CacheService.getScriptCache().remove('idx');
    return rows.length;
  } finally {
    lock.releaseLock();
  }
}

function fetchNews_(q) {
  var url = 'https://news.google.com/rss/search?q=' + encodeURIComponent(q) + '&hl=ja&gl=JP&ceid=JP:ja';
  try {
    var r = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return [];
    var root = XmlService.parse(r.getContentText('UTF-8')).getRootElement();
    var ch = root.getChild('channel');
    if (!ch) return [];
    return ch.getChildren('item').map(function (it) {
      var title = it.getChildText('title') || '';
      var srcEl = it.getChild('source');
      var source = srcEl ? srcEl.getText() : '';
      if (source && title.slice(-(source.length + 3)) === ' - ' + source) title = title.slice(0, -(source.length + 3));
      var pd = new Date(it.getChildText('pubDate') || '');
      return { title: title.trim(), source: source, link: it.getChildText('link') || '',
               pub: isNaN(pd) ? '' : Utilities.formatDate(pd, TZ, 'yyyy-MM-dd HH:mm'), t: isNaN(pd) ? 0 : pd.getTime() };
    }).sort(function (a, b) { return b.t - a.t; });
  } catch (e) {
    return [];
  }
}

function normTitle_(t) { return String(t || '').replace(/[\s\u3000「」『』【】（）()・、。,.!！?？"'”“]/g, '').slice(0, 40); }

function fmtDate_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  return String(v || '').slice(0, 10);
}

/* ======================= 画面へ渡す ======================= */
/** 新聞ごとの発行日の一覧 */
function listIssues() {
  var c = CacheService.getScriptCache(), hit = c.get('idx');
  if (hit) return JSON.parse(hit);
  var v = sheet_(SH_ART).getDataRange().getValues().slice(1), idx = {};
  v.forEach(function (r) {
    var p = r[1], d = fmtDate_(r[0]);
    if (!p || !d) return;
    idx[p] = idx[p] || {};
    idx[p][d] = (idx[p][d] || 0) + 1;
  });
  var out = { papers: {}, order: [] };
  settings_().forEach(function (s) { if (out.order.indexOf(s.paper) < 0) out.order.push(s.paper); });
  Object.keys(idx).forEach(function (p) {
    if (out.order.indexOf(p) < 0) out.order.push(p);
    out.papers[p] = Object.keys(idx[p]).sort().reverse();
  });
  try { c.put('idx', JSON.stringify(out), 600); } catch (e) {}
  return out;
}

/** ある新聞のある日の紙面 */
function getIssue(paper, date) {
  var v = sheet_(SH_ART).getDataRange().getValues().slice(1);
  var order = [];
  settings_().forEach(function (s) { if (s.paper === paper && order.indexOf(s.section) < 0) order.push(s.section); });
  var arts = [];
  v.forEach(function (r, i) {
    if (r[1] !== paper || fmtDate_(r[0]) !== date) return;
    arts.push({ id: normTitle_(r[3]).slice(0, 24) || ('r' + i), section: r[2], title: r[3], source: r[4], pub: String(r[5] || ''), url: r[6] });
  });
  arts.sort(function (a, b) {
    var x = order.indexOf(a.section), y = order.indexOf(b.section);
    return (x < 0 ? 99 : x) - (y < 0 ? 99 : y);
  });
  var notes = {}, pre = paper + '|' + date + '|';
  sheet_(SH_NOTE).getDataRange().getValues().slice(1).forEach(function (r) {
    if (String(r[0]).indexOf(pre) === 0) notes[String(r[0]).slice(pre.length)] = r[1];
  });
  return { paper: paper, date: date, articles: arts, notes: notes };
}

/** メモ（記事への「活かし方」や、その号の「ひとこと」）を保存 */
function saveNote(paper, date, id, text, k) {
  auth_(k);
  var key = paper + '|' + date + '|' + String(id).slice(0, 60);
  text = String(text || '').slice(0, 2000);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = sheet_(SH_NOTE), v = sh.getDataRange().getValues();
    for (var i = 1; i < v.length; i++) {
      if (v[i][0] === key) {
        if (text) sh.getRange(i + 1, 2, 1, 2).setValues([[text, new Date()]]);
        else sh.deleteRow(i + 1);
        return true;
      }
    }
    if (text) sh.appendRow([key, text, new Date()]);
    return true;
  } finally {
    lock.releaseLock();
  }
}

/* ======================= 合言葉と自動作成のオン／オフ ======================= */
function auth_(k) {
  var need = PropertiesService.getScriptProperties().getProperty('WRITE_KEY');
  if (need && String(k || '') !== need) throw new Error('合言葉がちがいます');
}

function vbKeyStatus() {
  var has = !!PropertiesService.getScriptProperties().getProperty('WRITE_KEY');
  var trig = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'collectDaily'; });
  return { hasKey: has, auto: trig };
}

function vbSetKey(oldK, newK) {
  auth_(oldK);
  var p = PropertiesService.getScriptProperties();
  if (newK) p.setProperty('WRITE_KEY', String(newK)); else p.deleteProperty('WRITE_KEY');
  return true;
}

function vbSetAuto(on, k) {
  auth_(k);
  setTrigger_(!!on);
  return vbKeyStatus();
}

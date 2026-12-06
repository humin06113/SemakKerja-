(function () {
  if (window.__semakkerja) return;
  window.__semakkerja = 1;

  var host = document.createElement("div");
  host.setAttribute("data-semakkerja", "1");
  host.style.cssText = "all:initial;position:fixed;top:0;left:0;width:0;height:0;z-index:2147483647";
  var root = host.attachShadow({ mode: "open" });
  root.innerHTML =
    "<style>" +
    ":host{--bg:#fff;--text:#14202b;--muted:#566471;--border:#d6dce2;--accent:#0a5c66;--high:#b81f2d;--med:#a85d00;--low:#2c7a4b;--track:#e1e6eb;--hh:rgba(220,50,60,.22);--hm:rgba(245,170,20,.34);--hl:rgba(120,135,150,.22)}" +
    "@media(prefers-color-scheme:dark){:host{--bg:#17202a;--text:#e7ecf1;--muted:#9aa8b5;--border:#28343f;--accent:#58c6d4;--high:#ff7a85;--med:#ffb347;--low:#62d392;--track:#26313c;--hh:rgba(255,100,112,.3);--hm:rgba(255,179,71,.3);--hl:rgba(154,168,181,.25)}}" +
    "*{box-sizing:border-box;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
    "#btn{position:fixed;display:none;place-items:center;width:30px;height:30px;padding:0;border:0;border-radius:50%;background:var(--accent);color:#fff;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.35)}#btn:hover{transform:scale(1.08)}#dot{position:absolute;top:-2px;right:-2px;width:11px;height:11px;border-radius:50%;border:2px solid #fff;background:#8a96a3}select{width:100%;margin-top:4px;border:1px solid var(--border);border-radius:8px;background:transparent;color:inherit;padding:6px;font:13px system-ui}a{color:var(--accent);font-weight:600}" +
    "#panel{position:fixed;display:none;width:340px;max-width:calc(100vw - 16px);max-height:75vh;overflow:auto;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:14px;padding:14px;font-size:14px;line-height:1.45;box-shadow:0 8px 30px rgba(0,0,0,.35)}" +
    ".hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:700}" +
    ".x{background:none;border:0;color:var(--muted);font-size:18px;cursor:pointer;padding:0 4px}" +
    ".top{display:flex;gap:12px;align-items:center;margin-bottom:10px}" +
    ".ring{width:64px;height:64px;border-radius:50%;flex:none;display:grid;place-items:center}" +
    ".ring i{font-style:normal;width:50px;height:50px;border-radius:50%;background:var(--bg);display:grid;place-items:center;font-weight:800;font-size:18px}" +
    ".v{font-weight:800;font-size:16px;line-height:1.15}.s{color:var(--muted);font-size:13px;margin-top:2px}" +
    "h3{font-size:13px;margin:14px 0 6px}" +
    ".quote{background:rgba(127,127,127,.1);border-radius:8px;padding:8px;font-size:13px;line-height:1.8;max-height:110px;overflow:auto;white-space:pre-wrap;word-break:break-word}" +
    "mark{color:inherit;border-radius:3px;padding:1px 2px}.m-high{background:var(--hh);box-shadow:inset 0 -2px 0 var(--high)}.m-med{background:var(--hm);box-shadow:inset 0 -2px 0 var(--med)}.m-low{background:var(--hl)}" +
    ".it{border-left:4px solid var(--border);padding:2px 0 2px 10px;margin:0 0 10px}.it.high{border-color:var(--high)}.it.med{border-color:var(--med)}" +
    ".it b{display:block}.it p{margin:2px 0;color:var(--muted);font-size:13px}" +
    "ol{margin:0;padding-left:20px;font-size:13px}li{margin-bottom:5px}" +
    ".foot{color:var(--muted);font-size:12px;margin-top:10px}" +
    ".row{display:flex;gap:9px;margin:0 0 10px}.d{width:9px;height:9px;border-radius:50%;margin-top:6px;flex:none}.d.hi{background:var(--high)}.d.md{background:var(--med)}.row b{font-size:14px}.row p{margin:1px 0 0;color:var(--muted);font-size:13px}.sec{font-size:12px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;margin:12px 0 8px}.more{background:none;border:0;color:var(--accent);font:600 13px system-ui;cursor:pointer;padding:0;margin-bottom:8px}details{margin-top:10px;border-top:1px solid var(--border);padding-top:8px}summary{cursor:pointer;font-weight:600;font-size:13px}.lnk{display:block;text-align:center;margin-top:12px;border:1px solid var(--border);border-radius:10px;padding:8px;text-decoration:none;font-size:13px}.agebox{margin-top:10px;font-size:13px}.tag{font-size:11px;font-weight:700;border-radius:999px;padding:1px 7px;margin-left:4px;vertical-align:1px}.th{background:var(--hh);color:var(--high)}.tm{background:var(--hm);color:var(--med)}.chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.chip{font-size:12px;border:1px solid var(--border);border-radius:6px;padding:1px 6px;background:rgba(127,127,127,.1);word-break:break-word}.alert{border:1px solid var(--high);background:var(--hh);border-radius:10px;padding:8px 10px;font-size:13px;margin:0 0 8px}" +
    "</style><button id='btn' type='button' aria-label='Check with SemakKerja' title='SemakKerja: check this text'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 2.5l8 3v6c0 5-3.4 9.2-8 10.8-4.6-1.6-8-5.8-8-10.8v-6z'/><path d='M8.3 12l2.7 2.7 4.7-5.4'/></svg><span id='dot'></span></button><div id='panel' role='dialog' aria-label='SemakKerja result'></div>";
  document.documentElement.appendChild(host);

  var btn = root.getElementById("btn"), panel = root.getElementById("panel"), current = "";

  function selected() {
    var a = document.activeElement;
    if (a && (a.tagName === "TEXTAREA" || (a.tagName === "INPUT" && /text|search|url|email/.test(a.type))) && a.selectionEnd > a.selectionStart)
      { var ar = a.getBoundingClientRect(); return { text: a.value.slice(a.selectionStart, a.selectionEnd), rect: ar, last: { right: ar.right - 34, top: ar.bottom - 34, height: 30 } }; }
    var s = window.getSelection();
    if (!s || s.rangeCount === 0 || s.isCollapsed) return { text: "", rect: null };
    var rg = s.getRangeAt(0), cr = rg.getClientRects(), lr = cr.length ? cr[cr.length - 1] : rg.getBoundingClientRect();
    return { text: s.toString(), rect: rg.getBoundingClientRect(), last: lr };
  }
  function hideBtn() { btn.style.display = "none"; }
  function hidePanel() { panel.style.display = "none"; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  var ageChoice = "", AGEMAP = { new: 2, recent: 8, old: 24 };
  function pageAge() {
    if (!/facebook|instagram|linkedin|xiaohongshu|tiktok/.test(location.hostname)) return null;
    var t = ((document.body && document.body.innerText) || "").slice(0, 300000), i, d, m;
    var pats = [/Page created\s*[-–:]?\s*(?:on\s*)?([A-Za-z]+ \d{1,2}, \d{4}|\d{1,2} [A-Za-z]+ \d{4})/i, /Creation date\s*[-–:]?\s*([A-Za-z]+ \d{1,2}, \d{4}|\d{1,2} [A-Za-z]+ \d{4})/i, /Date joined\s*[-–:]?\s*([A-Za-z]+ \d{1,2}, \d{4}|[A-Za-z]+ \d{4})/i, /Joined\s+(?:Facebook\s+in\s+)?([A-Za-z]+ \d{4}|\d{4})/i, /Member since\s*([A-Za-z]+ \d{4})/i];
    for (i = 0; i < pats.length; i++) { m = t.match(pats[i]); if (m) { d = new Date(m[1]); if (!isNaN(d)) return { months: (Date.now() - d) / 2.63e9, label: m[0] }; } }
    return null;
  }
  function ctxFor() {
    var pa = pageAge(), months = AGEMAP[ageChoice] != null ? AGEMAP[ageChoice] : (pa ? pa.months : null);
    return { host: location.hostname, title: document.title, ageMonths: months, ageFound: pa && AGEMAP[ageChoice] == null ? pa.label : "" };
  }
  function first(s) { var m = s.match(/^.*?[.!?](?:\s|$)/); return m ? m[0].trim() : s; }
  function render(text) {
    var cx = ctxFor(), r = analyze(text, cx), sc = r.score;
    var col = sc >= 40 ? "var(--high)" : sc >= 15 ? "var(--med)" : "var(--muted)";
    var title = sc >= 70 ? "High risk" : sc >= 40 ? "Suspicious" : sc >= 15 ? "Some warning signs" : sc === 0 ? "Nothing suspicious found" : "Few warning signs";
    var sub = sc >= 70 ? "Matches common scam patterns. Don’t pay, reply or share details until verified." : sc >= 40 ? "Several warning signs. Verify it another way before you pay or reply." : sc >= 15 ? "" : "Only the wording was checked. This can’t tell whether the company is real.";
    var items = r.flags.map(function (f) { return { sev: f.sev, label: f.label, why: f.why, spotted: f.spotted || [] }; });
    r.links.forEach(function (l) { if (l.why.length) items.push({ sev: l.sev === "high" ? "high" : "med", label: "Suspicious link: " + l.host, why: l.why.join(" ") }); });
    function row(i) {
      var chips = (i.spotted || []).filter(Boolean).slice(0, 3).map(function (s) { return "<span class='chip'>" + esc(String(s).slice(0, 40)) + "</span>"; }).join("");
      return "<div class='row'><span class='d " + (i.sev === "high" ? "hi" : "md") + "'></span><div><b>" + esc(i.label) + "</b> <span class='tag " + (i.sev === "high" ? "th" : "tm") + "'>" + (i.sev === "high" ? "High" : "Medium") + "</span><p title=\"" + esc(i.why) + "\">" + esc(first(i.why)) + "</p>" + (chips ? "<div class='chips'>" + chips + "</div>" : "") + "</div></div>";
    }
    var h = "<div class='hd'><span>SemakKerja</span><button class='x' type='button' aria-label='Close'>×</button></div>" +
      "<div class='top'><div class='ring' style='background:conic-gradient(" + col + " " + sc + "%,var(--track) 0)'><i>" + sc + "</i></div>" +
      "<div><div class='v' style='color:" + col + "'>" + title + "</div><div class='s'>" + esc(sub) + "</div></div></div>";
    if (sc >= 40) h += "<div class='alert' role='alert'><b>Already paid or shared details?</b> Call 997 and your bank straight away. Don’t send more money, your IC, bank details or any codes.</div>";
    if (items.length) {
      h += "<div class='sec'>Why</div>" + items.slice(0, 3).map(row).join("");
      if (items.length > 3) h += "<button class='more' type='button' id='more'>Show " + (items.length - 3) + " more</button><div id='rest' style='display:none'>" + items.slice(3).map(row).join("") + "</div>";
    }
    if (r.strict) h += "<div class='agebox'><label>Account age" + (cx.ageFound ? " (read from the page)" : "") + "<select id='age'><option value=''>" + (cx.ageFound ? "Use what the page shows" : "Don’t know") + "</option><option value='new'>Less than 3 months</option><option value='recent'>3 to 12 months</option><option value='old'>More than a year</option></select></label></div>";
    if (r.mapq) h += "<a class='lnk' target='_blank' rel='noopener' href='https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(r.mapq) + "'>Check the location on Google Maps</a><div class='foot' style='text-align:center'>Opens Google with the address. Check the building is real and lists this company.</div>";
    h += "<details><summary>What to do next</summary><ol>" +
      "<li>Look up the company on SSM (ssm.com.my).</li>" +
      "<li>Search “Semak Mule PDRM” with the phone number, bank account and company name.</li>" +
      "<li>Find the company’s website yourself and check the recruiter’s email matches it.</li>" +
      "<li>Don’t pay or send IC, bank details or codes until verified. Already paid? Call 997 and your bank.</li></ol></details>";
    if (r.notes.length) h += "<details><summary>More details</summary><ol>" + r.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ol></details>";
    panel.innerHTML = h;
    panel.querySelector(".x").onclick = hidePanel;
    var mo = panel.querySelector("#more");
    if (mo) mo.onclick = function () { panel.querySelector("#rest").style.display = "block"; mo.style.display = "none"; };
    var ag = panel.querySelector("#age");
    if (ag) { ag.value = ageChoice; ag.onchange = function () { ageChoice = ag.value; render(text); }; }
  }

  function showPaste() {
    panel.innerHTML = "<div class='hd'><span>SemakKerja</span><button class='x' type='button' aria-label='Close'>×</button></div>" +
      "<div class='s'>Highlight some text first, or paste the job offer here.</div>" +
      "<textarea id='pt' style='width:100%;min-height:110px;margin-top:8px;border:1px solid var(--border);border-radius:8px;background:transparent;color:inherit;padding:8px;font:13px system-ui'></textarea>" +
      "<button id='pg' type='button' style='margin-top:8px;border:0;border-radius:999px;background:var(--accent);color:#fff;font:600 13px system-ui;padding:7px 16px;cursor:pointer'>Check</button>";
    panel.style.display = "block";
    var w = Math.min(340, window.innerWidth - 16);
    panel.style.left = Math.max(8, window.innerWidth - w - 12) + "px"; panel.style.top = "12px";
    panel.querySelector(".x").onclick = hidePanel;
    panel.querySelector("#pg").onclick = function () { var t = panel.querySelector("#pt").value.trim(); if (t) openPanel(t); };
    hideBtn();
  }
  // Put the panel beside an icon, on whichever side has more room, so it covers as little of the ad as possible.
  function placePanel(rect, avoid) {
    panel.style.display = "block";
    var w = Math.min(340, window.innerWidth - 16), ph = panel.offsetHeight, left, top;
    var aL = avoid ? avoid.left - 18 : 0, aR = avoid ? window.innerWidth - avoid.right - 18 : 0;
    if (!rect) { left = Math.max(8, window.innerWidth - w - 16); top = 16; }
    else if (avoid && Math.max(aL, aR) >= w) {
      // beside the whole ad, so the ad itself stays readable
      left = aL >= aR ? avoid.left - w - 10 : avoid.right + 10;
      top = clamp(rect.top - 8, 8, Math.max(8, window.innerHeight - ph - 8));
    } else {
      var roomL = rect.left - 18, roomR = window.innerWidth - rect.right - 18;
      if (Math.max(roomL, roomR) >= w) {
        left = roomL >= roomR ? rect.left - w - 10 : rect.right + 10;
        top = clamp(rect.top - 8, 8, Math.max(8, window.innerHeight - ph - 8));
      } else {
        left = clamp(rect.left, 8, window.innerWidth - w - 8);
        top = clamp(rect.bottom + 8, 8, Math.max(8, window.innerHeight - ph - 8));
      }
    }
    panel.style.left = Math.max(8, left) + "px";
    panel.style.top = top + "px";
  }
  function openPanel(text, rect, avoid) {
    current = text; render(text);
    placePanel(rect, avoid);
    hideBtn();
  }

  var timer;
  function refresh(e) {
    if (e && e.composedPath && e.composedPath().indexOf(host) > -1) return;
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (panel.style.display === "block") return;
      var s = selected();
      if (s.text.trim().length < 15 || !s.rect) { hideBtn(); return; }
      current = s.text.trim();
      var q = analyze(current, { host: location.hostname, title: document.title }), L = s.last || s.rect;
      root.getElementById("dot").style.background = q.score >= 40 ? "#d92d3a" : q.score >= 15 ? "#e08a00" : "#8a96a3";
      btn.style.display = "grid";
      btn.style.left = clamp((L.right || s.rect.right) + 6, 8, window.innerWidth - 40) + "px";
      btn.style.top = clamp((L.top || s.rect.top) + ((L.height || 20) - 30) / 2, 8, window.innerHeight - 40) + "px";
    }, 150);
  }
  ["mouseup", "pointerup", "touchend", "keyup"].forEach(function (n) { document.addEventListener(n, refresh, true); });
  document.addEventListener("selectionchange", function () { refresh(); });
  // some single-page sites rebuild the page; put the widget back if it is removed
  new MutationObserver(function () { if (!host.isConnected) document.documentElement.appendChild(host); }).observe(document.documentElement, { childList: true });
  document.addEventListener("mousedown", function (e) {
    if (e.composedPath().indexOf(host) === -1) { hidePanel(); }
  }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { hidePanel(); hideBtn(); } });

  btn.addEventListener("mousedown", function (e) { e.preventDefault(); });
  btn.addEventListener("click", function () {
    var r = btn.getBoundingClientRect();
    openPanel(current);
  });

  /* ---------- inline icon on supported sites ----------
     An adapter finds each job ad on the page and returns {anchor, container}:
     the icon is placed inside `anchor` (usually the job title) and a click
     scans all the text in `container`. Highlighting still works everywhere. */
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  var TAIL = /\n\s*(?:Similar jobs|More jobs from|Jobs you may like|Recommended jobs|Report this job ad(?:vert)?|Show more jobs)\b/i;
  function gather(c) {
    var t = (c && (c.innerText || c.textContent)) || "", cut = t.search(TAIL);
    if (cut > 200) t = t.slice(0, cut);
    return t.slice(0, 8000).trim();
  }
  function jobstreetTargets() {
    var out = [], used = [];
    // Best case: start from the job description and climb to the pane that also holds the job title.
    qsa('[data-automation="jobAdDetails"]').forEach(function (d) {
      var pane = d, title = null, i;
      for (i = 0; i < 12 && pane.parentElement; i++) {
        pane = pane.parentElement;
        title = pane.querySelector('[data-automation="job-detail-title"], h1');
        if (title) break;
      }
      if (title && used.indexOf(title) < 0) { used.push(title); out.push({ anchor: title, container: pane }); }
    });
    if (out.length) return out;
    // Fallback: find a title, then climb to the nearest block that looks like one job ad (not a list of ads).
    qsa('[data-automation="job-detail-title"], h1').forEach(function (t) {
      var tx = (t.innerText || "").trim(), c = t, i, len;
      if (tx.length < 3 || tx.length > 120 || /^\d[\d,]*\s+jobs?\b/i.test(tx)) return;
      for (i = 0; i < 10; i++) {
        c = c.parentElement; if (!c) return;
        len = (c.innerText || "").length;
        if (len > 12000) return;
        if (len > 500 && c.querySelectorAll('[data-automation="normalJob"],[data-automation="premiumJob"],[data-automation="jobTitle"]').length < 2) { out.push({ anchor: t, container: c }); return; }
      }
    });
    return out;
  }
  var ADAPTERS = [
    { name: "JobStreet", match: function (h) { return /(^|\.)jobstreet\.com(\.my)?$/.test(h); }, find: jobstreetTargets }
  ];
  var adapter = null;
  ADAPTERS.forEach(function (a) { if (a.match(location.hostname)) adapter = a; });

  var iconFor = new WeakMap(), inlineIcons = [];
  var SHIELD = "<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 2.5l8 3v6c0 5-3.4 9.2-8 10.8-4.6-1.6-8-5.8-8-10.8v-6z'/><path d='M8.3 12l2.7 2.7 4.7-5.4'/></svg>";
  function makeInline() {
    var el = document.createElement("span");
    el.setAttribute("data-semakkerja-inline", "1");
    el.style.cssText = "all:initial;display:inline-block;vertical-align:middle;margin-left:10px;line-height:0";
    var r = el.attachShadow({ mode: "open" });
    r.innerHTML = "<style>button{position:relative;display:grid;place-items:center;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:#0a5c66;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.35)}button:hover{transform:scale(1.08)}button:focus-visible{outline:2px solid #fff;box-shadow:0 0 0 4px #0a5c66}#d{position:absolute;top:-2px;right:-2px;width:10px;height:10px;border-radius:50%;border:2px solid #fff;background:#8a96a3}</style>" +
      "<button type='button' aria-label='Check this job ad with SemakKerja' title='SemakKerja: check this job ad'>" + SHIELD + "<span id='d'></span></button>";
    var ic = { el: el, btn: r.querySelector("button"), dot: r.getElementById("d"), len: -1, container: null };
    ic.btn.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      var t = gather(ic.container);
      if (t.length < 15) { showPaste(); return; }
      openPanel(t, el.getBoundingClientRect(), ic.container.getBoundingClientRect());
    });
    return ic;
  }
  function scanPage() {
    if (!adapter) return;
    var targets = [], seen = [];
    try { targets = adapter.find(); } catch (e) { targets = []; }
    targets.forEach(function (t) {
      var ic = iconFor.get(t.anchor);
      if (!ic || !ic.el.isConnected) { ic = makeInline(); iconFor.set(t.anchor, ic); t.anchor.appendChild(ic.el); }
      ic.container = t.container; seen.push(ic);
      var txt = gather(t.container);
      if (txt.length !== ic.len) {
        ic.len = txt.length;
        var q = analyze(txt, { host: location.hostname, title: document.title });
        ic.dot.style.background = q.score >= 40 ? "#d92d3a" : q.score >= 15 ? "#e08a00" : "#8a96a3";
        ic.btn.setAttribute("aria-label", "Check this job ad with SemakKerja. Quick result: " + q.lv[0]);
      }
    });
    inlineIcons.forEach(function (ic) { if (seen.indexOf(ic) < 0) ic.el.remove(); });
    inlineIcons = seen;
  }
  if (adapter) {
    var scanTimer;
    var schedule = function () { clearTimeout(scanTimer); scanTimer = setTimeout(scanPage, 400); };
    scanPage();
    new MutationObserver(schedule).observe(document.body || document.documentElement, { childList: true, subtree: true });
    window.addEventListener("popstate", schedule);
  }

  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener(function (m) {
      if (!m) return;
      var t = (m.text || selected().text || "").trim();
      if (m.type === "check" && t) openPanel(t);
      else if (m.type === "toggle" || m.type === "check") { if (t.length >= 15) openPanel(t); else showPaste(); }
    });
  }
})();

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var ALL = [], S = [], topic = "All", ROUND = 10, i = 0, hits = 0, log = [], root = document.documentElement;
  var FIT = {
    expected: { cls: "match", chip: "✓ Matches the usual script", tag: "Expected" },
    fine: { cls: "fine", chip: "≈ Works fine too", tag: "Works too" },
    risky: { cls: "risky", chip: "! Often misread", tag: "Often misread" }
  };
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function show(id) {
    ["home", "play", "end"].forEach(function (s) { $(s).hidden = s !== id; });
    window.scrollTo(0, 0);
  }
  function start() {
    var pool = ALL.filter(function (s) { return topic === "All" || s.category === topic; });
    S = pool.slice().sort(function () { return Math.random() - 0.5; }).slice(0, ROUND);
    i = 0; hits = 0; log = []; show("play"); render();
  }
  function render() {
    var s = S[i];
    $("cat").textContent = s.category;
    $("pos").textContent = (i + 1) + " of " + S.length;
    $("score").textContent = "✓ " + hits;
    $("fill").style.width = (i / S.length * 100) + "%";
    $("situation").textContent = s.situation;
    $("pick").hidden = false;
    $("result").hidden = true;
    $("choices").innerHTML = "";
    s.choices.forEach(function (c) {
      var b = el("button", "", c.text);
      b.onclick = function () { pick(c); };
      $("choices").appendChild(b);
    });
  }
  function pick(c) {
    var s = S[i], f = FIT[c.fit], exp = null;
    s.choices.forEach(function (o) { if (o.fit === "expected") exp = o; });
    if (c.fit === "expected") hits++;
    log.push({ cat: s.category, fit: c.fit });
    $("score").textContent = "✓ " + hits;
    $("pick").hidden = true;
    $("chip").className = "chip " + f.cls;
    $("chip").textContent = f.chip;
    $("reply").textContent = c.text;
    $("options").innerHTML = "";
    s.choices.forEach(function (o) {
      var g = FIT[o.fit], d = el("details", "opt " + g.cls), sm = el("summary");
      if (o === c || o === exp) d.open = true;
      sm.appendChild(el("span", "tag", o === c ? g.tag + " (your pick)" : g.tag));
      sm.appendChild(el("span", "otext", o.text));
      d.appendChild(sm);
      var p1 = el("p"), p2 = el("p");
      p1.appendChild(el("b", "", "What might happen. ")); p1.appendChild(document.createTextNode(o.outcome));
      p2.appendChild(el("b", "", "Why. ")); p2.appendChild(document.createTextNode(o.decode));
      d.appendChild(p1); d.appendChild(p2);
      $("options").appendChild(d);
    });
    $("exptext").textContent = exp.text;
    $("why").textContent = s.expected_why;
    $("rule").textContent = s.unwritten_rule;
    $("try").textContent = s.try || "";
    $("tryit").hidden = !s.try;
    $("other").textContent = s.other_side;
    $("fill").style.width = ((i + 1) / S.length * 100) + "%";
    $("next").textContent = i + 1 < S.length ? "Next" : "See my result";
    $("result").hidden = false;
    $("reply").scrollIntoView({ block: "center" });
  }
  function finish() {
    var n = S.length, r = 52, C = 2 * Math.PI * r, share = hits / n;
    $("ring").innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="' + r + '" fill="none" stroke="var(--line)" stroke-width="10"/><circle class="v" cx="60" cy="60" r="' + r + '" fill="none" stroke="var(--sea)" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 ' + C + '"/></svg><b>' + hits + "/" + n + "</b>";
    setTimeout(function () { var v = $("ring").querySelector(".v"); if (v) v.setAttribute("stroke-dasharray", (C * share) + " " + C); }, 60);
    $("endtitle").textContent = share >= 0.75 ? "You read the usual script well." : share >= 0.4 ? "Part usual script, part your own way." : "Mostly your own way.";
    $("endtext").textContent = "You picked the move people usually expect " + hits + " of " + n + " times.";
    $("recap").innerHTML = "";
    log.forEach(function (x) {
      var row = el("div"), f = FIT[x.fit];
      row.appendChild(el("span", "", x.cat));
      row.appendChild(el("span", "chip " + f.cls, f.chip));
      $("recap").appendChild(row);
    });
    show("end");
  }
  function topics() {
    var names = ["All"], box = $("topics");
    ALL.forEach(function (s) { if (names.indexOf(s.category) < 0) names.push(s.category); });
    box.innerHTML = "";
    names.forEach(function (n) {
      var b = el("button", n === topic ? "on" : "", n === "All" ? "Mixed" : n);
      b.onclick = function () {
        topic = n;
        Array.prototype.forEach.call(box.children, function (x) { x.className = ""; });
        b.className = "on";
      };
      box.appendChild(b);
    });
  }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  $("start").onclick = start;
  $("next").onclick = function () { if (++i < S.length) { render(); window.scrollTo(0, 0); } else finish(); };
  $("again").onclick = start;

  var size = parseInt(load("size") || "19", 10);
  function setSize(n) { size = Math.max(16, Math.min(26, n)); root.style.setProperty("--size", size + "px"); save("size", size); }
  setSize(size);
  $("bigger").onclick = function () { setSize(size + 2); };
  $("smaller").onclick = function () { setSize(size - 2); };

  function isDark() { return root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { $("theme").textContent = isDark() ? "Light" : "Dark"; }
  var t = load("theme"); if (t) root.dataset.theme = t;
  label();
  $("theme").onclick = function () { root.dataset.theme = isDark() ? "light" : "dark"; save("theme", root.dataset.theme); label(); };

  fetch("data/scenarios.json").then(function (r) { return r.json(); }).then(function (d) { ALL = d; topics(); })
    .catch(function () { $("start").disabled = true; $("start").textContent = "Could not load scenarios"; });
})();

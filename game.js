(function () {
  var $ = function (id) { return document.getElementById(id); };
  var S = [], i = 0, root = document.documentElement;

  function show(id) {
    ["home", "play", "end"].forEach(function (s) { $(s).hidden = s !== id; });
    window.scrollTo(0, 0);
  }
  function render() {
    var s = S[i];
    $("count").textContent = s.category + " · " + (i + 1) + " of " + S.length;
    $("situation").textContent = s.situation;
    $("result").hidden = true;
    $("choices").innerHTML = "";
    s.choices.forEach(function (c) {
      var b = document.createElement("button");
      b.textContent = c.text;
      b.setAttribute("aria-pressed", "false");
      b.onclick = function () { pick(c, b); };
      $("choices").appendChild(b);
    });
  }
  function pick(c, btn) {
    var s = S[i];
    Array.prototype.forEach.call($("choices").children, function (b) { b.disabled = true; });
    btn.setAttribute("aria-pressed", "true");
    $("outcome").textContent = c.outcome;
    $("decode").textContent = c.decode;
    $("rule").textContent = s.unwritten_rule;
    $("other").textContent = s.other_side;
    $("result").hidden = false;
    $("next").textContent = i + 1 < S.length ? "Next" : "Finish";
    $("result").scrollIntoView({ block: "nearest" });
  }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  $("start").onclick = function () { i = 0; show("play"); render(); };
  $("next").onclick = function () { if (++i < S.length) { render(); window.scrollTo(0, 0); } else show("end"); };
  $("again").onclick = function () { S.sort(function () { return Math.random() - 0.5; }); i = 0; show("play"); render(); };

  var size = parseInt(load("size") || "19", 10);
  function setSize(n) { size = Math.max(16, Math.min(26, n)); root.style.setProperty("--size", size + "px"); save("size", size); }
  setSize(size);
  $("bigger").onclick = function () { setSize(size + 2); };
  $("smaller").onclick = function () { setSize(size - 2); };
  var t = load("theme"); if (t) root.dataset.theme = t;
  $("theme").onclick = function () {
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark"; save("theme", root.dataset.theme);
  };

  fetch("data/scenarios.json").then(function (r) { return r.json(); }).then(function (d) { S = d; })
    .catch(function () { $("start").disabled = true; $("start").textContent = "Could not load scenarios"; });
})();

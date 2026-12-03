(function () {
  var $ = function (id) { return document.getElementById(id); };
  var S = [], i = 0, root = document.documentElement;

  function show(id) {
    ["home", "play", "end"].forEach(function (s) { $(s).hidden = s !== id; });
    window.scrollTo(0, 0);
  }
  function render() {
    var s = S[i];
    $("cat").textContent = s.category;
    $("pos").textContent = (i + 1) + " of " + S.length;
    $("fill").style.width = (i / S.length * 100) + "%";
    $("situation").textContent = s.situation;
    $("pick").hidden = false;
    $("result").hidden = true;
    $("choices").innerHTML = "";
    s.choices.forEach(function (c) {
      var b = document.createElement("button");
      b.textContent = c.text;
      b.onclick = function () { pick(c); };
      $("choices").appendChild(b);
    });
  }
  function pick(c) {
    var s = S[i];
    $("pick").hidden = true;
    $("reply").textContent = c.text;
    $("outcome").textContent = c.outcome;
    $("decode").textContent = c.decode;
    $("rule").textContent = s.unwritten_rule;
    $("other").textContent = s.other_side;
    $("fill").style.width = ((i + 1) / S.length * 100) + "%";
    $("next").textContent = i + 1 < S.length ? "Next" : "Finish";
    $("result").hidden = false;
    $("reply").scrollIntoView({ block: "center" });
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

  function isDark() { return root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { $("theme").textContent = isDark() ? "Light" : "Dark"; }
  var t = load("theme"); if (t) root.dataset.theme = t;
  label();
  $("theme").onclick = function () { root.dataset.theme = isDark() ? "light" : "dark"; save("theme", root.dataset.theme); label(); };

  fetch("data/scenarios.json").then(function (r) { return r.json(); }).then(function (d) { S = d; })
    .catch(function () { $("start").disabled = true; $("start").textContent = "Could not load scenarios"; });
})();

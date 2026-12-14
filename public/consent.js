/* Visit counting (Cloudflare Web Analytics) that only starts after the visitor says yes.
   With data-key it follows the site's own cookie banner; without it, it shows its own. */
(function () {
  var script = document.currentScript;
  if (!script) return;
  var cfg = script.dataset;
  var OWN_KEY = "visit-count-consent";
  var loaded = false;

  function read(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function write(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
  }
  function allowed() {
    if (!cfg.key) return read(OWN_KEY) === "yes";
    var raw = read(cfg.key);
    if (raw === null) return false;
    if (cfg.field) {
      try { raw = JSON.parse(raw)[cfg.field]; } catch (e) { return false; }
    }
    return String(raw) === cfg.value;
  }
  function load() {
    if (loaded || !allowed()) return;
    loaded = true;
    var beacon = document.createElement("script");
    beacon.defer = true;
    beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
    beacon.setAttribute("data-cf-beacon", JSON.stringify({ token: cfg.token }));
    document.head.appendChild(beacon);
  }

  function el(tag, css, text) {
    var node = document.createElement(tag);
    node.style.cssText = css;
    if (text) node.textContent = text;
    return node;
  }
  var BUTTON = "cursor:pointer;font:600 14px/1 system-ui,sans-serif;padding:10px 18px;border-radius:6px;border:1px solid #fff;background:#fff;color:#14181f;min-width:96px";

  function showBanner() {
    var box = el("div", "position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:640px;margin:0 auto;padding:16px;border-radius:10px;background:#14181f;color:#fff;font:14px/1.5 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)");
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Visit counting choice");
    var text = el("p", "margin:0 0 12px", "May we count your visit? We use Cloudflare Web Analytics to count page views. It sets no cookies, and nothing is counted unless you accept. ");
    if (cfg.policy) {
      var link = el("a", "color:#fff;text-decoration:underline", "Privacy details");
      link.href = cfg.policy;
      text.appendChild(link);
    }
    var row = el("div", "display:flex;gap:10px;flex-wrap:wrap");
    function choose(value) {
      var wasLoaded = loaded;
      write(OWN_KEY, value);
      box.remove();
      showReopen();
      if (value === "yes") load();
      else if (wasLoaded) window.location.reload();
    }
    ["Accept", "Reject"].forEach(function (label) {
      var button = el("button", BUTTON, label);
      button.type = "button";
      button.onclick = function () { choose(label === "Accept" ? "yes" : "no"); };
      row.appendChild(button);
    });
    box.appendChild(text);
    box.appendChild(row);
    document.body.appendChild(box);
  }

  function showReopen() {
    var button = el("button", "position:fixed;left:8px;bottom:8px;z-index:2147482000;cursor:pointer;font:12px/1 system-ui,sans-serif;padding:6px 9px;border-radius:5px;border:1px solid #c9ced6;background:#fff;color:#14181f;opacity:.85", "Privacy choices");
    button.type = "button";
    button.onclick = function () { button.remove(); showBanner(); };
    document.body.appendChild(button);
  }

  function start() {
    load();
    if (cfg.key) {
      var timer = window.setInterval(function () {
        load();
        if (loaded) window.clearInterval(timer);
      }, 1000);
    } else if (read(OWN_KEY) === null) {
      showBanner();
    } else {
      showReopen();
    }
  }
  /* Wait until the page (and any framework hydration) has settled. */
  function later() { window.setTimeout(start, 1200); }
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later);
})();

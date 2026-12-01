(function () {
  "use strict";

  var SITE = window.PERQUIM_SITE || {};
  var DICAS = window.PERQUIM_DICAS || [];
  var BLOCKS = {
    ocre: { bg: "#D3A641", fg: "#15110F" },
    preto: { bg: "#15110F", fg: "#EFE6D8" },
    azul: { bg: "#A9BDC9", fg: "#15110F" },
    tijolo: { bg: "#B5311F", fg: "#EFE6D8" },
    musgo: { bg: "#5F6E3B", fg: "#EFE6D8" },
    areia: { bg: "#D8C8A6", fg: "#15110F" },
    terra: { bg: "#D4764B", fg: "#15110F" },
    giz: { bg: "#E3DCCD", fg: "#15110F" },
    salvia: { bg: "#B6BEA3", fg: "#15110F" }
  };
  var BLOCK_ORDER = ["ocre", "preto", "azul", "tijolo", "musgo", "areia", "terra"];

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function homeHref() {
    return "index.html";
  }

  function dicaHref(slug) {
    return "dica.html?slug=" + encodeURIComponent(slug);
  }

  function blockFor(dica, index) {
    var key = (dica && dica.block) || BLOCK_ORDER[index % BLOCK_ORDER.length];
    return BLOCKS[key] || BLOCKS.ocre;
  }

  function titleHtml(dica) {
    var title = dica.title || "";
    var accent = dica.accent;
    if (accent && title.indexOf(accent) !== -1) {
      return escapeHtml(title).replace(
        escapeHtml(accent),
        "<em>" + escapeHtml(accent) + "</em>"
      );
    }
    return escapeHtml(title);
  }

  function jpSvg(stroke) {
    stroke = stroke || "#B5311F";
    return (
      '<svg class="jp" viewBox="46 35 108 130" aria-hidden="true" focusable="false">' +
      '<g transform="translate(100,100) scale(0.8939393939393939) translate(-47.5,-71)" fill="none" stroke-linejoin="miter">' +
      '<path d="M50 5 V98 A30 30 0 0 1 20 128 H-6" stroke="' + stroke + '" stroke-width="18"/>' +
      '<path d="M50 14 H60 A32 32 0 0 1 60 78 H50" stroke="' + stroke + '" stroke-width="18"/>' +
      "</g></svg>"
    );
  }

  function cadernoTitle() {
    var raw = SITE.caderno || "Caderno de dicas";
    var acc = SITE.cadernoAccent || "dicas";
    if (acc && raw.indexOf(acc) !== -1) {
      return escapeHtml(raw).replace(escapeHtml(acc), "<em>" + escapeHtml(acc) + "</em>");
    }
    return escapeHtml(raw);
  }

  function renderHeader(el, linkHome) {
    if (!el) return;
    var inner =
      '<div class="masthead-grid">' +
        '<div class="masthead-copy">' +
          '<div class="kicker">' + escapeHtml(SITE.owner || "Juliana Perquim") + "</div>" +
          '<div class="wordmark">' + cadernoTitle() + "</div>" +
          '<hr class="rule">' +
          '<p class="tagline">' + escapeHtml(SITE.subtitle || "") + "</p>" +
        "</div>" +
        jpSvg("#B5311F") +
      "</div>";
    if (linkHome) {
      el.innerHTML = '<a class="masthead-link" href="' + homeHref() + '">' + inner + "</a>";
    } else {
      el.innerHTML = inner;
    }
  }

  function renderFooter(el) {
    if (!el) return;
    var ig = SITE.instagramUrl || "https://www.instagram.com/jperquim/";
    var handle = SITE.instagramHandle || "@jperquim";
    var li = SITE.linkedinUrl || "https://www.linkedin.com/in/julianaperquim/";
    el.innerHTML =
      '<a href="' + escapeHtml(ig) + '" rel="noopener noreferrer" target="_blank">' + escapeHtml(handle) + "</a>" +
      '<a href="' + escapeHtml(li) + '" rel="noopener noreferrer" target="_blank">LinkedIn</a>';
  }

  function renderHome() {
    var secao = $("#secao");
    if (secao) secao.textContent = SITE.sectionLabel || "Índice";
    var lista = $("#lista");
    if (!lista) return;
    if (!DICAS.length) {
      lista.innerHTML = "<li class='missing'>Ainda não há dicas neste caderno.</li>";
      return;
    }
    lista.innerHTML = DICAS.map(function (d, i) {
      var c = blockFor(d, i);
      var soon = !!d.comingSoon || !d.slug;
      var swatch = '<div class="item-swatch" style="background:' + c.bg + ";color:" + c.fg + '">' + escapeHtml(d.number || "") + "</div>";
      var body =
        '<div class="item-body">' +
          '<div class="item-top">' +
            '<span class="item-mark">' + (soon ? "Em breve" : "") + "</span>" +
          "</div>" +
          '<h2 class="item-title">' + titleHtml(d) + "</h2>" +
          '<p class="item-desc">' + escapeHtml(d.description || "") + "</p>" +
        "</div>";
      var inner = swatch + body;
      if (soon) {
        return '<li><div class="item is-soon">' + inner + "</div></li>";
      }
      return '<li><a class="item" href="' + dicaHref(d.slug) + '">' + inner + "</a></li>";
    }).join("");
  }

  function slugFromQuery() {
    return new URLSearchParams(window.location.search).get("slug") || "";
  }

  function findDica(slug) {
    for (var i = 0; i < DICAS.length; i++) {
      if (DICAS[i].slug === slug) return { dica: DICAS[i], index: i };
    }
    return null;
  }

  function bindCopy(btn, text) {
    var label = "Copiar prompt";
    var timer = null;
    function setCopied() {
      btn.textContent = "Prompt copiado";
      btn.classList.add("is-copied");
      clearTimeout(timer);
      timer = setTimeout(function () {
        btn.textContent = label;
        btn.classList.remove("is-copied");
      }, 2200);
    }
    function fallbackCopy(value) {
      var ta = document.createElement("textarea");
      ta.value = value;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }
    btn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(setCopied).catch(function () {
          if (fallbackCopy(text)) setCopied();
        });
      } else if (fallbackCopy(text)) {
        setCopied();
      }
    });
  }

  function renderDica() {
    var root = $("#dica");
    if (!root) return;
    var found = findDica(slugFromQuery());
    if (!found) {
      document.title = "Dica não encontrada · Juliana Perquim";
      root.innerHTML =
        '<a class="back" href="' + homeHref() + '">← Índice</a>' +
        '<h1 class="title">Esta dica não está neste caderno.</h1>' +
        '<p class="lead">Volte ao índice e escolha uma dica disponível.</p>';
      return;
    }

    var dica = found.dica;
    document.title = dica.title + " · Juliana Perquim";

    var steps = (dica.how || [])
      .map(function (s, i) {
        return (
          "<li><span class='step-n'>" + (i + 1) + "</span><span>" + escapeHtml(s) + "</span></li>"
        );
      })
      .join("");

    var warnings = (dica.warnings || [])
      .map(function (w) { return "<p>" + escapeHtml(w) + "</p>"; })
      .join("");

    var ig = "";
    if (dica.instagramUrl) {
      ig =
        '<div class="ig-wrap"><a class="ig-link" href="' + escapeHtml(dica.instagramUrl) + '" rel="noopener noreferrer" target="_blank">Ver o post no Instagram</a></div>';
    } else if (dica.instagramNote) {
      ig = '<div class="ig-wrap"><p class="ig-note">' + escapeHtml(dica.instagramNote) + "</p></div>";
    }

    root.innerHTML =
      '<a class="back" href="' + homeHref() + '">← Índice</a>' +
      '<div class="hero-block">' +
        '<span class="item-num">' + escapeHtml(dica.number || "") + "</span>" +
        '<h1 class="title">' + titleHtml(dica) + "</h1>" +
      "</div>" +
      '<p class="lead">' + escapeHtml(dica.summary || dica.description || "") + "</p>" +
      (steps ? '<ol class="steps">' + steps + "</ol>" : "") +
      '<button type="button" class="btn" id="copiar" data-copied="Prompt copiado">Copiar prompt</button>' +
      '<div class="prompt-block"><span class="prompt-label">O prompt</span><pre id="prompt"></pre></div>' +
      '<div class="warnings"><span class="prompt-label">Antes de colar</span>' + warnings + "</div>" +
      ig;

    var pre = $("#prompt");
    pre.textContent = dica.prompt;
    bindCopy($("#copiar"), dica.prompt);
  }

  function init() {
    var page = document.body.getAttribute("data-page");
    renderHeader($("#brand"), page === "dica");
    renderFooter($("#rodape"));
    if (page === "home") renderHome();
    if (page === "dica") renderDica();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

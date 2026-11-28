/* =====================================================================
   Révisions L3 STAPS — logique de l'application
   ---------------------------------------------------------------------
   Aucune dépendance. Les contenus viennent de window.REVISION_DATA
   (fichiers du dossier data/). La progression est stockée dans le
   localStorage du navigateur, sous la clé STORAGE_KEY.
   Tu n'as normalement pas besoin de modifier ce fichier pour ajouter
   du contenu : modifie plutôt les fichiers de data/.
   ===================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "revision-staps-v1";
  var DATA = window.REVISION_DATA || {};
  var SUBJECTS = Object.keys(DATA).map(function (k) { return DATA[k]; })
    .sort(function (a, b) { return (a.ordre || 0) - (b.ordre || 0); });
  var FORMAT_LABEL = { flashcards: "Flashcards", questions: "Questions de cours", qcm: "QCM" };
  var RATING = {
    revoir:   { label: "À revoir", cls: "chip-bad" },
    moyen:    { label: "Moyen", cls: "chip-mid" },
    maitrise: { label: "Maîtrisé", cls: "chip-ok" }
  };

  /* ------------------------------------------------------------------
     Stockage local (tolère un navigateur qui refuse le localStorage)
     ------------------------------------------------------------------ */
  var Store = {
    data: null,
    blank: function () { return { fc: {}, q: {}, qcm: {}, err: {}, days: {}, prefs: {} }; },
    normalize: function (d) {
      var b = this.blank();
      if (!d || typeof d !== "object") d = b;
      Object.keys(b).forEach(function (k) { if (!d[k] || typeof d[k] !== "object") d[k] = b[k]; });
      return d;
    },
    load: function () {
      var d = null;
      try { d = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch (e) { d = null; }
      this.data = this.normalize(d);
    },
    save: function () {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data)); } catch (e) { /* stockage indisponible */ }
    },
    tick: function () {
      var day = dayKey(new Date());
      this.data.days[day] = (this.data.days[day] || 0) + 1;
    }
  };
  Store.load();

  /* ------------------------------------------------------------------
     Utilitaires
     ------------------------------------------------------------------ */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function dayKey(x) { return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
  function pct(n, d) { return d ? Math.round((n / d) * 100) : 0; }
  function plural(n, one, many) { return n + " " + (n > 1 ? many : one); }
  function subjectById(id) { return SUBJECTS.filter(function (s) { return s.id === id; })[0]; }
  function themeName(subject, id) {
    var t = (subject.themes || []).filter(function (x) { return x.id === id; })[0];
    return t ? t.nom : "Divers";
  }
  function has(subject, format) { return (subject.formats || []).indexOf(format) !== -1 && (subject[format] || []).length > 0; }

  /* Mise en forme légère : **gras**, `code`, listes "- ", "1. ",
     paragraphes, et blocs [ecriture] ... [/ecriture] pour le journal. */
  function inline(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  function journal(lines) {
    var rows = lines.map(function (l) {
      var m = l.trim().match(/^([DC])\s+(\d+)?\s*([^|]*?)\s*\|\s*(.+)$/);
      if (!m) return "";
      var isD = m[1] === "D";
      return '<tr class="' + (isD ? "db" : "cr") + '"><td class="acc">' + esc(m[2] || "") + '</td><td class="lbl">' + inline(m[3]) +
        '</td><td class="amt">' + (isD ? esc(m[4]) : "") + '</td><td class="amt">' + (isD ? "" : esc(m[4])) + "</td></tr>";
    }).join("");
    return '<div class="journal-wrap"><table class="journal"><thead><tr><th>Compte</th><th>Libellé</th><th class="r">Débit</th><th class="r">Crédit</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
  }
  function rich(text) {
    var lines = String(text || "").split("\n");
    var out = [], para = [], list = null, listType = null, i = 0;
    function flushPara() { if (para.length) { out.push("<p>" + para.map(inline).join("<br>") + "</p>"); para = []; } }
    function flushList() { if (list) { out.push("<" + listType + ">" + list.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</" + listType + ">"); list = null; } }
    while (i < lines.length) {
      var line = lines[i];
      var t = line.trim();
      if (t === "[ecriture]") {
        flushPara(); flushList();
        var block = []; i++;
        while (i < lines.length && lines[i].trim() !== "[/ecriture]") { block.push(lines[i]); i++; }
        out.push(journal(block)); i++; continue;
      }
      var ul = t.match(/^- (.*)$/), ol = t.match(/^\d+\.\s+(.*)$/);
      if (ul || ol) {
        flushPara();
        var type = ul ? "ul" : "ol";
        if (list && listType !== type) flushList();
        if (!list) { list = []; listType = type; }
        list.push((ul || ol)[1]);
      } else if (t === "") {
        flushPara(); flushList();
      } else {
        flushList(); para.push(t);
      }
      i++;
    }
    flushPara(); flushList();
    return '<div class="rich">' + out.join("") + "</div>";
  }

  /* ------------------------------------------------------------------
     Statistiques
     ------------------------------------------------------------------ */
  function fcStats(subject, theme) {
    var cards = (subject.flashcards || []).filter(function (c) { return !theme || c.theme === theme; });
    var s = { total: cards.length, maitrise: 0, moyen: 0, revoir: 0, vues: 0 };
    cards.forEach(function (c) { var r = Store.data.fc[c.id]; if (r && r.s) { s[r.s]++; s.vues++; } });
    s.pct = pct(s.maitrise, s.total);
    return s;
  }
  function qStats(subject, theme) {
    var qs = (subject.questions || []).filter(function (q) { return !theme || q.theme === theme; });
    var done = qs.filter(function (q) { return Store.data.q[q.id] && Store.data.q[q.id].done; }).length;
    return { total: qs.length, done: done, pct: pct(done, qs.length) };
  }
  function qcmStats(subject) {
    var series = subject.qcm || [];
    var tried = 0, sum = 0;
    series.forEach(function (s) { var r = Store.data.qcm[s.id]; if (r) { tried++; sum += r.best; } });
    return { total: series.length, tried: tried, pct: series.length ? Math.round(sum / series.length) : 0, avgTried: tried ? Math.round(sum / tried) : 0 };
  }
  function subjectPct(subject) {
    var parts = [];
    if (has(subject, "flashcards")) parts.push(fcStats(subject).pct);
    if (has(subject, "questions")) parts.push(qStats(subject).pct);
    if (has(subject, "qcm")) parts.push(qcmStats(subject).pct);
    return parts.length ? Math.round(parts.reduce(function (a, b) { return a + b; }, 0) / parts.length) : 0;
  }
  function streak() {
    var d = new Date(), n = 0;
    var key = dayKey;
    if (!Store.data.days[key(d)]) d.setDate(d.getDate() - 1); // la journée n'est pas finie
    while (Store.data.days[key(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ------------------------------------------------------------------
     Interface : modale de confirmation et toast
     ------------------------------------------------------------------ */
  function confirmBox(title, text, okLabel, onOk) {
    var back = document.createElement("div");
    back.className = "modal-back";
    back.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="m-title"><h2 id="m-title">' + esc(title) +
      "</h2><p>" + esc(text) + '</p><div class="btn-row"><button class="btn btn-ghost" data-act="no">Annuler</button><button class="btn btn-primary" data-act="yes">' + esc(okLabel) + "</button></div></div>";
    document.body.appendChild(back);
    var yes = $('[data-act="yes"]', back);
    yes.focus();
    function close() { back.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", onKey);
    back.addEventListener("click", function (e) {
      if (e.target === back || e.target.getAttribute("data-act") === "no") close();
      if (e.target.getAttribute("data-act") === "yes") { close(); onOk(); }
    });
  }
  var toastTimer = null;
  function toast(msg) {
    var t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2400);
  }

  /* ------------------------------------------------------------------
     Icônes (SVG en ligne, trait 2.4 px comme dans la DA)
     ------------------------------------------------------------------ */
  var ICONS = {
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    redo: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    cards: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M15 18l-6-6 6-6"/>',
    right: '<path d="M9 18l6-6-6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>'
  };
  function ico(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  /* QCM : seule la comptabilité en a (c'est voulu). */
  var QCM_SUBJECT = SUBJECTS.filter(function (s) { return has(s, "qcm"); })[0];
  var LEVELS = ["facile", "normal", "difficile", "extreme", "impossible"]; // couleurs de la DA, une par série
  function allQcm(s) { var a = []; (s.qcm || []).forEach(function (se) { se.questions.forEach(function (q) { a.push(q); }); }); return a; }
  function errCount() { return QCM_SUBJECT ? allQcm(QCM_SUBJECT).filter(function (q) { return Store.data.err[q.id]; }).length : 0; }
  function currentSubject() { return subjectById(Store.data.prefs.matiere) || SUBJECTS[0]; }

  /* ------------------------------------------------------------------
     Routage par ancre
     #                       page Révision
     #economie               page Révision filtrée sur la matière
     #economie-flashcards    session de flashcards complète
     #droit-questions-dr-q-001   rédaction d'une question de cours
     #comptabilite-qcm-cp-qcm-1  série de QCM (aussi -mixte, -erreurs)
     ------------------------------------------------------------------ */
  var app = $("#app");
  var keyHandler = null;
  function go(hash) {
    if (location.hash.slice(1) === hash) route(); else location.hash = hash;
  }
  function setNav(current) {
    $all(".nav a").forEach(function (a) {
      if (a.getAttribute("data-nav") === current) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }
  function route() {
    keyHandler = null;
    var h = decodeURIComponent(location.hash.slice(1));
    var parts = h.split("-");
    var subject = subjectById(parts[0]);
    var target = null;
    if (subject) {
      setNav("revision");
      var format = parts[1];
      var rest = parts.slice(2).join("-");
      if (format === "flashcards" && has(subject, "flashcards")) renderFlashcards(subject, rest);
      else if (format === "questions" && rest && has(subject, "questions")) renderQuestion(subject, rest);
      else if (format === "qcm" && rest && has(subject, "qcm")) renderQcmSession(subject, rest);
      else {
        Store.data.prefs.matiere = subject.id; Store.save();
        renderHome();
        target = format === "qcm" ? "carte-qcm" : format === "questions" ? "carte-questions" : "entrainer";
      }
    } else { setNav("revision"); renderHome(); }
    var el = target && document.getElementById(target);
    if (el) el.scrollIntoView({ block: "start" }); else window.scrollTo(0, 0);
    var h1 = $("h1", app); if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
  }
  window.addEventListener("hashchange", route);
  // Un lien vers l'ancre déjà active relance quand même l'affichage
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && !e.defaultPrevented && a.getAttribute("href") === (location.hash || "#")) { e.preventDefault(); route(); }
  });
  document.addEventListener("keydown", function (e) {
    if (!keyHandler) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "textarea" || tag === "input" || tag === "select" || e.metaKey || e.ctrlKey || e.altKey) return;
    if ($(".modal-back")) return;
    keyHandler(e);
  });

  function crumbs(items) {
    return '<nav class="crumbs" aria-label="Fil d\'Ariane">' + items.map(function (it, i) {
      var sep = i < items.length - 1 ? ' <span aria-hidden="true">/</span>' : "";
      return (it[1] != null ? '<a href="#' + it[1] + '">' + esc(it[0]) + "</a>" : "<span>" + esc(it[0]) + "</span>") + sep;
    }).join(" ") + "</nav>";
  }
  function themeSelect(subject, current, items, id) {
    var used = {};
    (items || []).forEach(function (x) { used[x.theme] = true; });
    var opts = '<option value="">Tous les thèmes</option>' + (subject.themes || []).filter(function (t) { return used[t.id]; }).map(function (t) {
      return '<option value="' + esc(t.id) + '"' + (t.id === current ? " selected" : "") + ">" + esc(t.nom) + "</option>";
    }).join("");
    return '<label class="field" for="' + id + '">Thème<select id="' + id + '">' + opts + "</select></label>";
  }
  function greeting() {
    var today = Store.data.days[dayKey(new Date())] || 0;
    return today ? "Déjà " + plural(today, "révision", "révisions") + " aujourd'hui. Continue sur ta lancée." :
      "Choisis ta matière, puis enchaîne flashcards et questions de cours. Une session courte et régulière vaut mieux qu'une longue veille d'examen.";
  }

  /* ------------------------------------------------------------------
     Éléments partagés : carte retournable et boutons d'auto-évaluation
     ------------------------------------------------------------------ */
  function statusChip(id) {
    var r = Store.data.fc[id];
    return r && r.s ? '<span class="chip ' + RATING[r.s].cls + '">' + RATING[r.s].label + "</span>" : '<span class="chip">Nouvelle</span>';
  }
  function flashHTML(s, c, flipped) {
    return '<div class="flash-scene"><div class="flash-carte' + (flipped ? " retournee" : "") + '" role="button" tabindex="0" aria-pressed="' + flipped + '" aria-label="Retourner la carte">' +
      '<div class="flash-face flash-recto" aria-hidden="' + flipped + '"><span class="flash-etiq">' + esc(themeName(s, c.theme)) + '</span><div class="flash-txt">' + inline(c.recto) + '</div></div>' +
      '<div class="flash-face flash-verso" aria-hidden="' + !flipped + '"><span class="flash-etiq">Réponse</span><div class="flash-txt">' + rich(c.verso) + "</div></div>" +
      "</div></div>";
  }
  function rateHTML(flipped, keys) {
    function k(n) { return keys ? "<small><kbd>" + n + "</kbd></small>" : ""; }
    return '<div class="rate"' + (flipped ? "" : " hidden") + '><p class="rate-lbl">Tu la connaissais ?</p>' +
      '<button type="button" class="r-bad" data-rate="revoir">À revoir' + k(1) + "</button>" +
      '<button type="button" class="r-mid" data-rate="moyen">Moyen' + k(2) + "</button>" +
      '<button type="button" class="r-ok" data-rate="maitrise">Maîtrisé' + k(3) + "</button></div>";
  }
  /* Bascule recto/verso sans redessiner (pour garder l'animation 3D). */
  function setFlipped(root, flipped) {
    var card = $(".flash-carte", root);
    card.classList.toggle("retournee", flipped);
    card.setAttribute("aria-pressed", flipped);
    $(".flash-recto", card).setAttribute("aria-hidden", flipped);
    $(".flash-verso", card).setAttribute("aria-hidden", !flipped);
    $(".rate", root).hidden = !flipped;
    var fb = $('[data-f="flip"]', root);
    if (fb) fb.textContent = flipped ? "Voir la question" : "Voir la réponse";
  }
  function bindCard(root, onFlip) {
    var card = $(".flash-carte", root);
    card.addEventListener("click", onFlip);
    card.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); e.stopPropagation(); onFlip(); }
    });
  }
  function saveRating(c, level) {
    var prev = Store.data.fc[c.id] || { n: 0 };
    Store.data.fc[c.id] = { s: level, n: (prev.n || 0) + 1, t: Date.now() };
    Store.tick(); Store.save();
  }

  /* ------------------------------------------------------------------
     PAGE RÉVISION (accueil)
     ------------------------------------------------------------------ */
  function renderHome() {
    var s = currentSubject();
    var opts = SUBJECTS.map(function (x) {
      return '<option value="' + esc(x.id) + '"' + (x.id === s.id ? " selected" : "") + ">" + esc(x.nom) + "</option>";
    }).join("");

    app.innerHTML =
      '<header class="page-tete"><p class="eyebrow">Licence 3 · Management du sport</p><h1>Révision</h1></header>' +
      '<section class="acces-stats" aria-label="Ta progression">' + statsHTML(s) + "</section>" +
      '<section id="entrainer" aria-labelledby="t-entrainer">' +
        '<div class="bloc-tete"><h2 id="t-entrainer">S\'entraîner</h2>' +
          '<label class="filtre"><span class="filtre-lbl">Filtre</span><select class="select-pill" id="filtre-matiere" aria-label="Matière">' + opts + "</select></label></div>" +
        '<div class="pile">' +
          (has(s, "qcm") ? qcmCard(s) : "") +
          (has(s, "flashcards") ? '<section class="carte" id="carte-flash" aria-label="Flashcards"></section>' : "") +
          (has(s, "questions") ? '<section class="carte" id="carte-questions" aria-label="Questions de cours"></section>' : "") +
        "</div>" +
      "</section>" +
      transferHTML();

    bindTransfer(renderHome);
    $("#filtre-matiere").addEventListener("change", function (e) {
      Store.data.prefs.matiere = e.target.value; Store.save();
      try { if (location.hash) history.replaceState(null, "", location.pathname + location.search); } catch (err) { /* ignoré */ }
      var y = window.scrollY;
      renderHome();
      window.scrollTo(0, y);
      $("#filtre-matiere").focus();
    });
    var sh = $("#qcm-shuffle");
    if (sh) sh.addEventListener("change", function () { Store.data.prefs.qcmRandom = sh.checked; Store.save(); toast(sh.checked ? "Questions et réponses mélangées" : "Ordre du cours conservé"); });
    if (has(s, "flashcards")) mountFlash($("#carte-flash"), s);
    if (has(s, "questions")) mountQuestions($("#carte-questions"), s);
  }

  /* Carte « QCM · Comptabilité » : une ligne colorée par série */
  function qcmCard(s) {
    var valid = 0, nbErr = errCount();
    var rows = s.qcm.map(function (se, i) {
      var r = Store.data.qcm[se.id];
      var ok = r && r.best >= 80;
      if (ok) valid++;
      return '<a class="niv-ligne niv-' + LEVELS[i % LEVELS.length] + (ok ? " valide" : "") + '" href="#' + s.id + "-qcm-" + se.id + '">' +
        '<span class="niv-texte"><span class="niv-titre">' + esc(se.titre) + (ok ? ico("check") : "") + "</span>" +
          '<span class="niv-desc">Série ' + (i + 1) + " · " + plural(se.questions.length, "question", "questions") + (r ? " · dernier essai " + r.last + " %" : "") + "</span></span>" +
        '<span class="niv-prog"><span class="niv-barre"><i style="width:' + (r ? r.best : 0) + '%"></i></span><span class="niv-pct">' + (r ? r.best + " %" : "–") + "</span></span>" +
        '<span class="niv-go">' + ico("arrow") + "</span></a>";
    }).join("");
    return '<section class="carte" id="carte-qcm" aria-labelledby="t-qcm">' +
      '<div class="carte-tete"><h3 id="t-qcm">QCM · ' + esc(s.nom) + '</h3><span class="chip chip-accent">' + plural(allQcm(s).length, "question", "questions") + '</span><span class="compteur">' + valid + " / " + s.qcm.length + " séries validées</span></div>" +
      '<p class="carte-aide">Une série est validée à partir de 80 %. Chaque réponse est corrigée tout de suite, avec le calcul ou la règle.</p>' +
      '<div class="niv-liste">' + rows + "</div>" +
      '<div class="carte-bas"><label class="switch"><input type="checkbox" id="qcm-shuffle"' + (Store.data.prefs.qcmRandom ? " checked" : "") + "><span></span>Mélanger questions et réponses</label>" +
        '<span class="btn-row">' + (nbErr ? '<a class="btn btn-sm btn-danger" href="#' + s.id + '-qcm-erreurs">' + ico("redo") + "Mes erreurs (" + nbErr + ")</a>" : "") +
        '<a class="btn btn-sm" href="#' + s.id + '-qcm-mixte">' + ico("bolt") + "QCM aléatoire</a></span></div>" +
      "</section>";
  }

  /* Carte « Flashcards » : paquet parcourable directement sur la page */
  function mountFlash(el, s) {
    var deck = s.flashcards.slice(), i = 0, flipped = false;
    function draw(focusSel) {
      var c = deck[i];
      var st = fcStats(s);
      el.innerHTML =
        '<div class="carte-tete"><h3>Flashcards</h3><span class="chip chip-accent">' + esc(s.nom) + '</span><span class="grow"></span>' +
          '<button class="btn btn-sm btn-mix" type="button" data-f="mix">' + ico("shuffle") + 'Mélanger</button><span class="compteur" style="margin-left:0">' + (i + 1) + " / " + deck.length + "</span></div>" +
        '<p class="carte-aide">Lis la question, réponds dans ta tête, puis retourne la carte.</p>' +
        flashHTML(s, c, flipped) +
        rateHTML(flipped, false) +
        '<div class="flash-nav">' +
          '<button class="btn" type="button" data-f="prev" aria-label="Carte précédente"' + (i === 0 ? " disabled" : "") + ">" + ico("left") + "<span>Précédente</span></button>" +
          '<button class="btn btn-sun" type="button" data-f="flip">' + (flipped ? "Voir la question" : "Voir la réponse") + "</button>" +
          '<button class="btn" type="button" data-f="next" aria-label="Carte suivante"' + (i >= deck.length - 1 ? " disabled" : "") + "><span>Suivante</span>" + ico("right") + "</button>" +
        "</div>" +
        '<div class="carte-bas"><span class="petit">' + st.maitrise + " / " + st.total + " cartes maîtrisées · " + st.revoir + " à revoir</span>" +
          '<a class="lien-fleche" href="#' + s.id + '-flashcards">Session complète avec filtres ' + ico("arrow") + "</a></div>";
      function flip() { flipped = !flipped; setFlipped(el, flipped); }
      bindCard(el, flip);
      $('[data-f="flip"]', el).addEventListener("click", flip);
      $('[data-f="prev"]', el).addEventListener("click", function () { if (i > 0) { i--; flipped = false; draw('[data-f="prev"]'); } });
      $('[data-f="next"]', el).addEventListener("click", function () { if (i < deck.length - 1) { i++; flipped = false; draw('[data-f="next"]'); } });
      $('[data-f="mix"]', el).addEventListener("click", function () { deck = shuffle(s.flashcards); i = 0; flipped = false; draw('[data-f="mix"]'); toast("Cartes mélangées"); });
      $all("[data-rate]", el).forEach(function (b) {
        b.addEventListener("click", function () {
          saveRating(c, b.getAttribute("data-rate"));
          flipped = false;
          if (i < deck.length - 1) { i++; draw('[data-f="flip"]'); }
          else { draw('[data-f="mix"]'); toast("Paquet terminé. Mélange pour recommencer."); }
        });
      });
      if (focusSel) {
        var f = $(focusSel, el);
        if (!f || f.disabled) f = $('[data-f="flip"]', el);
        f.focus({ preventScroll: true });
      }
    }
    draw();
  }

  /* Carte « Questions de cours » : à la place de l'épreuve blanche */
  var qOrder = {}; // ordre de navigation courant, par matière
  function mountQuestions(el, s) {
    var sel = null;
    function list() { return s.questions.slice(); }
    function row(q) {
      var stq = Store.data.q[q.id];
      var chip = stq && stq.done ? '<span class="chip chip-ok">Révisée</span>' : stq && stq.draft ? '<span class="chip chip-mid">Brouillon</span>' : '<span class="chip">À faire</span>';
      var on = q.id === sel;
      return '<button type="button" class="q-ligne" role="radio" aria-checked="' + on + '" tabindex="' + (on ? 0 : -1) + '" data-q="' + esc(q.id) + '">' +
        '<span class="q-radio" aria-hidden="true"></span><span class="q-txt"><strong>' + esc(q.question) + "</strong><small>" + esc(themeName(s, q.theme)) + "</small></span>" + chip + "</button>";
    }
    function open(id, ids) { qOrder[s.id] = ids; go(s.id + "-questions-" + id); }
    function draw() {
      var st = qStats(s), qs = list();
      if (!qs.some(function (q) { return q.id === sel; })) sel = qs.length ? qs[0].id : null;
      el.innerHTML =
        '<div class="carte-tete"><h3>Questions de cours</h3><span class="chip chip-accent">' + esc(s.nom) + '</span><span class="compteur">' + st.done + " / " + st.total + " révisées</span></div>" +
        '<p class="seg-info">Rédige comme le jour de l\'examen : introduction, plan, exemples, conclusion. Puis compare avec la correction détaillée.</p>' +
        (qs.length ?
          '<p class="q-lbl" id="q-lbl">Choisis ta question</p><div class="q-lignes" role="radiogroup" aria-labelledby="q-lbl">' + qs.map(row).join("") + "</div>" :
          '<div class="bravo">Aucune question pour cette matière.</div>') +
        '<div class="q-lancer"><p class="petit">Ton brouillon est enregistré automatiquement sur cet appareil.</p>' +
          '<button type="button" class="btn" data-qa="hasard"' + (qs.length ? "" : " disabled") + ">" + ico("shuffle") + "Au hasard</button>" +
          '<button type="button" class="btn btn-primary" data-qa="go"' + (sel ? "" : " disabled") + ">" + ico("pen") + "Rédiger ma réponse</button></div>";

      function select(id, focus) {
        sel = id;
        $all(".q-ligne", el).forEach(function (b) {
          var on = b.getAttribute("data-q") === id;
          b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1;
          if (on && focus) b.focus();
        });
      }
      $all(".q-ligne", el).forEach(function (b) {
        b.addEventListener("click", function () { select(b.getAttribute("data-q")); });
        b.addEventListener("dblclick", function () { open(b.getAttribute("data-q"), qs.map(function (q) { return q.id; })); });
        b.addEventListener("keydown", function (e) {
          var ids = qs.map(function (q) { return q.id; }), k = ids.indexOf(sel);
          if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); select(ids[Math.min(k + 1, ids.length - 1)], true); }
          else if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); select(ids[Math.max(k - 1, 0)], true); }
        });
      });
      $('[data-qa="go"]', el).addEventListener("click", function () { if (sel) open(sel, qs.map(function (q) { return q.id; })); });
      $('[data-qa="hasard"]', el).addEventListener("click", function () {
        if (!qs.length) return;
        var ids = shuffle(qs.map(function (q) { return q.id; }));
        open(ids[0], ids);
      });
    }
    draw();
  }

  /* ------------------------------------------------------------------
     SESSION DE FLASHCARDS (filtres, file « À revoir », bilan)
     ------------------------------------------------------------------ */
  function renderFlashcards(s, initialTheme) {
    var prefs = Store.data.prefs;
    var opt = { theme: initialTheme || "", mode: prefs.fcMode || "toutes", random: prefs.fcRandom !== false };
    var queue = [], index = 0, flipped = false, counts = { revoir: 0, moyen: 0, maitrise: 0 }, requeued = {};

    function deck() {
      var cards = s.flashcards.filter(function (c) { return !opt.theme || c.theme === opt.theme; });
      if (opt.mode === "nonmaitrisees") cards = cards.filter(function (c) { var r = Store.data.fc[c.id]; return !r || r.s !== "maitrise"; });
      if (opt.mode === "arevoir") cards = cards.filter(function (c) { var r = Store.data.fc[c.id]; return r && r.s === "revoir"; });
      if (opt.mode === "nouvelles") cards = cards.filter(function (c) { return !Store.data.fc[c.id]; });
      return opt.random ? shuffle(cards) : cards;
    }
    function start() {
      queue = deck(); index = 0; flipped = false; counts = { revoir: 0, moyen: 0, maitrise: 0 }; requeued = {};
      draw();
    }

    app.innerHTML = crumbs([["Révision", ""], [s.nom, s.id], ["Flashcards"]]) +
      '<header class="page-tete"><h1>Flashcards · ' + esc(s.nom) + '</h1><p class="lead">Réponds de tête, retourne, puis sois honnête : une carte « À revoir » revient en fin de session.</p></header>' +
      '<div class="toolbar">' +
        themeSelect(s, opt.theme, s.flashcards, "fc-theme") +
        '<label class="field" for="fc-mode">Cartes<select id="fc-mode">' +
          '<option value="toutes">Toutes</option><option value="nonmaitrisees">Pas encore maîtrisées</option><option value="arevoir">Seulement « À revoir »</option><option value="nouvelles">Jamais vues</option>' +
        "</select></label>" +
        '<span class="grow"></span>' +
        '<label class="switch"><input type="checkbox" id="fc-random"' + (opt.random ? " checked" : "") + "><span></span>Aléatoire</label>" +
        '<button class="btn btn-sm" type="button" id="fc-restart">' + ico("redo") + "Relancer</button>" +
      "</div>" +
      '<section class="carte" id="fc-zone"></section>';

    $("#fc-mode").value = opt.mode;
    $("#fc-theme").addEventListener("change", function (e) { opt.theme = e.target.value; start(); });
    $("#fc-mode").addEventListener("change", function (e) { opt.mode = e.target.value; prefs.fcMode = opt.mode; Store.save(); start(); });
    $("#fc-random").addEventListener("change", function (e) { opt.random = e.target.checked; prefs.fcRandom = opt.random; Store.save(); start(); });
    $("#fc-restart").addEventListener("click", start);

    function draw() {
      var zone = $("#fc-zone");
      if (!queue.length) {
        keyHandler = null;
        zone.innerHTML = '<div class="vide-panel"><p><strong>Aucune carte ne correspond à ce filtre.</strong></p><p>Choisis « Toutes » ou un autre thème pour continuer.</p></div>';
        return;
      }
      if (index >= queue.length) return drawEnd();
      var c = queue[index];
      zone.innerHTML =
        '<div class="progress-line"><div class="bar" role="progressbar" aria-label="Avancement de la session" aria-valuenow="' + index + '" aria-valuemin="0" aria-valuemax="' + queue.length + '"><span style="width:' + pct(index, queue.length) + '%"></span></div><span class="num">' + (index + 1) + " / " + queue.length + "</span></div>" +
        flashHTML(s, c, flipped) +
        rateHTML(flipped, true) +
        '<div class="flash-nav"><span class="petit"><kbd>Espace</kbd> retourner · <kbd>→</kbd> passer</span>' +
          '<button class="btn btn-sun" type="button" data-f="flip">' + (flipped ? "Voir la question" : "Voir la réponse") + "</button>" +
          '<button class="btn" type="button" id="fc-skip" aria-label="Passer la carte"><span>Passer</span>' + ico("right") + "</button></div>" +
        '<p class="legend" aria-live="polite"><span><i style="background:var(--green-vif)"></i>' + counts.maitrise + ' maîtrisées</span><span><i style="background:var(--sun)"></i>' + counts.moyen + ' moyennes</span><span><i style="background:var(--red-vif)"></i>' + counts.revoir + " à revoir</span></p>";
      bindCard(zone, flip);
      $('[data-f="flip"]', zone).addEventListener("click", flip);
      $("#fc-skip").addEventListener("click", skip);
      $all("[data-rate]", zone).forEach(function (b) { b.addEventListener("click", function () { rate(b.getAttribute("data-rate")); }); });
      keyHandler = function (e) {
        if (e.key === " " || e.key === "Enter") { if ((e.target.tagName || "").toLowerCase() === "button") return; e.preventDefault(); flip(); }
        else if (flipped && e.key === "1") rate("revoir");
        else if (flipped && e.key === "2") rate("moyen");
        else if (flipped && e.key === "3") rate("maitrise");
        else if (e.key === "ArrowRight") skip();
      };
    }
    function flip() { flipped = !flipped; setFlipped($("#fc-zone"), flipped); }
    function skip() { index++; flipped = false; draw(); }
    function rate(level) {
      var c = queue[index];
      saveRating(c, level);
      counts[level]++;
      if (level === "revoir" && !requeued[c.id]) { requeued[c.id] = true; queue.push(c); }
      index++; flipped = false; draw();
      var fb = $('[data-f="flip"]'); if (fb) fb.focus({ preventScroll: true });
    }
    function drawEnd() {
      keyHandler = null;
      var st = fcStats(s, opt.theme);
      var total = counts.revoir + counts.moyen + counts.maitrise;
      var ratio = total ? counts.maitrise / total : 0;
      var msg = ratio >= .8 ? "Excellent travail. Ces notions sont solides : une révision rapide dans quelques jours suffira." :
        ratio >= .5 ? "Bonne session. Concentre la prochaine sur les cartes moyennes et à revoir." :
        "C'est en se trompant qu'on retient. Relance une session sur les cartes non maîtrisées tant que c'est frais.";
      $("#fc-zone").innerHTML =
        '<div class="result"><p class="eyebrow">Session terminée</p><div class="big">' + counts.maitrise + " / " + total + "</div><p>cartes jugées maîtrisées pendant cette session. " + msg + "</p>" +
        '<div class="result-split"><span class="chip chip-ok">' + counts.maitrise + ' maîtrisées</span><span class="chip chip-mid">' + counts.moyen + ' moyennes</span><span class="chip chip-bad">' + counts.revoir + " à revoir</span></div>" +
        "<p>Sur l'ensemble " + (opt.theme ? "du thème" : "de la matière") + " : <strong>" + st.maitrise + " / " + st.total + "</strong> cartes maîtrisées (" + st.pct + " %).</p>" +
        '<div class="btn-row"><button class="btn btn-primary" type="button" id="fc-again-weak">Revoir les non maîtrisées</button><button class="btn" type="button" id="fc-again">Recommencer</button><a class="btn" href="#' + s.id + '">Retour</a></div></div>';
      $("#fc-again").addEventListener("click", start);
      $("#fc-again-weak").addEventListener("click", function () { opt.mode = "nonmaitrisees"; $("#fc-mode").value = opt.mode; start(); });
    }
    start();
  }

  /* ------------------------------------------------------------------
     QUESTION DE COURS : rédaction puis correction détaillée
     ------------------------------------------------------------------ */
  function renderQuestion(s, qid) {
    var q = s.questions.filter(function (x) { return x.id === qid; })[0];
    if (!q) { go(s.id + "-questions"); return; }
    var order = qOrder[s.id] && qOrder[s.id].indexOf(qid) !== -1 ? qOrder[s.id] : s.questions.map(function (x) { return x.id; });
    var pos = order.indexOf(qid);
    var state = Store.data.q[qid] || {};
    var shown = false;

    app.innerHTML = crumbs([["Révision", ""], [s.nom, s.id + "-questions"], ["Question " + (pos + 1) + " / " + order.length]]) +
      '<article class="q-view">' +
        '<div class="btn-row"><span class="chip chip-accent">' + esc(themeName(s, q.theme)) + "</span>" + (state.done ? '<span class="chip chip-ok" id="q-done-chip">Révisée</span>' : '<span class="chip" id="q-done-chip">À faire</span>') + "</div>" +
        '<h1 class="q-prompt">' + esc(q.question) + "</h1>" +
        '<div class="answer-box"><label for="q-answer">Ta réponse</label>' +
          '<textarea id="q-answer" placeholder="Rédige ici ton introduction, ton plan et tes arguments. Ton brouillon est enregistré automatiquement sur cet appareil.">' + esc(state.draft || "") + "</textarea>" +
          '<div class="answer-meta"><span id="q-count"></span><span id="q-saved"></span></div></div>' +
        '<div class="flash-nav q-nav">' +
          '<button class="btn" type="button" id="q-prev" aria-label="Question précédente"' + (pos <= 0 ? " disabled" : "") + ">" + ico("left") + "<span>Précédente</span></button>" +
          '<button class="btn btn-sun" type="button" id="q-show">Voir la correction détaillée</button>' +
          '<button class="btn" type="button" id="q-next" aria-label="Question suivante"' + (pos >= order.length - 1 ? " disabled" : "") + "><span>Suivante</span>" + ico("right") + "</button>" +
        "</div>" +
        '<section class="correction" id="q-correction" hidden aria-live="polite"></section>' +
      "</article>";

    var ta = $("#q-answer"), saveTimer = null;
    function count() { var w = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; $("#q-count").textContent = plural(w, "mot", "mots"); }
    count();
    ta.addEventListener("input", function () {
      count();
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        var cur = Store.data.q[qid] || {};
        cur.draft = ta.value; cur.t = Date.now();
        Store.data.q[qid] = cur; Store.save();
        $("#q-saved").textContent = "Brouillon enregistré";
      }, 500);
    });
    function showCorrection() {
      shown = true;
      var cur = Store.data.q[qid] || {};
      // Ouvrir la correction marque la question comme révisée
      if (!cur.done) {
        cur.done = true; cur.t = Date.now(); Store.data.q[qid] = cur; Store.tick(); Store.save();
        var chip = $("#q-done-chip"); chip.className = "chip chip-ok"; chip.textContent = "Révisée";
      }
      var checked = cur.points || [];
      var pts = (q.pointsCles || []).map(function (p, i) {
        return '<li><label><input type="checkbox" data-pt="' + i + '"' + (checked.indexOf(i) !== -1 ? " checked" : "") + "><span>" + inline(p) + "</span></label></li>";
      }).join("");
      var sec = $("#q-correction");
      sec.innerHTML =
        '<div class="panel"><p class="eyebrow">Correction détaillée</p>' + rich(q.correction) + "</div>" +
        (pts ? '<div class="panel"><div class="carte-tete"><h3>Points clés attendus</h3><span class="chip chip-ok" id="q-score"></span></div><p class="carte-aide">Coche ceux que tu as bien développés dans ta réponse.</p><ul class="keypoints">' + pts + "</ul></div>" : "") +
        (q.notions && q.notions.length ? '<div class="panel"><p class="eyebrow">' + esc(s.labelNotions || "Notions clés") + '</p><div class="notions">' + q.notions.map(function (n) { return '<span class="chip chip-accent">' + inline(n) + "</span>"; }).join("") + "</div></div>" : "");
      sec.hidden = false;
      $("#q-show").textContent = "Masquer la correction";
      function score() {
        var on = $all("[data-pt]:checked", sec).map(function (x) { return +x.getAttribute("data-pt"); });
        var el = $("#q-score"); if (el) el.textContent = on.length + " / " + (q.pointsCles || []).length + " points clés";
        return on;
      }
      score();
      $all("[data-pt]", sec).forEach(function (cb) {
        cb.addEventListener("change", function () {
          var cur2 = Store.data.q[qid] || {}; cur2.points = score(); Store.data.q[qid] = cur2; Store.save();
        });
      });
    }
    $("#q-show").addEventListener("click", function () {
      if (shown && !$("#q-correction").hidden) { $("#q-correction").hidden = true; this.textContent = "Voir la correction détaillée"; return; }
      showCorrection();
      $("#q-correction").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("#q-prev").addEventListener("click", function () { if (pos > 0) go(s.id + "-questions-" + order[pos - 1]); });
    $("#q-next").addEventListener("click", function () { if (pos < order.length - 1) go(s.id + "-questions-" + order[pos + 1]); });
  }

  /* ------------------------------------------------------------------
     SESSION DE QCM (séries, série mixte, mes erreurs)
     ------------------------------------------------------------------ */
  var MIX_ID = "mixte", ERR_ID = "erreurs";
  function renderQcmSession(s, serieId, onlyIds) {
    var serie, isMix = serieId === MIX_ID, isErr = serieId === ERR_ID, special = isMix || isErr;
    if (isMix) serie = { id: MIX_ID, titre: "QCM aléatoire", questions: shuffle(allQcm(s)).slice(0, 10) };
    else if (isErr) serie = { id: ERR_ID, titre: "Mes erreurs", questions: allQcm(s).filter(function (q) { return Store.data.err[q.id]; }) };
    else {
      serie = s.qcm.filter(function (x) { return x.id === serieId; })[0];
      if (!serie) { go(s.id + "-qcm"); return; }
    }
    app.innerHTML = crumbs([["Révision", ""], [s.nom, s.id + "-qcm"], [serie.titre]]) +
      '<header class="page-tete"><p class="eyebrow">QCM · ' + esc(s.nom) + "</p><h1>" + esc(serie.titre) + "</h1></header>" +
      '<section class="carte" id="qcm-zone"></section>';
    if (!serie.questions.length) {
      $("#qcm-zone").innerHTML = '<div class="result"><p class="eyebrow">Rien à refaire</p><p>Tu n\'as aucune erreur en attente. Lance une série pour t\'entraîner.</p><div class="btn-row"><a class="btn btn-primary" href="#' + s.id + '-qcm">Choisir une série</a></div></div>';
      return;
    }
    var random = special || !!Store.data.prefs.qcmRandom;
    var qs = serie.questions.filter(function (q) { return !onlyIds || onlyIds.indexOf(q.id) !== -1; });
    if (random && !isMix) qs = shuffle(qs);
    function prepare(list) {
      return list.map(function (q) {
        var idx = q.choix.map(function (_, k) { return k; });
        if (random) idx = shuffle(idx);
        return { src: q, order: idx };
      });
    }
    qs = prepare(qs);
    var i = 0, score = 0, answered = false, mistakes = [];

    function draw() {
      if (i >= qs.length) return end();
      answered = false;
      var item = qs[i], q = item.src;
      $("#qcm-zone").innerHTML =
        '<div class="progress-line"><div class="bar"><span style="width:' + pct(i, qs.length) + '%"></span></div><span class="num">' + (i + 1) + " / " + qs.length + " · " + plural(score, "bonne", "bonnes") + "</span></div>" +
        '<h2 class="qcm-q">' + inline(q.question) + "</h2>" +
        '<div class="choices" role="group" aria-label="Propositions">' + item.order.map(function (orig, k) {
          return '<button type="button" class="choice" data-orig="' + orig + '"><span class="letter">' + "ABCD"[k] + "</span><span>" + inline(q.choix[orig]) + '</span><span class="mark"></span></button>';
        }).join("") + "</div>" +
        '<div id="qcm-explain" aria-live="polite"></div>' +
        '<div class="qcm-suite"><button class="btn btn-primary" type="button" id="qcm-next" hidden>' + (i === qs.length - 1 ? "Voir mon score" : "Question suivante") + ico("right") + "</button></div>";
      $all(".choice").forEach(function (b) { b.addEventListener("click", function () { answer(+b.getAttribute("data-orig")); }); });
      $("#qcm-next").addEventListener("click", function () { i++; draw(); });
      keyHandler = function (e) {
        var n = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
        if (!answered && n != null && n < item.order.length) answer(item.order[n]);
        else if (answered && e.key === "Enter" && (e.target.tagName || "").toLowerCase() !== "button") { e.preventDefault(); i++; draw(); }
      };
    }
    function answer(orig) {
      if (answered) return;
      answered = true;
      var q = qs[i].src, ok = orig === q.bonne;
      if (ok) { score++; delete Store.data.err[q.id]; }
      else { mistakes.push({ q: q, given: orig }); Store.data.err[q.id] = 1; }
      $all(".choice").forEach(function (b) {
        var o = +b.getAttribute("data-orig");
        b.disabled = true;
        if (o === q.bonne) { b.classList.add("is-right"); $(".mark", b).textContent = "Bonne réponse"; }
        else if (o === orig) { b.classList.add("is-wrong"); $(".mark", b).textContent = "Ta réponse"; }
      });
      $("#qcm-explain").innerHTML = '<div class="explain ' + (ok ? "good" : "bad") + '"><h3>' + (ok ? "Exact !" : "Pas tout à fait.") + "</h3>" + rich(q.explication) + "</div>";
      var nb = $("#qcm-next"); nb.hidden = false; nb.focus({ preventScroll: true });
      Store.tick(); Store.save();
    }
    function end() {
      keyHandler = null;
      var p = pct(score, qs.length);
      if (!special && !onlyIds) {
        var prev = Store.data.qcm[serie.id];
        Store.data.qcm[serie.id] = { best: Math.max(p, prev ? prev.best : 0), last: p, n: (prev ? prev.n : 0) + 1, t: Date.now() };
        Store.save();
      }
      var msg = p === 100 ? "Sans faute. C'est maîtrisé." : p >= 80 ? "Très bon niveau. Relis les explications des questions manquées." :
        p >= 50 ? "La base est là. Refais tes erreurs pour consolider les calculs." : "Reprends les flashcards du thème, puis retente : la progression vient vite.";
      var review = mistakes.map(function (m) {
        return '<div class="review-item"><div class="q">' + inline(m.q.question) + '</div><div class="a">Ta réponse : ' + inline(m.q.choix[m.given]) + "</div><div><strong>Bonne réponse :</strong> " + inline(m.q.choix[m.q.bonne]) + "</div>" + rich(m.q.explication) + "</div>";
      }).join("");
      $("#qcm-zone").innerHTML =
        '<div class="result"><p class="eyebrow">Score</p><div class="big">' + score + " / " + qs.length + "</div><p><strong>" + p + " %</strong>. " + msg + "</p>" +
        (!special && !onlyIds && Store.data.qcm[serie.id] ? "<p>Meilleur score sur cette série : <strong>" + Store.data.qcm[serie.id].best + " %</strong>.</p>" : "") +
        '<div class="btn-row">' + (mistakes.length ? '<button class="btn btn-primary" type="button" id="qcm-mistakes">' + ico("redo") + "Refaire mes erreurs (" + mistakes.length + ")</button>" : "") +
        '<button class="btn" type="button" id="qcm-again">' + (isMix ? "Nouveau tirage" : "Recommencer") + '</button><a class="btn" href="#' + s.id + '-qcm">Toutes les séries</a></div></div>';
      if (review) $("#qcm-zone").insertAdjacentHTML("afterend", '<div class="section-title qcm-review-t"><h2>À retravailler</h2></div><div class="review qcm-review">' + review + "</div>");
      $("#qcm-again").addEventListener("click", function () { clearReview(); renderQcmSession(s, serieId); window.scrollTo(0, 0); });
      var mb = $("#qcm-mistakes");
      if (mb) mb.addEventListener("click", function () {
        clearReview();
        if (special) { qs = prepare(mistakes.map(function (m) { return m.q; })); i = 0; score = 0; mistakes = []; onlyIds = qs.map(function (x) { return x.src.id; }); draw(); }
        else renderQcmSession(s, serie.id, mistakes.map(function (m) { return m.q.id; }));
        window.scrollTo(0, 0);
      });
    }
    function clearReview() { $all(".qcm-review, .qcm-review-t").forEach(function (n) { n.remove(); }); }
    draw();
  }

  /* ------------------------------------------------------------------
     PROGRESSION
     ------------------------------------------------------------------ */
  function resetFormat(s, f) {
    if (f === "flashcards") (s.flashcards || []).forEach(function (c) { delete Store.data.fc[c.id]; });
    if (f === "questions") (s.questions || []).forEach(function (q) { delete Store.data.q[q.id]; });
    if (f === "qcm") {
      (s.qcm || []).forEach(function (se) { delete Store.data.qcm[se.id]; });
      allQcm(s).forEach(function (q) { delete Store.data.err[q.id]; });
    }
    Store.save();
  }
  /* Ligne de statistiques de la matière choisie dans le filtre */
  function statsHTML(s) {
    var f = fcStats(s), q = qStats(s), st = streak();
    return '<div class="stats stats-home">' +
      '<div class="stat st-maitrise"><b>' + f.maitrise + "<small> / " + f.total + "</small></b><span>cartes maîtrisées</span></div>" +
      '<div class="stat st-jours"><b>' + st + "</b><span>" + (st > 1 ? "jours d'affilée" : "jour d'affilée") + "</span></div>" +
      '<div class="stat st-questions"><b>' + q.done + "<small> / " + q.total + "</small></b><span>questions de cours révisées</span></div>" +
      '<div class="stat st-revoir"><b>' + f.revoir + "</b><span>" + (f.revoir > 1 ? "cartes à revoir" : "carte à revoir") + "</span></div>" +
    "</div>";
  }
  /* Sauvegarde : export / import / remise à zéro (affiché sur la page Méthode) */
  function transferHTML() {
    return '<details class="sauvegarde"><summary>Sauvegarder ou réinitialiser ma progression</summary>' +
      '<div class="carte transfer" style="display:grid;gap:12px">' +
        '<p style="margin:0;color:var(--ink-2)">Ta progression est enregistrée dans ce navigateur. Copie ce code pour la garder ou la passer sur un autre appareil, puis colle-la là-bas et clique sur « Importer ».</p>' +
        '<label class="sr-only" for="tr-code">Code de progression</label><textarea id="tr-code" spellcheck="false"></textarea>' +
        '<div class="btn-row"><button class="btn btn-sm" type="button" id="tr-export">Copier ma progression</button><button class="btn btn-sm" type="button" id="tr-import">Importer</button><span class="grow"></span><button class="btn btn-sm btn-danger" type="button" data-reset-all>Tout réinitialiser</button></div>' +
      "</div></details>";
  }
  function bindReset(onDone) {
    $all("[data-reset-all]", app).forEach(function (b) {
      b.addEventListener("click", function () {
        confirmBox("Tout réinitialiser ?", "Toute la progression (cartes, questions, QCM, erreurs, brouillons) sera effacée de ce navigateur. Les contenus restent intacts.", "Tout effacer", function () {
          var theme = Store.data.prefs.theme, mat = Store.data.prefs.matiere;
          Store.data = Store.blank(); Store.data.prefs.theme = theme; Store.data.prefs.matiere = mat; Store.save();
          toast("Progression effacée"); onDone();
        });
      });
    });
  }
  function bindTransfer(onDone) {
    $("#tr-export").addEventListener("click", function () {
      var ta = $("#tr-code");
      ta.value = JSON.stringify(Store.data);
      ta.focus(); ta.select();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ta.value).then(function () { toast("Progression copiée"); }, function () { toast("Code sélectionné : copie-le avec Ctrl+C"); });
      } else toast("Code sélectionné : copie-le avec Ctrl+C");
    });
    $("#tr-import").addEventListener("click", function () {
      var raw = $("#tr-code").value.trim();
      if (!raw) { toast("Colle d'abord un code de progression"); return; }
      var d;
      try { d = JSON.parse(raw); } catch (e) { toast("Ce code n'est pas valide. Vérifie qu'il est complet."); return; }
      if (!d || typeof d !== "object" || !d.fc) { toast("Ce code ne ressemble pas à une progression exportée."); return; }
      confirmBox("Importer cette progression ?", "Elle remplacera la progression actuelle de ce navigateur.", "Importer", function () {
        Store.data = Store.normalize(d); Store.save(); toast("Progression importée"); onDone();
      });
    });
    bindReset(onDone);
  }

  /* ------------------------------------------------------------------
     Thème clair / sombre
     ------------------------------------------------------------------ */
  function applyTheme(t) {
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
    else document.documentElement.removeAttribute("data-theme");
    var b = $("#theme-btn");
    if (b) { b.setAttribute("aria-label", "Thème : " + (t === "light" ? "clair" : t === "dark" ? "sombre" : "automatique")); b.title = b.getAttribute("aria-label"); }
  }
  applyTheme(Store.data.prefs.theme);
  var tb = $("#theme-btn");
  if (tb) tb.addEventListener("click", function () {
    var cur = Store.data.prefs.theme;
    var next = !cur ? "dark" : cur === "dark" ? "light" : "";
    Store.data.prefs.theme = next; Store.save(); applyTheme(next);
    toast(next === "dark" ? "Thème sombre" : next === "light" ? "Thème clair" : "Thème automatique (système)");
  });

  if (!SUBJECTS.length) {
    app.innerHTML = '<div class="carte vide-panel"><p><strong>Aucun contenu trouvé.</strong></p><p>Vérifie que les fichiers du dossier <code>data/</code> sont bien chargés dans <code>index.html</code>.</p></div>';
  } else route();
})();

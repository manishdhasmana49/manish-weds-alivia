(function () {
  var A = window.App, W = A.W, el = A.el;
  var $ = function (id) { return document.getElementById(id); };
  var password = ""; // Kept in memory only, so closing or reloading the page locks it.
  var rows = [];
  var filters = { q: "" };

  var STAY = [["yes", "Yes"], ["no", "No"], ["other", "Other"]];
  function rsvpEvents() { return W.events.filter(function (e) { return e.rsvp !== false; }).map(function (e) { return e.title; }); }

  /* Every category the page can filter and chart. get() returns the values a row has for it. */
  var GROUPS = [
    { key: "side", label: "Side", options: function () { return [["groom", "Groom's side"], ["bride", "Bride's side"]]; }, get: function (r) { return [r.side]; } },
    { key: "attending", label: "Attending", options: function () { return [["yes", "Attending"], ["no", "Not coming"]]; }, get: function (r) { return [r.attending]; } },
    { key: "event", label: "Event", options: function () {
      var seen = {}, list = [], all = rsvpEvents();
      rows.forEach(function (r) { all = all.concat(r.events || []); }); // keeps events that were renamed or removed later
      all.forEach(function (t) { if (t && !seen[t]) { seen[t] = 1; list.push([t, t]); } });
      return list;
    }, get: function (r) { return r.events || []; } },
    { key: "accKolkata", label: "Stay in Kolkata", options: function () { return STAY; }, get: function (r) { return [r.accKolkata]; } },
    { key: "accDehradun", label: "Stay in Dehradun", options: function () { return STAY; }, get: function (r) { return [r.accDehradun]; } },
    { key: "food", label: "Food", options: function () {
      var seen = {}, list = [];
      W.rsvp.foodOptions.concat(rows.map(function (r) { return r.food; })).forEach(function (f) { if (f && !seen[f]) { seen[f] = 1; list.push([f, f]); } });
      return list;
    }, get: function (r) { return [r.food]; } },
  ];

  function when(iso) {
    var d = new Date(iso);
    return isNaN(d) ? "" : A.fmt(d, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true });
  }
  function word(v) { return v === "yes" ? "Yes" : v === "no" ? "No" : ""; }
  function stay(v, note) { return v === "other" ? "Other" + (note ? ": " + note : "") : word(v); }
  function row(label, value) {
    return value === "" || value == null ? null : el("div", {}, el("dt", { text: label }), el("dd", { text: String(value) }));
  }
  function guestsOf(list) { return list.reduce(function (n, r) { return n + (r.attending === "yes" ? Number(r.guests) || 0 : 0); }, 0); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  /* ---------- Filtering ---------- */

  function matches(r, skip) {
    var q = filters.q.trim().toLowerCase();
    if (q && String(r.name).toLowerCase().indexOf(q) < 0 && String(r.phone).indexOf(q.replace(/\D/g, "") || "\u0000") < 0) return false;
    return GROUPS.every(function (g) {
      var v = filters[g.key];
      return !v || g.key === skip || g.get(r).indexOf(v) >= 0;
    });
  }
  function active() { return !!filters.q.trim() || GROUPS.some(function (g) { return filters[g.key]; }); }

  function setFilter(key, value) {
    filters[key] = value;
    var sel = $("filter-" + key);
    if (sel) sel.value = value;
    render();
  }

  function buildSelects() {
    $("filterSelects").replaceChildren.apply($("filterSelects"), GROUPS.map(function (g) {
      var sel = el("select", { id: "filter-" + g.key, onchange: function () { setFilter(g.key, sel.value); } },
        el("option", { value: "", text: "All" }),
        g.options().map(function (o) { return el("option", { value: o[0], text: o[1] }); }));
      sel.value = filters[g.key] || "";
      if (sel.value !== (filters[g.key] || "")) filters[g.key] = ""; // the option disappeared after a refresh
      return el("div", { class: "field" }, el("label", { for: sel.id, text: g.label }), sel);
    }));
  }

  /* ---------- Rendering ---------- */

  function render() {
    var shown = rows.filter(function (r) { return matches(r); });
    var yes = shown.filter(function (r) { return r.attending === "yes"; });
    $("adminStats").replaceChildren.apply($("adminStats"), [["Responses", shown.length], ["Attending", yes.length], ["Total guests", guestsOf(shown)], ["Can't come", shown.length - yes.length]].map(function (s) {
      return el("div", {}, el("b", { text: String(s[1]) }), el("span", { text: s[0] }));
    }));
    $("filterCount").textContent = active() ? "Showing " + shown.length + " of " + plural(rows.length, "RSVP", "RSVPs") : plural(rows.length, "RSVP", "RSVPs");
    $("clearFilters").hidden = !active();
    renderCharts();
    renderList(shown);
  }

  /* Each chart counts the RSVPs that match every other filter, so you can see the alternatives.
     Clicking a bar filters by it; clicking it again clears that filter. */
  function renderCharts() {
    $("adminCharts").replaceChildren.apply($("adminCharts"), GROUPS.map(function (g) {
      var base = rows.filter(function (r) { return matches(r, g.key); });
      var data = g.options().map(function (o) {
        var hit = base.filter(function (r) { return g.get(r).indexOf(o[0]) >= 0; });
        return { value: o[0], label: o[1], count: hit.length, guests: guestsOf(hit) };
      });
      var max = Math.max.apply(null, data.map(function (d) { return d.count; }).concat(1));
      return el("section", { class: "admin-chart" },
        el("h3", { text: g.label }),
        el("ul", {}, data.map(function (d) {
          var on = filters[g.key] === d.value;
          return el("li", {}, el("button", {
            type: "button", class: "chart-row" + (on ? " on" : ""), "aria-pressed": String(on),
            onclick: function () { setFilter(g.key, on ? "" : d.value); },
          },
            el("span", { class: "chart-label", text: d.label }),
            el("span", { class: "chart-nums" }, d.guests ? el("b", { text: plural(d.guests, "guest", "guests") }) : null, el("span", { text: plural(d.count, "RSVP", "RSVPs") })),
            el("span", { class: "chart-bar" }, el("i", { style: "width:" + (d.count / max * 100).toFixed(1) + "%" }))));
        })));
    }));
  }

  function renderList(shown) {
    var list = $("adminList");
    var sorted = shown.slice().sort(function (a, b) { return String(b.updated).localeCompare(String(a.updated)); });
    if (!sorted.length) { list.replaceChildren(el("li", { class: "card soon", text: rows.length ? "No RSVPs match these filters." : "No RSVPs yet." })); return; }
    list.replaceChildren.apply(list, sorted.map(function (r) {
      return el("li", { class: "card admin-card" },
        el("div", { class: "admin-top" }, el("h2", { text: r.name }), el("span", { class: "pill " + (r.attending === "yes" ? "yes" : "no"), text: r.attending === "yes" ? "Attending" : "Not coming" })),
        el("a", { class: "admin-phone", href: "tel:+91" + r.phone, text: "+91 " + r.phone }),
        el("dl", {},
          row("Side", r.side === "groom" ? "Groom's side" : "Bride's side"),
          r.attending === "yes" ? row("Guests", r.guests) : null,
          row("Events", (r.events || []).join(", ")),
          row("Stay in Kolkata", stay(r.accKolkata, r.accKolkataNote)), row("Stay in Dehradun", stay(r.accDehradun, r.accDehradunNote)),
          row("Food", r.food), row("Message", r.message), row("Last updated", when(r.updated))),
        el("div", { class: "admin-card-actions" },
          el("button", { class: "btn small", type: "button", text: "Edit", onclick: function () { openForm(r); } }),
          el("button", { class: "btn small danger", type: "button", text: "Delete", onclick: function (ev) { remove(r, ev.currentTarget); } })));
    }));
  }

  /* ---------- Loading, adding, deleting ---------- */

  function say(text, good) {
    var s = $("dataStatus");
    s.textContent = text || "";
    s.className = "status" + (text ? (good ? " good" : " bad") : "");
  }
  function failed(err, where) {
    if (err.code === "bad_password" || err.code === "locked") { lock(); $("loginStatus").textContent = err.message; return; }
    where.textContent = err.code === "network" ? "Couldn't connect. Please try again." : err.message;
  }

  function load(btn) {
    btn.disabled = true;
    return A.api("admin_rsvps", { password: password }, 30000).then(function (res) {
      rows = res.rows || [];
      $("loginForm").hidden = true; $("adminData").hidden = false;
      buildSelects();
      render();
    }).catch(function (err) {
      failed(err, $("loginForm").hidden ? $("dataStatus") : $("loginStatus"));
      if ($("loginForm").hidden) $("dataStatus").className = "status bad";
    }).finally(function () { btn.disabled = false; });
  }

  function remove(r, btn) {
    if (!confirm("Delete the RSVP from " + r.name + " (+91 " + r.phone + ")? This cannot be undone.")) return;
    btn.disabled = true;
    say("");
    A.api("admin_delete", { password: password, phone: r.phone }, 30000).then(function () {
      rows = rows.filter(function (x) { return x.phone !== r.phone; });
      buildSelects(); render();
      say("Deleted the RSVP from " + r.name + ".", true);
    }).catch(function (err) {
      if (err.code === "not_found") { rows = rows.filter(function (x) { return x.phone !== r.phone; }); render(); }
      failed(err, $("dataStatus"));
      if (password) $("dataStatus").className = "status bad";
      btn.disabled = false;
    });
  }

  var form = $("addForm");
  function val(name) { var c = form.querySelector('[name="' + name + '"]:checked'); return c ? c.value : (form.elements[name] && form.elements[name].value) || ""; }

  var editing = null; // the RSVP being edited, or null when adding a new one

  function unique(list) { return list.filter(function (x, i) { return x && list.indexOf(x) === i; }); }
  function check(name, value) { var c = form.querySelector('[name="' + name + '"][value="' + CSS.escape(value || "") + '"]'); if (c) c.checked = true; }

  /* Opens the form empty to add an RSVP, or filled in with r's answers to edit it. */
  function openForm(r) {
    editing = r || null;
    form.reset();
    // Keep an event or food choice the guest picked even if it is no longer offered, so editing never drops it.
    $("aEvents").replaceChildren.apply($("aEvents"), unique(rsvpEvents().concat(r ? r.events || [] : [])).map(function (t) {
      return el("label", {}, el("input", { type: "checkbox", name: "events", value: t }), el("span", { text: t }));
    }));
    $("aFood").replaceChildren.apply($("aFood"), unique(W.rsvp.foodOptions.concat(r && r.food ? [r.food] : [])).map(function (f) {
      return el("label", {}, el("input", { type: "radio", name: "food", value: f }), el("span", { text: f }));
    }));
    $("addTitle").textContent = r ? "Edit " + r.name + "'s RSVP" : "Add an RSVP";
    $("addHint").textContent = r ? "The mobile number identifies this RSVP, so it can't be changed here. To change it, add a new RSVP and delete this one."
      : "If someone has already replied with this mobile number, their RSVP is replaced.";
    $("aPhone").readOnly = !!r;
    $("addSave").textContent = r ? "Save changes" : "Save RSVP";
    if (r) {
      $("aName").value = r.name; $("aPhone").value = r.phone;
      check("side", r.side); check("attending", r.attending);
      $("aGuests").value = r.guests || 1;
      (r.events || []).forEach(function (t) { check("events", t); });
      check("accKolkata", r.accKolkata); check("accDehradun", r.accDehradun);
      $("aAccKolkataNote").value = r.accKolkataNote || ""; $("aAccDehradunNote").value = r.accDehradunNote || "";
      check("food", r.food);
      $("aMessage").value = r.message || "";
    }
    $("aYes").hidden = !r || r.attending !== "yes";
    $("aAccKolkataNoteField").hidden = !r || r.accKolkata !== "other";
    $("aAccDehradunNoteField").hidden = !r || r.accDehradun !== "other";
    $("addStatus").textContent = "";
    form.hidden = false; $("addBtn").hidden = true;
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    $("aName").focus({ preventScroll: true });
  }
  function closeAdd() { form.hidden = true; $("addBtn").hidden = false; editing = null; }

  form.addEventListener("change", function (ev) {
    var n = ev.target.name;
    if (n === "attending") $("aYes").hidden = ev.target.value !== "yes";
    if (n === "accKolkata") $("aAccKolkataNoteField").hidden = ev.target.value !== "other";
    if (n === "accDehradun") $("aAccDehradunNoteField").hidden = ev.target.value !== "other";
  });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var status = $("addStatus");
    var digits = val("phone").replace(/\D/g, "");
    if (digits.length === 12 && digits.indexOf("91") === 0) digits = digits.slice(2);
    if (digits.length === 11 && digits.charAt(0) === "0") digits = digits.slice(1);
    var yes = val("attending") === "yes";
    var guests = parseInt(val("guests"), 10);
    var problem = !val("name").trim() ? "Please enter a name."
      : !/^[6-9]\d{9}$/.test(digits) ? "Please enter a valid 10-digit Indian mobile number."
      : !val("side") ? "Please choose a side."
      : !val("attending") ? "Please choose whether they are attending."
      : yes && !(guests >= 1 && guests <= 50) ? "Please enter the number of guests."
      : "";
    if (problem) { status.textContent = problem; return; }
    var existing = rows.filter(function (r) { return r.phone === digits; })[0];
    var wasEditing = !!editing;
    if (existing && !wasEditing && !confirm(existing.name + " has already replied with this number. Replace their RSVP?")) return;

    var payload = {
      password: password, name: val("name").trim(), phone: digits, side: val("side"), attending: val("attending"), guests: yes ? guests : 0,
      events: yes ? Array.from(form.querySelectorAll('[name="events"]:checked'), function (c) { return c.value; }) : [],
      accKolkata: yes ? val("accKolkata") : "", accDehradun: yes ? val("accDehradun") : "",
      accKolkataNote: yes && val("accKolkata") === "other" ? val("accKolkataNote").trim() : "",
      accDehradunNote: yes && val("accDehradun") === "other" ? val("accDehradunNote").trim() : "",
      food: yes ? val("food") : "", message: val("message").trim(),
    };
    status.textContent = "";
    $("addSave").disabled = true;
    A.api("admin_save", payload, 30000).then(function () {
      closeAdd();
      return load($("refreshBtn")).then(function () { say((wasEditing ? "Saved changes to" : existing ? "Replaced" : "Added") + " the RSVP from " + payload.name + ".", true); });
    }).catch(function (err) { failed(err, status); }).finally(function () { $("addSave").disabled = false; });
  });

  /* ---------- CSV of what is on screen ---------- */

  function csvCell(v) {
    var t = String(v == null ? "" : v);
    if (/^[=+\-@\t\r]/.test(t)) t = "'" + t;
    return /[",\r\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
  }
  function downloadCsv() {
    var cols = [["Name", "name"], ["Phone", "phone"], ["Side", "side"], ["Attending", "attending"], ["Guests", "guests"], ["Events", "events"],
      ["Stay Kolkata", "accKolkata"], ["Stay Kolkata Note", "accKolkataNote"], ["Stay Dehradun", "accDehradun"], ["Stay Dehradun Note", "accDehradunNote"],
      ["Food", "food"], ["Message", "message"], ["Last Updated", "updated"]];
    var lines = [cols.map(function (c) { return csvCell(c[0]); }).join(",")];
    rows.filter(function (r) { return matches(r); }).forEach(function (r) {
      lines.push(cols.map(function (c) { return csvCell(c[1] === "events" ? (r.events || []).join("; ") : r[c[1]]); }).join(","));
    });
    var url = URL.createObjectURL(new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" }));
    var a = el("a", { href: url, download: "rsvps" + (active() ? "-filtered" : "") + ".csv" });
    document.body.append(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* ---------- Lock ---------- */

  function lock() {
    password = ""; rows = []; filters = { q: "" };
    $("fSearch").value = "";
    ["adminList", "adminStats", "adminCharts", "filterSelects"].forEach(function (id) { $(id).replaceChildren(); });
    closeAdd(); say("");
    $("adminData").hidden = true; $("loginForm").hidden = false;
    $("adminPassword").value = ""; $("adminPassword").focus();
  }

  $("loginForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    password = $("adminPassword").value;
    $("adminPassword").value = "";
    $("loginStatus").textContent = "";
    if (password) load($("loginBtn"));
  });
  $("refreshBtn").addEventListener("click", function () { say(""); load($("refreshBtn")); });
  $("lockBtn").addEventListener("click", function () { $("loginStatus").textContent = ""; lock(); });
  $("addBtn").addEventListener("click", function () { openForm(null); });
  $("addCancel").addEventListener("click", closeAdd);
  $("csvBtn").addEventListener("click", downloadCsv);
  $("fSearch").addEventListener("input", function () { filters.q = $("fSearch").value; render(); });
  $("clearFilters").addEventListener("click", function () {
    filters = { q: "" }; $("fSearch").value = "";
    GROUPS.forEach(function (g) { $("filter-" + g.key).value = ""; });
    render();
  });
})();

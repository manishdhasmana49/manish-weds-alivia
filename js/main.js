(function () {
  var A = window.App, W = A.W, el = A.el, icon = A.icon, isSet = A.isSet;
  var $ = function (id) { return document.getElementById(id); };
  var urlSide = new URLSearchParams(location.search).get("side");
  var fixedSide = urlSide === "groom" || urlSide === "bride" ? urlSide : null;
  var side = fixedSide || "all";

  function forSide(e) { return side === "all" || e.sides.indexOf(side) >= 0; }

  /* ---------- Hero ---------- */
  function renderHero() {
    $("greetHi").textContent = W.hero.greetingHindi;
    $("greetBn").textContent = W.hero.greetingBengali;
    $("groomName").textContent = W.couple.groom.name;
    $("brideName").textContent = W.couple.bride.name;
    [["wedding", "wed"], ["reception", "rec"]].forEach(function (pair) {
      var e = W.events.filter(function (x) { return x.id === pair[0]; })[0];
      if (!e) return;
      var d = new Date(e.date + "T12:00:00+05:30");
      $(pair[1] + "Date").replaceChildren(A.fmt(d, { day: "2-digit" }), el("i", { text: "/" }), A.fmt(d, { month: "2-digit" }), el("i", { text: "/" }), A.fmt(d, { year: "numeric" }));
      $(pair[1] + "Place").textContent = A.venueOf(e).name;
    });
    if (W.hero.photo && isSet(W.hero.photo.src)) {
      var hp = $("heroPhoto"), phone = window.matchMedia("(max-width: 700px)").matches;
      hp.alt = W.hero.photo.alt || "";
      hp.hidden = false;
      hp.src = phone && W.hero.photo.mobile ? W.hero.photo.mobile : W.hero.photo.src;
      $("home").style.setProperty("--hero-img", 'url("' + hp.src + '")'); // blurred backdrop under the text on phones
    } else {
      $("home").classList.remove("has-photo");
    }
    if (isSet(W.hero.hashtag)) { $("hashtag").textContent = W.hero.hashtag; $("hashtag").hidden = false; }
    $("footerText").textContent = W.site.footer;
    $("photoLimit").textContent = W.photos.limitPerGuest;

    var target = new Date(W.hero.countdownTo).getTime();
    var cells = {};
    document.querySelectorAll("#countdown b").forEach(function (b) { cells[b.dataset.u] = b; });
    function tick() {
      var left = Math.max(0, Math.floor((target - Date.now()) / 1000));
      cells.d.textContent = Math.floor(left / 86400);
      cells.h.textContent = String(Math.floor(left / 3600) % 24).padStart(2, "0");
      cells.m.textContent = String(Math.floor(left / 60) % 60).padStart(2, "0");
      cells.s.textContent = String(left % 60).padStart(2, "0");
      if (!left) clearInterval(timer);
    }
    var timer = setInterval(tick, 1000);
    tick();
  }

  // Each part of the story is a paragraph followed by its photos.
  function renderStory() {
    var parts = (W.story.sections || []).map(function (s) {
      return {
        text: isSet(s.text) ? s.text : "",
        photos: (s.photos || []).filter(function (p) { return isSet(p.src); }),
        layout: s.layout === "circles" ? "circles" : "arches",
      };
    }).filter(function (s) { return s.text || s.photos.length; });
    var link = document.querySelector('[data-nav="story"]');
    if (!parts.length) { link.hidden = true; return; }
    $("story").hidden = false;
    parts.forEach(function (s) {
      if (s.text) $("storyBody").append(el("div", { class: "prose" }, el("p", { text: s.text })));
      if (s.photos.length) $("storyBody").append(el("div", { class: "story-photos " + s.layout }, s.photos.map(function (p) { return figure(p); })));
    });
  }

  function figure(p) {
    return el("figure", { class: "frame" },
      el("img", { src: p.src, alt: p.alt || "", loading: "lazy", decoding: "async", width: 800, height: 1000, style: p.position ? "object-position:" + p.position : null }),
      isSet(p.caption) && el("figcaption", { text: p.caption }));
  }

  function renderGallery() {
    var photos = (W.gallery || []).filter(function (p) { return isSet(p.src); });
    if (W.showGallery === false || !photos.length) return;
    $("gallery").hidden = false;
    var box = $("galleryGrid"), track = box.firstElementChild, wrapper = box.parentNode;
    // Two identical sets side by side: when the first has scrolled fully out, jump back by its width.
    [false, true].forEach(function (copy) {
      photos.forEach(function (p) {
        var f = figure(p);
        f.querySelector("img").loading = "eager";
        if (copy) f.setAttribute("aria-hidden", "true");
        track.append(f);
      });
    });
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var PX_PER_SEC = 32, x = 0, speed = calm ? 0 : 1, target = speed, glide = 0;
    var last = 0, raf = 0, half = 0, resume, drag = null;
    function measure() { half = track.scrollWidth / 2; }
    function wrap() { if (half) { while (x <= -half) x += half; while (x > 0) x -= half; } }
    function render() { wrap(); track.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0)"; }
    function step(t) {
      var dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
      last = t;
      speed += (target - speed) * Math.min(1, dt * 2.5); // ease in and out of pauses
      if (!drag) {
        x -= speed * PX_PER_SEC * dt;
        var g = glide * Math.min(1, dt * 5); // arrows and flings settle with an ease-out
        x += g; glide -= g;
        if (Math.abs(glide) < 0.1) glide = 0;
      }
      render();
      raf = requestAnimationFrame(step);
    }
    function play() { if (!raf) { last = 0; raf = requestAnimationFrame(step); } }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    function hold() { clearTimeout(resume); target = 0; }
    function release(delay) { if (calm) return; clearTimeout(resume); resume = setTimeout(function () { target = 1; }, delay); }
    function card() { var f = track.firstElementChild; return f.offsetWidth + parseFloat(getComputedStyle(f).marginRight); }

    // Arrows move one photo at a time.
    wrapper.querySelector(".prev").addEventListener("click", function () { hold(); glide += card(); });
    wrapper.querySelector(".next").addEventListener("click", function () { hold(); glide -= card(); });

    // Drag with a finger or the mouse; a quick flick carries on and settles.
    track.querySelectorAll("img").forEach(function (img) { img.draggable = false; });
    box.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      hold(); glide = 0;
      drag = { id: e.pointerId, x: e.clientX, t: e.timeStamp, v: 0, moved: false };
    });
    box.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x, dt = Math.max(1, e.timeStamp - drag.t);
      if (!drag.moved && Math.abs(dx) > 4) { drag.moved = true; box.setPointerCapture(e.pointerId); box.classList.add("dragging"); }
      if (!drag.moved) return;
      x += dx; drag.v = drag.v * 0.6 + (dx / dt) * 0.4;
      drag.x = e.clientX; drag.t = e.timeStamp;
    });
    function endDrag(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.moved) glide = drag.v * 220;
      drag = null; box.classList.remove("dragging");
      release(e.pointerType === "mouse" && box.matches(":hover") ? 1e9 : 1500);
    }
    box.addEventListener("pointerup", endDrag);
    box.addEventListener("pointercancel", endDrag);

    // Two-finger sideways scroll on a trackpad.
    box.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); hold(); glide = 0; x -= e.deltaX;
    }, { passive: false });

    measure();
    window.addEventListener("resize", measure);
    wrapper.addEventListener("mouseenter", hold);
    wrapper.addEventListener("mouseleave", function () { release(0); });
    new IntersectionObserver(function (es) { es[0].isIntersecting ? (measure(), play()) : stop(); }).observe(box);
  }

  function flower(name, cls, w, h) {
    return el("img", { src: "images/flowers/" + name + ".png", alt: "", class: cls, width: w, height: h });
  }

  function renderHeadings() {
    document.querySelectorAll("[data-head]").forEach(function (box) {
      var h = W.headings[box.dataset.head];
      if (box.closest("section").hidden) return;
      box.replaceChildren(flower("shiuli", "band-mark", 62, 62));
      if (isSet(h.label)) box.append(el("p", { class: "eyebrow", text: h.label }));
      box.append(el("h2", {}, h.title, " ", el("em", { text: h.italic })));
      if (h.intro) box.append(el("p", { class: "head-intro", text: h.intro }));
    });
  }

  /* ---------- Calendar ---------- */
  function stamp(d) { return d.toISOString().replace(/[-:]|\.\d{3}/g, ""); }
  function dayStamp(dateStr, add) {
    var d = new Date(dateStr + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + (add || 0));
    return d.toISOString().slice(0, 10).replace(/-/g, "");
  }
  function calTimes(e) {
    if (!A.hasTime(e)) return { allDay: true, start: dayStamp(e.date), end: dayStamp(e.date, 1) };
    var s = A.eventStart(e);
    return { allDay: false, start: stamp(s), end: stamp(new Date(s.getTime() + (e.durationHours || 2) * 3600000)) };
  }
  function calTitle(e) { return e.title + " · " + W.couple.groom.name + " & " + W.couple.bride.name; }
  function googleCal(e) {
    var t = calTimes(e), v = A.venueOf(e);
    return "https://calendar.google.com/calendar/render?" + new URLSearchParams({
      action: "TEMPLATE", text: calTitle(e), dates: t.start + "/" + t.end, location: v.name,
      ctz: "Asia/Kolkata", details: A.hasTime(e) ? "" : "Exact time to be announced on the wedding website.",
    });
  }
  /* ---------- Events: an agenda per venue, grouped by day, with one shared map ---------- */
  function shortTime(e) {
    if (!A.hasTime(e)) return "Time TBA";
    return A.fmt(A.eventStart(e), { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase();
  }

  function agendaRow(e) {
    var dress = e.dressCode === "" ? "" : isSet(e.dressCode) ? e.dressCode : "Dress code to be shared";
    var main = e.rsvp !== false;
    return el("tr", { class: main ? "" : "minor" },
      el("th", { scope: "row", class: "t" }, shortTime(e), e.onwards && el("span", { class: "onw", text: "onwards" })),
      el("td", {},
        el("h4", { text: e.title }),
        isSet(e.place) && el("p", { class: "ev-line" }, icon("i-pin"), el("span", { text: e.place })),
        isSet(e.note) && el("p", { class: "ev-note", text: e.note }),
        dress && el("p", { class: "ev-line dress" }, icon("i-shirt"),
          el("span", {}, el("b", { text: "Dress code: " }), dress,
            e.swatches && el("span", { class: "swatches", "aria-hidden": "true" }, e.swatches.map(function (c) { return el("i", { style: "background:" + c }); })))),
        main && el("a", { class: "cal-link", href: googleCal(e), target: "_blank", rel: "noopener", "aria-label": "Add " + e.title + " to Google Calendar" }, icon("i-cal"), "Add to calendar")));
  }

  function renderEvents() {
    var groups = [], byVenue = {};
    W.events.filter(forSide).forEach(function (e) {
      var k = e.venue || "_none";
      if (!byVenue[k]) { byVenue[k] = { key: k, days: [], byDay: {} }; groups.push(byVenue[k]); }
      var g = byVenue[k];
      if (!g.byDay[e.date]) { g.byDay[e.date] = []; g.days.push(e.date); }
      g.byDay[e.date].push(e);
    });
    var list = $("eventList");
    list.replaceChildren.apply(list, groups.map(function (g) {
      var place = W.venues[g.key], first = g.byDay[g.days[0]][0], v = A.venueOf(first);
      var city = place ? place.city : first.venueHint || "";
      var hang = place && place.motif === "buransh";
      return el("article", { class: "venue-block" + (hang ? " has-buransh" : "") },
        hang && flower("buransh", "hang", 560, 356),
        el("header", { class: "venue-head" },
          isSet(city) && el("p", { class: "venue-city", text: city }),
          el("h3", {}, el("span", { class: "pin", "aria-hidden": "true", text: "📍" }), place ? place.name : v.name || "Venue to be announced"),
          place && isSet(place.address) && el("p", { class: "venue-addr", text: place.address })),
        el("div", { class: "venue-grid" },
          el("div", { class: "days" }, g.days.map(function (date) {
            var d = new Date(date + "T12:00:00+05:30");
            return el("table", { class: "day" },
              el("caption", {},
                el("span", { class: "day-num", text: A.fmt(d, { day: "numeric" }) }),
                el("span", { class: "day-mon", text: A.fmt(d, { month: "short" }) }),
                el("span", { class: "day-name", text: A.fmt(d, { weekday: "long" }) })),
              el("thead", { class: "vh" }, el("tr", {}, el("th", { scope: "col", text: "Time" }), el("th", { scope: "col", text: "Event" }))),
              el("tbody", {}, g.byDay[date].map(agendaRow)));
          })),
          place && el("div", { class: "venue-map" },
            isSet(place.embedUrl)
              ? el("iframe", { class: "map", src: place.embedUrl, title: "Map of " + place.name, loading: "lazy", referrerpolicy: "no-referrer-when-downgrade", allowfullscreen: true })
              : el("div", { class: "map map-soon", text: "Map coming soon" }),
            isSet(place.mapUrl) && el("a", { class: "btn small", href: place.mapUrl, target: "_blank", rel: "noopener" }, icon("i-pin"), "Open in Google Maps"))));
    }));
  }

  function renderTravel() {
    var t = W.travel, cards = [];
    var hotels = (t.hotels || []).filter(function (h) { return isSet(h.name) && (side === "all" || !h.sides || h.sides.indexOf(side) >= 0); });
    hotels.forEach(function (h) {
      cards.push(el("article", { class: "card hotel" },
        isSet(h.embedUrl) && el("div", { class: "hotel-map" },
          el("iframe", { src: h.embedUrl, title: "Map of " + h.name, loading: "lazy", tabindex: "-1", referrerpolicy: "no-referrer-when-downgrade" })),
        el("div", {}, el("h3", { text: h.name }),
        isSet(h.city) && el("p", { text: h.city }), isSet(h.address) && el("p", { text: h.address }), isSet(h.note) && el("p", { text: h.note }),
        el("div", { class: "actions" },
          isSet(h.phone) && el("a", { class: "btn small", href: "tel:+" + h.phone.replace(/\D/g, "") }, "Call hotel"),
          isSet(h.mapUrl) && el("a", { class: "btn small", href: h.mapUrl, target: "_blank", rel: "noopener" }, icon("i-pin"), "Open in Google Maps")))));
    });
    if (!hotels.length) {
      cards.push(el("p", { class: "card stay-soon soon", text: "Hotel details will be shared soon. Tell us in your RSVP if you need accommodation." }));
    }
    var list = $("travelList");
    list.classList.toggle("pair", cards.length > 1);
    list.replaceChildren.apply(list, cards);
  }

  // "919876543210" reads as "+91 98765 43210"
  function showPhone(phone) {
    return "+" + phone.replace(/\D/g, "").replace(/^91(\d{5})(\d{5})$/, "91 $1 $2");
  }

  function renderContacts() {
    var groups = [["groom", "Groom's side"], ["bride", "Bride's side"]].filter(function (g) { return side === "all" || side === g[0]; });
    var list = $("contactList");
    list.classList.toggle("pair", groups.length > 1);
    list.replaceChildren.apply(list, groups.map(function (g) {
      var people = (W.contacts[g[0]] || []).filter(function (c) { return isSet(c.name) && isSet(c.phone); });
      return el("article", { class: "card" }, el("h3", { text: g[1] }),
        people.length ? people.map(function (c) {
          return el("div", { class: "contact" },
            el("p", {}, el("strong", { text: c.name }), isSet(c.role) ? " · " + c.role : ""),
            el("a", { class: "tel", href: "tel:+" + c.phone.replace(/\D/g, "") }, showPhone(c.phone)));
        }) : el("p", { class: "soon", text: "Contact details coming soon." }));
    }));
  }

  function renderPlaces() {
    W.places.forEach(function (group) {
      $("placeList").append(el("article", { class: "places" }, el("h3", { text: group.city }),
        el("ul", {}, group.items.map(function (p) {
          var label = p.label || p.name;
          return el("li", {}, el("div", {}, el("strong", { text: label }), el("p", { text: p.note })),
            el("a", { class: "place-link", href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.name), target: "_blank", rel: "noopener", "aria-label": "Open " + label + " in Google Maps" }, icon("i-pin"), "Map"));
        }))));
    });
  }

  function renderFaq() {
    W.faq.forEach(function (f) {
      $("faqList").append(el("details", {}, el("summary", { text: f.q }),
        el("div", { class: "faq-a" },
          el("p", { text: f.a }),
          f.link && el("p", { class: "faq-link" },
            el("a", { href: f.link.url, target: "_blank", rel: "noopener" }, f.link.label, icon("i-arrow")),
            isSet(f.link.note) && el("span", { text: f.link.note })))));
    });
  }

  /* ---------- RSVP ---------- */
  var form = $("rsvpForm");
  function val(name) { var f = form.elements[name]; return f ? f.value : ""; }
  function rsvpSide() { return fixedSide || val("side"); }
  function setErr(id, inputId, msg) {
    $(id).textContent = msg || "";
    if (inputId) { if (msg) $(inputId).setAttribute("aria-invalid", "true"); else $(inputId).removeAttribute("aria-invalid"); }
    return !msg;
  }
  function normPhone(v) {
    var d = v.replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    if (d.length === 11 && d[0] === "0") d = d.slice(1);
    return /^[6-9]\d{9}$/.test(d) ? d : "";
  }

  function renderRsvpEvents() {
    var s = rsvpSide();
    var keep = {};
    form.querySelectorAll('[name="events"]:checked').forEach(function (c) { keep[c.value] = true; });
    var evs = W.events.filter(function (e) { return e.rsvp !== false && (!s || e.sides.indexOf(s) >= 0); });
    var box = $("rsvpEvents");
    box.replaceChildren.apply(box, evs.map(function (e) {
      return el("label", {}, el("input", { type: "checkbox", name: "events", value: e.title, checked: !!keep[e.title] }),
        el("span", { text: e.title + " · " + A.fmt(new Date(e.date + "T12:00:00+05:30"), { day: "numeric", month: "short" }) }));
    }));
  }

  function validate() {
    var ok = setErr("fName-err", "fName", val("name").trim() ? "" : "Please enter your full name.");
    ok = setErr("fPhone-err", "fPhone", normPhone(val("phone")) ? "" : "Please enter a valid 10-digit Indian mobile number.") && ok;
    ok = setErr("side-err", null, rsvpSide() ? "" : "Please choose a side.") && ok;
    ok = setErr("attending-err", null, val("attending") ? "" : "Please tell us if you can attend.") && ok;
    if (val("attending") === "yes") {
      var g = Number(val("guests"));
      ok = setErr("fGuests-err", "fGuests", Number.isInteger(g) && g >= 1 && g <= W.rsvp.maxGuests ? "" : "Please enter between 1 and " + W.rsvp.maxGuests + " guests.") && ok;
      ok = setErr("events-err", null, form.querySelector('[name="events"]:checked') ? "" : "Please choose at least one event.") && ok;
      // Kolkata stay is always asked; Dehradun only when the guest is coming to the reception there.
      var rec = W.events.filter(function (e) { return e.id === "reception"; })[0];
      var toReception = !!rec && Array.prototype.some.call(form.querySelectorAll('[name="events"]:checked'), function (c) { return c.value === rec.title; });
      ok = setErr("accKolkata-err", null, val("accKolkata") ? "" : "Please tell us if you need accommodation in Kolkata.") && ok;
      ok = setErr("accDehradun-err", null, !toReception || val("accDehradun") ? "" : "You're coming to the reception, so please tell us if you need accommodation in Dehradun.") && ok;
      ["Kolkata", "Dehradun"].forEach(function (c) {
        ok = setErr("fAcc" + c + "Note-err", "fAcc" + c + "Note", val("acc" + c) === "other" && !val("acc" + c + "Note").trim() ? "Please tell us what you need." : "") && ok;
      });
    }
    return ok;
  }

  function setupRsvp() {
    var closes = W.rsvp.closesAt;
    if (isSet(closes) && Date.now() > new Date(closes).getTime()) {
      form.hidden = true; $("rsvpLead").hidden = true; $("rsvpClosed").hidden = false; return;
    }
    if (isSet(closes)) $("rsvpLead").textContent = "Please reply by " + A.fmt(new Date(closes), { day: "numeric", month: "long", year: "numeric" }) + ".";
    $("fGuests").max = W.rsvp.maxGuests;
    W.rsvp.foodOptions.forEach(function (f) {
      $("foodChoices").append(el("label", {}, el("input", { type: "radio", name: "food", value: f }), el("span", { text: f })));
    });
    if (fixedSide) { $("sideField").hidden = true; }
    renderRsvpEvents();

    form.addEventListener("change", function (ev) {
      if (ev.target.name === "side") renderRsvpEvents();
      if (ev.target.name === "attending") $("yesFields").hidden = ev.target.value !== "yes";
      if (ev.target.name === "accKolkata" || ev.target.name === "accDehradun") {
        $(ev.target.name + "NoteField").hidden = ev.target.value !== "other";
        $(ev.target.name + "-err").textContent = ""; // answered, so the "please tell us" message can go
      }
    });
    $("rsvpEdit").addEventListener("click", function () { $("rsvpDone").hidden = true; form.hidden = false; $("fName").focus(); });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var status = $("rsvpStatus");
      status.textContent = ""; status.className = "status";
      if (!validate()) {
        var bad = form.querySelector('[aria-invalid="true"]');
        status.textContent = "Please fill in the required details."; status.classList.add("bad");
        if (bad) bad.focus();
        return;
      }
      var yes = val("attending") === "yes";
      var payload = {
        name: val("name").trim(), phone: normPhone(val("phone")), side: rsvpSide(), attending: val("attending"),
        guests: yes ? Number(val("guests")) : 0,
        events: yes ? Array.from(form.querySelectorAll('[name="events"]:checked'), function (c) { return c.value; }) : [],
        accKolkata: yes ? val("accKolkata") : "", accDehradun: yes ? val("accDehradun") : "",
        accKolkataNote: yes && val("accKolkata") === "other" ? val("accKolkataNote").trim() : "",
        accDehradunNote: yes && val("accDehradun") === "other" ? val("accDehradunNote").trim() : "",
        food: yes ? val("food") : "", message: val("message").trim(),
      };
      var btn = $("rsvpSubmit");
      btn.disabled = true; btn.textContent = "Sending…";
      sendRsvp(payload, 0).then(function (res) {
        $("doneTitle").textContent = yes ? "Thank you, " + payload.name + "!" : "Thank you for letting us know, " + payload.name + ".";
        $("doneText").textContent = (res.updated ? "Your RSVP has been updated. " : "Your RSVP has been received. ") + (yes ? "We can't wait to celebrate with you." : "You will be in our thoughts on the day.");
        form.hidden = true; $("rsvpDone").hidden = false; $("rsvpDone").focus();
      }).catch(function (err) {
        status.textContent = err.code === "network" ? "We couldn't reach the server. Your answers are still here, so please try again." : err.message;
        status.classList.add("bad");
      }).finally(function () { btn.disabled = false; btn.textContent = "Send RSVP"; });
    });
  }

  function sendRsvp(payload, attempt) {
    return A.api("rsvp", payload, 30000).catch(function (err) {
      if (!err.retryable || attempt >= 2) throw err;
      return new Promise(function (r) { setTimeout(r, 1500 * (attempt + 1)); }).then(function () { return sendRsvp(payload, attempt + 1); });
    });
  }

  /* ---------- Side and navigation ---------- */
  function applySide(next) {
    side = next;
    document.querySelectorAll("#sideToggle button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.side === side)); });
    renderEvents(); renderTravel(); renderContacts();
  }

  function setupNav() {
    var links = Array.from(document.querySelectorAll(".nav a"));
    var header = $("siteHeader"), menu = $("menuBtn");
    function setMenu(open) {
      header.classList.toggle("open", open);
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    var toTop = $("toTop"), footer = document.querySelector(".footer");
    function onScroll() {
      header.classList.toggle("solid", window.scrollY > 40);
      var far = window.scrollY > window.innerHeight * 1.5;
      var nearFooter = footer.getBoundingClientRect().top < window.innerHeight - 40;
      toTop.classList.toggle("show", far && !nearFooter);
    }
    toTop.addEventListener("click", function () {
      var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
      $("brand").focus({ preventScroll: true });
    });
    menu.addEventListener("click", function () { setMenu(!header.classList.contains("open")); });
    links.forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") setMenu(false); });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("on", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) {
      var href = a.getAttribute("href");
      var t = href.charAt(0) === "#" && document.querySelector(href);
      if (t) io.observe(t);
    });
  }

  renderHero(); renderStory(); renderGallery(); renderHeadings(); renderPlaces(); renderFaq();
  if (!fixedSide && W.events.some(function (e) { return e.sides.length < 2; })) {
    $("sideToggle").hidden = false;
    $("sideToggle").addEventListener("click", function (ev) { var b = ev.target.closest("button"); if (b) applySide(b.dataset.side); });
  }
  applySide(side);
  setupRsvp();
  setupNav();
})();

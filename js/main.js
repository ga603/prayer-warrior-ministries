/* =====================================================================
   Prayer Warriors Network Ministries — Site Script
   No dependencies. Each feature only runs if its markup is on the page.
   ===================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
   * SITE SETTINGS — edit these in one place.
   * ------------------------------------------------------------------ */
  var SITE = {
    // WhatsApp number that receives prayer requests & messages (international format, digits only)
    whatsapp: "254742644651",
    // Google Meet room used for the Wed / Thu / Sat / Sun services
    meetLink: "https://meet.google.com/dbb-rbeb-bnn",
    // WhatsApp group used for the Daily Word Fellowship
    whatsappGroup: "https://chat.whatsapp.com/D0e29r6oeySF7ezLKfpIuE?mode=gi_t",
    // Email that receives requests when the visitor chooses "Email"
    email: "denisariita123@gmail.com",
    // OPTIONAL: a form backend URL (e.g. https://formspree.io/f/xxxxxxx).
    // When set, forms are submitted directly to it instead of opening WhatsApp / email.
    formEndpoint: "",
    // Meetings are held in East Africa Time (UTC+3)
    utcOffsetHours: 3
  };

  /* Weekly gatherings (all at 9:00 PM EAT). day: 0 = Sunday … 6 = Saturday */
  var GATHERING_HOUR = 21;
  var WEEKLY = {
    0: { title: "Prayer Meeting", where: "Google Meet" },
    3: { title: "Holy Ghost Fellowship", where: "Google Meet" },
    4: { title: "Prayer Meeting", where: "Google Meet" },
    6: { title: "Testimonial & Counseling", where: "Google Meet" }
  };
  var DAILY = { title: "Daily Word Fellowship", where: "WhatsApp" };

  /* Daily verses — King James Version (public domain). One per day, rotating. */
  var VERSES = [
    ["Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.", "Philippians 4:6"],
    ["Rejoice evermore. Pray without ceasing. In every thing give thanks: for this is the will of God in Christ Jesus concerning you.", "1 Thessalonians 5:16–18"],
    ["Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.", "Jeremiah 33:3"],
    ["Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you.", "Matthew 7:7"],
    ["Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.", "James 5:16"],
    ["But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.", "Isaiah 40:31"],
    ["God is our refuge and strength, a very present help in trouble.", "Psalm 46:1"],
    ["Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.", "Joshua 1:9"],
    ["Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.", "Proverbs 3:5–6"],
    ["And we know that all things work together for good to them that love God, to them who are the called according to his purpose.", "Romans 8:28"],
    ["For where two or three are gathered together in my name, there am I in the midst of them.", "Matthew 18:20"],
    ["If my people, which are called by my name, shall humble themselves, and pray, and seek my face, and turn from their wicked ways; then will I hear from heaven, and will forgive their sin, and will heal their land.", "2 Chronicles 7:14"],
    ["Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.", "Isaiah 41:10"],
    ["Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.", "John 14:27"],
    ["He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty.", "Psalm 91:1"],
    ["Praying always with all prayer and supplication in the Spirit, and watching thereunto with all perseverance and supplication for all saints.", "Ephesians 6:18"],
    ["Therefore I say unto you, What things soever ye desire, when ye pray, believe that ye receive them, and ye shall have them.", "Mark 11:24"],
    ["It is of the LORD's mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.", "Lamentations 3:22–23"],
    ["Rejoicing in hope; patient in tribulation; continuing instant in prayer.", "Romans 12:12"],
    ["The LORD is nigh unto all them that call upon him, to all that call upon him in truth.", "Psalm 145:18"],
    ["And this is the confidence that we have in him, that, if we ask any thing according to his will, he heareth us.", "1 John 5:14"],
    ["Let us therefore come boldly unto the throne of grace, that we may obtain mercy, and find grace to help in time of need.", "Hebrews 4:16"],
    ["Not by might, nor by power, but by my spirit, saith the LORD of hosts.", "Zechariah 4:6"],
    ["I can do all things through Christ which strengtheneth me.", "Philippians 4:13"],
    ["I will lift up mine eyes unto the hills, from whence cometh my help. My help cometh from the LORD, which made heaven and earth.", "Psalm 121:1–2"],
    ["Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.", "Romans 15:13"],
    ["But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me.", "Acts 1:8"],
    ["For the law was given by Moses, but grace and truth came by Jesus Christ.", "John 1:17"],
    ["But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.", "Matthew 6:33"],
    ["The LORD is my shepherd; I shall not want.", "Psalm 23:1"],
    ["And I sought for a man among them, that should make up the hedge, and stand in the gap before me for the land.", "Ezekiel 22:30"]
  ];

  var DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* Current date/time in East Africa Time, expressed through getUTC* getters */
  function nowInEAT() {
    return new Date(Date.now() + SITE.utcOffsetHours * 3600 * 1000);
  }

  /* ------------------------------------------------------------------
   * Header: solid background on scroll + mobile navigation
   * ------------------------------------------------------------------ */
  function initHeader() {
    var header = $(".site-header");
    if (!header) return;

    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 40); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = $(".nav-toggle");
    var nav = $("#site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && nav.classList.contains("is-open")) setOpen(false);
    });
  }

  /* ------------------------------------------------------------------
   * Reveal-on-scroll animations
   * ------------------------------------------------------------------ */
  function initReveal() {
    var items = $all(".reveal");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
   * Back-to-top button & footer year
   * ------------------------------------------------------------------ */
  function initToTop() {
    var btn = $(".to-top");
    if (!btn) return;
    var onScroll = function () { btn.classList.toggle("is-visible", window.scrollY > 700); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  function initYear() {
    $all("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ------------------------------------------------------------------
   * Copy-to-clipboard (Paybill numbers, verses)
   * ------------------------------------------------------------------ */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(new Error("copy failed")); }
      catch (err) { reject(err); }
      finally { document.body.removeChild(ta); }
    });
  }

  function flashButton(btn, ok) {
    var original = btn.getAttribute("data-label") || btn.innerHTML;
    btn.setAttribute("data-label", original);
    btn.classList.toggle("is-copied", ok);
    btn.innerHTML = ok
      ? '<i class="fa-solid fa-check" aria-hidden="true"></i> Copied'
      : '<i class="fa-solid fa-xmark" aria-hidden="true"></i> Copy failed';
    clearTimeout(btn._t);
    btn._t = setTimeout(function () { btn.innerHTML = original; btn.classList.remove("is-copied"); }, 2000);
  }

  function initCopyButtons() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-copy]");
      if (!btn) return;
      copyText(btn.getAttribute("data-copy"))
        .then(function () { flashButton(btn, true); })
        .catch(function () { flashButton(btn, false); });
    });
  }

  /* ------------------------------------------------------------------
   * Verse of the day
   * ------------------------------------------------------------------ */
  function initDailyVerse() {
    var cards = $all("[data-daily-verse]");
    if (!cards.length) return;

    var eat = nowInEAT();
    var start = Date.UTC(eat.getUTCFullYear(), 0, 1);
    var dayOfYear = Math.floor((eat.getTime() - start) / 86400000);
    var verse = VERSES[dayOfYear % VERSES.length];
    var shareText = "“" + verse[0] + "” — " + verse[1] + " (KJV)\n\nVerse of the day from Prayer Warriors Network Ministries";
    var dateLabel = DAY_NAMES[eat.getUTCDay()] + ", " +
      eat.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

    cards.forEach(function (card) {
      var text = $(".verse-card__text", card);
      var ref = $(".verse-card__ref", card);
      var date = $(".verse-card__date", card);
      if (text) text.textContent = "“" + verse[0] + "”";
      if (ref) ref.textContent = verse[1] + " · KJV";
      if (date) date.textContent = dateLabel;

      var copyBtn = $("[data-verse-copy]", card);
      if (copyBtn) copyBtn.setAttribute("data-copy", "“" + verse[0] + "” — " + verse[1] + " (KJV)");

      var shareBtn = $("[data-verse-share]", card);
      if (shareBtn) shareBtn.href = "https://wa.me/?text=" + encodeURIComponent(shareText);
    });
  }

  /* ------------------------------------------------------------------
   * Next gathering (computed in East Africa Time)
   * ------------------------------------------------------------------ */
  function gatheringFor(day) { return WEEKLY[day] || DAILY; }

  function formatLocalTime(eatDay, eatDate) {
    // Converts 9:00 PM EAT on the given EAT date into the visitor's local time string
    var utcMs = Date.UTC(eatDate.getUTCFullYear(), eatDate.getUTCMonth(), eatDate.getUTCDate(), GATHERING_HOUR - SITE.utcOffsetHours, 0);
    var local = new Date(utcMs);
    var offsetMin = -local.getTimezoneOffset();
    if (offsetMin === SITE.utcOffsetHours * 60) return "";
    return local.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + " your time";
  }

  function initNextGathering() {
    var blocks = $all("[data-next-gathering]");
    var scheduleItems = $all("[data-days]");
    if (!blocks.length && !scheduleItems.length) return;

    var eat = nowInEAT();
    var day = eat.getUTCDay();
    var minutes = eat.getUTCHours() * 60 + eat.getUTCMinutes();
    var start = GATHERING_HOUR * 60;

    var offset = 0, status = "upcoming";
    if (minutes >= start && minutes < start + 60) status = "live";
    else if (minutes >= start + 60) offset = 1;

    var targetDay = (day + offset) % 7;
    var targetDate = new Date(eat.getTime() + offset * 86400000);
    var g = gatheringFor(targetDay);
    var when = offset === 0 ? "Tonight" : "Tomorrow (" + DAY_NAMES[targetDay] + ")";
    var local = formatLocalTime(targetDay, targetDate);

    blocks.forEach(function (block) {
      var title = $("[data-ng-title]", block);
      var whenEl = $("[data-ng-when]", block);
      var badge = $("[data-ng-badge]", block);
      var link = $("[data-ng-link]", block);
      if (link) {
        var meet = g.where === "Google Meet";
        link.href = meet ? SITE.meetLink : SITE.whatsappGroup;
        link.className = "btn " + (meet ? "btn--gold" : "btn--whatsapp");
        link.innerHTML = meet
          ? '<i class="fa-solid fa-video" aria-hidden="true"></i> Join on Google Meet'
          : '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Join on WhatsApp';
      }
      if (title) title.textContent = g.title;
      if (whenEl) {
        whenEl.innerHTML = status === "live"
          ? "<strong>Started at 9:00 PM EAT</strong> on " + g.where + ". Join in if you can."
          : "<strong>" + when + " at 9:00 PM EAT</strong>" + (local ? " (" + local + ")" : "") + " · " + g.where;
      }
      if (badge) {
        badge.textContent = status === "live" ? "Happening now" : "Next gathering";
        badge.className = "badge " + (status === "live" ? "badge--live" : "badge--gold");
      }
      block.removeAttribute("aria-busy");
    });

    scheduleItems.forEach(function (item) {
      var days = item.getAttribute("data-days").split(",").map(Number);
      var specific = days.length < 7;
      var isNext = days.indexOf(targetDay) !== -1 && (specific || !WEEKLY[targetDay]);
      item.classList.toggle("is-next", isNext);
      if (isNext) {
        var label = $(".schedule__day small", item);
        if (label) label.textContent = (offset === 0 ? "Tonight" : "Tomorrow") + " · 9:00 PM EAT";
      }
    });
  }

  /* ------------------------------------------------------------------
   * Forms: validation + delivery
   *  - With SITE.formEndpoint set: POSTs to that backend (loading / success / error).
   *  - Without it: opens WhatsApp or the visitor's email app with the message
   *    pre-written, so the request actually reaches the ministry.
   * ------------------------------------------------------------------ */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^[+()\d\s-]{7,20}$/;

  function fieldWrap(input) { return input.closest(".field"); }

  function setError(input, message) {
    var wrap = fieldWrap(input);
    if (!wrap) return;
    var err = $(".field__error", wrap);
    wrap.classList.toggle("has-error", !!message);
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (err) err.innerHTML = message ? '<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i> ' + message : "";
  }

  function validateField(input) {
    var value = (input.value || "").trim();
    var label = input.getAttribute("data-label") || "This field";
    var min = parseInt(input.getAttribute("data-minlength") || "0", 10);
    var msg = "";
    if (input.required && !value) msg = label + " is required.";
    else if (value && input.type === "email" && !EMAIL_RE.test(value)) msg = "Please enter a valid email address.";
    else if (value && input.type === "tel" && !PHONE_RE.test(value)) msg = "Please enter a valid phone number.";
    else if (value && min && value.length < min) msg = "Please write at least " + min + " characters.";
    setError(input, msg);
    return !msg;
  }

  function buildMessage(form) {
    var heading = form.getAttribute("data-subject") || "Message from website";
    var lines = [heading, ""];
    $all("[data-label]", form).forEach(function (input) {
      if (input.type === "checkbox") {
        if (input.checked) lines.push("• " + input.getAttribute("data-label"));
        return;
      }
      var v = (input.value || "").trim();
      if (!v) return;
      if (input.tagName === "TEXTAREA") lines.push("", input.getAttribute("data-label") + ":", v);
      else lines.push(input.getAttribute("data-label") + ": " + v);
    });
    lines.push("", "— Sent from the PWNM website");
    return lines.join("\n");
  }

  function showAlert(form, type, html) {
    var box = $("[data-form-status]", form);
    if (!box) return;
    var icons = { success: "fa-circle-check", error: "fa-triangle-exclamation", info: "fa-circle-info" };
    box.className = "alert alert--" + type;
    box.innerHTML = '<i class="fa-solid ' + icons[type] + '" aria-hidden="true"></i><div>' + html + "</div>";
    box.hidden = false;
    box.setAttribute("tabindex", "-1");
    box.focus({ preventScroll: true });
    box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  }

  function setBusy(btn, busy) {
    if (!btn) return;
    if (busy) {
      btn.setAttribute("data-label", btn.innerHTML);
      btn.setAttribute("aria-busy", "true");
      btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Sending…';
    } else {
      btn.removeAttribute("aria-busy");
      if (btn.getAttribute("data-label")) btn.innerHTML = btn.getAttribute("data-label");
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function initForms() {
    $all("form[data-form]").forEach(function (form) {
      var inputs = $all("input, select, textarea", form).filter(function (el) { return el.type !== "radio" && el.type !== "checkbox"; });

      // Live validation after the first blur
      inputs.forEach(function (input) {
        input.addEventListener("blur", function () { if (input.value) validateField(input); });
        input.addEventListener("input", function () {
          if (fieldWrap(input) && fieldWrap(input).classList.contains("has-error")) validateField(input);
        });
      });

      // Character counters
      $all("[data-counter]", form).forEach(function (ta) {
        var out = $("#" + ta.getAttribute("data-counter"));
        var max = ta.getAttribute("maxlength");
        var update = function () { if (out) out.textContent = ta.value.length + " / " + max; };
        ta.addEventListener("input", update);
        update();
      });

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var status = $("[data-form-status]", form);
        if (status) status.hidden = true;

        // Honeypot: bots fill hidden fields, people don't
        var trap = $("[name='website']", form);
        if (trap && trap.value) return;

        var firstInvalid = null;
        inputs.forEach(function (input) {
          if (!validateField(input) && !firstInvalid) firstInvalid = input;
        });
        if (firstInvalid) {
          firstInvalid.focus();
          showAlert(form, "error", "<strong>Please check the highlighted fields.</strong>A few details are missing or need correcting.");
          return;
        }

        var message = buildMessage(form);
        var submitBtn = $("[type='submit']", form);
        var successText = form.getAttribute("data-success") || "Thank you. Your message has been sent.";

        // Option A: real form backend configured
        if (SITE.formEndpoint) {
          setBusy(submitBtn, true);
          var data = new FormData(form);
          data.append("_subject", form.getAttribute("data-subject") || "Website message");
          fetch(SITE.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
            .then(function (res) { if (!res.ok) throw new Error("HTTP " + res.status); })
            .then(function () {
              form.reset();
              showAlert(form, "success", "<strong>Received. Thank you.</strong>" + successText);
            })
            .catch(function () {
              showAlert(form, "error",
                "<strong>We couldn't send that just now.</strong>Please check your connection and try again, or message us on " +
                '<a href="https://wa.me/' + SITE.whatsapp + "?text=" + encodeURIComponent(message) + '" target="_blank" rel="noopener">WhatsApp</a>.');
            })
            .then(function () { setBusy(submitBtn, false); });
          return;
        }

        // Option B: hand the message to WhatsApp or the email app
        var channelInput = $("input[name='channel']:checked", form);
        var channel = channelInput ? channelInput.value : "whatsapp";
        var subject = form.getAttribute("data-subject") || "Message from website";
        var url;

        if (channel === "email") {
          url = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
          window.location.href = url;
          showAlert(form, "success",
            "<strong>Your email is ready to send.</strong>Your email app should have opened with your message filled in. Press <em>Send</em> to deliver it. " +
            'Nothing opened? Email us at <a href="' + escapeHtml(url) + '">' + SITE.email + "</a>.");
        } else {
          url = "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(message);
          var win = window.open(url, "_blank");
          if (win) win.opener = null;
          showAlert(form, "success",
            "<strong>Almost done: press Send in WhatsApp.</strong>We've opened WhatsApp with your message written out. It reaches our team once you press <em>Send</em>. " +
            (win ? "" : "Your browser blocked the new window. ") +
            '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">Open WhatsApp again</a>.');
        }
      });
    });
  }

  /* ------------------------------------------------------------------ */
  function init() {
    initHeader();
    initReveal();
    initToTop();
    initYear();
    initCopyButtons();
    initDailyVerse();
    initNextGathering();
    initForms();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

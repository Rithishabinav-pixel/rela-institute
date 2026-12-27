/* Dr. Rela Institute & Medical Centre – landing page enquiry form.
   Shared by every landing page in /lp. Validates the existing form fields,
   then posts to the site's own /api/enquiry endpoint, which saves the
   enquiry (shown in /admin/enquiries) and forwards it to the CRM
   server-side. No CRM keys or endpoints live in this file.
   Messages use inline styles only, so no stylesheet is changed. */
(function () {
  "use strict";

  var form = document.getElementById("enquire");
  if (!form || !window.fetch) return;

  var slugMatch = window.location.pathname.match(/\/lp\/([^\/]+)/);
  if (!slugMatch) return;
  var FORM_NAME = "lp-" + slugMatch[1];

  // Mirrors src/lib/referrer-tracking.js's sessionStorage key/logic so the
  // initial external referrer survives repeated visits within the same tab
  // session, without this static page importing the Next.js app's module.
  var REFERRER_STORAGE_KEY = "initialReferrerUrl";
  function captureInitialReferrer() {
    try {
      if (window.sessionStorage.getItem(REFERRER_STORAGE_KEY) !== null) return;
      var referrer = document.referrer || "";
      var isInternal = false;
      if (referrer) {
        try { isInternal = new URL(referrer).origin === window.location.origin; } catch (e) { isInternal = false; }
      }
      window.sessionStorage.setItem(REFERRER_STORAGE_KEY, isInternal ? "" : referrer);
    } catch (e) { /* sessionStorage unavailable — skip silently */ }
  }
  function getInitialReferrer() {
    try { return window.sessionStorage.getItem(REFERRER_STORAGE_KEY) || ""; } catch (e) { return ""; }
  }
  captureInitialReferrer();

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var ERROR_STYLE = "color:#d93025;font-size:13px;line-height:1.4;margin:6px 0 0;text-align:left;";
  var STATUS_STYLE = {
    error: "color:#d93025;background:#fdecea;border-radius:6px;padding:10px 12px;font-size:14px;line-height:1.4;margin:0;text-align:left;",
    success: "color:#1e6b34;background:#e8f5e9;border-radius:6px;padding:10px 12px;font-size:14px;line-height:1.4;margin:0;text-align:left;"
  };

  var button = form.querySelector("button.btn-primary");
  var consent = form.querySelector(".consent input[type='checkbox']");
  var isWellness = !!form.querySelector("#wc-first");

  function byId(suffix) { return form.querySelector("[id$='-" + suffix + "']"); }
  function val(el) { return el ? String(el.value || "").trim() : ""; }

  var fields = isWellness
    ? {
        firstName: byId("first"), lastName: byId("last"), dateOfBirth: byId("dob"), gender: byId("gender"),
        phone: byId("mobile"), email: byId("email"), community: byId("apartment"), address: byId("address")
      }
    : { name: byId("name"), email: byId("email"), phone: byId("phone"), message: byId("query"), preferredDateTime: byId("datetime") };

  // Fields whose placeholder ends with "*" are mandatory on that page.
  var queryRequired = !!(fields.message && /\*\s*$/.test(fields.message.getAttribute("placeholder") || ""));

  /* ---------- messages ---------- */
  function anchorFor(el) {
    if (el === consent) return el.closest(".consent") || el;
    return el.closest(".input-phone") || el;
  }

  function clearError(el) {
    if (!el) return;
    el.removeAttribute("aria-invalid");
    var anchor = anchorFor(el);
    var next = anchor.nextElementSibling;
    if (next && next.hasAttribute("data-enquiry-error")) next.parentNode.removeChild(next);
  }

  function showError(el, message) {
    clearError(el);
    el.setAttribute("aria-invalid", "true");
    var p = document.createElement("p");
    p.setAttribute("data-enquiry-error", "");
    p.setAttribute("role", "alert");
    p.style.cssText = ERROR_STYLE;
    p.textContent = message;
    var anchor = anchorFor(el);
    anchor.parentNode.insertBefore(p, anchor.nextSibling);
  }

  var statusBox = null;
  function showStatus(type, message) {
    if (!statusBox) {
      statusBox = document.createElement("p");
      statusBox.setAttribute("role", "status");
      statusBox.setAttribute("aria-live", "polite");
      button.parentNode.insertBefore(statusBox, button);
    }
    statusBox.style.cssText = STATUS_STYLE[type];
    statusBox.textContent = message;
  }
  function clearStatus() { if (statusBox) { statusBox.parentNode.removeChild(statusBox); statusBox = null; } }

  /* ---------- validation ---------- */
  // The phone box shows a fixed +91 prefix, so a 10-digit Indian mobile
  // number is expected. A leading 0 or 91 typed by habit is tolerated.
  function normalisePhone(raw) {
    var digits = String(raw || "").replace(/[\s\-().]/g, "");
    if (/^\+91\d{10}$/.test(digits)) digits = digits.slice(3);
    else if (/^91\d{10}$/.test(digits)) digits = digits.slice(2);
    else if (/^0\d{10}$/.test(digits)) digits = digits.slice(1);
    return /^[6-9]\d{9}$/.test(digits) ? "+91" + digits : null;
  }

  function validate() {
    var errors = [];
    function need(el, message) { if (el && !val(el)) errors.push([el, message]); }

    if (isWellness) {
      need(fields.firstName, "Please enter your first name");
      need(fields.lastName, "Please enter your last name");
      var dob = val(fields.dateOfBirth);
      if (dob) {
        var date = new Date(dob + "T00:00:00");
        if (isNaN(date.getTime())) errors.push([fields.dateOfBirth, "Please enter a valid date of birth"]);
        else if (date.getTime() > Date.now()) errors.push([fields.dateOfBirth, "Date of birth cannot be in the future"]);
      }
    } else {
      need(fields.name, "Please enter your full name");
    }

    if (!val(fields.phone)) errors.push([fields.phone, "Please enter your mobile number"]);
    else if (!normalisePhone(val(fields.phone))) errors.push([fields.phone, "Please enter a valid 10-digit mobile number"]);

    var email = val(fields.email);
    if (email && !EMAIL_RE.test(email)) errors.push([fields.email, "Please enter a valid email address"]);

    if (queryRequired) need(fields.message, "Please enter your query");

    if (consent && !consent.checked) errors.push([consent, "Please accept the Terms and Conditions and Privacy Policy"]);
    return errors;
  }

  function payload() {
    if (!submissionKey) submissionKey = createSubmissionKey();
    var data = { captchaToken: captchaToken, submissionKey: submissionKey, formName: FORM_NAME, phone: normalisePhone(val(fields.phone)), email: val(fields.email), consent: !!(consent && consent.checked),
      pageUrl: window.location.pathname + window.location.search, referrerUrl: getInitialReferrer(), details: {} };

    if (isWellness) {
      data.firstName = val(fields.firstName);
      data.lastName = val(fields.lastName);
      data.details.dateOfBirth = val(fields.dateOfBirth);
      data.details.gender = val(fields.gender);
      data.details.community = val(fields.community);
      data.details.address = val(fields.address);
    } else {
      data.name = val(fields.name);
      data.message = val(fields.message);
      if (fields.preferredDateTime) data.details.preferredDateTime = val(fields.preferredDateTime);
      var tab = form.querySelector("[role='tab'][aria-selected='true']");
      if (tab) data.details.enquiryType = tab.textContent.trim();
    }
    data[HONEYPOT_FIELD] = honeypot.value;
    return data;
  }

  var CAPTCHA_ACTION = "landing_page";
  var HONEYPOT_FIELD = "rela_contact_fax";
  var TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  var CAPTCHA_STATUS_STYLE = "font-size:13px;line-height:1.4;margin:6px 0 0;text-align:left;";
  var captchaActive = false;
  var captchaToken = null;
  var captchaWidgetId = null;
  var captchaBox = null;
  var captchaStatus = null;
  var captchaRetry = null;
  var pendingSubmit = false;
  var submissionKey = null;
  var siteKeyPromise = null;
  var scriptPromise = null;

  var honeypotWrap = document.createElement("div");
  honeypotWrap.setAttribute("aria-hidden", "true");
  honeypotWrap.style.cssText = "position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden;";
  var honeypotLabel = document.createElement("label");
  honeypotLabel.textContent = "Leave this field empty";
  var honeypot = document.createElement("input");
  honeypot.type = "text";
  honeypot.name = HONEYPOT_FIELD;
  honeypot.tabIndex = -1;
  honeypot.autocomplete = "off";
  honeypotLabel.appendChild(honeypot);
  honeypotWrap.appendChild(honeypotLabel);
  form.appendChild(honeypotWrap);

  function createSubmissionKey() {
    var cryptoApi = window.crypto;
    if (cryptoApi && cryptoApi.randomUUID) return cryptoApi.randomUUID();
    var bytes = new Uint8Array(16);
    cryptoApi.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    var hex = Array.prototype.map.call(bytes, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    return hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
  }

  function loadSiteKey() {
    if (!siteKeyPromise) {
      siteKeyPromise = fetch("/api/turnstile-config")
        .then(function (res) { return res.ok ? res.json() : {}; })
        .then(function (body) { return (body && body.siteKey) || ""; })
        .catch(function () { siteKeyPromise = null; return ""; });
    }
    return siteKeyPromise;
  }

  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (!scriptPromise) {
      scriptPromise = new Promise(function (resolve, reject) {
        var script = document.createElement("script");
        script.src = TURNSTILE_SRC;
        script.async = true;
        script.defer = true;
        script.setAttribute("data-turnstile-loader", "true");
        script.onload = function () { if (window.turnstile) resolve(window.turnstile); else reject(new Error("unavailable")); };
        script.onerror = function () { scriptPromise = null; script.parentNode.removeChild(script); reject(new Error("unavailable")); };
        document.head.appendChild(script);
      });
    }
    return scriptPromise;
  }

  function setCaptchaStatus(message, isError) {
    if (!captchaStatus) return;
    captchaStatus.setAttribute("role", isError ? "alert" : "status");
    captchaStatus.style.cssText = CAPTCHA_STATUS_STYLE + (isError ? "color:#d93025;" : "") + (message ? "" : "display:none;");
    captchaStatus.textContent = message;
    if (captchaRetry) captchaRetry.style.display = isError && captchaWidgetId !== null ? "inline" : "none";
  }

  function resetCaptcha() {
    captchaToken = null;
    if (captchaWidgetId !== null && window.turnstile) window.turnstile.reset(captchaWidgetId);
  }

  function activateCaptcha() {
    if (captchaActive || !button) return;
    captchaActive = true;

    captchaBox = document.createElement("div");
    captchaBox.style.cssText = "width:100%;max-width:100%;margin:0 0 12px;";
    var widget = document.createElement("div");
    widget.style.cssText = "max-width:100%;min-height:65px;";
    captchaStatus = document.createElement("p");
    captchaStatus.setAttribute("aria-live", "polite");
    captchaRetry = document.createElement("button");
    captchaRetry.type = "button";
    captchaRetry.textContent = "Retry security check";
    captchaRetry.style.cssText = "display:none;margin-top:6px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;";
    captchaRetry.addEventListener("click", function () { resetCaptcha(); setCaptchaStatus("", false); });
    captchaBox.appendChild(widget);
    captchaBox.appendChild(captchaStatus);
    captchaBox.appendChild(captchaRetry);
    button.parentNode.insertBefore(captchaBox, button);
    setCaptchaStatus("Loading security check…", false);

    Promise.all([loadSiteKey(), loadTurnstile()])
      .then(function (results) {
        var siteKey = results[0];
        var turnstile = results[1];
        if (!siteKey) throw new Error("unavailable");
        captchaWidgetId = turnstile.render(widget, {
          sitekey: siteKey,
          action: CAPTCHA_ACTION,
          theme: "light",
          appearance: "always",
          size: widget.offsetWidth && widget.offsetWidth < 300 ? "compact" : "flexible",
          "refresh-expired": "auto",
          "refresh-timeout": "auto",
          retry: "auto",
          "response-field": false,
          callback: function (token) {
            captchaToken = token;
            setCaptchaStatus("", false);
            if (pendingSubmit) {
              pendingSubmit = false;
              submit();
            }
          },
          "expired-callback": function () { captchaToken = null; setCaptchaStatus("Security check expired. Refreshing…", false); },
          "timeout-callback": function () { captchaToken = null; setCaptchaStatus("Security check expired. Refreshing…", false); },
          "error-callback": function () {
            captchaToken = null;
            setCaptchaStatus("The security check could not be completed. Please retry.", true);
            return true;
          }
        });
        if (!captchaToken) setCaptchaStatus(pendingSubmit ? "Please complete the security check to continue." : "", false);
      })
      .catch(function () {
        setCaptchaStatus("The security check is unavailable right now. Please try again later.", true);
      });
  }

  form.addEventListener("focusin", activateCaptcha);
  form.addEventListener("input", activateCaptcha);
  form.addEventListener("change", activateCaptcha);

  /* ---------- submit ---------- */
  var submitting = false;
  var buttonText = button ? button.innerHTML : "";

  function setBusy(busy) {
    submitting = busy;
    if (!button) return;
    button.disabled = busy;
    button.setAttribute("aria-busy", busy ? "true" : "false");
    button.innerHTML = busy ? "Submitting..." : buttonText;
  }

  function submit(event) {
    if (event) event.preventDefault();
    if (submitting) return;

    clearStatus();
    Object.keys(fields).forEach(function (key) { clearError(fields[key]); });
    clearError(consent);

    var errors = validate();
    if (errors.length) {
      errors.forEach(function (pair) { showError(pair[0], pair[1]); });
      if (errors[0][0].focus) errors[0][0].focus();
      return;
    }

    if (!captchaToken) {
      pendingSubmit = true;
      activateCaptcha();
      setCaptchaStatus("Please complete the security check to continue.", false);
      return;
    }

    setBusy(true);
    fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload())
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) { return { ok: res.ok, body: body }; });
      })
      .then(function (result) {
        if (!result.ok) {
          resetCaptcha();
          showStatus("error", (result.body && result.body.error) || "Could not submit your enquiry. Please try again.");
          return;
        }
        form.reset();
        submissionKey = null;
        resetCaptcha();
        showStatus("success", "Thank you! Your enquiry has been submitted. Our team will contact you shortly.");
      })
      .catch(function () {
        resetCaptcha();
        showStatus("error", "Could not submit your enquiry. Please check your connection and try again.");
      })
      .then(function () { setBusy(false); });
  }

  if (button) button.addEventListener("click", submit);
  form.addEventListener("submit", submit);

  // Clear a field's message as soon as the visitor corrects it.
  form.addEventListener("input", function (event) { clearError(event.target); });
  form.addEventListener("change", function (event) { clearError(event.target); });
})();

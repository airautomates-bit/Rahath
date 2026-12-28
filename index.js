// ================= OLD ONE-PAGE LINKS =================

// Links shared before the site had separate pages (e.g. rahathtours.com/#faq)
// are sent to the page that now holds that section.
const movedSections = {
  "#guide": "/about#guide",
  "#testimonials": "/about#testimonials",
  "#faq": "/contact#faq",
  "#book-call": "/contact",
  "#booking-form": "/contact#booking-form",
};

if ((location.pathname === "/" || location.pathname === "/index.html") && movedSections[location.hash]) {
  location.replace(movedSections[location.hash]);
}

// ================= OPENED FROM THE FOLDER =================

// A page opened straight from the folder (file://) can't follow clean links
// like /packages, so point them at the .html files. The live site is unaffected.
if (location.protocol === "file:") {
  const pageFiles = {
    "/": "index.html",
    "/packages": "packages.html",
    "/about": "about.html",
    "/contact": "contact.html",
    "/tamil": "tamil.html",
  };

  document.querySelectorAll('a[href^="/"]').forEach((link) => {
    const [, path, rest] = link.getAttribute("href").match(/^(\/[a-z]*)(.*)$/) || [];
    if (path in pageFiles) {
      link.setAttribute("href", pageFiles[path] + rest);
    }
  });
}

// ================= MOBILE NAVIGATION =================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navActions = document.querySelector(".nav-actions");
const navItems = document.querySelectorAll(".nav-links a");

// The button tells screen readers whether the menu is open; Escape closes it.
const setMenuOpen = (open) => {
  menuBtn.classList.toggle("active", open);
  navLinks.classList.toggle("active", open);
  navActions.classList.toggle("active", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};

if (menuBtn && navLinks && navActions) {
  menuBtn.addEventListener("click", () => {
    setMenuOpen(!navLinks.classList.contains("active"));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("active")) {
      setMenuOpen(false);
      menuBtn.focus();
    }
  });
}

// Each page marks its own nav link, so a click only needs to close the menu.
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    if (menuBtn && navLinks && navActions) {
      setMenuOpen(false);
    }
  });
});


// ================= MOBILE BOOKING BAR =================

// Shows once the reader is past the hero; steps aside while the booking form
// or the footer is on screen, so it never covers them.
const mobileCta = document.getElementById("mobileCta");

if (mobileCta) {
  const nearbyOnScreen = new Set();
  const updateMobileCta = () => {
    mobileCta.classList.toggle("is-visible", window.scrollY > 480 && nearbyOnScreen.size === 0);
  };

  if ("IntersectionObserver" in window) {
    const nearbyWatcher = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          nearbyOnScreen.add(entry.target);
        } else {
          nearbyOnScreen.delete(entry.target);
        }
      });
      updateMobileCta();
    });

    [document.getElementById("booking-form"), document.querySelector(".sky-footer")]
      .filter(Boolean)
      .forEach((element) => nearbyWatcher.observe(element));
  }

  window.addEventListener("scroll", updateMobileCta, { passive: true });
  updateMobileCta();
}

// ================= HERO REAL-TIME COUNTDOWN =================

// Change these two values whenever the next Umrah departure changes.
const heroCountdownMonth = "20 January 2027";

// Use Sri Lanka time format: YYYY-MM-DDTHH:MM:SS+05:30
const heroDepartureDate = "2027-01-20T08:00:00+05:30";

const departureMonth = document.getElementById("departureMonth");
const heroCountdownCard = document.querySelector(".hero-countdown-card");
const countdownNext = document.getElementById("countdownNext");
const countdownDays = document.getElementById("countdownDays");
const countdownHours = document.getElementById("countdownHours");
const countdownMinutes = document.getElementById("countdownMinutes");
const countdownSeconds = document.getElementById("countdownSeconds");

if (departureMonth) {
  departureMonth.textContent = heroCountdownMonth;
}

const hasDeparted = () => new Date().getTime() >= new Date(heroDepartureDate).getTime();

// Once the group has left, date-specific text swaps to a "next group" message
// until the next departure date is set above.
let departureHandled = false;

function showNextGroupMessage() {
  if (departureHandled) {
    return;
  }

  departureHandled = true;

  document.querySelectorAll("[data-after-departure]").forEach((el) => {
    el.textContent = el.dataset.afterDeparture;
  });

  document.querySelectorAll("[data-hide-after-departure]").forEach((el) => {
    el.hidden = true;
  });

  if (heroCountdownCard && countdownNext) {
    heroCountdownCard.classList.add("is-finished");
    countdownNext.hidden = false;
  }
}

function updateHeroCountdown() {
  const now = new Date().getTime();
  const departureTime = new Date(heroDepartureDate).getTime();
  const timeLeft = departureTime - now;

  if (timeLeft <= 0) {
    showNextGroupMessage();
  }

  if (
    !countdownDays ||
    !countdownHours ||
    !countdownMinutes ||
    !countdownSeconds
  ) {
    return;
  }

  if (timeLeft <= 0) {
    countdownDays.textContent = "00";
    countdownHours.textContent = "00";
    countdownMinutes.textContent = "00";
    countdownSeconds.textContent = "00";

    return;
  }

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (timeLeft % (1000 * 60 * 60)) / (1000 * 60)
  );

  const seconds = Math.floor(
    (timeLeft % (1000 * 60)) / 1000
  );

  countdownDays.textContent = String(days).padStart(2, "0");
  countdownHours.textContent = String(hours).padStart(2, "0");
  countdownMinutes.textContent = String(minutes).padStart(2, "0");
  countdownSeconds.textContent = String(seconds).padStart(2, "0");

}

updateHeroCountdown();
setInterval(updateHeroCountdown, 1000);

// ================= JOURNEY SECTION INTERACTIONS =================

// ================= JOURNEY SECTION INTERACTIONS =================

const journeyThumbs = document.querySelectorAll(".journey-thumb");
const journeySteps = document.querySelectorAll(".journey-step");
const journeyMainImage = document.getElementById("journeyMainImage");
const journeyImageTitle = document.getElementById("journeyImageTitle");
const journeyImageSmall = document.getElementById("journeyImageSmall");

const journeyTitles = [
  {
    small: "Recent Trip",
    title: "Preparation & group briefing",
  },
  {
    small: "On the Journey",
    title: "Travelling with the group",
  },
  {
    small: "In the Haramain",
    title: "Ziyarat and spiritual reminders",
  },
];

function updateJourney(index) {
  const selectedThumb = journeyThumbs[index];
  const selectedStep = journeySteps[index];

  if (!selectedThumb || !journeyMainImage) return;

  const thumbImage = selectedThumb.querySelector("img");

  if (!thumbImage) return;

  journeyThumbs.forEach((thumb) => thumb.classList.remove("active"));
  journeySteps.forEach((step) => step.classList.remove("active"));

  selectedThumb.classList.add("active");

  if (selectedStep) {
    selectedStep.classList.add("active");
  }

  journeyMainImage.style.opacity = "0";
  journeyMainImage.style.transform = "scale(1.04)";

  setTimeout(() => {
    journeyMainImage.src = thumbImage.getAttribute("src");

    journeyImageSmall.textContent = selectedThumb.getAttribute("data-small") || journeyTitles[index].small;
    journeyImageTitle.textContent = selectedThumb.getAttribute("data-title") || journeyTitles[index].title;

    journeyMainImage.style.opacity = "1";
    journeyMainImage.style.transform = "scale(1)";
  }, 180);
}

journeyThumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    updateJourney(index);
  });

  thumb.addEventListener("mouseenter", () => {
    updateJourney(index);
  });
});

journeySteps.forEach((step, index) => {
  step.addEventListener("click", () => {
    updateJourney(index);
  });

  step.addEventListener("mouseenter", () => {
    updateJourney(index);
  });
});

// ================= MOMENTS GALLERY VIDEO =================

// The clip only loads and plays while it is on screen. Visitors who prefer
// reduced motion get the still frame with controls instead of autoplay.
const momentVideos = document.querySelectorAll(".moment-video video");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  momentVideos.forEach((video) => {
    video.controls = true;
  });
} else {
  const momentVideoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.play().catch(() => {});
      } else {
        entry.target.pause();
      }
    });
  }, { threshold: 0.35 });

  momentVideos.forEach((video) => momentVideoObserver.observe(video));
}

// ================= REVIEW WALL =================

document.querySelectorAll(".review-track").forEach((track) => {
  const reviewSet = track.querySelector(".review-set");
  if (!reviewSet || track.children.length > 1) return;

  const clone = reviewSet.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  track.appendChild(clone);
});

// ================= FAQ SECTION INTERACTIONS =================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    faqItems.forEach((faq) => {
      faq.classList.remove("active");
      const button = faq.querySelector(".faq-question");
      if (button) button.setAttribute("aria-expanded", "false");
    });

    if (!isActive) {
      item.classList.add("active");
      question.setAttribute("aria-expanded", "true");
    }
  });
});

// ================= BOOK A CALL SECTION INTERACTIONS =================

const bookingForm = document.getElementById("bookingForm");
const callTimeInput = document.getElementById("callTime");
const callDateInput = document.getElementById("callDate");
const bookingSubmit = document.getElementById("bookingSubmit");
const leadConfirmation = document.getElementById("leadConfirmation");
const leadConfirmationDialog = document.getElementById("leadConfirmationDialog");
const leadConfirmationClose = document.getElementById("leadConfirmationClose");
const leadConfirmationDone = document.getElementById("leadConfirmationDone");
const leadConfirmationKicker = document.getElementById("leadConfirmationKicker");
const leadConfirmationGreeting = document.getElementById("leadConfirmationGreeting");
const leadConfirmationName = document.getElementById("leadConfirmationName");
const leadConfirmationDescription = document.getElementById("leadConfirmationDescription");
const leadConfirmationWhatsApp = document.getElementById("leadConfirmationWhatsApp");

const rahathWhatsAppNumber = "94725329242";
const allowedPackages = new Set([
  "Premium Package - LKR 450,000",
  "Elite Package - LKR 575,000",
  "Not sure yet",
]);
const allowedCallTimes = new Set(["10:00 AM", "12:00 PM", "4:00 PM", "8:00 PM", "Any time"]);
const allowedTravellerCounts = new Set(["1", "2", "3", "4", "5", "6+"]);
let bookingSubmissionLocked = false;
let confirmationPreviousFocus = null;

const getLocalISODate = (date = new Date()) => {
  const localTime = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localTime.toISOString().slice(0, 10);
};

const normalizeSingleLine = (value, maxLength) =>
  value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);

const normalizeMessage = (value) =>
  value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, 500);

// Sri Lankan numbers (07X..., +94..., 0094...) must have exactly 10 digits in
// local form; anything else is treated as a foreign number of 8 to 15 digits.
// Returns a message to show, or "" when the number looks right.
const checkPhoneNumber = (phone) => {
  const raw = phone.trim();
  const digits = raw.replace(/\D/g, "");
  const foreign = () => (digits.length >= 8 && digits.length <= 15 ? "" : "That number doesn't look complete. Please check it.");

  if (!/^[0-9+() -]+$/.test(raw) || !digits) {
    return "Please type a phone or WhatsApp number, like 077 123 4567.";
  }

  let local;
  let international = false;
  if (raw.startsWith("+94")) {
    local = digits.slice(2);
    international = true;
  } else if (digits.startsWith("0094")) {
    local = digits.slice(4);
    international = true;
  } else if (raw.startsWith("+") || digits.startsWith("00")) {
    return foreign();
  } else if (digits.startsWith("0")) {
    local = digits.slice(1);
  } else if (digits.startsWith("94") && digits.length >= 10) {
    local = digits.slice(2);
    international = true;
  } else if (digits.startsWith("7")) {
    local = digits;
  } else {
    return foreign();
  }

  // People often write +94 077..., keeping the 0.
  if (international && local.startsWith("0")) local = local.slice(1);
  if (local.length === 9) return "";

  const count = international ? local.length : local.length + 1;
  const expected = international
    ? "After +94, a Sri Lankan number has 9 digits, like +94 77 123 4567."
    : "A Sri Lankan number has 10 digits, like 077 123 4567.";
  return local.length > 9 ? `That's ${count} digits, which is too many. ${expected}` : `That's only ${count} digits. ${expected}`;
};

// A short two-note chime when a request goes through. Built with Web Audio, so
// there is no sound file to download. The audio is unlocked on the button
// press, because browsers only allow sound that starts from a tap or click.
let chimeContext = null;

const unlockChime = () => {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass || navigator.userActivation?.isActive === false) return;
  try {
    chimeContext = chimeContext || new AudioContextClass();
    if (chimeContext.state === "suspended") chimeContext.resume();
  } catch {
    chimeContext = null;
  }
};

const playChime = () => {
  if (!chimeContext) return;
  const start = chimeContext.currentTime + 0.05;
  [[659.25, 0], [987.77, 0.13]].forEach(([frequency, delay]) => {
    const tone = chimeContext.createOscillator();
    const volume = chimeContext.createGain();
    tone.type = "sine";
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0.0001, start + delay);
    volume.gain.exponentialRampToValueAtTime(0.18, start + delay + 0.02);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + delay + 0.9);
    tone.connect(volume).connect(chimeContext.destination);
    tone.start(start + delay);
    tone.stop(start + delay + 1);
  });
};

const closeLeadConfirmation = () => {
  if (!leadConfirmation) return;

  leadConfirmation.hidden = true;
  document.body.classList.remove("confirmation-open");
  window.rahathLenis?.start();

  if (confirmationPreviousFocus instanceof HTMLElement) {
    confirmationPreviousFocus.focus();
  }
};

// "today at 4:00 PM", "on Thursday, 5 November", or "" when they left it to us.
const describeCallTime = (callDate, callTime) => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  let day = "";
  if (callDate === getLocalISODate()) {
    day = "today";
  } else if (callDate === getLocalISODate(tomorrow)) {
    day = "tomorrow";
  } else if (callDate !== "Flexible") {
    day = `on ${new Date(`${callDate}T12:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}`;
  }
  const time = callTime === "Any time" ? "" : `at ${callTime}`;
  return [day, time].filter(Boolean).join(" ");
};

// "Tomorrow, 4:00 PM" for the summary on the confirmation card.
const describeCallSlot = (callDate, callTime) => {
  if (callDate === "Flexible") return callTime === "Any time" ? "Whenever suits you" : callTime;
  const when = describeCallTime(callDate, "Any time").replace(/^on /, "");
  const day = when.charAt(0).toUpperCase() + when.slice(1);
  return callTime === "Any time" ? `${day}, any time` : `${day}, ${callTime}`;
};

const describePackage = (packageType) => packageType.replace(" Package - ", ", ");

const describePeople = (count) => (count === "1" ? "1 person" : count === "6+" ? "6 or more people" : `${count} people`);

// Saved: thank them by name and show what we have on record. Not saved
// (offline, or the server is down): ask them to send it on WhatsApp instead.
const fillLeadConfirmation = ({ saved, fullName, phoneNumber, packageType, travellerCount, callDate, callTime, whatsappURL }) => {
  if (!leadConfirmation) return;

  leadConfirmationDialog.classList.toggle("is-fallback", !saved);
  leadConfirmationName.textContent = fullName;
  document.getElementById("leadSummaryPhone").textContent = phoneNumber;
  document.getElementById("leadSummaryWhen").textContent = describeCallSlot(callDate, callTime);
  document.getElementById("leadSummaryPackage").textContent = describePackage(packageType);
  document.getElementById("leadSummaryPeople").textContent = describePeople(travellerCount);

  if (saved) {
    const when = describeCallTime(callDate, callTime);
    leadConfirmationKicker.textContent = "Request received";
    leadConfirmationGreeting.textContent = "Thank you,";
    leadConfirmationDescription.textContent = `Our team has your request and will call you ${when || "soon"}, in shaa Allah. Keep your phone close. There's nothing else you need to do.`;
    leadConfirmationWhatsApp.textContent = "Have a question now? WhatsApp us";
    leadConfirmationWhatsApp.href = `https://wa.me/${rahathWhatsAppNumber}`;
    leadConfirmationDone.textContent = "Done";
  } else {
    leadConfirmationKicker.textContent = "One last step";
    leadConfirmationGreeting.textContent = "Almost there,";
    leadConfirmationDescription.textContent = "Your details are filled in. Tap the button, then press send in WhatsApp, and our team will arrange your call.";
    leadConfirmationWhatsApp.textContent = "Send on WhatsApp";
    leadConfirmationWhatsApp.href = whatsappURL;
    leadConfirmationDone.textContent = "Close";
  }
};

// Posts the request to /api/lead, which passes it to the team. Returns false
// if it didn't arrive, so the page can offer WhatsApp instead.
const sendLead = async (lead) => {
  if (window.location.protocol !== "https:" && window.location.protocol !== "http:") {
    return false;
  }

  try {
    const response = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(12000) : undefined,
    });
    const result = await response.json();
    return response.ok && result.ok === true;
  } catch {
    return false;
  }
};

const showLeadConfirmation = (packageType, method) => {
  if (leadConfirmation) {
    confirmationPreviousFocus = document.activeElement;
    leadConfirmation.hidden = false;
    document.body.classList.add("confirmation-open");
    window.rahathLenis?.stop();
    leadConfirmationDialog?.focus();
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", {
      method,
      package_name: packageType,
    });

    if (window.location.protocol === "https:" || window.location.protocol === "http:") {
      const conversionURL = new URL("/requested", window.location.origin);
      window.gtag("event", "page_view", {
        page_title: "Booking request prepared",
        page_location: conversionURL.href,
        page_path: conversionURL.pathname,
      });
    }
  }

  // Meta Pixel (meta-pixel.js): count the booking request as a Lead for Facebook ads.
  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead", {
      content_name: packageType,
      content_category: method,
    });
  }

  if (window.location.protocol === "https:" || window.location.protocol === "http:") {
    window.history.pushState({ leadConfirmation: true }, "", "/requested");
  }
};

leadConfirmationClose?.addEventListener("click", closeLeadConfirmation);
leadConfirmationDone?.addEventListener("click", closeLeadConfirmation);

leadConfirmation?.addEventListener("click", (event) => {
  if (event.target === leadConfirmation) {
    closeLeadConfirmation();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && leadConfirmation && !leadConfirmation.hidden) {
    closeLeadConfirmation();
  }
});

window.addEventListener("popstate", () => {
  if (leadConfirmation && !leadConfirmation.hidden) {
    closeLeadConfirmation();
  }
});

const callDatePicker = document.getElementById("callDatePicker");
const callDatePickerWrap = document.getElementById("callDatePickerWrap");

if (callDatePicker) {
  const latestDate = new Date();
  latestDate.setFullYear(latestDate.getFullYear() + 1);
  callDatePicker.min = getLocalISODate();
  callDatePicker.max = getLocalISODate(latestDate);
}

// Problems are shown next to the question instead of in pop-ups, and clear as
// soon as the answer is changed.
const showFieldError = (field, text) => {
  let note = document.getElementById(`${field.id}-error`);
  if (!note) {
    note = document.createElement("p");
    note.className = "field-error";
    note.id = `${field.id}-error`;
    (field.closest(".form-group") || field.closest(".form-step")).appendChild(note);
  }
  note.textContent = text;
  field.setAttribute("aria-invalid", "true");
  field.setAttribute("aria-describedby", note.id);
};

const clearFieldError = (field) => {
  const note = document.getElementById(`${field.id}-error`);
  if (note) {
    note.remove();
  }
  field.removeAttribute("aria-invalid");
  field.removeAttribute("aria-describedby");
};

// ================= STEP-BY-STEP BOOKING FORM =================

// One question per screen: package, people, call time, then name and phone.
// Taps move straight on; only the last step needs typing. Analytics records
// how far people get, never what they type.
const formSteps = bookingForm ? [...bookingForm.querySelectorAll(".form-step")] : [];
const stepBack = document.getElementById("stepBack");
const stepContinue = document.getElementById("stepContinue");
const stepCount = document.getElementById("stepCount");
const stepBar = document.getElementById("stepBar");
const stepOfField = { packageType: 0, travellerCount: 1, callDate: 2, callTime: 2 };
let currentStep = 0;
let bookingStarted = false;

const trackBooking = (name, params = {}) => {
  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
};

// The pending auto-advance after a tap, so quick double taps can't skip steps.
let advanceTimer = 0;

const showStep = (requestedIndex, moveFocus = true) => {
  window.clearTimeout(advanceTimer);
  const index = Math.max(0, Math.min(requestedIndex, formSteps.length - 1));
  currentStep = index;
  formSteps.forEach((step, i) => {
    step.hidden = i !== index;
  });
  if (stepCount) stepCount.textContent = `Step ${index + 1} of ${formSteps.length}`;
  if (stepBar) stepBar.style.width = `${((index + 1) / formSteps.length) * 100}%`;
  if (stepBack) stepBack.hidden = index === 0;
  if (moveFocus) formSteps[index].querySelector("legend").focus();
  trackBooking("booking_step", { step_number: index + 1 });
};

const pressChoice = (group, value) => {
  group.querySelectorAll("[data-value]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.value === value));
  });
};

const dateFieldValue = (choiceValue) => {
  const day = new Date();
  if (choiceValue === "tomorrow") day.setDate(day.getDate() + 1);
  return getLocalISODate(day);
};

const callTimeChosen = () => allowedCallTimes.has(callTimeInput.value);
const callDayChosen = () => callDateInput.value !== "";

// Move on one step from the step the tap happened on. Taps within the short
// delay replace each other instead of adding up, and Back cancels the move.
const goToNextStep = () => {
  const fromStep = currentStep;
  if (fromStep >= formSteps.length - 1) return;
  window.clearTimeout(advanceTimer);
  advanceTimer = window.setTimeout(() => {
    if (currentStep === fromStep) showStep(fromStep + 1);
  }, 220);
};

if (bookingForm && formSteps.length) {
  // The form checks itself so every problem gets the same plain message.
  bookingForm.noValidate = true;

  bookingForm.querySelectorAll("[data-field]").forEach((group) => {
    group.addEventListener("click", (event) => {
      const button = event.target.closest("[data-value]");
      if (!button) return;

      const value = button.dataset.value;
      const field = group.dataset.field;
      pressChoice(group, value);

      if (!bookingStarted) {
        bookingStarted = true;
        trackBooking("booking_start");
      }

      if (field === "callDay") {
        callDatePickerWrap.hidden = value !== "pick";
        clearFieldError(callDateInput);

        if (value === "pick") {
          callDateInput.value = callDatePicker.value;
          callDatePicker.focus();
          return;
        }

        if (value === "flexible") {
          callDateInput.value = "Flexible";
          callTimeInput.value = "Any time";
          pressChoice(bookingForm.querySelector('[data-field="callTime"]'), "Any time");
          clearFieldError(callTimeInput);
          goToNextStep();
          return;
        }

        callDateInput.value = dateFieldValue(value);
        if (callTimeChosen()) goToNextStep();
        return;
      }

      const input = document.getElementById(field);
      input.value = value;
      clearFieldError(input);

      if (field === "callTime") {
        if (callDayChosen()) goToNextStep();
        return;
      }

      if (group.hasAttribute("data-advance")) goToNextStep();
    });
  });

  callDatePicker?.addEventListener("change", () => {
    callDateInput.value = callDatePicker.value;
    clearFieldError(callDateInput);
  });

  stepContinue?.addEventListener("click", () => {
    if (!callDayChosen()) {
      showFieldError(callDateInput, "Please choose a day, or pick Whenever suits you.");
      return;
    }
    if (!callTimeChosen()) {
      showFieldError(callTimeInput, "Please choose a time.");
      return;
    }
    showStep(3);
  });

  stepBack?.addEventListener("click", () => {
    if (currentStep > 0) showStep(currentStep - 1);
  });

  ["fullName", "phoneNumber"].forEach((id) => {
    const field = document.getElementById(id);
    field.addEventListener("input", () => clearFieldError(field));
  });

  // Point out a wrong digit count as soon as they leave the phone box.
  const phoneField = document.getElementById("phoneNumber");
  phoneField.addEventListener("blur", () => {
    const value = normalizeSingleLine(phoneField.value, 20);
    const problem = value ? checkPhoneNumber(value) : "";
    if (problem) showFieldError(phoneField, problem);
  });

  // "Reserve Premium" / "Reserve Elite" link to /contact?package=premium
  // (or elite): the package is already chosen, so start at step 2. Older links
  // and ads may still say package=standard, which is now Premium.
  const packageFromLink = {
    standard: "Premium Package - LKR 450,000",
    premium: "Premium Package - LKR 450,000",
    elite: "Elite Package - LKR 575,000",
  }[new URLSearchParams(location.search).get("package")];

  if (packageFromLink && allowedPackages.has(packageFromLink)) {
    document.getElementById("packageType").value = packageFromLink;
    pressChoice(bookingForm.querySelector('[data-field="packageType"]'), packageFromLink);
    showStep(1, false);
  } else {
    showStep(0, false);
  }

  bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (bookingSubmissionLocked) {
      return;
    }

    const fullName = normalizeSingleLine(document.getElementById("fullName").value, 80);
    const phoneNumber = normalizeSingleLine(document.getElementById("phoneNumber").value, 20);
    const packageType = document.getElementById("packageType").value;
    const travellerCount = document.getElementById("travellerCount").value;
    const callDate = callDateInput.value;
    const callTime = callTimeInput.value;
    const message = normalizeMessage(document.getElementById("message").value);
    const today = getLocalISODate();
    const latestCallDate = callDatePicker ? callDatePicker.max : "";
    const problems = [];

    if (!allowedPackages.has(packageType)) {
      problems.push(["packageType", "Please choose a package, or pick Not sure yet."]);
    }

    if (!allowedTravellerCounts.has(travellerCount)) {
      problems.push(["travellerCount", "Please choose how many people are travelling."]);
    }

    if (callDate !== "Flexible" && (!/^\d{4}-\d{2}-\d{2}$/.test(callDate) || callDate < today || (latestCallDate && callDate > latestCallDate))) {
      problems.push(["callDate", "Please choose a day from today up to a year ahead."]);
    }

    if (!allowedCallTimes.has(callTime)) {
      problems.push(["callTime", "Please choose a time for our call."]);
    }

    if (fullName.length < 2) {
      problems.push(["fullName", "Please type your name."]);
    }

    const phoneProblem = checkPhoneNumber(phoneNumber);
    if (phoneProblem) {
      problems.push(["phoneNumber", phoneProblem]);
    }

    bookingForm.querySelectorAll("[aria-invalid]").forEach(clearFieldError);

    if (problems.length) {
      problems.forEach(([id, text]) => showFieldError(document.getElementById(id), text));
      const firstId = problems[0][0];
      const firstField = document.getElementById(firstId);
      if (firstId in stepOfField) {
        showStep(stepOfField[firstId], false);
        formSteps[currentStep].querySelector("[data-value]").focus();
      } else {
        firstField.focus();
      }
      return;
    }

    const whatsappMessage = [
      hasDeparted()
        ? "Assalamu Alaikum, I would like to book a call about your next Umrah group."
        : "Assalamu Alaikum, I would like to book a call for the January 2027 Umrah group.",
      "",
      `Name: ${fullName}`,
      `Phone: ${phoneNumber}`,
      `Interested Package: ${packageType}`,
      `Number of People: ${travellerCount}`,
      `Preferred Call Date: ${callDate === "Flexible" ? "Whenever suits you" : callDate}`,
      `Preferred Call Time: ${callTime}`,
      `Message: ${message || "No additional message"}`,
    ].join("\n");

    const whatsappURL = new URL(`https://wa.me/${rahathWhatsAppNumber}`);
    whatsappURL.searchParams.set("text", whatsappMessage);

    bookingSubmissionLocked = true;
    unlockChime();
    if (bookingSubmit) {
      bookingSubmit.disabled = true;
      bookingSubmit.setAttribute("aria-busy", "true");
      bookingSubmit.textContent = "Sending...";
    }

    const saved = await sendLead({
      fullName,
      phoneNumber,
      packageType,
      travellerCount,
      callDate,
      callTime,
      message,
      extra: document.getElementById("formExtra")?.value || "",
    });

    if (bookingSubmit) {
      bookingSubmit.disabled = false;
      bookingSubmit.removeAttribute("aria-busy");
      bookingSubmit.textContent = "Request my call";
    }
    bookingSubmissionLocked = false;

    fillLeadConfirmation({ saved, fullName, phoneNumber, packageType, travellerCount, callDate, callTime, whatsappURL: whatsappURL.toString() });
    showLeadConfirmation(packageType, saved ? "Website" : "WhatsApp");
    if (saved) playChime();

    // Start again from the first question for anyone booking a second person.
    bookingForm.reset();
    callDatePickerWrap.hidden = true;
    bookingForm.querySelectorAll("[aria-pressed]").forEach((button) => button.setAttribute("aria-pressed", "false"));
    showStep(0, false);
  });
}

// ================= FOOTER INTERACTIONS =================

const footerYear = document.getElementById("footerYear");
const backToTop = document.getElementById("backToTop");

if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

if (backToTop) {
  backToTop.addEventListener("click", () => {
    if (window.rahathLenis) {
      window.rahathLenis.scrollTo(0);
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// The privacy note is folded away; links to it open it before scrolling.
const privacyNote = document.getElementById("privacy");

if (privacyNote) {
  if (window.location.hash === "#privacy") {
    privacyNote.open = true;
  }

  document.querySelectorAll('a[href="#privacy"]').forEach((link) => {
    link.addEventListener("click", () => {
      privacyNote.open = true;
    });
  });
}

// The office map on the contact page loads from Google only when someone
// scrolls close to it, so the page stays fast for everyone else.
const officeMap = document.getElementById("officeMap");

if (officeMap) {
  const loadOfficeMap = () => {
    const frame = document.createElement("iframe");
    frame.src = officeMap.dataset.mapSrc;
    frame.title = "Map showing the Rahath Tours & Travels office in Dehiwala";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    officeMap.replaceChildren(frame);
  };

  if ("IntersectionObserver" in window) {
    const officeMapObserver = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      officeMapObserver.disconnect();
      loadOfficeMap();
    }, { rootMargin: "400px 0px" });

    officeMapObserver.observe(officeMap);
  } else {
    loadOfficeMap();
  }
}

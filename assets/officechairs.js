const chairData = {
  netone: {
    name: "NetOne Ergonomic Office Chair",
    role: "Premium long-sitting recommendation",
    price: "Quote ready",
    note: "Best when the user prioritises long sitting and premium ergonomic support. Final sellable price and availability still need confirmation.",
    href: "chair-netone.html",
    visualClass: "chair-front"
  },
  xenon: {
    name: "Xenon Draughtsman",
    role: "Ergonomic elevated work recommendation",
    price: "Quote ready",
    note: "Best when the setup needs elevated work support with a more ergonomic posture. Price is a Pencil ergonomic range reference, not final Xenon pricing.",
    href: "chair-xenon.html",
    visualClass: "chair-back"
  },
  genesis: {
    name: "Genesis Range",
    role: "Executive office recommendation",
    price: "Confirm price",
    note: "Best for executive office feel and team or B2B procurement. Final pricing and source confirmation remain required.",
    href: "comparison.html",
    visualClass: ""
  }
};

function setupB2BMode() {
  const toggles = Array.from(document.querySelectorAll("[data-b2b-toggle]"));
  const copyTargets = Array.from(document.querySelectorAll("[data-consumer][data-b2b]"));
  const storedMode = window.localStorage.getItem("officechairs-mode");
  let isB2B = storedMode === "b2b";

  const applyMode = () => {
    document.body.classList.toggle("is-b2b", isB2B);
    toggles.forEach((toggle) => {
      toggle.setAttribute("aria-pressed", String(isB2B));
      toggle.setAttribute("aria-label", isB2B ? "Switch to personal chair mode" : "Switch to B2B procurement mode");
    });
    copyTargets.forEach((target) => {
      const nextCopy = isB2B ? target.getAttribute("data-b2b") : target.getAttribute("data-consumer");
      if (nextCopy) target.innerHTML = nextCopy;
    });
    window.localStorage.setItem("officechairs-mode", isB2B ? "b2b" : "personal");
    window.dispatchEvent(new CustomEvent("officechairs-mode-change", { detail: { isB2B } }));
  };

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      isB2B = !isB2B;
      applyMode();
    });
  });

  applyMode();
}

function setupFinderLoading() {
  const loading = document.querySelector("[data-finder-loading]");
  const main = document.querySelector("[data-finder-main]");
  const loadingText = document.querySelector("[data-loading-text]");
  if (!loading || !main || !loadingText) return;

  const states = ["loading .", "loading ..", "loading ..."];
  let index = 0;
  const interval = window.setInterval(() => {
    index = (index + 1) % states.length;
    loadingText.textContent = states[index];
  }, 460);

  window.setTimeout(() => {
    window.clearInterval(interval);
    loading.hidden = true;
    main.hidden = false;
    main.classList.add("is-revealed");
  }, 2300);
}

function setupQuiz() {
  const experience = document.querySelector("[data-quiz-experience]");
  const liveResult = document.querySelector("[data-current-recommendation]");
  if (!experience || !liveResult) return;

  const steps = Array.from(experience.querySelectorAll("[data-quiz-step]"));
  const markers = Array.from(experience.querySelectorAll("[data-step-marker]"));
  const markerLabels = [
    ["Work setting", "Sitting rhythm", "Work surface", "Procurement"],
    ["Quantity", "Workspace mix", "Range need", "Quote facts"]
  ];
  const progress = experience.querySelector("[data-quiz-progress]");
  const stepStatus = experience.querySelector("[data-step-status]");
  const backButton = experience.querySelector("[data-quiz-back]");
  const nextButton = experience.querySelector("[data-quiz-next]");
  const answers = {
    context: "desk",
    duration: "mixed",
    height: "standard",
    quantity: "single",
    quote: "standard",
    range: "netone"
  };
  let currentStep = 0;
  let isB2B = document.body.classList.contains("is-b2b");

  const quizContent = {
    personal: [
      {
        key: "context",
        label: "Step 01",
        title: "Where will the chair work hardest?",
        copy: "Start with the physical setting, not the product name. The recommendation changes when a chair has to support studio, counter, or executive procurement use.",
        layout: "",
        choices: [
          ["desk", "Desk", "Standard desk work", "For everyday office seating, focused work, and mixed task use."],
          ["studio", "Studio", "Elevated work surface", "For counters, draughting setups, and higher working planes."],
          ["executive", "Office", "Executive or team suite", "For leadership rooms, reception areas, or coordinated team buying."]
        ]
      },
      {
        key: "duration",
        label: "Step 02",
        title: "How long does the chair need to hold attention?",
        copy: "This is about work rhythm and support expectations. It keeps the guidance practical and avoids overclaiming posture outcomes.",
        layout: " two-up",
        choices: [
          ["mixed", "Mixed", "Short to mixed sessions", "Meetings, admin bursts, shared workstations, or varied use across the day."],
          ["long", "Extended", "Long sitting sessions", "Dedicated workstation use where adjustability and lasting comfort matter most."]
        ]
      },
      {
        key: "range",
        label: "Step 03",
        title: "What height does the workstation demand?",
        copy: "Seat height and foot support are often the first practical constraint. Choose the setup that most closely matches the workspace.",
        layout: " two-up",
        choices: [
          ["standard", "Standard", "Conventional desk height", "Typical office desks and task seating arrangements."],
          ["elevated", "Elevated", "Counter or draughting height", "Raised desks, reception counters, studios, and draughting benches."]
        ]
      },
      {
        key: "quantity",
        label: "Step 04",
        title: "Is this one chair or a coordinated purchase?",
        copy: "Quantity affects the next conversation: availability, configuration, delivery timing, and whether a quote should cover a team setup.",
        layout: " two-up",
        choices: [
          ["single", "Single", "One chair", "Personal workstation, home office, or single replacement chair."],
          ["team", "Team", "More than one chair", "Small office, procurement list, or matched chair requirements."]
        ]
      }
    ],
    b2b: [
      {
        key: "quantity",
        label: "Step 01",
        title: "How many chairs should the quote cover?",
        copy: "Start with the buying unit. Quantity sets the quoting route, stock check, and delivery conversation before individual preferences.",
        layout: "",
        choices: [
          ["team", "2-6", "Small team order", "A focused office refresh, startup team, or small department requirement."],
          ["team", "7-20", "Office fit-out batch", "A matched range for multiple workstations, offices, or mixed departments."],
          ["team", "20+", "Bulk procurement", "A rollout-style request that needs availability, lead time, and delivery coordination."]
        ]
      },
      {
        key: "context",
        label: "Step 02",
        title: "Which workspace mix drives the quote?",
        copy: "Pick the dominant use case so the shortlist is procurement-ready instead of personal-preference heavy.",
        layout: "",
        choices: [
          ["desk", "Task", "Desk workstations", "Dedicated task seating for teams doing daily computer-based work."],
          ["studio", "Counter", "Studio or counter stations", "Elevated surfaces, reception counters, labs, or draughting benches."],
          ["executive", "Front-of-house", "Executive and client areas", "Management offices, boardrooms, reception, and customer-facing spaces."]
        ]
      },
      {
        key: "height",
        label: "Step 03",
        title: "What range should be quoted first?",
        copy: "Choose the fastest quote direction. Details can be refined once quantity, finishes, and delivery timing are known.",
        layout: "",
        choices: [
          ["netone", "NetOne", "Ergonomic task range", "Standard-height team chairs with adjustable support and consistent workstation fit."],
          ["xenon", "Xenon", "Draughtsman range", "Higher work surfaces where foot support and seat height drive the quote."],
          ["genesis", "Genesis", "Executive range", "Premium offices, meeting rooms, or coordinated front-of-house seating."]
        ]
      },
      {
        key: "quote",
        label: "Step 04",
        title: "What does the buyer need next?",
        copy: "Keep it practical: the output should help request a fast, checked quote rather than read like a lifestyle quiz.",
        layout: " two-up",
        choices: [
          ["fast", "Fast quote", "Price and availability check", "Prioritise quote turnaround, lead time, and product-source confirmation."],
          ["spec", "Spec pack", "Range and room schedule", "Prioritise a structured shortlist for approval, room planning, or procurement review."]
        ]
      }
    ]
  };

  const getRecommendation = () => {
    const { context, duration, height, quantity, range } = answers;
    let match = chairData.netone;

    if (isB2B) {
      if (range === "xenon") return chairData.xenon;
      if (range === "genesis") return chairData.genesis;
      return chairData.netone;
    }

    if (height === "elevated" || context === "studio") match = chairData.xenon;
    if (context === "executive" || quantity === "team") match = chairData.genesis;
    if (duration === "long" && context !== "studio") match = chairData.netone;
    return match;
  };

  const renderRecommendation = () => {
    const match = getRecommendation();
    const recommendationMarkup = `
      <p class="label">${isB2B ? "Bulk quote direction" : "Current recommendation"}</p>
      <div class="recommendation-visual" aria-label="${match.name} image space">
        <div class="chair-mark ${match.visualClass}"><span></span></div>
      </div>
      <h2>${match.name}</h2>
      <p>${isB2B ? `Use this as the quote anchor for the current buying context. Confirm quantity, range mix, delivery timing, and availability before pricing is treated as final.` : match.note}</p>
      <p class="price">${match.price}</p>
      <a class="btn btn-primary" href="${isB2B ? "contact.html" : match.href}">${isB2B ? "Prepare bulk quote" : "Review recommendation"}</a>
    `;
    liveResult.innerHTML = recommendationMarkup;
  };

  const showStep = (stepIndex) => {
    currentStep = Math.max(0, Math.min(stepIndex, steps.length - 1));
    steps.forEach((step, index) => {
      const active = index === currentStep;
      step.hidden = !active;
      step.classList.toggle("is-active", active);
    });
    markers.forEach((marker, index) => {
      marker.classList.toggle("is-active", index === currentStep);
      marker.classList.toggle("is-complete", index < currentStep);
    });
    if (progress) progress.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
    if (stepStatus) stepStatus.textContent = `Step ${String(currentStep + 1).padStart(2, "0")} of ${String(steps.length).padStart(2, "0")}`;
    if (backButton) backButton.disabled = currentStep === 0;
    if (nextButton) nextButton.textContent = currentStep >= steps.length - 1 ? "Start again" : "Continue";
    renderRecommendation();
  };

  const bindChoices = () => {
    experience.querySelectorAll("[data-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.getAttribute("data-choice");
        const value = button.getAttribute("data-value");
        if (!key || !value) return;
        answers[key] = value;

        experience.querySelectorAll(`[data-choice="${key}"]`).forEach((choice) => {
          const selected = choice === button;
          choice.classList.toggle("is-selected", selected);
          choice.setAttribute("aria-checked", String(selected));
        });
        renderRecommendation();
      });
    });
  };

  const renderQuizContent = () => {
    const mode = isB2B ? "b2b" : "personal";
    if (isB2B) {
      Object.assign(answers, { context: "desk", duration: "mixed", height: "standard", quantity: "team", quote: "fast", range: "netone" });
    } else {
      Object.assign(answers, { context: "desk", duration: "mixed", height: "standard", quantity: "single", quote: "standard", range: "netone" });
    }

    steps.forEach((step, index) => {
      const content = quizContent[mode][index];
      const choices = content.choices.map(([value, kicker, title, copy], choiceIndex) => `
        <button class="choice-card ${choiceIndex === 0 ? "is-selected" : ""}" type="button" role="radio" aria-checked="${choiceIndex === 0}" data-choice="${content.key}" data-value="${value}">
          <span class="choice-kicker">${kicker}</span>
          <strong>${title}</strong>
          <span>${copy}</span>
        </button>
      `).join("");
      step.innerHTML = `
        <p class="eyebrow architectural-line">${content.label}</p>
        <h2>${content.title}</h2>
        <p>${content.copy}</p>
        <div class="choice-grid${content.layout}" role="radiogroup" aria-label="${content.title}">
          ${choices}
        </div>
      `;
    });

    markers.forEach((marker, index) => {
      const label = markerLabels[isB2B ? 1 : 0][index];
      marker.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span> ${label}`;
    });
    bindChoices();
    showStep(0);
  };

  if (backButton) {
    backButton.addEventListener("click", () => showStep(currentStep - 1));
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      if (currentStep === steps.length - 1) {
        showStep(0);
        return;
      }
      showStep(currentStep + 1);
    });
  }

  window.addEventListener("officechairs-mode-change", (event) => {
    isB2B = Boolean(event.detail && event.detail.isB2B);
    renderQuizContent();
  });

  renderQuizContent();
}

function setupCompareFilters() {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-range]");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter");
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      cards.forEach((card) => {
        const show = filter === "all" || card.getAttribute("data-range") === filter;
        card.hidden = !show;
      });
    });
  });
}

function setupContactForm() {
  const form = document.querySelector("[data-contact-form]");
  const output = document.querySelector("[data-contact-output]");
  if (!form || !output) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const quantity = Number(data.get("quantity") || 1);
    const route = quantity > 1 ? "Team quote prepared: quantity may affect range, configuration, and pricing." : "Single-chair advisory request prepared.";
    output.textContent = `${route} Product details, availability, warranty, and delivery timing will be confirmed before checkout.`;
  });
}

setupB2BMode();
setupFinderLoading();
setupQuiz();
setupCompareFilters();
setupContactForm();

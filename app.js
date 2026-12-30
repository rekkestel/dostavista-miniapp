(function () {
  "use strict";

  // =========================================================================
  // Core Data (derived from dostavista_bot & user partner offer)
  // =========================================================================
  const DEFAULT_REF_CODE = "7TFNENS";
  const MENTOR_USERNAME = "Feexees";

  const CITIES = [
    {
      name: "Новосибирск и Новосибирская область",
      shortName: "Новосибирск",
      format: "Пеший с 14 лет; авто и грузовик с 18 лет",
      ageTag: "14+ приоритет",
      ageStatus: "positive",
      supportsFoot: true,
      supportsAuto: true,
      highlight: true,
    },
    {
      name: "Москва и Московская область",
      shortName: "Москва",
      format: "Пеший с 14 лет; авто и грузовик с 18 лет",
      ageTag: "14+",
      ageStatus: "positive",
      supportsFoot: true,
      supportsAuto: true,
      highlight: false,
    },
    {
      name: "Санкт-Петербург и Ленинградская область",
      shortName: "Санкт-Петербург",
      format: "Пеший с 14 лет; авто и грузовик с 18 лет",
      ageTag: "14+",
      ageStatus: "positive",
      supportsFoot: true,
      supportsAuto: true,
      highlight: false,
    },
    {
      name: "Екатеринбург",
      shortName: "Екатеринбург",
      format: "Пеший с 14 лет; авто и грузовик с 18 лет",
      ageTag: "14+",
      ageStatus: "positive",
      supportsFoot: true,
      supportsAuto: true,
      highlight: false,
    },
    {
      name: "Казань",
      shortName: "Казань",
      format: "Пеший с 14 лет; авто и грузовик с 18 лет",
      ageTag: "14+",
      ageStatus: "positive",
      supportsFoot: true,
      supportsAuto: true,
      highlight: false,
    },
    {
      name: "Краснодар",
      shortName: "Краснодар",
      format: "Пеший с 14 лет; авто и грузовик с 18 лет",
      ageTag: "14+",
      ageStatus: "positive",
      supportsFoot: true,
      supportsAuto: true,
      highlight: false,
    },
    {
      name: "Ростов-на-Дону",
      shortName: "Ростов-на-Дону",
      format: "Пеший с 14 лет; авто и грузовик с 18 лет",
      ageTag: "14+",
      ageStatus: "positive",
      supportsFoot: true,
      supportsAuto: true,
      highlight: false,
    },
    {
      name: "Самара",
      shortName: "Самара",
      format: "Пеший с 14 лет; авто и грузовик с 18 лет",
      ageTag: "14+",
      ageStatus: "positive",
      supportsFoot: true,
      supportsAuto: true,
      highlight: false,
    },
    {
      name: "Уфа",
      shortName: "Уфа",
      format: "Пеший с 14 лет; авто и грузовик с 18 лет",
      ageTag: "14+",
      ageStatus: "positive",
      supportsFoot: true,
      supportsAuto: true,
      highlight: false,
    },
    {
      name: "Омск",
      shortName: "Омск",
      format: "Пеший с 14 лет; авто и грузовик с 18 лет",
      ageTag: "14+",
      ageStatus: "positive",
      supportsFoot: true,
      supportsAuto: true,
      highlight: false,
    },
    {
      name: "Красноярск",
      shortName: "Красноярск",
      format: "Пеший с 14 лет; авто и грузовик с 18 лет",
      ageTag: "14+",
      ageStatus: "positive",
      supportsFoot: true,
      supportsAuto: true,
      highlight: false,
    },
  ];

  const GUIDE_STEPS = [
    {
      id: "app",
      title: "Скачать приложение «Dostavista — курьер»",
      desc: "Доступно бесплатно в Google Play, App Store и RuStore (ссылки на Листе 4).",
    },
    {
      id: "sms",
      title: "Зарегистрироваться по номеру телефона",
      desc: "Нажми «Стать курьером / Регистрация», введи номер и подтверди его кодом из СМС.",
    },
    {
      id: "city",
      title: "Выбрать город и способ передвижения",
      desc: "Укажи свой город. Если тебе 14–17 лет — выбирай формат «Пеший».",
    },
    {
      id: "passport",
      title: "Пройти базовую проверку паспорта",
      desc: "Загрузи фото главной страницы, прописки и сделай селфи с паспортом по подсказкам.",
    },
    {
      id: "consent",
      title: "Прикрепить согласие родителей (для 14–17 лет)",
      desc: "Заполни бланк согласия по шаблону в приложении/поддержке и приложи фото паспорта родителя.",
    },
    {
      id: "npd",
      title: "Подключить самозанятость в «Мой налог»",
      desc: "По закону РФ самозанятость открывается с 14 лет. Налог списывается автоматически и открывает выгодные заказы.",
    },
    {
      id: "refcode",
      title: "Ввести реф-код и написать @Feexees",
      desc: "Вставь код при регистрации (или в разделе «Бонусы / Промокод») и напиши мне за гайдом и долей с бонуса.",
    },
  ];

  const PALETTE_BG = {
    professional: "#FAFAF9",
    warm: "#FAFAF9",
    muji: "#FAFAF9",
    bottega: "#FAFAF9",
    bloomberg: "#FAFAF9",
  };

  // =========================================================================
  // State
  // =========================================================================
  let tg = null;
  let mainButtonBound = false;

  function getTg() {
    return window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  }

  function isInsideTelegram(app) {
    if (!app) return false;
    return Boolean(app.initData || (app.platform && app.platform !== "unknown"));
  }

  const state = {
    refCode: DEFAULT_REF_CODE,
    activeTab: "overview",
    selectedCity: "Новосибирск",
    cityFilter: "all",
    cityQuery: "",
    ageGroup: 14,
    transportMode: "foot",
    orderRate: 240,
    ordersCount: 7,
    completedSteps: loadCompletedSteps(),
    palette: loadPalette(),
  };

  function resolveRefCode() {
    const activeTg = getTg();
    const params = new URLSearchParams(window.location.search);
    const urlCode = (params.get("ref") || "").trim();
    if (urlCode && /^[A-Za-z0-9_-]{3,24}$/.test(urlCode)) {
      return urlCode.toUpperCase();
    }
    const startParam = activeTg && activeTg.initDataUnsafe && activeTg.initDataUnsafe.start_param
      ? String(activeTg.initDataUnsafe.start_param).trim()
      : "";
    if (startParam && /^[A-Za-z0-9_-]{3,24}$/.test(startParam)) {
      return startParam.toUpperCase();
    }
    if (typeof window.__INIT_REF_CODE__ === "string" && /^[A-Za-z0-9_-]{3,24}$/.test(window.__INIT_REF_CODE__.trim())) {
      return window.__INIT_REF_CODE__.trim().toUpperCase();
    }
    return DEFAULT_REF_CODE;
  }

  function loadCompletedSteps() {
    try {
      const raw = localStorage.getItem("dv_guide_steps_v1");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveCompletedSteps() {
    try {
      localStorage.setItem("dv_guide_steps_v1", JSON.stringify(state.completedSteps));
    } catch (_) {
      // Ignore storage quota / private mode restrictions
    }
  }

  function loadPalette() {
    try {
      const saved = localStorage.getItem("dv_palette_v1");
      return saved && PALETTE_BG[saved] ? saved : "professional";
    } catch (_) {
      return "professional";
    }
  }

  function savePalette(name) {
    try {
      localStorage.setItem("dv_palette_v1", name);
    } catch (_) {
      // Ignore storage errors
    }
  }

  // =========================================================================
  // Telegram Mini App Integration
  // =========================================================================
  function haptic(kind, value) {
    if (!tg || !tg.HapticFeedback) return;
    try {
      if (kind === "impact") tg.HapticFeedback.impactOccurred(value || "light");
      else if (kind === "notify") tg.HapticFeedback.notificationOccurred(value || "success");
      else if (kind === "selection") tg.HapticFeedback.selectionChanged();
    } catch (_) {
      // Safe fallback
    }
  }

  function openExternalUrl(url) {
    if (tg && typeof tg.openLink === "function") {
      tg.openLink(url);
      return true;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    return true;
  }

  function openTelegramLink(url) {
    if (tg && typeof tg.openTelegramLink === "function") {
      tg.openTelegramLink(url);
      return true;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    return true;
  }

  function syncTelegramChrome() {
    tg = getTg();
    if (!tg) return;
    try {
      tg.ready();
      tg.expand();

      const styles = getComputedStyle(document.body);
      const primary = styles.getPropertyValue("--primary").trim() || "#1B2A4A";
      const headerText = styles.getPropertyValue("--header-text").trim() || "#FFFFFF";
      const bg = PALETTE_BG[state.palette] || "#FAFAF9";

      if (typeof tg.setHeaderColor === "function") tg.setHeaderColor(bg);
      if (typeof tg.setBackgroundColor === "function") tg.setBackgroundColor(bg);

      if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
        const u = tg.initDataUnsafe.user;
        const chip = document.getElementById("tgUserChip");
        if (chip) {
          const label = u.username ? "@" + u.username : (u.first_name || "Telegram");
          chip.textContent = label;
          chip.hidden = false;
        }
      }

      const inTg = isInsideTelegram(tg);
      if (inTg && tg.MainButton) {
        if (!mainButtonBound) {
          tg.MainButton.onClick(() => {
            if (state.activeTab === "download") {
              openTelegramLink(getMentorUrl());
            } else {
              handleCopyRefCode();
            }
          });
          mainButtonBound = true;
        }
        updateMainButton(primary, headerText);
      }

      // Hide web fallback bar inside real Telegram client where MainButton is rendered
      const webBar = document.getElementById("stickyWebBar");
      if (webBar) {
        webBar.hidden = inTg;
      }
    } catch (_) {
      // Keep running smoothly outside Telegram
    }
  }

  function updateMainButton(primaryColor, textColor) {
    if (!isInsideTelegram(tg) || !tg.MainButton) return;
    const styles = getComputedStyle(document.body);
    const btnColor = primaryColor || styles.getPropertyValue("--primary").trim() || "#1B2A4A";
    const btnTextColor = textColor || styles.getPropertyValue("--header-text").trim() || "#FFFFFF";

    tg.MainButton.setParams({
      text: state.activeTab === "download"
        ? "Написать @Feexees в Telegram"
        : "Скопировать код " + state.refCode,
      color: btnColor,
      text_color: btnTextColor,
      is_active: true,
      is_visible: true,
    });
  }

  // =========================================================================
  // UI Synchronization & Rendering
  // =========================================================================
  function applyPalette(paletteName) {
    state.palette = PALETTE_BG[paletteName] ? paletteName : "professional";
    document.body.setAttribute("data-palette", state.palette);
    const select = document.getElementById("paletteSelect");
    if (select) select.value = state.palette;
    savePalette(state.palette);
    syncTelegramChrome();
  }

  function renderRefCodes() {
    ["kpiRefCode", "refCodeMain", "refCodeFinal", "footerRefCode", "stickyRefCode"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = state.refCode;
    });
  }

  function switchTab(tabName) {
    const valid = ["overview", "cities", "guide", "download"];
    if (!valid.includes(tabName)) return;
    state.activeTab = tabName;

    document.querySelectorAll(".sheet-tab").forEach((btn) => {
      const active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".sheet-panel").forEach((panel) => {
      const active = panel.id === "tab-" + tabName;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });

    const refMap = {
      overview: "B2:D18",
      cities: "B2:D32",
      guide: "B2:D24",
      download: "B2:D16",
    };
    const cellRefEl = document.getElementById("sheetCellRef");
    if (cellRefEl) cellRefEl.textContent = refMap[tabName] || "B2:D18";

    haptic("selection");
    updateMainButton();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function copyViaTextarea(text) {
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) resolve();
        else reject(new Error("copy failed"));
      } catch (err) {
        document.body.removeChild(ta);
        reject(err);
      }
    });
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => copyViaTextarea(text));
    }
    return copyViaTextarea(text);
  }

  function handleCopyRefCode() {
    copyTextToClipboard(state.refCode)
      .then(() => {
        haptic("notify", "success");
        const msg = "Код " + state.refCode + " скопирован — вставь при регистрации или в разделе «Бонусы / Промокод».";
        ["copyStatusOverview", "copyStatusFinal"].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.textContent = msg;
        });
        if (tg && tg.MainButton && state.activeTab !== "download") {
          tg.MainButton.setText("Код " + state.refCode + " скопирован ✓");
          setTimeout(() => updateMainButton(), 2200);
        }
      })
      .catch(() => {
        haptic("notify", "error");
        const fallback = "Выдели код вручную: " + state.refCode;
        ["copyStatusOverview", "copyStatusFinal"].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.textContent = fallback;
        });
      });
  }

  function renderCities() {
    const tbody = document.getElementById("citiesTableBody");
    if (!tbody) return;
    const query = state.cityQuery.trim().toLowerCase();

    const filtered = CITIES.filter((c) => {
      if (state.cityFilter === "foot" && !c.supportsFoot) return false;
      if (state.cityFilter === "auto" && !c.supportsAuto) return false;
      if (query && !c.name.toLowerCase().includes(query)) return false;
      return true;
    });

    tbody.innerHTML = "";
    if (!filtered.length) {
      const tr = document.createElement("tr");
      tr.innerHTML = '<td colspan="3" class="col-text">Город не найден. Проверь наличие твоего города напрямую в приложении «Dostavista — курьер».</td>';
      tbody.appendChild(tr);
      return;
    }

    filtered.forEach((city) => {
      const tr = document.createElement("tr");
      tr.classList.add("is-clickable-row");
      if (city.shortName === state.selectedCity) {
        tr.classList.add("is-highlighted-row");
      }

      const tdName = document.createElement("td");
      tdName.className = "cell-label";
      tdName.textContent = city.name;

      const tdFormat = document.createElement("td");
      let displayTag = city.ageTag;
      let pillClass = "status-neutral";
      if (state.cityFilter === "foot") {
        tdFormat.textContent = "Пеший и общественный транспорт (с 14 лет, согласие родителей до 18)";
        displayTag = "С 14 лет";
        pillClass = "status-positive";
      } else if (state.cityFilter === "auto") {
        tdFormat.textContent = "Легковой автомобиль или грузовик (с 18 лет, права по правилам сервиса)";
        displayTag = "С 18 лет";
        pillClass = "status-warning";
      } else {
        tdFormat.textContent = city.format;
      }

      const tdStatus = document.createElement("td");
      tdStatus.className = "col-status";
      const badge = document.createElement("span");
      badge.className = "status-pill " + (city.shortName === state.selectedCity ? "status-positive" : pillClass);
      badge.textContent = city.shortName === state.selectedCity ? "Выбран ✓" : displayTag;
      tdStatus.appendChild(badge);

      tr.appendChild(tdName);
      tr.appendChild(tdFormat);
      tr.appendChild(tdStatus);

      tr.addEventListener("click", () => {
        state.selectedCity = city.shortName;
        haptic("impact", "light");
        renderCities();
        renderMentorDraft();
      });

      tbody.appendChild(tr);
    });

    const selectedCell = document.getElementById("selectedCityCell");
    if (selectedCell) selectedCell.textContent = state.selectedCity;
  }

  function formatRub(val) {
    return Math.round(val).toLocaleString("ru-RU") + " ₽";
  }

  function updateCalculator() {
    const ageButtons = document.querySelectorAll("#calcAgeGroup .seg-btn");
    const modeButtons = document.querySelectorAll("#calcModeGroup .seg-btn");
    const rateButtons = document.querySelectorAll("#calcRateGroup .seg-btn");
    const notice = document.getElementById("calcNotice");

    ageButtons.forEach((b) => {
      b.classList.toggle("is-active", Number(b.getAttribute("data-age")) === state.ageGroup);
    });

    // Enforce 18+ rule for auto/cargo mode
    if (state.ageGroup === 14 && state.transportMode === "auto") {
      state.transportMode = "foot";
    }

    modeButtons.forEach((b) => {
      const m = b.getAttribute("data-mode");
      if (m === "auto") {
        b.disabled = state.ageGroup === 14;
      }
      b.classList.toggle("is-active", m === state.transportMode);
    });

    if (notice) {
      if (state.ageGroup === 14) {
        notice.hidden = false;
        notice.textContent = "Для 14–17 лет доступен только пеший формат и общественный транспорт; для авто/грузовика нужно 18+.";
      } else {
        notice.hidden = true;
      }
    }

    rateButtons.forEach((b) => {
      b.classList.toggle("is-active", Number(b.getAttribute("data-rate")) === state.orderRate);
    });

    const modeMultiplier = state.transportMode === "auto" ? 1.45 : 1.0;
    const effectiveRate = Math.round(state.orderRate * modeMultiplier);
    const gross = effectiveRate * state.ordersCount;
    const tax = Math.round(gross * 0.05); // Средний ориентир между 4% и 6% НПД
    const net = gross - tax;
    const monthEstimate = net * 12;

    const ordersLabel = document.getElementById("ordersCountLabel");
    if (ordersLabel) ordersLabel.textContent = state.ordersCount + " заказов";

    const ordersDesc = document.getElementById("calcOrdersDesc");
    if (ordersDesc) {
      ordersDesc.textContent =
        state.ordersCount <= 5
          ? "Короткий выход после учёбы (2–3 часа)"
          : state.ordersCount <= 9
          ? "Стандартная смена (4–6 часов)"
          : "Плотная смена выходного дня (7–10 часов)";
    }

    const rateDesc = document.getElementById("calcRateDesc");
    if (rateDesc) {
      if (state.orderRate === 110) rateDesc.textContent = "Базовые минимальные заказы подряд";
      else if (state.orderRate === 240) rateDesc.textContent = "Отбор выгодных точек (стратегия @Feexees)";
      else rateDesc.textContent = "Цепочки адресов / часы пик / высокий спрос";
    }

    document.getElementById("calcOrdersVal").textContent = state.ordersCount + " шт.";
    document.getElementById("calcRateVal").textContent = formatRub(effectiveRate);
    document.getElementById("calcGrossVal").textContent = formatRub(gross);
    document.getElementById("calcTaxVal").textContent = "-" + formatRub(tax);
    document.getElementById("calcNetVal").textContent = formatRub(net);
    document.getElementById("calcMonthVal").textContent = formatRub(monthEstimate);
  }

  function renderGuideSteps() {
    const tbody = document.getElementById("guideStepsBody");
    if (!tbody) return;
    tbody.innerHTML = "";

    GUIDE_STEPS.forEach((step, idx) => {
      const done = state.completedSteps.includes(step.id);
      const tr = document.createElement("tr");
      if (done) tr.classList.add("is-step-done");

      const tdNum = document.createElement("td");
      tdNum.className = "col-check";
      const numBadge = document.createElement("span");
      numBadge.className = "step-num-badge";
      numBadge.textContent = String(idx + 1);
      tdNum.appendChild(numBadge);

      const tdText = document.createElement("td");
      const titleEl = document.createElement("div");
      titleEl.className = "cell-label step-title-text";
      titleEl.textContent = step.title;
      const descEl = document.createElement("div");
      descEl.style.color = "var(--neutral-600)";
      descEl.style.fontSize = "12px";
      descEl.style.marginTop = "2px";
      descEl.textContent = step.id === "refcode"
        ? "Вставь код " + state.refCode + " при регистрации или в разделе «Бонусы / Промокод» и напиши @Feexees."
        : step.desc;
      tdText.appendChild(titleEl);
      tdText.appendChild(descEl);

      const tdBtn = document.createElement("td");
      tdBtn.className = "col-status";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "step-check-btn" + (done ? " is-done" : "");
      btn.textContent = done ? "Готово ✓" : "Отметить";
      btn.addEventListener("click", () => {
        toggleGuideStep(step.id);
      });
      tdBtn.appendChild(btn);

      tr.appendChild(tdNum);
      tr.appendChild(tdText);
      tr.appendChild(tdBtn);
      tbody.appendChild(tr);
    });

    const total = GUIDE_STEPS.length;
    const count = state.completedSteps.filter((id) => GUIDE_STEPS.some((s) => s.id === id)).length;
    const pct = Math.round((count / total) * 100);

    const label = document.getElementById("guideProgressLabel");
    if (label) label.textContent = count + " / " + total + " шагов";
    const bar = document.getElementById("guideProgressBar");
    if (bar) bar.style.width = pct + "%";
    const footPct = document.getElementById("guideFooterPercent");
    if (footPct) footPct.textContent = pct + "%";
  }

  function toggleGuideStep(stepId) {
    const idx = state.completedSteps.indexOf(stepId);
    if (idx === -1) {
      state.completedSteps.push(stepId);
      haptic("notify", "success");
    } else {
      state.completedSteps.splice(idx, 1);
      haptic("impact", "light");
    }
    saveCompletedSteps();
    renderGuideSteps();
  }

  function getMentorMessageText() {
    const ageLabel = state.ageGroup === 14 ? "14–17 лет" : "18+ лет";
    return (
      "Привет! Регистрируюсь в Достависте по твоему реферальному коду " +
      state.refCode +
      ". Город: " +
      state.selectedCity +
      ", возраст: " +
      ageLabel +
      ". Подскажи советы по быстрым заказам и условиям бонуса!"
    );
  }

  function getMentorUrl() {
    return "https://t.me/" + MENTOR_USERNAME + "?text=" + encodeURIComponent(getMentorMessageText());
  }

  function renderMentorDraft() {
    const preview = document.getElementById("dmDraftPreview");
    if (preview) preview.textContent = getMentorMessageText();
    const url = getMentorUrl();
    const openBtn = document.getElementById("openMentorBtn");
    if (openBtn) openBtn.href = url;
    document.querySelectorAll(".js-mentor-link").forEach((a) => {
      a.href = url;
    });
  }

  // =========================================================================
  // Event Wiring
  // =========================================================================
  function bindEvents() {
    // Tabs
    document.querySelectorAll(".sheet-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        switchTab(tabBtn.getAttribute("data-tab"));
      });
    });

    // Cross-sheet jump buttons
    document.querySelectorAll(".js-goto-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.getAttribute("data-target"));
      });
    });

    // Copy referral code triggers
    document.querySelectorAll("[data-copy-ref]").forEach((btn) => {
      btn.addEventListener("click", handleCopyRefCode);
    });

    // Palette switcher
    const paletteSelect = document.getElementById("paletteSelect");
    if (paletteSelect) {
      paletteSelect.addEventListener("change", (e) => {
        haptic("selection");
        applyPalette(e.target.value);
      });
    }

    // City search & filters
    const citySearch = document.getElementById("citySearch");
    if (citySearch) {
      citySearch.addEventListener("input", (e) => {
        state.cityQuery = e.target.value;
        renderCities();
      });
    }

    document.querySelectorAll("[data-city-filter]").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.cityFilter = pill.getAttribute("data-city-filter");
        document.querySelectorAll("[data-city-filter]").forEach((p) => {
          p.classList.toggle("is-active", p === pill);
        });
        haptic("selection");
        renderCities();
      });
    });

    // Calculator controls
    document.querySelectorAll("#calcAgeGroup .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.ageGroup = Number(btn.getAttribute("data-age"));
        haptic("selection");
        updateCalculator();
        renderMentorDraft();
      });
    });

    document.querySelectorAll("#calcModeGroup .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        state.transportMode = btn.getAttribute("data-mode");
        haptic("selection");
        updateCalculator();
      });
    });

    document.querySelectorAll("#calcRateGroup .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.orderRate = Number(btn.getAttribute("data-rate"));
        haptic("selection");
        updateCalculator();
      });
    });

    const ordersSlider = document.getElementById("ordersSlider");
    if (ordersSlider) {
      ordersSlider.addEventListener("input", (e) => {
        state.ordersCount = Number(e.target.value);
        updateCalculator();
      });
    }

    // Guide reset
    const resetGuideBtn = document.getElementById("resetGuideBtn");
    if (resetGuideBtn) {
      resetGuideBtn.addEventListener("click", () => {
        state.completedSteps = [];
        saveCompletedSteps();
        haptic("impact", "light");
        renderGuideSteps();
      });
    }

    // Copy DM text
    const copyDmBtn = document.getElementById("copyDmBtn");
    if (copyDmBtn) {
      copyDmBtn.addEventListener("click", () => {
        copyTextToClipboard(getMentorMessageText()).then(() => {
          haptic("notify", "success");
          copyDmBtn.textContent = "Текст скопирован ✓";
          setTimeout(() => {
            copyDmBtn.textContent = "Скопировать текст";
          }, 2200);
        });
      });
    }

    // Safe external links inside Telegram WebView
    document.querySelectorAll(".js-ext-link").forEach((a) => {
      a.addEventListener("click", (e) => {
        if (isInsideTelegram(tg) && typeof tg.openLink === "function") {
          e.preventDefault();
          openExternalUrl(a.href);
        }
      });
    });

    // Safe Telegram links inside Telegram WebView
    document.querySelectorAll(".js-tg-link, .js-mentor-link, #openMentorBtn").forEach((a) => {
      a.addEventListener("click", (e) => {
        if (isInsideTelegram(tg) && typeof tg.openTelegramLink === "function") {
          e.preventDefault();
          openTelegramLink(a.href);
        }
      });
    });
  }

  window.__onTgSdkLoad = function () {
    const resolved = resolveRefCode();
    if (resolved !== state.refCode) {
      state.refCode = resolved;
      renderRefCodes();
      renderGuideSteps();
      renderMentorDraft();
    }
    syncTelegramChrome();
  };

  // =========================================================================
  // Init
  // =========================================================================
  tg = getTg();
  state.refCode = resolveRefCode();
  applyPalette(state.palette);
  renderRefCodes();
  renderCities();
  updateCalculator();
  renderGuideSteps();
  renderMentorDraft();
  bindEvents();
  syncTelegramChrome();
})();

(function () {
  "use strict";

  const D = window.WIGILIA || {};
  const S = D.sources || {};

  /* ---------------- helpers ---------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function shortHost(src) {
    try {
      const u = new URL(src.url);
      const host = u.hostname.replace(/^www\./, "");
      return /\.pdf$/i.test(u.pathname) ? host + " (PDF)" : host;
    } catch (e) {
      return src.label;
    }
  }

  function sourceLink(key, labelPrefix, className, fullLabel) {
    const src = S[key];
    if (!src) return null;
    const prefix = labelPrefix || "";
    const a = el("a", className || "", prefix + (fullLabel ? src.label : shortHost(src)));
    a.href = src.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.title = prefix + src.label;
    a.setAttribute("aria-label", prefix + src.label);
    return a;
  }

  function normalize(str) {
    return String(str)
      .toLowerCase()
      .replace(/ł/g, "l")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const memory = new Map();

  function store(key, value) {
    if (value === undefined) return memory.has(key) ? memory.get(key) : null;
    memory.set(key, String(value));
    return null;
  }

  function externalIcon() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h4");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.6");
    svg.appendChild(path);
    return svg;
  }

  /* ---------------- theme & sound ---------------- */
  const root = document.documentElement;
  const btnTheme = $("#btn-theme");
  const btnMusic = $("#btn-music");
  const btnSfx = $("#btn-sfx");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (btnTheme) {
      btnTheme.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btnTheme.title = theme === "dark" ? "Włącz tryb jasny" : "Włącz tryb ciemny";
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0d1411" : "#f7f2e7");
  }

  const savedTheme = store("wigilia-theme");
  const systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (systemDark ? "dark" : "light"));

  if (btnTheme) {
    btnTheme.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      store("wigilia-theme", next);
      if (window.AudioEngine) window.AudioEngine.effect("toggle");
    });
  }

  const musicPref = store("wigilia-music") === "1";
  const sfxPref = store("wigilia-sfx") !== "0";

  function paintSound() {
    if (btnMusic) btnMusic.setAttribute("aria-pressed", window.AudioEngine.isMusicOn() ? "true" : "false");
    if (btnSfx) btnSfx.setAttribute("aria-pressed", window.AudioEngine.isSfxOn() ? "true" : "false");
  }

  if (window.AudioEngine) {
    window.AudioEngine.setSfx(sfxPref);
    paintSound();
    if (btnMusic) {
      btnMusic.addEventListener("click", () => {
        const on = window.AudioEngine.setMusic(!window.AudioEngine.isMusicOn());
        store("wigilia-music", on ? "1" : "0");
        paintSound();
        if (on) window.AudioEngine.effect("toggle");
      });
    }
    if (btnSfx) {
      btnSfx.addEventListener("click", () => {
        const next = !window.AudioEngine.isSfxOn();
        window.AudioEngine.setSfx(next);
        store("wigilia-sfx", next ? "1" : "0");
        paintSound();
        if (next) window.AudioEngine.effect("click");
      });
    }
    // preferencja muzyki wymaga gestu użytkownika – uruchamiamy po pierwszym kliknięciu
    if (musicPref) {
      const startOnGesture = () => {
        if (!window.AudioEngine.isMusicOn() && store("wigilia-music") === "1") {
          window.AudioEngine.setMusic(true);
          paintSound();
        }
        window.removeEventListener("pointerdown", startOnGesture);
        window.removeEventListener("keydown", startOnGesture);
      };
      window.addEventListener("pointerdown", startOnGesture, { once: false });
      window.addEventListener("keydown", startOnGesture);
    }
  }

  /* ---------------- facts ---------------- */
  const factSources = $("#fact-sources");
  const factRecipes = $("#fact-recipes");
  if (factSources) {
    const used = new Set();
    const banks = [D.quiz, D.countryItems, D.myths, D.recipes, D.traditions, D.materials, D.communities];
    banks.forEach((bank) => {
      (bank || []).forEach((item) => {
        ["src", "src2", "link"].forEach((k) => {
          if (item && item[k] && S[item[k]]) used.add(item[k]);
        });
      });
    });
    factSources.textContent = String(used.size);
  }
  if (factRecipes) factRecipes.textContent = String((D.recipes || []).length);

  /* ---------------- recipes ---------------- */
  const recipeGrid = $("#recipe-grid");
  const recipeEmpty = $("#recipe-empty");
  const recipeCount = $("#recipe-count");
  const recipeSearch = $("#recipe-search");
  const chipWrap = $("#recipe-chips");
  let activeTag = "wszystkie";

  function buildChips() {
    if (!chipWrap) return;
    (D.recipeTags || ["wszystkie"]).forEach((tag) => {
      const b = el("button", "chip" + (tag === activeTag ? " is-active" : ""), tag);
      b.type = "button";
      b.setAttribute("aria-pressed", tag === activeTag ? "true" : "false");
      b.addEventListener("click", () => {
        activeTag = tag;
        $$(".chip", chipWrap).forEach((c) => {
          const on = c === b;
          c.classList.toggle("is-active", on);
          c.setAttribute("aria-pressed", on ? "true" : "false");
        });
        if (window.AudioEngine) window.AudioEngine.effect("click");
        renderRecipes();
      });
      chipWrap.appendChild(b);
    });
  }

  function recipeMatches(item, q) {
    if (!q) return true;
    const hay = normalize([item.name, item.country, item.note, (item.tags || []).join(" ")].join(" "));
    return q.split(/\s+/).filter(Boolean).every((part) => hay.indexOf(part) !== -1);
  }

  function renderRecipes() {
    if (!recipeGrid) return;
    const q = normalize((recipeSearch && recipeSearch.value) || "").trim();
    const items = (D.recipes || []).filter((item) => {
      const tagOk = activeTag === "wszystkie" || (item.tags || []).indexOf(activeTag) !== -1;
      return tagOk && recipeMatches(item, q);
    });

    recipeGrid.textContent = "";
    items.forEach((item) => {
      const card = el("article", "recipe-card");
      const pill = el("span", "pill" + (item.type === "opis" ? " is-opis" : ""), item.type);
      card.appendChild(pill);
      card.appendChild(el("h3", "", item.name));
      card.appendChild(el("p", "recipe-meta", item.country + " · " + (item.tags || []).join(", ")));
      card.appendChild(el("p", "recipe-note", item.note));

      const link = sourceLink(item.src, "Otwórz: ", "card-link");
      if (link) {
        link.appendChild(externalIcon());
        card.appendChild(link);
      }
      if (item.src2) {
        const second = sourceLink(item.src2, "Drugie źródło: ", "card-link");
        if (second) card.appendChild(second);
      }
      recipeGrid.appendChild(card);
    });

    if (recipeCount) recipeCount.textContent = items.length + " z " + (D.recipes || []).length + " pozycji";
    if (recipeEmpty) recipeEmpty.hidden = items.length !== 0;
  }

  buildChips();
  renderRecipes();
  if (recipeSearch) recipeSearch.addEventListener("input", renderRecipes);

  /* ---------------- traditions ---------------- */
  function renderTraditions() {
    const pl = $("#trad-polska");
    const world = $("#trad-swiat");
    if (!pl || !world) return;
    (D.traditions || []).forEach((t) => {
      const card = el("article", "trad-card");
      card.appendChild(el("h4", "", t.title));
      card.appendChild(el("p", "", t.text));
      const link = sourceLink(t.src, "Źródło: ", "card-link");
      if (link) card.appendChild(link);
      if (t.src2) {
        const second = sourceLink(t.src2, "Także: ", "card-link");
        if (second) card.appendChild(second);
      }
      (t.group === "Polska" ? pl : world).appendChild(card);
    });
  }
  renderTraditions();

  /* ---------------- materials ---------------- */
  function renderMaterials() {
    const host = $("#material-groups");
    if (!host) return;
    const groups = {};
    (D.materials || []).forEach((m) => {
      groups[m.group] = groups[m.group] || [];
      groups[m.group].push(m);
    });
    Object.keys(groups).forEach((group) => {
      const section = el("div", "material-group");
      section.appendChild(el("h3", "group-title", group));
      const list = el("div", "material-list");
      groups[group].forEach((m) => {
        const card = el("article", "material");
        card.appendChild(el("span", "badge", m.badge));
        card.appendChild(el("h4", "", m.title));
        card.appendChild(el("p", "", m.text));
        const primaryKey = m.link || m.src;
        const link = sourceLink(primaryKey, "Otwórz: ", "card-link");
        if (link) {
          link.appendChild(externalIcon());
          card.appendChild(link);
        }
        if (m.link && m.src && m.link !== m.src) {
          const second = sourceLink(m.src, "Opis publikacji: ", "card-link");
          if (second) card.appendChild(second);
        }
        list.appendChild(card);
      });
      section.appendChild(list);
      host.appendChild(section);
    });
  }
  renderMaterials();

  /* ---------------- communities ---------------- */
  function renderCommunities() {
    const host = $("#community-grid");
    if (!host) return;
    (D.communities || []).forEach((c) => {
      const card = el("article", "community-card");
      card.appendChild(el("span", "kind", c.kind));
      card.appendChild(el("h3", "", c.name));
      card.appendChild(el("p", "", c.text));
      const link = sourceLink(c.src, "Przejdź: ", "card-link");
      if (link) {
        link.appendChild(externalIcon());
        card.appendChild(link);
      }
      host.appendChild(card);
    });
  }
  renderCommunities();

  /* ---------------- game ---------------- */
  const MODES = {
    quiz: { label: "Quiz wiedzy", size: 8 },
    country: { label: "Kraj i tradycja", size: 6 },
    myth: { label: "Prawda czy mit", size: 6 },
  };

  let mode = "quiz";
  let round = [];
  let index = 0;
  let score = 0;
  let correctCount = 0;
  let streak = 0;
  let answered = false;

  const hudMode = $("#hud-mode");
  const hudProgress = $("#hud-progress");
  const hudScore = $("#hud-score");
  const hudStreak = $("#hud-streak");
  const hudBest = $("#hud-best");
  const progressBar = $("#progress-bar");
  const stage = $("#stage");
  const stageEnd = $("#stage-end");
  const stageKicker = $("#stage-kicker");
  const stageQuestion = $("#stage-question");
  const answersHost = $("#answers");
  const feedback = $("#feedback");
  const btnNext = $("#btn-next");
  const btnRestart = $("#btn-restart");
  const btnAgain = $("#btn-again");

  function bestKey(m) { return "wigilia-best-" + m; }

  function paintHud() {
    if (hudMode) hudMode.textContent = MODES[mode].label;
    if (hudProgress) hudProgress.textContent = Math.min(index + 1, round.length) + " / " + round.length;
    if (hudScore) hudScore.textContent = String(score);
    if (hudStreak) hudStreak.textContent = String(streak);
    if (hudBest) {
      const best = store(bestKey(mode));
      hudBest.textContent = best ? best + " pkt" : "–";
    }
    if (progressBar) progressBar.style.width = Math.round((index / Math.max(round.length, 1)) * 100) + "%";
  }

  function buildRound() {
    if (mode === "quiz") {
      round = shuffle(D.quiz || []).slice(0, MODES.quiz.size).map((q) => {
        const correctText = q.a[q.correct];
        const choices = shuffle(q.a);
        return {
          kicker: "Quiz wiedzy",
          question: q.q,
          choices,
          correct: choices.indexOf(correctText),
          why: q.why,
          src: q.src,
        };
      });
    } else if (mode === "country") {
      const pool = D.countries || [];
      round = shuffle(D.countryItems || []).slice(0, MODES.country.size).map((item) => {
        const others = shuffle(pool.filter((c) => c !== item.answer)).slice(0, 3);
        const choices = shuffle(others.concat(item.answer));
        return {
          kicker: "Kraj i tradycja · wskaż kraj",
          question: item.clue,
          choices,
          correct: choices.indexOf(item.answer),
          why: item.why,
          src: item.src,
          src2: item.src2,
        };
      });
    } else {
      round = shuffle(D.myths || []).slice(0, MODES.myth.size).map((item) => {
        const choices = ["Prawda", "Mit"];
        return {
          kicker: "Prawda czy mit",
          question: item.statement,
          choices,
          correct: item.isTrue ? 0 : 1,
          why: item.why,
          src: item.src,
        };
      });
    }
    index = 0;
    score = 0;
    correctCount = 0;
    streak = 0;
    answered = false;
  }

  function renderQuestion() {
    const item = round[index];
    if (!item) return;
    answered = false;
    if (stage) stage.hidden = false;
    if (stageEnd) stageEnd.hidden = true;
    if (stageKicker) stageKicker.textContent = item.kicker;
    if (stageQuestion) stageQuestion.textContent = item.question;
    if (answersHost) {
      answersHost.textContent = "";
      item.choices.forEach((choice, i) => {
        const b = el("button", "answer");
        b.type = "button";
        b.appendChild(el("span", "key", String(i + 1)));
        b.appendChild(el("span", "txt", choice));
        b.addEventListener("click", () => choose(i, b));
        answersHost.appendChild(b);
      });
    }
    if (feedback) {
      feedback.hidden = true;
      feedback.textContent = "";
      feedback.classList.remove("is-bad");
    }
    if (btnNext) {
      btnNext.hidden = true;
      btnNext.textContent = index === round.length - 1 ? "Zobacz wynik" : "Następne pytanie";
    }
    paintHud();
  }

  function choose(i, button) {
    if (answered) return;
    answered = true;
    const item = round[index];
    const ok = i === item.correct;
    const buttons = $$(".answer", answersHost);

    buttons.forEach((b, bi) => {
      b.disabled = true;
      if (bi === item.correct) {
        b.classList.add("is-correct");
        b.appendChild(el("span", "flag", "Poprawna"));
      } else if (bi === i) {
        b.classList.add("is-wrong");
        b.appendChild(el("span", "flag", "Twój wybór"));
      } else {
        b.classList.add("dim");
      }
    });

    if (ok) {
      score += 1;
      correctCount += 1;
      streak += 1;
      if (window.AudioEngine) window.AudioEngine.effect("correct");
    } else {
      streak = 0;
      if (window.AudioEngine) window.AudioEngine.effect("wrong");
    }

    if (feedback) {
      feedback.hidden = false;
      feedback.classList.toggle("is-bad", !ok);
      const title = el("p", "fb-title", ok ? "Dobrze." : "Nie tym razem.");
      const why = el("p", "", item.why);
      feedback.appendChild(title);
      feedback.appendChild(why);
      const src = sourceLink(item.src, "Źródło: ", "", true);
      if (src) feedback.appendChild(src);
      if (item.src2) {
        const src2 = sourceLink(item.src2, "Także: ");
        if (src2) feedback.appendChild(src2);
      }
      if (button) button.classList.add(ok ? "is-correct" : "is-wrong");
    }

    if (btnNext) btnNext.hidden = false;
    paintHud();
  }

  function next() {
    if (!answered) return;
    if (index < round.length - 1) {
      index += 1;
      renderQuestion();
    } else {
      finish();
    }
  }

  function finish() {
    if (stage) stage.hidden = true;
    if (stageEnd) stageEnd.hidden = false;
    const total = round.length;
    const ratio = total ? correctCount / total : 0;
    const endPoints = $("#end-points");
    const endCorrect = $("#end-correct");
    const endTitle = $("#end-title");
    const endNote = $("#end-note");
    if (endPoints) endPoints.textContent = String(score);
    if (endCorrect) endCorrect.textContent = correctCount + " / " + total;
    if (endTitle) {
      endTitle.textContent = ratio >= 0.8 ? "Stół zastawiony" : ratio >= 0.5 ? "Niezły kurs wigilijny" : "Jest co doczytać";
    }
    if (endNote) {
      endNote.textContent =
        ratio >= 0.8
          ? "Masz dobrą orientację w źródłach. Zajrzyj do sekcji „Źródła”, żeby zobaczyć, skąd pochodzą te informacje."
          : ratio >= 0.5
            ? "Część odpowiedzi była trafna. Warto wrócić do kart tradycji – tam są wyjaśnienia i linki."
            : "Tradycje wigilijne są bardziej zróżnicowane, niż się wydaje. Przejrzyj sekcję „Tradycje” i spróbuj ponownie.";
    }

    const best = parseInt(store(bestKey(mode)) || "0", 10);
    if (score > best) store(bestKey(mode), String(score));
    if (window.AudioEngine) window.AudioEngine.effect("finish");

    paintHud();
    if (hudProgress) hudProgress.textContent = total + " / " + total;
    if (progressBar) progressBar.style.width = "100%";
  }

  function resetRound() {
    buildRound();
    renderQuestion();
  }

  $$(".mode-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextMode = tab.getAttribute("data-mode");
      if (!MODES[nextMode] || nextMode === mode) return;
      mode = nextMode;
      $$(".mode-tab").forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (window.AudioEngine) window.AudioEngine.effect("click");
      resetRound();
    });
  });

  if (btnNext) btnNext.addEventListener("click", next);
  if (btnRestart) btnRestart.addEventListener("click", resetRound);
  if (btnAgain) btnAgain.addEventListener("click", resetRound);

  if (D.quiz && D.quiz.length) {
    resetRound();
  } else if (stageQuestion) {
    stageQuestion.textContent = "Nie udało się wczytać pytań.";
  }
})();

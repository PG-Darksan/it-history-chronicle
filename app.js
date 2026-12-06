/* ==========================================================================
   COMPUTING CHRONICLE — アプリケーションロジック
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.COMPUTING_DATA;
  const BOOKMARK_STORAGE_KEY = "it_history_chronicle_bookmarks_v1";

  const state = {
    era: "all",
    category: "all",
    query: "",
    onlyBookmarks: false,
    bookmarks: loadBookmarks(),
    selectedProductId: DATA.productStories[0].id,
    codeTask: DATA.codeLab.tasks[0].id,
    leftLang: "c",
    rightLang: "rust",
    selectedStrataIndex: 0,
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false
  };

  function loadBookmarks() {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(BOOKMARK_STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function saveBookmarks() {
    try {
      window.localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify([...state.bookmarks]));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCategoryLabel(catId) {
    const found = DATA.categories.find((c) => c.id === catId);
    return found ? found.label : catId;
  }

  function getEraLabel(eraId) {
    const found = DATA.eras.find((e) => e.id === eraId);
    return found ? `${found.label} (${found.range})` : eraId;
  }

  /* ------------------------------------------------------------------------
     Mobile Nav Toggle
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const btn = document.getElementById("mobile-menu-btn");
    const nav = document.getElementById("main-nav");
    if (!btn || !nav) return;

    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Section 1: Timeline Archive & Filters
     ------------------------------------------------------------------------ */
  function renderEraTabs() {
    const wrap = document.getElementById("era-tabs");
    if (!wrap) return;
    wrap.innerHTML = DATA.eras
      .map((era) => {
        const active = state.era === era.id ? " is-active" : "";
        return `
          <button type="button" class="era-tab${active}" data-era="${escapeHtml(era.id)}" aria-pressed="${state.era === era.id}">
            <span class="era-tab-range">${escapeHtml(era.range)}</span>
            <span>${escapeHtml(era.label)}</span>
          </button>
        `;
      })
      .join("");

    wrap.querySelectorAll(".era-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.era = btn.dataset.era;
        renderEraTabs();
        renderTimeline();
      });
    });
  }

  function renderCategoryFilters() {
    const wrap = document.getElementById("category-filters");
    if (!wrap) return;
    wrap.innerHTML = DATA.categories
      .map((cat) => {
        const active = state.category === cat.id ? " is-active" : "";
        return `
          <button type="button" class="cat-btn${active}" data-cat="${escapeHtml(cat.id)}" aria-pressed="${state.category === cat.id}">
            ${escapeHtml(cat.label)}
          </button>
        `;
      })
      .join("");

    wrap.querySelectorAll(".cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        renderCategoryFilters();
        renderTimeline();
      });
    });
  }

  function updateBookmarkBadge() {
    const badge = document.getElementById("bookmark-count-badge");
    const filterBtn = document.getElementById("bookmark-filter-btn");
    if (badge) badge.textContent = String(state.bookmarks.size);
    if (filterBtn) {
      filterBtn.classList.toggle("is-active", state.onlyBookmarks);
      filterBtn.setAttribute("aria-pressed", String(state.onlyBookmarks));
    }
  }

  function getFilteredMilestones() {
    const q = state.query.trim().toLowerCase();
    return DATA.milestones.filter((m) => {
      if (state.era !== "all" && m.era !== state.era) return false;
      if (state.category !== "all" && m.category !== state.category) return false;
      if (state.onlyBookmarks && !state.bookmarks.has(m.id)) return false;
      if (q) {
        const hay = `${m.year} ${m.title} ${m.enTitle} ${m.creators} ${m.summary} ${m.background} ${m.breakthrough} ${m.impact}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderTimeline() {
    const grid = document.getElementById("timeline-grid");
    const countEl = document.getElementById("results-count");
    if (!grid) return;

    const list = getFilteredMilestones();
    updateBookmarkBadge();

    if (countEl) {
      countEl.textContent = `全 ${DATA.milestones.length} 件中 ${list.length} 件を表示`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>条件に一致する技術マイルストーンが見つかりませんでした。</p>
          <button type="button" class="btn btn-secondary" id="empty-reset-btn">フィルタをリセット</button>
        </div>
      `;
      const emptyBtn = document.getElementById("empty-reset-btn");
      if (emptyBtn) emptyBtn.addEventListener("click", resetFilters);
      return;
    }

    grid.innerHTML = list
      .map((m) => {
        const saved = state.bookmarks.has(m.id);
        return `
          <article class="milestone-card" data-id="${escapeHtml(m.id)}" tabindex="0" role="button" aria-label="${escapeHtml(m.title)}の詳細を読む">
            <div class="ms-top">
              <span class="ms-year">${escapeHtml(m.year)}</span>
              <span class="ms-cat" data-cat="${escapeHtml(m.category)}">${escapeHtml(getCategoryLabel(m.category))}</span>
            </div>
            <h3 class="ms-title">${escapeHtml(m.title)}</h3>
            <p class="ms-en">${escapeHtml(m.enTitle)}</p>
            <p class="ms-summary">${escapeHtml(m.summary)}</p>
            <div class="ms-footer">
              <span class="ms-creator" title="${escapeHtml(m.creators)}">${escapeHtml(m.creators)}</span>
              <div class="ms-actions">
                <button
                  type="button"
                  class="ms-bookmark${saved ? " is-saved" : ""}"
                  data-bookmark-id="${escapeHtml(m.id)}"
                  aria-label="${saved ? "しおりを解除" : "しおりに保存"}"
                  aria-pressed="${saved}"
                  title="しおりに保存"
                >★</button>
                <span class="ms-more">詳細 →</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".milestone-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        const bmBtn = e.target.closest(".ms-bookmark");
        if (bmBtn) {
          e.stopPropagation();
          toggleBookmark(bmBtn.dataset.bookmarkId);
          return;
        }
        openMilestoneModal(card.dataset.id);
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openMilestoneModal(card.dataset.id);
        }
      });
    });
  }

  function toggleBookmark(id) {
    if (state.bookmarks.has(id)) {
      state.bookmarks.delete(id);
    } else {
      state.bookmarks.add(id);
    }
    saveBookmarks();
    renderTimeline();
  }

  function resetFilters() {
    state.era = "all";
    state.category = "all";
    state.query = "";
    state.onlyBookmarks = false;
    const searchInput = document.getElementById("timeline-search");
    if (searchInput) searchInput.value = "";
    renderEraTabs();
    renderCategoryFilters();
    renderTimeline();
  }

  function initTimelineControls() {
    const searchInput = document.getElementById("timeline-search");
    const bmBtn = document.getElementById("bookmark-filter-btn");
    const resetBtn = document.getElementById("reset-filters-btn");

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        renderTimeline();
      });
    }

    if (bmBtn) {
      bmBtn.addEventListener("click", () => {
        state.onlyBookmarks = !state.onlyBookmarks;
        renderTimeline();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", resetFilters);
    }
  }

  /* ------------------------------------------------------------------------
     Milestone Detail Modal
     ------------------------------------------------------------------------ */
  let lastFocusedEl = null;

  function openMilestoneModal(id) {
    const item = DATA.milestones.find((m) => m.id === id);
    const backdrop = document.getElementById("milestone-modal-backdrop");
    const body = document.getElementById("milestone-modal-body");
    if (!item || !backdrop || !body) return;

    lastFocusedEl = document.activeElement;

    const relatedHtml = (item.relatedIds || [])
      .map((rid) => DATA.milestones.find((m) => m.id === rid))
      .filter(Boolean)
      .map(
        (rel) => `
          <button type="button" class="related-chip" data-open-id="${escapeHtml(rel.id)}">
            ${escapeHtml(rel.year)} ${escapeHtml(rel.title)} →
          </button>
        `
      )
      .join("");

    body.innerHTML = `
      <div class="modal-kicker">${escapeHtml(item.year)} · ${escapeHtml(getEraLabel(item.era))} · ${escapeHtml(getCategoryLabel(item.category))}</div>
      <h3 class="modal-title" id="modal-heading">${escapeHtml(item.title)}</h3>
      <p class="modal-en">${escapeHtml(item.enTitle)} — ${escapeHtml(item.creators)}</p>
      <div class="modal-blocks">
        <div class="modal-block">
          <h4>01. 背景（当時の課題・制約）</h4>
          <p>${escapeHtml(item.background)}</p>
        </div>
        <div class="modal-block">
          <h4>02. 誕生とブレイクスルー</h4>
          <p>${escapeHtml(item.breakthrough)}</p>
        </div>
        <div class="modal-block">
          <h4>03. 現代への影響</h4>
          <p>${escapeHtml(item.impact)}</p>
        </div>
        ${
          item.codeOrSpec
            ? `
          <div class="modal-block">
            <h4>04. 当時の仕様・象徴的なコード</h4>
            <div class="modal-code">${escapeHtml(item.codeOrSpec)}</div>
          </div>
        `
            : ""
        }
      </div>
      ${
        relatedHtml
          ? `
        <div class="modal-related">
          <div class="modal-related-label">技術の連鎖をたどる（関連マイルストーン）</div>
          <div class="related-chips">${relatedHtml}</div>
        </div>
      `
          : ""
      }
    `;

    body.querySelectorAll(".related-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        openMilestoneModal(chip.dataset.openId);
      });
    });

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeMilestoneModal() {
    const backdrop = document.getElementById("milestone-modal-backdrop");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function initModal() {
    const backdrop = document.getElementById("milestone-modal-backdrop");
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeMilestoneModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeMilestoneModal();
      });
    }
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMilestoneModal();
    });
  }

  /* ------------------------------------------------------------------------
     Section 2: Product Genesis Stories (製品ができるまでの舞台裏)
     ------------------------------------------------------------------------ */
  function renderProductStories() {
    const selector = document.getElementById("product-selector");
    const panel = document.getElementById("product-dossier-panel");
    if (!selector || !panel) return;

    selector.innerHTML = DATA.productStories
      .map((p) => {
        const active = p.id === state.selectedProductId ? " is-active" : "";
        return `
          <button type="button" class="product-pill${active}" data-product-id="${escapeHtml(p.id)}" aria-pressed="${p.id === state.selectedProductId}">
            <span>${escapeHtml(p.name)}</span>
            <span class="product-pill-year">${escapeHtml(p.year)}</span>
          </button>
        `;
      })
      .join("");

    selector.querySelectorAll(".product-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedProductId = btn.dataset.productId;
        renderProductStories();
      });
    });

    const story = DATA.productStories.find((p) => p.id === state.selectedProductId) || DATA.productStories[0];
    panel.innerHTML = `
      <div class="dossier-head">
        <div>
          <div class="dossier-kicker">PRODUCT GENESIS DOSSIER · ${escapeHtml(story.year)}</div>
          <h3 class="dossier-title">${escapeHtml(story.name)} ができるまで</h3>
          <p class="dossier-tagline">${escapeHtml(story.tagline)}</p>
        </div>
        <div class="dossier-meta-box">
          <div><span class="dossier-meta-label">発祥地:</span>${escapeHtml(story.origin)}</div>
          <div><span class="dossier-meta-label">主要人物:</span>${escapeHtml(story.creator)}</div>
        </div>
      </div>

      <div class="stages-grid">
        ${story.stages
          .map(
            (st) => `
            <div class="stage-card">
              <span class="stage-step">${escapeHtml(st.step)}</span>
              <h4>${escapeHtml(st.title)}</h4>
              <p>${escapeHtml(st.body)}</p>
            </div>
          `
          )
          .join("")}
      </div>

      <div class="dossier-bottom">
        <div class="before-after-box">
          <div class="ba-row">
            <span class="ba-badge before">BEFORE（誕生以前の世界）</span>
            <p class="ba-text">${escapeHtml(story.before)}</p>
          </div>
          <div class="ba-row">
            <span class="ba-badge after">AFTER（製品が変えた世界）</span>
            <p class="ba-text">${escapeHtml(story.after)}</p>
          </div>
          <div class="lesson-note">${escapeHtml(story.lesson)}</div>
        </div>
        <div class="code-artifact">
          <div class="code-artifact-head">
            <span>${escapeHtml(story.artifactLabel)}</span>
            <span>ARCHIVE</span>
          </div>
          <pre><code>${escapeHtml(story.artifactCode)}</code></pre>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Section 3: Language Lineage & Code Evolution Lab
     ------------------------------------------------------------------------ */
  function renderLanguageLineage() {
    const grid = document.getElementById("lineage-grid");
    if (!grid) return;

    grid.innerHTML = DATA.languageFamilies
      .map(
        (fam) => `
        <div class="lineage-family">
          <div class="lineage-family-head">${escapeHtml(fam.kicker)}</div>
          <h3>${escapeHtml(fam.title)}</h3>
          <ul class="lineage-list">
            ${fam.langs
              .map(
                (l) => `
                <li class="lineage-item">
                  <div class="lineage-item-top">
                    <span class="lineage-lang-name">${escapeHtml(l.name)}</span>
                    <span class="lineage-lang-year">${escapeHtml(l.year)}</span>
                  </div>
                  <p class="lineage-lang-note">${escapeHtml(l.note)}</p>
                </li>
              `
              )
              .join("")}
          </ul>
        </div>
      `
      )
      .join("");
  }

  function renderCodeLab() {
    const tabsWrap = document.getElementById("code-task-tabs");
    const leftSelect = document.getElementById("code-lang-left");
    const rightSelect = document.getElementById("code-lang-right");
    if (!tabsWrap || !leftSelect || !rightSelect) return;

    tabsWrap.innerHTML = DATA.codeLab.tasks
      .map((t) => {
        const active = t.id === state.codeTask ? " is-active" : "";
        return `
          <button type="button" class="task-tab${active}" data-task="${escapeHtml(t.id)}" aria-pressed="${t.id === state.codeTask}">
            ${escapeHtml(t.label)}
          </button>
        `;
      })
      .join("");

    tabsWrap.querySelectorAll(".task-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.codeTask = btn.dataset.task;
        renderCodeLab();
      });
    });

    if (leftSelect.options.length === 0) {
      const opts = DATA.codeLab.languages
        .map((l) => `<option value="${escapeHtml(l.id)}">${escapeHtml(l.label)}</option>`)
        .join("");
      leftSelect.innerHTML = opts;
      rightSelect.innerHTML = opts;
      leftSelect.value = state.leftLang;
      rightSelect.value = state.rightLang;

      leftSelect.addEventListener("change", () => {
        state.leftLang = leftSelect.value;
        updateCodePanes();
      });
      rightSelect.addEventListener("change", () => {
        state.rightLang = rightSelect.value;
        updateCodePanes();
      });
    }

    updateCodePanes();
  }

  function updateCodePanes() {
    const leftObj = DATA.codeLab.languages.find((l) => l.id === state.leftLang) || DATA.codeLab.languages[0];
    const rightObj = DATA.codeLab.languages.find((l) => l.id === state.rightLang) || DATA.codeLab.languages[1];
    const t = state.codeTask;

    const leftEra = document.getElementById("code-era-left");
    const leftPre = document.getElementById("code-pre-left");
    const leftNote = document.getElementById("code-note-left");

    const rightEra = document.getElementById("code-era-right");
    const rightPre = document.getElementById("code-pre-right");
    const rightNote = document.getElementById("code-note-right");

    if (leftEra) leftEra.textContent = leftObj.era;
    if (leftPre) leftPre.textContent = leftObj.code[t];
    if (leftNote) leftNote.textContent = leftObj.philosophy[t];

    if (rightEra) rightEra.textContent = rightObj.era;
    if (rightPre) rightPre.textContent = rightObj.code[t];
    if (rightNote) rightNote.textContent = rightObj.philosophy[t];
  }

  /* ------------------------------------------------------------------------
     Section 4: Tech Stack Strata Explorer
     ------------------------------------------------------------------------ */
  function renderStrata() {
    const stackEl = document.getElementById("strata-stack");
    const detailEl = document.getElementById("strata-detail");
    if (!stackEl || !detailEl) return;

    stackEl.innerHTML = DATA.techStrata
      .map((layer, idx) => {
        const active = idx === state.selectedStrataIndex ? " is-active" : "";
        return `
          <button type="button" class="strata-layer-btn${active}" data-strata-idx="${idx}" aria-pressed="${idx === state.selectedStrataIndex}">
            <span class="strata-layer-left">
              <span class="strata-depth">${escapeHtml(layer.depth)}</span>
              <span class="strata-name">${escapeHtml(layer.name)}</span>
            </span>
            <span class="strata-year">${escapeHtml(layer.years)}</span>
          </button>
        `;
      })
      .join("");

    stackEl.querySelectorAll(".strata-layer-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedStrataIndex = Number(btn.dataset.strataIdx);
        renderStrata();
      });
    });

    const cur = DATA.techStrata[state.selectedStrataIndex] || DATA.techStrata[0];
    detailEl.innerHTML = `
      <div class="strata-detail-kicker">${escapeHtml(cur.kicker)} · ${escapeHtml(cur.years)}</div>
      <h3>${escapeHtml(cur.title)}</h3>
      <p class="strata-detail-body">${escapeHtml(cur.body)}</p>
      <div class="strata-pillars">
        <div class="strata-pillar">
          <div class="strata-pillar-label">歴史的ルーツ</div>
          <p class="strata-pillar-val">${escapeHtml(cur.roots)}</p>
        </div>
        <div class="strata-pillar">
          <div class="strata-pillar-label">1タップの裏での役割</div>
          <p class="strata-pillar-val">${escapeHtml(cur.role)}</p>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Section 5: Interactive History Quiz
     ------------------------------------------------------------------------ */
  function renderQuiz() {
    const shell = document.getElementById("quiz-shell");
    if (!shell) return;

    const total = DATA.quizQuestions.length;

    if (state.quizIndex >= total) {
      const ratio = state.quizScore / total;
      let rank = "計算機ヒストリー見習い";
      let msg = "年表と製品誕生ストーリーを巡ると、すべての技術が1本の線で繋がっていることが見えてきます。";
      if (ratio >= 0.9) {
        rank = "チューリング賞級・計算機史マスター";
        msg = "圧倒的な歴史理解です！ハードウェアからOS、Web、生成AIまで技術の文脈を完璧に押さえています。";
      } else if (ratio >= 0.7) {
        rank = "シニア・テクノロジーアーキテクト";
        msg = "非常に高い正答率です。製品誕生の裏にある制約と突破口を的確に見抜いています。";
      } else if (ratio >= 0.45) {
        rank = "プロダクト探求エンジニア";
        msg = "主要なマイルストーンをしっかり把握しています。気になる時代の詳細カードも覗いてみてください。";
      }

      shell.innerHTML = `
        <div class="quiz-result-box">
          <div class="hero-kicker">QUIZ COMPLETE</div>
          <div class="quiz-rank">${escapeHtml(rank)}</div>
          <p class="tabular" style="font-size:20px;font-weight:700;margin:8px 0 12px;">
            正答数：${state.quizScore} / ${total} 問（${Math.round(ratio * 100)}%）
          </p>
          <p style="color:var(--ink-secondary);max-width:560px;margin:0 auto 22px;">${escapeHtml(msg)}</p>
          <button type="button" class="btn btn-primary" id="quiz-restart-btn">もう一度挑戦する</button>
        </div>
      `;
      const restartBtn = document.getElementById("quiz-restart-btn");
      if (restartBtn) {
        restartBtn.addEventListener("click", () => {
          state.quizIndex = 0;
          state.quizScore = 0;
          state.quizAnswered = false;
          renderQuiz();
        });
      }
      return;
    }

    const q = DATA.quizQuestions[state.quizIndex];
    const progressPct = Math.round(((state.quizIndex + (state.quizAnswered ? 1 : 0)) / total) * 100);

    shell.innerHTML = `
      <div class="quiz-progress-row">
        <span>QUESTION ${state.quizIndex + 1} / ${total}</span>
        <span id="quiz-score-label">SCORE: ${state.quizScore}</span>
      </div>
      <div class="quiz-bar-track"><div class="quiz-bar-fill" id="quiz-bar-fill" style="width:${progressPct}%"></div></div>
      <h3 class="quiz-question">${escapeHtml(q.q)}</h3>
      <div class="quiz-options" id="quiz-options">
        ${q.options
          .map(
            (opt, idx) => `
            <button type="button" class="quiz-opt" data-opt-idx="${idx}">
              ${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}
            </button>
          `
          )
          .join("")}
      </div>
      <div class="quiz-feedback" id="quiz-feedback" hidden></div>
      <div class="quiz-footer-actions">
        <button type="button" class="btn btn-primary" id="quiz-next-btn" hidden>
          ${state.quizIndex + 1 === total ? "結果を見る →" : "次の問題へ →"}
        </button>
      </div>
    `;

    const opts = shell.querySelectorAll(".quiz-opt");
    const feedbackEl = document.getElementById("quiz-feedback");
    const nextBtn = document.getElementById("quiz-next-btn");
    const scoreLabel = document.getElementById("quiz-score-label");
    const barFill = document.getElementById("quiz-bar-fill");

    opts.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const chosen = Number(btn.dataset.optIdx);
        const isCorrect = chosen === q.answer;
        if (isCorrect) state.quizScore += 1;

        if (scoreLabel) scoreLabel.textContent = `SCORE: ${state.quizScore}`;
        if (barFill) barFill.style.width = `${Math.round(((state.quizIndex + 1) / total) * 100)}%`;

        opts.forEach((o, idx) => {
          o.disabled = true;
          if (idx === q.answer) o.classList.add("is-correct");
          if (idx === chosen && !isCorrect) o.classList.add("is-wrong");
        });

        if (feedbackEl) {
          feedbackEl.hidden = false;
          feedbackEl.innerHTML = `<strong>${isCorrect ? "正解！" : "惜しい！"}</strong>${escapeHtml(q.explain)}`;
        }
        if (nextBtn) nextBtn.hidden = false;
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.quizIndex += 1;
        state.quizAnswered = false;
        renderQuiz();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
    renderEraTabs();
    renderCategoryFilters();
    initTimelineControls();
    renderTimeline();
    initModal();
    renderProductStories();
    renderLanguageLineage();
    renderCodeLab();
    renderStrata();
    renderQuiz();

    if (typeof window.initHistoryVisitorCounter === "function") {
      window.initHistoryVisitorCounter();
    }
  });
})();

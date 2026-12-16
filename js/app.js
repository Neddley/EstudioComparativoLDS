// =========================================================================
// 4. ESTADO DE LA APLICACIÓN Y PERSISTENCIA
// =========================================================================
const STORAGE_KEY_DB = "bom_study_db_figs_pt_v2";
const STORAGE_KEY_PREFS = "bom_study_prefs_figs_pt_v2";

let appDatabase = [];
let state = {
  lang: "es",
  bookId: "1nephi",
  chapter: 2,
  showEn: true,
  showLit: true,
  showDyn: true,
  showNotes: true,
  showRefs: true,
  theme: "light",
  fontSize: 16,
  concCategory: "all",
  concSearch: ""
};

function t(key) {
  const dict = UI_STRINGS[state.lang] || UI_STRINGS.es;
  return dict[key] || UI_STRINGS.es[key] || key;
}

function getBookName(bookId) {
  const entry = BOOK_NAMES[bookId];
  if (!entry) return bookId;
  return entry[state.lang] || entry.es || entry.en;
}

function getChapterLabel(bookId, chapterNum) {
  if (bookId === "titlepage") {
    return getBookName("titlepage");
  }
  if (bookId === "testimonies") {
    const ch = appDatabase.find(c => c.book_id === "testimonies" && c.chapter === chapterNum);
    if (ch && ch.titles && ch.titles[state.lang]) return ch.titles[state.lang];
    return `${t("sectionWord")} ${chapterNum}`;
  }
  if (chapterNum === 0) {
    return t("prefaceWord");
  }
  return `${t("chapterWord")} ${chapterNum}`;
}

// Normaliza capítulos en formato clásico o v2
function normalizeChapter(raw) {
  const bookId = (raw.book_id || String(raw.book || "1nephi").toLowerCase().replace(/\s+/g, "")).trim();
  const chapter = Number(raw.chapter ?? 1);
  const titles = Object.assign({}, raw.titles || {});
  if (raw.title && !titles.es) titles.es = raw.title;

  const verses = (raw.verses || []).map((item, idx) => {
    const translations = Object.assign({}, item.translations || {});
    if (item.lit || item.dyn || item.note) {
      translations.es = Object.assign({}, translations.es || {}, {
        lit: item.lit || (translations.es && translations.es.lit) || "",
        dyn: item.dyn || (translations.es && translations.es.dyn) || "",
        note: item.note || (translations.es && translations.es.note) || ""
      });
    }
    return {
      v: Number(item.v ?? idx + 1),
      en: String(item.en || ""),
      refs: Array.isArray(item.refs) ? item.refs : [],
      inlineRefs: Array.isArray(item.inlineRefs) ? item.inlineRefs : [],
      translations
    };
  });

  return { book_id: bookId, chapter, titles, verses };
}

function sortDatabase() {
  appDatabase.sort((a, b) => {
    const idxA = BOOK_ORDER.indexOf(a.book_id);
    const idxB = BOOK_ORDER.indexOf(b.book_id);
    const orderA = idxA === -1 ? 999 : idxA;
    const orderB = idxB === -1 ? 999 : idxB;
    if (orderA !== orderB) return orderA - orderB;
    return a.chapter - b.chapter;
  });
}

function mergeChapterIntoDb(rawChapter) {
  const incoming = normalizeChapter(rawChapter);
  const existingIdx = appDatabase.findIndex(
    c => c.book_id === incoming.book_id && c.chapter === incoming.chapter
  );

  if (existingIdx === -1) {
    appDatabase.push(incoming);
  } else {
    const existing = appDatabase[existingIdx];
    existing.titles = Object.assign({}, existing.titles, incoming.titles);
    incoming.verses.forEach(incV => {
      const exV = existing.verses.find(v => v.v === incV.v);
      if (!exV) {
        existing.verses.push(incV);
      } else {
        if (incV.en) exV.en = incV.en;
        if (incV.refs && incV.refs.length) {
          exV.refs = Array.from(new Set([...(exV.refs || []), ...incV.refs]));
        }
        if (incV.inlineRefs && incV.inlineRefs.length) {
          exV.inlineRefs = incV.inlineRefs;
        }
        Object.keys(incV.translations).forEach(langCode => {
          exV.translations[langCode] = Object.assign(
            {},
            exV.translations[langCode] || {},
            incV.translations[langCode]
          );
        });
      }
    });
    existing.verses.sort((a, b) => a.v - b.v);
  }
  sortDatabase();
}

function loadDatabase() {
  appDatabase = INITIAL_CHAPTERS.map(normalizeChapter);
  try {
    const savedRaw = localStorage.getItem(STORAGE_KEY_DB);
    if (savedRaw) {
      const parsed = JSON.parse(savedRaw);
      if (Array.isArray(parsed)) {
        parsed.forEach(ch => mergeChapterIntoDb(ch));
      }
    }
  } catch (e) {
    console.warn("No se pudo leer localStorage DB:", e);
  }
  sortDatabase();
}

function saveDatabase() {
  try {
    localStorage.setItem(STORAGE_KEY_DB, JSON.stringify(appDatabase));
  } catch (e) {
    console.warn("No se pudo guardar localStorage DB:", e);
  }
}

function loadPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PREFS);
    if (raw) {
      const prefs = JSON.parse(raw);
      Object.assign(state, prefs);
    }
  } catch (e) {
    console.warn("No se pudieron cargar preferencias:", e);
  }

  const exists = appDatabase.some(
    c => c.book_id === state.bookId && c.chapter === state.chapter
  );
  if (!exists && appDatabase.length > 0) {
    const last = appDatabase[appDatabase.length - 1];
    state.bookId = last.book_id;
    state.chapter = last.chapter;
  }
}

function savePreferences() {
  try {
    localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify({
      lang: state.lang,
      bookId: state.bookId,
      chapter: state.chapter,
      showEn: state.showEn,
      showLit: state.showLit,
      showDyn: state.showDyn,
      showNotes: state.showNotes,
      showRefs: state.showRefs,
      theme: state.theme,
      fontSize: state.fontSize
    }));
  } catch (e) {
    console.warn("No se pudieron guardar preferencias:", e);
  }
}

// =========================================================================
// 5. UTILIDADES DE INTERFAZ Y RENDERIZADO
// =========================================================================
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toastNotification");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("opacity-0");
  el.classList.add("opacity-100");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("opacity-100");
    el.classList.add("opacity-0");
  }, 2400);
}

function applyTheme() {
  document.body.classList.remove("theme-light", "theme-sepia", "theme-dark");
  document.body.classList.add(`theme-${state.theme}`);
  document.querySelectorAll("[data-theme-btn]").forEach(btn => {
    const isCurrent = btn.getAttribute("data-theme-btn") === state.theme;
    btn.style.backgroundColor = isCurrent ? "var(--accent)" : "";
    btn.style.color = isCurrent ? "#ffffff" : "";
  });
}

function applyFontSize() {
  document.documentElement.style.setProperty("--font-size-verse", `${state.fontSize}px`);
}

function updateDrawerBadge() {
  const dot = document.getElementById("drawerFilterDot");
  if (!dot) return;
  const isFiltered = !state.showEn || !state.showLit || !state.showDyn || !state.showNotes || !state.showRefs;
  dot.classList.toggle("hidden", !isFiltered);
}

function updateStaticTranslations() {
  document.documentElement.lang = state.lang;
  document.getElementById("langSelector").value = state.lang;
  document.getElementById("ui-app-title").textContent = t("appTitle");
  document.getElementById("ui-app-subtitle").textContent = t("appSubtitle");
  document.getElementById("ui-conc-btn").textContent = t("concBtn");
  document.getElementById("ui-options-btn").textContent = t("optionsBtn");
  document.getElementById("ui-chk-en").textContent = t("chkEn");
  document.getElementById("ui-chk-lit").textContent = t("chkLit");
  document.getElementById("ui-chk-dyn").textContent = t("chkDyn");
  document.getElementById("ui-chk-notes").textContent = t("chkNotes");
  document.getElementById("ui-chk-refs").textContent = t("chkRefs");
  document.getElementById("ui-theme-light").textContent = t("themeLight");
  document.getElementById("ui-theme-sepia").textContent = t("themeSepia");
  document.getElementById("ui-theme-dark").textContent = t("themeDark");
  document.getElementById("ui-add-btn").textContent = t("addBtn");
  document.getElementById("ui-export-btn").textContent = t("exportBtn");
  document.getElementById("colHeaderEn").textContent = t("colEn");
  document.getElementById("colHeaderLit").textContent = t("colLit");
  document.getElementById("colHeaderDyn").textContent = t("colDyn");
  document.getElementById("swipeHintMobile").textContent = t("swipeHint");
  document.getElementById("ui-footer-text").textContent = t("footerText");
  document.getElementById("ui-conc-modal-title").textContent = t("concModalTitle");
  document.getElementById("ui-conc-modal-sub").textContent = t("concModalSub");
  document.getElementById("concSearchInput").placeholder = t("concSearchPlaceholder");
  document.getElementById("refsModalTitle").textContent = t("refsModalTitle");
  document.getElementById("refsModalSubtitle").textContent = t("refsModalSub");
  document.getElementById("ui-import-title").textContent = t("importTitle");
  document.getElementById("ui-import-desc").textContent = t("importDesc");

  const catLabels = {
    all: t("concCatAll"),
    doctrine: t("concCatDoctrine"),
    people: t("concCatPeople"),
    places: t("concCatPlaces")
  };
  document.querySelectorAll(".conc-cat-btn").forEach(btn => {
    const cat = btn.getAttribute("data-conc-cat");
    if (catLabels[cat]) btn.textContent = catLabels[cat];
  });
}

function buildBookDropdown() {
  const select = document.getElementById("bookSelector");
  const uniqueBooks = [];
  appDatabase.forEach(ch => {
    if (!uniqueBooks.includes(ch.book_id)) uniqueBooks.push(ch.book_id);
  });

  select.innerHTML = uniqueBooks
    .map(bId => `<option value="${bId}">${getBookName(bId)}</option>`)
    .join("");
  select.value = state.bookId;
}

function buildChapterDropdown() {
  const select = document.getElementById("chapterSelector");
  const chapters = appDatabase.filter(c => c.book_id === state.bookId);
  select.innerHTML = chapters
    .map(ch => `<option value="${ch.chapter}">${getChapterLabel(ch.book_id, ch.chapter)}</option>`)
    .join("");
  select.value = String(state.chapter);
}

function formatRefId(refStr) {
  // Formato esperado: "1nephi-1:20" o "titlepage-1:3"
  const match = /^([a-z0-9]+)-(\d+):(\d+)$/i.exec(refStr.trim());
  if (!match) return refStr;
  const [, bId, chNumStr, vNumStr] = match;
  const chNum = Number(chNumStr);
  const bookLabel = getBookName(bId);
  if (bId === "titlepage") {
    return `${bookLabel} §${vNumStr}`;
  }
  if (bId === "testimonies") {
    const secTitle = getChapterLabel(bId, chNum);
    return `${secTitle} (§${vNumStr})`;
  }
  if (chNum === 0) {
    return `${bookLabel} (${t("prefaceWord")}) §${vNumStr}`;
  }
  return `${bookLabel} ${chNum}:${vNumStr}`;
}

function parseRefId(refStr) {
  const match = /^([a-z0-9]+)-(\d+):(\d+)$/i.exec(refStr.trim());
  if (!match) return null;
  return {
    bookId: match[1],
    chapter: Number(match[2]),
    verse: Number(match[3])
  };
}

function updateDesktopNavButtons() {
  const idx = appDatabase.findIndex(
    c => c.book_id === state.bookId && c.chapter === state.chapter
  );
  const prevBtn = document.getElementById("desktopPrevBtn");
  const nextBtn = document.getElementById("desktopNextBtn");
  if (prevBtn) prevBtn.disabled = idx <= 0;
  if (nextBtn) nextBtn.disabled = idx === -1 || idx >= appDatabase.length - 1;
}

function renderVerses(highlightVerseNum = null) {
  const currentChapter = appDatabase.find(
    c => c.book_id === state.bookId && c.chapter === state.chapter
  );
  const container = document.getElementById("versesContainer");
  const colHeaders = document.getElementById("columnHeadersGrid");

  if (!currentChapter) {
    container.innerHTML = "";
    return;
  }

  // Badge y Título del capítulo
  const bookName = getBookName(currentChapter.book_id);
  const chLabel = getChapterLabel(currentChapter.book_id, currentChapter.chapter);
  document.getElementById("chapterBadge").textContent =
    currentChapter.book_id === "titlepage" ? bookName : `${bookName} • ${chLabel}`;
  document.getElementById("chapterTitle").textContent =
    (currentChapter.titles && (currentChapter.titles[state.lang] || currentChapter.titles.es || currentChapter.titles.en)) || chLabel;

  // Sincronizar checkboxes
  document.getElementById("chkColEn").checked = state.showEn;
  document.getElementById("chkColLit").checked = state.showLit;
  document.getElementById("chkColDyn").checked = state.showDyn;
  document.getElementById("chkNotes").checked = state.showNotes;
  document.getElementById("chkRefs").checked = state.showRefs;

  const activeCols = [state.showEn, state.showLit, state.showDyn].filter(Boolean).length;
  if (activeCols === 0) {
    colHeaders.style.display = "none";
    container.innerHTML = `<div class="verse-card rounded-2xl p-8 text-center text-sm opacity-75">${t("noColsWarning")}</div>`;
    updateDesktopNavButtons();
    return;
  }

  // Configurar grid dinámico según columnas activas
  colHeaders.style.display = "";
  colHeaders.style.gridTemplateColumns = `repeat(${activeCols}, minmax(0, 1fr))`;
  document.getElementById("colHeaderEn").style.display = state.showEn ? "" : "none";
  document.getElementById("colHeaderLit").style.display = state.showLit ? "" : "none";
  document.getElementById("colHeaderDyn").style.display = state.showDyn ? "" : "none";

  const html = currentChapter.verses.map(verse => {
    const tr = (verse.translations && verse.translations[state.lang]) || {};
    const litText = tr.lit || `<span class="italic opacity-60 text-sm">${t("pendingLang")}</span>`;
    const dynText = tr.dyn || `<span class="italic opacity-60 text-sm">${t("pendingLang")}</span>`;
    const noteText = tr.note || (verse.translations && verse.translations.es && verse.translations.es.note) || "";
    const refsList = verse.refs || [];
    const inlineList = verse.inlineRefs || [];

    // Resalta las frases de concordancia directamente dentro del texto del versículo
    const renderTextWithInlineConcordance = (rawText, colMode) => {
      if (!rawText) return "";
      if (!state.showRefs || !inlineList.length) return escapeHtml(rawText);

      // Recopilar las frases válidas para esta columna e idioma
      const targets = [];
      inlineList.forEach((item, idx) => {
        let phrase = "";
        if (colMode === "en") {
          phrase = item.en || "";
        } else {
          const langBlock = item[state.lang] || {};
          phrase = langBlock[colMode] || "";
        }
        if (phrase && rawText.includes(phrase)) {
          targets.push({ phrase, idx });
        }
      });

      if (!targets.length) return escapeHtml(rawText);

      // Ordenar por aparición más temprana y mayor longitud
      targets.sort((a, b) => rawText.indexOf(a.phrase) - rawText.indexOf(b.phrase) || b.phrase.length - a.phrase.length);

      let resultHtml = "";
      let cursor = 0;
      targets.forEach(tObj => {
        const pos = rawText.indexOf(tObj.phrase, cursor);
        if (pos === -1) return;
        resultHtml += escapeHtml(rawText.slice(cursor, pos));
        resultHtml += `<span role="button" tabindex="0" data-inline-conc-verse="${verse.v}" data-inline-conc-idx="${tObj.idx}" class="conc-inline-link">${escapeHtml(tObj.phrase)}</span>`;
        cursor = pos + tObj.phrase.length;
      });
      resultHtml += escapeHtml(rawText.slice(cursor));
      return resultHtml;
    };

    let colsHtml = "";
    if (state.showEn) {
      colsHtml += `
        <div class="space-y-1">
          <div class="md:hidden text-[10px] font-bold uppercase tracking-wider opacity-60">${t("colEn")}</div>
          <div class="verse-text">${renderTextWithInlineConcordance(verse.en, "en")}</div>
        </div>
      `;
    }
    if (state.showLit) {
      colsHtml += `
        <div class="space-y-1">
          <div class="md:hidden text-[10px] font-bold uppercase tracking-wider opacity-60">${t("colLit")}</div>
          <div class="verse-text">${tr.lit ? renderTextWithInlineConcordance(tr.lit, "lit") : litText}</div>
        </div>
      `;
    }
    if (state.showDyn) {
      colsHtml += `
        <div class="space-y-1">
          <div class="md:hidden text-[10px] font-bold uppercase tracking-wider opacity-60">${t("colDyn")}</div>
          <div class="verse-text">${tr.dyn ? renderTextWithInlineConcordance(tr.dyn, "dyn") : dynText}</div>
        </div>
      `;
    }

    // Mostrar pie de etiquetas solo si no hay concordancias en línea o si hay notas
    const hasInline = state.showRefs && inlineList.length > 0;
    const showBottomChips = state.showRefs && refsList.length > 0 && !hasInline;
    const showMetaFooter = (state.showNotes && noteText) || showBottomChips;
    let metaHtml = "";
    if (showMetaFooter) {
      const noteBlock = state.showNotes && noteText
        ? `<div class="text-xs leading-relaxed opacity-85"><span class="font-semibold">${t("noteLabel")}:</span> ${escapeHtml(noteText)}</div>`
        : "";

      const refsBlock = showBottomChips
        ? `<div class="flex flex-wrap items-center gap-1.5 ${noteBlock ? "mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60" : ""}">
            <span class="text-[11px] font-semibold opacity-70 mr-1">${t("refsLabel")}:</span>
            ${refsList.map(refId => `
              <button type="button" data-open-refs-verse="${verse.v}" class="px-2 py-0.5 rounded-md text-[11px] font-medium hover:opacity-80 transition cursor-pointer" style="background-color: var(--accent-soft); color: var(--accent);">
                ${escapeHtml(formatRefId(refId))}
              </button>
            `).join("")}
          </div>`
        : "";

      metaHtml = `<div class="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/70">${noteBlock}${refsBlock}</div>`;
    }

    return `
      <article id="verse-card-${verse.v}" class="verse-card rounded-2xl p-4 sm:p-5 shadow-2xs chapter-animate">
        <div class="flex items-center justify-between mb-2.5">
          <span class="inline-flex items-center justify-center px-2.5 py-0.5 rounded-lg text-xs font-bold" style="background-color: var(--accent-soft); color: var(--accent);">
            ${currentChapter.chapter > 0 && currentChapter.book_id !== "testimonies" && currentChapter.book_id !== "titlepage" ? `${currentChapter.chapter}:${verse.v}` : `§ ${verse.v}`}
          </span>
        </div>
        <div class="grid gap-4" style="grid-template-columns: repeat(${window.innerWidth >= 768 ? activeCols : 1}, minmax(0, 1fr));">
          ${colsHtml}
        </div>
        ${metaHtml}
      </article>
    `;
  }).join("");

  container.innerHTML = html;
  updateDesktopNavButtons();

  if (highlightVerseNum !== null) {
    setTimeout(() => {
      const target = document.getElementById(`verse-card-${highlightVerseNum}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.classList.add("highlight-target");
        setTimeout(() => target.classList.remove("highlight-target"), 2400);
      }
    }, 80);
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// =========================================================================
// 6. NAVEGACIÓN CONTINUA ENTRE CAPÍTULOS Y LIBROS
// =========================================================================
function navigateChapter(delta) {
  const idx = appDatabase.findIndex(
    c => c.book_id === state.bookId && c.chapter === state.chapter
  );
  if (idx === -1) return;
  const nextIdx = idx + delta;
  if (nextIdx < 0 || nextIdx >= appDatabase.length) return;

  const target = appDatabase[nextIdx];
  state.bookId = target.book_id;
  state.chapter = target.chapter;
  savePreferences();
  buildBookDropdown();
  buildChapterDropdown();
  renderVerses();
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast(`${getBookName(target.book_id)} • ${getChapterLabel(target.book_id, target.chapter)}`);
}

function jumpToReference(refStr) {
  const parsed = parseRefId(refStr);
  if (!parsed) return;
  const targetCh = appDatabase.find(
    c => c.book_id === parsed.bookId && c.chapter === parsed.chapter
  );
  if (!targetCh) {
    showToast(t("pendingVerseNotice"));
    return;
  }

  closeRefsModal();
  closeConcIndex();
  state.bookId = parsed.bookId;
  state.chapter = parsed.chapter;
  savePreferences();
  buildBookDropdown();
  buildChapterDropdown();
  renderVerses(parsed.verse);
}

// =========================================================================
// 7. OVERLAY DE REFERENCIAS CRUZADAS E ÍNDICE DE CONCORDANCIAS
// =========================================================================
function openRefsOverlayForRefs(refsArray, headerLabel) {
  const overlay = document.getElementById("refs-modal-overlay");
  const body = document.getElementById("refsModalBody");
  document.getElementById("refsModalTitle").textContent = `${t("refsModalTitle")} — ${headerLabel}`;

  body.innerHTML = refsArray.map(refStr => {
    const parsed = parseRefId(refStr);
    const label = formatRefId(refStr);
    let previewHtml = `<p class="text-xs italic opacity-70 mt-1">${t("pendingVerseNotice")}</p>`;
    let isAvailable = false;

    if (parsed) {
      const ch = appDatabase.find(c => c.book_id === parsed.bookId && c.chapter === parsed.chapter);
      const vObj = ch && ch.verses.find(v => v.v === parsed.verse);
      if (vObj) {
        isAvailable = true;
        const tr = (vObj.translations && vObj.translations[state.lang]) || {};
        const mainText = tr.dyn || tr.lit || vObj.en;
        previewHtml = `
          <p class="text-sm font-serif leading-relaxed mt-1.5">${escapeHtml(mainText)}</p>
          <p class="text-xs font-serif italic opacity-70 mt-1.5 border-l-2 border-slate-300 dark:border-slate-600 pl-2.5">${escapeHtml(vObj.en)}</p>
        `;
      }
    }

    return `
      <div class="subtle-box rounded-xl p-3.5 transition ${isAvailable ? "hover:border-blue-500 cursor-pointer" : "opacity-80"}" ${isAvailable ? `data-jump-ref="${escapeHtml(refStr)}"` : ""}>
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold" style="color: var(--accent);">${escapeHtml(label)}</span>
          ${isAvailable ? `<span class="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-600 text-white">${t("goToVerse")}</span>` : ""}
        </div>
        ${previewHtml}
      </div>
    `;
  }).join("");

  overlay.classList.remove("hidden");
}

function closeRefsModal() {
  document.getElementById("refs-modal-overlay").classList.add("hidden");
}

function renderConcIndexList() {
  const list = document.getElementById("concIndexList");
  const query = state.concSearch.trim().toLowerCase();

  const filtered = CONCORDANCE_INDEX.filter(entry => {
    if (state.concCategory !== "all" && entry.category !== state.concCategory) return false;
    if (!query) return true;
    const termText = (entry.terms[state.lang] || entry.terms.es || "").toLowerCase();
    const refsMatch = entry.refs.some(r => formatRefId(r).toLowerCase().includes(query));
    return termText.includes(query) || refsMatch;
  });

  list.innerHTML = filtered.map(entry => {
    const title = entry.terms[state.lang] || entry.terms.es;
    return `
      <div class="subtle-box rounded-xl p-3.5">
        <div class="font-bold text-sm mb-2">${escapeHtml(title)}</div>
        <div class="flex flex-wrap gap-1.5">
          ${entry.refs.map(r => `
            <button type="button" data-conc-entry-id="${entry.id}" class="px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer hover:opacity-85" style="background-color: var(--accent-soft); color: var(--accent);">
              ${escapeHtml(formatRefId(r))}
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");
}

function openConcIndex() {
  renderConcIndexList();
  document.getElementById("conc-index-overlay").classList.remove("hidden");
}

function closeConcIndex() {
  document.getElementById("conc-index-overlay").classList.add("hidden");
}

// =========================================================================
// 8. GESTOS TÁCTILES (MÓVIL / TABLET) Y TECLADO
// =========================================================================
function initSwipeNavigation() {
  const area = document.getElementById("readerTouchArea");
  let startX = 0;
  let startY = 0;

  area.addEventListener("touchstart", e => {
    if (window.innerWidth > 1024) return;
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  area.addEventListener("touchend", e => {
    if (window.innerWidth > 1024) return;
    if (!e.changedTouches || e.changedTouches.length !== 1) return;
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) return;

    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;

    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx > 0) {
        navigateChapter(-1); // Deslizar derecha -> anterior
      } else {
        navigateChapter(1);  // Deslizar izquierda -> siguiente
      }
    }
  }, { passive: true });
}

function initKeyboardNavigation() {
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeRefsModal();
      closeConcIndex();
      document.getElementById("import-modal-overlay").classList.add("hidden");
      return;
    }
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "ArrowLeft") navigateChapter(-1);
    if (e.key === "ArrowRight") navigateChapter(1);
  });
}

// =========================================================================
// 9. EVENTOS E INICIALIZACIÓN
// =========================================================================
function bindEvents() {
  document.getElementById("langSelector").addEventListener("change", e => {
    state.lang = e.target.value;
    savePreferences();
    updateStaticTranslations();
    buildBookDropdown();
    buildChapterDropdown();
    renderVerses();
  });

  document.getElementById("bookSelector").addEventListener("change", e => {
    state.bookId = e.target.value;
    const firstCh = appDatabase.find(c => c.book_id === state.bookId);
    state.chapter = firstCh ? firstCh.chapter : 1;
    savePreferences();
    buildChapterDropdown();
    renderVerses();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.getElementById("chapterSelector").addEventListener("change", e => {
    state.chapter = Number(e.target.value);
    savePreferences();
    renderVerses();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Cajón móvil
  document.getElementById("btnToggleDrawer").addEventListener("click", () => {
    const drawer = document.getElementById("controlsDrawer");
    const chev = document.getElementById("drawerChevron");
    const isOpen = drawer.classList.toggle("open");
    chev.textContent = isOpen ? "▲" : "▼";
  });

  // Checkboxes de columnas y metadatos
  const bindToggle = (id, key) => {
    document.getElementById(id).addEventListener("change", e => {
      state[key] = e.target.checked;
      savePreferences();
      updateDrawerBadge();
      renderVerses();
    });
  };
  bindToggle("chkColEn", "showEn");
  bindToggle("chkColLit", "showLit");
  bindToggle("chkColDyn", "showDyn");
  bindToggle("chkNotes", "showNotes");
  bindToggle("chkRefs", "showRefs");

  // Tamaño de letra
  document.getElementById("btnFontDec").addEventListener("click", () => {
    state.fontSize = Math.max(13, state.fontSize - 1);
    savePreferences();
    applyFontSize();
  });
  document.getElementById("btnFontInc").addEventListener("click", () => {
    state.fontSize = Math.min(24, state.fontSize + 1);
    savePreferences();
    applyFontSize();
  });

  // Selector de tema (Claro / Sepia / Oscuro)
  document.querySelectorAll("[data-theme-btn]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.theme = btn.getAttribute("data-theme-btn");
      savePreferences();
      applyTheme();
    });
  });

  // Flechas flotantes de escritorio
  const prevDesk = document.getElementById("desktopPrevBtn");
  const nextDesk = document.getElementById("desktopNextBtn");
  if (prevDesk) prevDesk.addEventListener("click", () => navigateChapter(-1));
  if (nextDesk) nextDesk.addEventListener("click", () => navigateChapter(1));

  // Delegación de clics en versículos (concordancias resaltadas en línea o etiquetas)
  document.getElementById("versesContainer").addEventListener("click", e => {
    const inlineSpan = e.target.closest("[data-inline-conc-verse]");
    if (inlineSpan) {
      const vNum = Number(inlineSpan.getAttribute("data-inline-conc-verse"));
      const cIdx = Number(inlineSpan.getAttribute("data-inline-conc-idx"));
      const ch = appDatabase.find(c => c.book_id === state.bookId && c.chapter === state.chapter);
      const vObj = ch && ch.verses.find(v => v.v === vNum);
      const entry = vObj && vObj.inlineRefs && vObj.inlineRefs[cIdx];
      if (entry && entry.refs && entry.refs.length) {
        const phraseLabel = inlineSpan.textContent.trim();
        openRefsOverlayForRefs(entry.refs, `«${phraseLabel}»`);
      }
      return;
    }

    const btn = e.target.closest("[data-open-refs-verse]");
    if (!btn) return;
    const vNum = Number(btn.getAttribute("data-open-refs-verse"));
    const ch = appDatabase.find(c => c.book_id === state.bookId && c.chapter === state.chapter);
    const vObj = ch && ch.verses.find(v => v.v === vNum);
    if (vObj && vObj.refs && vObj.refs.length) {
      const refLabel = formatRefId(`${state.bookId}-${state.chapter}:${vNum}`);
      openRefsOverlayForRefs(vObj.refs, refLabel);
    }
  });

  // Clics dentro del overlay de referencias (salto opcional)
  document.getElementById("refsModalBody").addEventListener("click", e => {
    const card = e.target.closest("[data-jump-ref]");
    if (!card) return;
    jumpToReference(card.getAttribute("data-jump-ref"));
  });
  document.getElementById("btnCloseRefsModal").addEventListener("click", closeRefsModal);
  document.getElementById("refs-modal-overlay").addEventListener("click", e => {
    if (e.target.id === "refs-modal-overlay") closeRefsModal();
  });

  // Índice global de concordancias
  document.getElementById("btnOpenConcIndex").addEventListener("click", openConcIndex);
  document.getElementById("btnCloseConcIndex").addEventListener("click", closeConcIndex);
  document.getElementById("conc-index-overlay").addEventListener("click", e => {
    if (e.target.id === "conc-index-overlay") closeConcIndex();
  });
  document.getElementById("concSearchInput").addEventListener("input", e => {
    state.concSearch = e.target.value;
    renderConcIndexList();
  });
  document.querySelectorAll(".conc-cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.concCategory = btn.getAttribute("data-conc-cat");
      document.querySelectorAll(".conc-cat-btn").forEach(b => {
        const active = b.getAttribute("data-conc-cat") === state.concCategory;
        b.className = active
          ? "conc-cat-btn px-3 py-1 rounded-full font-semibold bg-blue-600 text-white"
          : "conc-cat-btn px-3 py-1 rounded-full font-medium subtle-box";
      });
      renderConcIndexList();
    });
  });
  document.getElementById("concIndexList").addEventListener("click", e => {
    const btn = e.target.closest("[data-conc-entry-id]");
    if (!btn) return;
    const entry = CONCORDANCE_INDEX.find(item => item.id === btn.getAttribute("data-conc-entry-id"));
    if (entry) {
      const title = entry.terms[state.lang] || entry.terms.es;
      openRefsOverlayForRefs(entry.refs, title);
    }
  });

  // Importar / Exportar JSON
  document.getElementById("btnOpenImport").addEventListener("click", () => {
    document.getElementById("jsonImportTextarea").value = "";
    document.getElementById("import-modal-overlay").classList.remove("hidden");
  });
  const closeImp = () => document.getElementById("import-modal-overlay").classList.add("hidden");
  document.getElementById("btnCloseImportModal").addEventListener("click", closeImp);
  document.getElementById("btnCancelImport").addEventListener("click", closeImp);
  document.getElementById("import-modal-overlay").addEventListener("click", e => {
    if (e.target.id === "import-modal-overlay") closeImp();
  });

  document.getElementById("btnConfirmImport").addEventListener("click", () => {
    try {
      const parsed = JSON.parse(document.getElementById("jsonImportTextarea").value);
      if (Array.isArray(parsed)) {
        parsed.forEach(item => mergeChapterIntoDb(item));
      } else {
        mergeChapterIntoDb(parsed);
        if (parsed.book_id) state.bookId = parsed.book_id;
        if (parsed.chapter !== undefined) state.chapter = Number(parsed.chapter);
      }
      saveDatabase();
      savePreferences();
      buildBookDropdown();
      buildChapterDropdown();
      renderVerses();
      closeImp();
      showToast(t("savedToast"));
    } catch (err) {
      showToast(t("invalidJsonToast"));
    }
  });

  document.getElementById("btnResetDatabase").addEventListener("click", () => {
    try {
      localStorage.removeItem(STORAGE_KEY_DB);
    } catch (e) {}
    loadDatabase();
    buildBookDropdown();
    buildChapterDropdown();
    renderVerses();
    closeImp();
    showToast(t("savedToast"));
  });

  document.getElementById("btnExportJson").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(appDatabase, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "libro_mormon_comparativo_figs_pt.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast(t("exportedToast"));
  });

  window.addEventListener("resize", () => {
    renderVerses();
  });
}

let isAppInitialized = false;
function initApp() {
  if (isAppInitialized) return;
  isAppInitialized = true;
  loadDatabase();
  loadPreferences();
  applyTheme();
  applyFontSize();
  updateStaticTranslations();
  buildBookDropdown();
  buildChapterDropdown();
  updateDrawerBadge();
  bindEvents();
  renderVerses();
  initSwipeNavigation();
  initKeyboardNavigation();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

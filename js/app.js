/* ============================================================
   北海道賞雪 2027 — 互動邏輯
   ============================================================ */

(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  // 待辦清單雲端同步（Google Apps Script Web App 網址，見 apps-script/Code.gs）
  // 留空則只會存在自己瀏覽器的 localStorage，不會同步給其他人看
  const CHECKLIST_API_URL = "https://script.google.com/macros/s/AKfycbxQzfVgqZ8Ah1uTVaDEZrX8TSqxrn_zd9w4rX4wskzt6j9za1nKyuWCq7KiGgfxfHWkBQ/exec";

  let showPage = () => {};       // 由 initNav 賦值，供跨函式切換頁面
  let selectItineraryDay = () => {}; // 由 renderItinerary 賦值，供首頁「查看完整行程」按鈕使用
  let refreshPersonalization = () => {}; // 由各 render 函式賦值，供切換身份後即時更新畫面
  let openIdentityModal = () => {}; // 由 initIdentity 賦值，供按愛心前若尚未選身份時跳出選擇

  const IDENTITY_KEY = "myIdentity";

  function getMyIdentity() {
    const id = localStorage.getItem(IDENTITY_KEY);
    return PEOPLE.find(p => p.id === id) || null;
  }

  /* ---------------- 身份選擇 ---------------- */
  function initIdentity() {
    const modal = document.getElementById("identityModal");
    const grid = document.getElementById("identityGrid");
    const skipBtn = document.getElementById("identitySkipBtn");
    const navBtn = document.getElementById("navAvatarBtn");
    const navIcon = document.getElementById("navAvatarIcon");
    const companionWrap = document.getElementById("heroCompanion");
    const companionAvatar = document.getElementById("heroCompanionAvatar");
    const companionText = document.getElementById("heroCompanionText");

    grid.innerHTML = PEOPLE.map(p => `
      <button class="identity-option" data-id="${p.id}" data-gender="${p.gender}">
        <svg data-avatar-base="${p.avatar}" data-avatar-alt="${p.avatarAlt || ""}" style="--accent: var(--${p.color});"><use href="#${p.avatar}"/></svg>
        <span class="identity-option__name">${p.name}</span>
      </button>
    `).join("");

    function applyIdentity(person) {
      if (!person) {
        navIcon.innerHTML = `<use href="#avatar-generic"/>`;
        navIcon.dataset.avatarBase = "";
        navIcon.dataset.avatarAlt = "";
        companionWrap.style.display = "none";
        return;
      }
      navIcon.innerHTML = `<use href="#${person.avatar}"/>`;
      navIcon.dataset.avatarBase = person.avatar;
      navIcon.dataset.avatarAlt = person.avatarAlt || "";
      navIcon.style.setProperty("--accent", `var(--${person.color})`);
      companionAvatar.innerHTML = `<use href="#${person.avatar}"/>`;
      companionAvatar.dataset.avatarBase = person.avatar;
      companionAvatar.dataset.avatarAlt = person.avatarAlt || "";
      companionAvatar.style.setProperty("--accent", `var(--${person.color})`);
      companionText.textContent = `嗨，${person.name}！一起出發吧`;
      companionWrap.style.display = "flex";
    }

    function openModal() {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      const current = getMyIdentity();
      grid.querySelectorAll(".identity-option").forEach(btn => {
        btn.classList.toggle("is-selected", current && btn.dataset.id === current.id);
      });
    }
    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    }

    grid.querySelectorAll(".identity-option").forEach(btn => {
      btn.addEventListener("click", () => {
        const person = PEOPLE.find(p => p.id === btn.dataset.id);
        localStorage.setItem(IDENTITY_KEY, person.id);
        applyIdentity(person);
        closeModal();
        refreshPersonalization();
      });
    });

    skipBtn.addEventListener("click", closeModal);
    navBtn.addEventListener("click", openModal);
    openIdentityModal = openModal;

    applyIdentity(getMyIdentity());

    if (!localStorage.getItem(IDENTITY_KEY)) {
      openModal();
    }

    startAvatarCycle();
  }

  /* 雙造型人物（如云婷）每 5 秒切換一次頭像，切換時有翻轉特效 */
  function startAvatarCycle() {
    const CYCLE_MS = 5000;
    const FLIP_MS = 600;
    setInterval(() => {
      document.querySelectorAll("[data-avatar-alt]").forEach(el => {
        const alt = el.dataset.avatarAlt;
        const base = el.dataset.avatarBase;
        if (!alt || !base) return;
        const useEl = el.querySelector("use");
        if (!useEl) return;

        const reduceMotion = document.body.classList.contains("reduce-motion") || prefersReduced.matches;
        const swap = () => {
          const next = useEl.getAttribute("href") === `#${base}` ? `#${alt}` : `#${base}`;
          useEl.setAttribute("href", next);
        };

        if (reduceMotion) {
          swap();
          return;
        }

        el.classList.add("avatar-flip");
        setTimeout(swap, FLIP_MS / 2);
        setTimeout(() => el.classList.remove("avatar-flip"), FLIP_MS);
      });
    }, CYCLE_MS);
  }

  /* ---------------- 減少動態效果 ---------------- */
  function initMotionToggle() {
    const key = "reduceMotion";
    const btn = document.getElementById("motionToggle");
    const label = document.getElementById("motionToggleLabel");

    let reduced = localStorage.getItem(key);
    if (reduced === null) reduced = prefersReduced.matches ? "1" : "0";

    function apply() {
      document.body.classList.toggle("reduce-motion", reduced === "1");
      label.textContent = reduced === "1" ? "恢復動態" : "減少動態";
    }
    apply();

    btn.addEventListener("click", () => {
      reduced = reduced === "1" ? "0" : "1";
      localStorage.setItem(key, reduced);
      apply();
    });
  }

  /* ---------------- 導覽切換 ---------------- */
  function initNav() {
    const links = document.querySelectorAll(".nav__link");
    const pages = document.querySelectorAll(".page");

    function show(pageName) {
      pages.forEach(p => p.classList.toggle("is-active", p.dataset.page === pageName));
      links.forEach(l => l.classList.toggle("is-active", l.dataset.page === pageName));
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      history.replaceState(null, "", "#" + pageName);
    }
    showPage = show;

    links.forEach(l => l.addEventListener("click", () => show(l.dataset.page)));

    const initial = (location.hash || "#home").replace("#", "");
    const valid = ["home", "itinerary", "food", "gear", "finance"].includes(initial) ? initial : "home";
    show(valid);
  }

  /* ---------------- 倒數計時 ---------------- */
  function initCountdown() {
    const target = new Date(TRIP_DATA.startDate).getTime();
    const el = {
      days: document.getElementById("cd-days"),
      hours: document.getElementById("cd-hours"),
      mins: document.getElementById("cd-mins"),
      secs: document.getElementById("cd-secs"),
      wrap: document.getElementById("countdown")
    };

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        el.wrap.classList.add("is-arrived");
        el.days.textContent = "0";
        el.hours.textContent = "0";
        el.mins.textContent = "0";
        el.secs.textContent = "0";
        return;
      }
      const s = Math.floor(diff / 1000);
      el.days.textContent = Math.floor(s / 86400);
      el.hours.textContent = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
      el.mins.textContent = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
      el.secs.textContent = String(s % 60).padStart(2, "0");
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------------- 航班卡片 ---------------- */
  function renderFlights() {
    const wrap = document.getElementById("flightCards");
    wrap.innerHTML = TRIP_DATA.flights.map(f => `
      <div class="card flight-card">
        <div style="font-size:0.78rem; font-weight:700; color:#6b6560; margin-bottom:8px;">${f.direction}　${f.date}</div>
        <div class="flight-card__row">
          <div class="flight-card__endpoint">
            <div class="flight-card__code">${f.from.code}</div>
            <div class="flight-card__city">${f.from.name}</div>
            <div class="flight-card__time">${f.depart}</div>
          </div>
          <div class="flight-card__mid">
            <svg><use href="#icon-flight"/></svg>
            <div class="flight-card__plane-no">${f.flightNo || "班機待確認"}</div>
          </div>
          <div class="flight-card__endpoint">
            <div class="flight-card__code">${f.to.code}</div>
            <div class="flight-card__city">${f.to.name}</div>
            <div class="flight-card__time">${f.arrive}</div>
          </div>
        </div>
        ${f.note ? `<div class="flight-card__meta">${f.note}</div>` : ""}
      </div>
    `).join("");
  }

  /* ---------------- 住宿資訊 ---------------- */
  function renderStays() {
    const wrap = document.getElementById("stayList");
    wrap.innerHTML = TRIP_DATA.accommodations.map(a => `
      <div class="stay-item">
        <svg><use href="#icon-hotel"/></svg>
        <div>
          <div class="stay-item__date">${a.dateRange}</div>
          <div class="stay-item__name">${a.name}</div>
          ${a.note ? `<div class="stay-item__note">${a.note}</div>` : ""}
        </div>
      </div>
    `).join("");
  }

  /* ---------------- 待辦清單（localStorage 記憶打勾，可選接 Google Sheet 同步） ---------------- */
  const CHECKLIST_STORAGE_KEY = "checklistChecked";

  function getLocalChecklistState() {
    return JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) || "{}");
  }
  function setLocalChecklistState(state) {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(state));
  }

  function fetchChecklistRemote() {
    return fetch(CHECKLIST_API_URL)
      .then(res => res.json())
      .catch(() => null);
  }

  function syncChecklistItem(personId, itemIndex, checked) {
    fetch(CHECKLIST_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // 用 text/plain 避免觸發 CORS 預檢請求
      body: JSON.stringify({ personId, itemIndex, checked }),
    }).catch(() => {});
  }

  // 把 checklist 設定攤平成 { type: "item", label } / { type: "group", label, children } 的結構，
  // group 的 children 目前只支援 source: "selfPrepareGear"（對應裝備頁「要自己準備的部分」）
  function getChecklistStructure() {
    return TRIP_DATA.checklist.map(entry => {
      if (typeof entry === "string") return { type: "item", label: entry };
      const children = entry.source === "selfPrepareGear"
        ? TRIP_DATA.gear.selfPrepare.items.map(i => i.name)
        : (entry.items || []);
      return { type: "group", label: entry.group, children };
    });
  }

  function getChecklistFlatCount(structure) {
    return structure.reduce((sum, entry) => sum + (entry.type === "group" ? entry.children.length : 1), 0);
  }

  function renderChecklist() {
    const wrap = document.getElementById("checklist");
    const me = getMyIdentity();
    const saved = getLocalChecklistState();

    function renderItemLi(label, i) {
      return `
        <li class="checklist__item ${saved[i] ? "is-checked" : ""}" data-idx="${i}">
          <span class="checklist__box"><svg><use href="#icon-check"/></svg></span>
          <span class="checklist__text">${label}</span>
        </li>
      `;
    }

    function paintList() {
      const structure = getChecklistStructure();
      let idx = 0;

      wrap.innerHTML = structure.map(entry => {
        if (entry.type === "item") {
          return renderItemLi(entry.label, idx++);
        }

        const startIdx = idx;
        const childrenHtml = entry.children.map(label => renderItemLi(label, idx++)).join("");
        const doneCount = entry.children.filter((_, j) => saved[startIdx + j]).length;
        return `
          <li class="checklist__group" data-group-start="${startIdx}" data-group-count="${entry.children.length}">
            <button class="checklist__group-toggle" type="button">
              <span class="checklist__group-icon">+</span>
              <span class="checklist__group-name">${entry.label}</span>
              <span class="checklist__group-progress">${doneCount}/${entry.children.length}</span>
            </button>
            <ul class="checklist__group-items">${childrenHtml}</ul>
          </li>
        `;
      }).join("");

      wrap.querySelectorAll(".checklist__item").forEach(li => {
        li.addEventListener("click", () => {
          li.classList.toggle("is-checked");
          const checked = li.classList.contains("is-checked");
          const idx = Number(li.dataset.idx);
          const state = getLocalChecklistState();
          state[idx] = checked;
          setLocalChecklistState(state);
          if (CHECKLIST_API_URL && me) syncChecklistItem(me.id, idx, checked);

          const group = li.closest(".checklist__group");
          if (group) {
            const start = Number(group.dataset.groupStart);
            const count = Number(group.dataset.groupCount);
            let done = 0;
            for (let j = 0; j < count; j++) if (state[start + j]) done++;
            group.querySelector(".checklist__group-progress").textContent = `${done}/${count}`;
          }
        });
      });

      wrap.querySelectorAll(".checklist__group-toggle").forEach(btn => {
        btn.addEventListener("click", () => {
          btn.closest(".checklist__group").classList.toggle("is-expanded");
        });
      });
    }

    const titleEl = document.getElementById("checklistTitle");
    if (titleEl) titleEl.textContent = me ? `${me.name} 的行前待辦` : "行前待辦";

    paintList();

    if (!CHECKLIST_API_URL || !me) return;

    fetchChecklistRemote().then(rows => {
      if (!rows) return;

      // 以雲端資料為準蓋回本機狀態，避免多裝置不同步
      const state = getLocalChecklistState();
      const flatCount = getChecklistFlatCount(getChecklistStructure());
      for (let i = 0; i < flatCount; i++) {
        const row = rows.find(r => r.personId === me.id && r.itemIndex === i);
        if (row) state[i] = row.checked;
      }
      setLocalChecklistState(state);
      Object.assign(saved, state);
      paintList();
    });
  }

  /* ---------------- 每日小筆記（localStorage 記憶文字，可選接 Google Sheet 同步） ---------------- */
  const MEMO_STORAGE_KEY = "dayMemos";
  let memoCache = []; // [{ personId, dayDate, text }]
  const memoSaveTimers = {};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function getLocalMemos() {
    return JSON.parse(localStorage.getItem(MEMO_STORAGE_KEY) || "{}");
  }
  function setLocalMemos(state) {
    localStorage.setItem(MEMO_STORAGE_KEY, JSON.stringify(state));
  }
  function memoKey(personId, dayDate) {
    return `${personId}::${dayDate}`;
  }

  function fetchMemosRemote() {
    if (!CHECKLIST_API_URL) return Promise.resolve(null);
    return fetch(`${CHECKLIST_API_URL}?type=memos`)
      .then(res => res.json())
      .catch(() => null);
  }

  function syncMemo(personId, dayDate, text) {
    fetch(CHECKLIST_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // 用 text/plain 避免觸發 CORS 預檢請求
      body: JSON.stringify({ type: "memo", personId, dayDate, text }),
    }).catch(() => {});
  }

  function getMemoText(personId, dayDate) {
    const remote = memoCache.find(r => r.personId === personId && r.dayDate === dayDate);
    if (remote) return remote.text || "";
    const local = getLocalMemos();
    return local[memoKey(personId, dayDate)] || "";
  }

  function saveMemoText(personId, dayDate, text) {
    const local = getLocalMemos();
    local[memoKey(personId, dayDate)] = text;
    setLocalMemos(local);

    const existing = memoCache.find(r => r.personId === personId && r.dayDate === dayDate);
    if (existing) existing.text = text;
    else memoCache.push({ personId, dayDate, text });

    if (!CHECKLIST_API_URL) return;
    const key = memoKey(personId, dayDate);
    clearTimeout(memoSaveTimers[key]);
    memoSaveTimers[key] = setTimeout(() => syncMemo(personId, dayDate, text), 600);
  }

  /* ---------------- 浮動小筆記 icon：捲到行程頁且筆記不在視野內時出現 ---------------- */
  function initMemoFab() {
    const fab = document.getElementById("memoFab");
    if (!fab) return;

    function reduceMotion() {
      return document.body.classList.contains("reduce-motion") || prefersReduced.matches;
    }

    function isItineraryActive() {
      const page = document.querySelector('.page[data-page="itinerary"]');
      return !!(page && page.classList.contains("is-active"));
    }

    function updateVisibility() {
      const memo = document.querySelector("#dayPanelWrap .day-memo");
      if (!isItineraryActive() || !memo) {
        fab.classList.remove("is-shown");
        return;
      }
      const rect = memo.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > 0;
      fab.classList.toggle("is-shown", !inView);
    }

    document.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    document.querySelectorAll(".nav__link").forEach(l => l.addEventListener("click", () => setTimeout(updateVisibility, 60)));
    const dayTabs = document.getElementById("dayTabs");
    if (dayTabs) dayTabs.addEventListener("click", () => setTimeout(updateVisibility, 60));
    setInterval(updateVisibility, 1000);

    fab.addEventListener("click", () => {
      const memo = document.querySelector("#dayPanelWrap .day-memo");
      if (!memo) return;
      memo.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "center" });
      const ta = memo.querySelector(".day-memo__textarea");
      if (ta && !ta.disabled) setTimeout(() => ta.focus(), reduceMotion() ? 0 : 450);
    });

    if (!reduceMotion()) {
      setInterval(() => {
        if (!fab.classList.contains("is-shown") || reduceMotion()) return;
        fab.classList.add("is-wiggle");
        setTimeout(() => fab.classList.remove("is-wiggle"), 850);
      }, 6000);
    }

    updateVisibility();
  }

  function wireDayMemo(panel) {
    if (!panel) return;
    const textarea = panel.querySelector(".day-memo__textarea");
    if (textarea) {
      textarea.addEventListener("input", () => {
        const me = getMyIdentity();
        if (!me) return;
        saveMemoText(me.id, panel.dataset.dayDate, textarea.value);
      });
    }
    const idBtn = panel.querySelector(".day-memo__set-identity");
    if (idBtn) idBtn.addEventListener("click", () => openIdentityModal());

    // 捲到底部、小筆記卡片進入視野時，從旁邊滑入
    const memo = panel.querySelector(".day-memo");
    if (memo && !prefersReduced.matches && "IntersectionObserver" in window) {
      memo.classList.add("day-memo--pre");
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            requestAnimationFrame(() => memo.classList.remove("day-memo--pre"));
            observer.disconnect();
          }
        });
      }, { threshold: 0.2 });
      observer.observe(memo);
    }
  }

  /* ---------------- 共用：把單一天的資料轉成時間軸 HTML ---------------- */
  let activeDayPlan = {};

  function buildTimelineHtml(day) {
    const meta = TRIP_DATA.transportMeta;
    const me = getMyIdentity();
    const savedMemo = me ? getMemoText(me.id, day.date) : "";
    const hasPlans = Array.isArray(day.plans);
    let items = day.items;
    let planTabsHtml = "";

    let activePlanId = "";
    if (hasPlans) {
      if (!activeDayPlan[day.date]) activeDayPlan[day.date] = day.plans[0].id;
      const activePlan = day.plans.find(p => p.id === activeDayPlan[day.date]) || day.plans[0];
      items = activePlan.items;
      activePlanId = activePlan.id;
      planTabsHtml = `
        <div class="day-plan-tabs">
          ${day.plans.map(p => `
            <button class="day-plan-tab${p.id === activePlan.id ? " is-active" : ""}" data-plan-id="${p.id}">${p.label}</button>
          `).join("")}
        </div>
      `;
    }
    if (day.planNote) planTabsHtml += `<div class="day-plan-note">${day.planNote}</div>`;

    const itemsHtml = items.map((item, idx) => {
      if (item.type === "transport") {
        const m = meta[item.transport] || { label: item.transport, color: "coral" };
        return `
          <div class="timeline__transport">
            <span class="transport-tag transport-tag--${item.transport}">
              <svg><use href="#icon-${item.transport}"/></svg>${m.label}
            </span>
            <span>${item.label}</span>
          </div>
        `;
      }
      const eventClasses = [
        item.highlight ? "is-highlight" : "",
        item.important ? "is-important" : "",
        item.stay ? "is-stay" : "",
        item.meal ? "is-meal" : "",
      ].filter(Boolean).join(" ");

      const slotKey = item.meal && item.foodLink ? `${day.date}::${activePlanId}::${idx}` : null;
      const mealPick = slotKey ? getMealPick(slotKey) : null;
      const mealPickPerson = mealPick ? PEOPLE.find(p => p.id === mealPick.personId) : null;

      return `
        <div class="timeline__event ${eventClasses}">
          ${item.time ? `<div class="timeline__time">${item.time}</div>` : ""}
          <div class="timeline__place">${item.place || ""}${item.highlight ? '<span class="tag tag--must">必去</span>' : ""}${item.needsBooking ? '<span class="tag tag--booking">需預約</span>' : ""}${item.important ? '<span class="tag tag--important">重要</span>' : ""}${item.stay ? '<span class="tag tag--stay">住宿</span>' : ""}${item.meal ? '<span class="tag tag--meal">用餐</span>' : ""}${item.tentative && !mealPick ? '<span class="tag tag--tentative">暫定</span>' : ""}${(item.people || []).map(pid => {
            const p = PEOPLE.find(person => person.id === pid);
            return p ? `<span class="tag tag--person" style="background:var(--${p.color})">${p.name}專屬</span>` : "";
          }).join("")}</div>
          <div class="timeline__activity${item.tentative && mealPick ? " is-replaced" : ""}">${item.activity || ""}</div>
          ${item.stops ? `
            <${item.stopsUnordered ? "ul" : "ol"} class="timeline__stops${item.stopsUnordered ? " timeline__stops--bullets" : ""}">
              ${item.stops.map(s => typeof s === "string"
                ? `<li>${s}</li>`
                : `<li>${s.name}${s.map ? ` <a href="${s.map}" target="_blank" rel="noopener">Google 地圖</a>` : ""}</li>`
              ).join("")}
            </${item.stopsUnordered ? "ul" : "ol"}>
          ` : ""}
          ${mealPick ? `
            <div class="timeline__meal-pick">
              <svg><use href="#icon-food"/></svg>
              ${item.tentative ? "改吃" : "已指定"}：${escapeHtml(mealPick.itemName || "")}${mealPickPerson ? `（${mealPickPerson.name} 指定）` : ""}
              <button class="timeline__meal-unpick" data-slot-key="${slotKey}" title="取消指定">✕</button>
            </div>
          ` : ""}
          ${item.note ? `
            <div class="timeline__note">
              ${item.note}
              ${item.foodLink || item.foodRef ? `
                <button class="timeline__food-link" data-food-region="${[].concat(item.foodLink || item.foodRef)[0]}" title="前往美食清單">
                  <svg><use href="#icon-food"/></svg>
                </button>
              ` : ""}
            </div>
          ` : ""}
        </div>
      `;
    }).join("");

    return `
      <div class="day-panel" data-day-date="${day.date}">
        ${day.scene ? `
          <div class="day-scene">
            <svg class="float-gentle"><use href="#${day.scene}"/></svg>
          </div>
        ` : ""}
        <h3 class="day-title">${day.date} (${day.weekday})　${day.title}</h3>
        ${planTabsHtml}
        <div class="timeline">${itemsHtml}</div>
        <div class="day-memo">
          <div class="day-memo__label">
            <svg><use href="#icon-memo"/></svg>
            ${me ? `${day.date} ${me.name} 的小筆記` : `${day.date} 我的小筆記`}
          </div>
          <textarea class="day-memo__textarea" placeholder="想去哪、想買什麼，隨手記一下…"${me ? "" : " disabled"}>${me ? escapeHtml(savedMemo) : ""}</textarea>
          ${me ? "" : `<button type="button" class="day-memo__set-identity">選擇身份後即可記錄專屬筆記</button>`}
        </div>
      </div>
    `;
  }

  function initDayPlanTabs() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".day-plan-tab");
      if (!btn) return;
      const panel = btn.closest(".day-panel");
      if (!panel) return;
      const date = panel.dataset.dayDate;
      const day = TRIP_DATA.days.find(d => d.date === date);
      if (!day) return;
      activeDayPlan[date] = btn.dataset.planId;
      swapDayPanel(panel.parentElement, buildTimelineHtml(day));
    });
  }

  /* 把 day panel 換成新的 HTML。若是同一天重繪（雲端同步回來、切換身份、切換方案、指定用餐…），
     保留原本的 panel 與 Banner，只換掉其餘內容，避免 day-pop 進場動畫和 Banner 過場動畫重播而「跳一下」 */
  function swapDayPanel(wrap, html) {
    const tpl = document.createElement("div");
    tpl.innerHTML = html;
    const fresh = tpl.querySelector(".day-panel");
    const prev = wrap.querySelector(".day-panel");

    if (prev && fresh && prev.dataset.dayDate === fresh.dataset.dayDate) {
      const keepScene = prev.querySelector(":scope > .day-scene");
      [...prev.children].forEach(c => { if (c !== keepScene) c.remove(); });
      [...fresh.children].forEach(c => {
        if (keepScene && c.classList.contains("day-scene")) return;
        prev.appendChild(c);
      });
      wireDayMemo(prev);
    } else {
      wrap.replaceChildren(...tpl.childNodes);
      wireDayMemo(wrap.querySelector(".day-panel"));
    }
  }

  /* ---------------- 行程頁：日期 tab + 時間軸 ---------------- */
  function renderItinerary() {
    const tabsWrap = document.getElementById("dayTabs");
    const panelWrap = document.getElementById("dayPanelWrap");
    const key = "selectedDayIndex";

    tabsWrap.innerHTML = TRIP_DATA.days.map((d, i) => `
      <button class="day-tab" data-idx="${i}">
        <div class="day-tab__date">${d.date}</div>
        <div class="day-tab__weekday">(${d.weekday})</div>
      </button>
    `).join("");

    function renderDay(idx) {
      const day = TRIP_DATA.days[idx];
      swapDayPanel(panelWrap, buildTimelineHtml(day));

      tabsWrap.querySelectorAll(".day-tab").forEach(t => {
        t.classList.toggle("is-active", Number(t.dataset.idx) === idx);
      });
      localStorage.setItem(key, idx);
    }

    tabsWrap.querySelectorAll(".day-tab").forEach(t => {
      t.addEventListener("click", () => {
        renderDay(Number(t.dataset.idx));
        t.scrollIntoView({ behavior: prefersReduced.matches ? "auto" : "smooth", inline: "center", block: "nearest" });
      });
    });

    selectItineraryDay = (idx) => {
      renderDay(idx);
      const tab = tabsWrap.querySelector(`.day-tab[data-idx="${idx}"]`);
      if (tab) tab.scrollIntoView({ behavior: prefersReduced.matches ? "auto" : "smooth", inline: "center", block: "nearest" });
    };

    const todayIdx = findTodayIndex();
    const saved = localStorage.getItem(key);
    renderDay(todayIdx !== -1 ? todayIdx : (saved !== null ? Number(saved) : 0));

    if (CHECKLIST_API_URL) {
      fetchMemosRemote().then(rows => {
        if (!rows) return;
        memoCache = rows;
        const ta = panelWrap.querySelector(".day-memo__textarea");
        if (ta && document.activeElement === ta) return; // 避免蓋掉正在輸入的內容
        const activeTab = tabsWrap.querySelector(".day-tab.is-active");
        if (activeTab) renderDay(Number(activeTab.dataset.idx));
      });
    }
  }

  function findTodayIndex() {
    const now = new Date();
    const y = now.getFullYear();
    return TRIP_DATA.days.findIndex(d => {
      const [m, day] = d.date.split("/").map(Number);
      const target = new Date(y, m - 1, day);
      return target.toDateString() === now.toDateString();
    });
  }

  /* ---------------- 首頁狀態：出發前／旅行中／已結束 ---------------- */
  function renderHomeStatus() {
    const upcoming = document.getElementById("homeUpcoming");
    const today = document.getElementById("homeToday");
    const ended = document.getElementById("homeEnded");
    const now = Date.now();
    const start = new Date(TRIP_DATA.startDate).getTime();
    const end = new Date(TRIP_DATA.endDate).getTime();
    const todayIdx = findTodayIndex();

    upcoming.style.display = "none";
    today.style.display = "none";
    ended.style.display = "none";

    if (todayIdx !== -1) {
      // 旅行中：顯示當天行程
      const day = TRIP_DATA.days[todayIdx];
      document.getElementById("todayBanner").innerHTML =
        `<svg><use href="#icon-snow"/></svg> 今天是 ${day.date} (${day.weekday})`;
      document.getElementById("todayPanelWrap").innerHTML = buildTimelineHtml(day);
      today.style.display = "block";
    } else if (now > end) {
      // 旅行已結束
      ended.style.display = "block";
    } else {
      // 出發前
      upcoming.style.display = "block";
    }
  }

  /* ---------------- 美食頁 ---------------- */
  let activeFoodRegion = null;

  // 口袋名單愛心（複用 CHECKLIST_API_URL 同一個 Apps Script 部署，Sheet 另開 "Likes" 分頁）
  let foodLikesCache = [];

  function foodItemId(regionId, category, name) {
    return `${regionId}::${category}::${name}`;
  }

  function fetchLikesRemote() {
    if (!CHECKLIST_API_URL) return Promise.resolve(null);
    return fetch(`${CHECKLIST_API_URL}?type=likes`)
      .then(res => res.json())
      .catch(() => null);
  }

  function syncLike(itemId, personId, liked) {
    fetch(CHECKLIST_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // 用 text/plain 避免觸發 CORS 預檢請求
      body: JSON.stringify({ type: "like", itemId, personId, liked }),
    }).catch(() => {});
  }

  function buildHeartHtml(itemId) {
    const likers = foodLikesCache.filter(r => r.itemId === itemId && r.liked);
    const names = likers.map(l => (PEOPLE.find(p => p.id === l.personId) || {}).name).filter(Boolean);

    return `
      <div class="food-card__like-wrap">
        <button class="food-card__like${likers.length ? " is-liked" : ""}" data-item-id="${itemId}" title="按愛心表示喜歡">
          <svg><use href="#icon-heart"/></svg>
          <span class="food-card__like-count">${likers.length}</span>
        </button>
        ${names.length ? `<span class="food-card__likers">${names.join("、")}</span>` : ""}
      </div>
    `;
  }

  function bindHeartButtons(wrap) {
    wrap.querySelectorAll(".food-card__like").forEach(btn => {
      btn.addEventListener("click", () => {
        const me = getMyIdentity();
        if (!me) {
          openIdentityModal();
          return;
        }
        const itemId = btn.dataset.itemId;
        const likers = foodLikesCache.filter(r => r.itemId === itemId);
        const existing = likers.find(l => l.personId === me.id);
        const nextLiked = !(existing && existing.liked);

        if (existing) {
          existing.liked = nextLiked;
        } else {
          foodLikesCache.push({ itemId, personId: me.id, liked: nextLiked });
        }

        if (CHECKLIST_API_URL) syncLike(itemId, me.id, nextLiked);
        renderFoodContent();
      });
    });
  }

  function renderFood() {
    const regions = TRIP_DATA.foodOptions.regions;
    const tabsWrap = document.getElementById("foodRegionTabs");
    if (!activeFoodRegion) activeFoodRegion = regions[0].id;

    tabsWrap.innerHTML = regions.map(region => `
      <button class="food-region-tab${region.id === activeFoodRegion ? " is-active" : ""}" data-region="${region.id}">${region.label}</button>
    `).join("");

    tabsWrap.querySelectorAll(".food-region-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFoodRegion = btn.dataset.region;
        renderFood();
      });
    });

    renderFoodContent();

    if (CHECKLIST_API_URL) {
      fetchLikesRemote().then(rows => {
        if (!rows) return;
        foodLikesCache = rows;
        renderFoodContent();
      });
      if (!mealPickCache) {
        fetchMealPicksRemote().then(state => {
          if (!state) return;
          mealPickCache = state;
          renderFoodContent();
          renderItinerary();
          renderHomeStatus();
        });
      }
    }
  }

  function renderFoodContent() {
    const wrap = document.getElementById("foodContent");
    const region = TRIP_DATA.foodOptions.regions.find(r => r.id === activeFoodRegion);

    if (!region.groups.length) {
      wrap.innerHTML = `<p class="food-empty-note">還沒有名單，大家一起討論想吃什麼～</p>`;
      return;
    }

    wrap.innerHTML = (region.note ? `<p class="food-region-note">${region.note}</p>` : "") + region.groups.map(group => `
      <div class="food-group">
        <div class="food-group__title">
          <span class="food-group__dot food-group__dot--${group.color}"></span>${group.category}
        </div>
        <div class="food-list">
          ${group.items.map(it => `
            <div class="food-card food-card--${group.color}">
              <div class="food-card__head">
                <div class="food-card__name">${it.name}</div>
                ${buildFoodMapLinks(it)}
              </div>
              <div class="food-card__desc">${it.desc}</div>
              ${buildFoodHoursHtml(it)}
              ${buildHeartHtml(foodItemId(region.id, group.category, it.name))}
              ${buildFoodAssignHtml(region.id, foodItemId(region.id, group.category, it.name), escapeHtml(it.name), it)}
            </div>
          `).join("")}
        </div>
      </div>
    `).join("");

    bindHeartButtons(wrap);
    bindFoodAssignSelects(wrap);
  }

  /* ---------------- 口袋名單指定用餐（把某道菜指定到某一天的某一餐，複用同一個 Apps Script，Sheet 另開 "MealPicks" 分頁） ---------------- */
  const MEALPICK_STORAGE_KEY = "mealPicks"; // { [slotKey]: { itemId, personId } }
  let mealPickCache = null; // 雲端資料抓回來後覆蓋，null 代表還沒抓到

  function getLocalMealPicks() {
    return JSON.parse(localStorage.getItem(MEALPICK_STORAGE_KEY) || "{}");
  }
  function setLocalMealPicks(state) {
    localStorage.setItem(MEALPICK_STORAGE_KEY, JSON.stringify(state));
  }

  function fetchMealPicksRemote() {
    if (!CHECKLIST_API_URL) return Promise.resolve(null);
    return fetch(`${CHECKLIST_API_URL}?type=mealpicks`)
      .then(res => res.json())
      .catch(() => null);
  }

  function syncMealPick(slotKey, itemId, itemName, personId) {
    fetch(CHECKLIST_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // 用 text/plain 避免觸發 CORS 預檢請求
      body: JSON.stringify({ type: "mealpick", slotKey, itemId: itemId || "", itemName: itemName || "", personId: personId || "" }),
    }).catch(() => {});
  }

  function getMealPicksState() {
    return mealPickCache || getLocalMealPicks();
  }

  function getMealPick(slotKey) {
    return getMealPicksState()[slotKey] || null;
  }

  // 一道菜同時間只能指定到一餐，指定到新的一餐時自動清掉舊的
  function findSlotKeyForItem(itemId) {
    const state = getMealPicksState();
    return Object.keys(state).find(key => state[key] && state[key].itemId === itemId) || null;
  }

  function setMealPick(slotKey, itemId, itemName, personId) {
    const local = getLocalMealPicks();
    if (itemId) {
      local[slotKey] = { itemId, itemName: itemName || "", personId: personId || "" };
    } else {
      delete local[slotKey];
    }
    setLocalMealPicks(local);
    if (mealPickCache) {
      if (itemId) mealPickCache[slotKey] = { itemId, itemName: itemName || "", personId: personId || "" };
      else delete mealPickCache[slotKey];
    }
    if (CHECKLIST_API_URL) syncMealPick(slotKey, itemId, itemName, personId);
  }

  // 掃過所有天數（含方案）找出「待討論、可指定美食」的用餐時段
  function getAllMealSlots() {
    const slots = [];
    TRIP_DATA.days.forEach(day => {
      const planGroups = Array.isArray(day.plans)
        ? day.plans.map(p => ({ planId: p.id, planLabel: p.label, items: p.items }))
        : [{ planId: "", planLabel: "", items: day.items }];

      planGroups.forEach(({ planId, planLabel, items }) => {
        items.forEach((item, idx) => {
          if (item.meal && item.foodLink) {
            slots.push({
              key: `${day.date}::${planId}::${idx}`,
              dayDate: day.date,
              weekday: day.weekday,
              planLabel,
              regionIds: [].concat(item.foodLink),
              mealLabel: item.mealLabel,
              time: item.time,
              place: item.place,
              activity: item.activity,
            });
          }
        });
      });
    });
    return slots;
  }

  function mealSlotLabel(slot) {
    const planPart = slot.planLabel ? `〔${slot.planLabel}〕` : "";
    const where = slot.mealLabel || slot.activity || slot.place || "";
    return `${slot.dayDate}(${slot.weekday}) ${planPart}${slot.time ? slot.time + " " : ""}${where}`;
  }

  /* 營業時間：hours 是 "11:00-15:00, 17:00-21:00" 這種字串，closed 是公休的星期（"一"…"日"），
     用來判斷能不能指定到某一餐；沒有 hours 的店一律視為可以指定 */
  const toMin = (h, m) => Number(h) * 60 + Number(m);
  function parseHourRanges(str) {
    const out = [];
    String(str || "").replace(/(\d{1,2}):(\d{2})\s*[-~～]\s*(\d{1,2}):(\d{2})/g, (_, h1, m1, h2, m2) => {
      const a = toMin(h1, m1);
      let b = toMin(h2, m2);
      if (b <= a) b += 24 * 60; // 營業到半夜
      out.push([a, b]);
    });
    return out;
  }
  function slotTimeRange(time) {
    const m = String(time || "").match(/(\d{1,2}):(\d{2})(?:\s*-\s*(\d{1,2}):(\d{2}))?/);
    if (!m) return null;
    const start = toMin(m[1], m[2]);
    return [start, m[3] ? toMin(m[3], m[4]) : start + 60];
  }
  // 回傳 null 代表可以指定，否則回傳不能指定的原因
  function foodSlotBlockReason(it, slot) {
    if (!it || !it.hours) return null;
    if ((it.closed || []).includes(slot.weekday)) return "公休";
    const ranges = parseHourRanges(it.hours);
    const sr = slotTimeRange(slot.time);
    if (!ranges.length || !sr) return null;
    const [s, e] = sr;
    return ranges.some(([a, b]) => s < b && e > a) ? null : "未營業";
  }
  function buildFoodHoursHtml(it) {
    if (!it.hours && !it.hoursNote) return "";
    const parts = [];
    if (it.hours) parts.push(it.hours);
    if (it.closed && it.closed.length) parts.push(`週${it.closed.join("、")}公休`);
    if (it.hoursNote) parts.push(it.hoursNote);
    return `<div class="food-card__hours"><svg><use href="#icon-clock"/></svg>${parts.join("｜")}</div>`;
  }

  function buildFoodAssignHtml(regionId, itemId, itemName, it) {
    const slots = getAllMealSlots().filter(s => s.regionIds.includes(regionId));
    if (!slots.length) return "";
    const assignedSlotKey = findSlotKeyForItem(itemId);
    return `
      <div class="food-card__assign${assignedSlotKey ? " is-assigned" : ""}">
        <svg><use href="#icon-food"/></svg>
        <select class="food-card__assign-select" data-item-id="${itemId}" data-item-name="${itemName}">
          <option value="">指定到哪一餐…</option>
          ${slots.map(s => {
            const reason = foodSlotBlockReason(it, s);
            const selected = assignedSlotKey === s.key;
            return `<option value="${s.key}"${selected ? " selected" : ""}${reason && !selected ? " disabled" : ""}>${mealSlotLabel(s)}${reason ? `（${reason}）` : ""}</option>`;
          }).join("")}
        </select>
      </div>
    `;
  }

  function bindFoodAssignSelects(wrap) {
    wrap.querySelectorAll(".food-card__assign-select").forEach(sel => {
      sel.addEventListener("change", () => {
        const itemId = sel.dataset.itemId;
        const itemName = sel.dataset.itemName;
        const newSlotKey = sel.value;
        const me = getMyIdentity();

        const prevSlotKey = findSlotKeyForItem(itemId);
        if (prevSlotKey && prevSlotKey !== newSlotKey) setMealPick(prevSlotKey, null);
        if (newSlotKey) setMealPick(newSlotKey, itemId, itemName, me ? me.id : "");

        renderFoodContent();
        renderItinerary();
        renderHomeStatus();
      });
    });
  }

  function buildFoodMapLinks(it) {
    const links = it.maps || (it.map ? [it.map] : []);
    if (!links.length && !it.ig) return "";
    return `
      <span class="food-card__maps">
        ${links.map((url, i) => `
          <a class="food-card__map-link" href="${url}" target="_blank" rel="noopener" title="在 Google 地圖開啟${links.length > 1 ? `（${i + 1}）` : ""}">
            <svg><use href="#icon-map-pin"/></svg>
          </a>
        `).join("")}
        ${it.ig ? `
          <a class="food-card__map-link food-card__map-link--ig" href="${it.ig}" target="_blank" rel="noopener" title="在 Instagram 開啟">
            <svg><use href="#icon-instagram"/></svg>
          </a>
        ` : ""}
      </span>
    `;
  }

  /* ---------------- 裝備頁 ---------------- */
  function renderGear() {
    const wrap = document.getElementById("gearContent");
    const g = TRIP_DATA.gear;

    function groupHtml(group, extraClass) {
      return `
        <div class="gear-group ${extraClass}">
          <div class="section-title" style="font-size:1rem;"><svg><use href="#icon-ski"/></svg><h3 style="margin:0;">${group.title}</h3></div>
          <div class="gear-group__note">${group.note}</div>
          <div class="gear-list">
            ${group.items.map(it => `
              <div class="gear-item">
                <div class="gear-item__main">
                  <div class="gear-item__name">${it.name}</div>
                  ${it.note ? `<div class="gear-item__note">${it.note}</div>` : ""}
                </div>
                ${it.price ? `<div class="gear-item__price">${it.price}</div>` : ""}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    wrap.innerHTML = groupHtml(g.rental, "gear-group--rental") + groupHtml(g.selfPrepare, "gear-group--self");
  }

  /* ---------------- 帳務頁：標出自己的那一列 ---------------- */
  function highlightMyExpenseRow() {
    const me = getMyIdentity();
    document.querySelectorAll("#expenseTable tbody tr").forEach(tr => {
      tr.classList.toggle("is-me-row", !!me && tr.dataset.name === me.name);
    });
  }

  /* ---------------- 帳務頁 ---------------- */
  function renderFinance() {
    const table = document.getElementById("expenseTable");
    const cols = TRIP_DATA.expenseColumns;

    const thead = `
      <thead>
        <tr><th class="th-name" rowspan="2">姓名</th>${
          groupHeader(cols)
        }</tr>
        <tr>${cols.map(c => `<th data-group="${c.group}">${c.label}</th>`).join("")}</tr>
      </thead>
    `;

    function groupHeader(cols) {
      const groups = [];
      cols.forEach(c => {
        if (groups.length && groups[groups.length - 1].name === c.group) {
          groups[groups.length - 1].span++;
        } else {
          groups.push({ name: c.group, span: 1 });
        }
      });
      return groups.map(g => `<th colspan="${g.span}" data-group="${g.name}">${g.name}</th>`).join("");
    }

    const tbody = `
      <tbody>
        ${TRIP_DATA.expenses.map(row => `
          <tr data-name="${row.name}">
            <td>${row.name}</td>
            ${cols.map(c => `<td data-group="${c.group}">${row[c.key] || "—"}</td>`).join("")}
          </tr>
        `).join("")}
      </tbody>
    `;

    table.innerHTML = thead + tbody;
    highlightMyExpenseRow();

    document.getElementById("expenseFootnotes").innerHTML =
      TRIP_DATA.expenseFootnotes.map(f => `<li>${f}</li>`).join("");

    document.getElementById("paymentList").innerHTML =
      TRIP_DATA.payments.map(p => `
        <div class="payment-item">
          <div>
            <div class="payment-item__category">${p.category}</div>
            <div class="payment-item__meta">付款人：${p.payer}${p.date ? "　" + p.date : ""}${p.note ? "　" + p.note : ""}</div>
          </div>
          <div class="payment-item__amount ${p.amount ? "" : "is-pending"}">${p.amount || "待補登"}</div>
        </div>
      `).join("");

    renderSettlement();

    const tabs = document.querySelectorAll(".finance-tab");
    tabs.forEach(t => {
      t.addEventListener("click", () => {
        tabs.forEach(x => x.classList.toggle("is-active", x === t));
        document.querySelectorAll(".finance-panel").forEach(p => {
          p.classList.toggle("is-active", p.id === "panel-" + t.dataset.finance);
        });
      });
    });
  }

  /* ---------------- 收款進度 ---------------- */
  const fmtMoney = (cur, n) => (cur === "jpy" ? "¥" : "$") + n.toLocaleString("en-US");

  function renderSettlement() {
    const st = TRIP_DATA.settlement;
    const list = document.getElementById("settleList");
    if (!st || !list) return;
    const me = getMyIdentity();
    const personName = id => (PEOPLE.find(p => p.id === id) || {}).name || id;

    list.innerHTML = st.households.map(h => {
      const isMine = !!me && h.members.includes(me.id);
      const totals = {};
      let pendingCount = 0;
      const rate = st.twdPerJpy;
      const rows = st.items.map(item => {
        // 每人金額加總成這一戶的金額；null 代表金額還沒確定
        const sum = {};
        h.members.forEach(m => {
          const a = item.amounts[m] || item.amounts.all;
          Object.keys(a).forEach(c => {
            sum[c] = a[c] == null || sum[c] === null ? null : (sum[c] || 0) + a[c];
          });
        });
        const paid = !h.self && (h.paid || []).includes(item.key);
        const status = h.self ? "self" : paid ? "paid" : "due";
        let main, sub = "";
        if ("twd" in sum && sum.twd === null) {
          main = "12/14 確認";
          if (sum.jpy) sub = `訂房價 ${fmtMoney("jpy", sum.jpy)}`;
          if (status === "due") pendingCount++;
        } else if (h.payIn === "jpy" && status === "due" && sum.twd != null) {
          // 台幣收款金額（含手續費）換算成日幣
          if (rate) {
            const jpy = Math.round(sum.twd / rate);
            main = fmtMoney("jpy", jpy);
            sub = `${fmtMoney("twd", sum.twd)} 換算`;
            totals.jpy = (totals.jpy || 0) + jpy;
          } else {
            main = fmtMoney("twd", sum.twd);
            sub = "匯率確定後換算日幣";
            totals.twd = (totals.twd || 0) + sum.twd;
          }
        } else {
          const cur = sum.twd != null ? "twd" : "jpy";
          main = fmtMoney(cur, sum[cur]);
          if (status === "due") totals[cur] = (totals[cur] || 0) + sum[cur];
        }
        const label = { self: "不用收", paid: "已付", due: "待付" }[status];
        const pending = main === "12/14 確認";
        return `
          <li class="settle-row settle-row--${status}${pending ? " is-pending" : ""}">
            <span class="settle-row__label">${item.label}${item.note ? `<small>${item.note}</small>` : ""}</span>
            <span class="settle-row__amount">${main}${sub ? `<small>${sub}</small>` : ""}</span>
            <span class="settle-chip settle-chip--${status}">${label}</span>
          </li>`;
      }).join("");
      const parts = Object.keys(totals).map(c => fmtMoney(c, totals[c]));
      if (pendingCount) parts.push("住宿（12/14 確認）");
      const summary = h.self
        ? `<span class="settle-total settle-total--self">不用收</span>`
        : parts.length
          ? `<span class="settle-total">待付 ${parts.join(" ＋ ")}</span>`
          : `<span class="settle-total settle-total--done">已付清</span>`;
      return `
        <div class="settle-card${h.self ? " settle-card--self" : ""}${isMine ? " is-mine" : ""}">
          <div class="settle-card__head">
            <span class="settle-card__name">${h.members.map(personName).join(" ＆ ")}</span>
            ${summary}
          </div>
          ${h.note ? `<div class="settle-card__note">${h.note}</div>` : ""}
          <ul class="settle-rows">${rows}</ul>
        </div>`;
    }).join("");

    const os = st.onsite;
    if (os) {
      document.getElementById("settleOnsite").innerHTML = `
        <div class="settle-card settle-card--onsite">
          <div class="settle-card__head">
            <span class="settle-card__name">現場由${os.payer}代付（日幣）</span>
          </div>
          <div class="settle-card__note">${os.note}</div>
          <ul class="settle-rows">
            ${os.items.map(i => `
              <li class="settle-row">
                <span class="settle-row__label">${i.label}<small>${i.total ? "合計" : "合計約"} ${fmtMoney("jpy", i.total || i.perPerson * i.people)}（${i.people} 人）</small>${i.note ? `<small>${i.note}</small>` : ""}</span>
                <span class="settle-row__amount">每人 ${fmtMoney("jpy", i.perPerson)}</span>
              </li>`).join("")}
          </ul>
        </div>`;
    }
  }

  /* ---------------- 背景飄雪（減少動態時不產生） ---------------- */
  function initSnowfall() {
    if (prefersReduced.matches) return;
    const wrap = document.getElementById("snowfall");
    const count = window.innerWidth < 500 ? 10 : 18;
    for (let i = 0; i < count; i++) {
      const size = 8 + Math.random() * 10;
      const left = Math.random() * 100;
      const duration = 8 + Math.random() * 10;
      const delay = Math.random() * 10;
      const svg = `
        <svg style="left:${left}%; width:${size}px; height:${size}px; animation-duration:${duration}s; animation-delay:-${delay}s;" viewBox="0 0 24 24">
          <use href="#icon-snow" style="color:#A8D3E6"></use>
        </svg>
      `;
      wrap.insertAdjacentHTML("beforeend", svg);
    }
  }

  /* ---------------- 行程跳轉美食清單 ---------------- */
  function initFoodLinks() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".timeline__food-link");
      if (!btn) return;
      activeFoodRegion = btn.dataset.foodRegion;
      showPage("food");
      renderFood();
    });
  }

  /* ---------------- 行程頁：取消指定用餐 ---------------- */
  function initMealUnpick() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".timeline__meal-unpick");
      if (!btn) return;
      setMealPick(btn.dataset.slotKey, null);
      renderItinerary();
      renderFoodContent();
      renderHomeStatus();
    });
  }

  /* ---------------- 首頁按鈕 ---------------- */
  function initHomeButtons() {
    document.getElementById("gotoItineraryBtn").addEventListener("click", () => {
      showPage("itinerary");
      const idx = findTodayIndex();
      if (idx !== -1) selectItineraryDay(idx);
    });
    document.getElementById("gotoFinanceBtn").addEventListener("click", () => {
      showPage("finance");
    });
  }

  /* ---------------- 啟動 ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initMotionToggle();
    initIdentity();
    initNav();
    initCountdown();
    renderFlights();
    renderStays();
    renderChecklist();
    renderItinerary();
    renderFood();
    renderGear();
    renderFinance();
    renderHomeStatus();
    initHomeButtons();
    initFoodLinks();
    initMealUnpick();
    initDayPlanTabs();
    initSnowfall();
    initMemoFab();

    refreshPersonalization = () => {
      renderChecklist();
      renderItinerary();
      highlightMyExpenseRow();
      renderSettlement();
    };
  });
})();

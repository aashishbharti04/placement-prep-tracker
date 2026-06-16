/* Placement Prep Tracker — vanilla JS, no dependencies, no build step.
 * Data lives in localStorage so your edits persist in your browser.
 * Use "Export" to download JSON and commit it to your fork. */

(function () {
  "use strict";

  const STAGES = ["Wishlist", "Applied", "OA", "Interview", "Offer", "Rejected"];
  const STORE_KEY = "ppt.applications.v1";

  /** @type {Array<Object>} */
  let apps = load();

  // ---- persistence --------------------------------------------------------
  function load() {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (_) { /* ignore corrupt storage */ }
    return (window.SEED_APPLICATIONS || []).map((a) => ({ ...a }));
  }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(apps)); } catch (_) {}
  }

  // ---- helpers ------------------------------------------------------------
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"]/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function currentFilter() {
    return ($("#search").value || "").trim().toLowerCase();
  }

  // ---- rendering ----------------------------------------------------------
  function render() {
    renderStats();
    renderBoard();
  }

  function renderStats() {
    const total = apps.length;
    const active = apps.filter((a) => !["Offer", "Rejected"].includes(a.stage)).length;
    const interviews = apps.filter((a) => a.stage === "Interview").length;
    const offers = apps.filter((a) => a.stage === "Offer").length;
    const decided = apps.filter((a) => ["Offer", "Rejected"].includes(a.stage)).length;
    const rate = decided ? Math.round((offers / decided) * 100) : 0;

    const stats = [
      { num: total, label: "Total", cls: "" },
      { num: active, label: "Active", cls: "accent-cyan" },
      { num: interviews, label: "Interviews", cls: "accent-magenta" },
      { num: offers, label: "Offers", cls: "accent-green" },
      { num: rate + "%", label: "Offer rate", cls: "accent-amber" },
    ];
    const box = $("#stats");
    box.innerHTML = "";
    stats.forEach((s) => {
      const node = el("div", "stat " + s.cls);
      node.appendChild(el("div", "num", esc(s.num)));
      node.appendChild(el("div", "label", esc(s.label)));
      box.appendChild(node);
    });
  }

  function renderBoard() {
    const board = $("#board");
    board.innerHTML = "";
    const filter = currentFilter();

    STAGES.forEach((stage) => {
      const items = apps
        .map((a, i) => ({ a, i }))
        .filter(({ a }) => a.stage === stage)
        .filter(({ a }) =>
          !filter ||
          (a.company + " " + a.role).toLowerCase().includes(filter));

      const col = el("div", "column stage-" + stage);
      const head = el("div", "col-head");
      head.innerHTML =
        `<span><span class="col-dot s"></span>${esc(stage)}</span>` +
        `<span class="count">${items.length}</span>`;
      col.appendChild(head);

      const list = el("div", "col-list");
      if (!items.length) {
        list.appendChild(el("div", "empty", "Nothing here yet"));
      }
      items.forEach(({ a, i }) => list.appendChild(card(a, i, stage)));
      col.appendChild(list);
      board.appendChild(col);
    });
  }

  function card(a, index, stage) {
    const c = el("div", "card s stage-" + stage);
    const link = a.link
      ? ` · <a class="link" href="${esc(a.link)}" target="_blank" rel="noopener">link</a>`
      : "";
    c.innerHTML =
      `<div class="company">${esc(a.company)}</div>` +
      `<div class="role">${esc(a.role)}</div>` +
      `<div class="meta">${a.location ? "📍 " + esc(a.location) : ""}` +
      `${a.appliedDate ? " · 🗓 " + esc(a.appliedDate) : ""}${link}</div>` +
      (a.nextStep ? `<div class="next"><b>Next:</b> ${esc(a.nextStep)}</div>` : "");

    const actions = el("div", "card-actions");
    const sel = el("select");
    STAGES.forEach((s) => {
      const o = el("option", null, s);
      o.value = s;
      if (s === a.stage) o.selected = true;
      sel.appendChild(o);
    });
    sel.title = "Move stage";
    sel.addEventListener("change", () => { apps[index].stage = sel.value; save(); render(); });

    const edit = el("button", null, "✏️");
    edit.title = "Edit";
    edit.addEventListener("click", () => openModal(index));

    const del = el("button", null, "🗑");
    del.title = "Delete";
    del.addEventListener("click", () => {
      if (confirm(`Delete ${a.company} — ${a.role}?`)) {
        apps.splice(index, 1); save(); render();
      }
    });

    actions.append(sel, edit, del);
    c.appendChild(actions);
    return c;
  }

  // ---- modal --------------------------------------------------------------
  function openModal(index) {
    const form = $("#app-form");
    form.reset();
    $("#modal-title").textContent = index == null ? "Add application" : "Edit application";
    form.index.value = index == null ? "" : String(index);
    if (index != null) {
      const a = apps[index];
      ["company", "role", "location", "stage", "appliedDate", "link", "nextStep", "notes"]
        .forEach((k) => { if (form[k]) form[k].value = a[k] || ""; });
    }
    $("#modal").hidden = false;
  }
  function closeModal() { $("#modal").hidden = true; }

  function onSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = {
      company: form.company.value.trim(),
      role: form.role.value.trim(),
      location: form.location.value.trim(),
      stage: form.stage.value,
      appliedDate: form.appliedDate.value,
      link: form.link.value.trim(),
      nextStep: form.nextStep.value.trim(),
      notes: form.notes.value.trim(),
    };
    const idx = form.index.value;
    if (idx === "") apps.push(data);
    else apps[Number(idx)] = data;
    save(); closeModal(); render();
  }

  // ---- export / reset -----------------------------------------------------
  function exportJSON() {
    const blob = new Blob([JSON.stringify(apps, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = el("a");
    a.href = url;
    a.download = "applications.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function reset() {
    if (!confirm("Reset to the sample data? Your current entries will be cleared.")) return;
    apps = (window.SEED_APPLICATIONS || []).map((a) => ({ ...a }));
    save(); render();
  }

  // ---- wire up ------------------------------------------------------------
  function init() {
    $("#add-btn").addEventListener("click", () => openModal(null));
    $("#cancel-btn").addEventListener("click", closeModal);
    $("#export-btn").addEventListener("click", exportJSON);
    $("#reset-btn").addEventListener("click", reset);
    $("#app-form").addEventListener("submit", onSubmit);
    $("#search").addEventListener("input", renderBoard);
    $("#modal").addEventListener("click", (e) => {
      if (e.target.id === "modal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

const state = { region: "전체", category: "all", query: "" };
const cards = Array.from(document.querySelectorAll(".guide-card"));
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const regionBox = document.getElementById("regionChips") || document.getElementById("cityChips") || document.getElementById("stateChips");
const categoryChips = document.getElementById("categoryChips");

function cardRegion(card) {
  return card.dataset.region || card.dataset.city || card.dataset.state || "전체";
}

function filterGuides() {
  const q = state.query.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const matchRegion = state.region === "전체" || cardRegion(card) === state.region;
    const matchCat = state.category === "all" || card.dataset.cat === state.category;
    const matchQuery = !q || (card.dataset.search || "").includes(q);
    const show = matchRegion && matchCat && matchQuery;
    card.style.display = show ? "flex" : "none";
    if (show) visible += 1;
  });
  if (resultCount) resultCount.textContent = `${visible}개 가이드`;
}

window.prefillRequest = (title) => {
  const el = document.getElementById("reqFacility");
  if (el) el.value = title;
};

regionBox?.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  regionBox.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  state.region = btn.dataset.region || btn.dataset.city || btn.dataset.state || "전체";
  filterGuides();
});

categoryChips?.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  categoryChips.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  state.category = btn.dataset.cat;
  filterGuides();
});

searchInput?.addEventListener("input", (e) => {
  state.query = e.target.value;
  if (searchClear) searchClear.hidden = !state.query;
  filterGuides();
});

searchClear?.addEventListener("click", () => {
  state.query = "";
  if (searchInput) searchInput.value = "";
  searchClear.hidden = true;
  filterGuides();
});

if (window.location.hash === "#report-done") {
  const rbox = document.getElementById("report-done");
  if (rbox) { rbox.hidden = false; }
}

if (window.location.hash === "#request-done") {
  const box = document.getElementById("formResult");
  if (box) { box.hidden = false; box.textContent = "✅ 문의가 정상 접수되었습니다!"; }
}

filterGuides();

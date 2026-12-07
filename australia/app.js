const state = { st: "전체", category: "all", query: "" };
const cards = Array.from(document.querySelectorAll(".guide-card"));
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const stateChips = document.getElementById("stateChips");
const categoryChips = document.getElementById("categoryChips");

function filterGuides() {
  const q = state.query.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const matchState = state.st === "전체" || card.dataset.state === state.st;
    const matchCat = state.category === "all" || card.dataset.cat === state.category;
    const matchQuery = !q || card.dataset.search.includes(q);
    const show = matchState && matchCat && matchQuery;
    card.style.display = show ? "flex" : "none";
    if (show) visible += 1;
  });
  resultCount.textContent = `${visible}개 가이드`;
}
window.prefillRequest = (title) => {
  const el = document.getElementById("reqFacility");
  if (el) el.value = title;
};
searchInput?.addEventListener("input", (e) => { state.query = e.target.value; searchClear.hidden = !state.query; filterGuides(); });
searchClear?.addEventListener("click", () => { state.query = ""; searchInput.value = ""; searchClear.hidden = true; filterGuides(); });
stateChips?.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip"); if (!btn) return;
  stateChips.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active"); state.st = btn.dataset.state; filterGuides();
});
categoryChips?.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip"); if (!btn) return;
  categoryChips.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active"); state.category = btn.dataset.cat; filterGuides();
});
if (window.location.hash === "#request-done") {
  const box = document.getElementById("formResult");
  if (box) { box.hidden = false; box.textContent = "✅ 문의가 정상 접수되었습니다!"; }
}

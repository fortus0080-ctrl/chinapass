const state = { category: "all", query: "" };
const cards = Array.from(document.querySelectorAll(".guide-card"));
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const categoryChips = document.getElementById("categoryChips");
function filterGuides() {
  const q = state.query.trim().toLowerCase(); let v = 0;
  cards.forEach((c) => {
    const show = (state.category === "all" || c.dataset.cat === state.category) && (!q || c.dataset.search.includes(q));
    c.style.display = show ? "flex" : "none"; if (show) v++;
  });
  resultCount.textContent = `${v}개 가이드`;
}
searchInput?.addEventListener("input", (e) => { state.query = e.target.value; searchClear.hidden = !state.query; filterGuides(); });
searchClear?.addEventListener("click", () => { state.query = ""; searchInput.value = ""; searchClear.hidden = true; filterGuides(); });
categoryChips?.addEventListener("click", (e) => {
  const b = e.target.closest(".chip"); if (!b) return;
  categoryChips.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  b.classList.add("active"); state.category = b.dataset.cat; filterGuides();
});
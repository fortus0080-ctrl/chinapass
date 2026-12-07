const TALK_ZH = [
  "您好，我用护照在网上预约了门票，请帮我查一下。",
  "请问国际出发贵宾休息室在哪里？可以用这个预约吗？",
  "我没有中国手机号，请帮我取一个排队号，谢谢。",
  "师傅，请送我去长白山北景区池北区交通集散中心。"
];

const state = { category: "all", query: "" };
const cards = Array.from(document.querySelectorAll(".guide-card"));
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const categoryChips = document.getElementById("categoryChips");

function filterGuides() {
  const q = state.query.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const matchCat = state.category === "all" || card.dataset.cat === state.category;
    const matchQuery = !q || card.dataset.search.includes(q);
    const show = matchCat && matchQuery;
    card.style.display = show ? "flex" : "none";
    if (show) visible += 1;
  });
  resultCount.textContent = `${visible}개 가이드`;
}

window.prefillRequest = (title) => {
  const el = document.getElementById("reqFacility");
  if (el) el.value = title;
};

window.copyText = (idx, btn) => {
  navigator.clipboard?.writeText(TALK_ZH[idx]);
  const old = btn.textContent;
  btn.textContent = "복사 완료!";
  setTimeout(() => (btn.textContent = old), 1200);
};

searchInput?.addEventListener("input", (e) => {
  state.query = e.target.value;
  searchClear.hidden = !state.query;
  filterGuides();
});

searchClear?.addEventListener("click", () => {
  state.query = "";
  searchInput.value = "";
  searchClear.hidden = true;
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

document.getElementById("requestForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const facility = document.getElementById("reqFacility").value.trim();
  const date = document.getElementById("reqDate").value;
  const people = document.getElementById("reqPeople").value;
  const type = document.getElementById("reqType").value;
  const contact = document.getElementById("reqContact").value.trim();
  const note = document.getElementById("reqNote").value.trim();

  const summary = `[차이나패스 요청서]\n• 시설: ${facility}\n• 날짜/인원: ${date} / ${people}명\n• 유형: ${type}\n• 연락처: ${contact}\n• 메모: ${note || "없음"}`;
  navigator.clipboard?.writeText(summary).catch(() => {});

  const resultBox = document.getElementById("formResult");
  resultBox.hidden = false;
  resultBox.textContent = `요청서가 정리되어 클립보드에 복사되었습니다!\n\n${summary}`;
});

const TALK_ZH = [
  "您好，我用护照在网上预约了门票，请帮我查一下。",
  "请问国际出发贵宾休息室在哪里？可以用这个预约吗？",
  "我没有中国手机号，请帮我取一个排队号，谢谢。",
  "师傅，请送我去长白山北景区池北区交通集散中心。",
  "我是外国人，没有中国身份证，请问可以在人工窗口买票吗？",
  "请问直接刷护照就能进去吗？还是需要换纸质票？"
];

const state = { city: "전체", category: "all", query: "" };
const cards = Array.from(document.querySelectorAll(".guide-card"));
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const cityChips = document.getElementById("cityChips");
const categoryChips = document.getElementById("categoryChips");

function filterGuides() {
  const q = state.query.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const matchCity = state.city === "전체" || card.dataset.city === state.city;
    const matchCat = state.category === "all" || card.dataset.cat === state.category;
    const matchQuery = !q || card.dataset.search.includes(q);
    const show = matchCity && matchCat && matchQuery;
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

cityChips?.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  cityChips.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  state.city = btn.dataset.city;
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

document.getElementById("mailtoBtn")?.addEventListener("click", () => {
  const facility = document.getElementById("reqFacility").value.trim();
  const date = document.getElementById("reqDate").value;
  const people = document.getElementById("reqPeople").value;
  const type = document.getElementById("reqType").value;
  const contact = document.getElementById("reqContact").value.trim();
  const note = document.getElementById("reqNote").value.trim();
  const body = `[차이나패스 요청서]\n시설: ${facility}\n날짜/인원: ${date} / ${people}명\n유형: ${type}\n연락처: ${contact}\n메모: ${note || "없음"}`;
  window.location.href = `mailto:fortus0080@gmail.com?subject=${encodeURIComponent("[차이나패스] " + (facility || "예약대행 요청"))}&body=${encodeURIComponent(body)}`;
});

if (window.location.hash === "#request-done") {
  const box = document.getElementById("formResult");
  if (box) {
    box.hidden = false;
    box.textContent = "✅ 요청이 운영자 이메일로 정상 접수되었습니다! 확인 후 입력하신 연락처로 회신드릴게요.";
  }
}

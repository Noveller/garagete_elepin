const hunterSearch = document.querySelector("#hunter-search");
const normalizeHunterText = (text) => text.toLowerCase().normalize("NFD").replace(/\p{Mark}/gu, "").replace(/[^\p{Letter}\p{Number}]/gu, "");
const hunterGroups = [...document.querySelectorAll(".hunter-group")].map((section) => ({
  section,
  cards: [...section.querySelectorAll(".hunter-card")].map((card) => ({
    card,
    keywords: normalizeHunterText([
      card.dataset.search || card.textContent,
      card.dataset.modelCodes || "",
      ...[...card.querySelectorAll("[data-ro]")].map((item) => item.dataset.ro)
    ].join(" "))
  })),
  link: document.querySelector(`.hunter-categories a[href="#${section.id}"]`)
}));

hunterSearch.closest(".hunter-search").hidden = false;
hunterSearch.addEventListener("input", () => {
  const query = normalizeHunterText(hunterSearch.value);
  let hasResults = false;
  for (const { section, cards, link } of hunterGroups) {
    for (const {card, keywords} of cards) card.hidden = !keywords.includes(query);
    section.hidden = cards.every(({card}) => card.hidden);
    link.hidden = section.hidden;
    hasResults ||= !section.hidden;
  }
  document.querySelector(".hunter-no-results").hidden = hasResults;
});

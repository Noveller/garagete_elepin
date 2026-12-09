const mahaSearch = document.querySelector("#maha-search");
const normalizeMaha = (text) => text
  .normalize("NFD")
  .replace(/\p{Mark}/gu, "")
  .toLowerCase()
  .replace(/[^\p{Letter}\p{Number}]/gu, "");
const mahaSections = [...document.querySelectorAll(".maha-group")].map((section) => ({
  section,
  nav: document.querySelector(`.maha-nav a[href="#${section.id}"]`),
  groups: [...section.querySelectorAll(".maha-subgroup")].map((group) => ({
    group,
    cards: [...group.querySelectorAll(".maha-card")].map((card) => ({
      card,
      terms: normalizeMaha([
        card.dataset.model,
        card.dataset.code,
        group.querySelector("h3").dataset.ru,
        group.querySelector("h3").dataset.ro,
        card.querySelector(".maha-description").dataset.ru,
        card.querySelector(".maha-description").dataset.ro
      ].join(" "))
    }))
  }))
}));

mahaSearch.closest(".maha-search").hidden = false;
const noMatches = document.querySelector(".maha-empty");
mahaSearch.addEventListener("input", () => {
  const query = normalizeMaha(mahaSearch.value);
  let anyMatch = false;
  for (const {section, nav, groups} of mahaSections) {
    for (const {group, cards} of groups) {
      for (const {card, terms} of cards) card.hidden = !terms.includes(query);
      group.hidden = cards.every(({card}) => card.hidden);
    }
    section.hidden = groups.every(({group}) => group.hidden);
    nav.hidden = section.hidden;
    anyMatch ||= !section.hidden;
  }
  noMatches.hidden = anyMatch;
});

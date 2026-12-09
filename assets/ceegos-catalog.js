
const search = document.querySelector("#ceegos-search");
const catalogGroups = [...document.querySelectorAll(".ceegos-group")].map((section) => ({
  section,
  products: [...section.querySelectorAll(".ceegos-product")],
  link: document.querySelector(`.ceegos-categories a[href="#${section.id}"]`)
}));

const normalize = (value) => value.toLowerCase().normalize("NFD").replace(/\p{Mark}/gu, "").replace(/[^\p{Letter}\p{Number}]/gu, "");

search.closest(".ceegos-search").hidden = false;
search.addEventListener("input", () => {
  const query = normalize(search.value);
  let hasResults = false;
  for (const {section, products, link} of catalogGroups) {
    for (const product of products) {
      product.hidden = !normalize([product.dataset.model,product.textContent,...[...product.querySelectorAll("[data-ru][data-ro]")].flatMap(el=>[el.dataset.ru,el.dataset.ro])].join(" ")).includes(query);
    }
    section.hidden = products.every((product) => product.hidden);
    link.hidden = section.hidden;
    hasResults ||= !section.hidden;
  }
  document.querySelector(".ceegos-empty").hidden = hasResults;
});


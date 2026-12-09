const search = document.querySelector("#ceegos-search");
const catalogGroups = [...document.querySelectorAll(".ceegos-group")].map((section) => ({
  section,
  products: [...section.querySelectorAll(".ceegos-product")],
  link: document.querySelector(`.ceegos-categories a[href="#${section.id}"]`)
}));

const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

search.closest(".ceegos-search").hidden = false;
search.addEventListener("input", () => {
  const query = normalize(search.value);
  let hasResults = false;
  for (const {section, products, link} of catalogGroups) {
    for (const product of products) {
      product.hidden = !normalize(product.dataset.model).includes(query);
    }
    section.hidden = products.every((product) => product.hidden);
    link.hidden = section.hidden;
    hasResults ||= !section.hidden;
  }
  document.querySelector(".ceegos-empty").hidden = hasResults;
});

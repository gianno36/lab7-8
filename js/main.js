// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "UTM Cafe";

// Hide and show the welcome note
const noteBtn = document.querySelector("#noteBtn");
const note = document.querySelector("#note");

noteBtn.addEventListener("click", () => {
  note.classList.toggle("d-none");

  const isHidden = note.classList.contains("d-none");

  if (isHidden) {
    noteBtn.textContent = "Show note";
  } else {
    noteBtn.textContent = "Hide note";
  }

  noteBtn.setAttribute("aria-expanded", !isHidden);
});

const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;

  const goDark =
    root.getAttribute("data-bs-theme") !== "dark";

  root.setAttribute("data-bs-theme",
    goDark ? "dark" : "light");

  themeBtn.textContent =
    goDark ? "Light mode" : "Dark mode";

  themeBtn.setAttribute("aria-pressed", goDark);
});

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

const tourList = document.querySelector("#tourList");

const savedCount = document.querySelector("#savedCount");

const savedItems = [];


function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}

function cardHTML(item) {

  const isSaved = savedItems.includes(item.id);

  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">

          <h2 class="h5 card-title">${item.title}</h2>

          <p>${item.category}</p>

          <p>${priceLabel(item.price)}</p>

          <button
            type="button"
            class="btn-subtle theme-secondary save-btn ${isSaved ? "is-saved" : ""}"
            data-id="${item.id}"
            aria-pressed="${isSaved}">
            ${isSaved ? "Saved" : "Save"}
          </button>

        </div>
      </div>
    </div>
  `;
}

tourList.addEventListener("click", (event) => {

  const button = event.target.closest(".save-btn");

  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);

  if (savedItems.includes(id)) {

    const index = savedItems.indexOf(id);
    savedItems.splice(index, 1);

    button.classList.remove("is-saved");
    button.textContent = "Save";
    button.setAttribute("aria-pressed", "false");

  } else {

    savedItems.push(id);

    button.classList.add("is-saved");
    button.textContent = "Saved";
    button.setAttribute("aria-pressed", "true");

  }

  savedCount.textContent = savedItems.length;

});

// PART D: FILTER AND SEARCH
// - Two state variables: activeCategory and query.
// - One update() function: filter the items, draw them, update #count.
// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.
// - #searchBox (input event) sets query. Ignore capital letters.
// - #count shows "Showing 3 of 8 items". If nothing matches, show a message.

const filterbtn = document.querySelectorAll(".filter-btn");
const searchBox = document.querySelector("#searchBox");
const count = document.querySelector("#count");

let activeCategory = "All";
let query = "";

function update() {

  const shown = items.filter((item) => {

    const matchCategory =
      activeCategory === "All" ||
      item.category === activeCategory;

    const matchSearch =
      item.title.toLowerCase().includes(query);

    return matchCategory && matchSearch;

  });

  tourList.innerHTML = shown.map(cardHTML).join("");

  count.textContent =
    `Showing ${shown.length} of ${items.length} items`;

  if (shown.length === 0) {
    tourList.textContent = "No matching items found.";
  }
}

for (const button of filterbtn) {

  button.addEventListener("click", () => {

    activeCategory = button.dataset.category;

    for (const filter of filterbtn) {

      filter.classList.remove("is-active");
      filter.setAttribute("aria-pressed", "false");

    }

    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");

    update();

  });

}

searchBox.addEventListener("input", () => {

  query = searchBox.value.toLowerCase().trim();

  update();

});

update();
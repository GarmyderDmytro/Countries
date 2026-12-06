
console.log("script.js підключено, сторінка готова до роботи");


const themeButton = document.getElementById("theme-btn");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  if (isDark) {
    themeButton.textContent = "Світла тема";
  } else {
    themeButton.textContent = "Темна тема";
  }

  console.log("Темна тема увімкнена:", isDark);
});

const searchInput = document.getElementById("search");
const cardsBox = document.getElementById("cards");
const noResults = document.getElementById("no-results");

function filterCards() {
  const query = searchInput.value.trim().toLowerCase();
  const cards = cardsBox.querySelectorAll(".card");
  let found = 0;

  cards.forEach(function (card) {
    const text = card.textContent.toLowerCase();

    if (text.includes(query)) {
      card.hidden = false;
      found++;
    } else {
      card.hidden = true;
    }
  });

  noResults.hidden = found > 0;

  if (found === 0) {
    searchInput.style.borderColor = "#b91c1c";
  } else {
    searchInput.style.borderColor = "";
  }

  console.log("Запит:", query, "| Знайдено карток:", found);
}

searchInput.addEventListener("input", filterCards);

const addForm = document.getElementById("add-form");
const nameInput = document.getElementById("country-name");
const noteInput = document.getElementById("country-note");
const photoInput = document.getElementById("country-photo");
const formMessage = document.getElementById("form-message");

addForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const note = noteInput.value.trim();

  if (name === "" || note === "") {
    console.warn("Форма не заповнена: введіть назву й нотатку");
    return;
  }

  let photoSrc = "images/placeholder.png";
  if (photoInput.files.length > 0) {
    photoSrc = URL.createObjectURL(photoInput.files[0]);
  }

  const card = document.createElement("article");
  card.className = "card";

  const image = document.createElement("img");
  image.className = "card-image";
  image.src = photoSrc;
  image.alt = "Фото: " + name;

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h3");
  title.textContent = name;

  const text = document.createElement("p");
  text.textContent = note;

  body.appendChild(title);
  body.appendChild(text);
  card.appendChild(image);
  card.appendChild(body);

  cardsBox.appendChild(card);

  console.log("Створено нову картку:", name);

  addForm.reset();
  searchInput.value = "";
  filterCards();

  formMessage.textContent = "Країну «" + name + "» додано до списку.";
  formMessage.hidden = false;
});

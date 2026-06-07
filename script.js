const countriesContainer = document.querySelector(".countries-container");

const filterByRegion = document.querySelector("#filter-by-region");

const searchInput = document.querySelector(".search-container input");

const themeChanger = document.querySelector(".theme-changer");

const themeText = document.querySelector(".theme-text");

const themeIcon = document.querySelector(".theme-changer i");

let allCountries = [];

/* =========================
   THEME
========================= */

function updateThemeUI() {
  const isDark = document.body.classList.contains("dark");

  if (isDark) {
    themeText.textContent = "Light Mode";

    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  } else {
    themeText.textContent = "Dark Mode";

    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
  }
}

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

updateThemeUI();

themeChanger.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light",
  );

  updateThemeUI();
});

/* =========================
   FETCH COUNTRIES
========================= */

fetch("data.json")
  .then((res) => {
    if (!res.ok) {
      throw new Error("Failed to load countries");
    }

    return res.json();
  })
  .then((data) => {
    allCountries = data;
    renderCountries(allCountries);
  })
  .catch((error) => {
    countriesContainer.innerHTML = `<p class="no-results">${error.message}</p>`;
  });

/* =========================
   RENDER
========================= */

function renderCountries(countries) {
  countriesContainer.innerHTML = "";

  if (!countries.length) {
    countriesContainer.innerHTML = `<p class="no-results">No countries found.</p>`;
    return;
  }

  countries.forEach((country) => {
    const countryCard = document.createElement("a");

    countryCard.classList.add("country-card");

    countryCard.href = `country.html?name=${encodeURIComponent(country.name)}`;

    countryCard.innerHTML = `
            <div class="img-container">
              <img
                  src="${country.flags.svg}"
                  alt="${country.name} flag"
              >
            </div>

            <div class="card-text">
                <h3 class="card-title">
                    ${country.name}
                </h3>

                <p>
                    <strong>Population:</strong>
                    ${country.population.toLocaleString("en-US")}
                </p>

                <p>
                    <strong>Region:</strong>
                    ${country.region}
                </p>

                <p>
                    <strong>Capital:</strong>
                    ${country.capital || "N/A"}
                </p>
            </div>
        `;

    countriesContainer.append(countryCard);
  });
}

/* =========================
   FILTERS
========================= */

function applyFilters() {
  const region = filterByRegion.value;

  const searchText = searchInput.value.toLowerCase().trim();

  const filteredCountries = allCountries.filter((country) => {
    const matchesRegion = !region || country.region === region;

    const matchesSearch = country.name.toLowerCase().includes(searchText);

    return matchesRegion && matchesSearch;
  });

  renderCountries(filteredCountries);
}

filterByRegion.addEventListener("change", applyFilters);

searchInput.addEventListener("input", applyFilters);

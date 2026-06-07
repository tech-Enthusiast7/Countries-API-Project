const countryName = new URLSearchParams(window.location.search).get("name");

const flagImage = document.querySelector(".country-details img");
const countryTitle = document.querySelector(".details-text-container h2");

const nativeName = document.querySelector(".native-name");
const population = document.querySelector(".population");
const region = document.querySelector(".region");
const subRegion = document.querySelector(".sub-region");
const capital = document.querySelector(".capital");
const domain = document.querySelector(".domain");
const currencies = document.querySelector(".currencies");
const languages = document.querySelector(".languages");

const borderCountriesContainer = document.querySelector(".border-countries");

const backButton = document.querySelector(".back-button");

const themeChanger = document.querySelector(".theme-changer");
const themeText = document.querySelector(".theme-text");
const themeIcon = document.querySelector(".theme-changer i");

/* Theme */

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

/* Country Data */

fetch("data.json")
  .then((res) => res.json())
  .then((countries) => {
    const country = countries.find((c) => c.name === countryName);

    if (!country) {
      document.querySelector(".country-details").innerHTML =
        "<h2>Country not found.</h2>";
      return;
    }

    flagImage.src = country.flags.svg;
    flagImage.alt = `${country.name} flag`;

    countryTitle.textContent = country.name;

    nativeName.textContent = country.nativeName || country.name;

    population.textContent = country.population.toLocaleString("en-US");

    region.textContent = country.region || "N/A";
    subRegion.textContent = country.subregion || "N/A";
    capital.textContent = country.capital || "N/A";

    domain.textContent = country.topLevelDomain?.join(", ") || "N/A";

    currencies.textContent =
      country.currencies?.map((currency) => currency.name).join(", ") || "N/A";

    languages.textContent =
      country.languages?.map((language) => language.name).join(", ") || "N/A";

    if (country.borders?.length) {
      country.borders.forEach((borderCode) => {
        const borderCountry = countries.find(
          (c) => c.alpha3Code === borderCode,
        );

        if (!borderCountry) return;

        const borderLink = document.createElement("a");

        borderLink.classList.add("border-country");

        borderLink.href = `country.html?name=${encodeURIComponent(borderCountry.name)}`;

        borderLink.textContent = borderCountry.name;

        borderCountriesContainer.append(borderLink);
      });
    } else {
      borderCountriesContainer.innerHTML =
        "<strong>Border Countries:</strong> None";
    }
  })
  .catch((error) => {
    console.error(error);
  });

/* Back Button */

backButton.addEventListener("click", () => {
  history.back();
});

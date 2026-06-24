async function getCovidData() {
    const country = document.getElementById("countryInput").value.trim();

    if (!country) {
        alert("Please enter a country name.");
        return;
    }

    const apiUrl = `https://disease.sh/v3/covid-19/countries/${country}`;

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("Country not found");
        }

        const data = await response.json();

        document.getElementById("countryName").textContent =
            data.country;

        document.getElementById("flag").src =
            data.countryInfo.flag;

        document.getElementById("cases").textContent =
            data.cases.toLocaleString();

        document.getElementById("recovered").textContent =
            data.recovered.toLocaleString();

        document.getElementById("deaths").textContent =
            data.deaths.toLocaleString();

        document.getElementById("active").textContent =
            data.active.toLocaleString();

        document.getElementById("resultCard").style.display = "block";

        const alertBox = document.getElementById("alertBox");

        if (data.active > 1000000) {
            alertBox.innerHTML = `
                <div class="alert high-risk">
                    ⚠ High Risk Alert: Active cases exceed 1 million.
                </div>
            `;
        } else {
            alertBox.innerHTML = `
                <div class="alert safe">
                    ✅ Situation is relatively under control.
                </div>
            `;
        }

    } catch (error) {
        alert(error.message);
    }
}
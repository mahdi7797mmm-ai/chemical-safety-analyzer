const commonChemicals = [
    "water", "ethanol", "methanol", "propanol", "butanol", "acetone",
    "benzene", "toluene", "xylene", "phenol", "aniline",
    "ammonia", "hydrochloric acid", "hcl", "sulfuric acid", "h2so4",
    "nitric acid", "hno3", "phosphoric acid", "acetic acid", "formic acid",
    "sodium hydroxide", "naoh", "potassium hydroxide", "koh",
    "calcium hydroxide", "sodium carbonate", "sodium bicarbonate",
    "sodium chloride", "potassium chloride", "calcium chloride",
    "magnesium sulfate", "copper sulfate", "zinc sulfate",
    "hydrogen peroxide", "oxygen", "hydrogen", "nitrogen",
    "carbon dioxide", "carbon monoxide", "sulfur dioxide",
    "chlorine", "bromine", "iodine", "fluorine",
    "glucose", "sucrose", "fructose", "starch", "cellulose",
    "ethylene", "propylene", "butane", "methane", "ethane",
    "urea", "formaldehyde", "acetaldehyde", "chloroform",
    "dichloromethane", "carbon tetrachloride",
    "glycerol", "ethylene glycol", "diethyl ether",
    "hexane", "heptane", "octane",
    "lead nitrate", "silver nitrate", "mercury",
    "arsenic", "cyanide",
    "calcium carbonate", "silicon dioxide", "aluminum oxide",
    "iron oxide", "zinc oxide",
    "aspirin", "paracetamol", "caffeine"
];

window.onload = function () {
    populateDropdown();
};

function populateDropdown() {
    const select = document.getElementById("chemicalSelect");
    select.innerHTML = "";
    commonChemicals.forEach(chem => {
        const option = document.createElement("option");
        option.value = chem.toLowerCase();
        option.textContent = chem;
        select.appendChild(option);
    });
}

function fillInput() {
    document.getElementById("chemicalInput").value =
        document.getElementById("chemicalSelect").value;
}

function filterDropdown() {
    const filter = document.getElementById("searchDropdown")?.value.toLowerCase() || "";
    const select = document.getElementById("chemicalSelect");
    select.innerHTML = "";
    commonChemicals.forEach(chem => {
        if (chem.toLowerCase().includes(filter)) {
            const option = document.createElement("option");
            option.value = chem.toLowerCase();
            option.textContent = chem;
            select.appendChild(option);
        }
    });
}

function checkChemical() {
    const input = document.getElementById("chemicalInput").value.trim().toLowerCase();
    const resultDiv = document.getElementById("result");

    if (!input) {
        resultDiv.classList.remove("hidden");
        resultDiv.innerHTML = "Please enter a chemical name.";
        return;
    }

    let data = ruleBasedAnalysis(input);

    resultDiv.classList.remove("hidden");
    resultDiv.innerHTML = `
        <div class="ghs">
            ${data.f ? "🔥" : ""} ${data.t ? "☠️" : ""} ${data.d ? "⚠️" : ""}
        </div>

        🔥 Flammable: <span class="${data.f ? 'danger' : 'safe'}">${data.f ? "Yes" : "No"}</span><br><br>
        ☠️ Toxic: <span class="${data.t ? 'danger' : 'safe'}">${data.t ? "Yes" : "No"}</span><br><br>
        ⚠️ Dangerous: <span class="${data.d ? 'warning' : 'safe'}">${data.d ? "Yes" : "No"}</span><br><br>

        🧤 Safety Notes:<br>
        ${data.s}<br><br>
        <em>Rule-based safety estimation with GHS symbols</em>
    `;
}

function ruleBasedAnalysis(name) {
    if (name.includes("acid") || ["hcl", "h2so4", "hno3"].includes(name)) {
        return { f: false, t: true, d: true, s: "Corrosive acid. Wear gloves and goggles." };
    }
    if (["naoh", "koh"].includes(name) || name.includes("hydroxide")) {
        return { f: false, t: true, d: true, s: "Strong base. Avoid skin contact." };
    }
    if (name.includes("anol") || name.includes("benz") || name.includes("ether")) {
        return { f: true, t: true, d: true, s: "Flammable organic compound." };
    }
    if (["oxygen", "hydrogen", "methane", "butane"].includes(name)) {
        return { f: true, t: false, d: true, s: "Highly reactive gas. Handle carefully." };
    }
    return { f: false, t: false, d: true, s: "Unknown chemical. Follow general laboratory safety rules." };
}

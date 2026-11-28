function todayText() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
}

function showSetups() {
    const rows = document.getElementById("setup-rows");
    const select = document.getElementById("q-setup");
    for (const setup of SETUPS) {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${setup.name}</td><td>${setup.capacity}</td>`;
        rows.appendChild(row);

        const option = document.createElement("option");
        option.value = setup.id;
        option.textContent = `${setup.name} (up to ${setup.capacity})`;
        select.appendChild(option);
    }
}

function buildQuoteMessage(request) {
    const setup = findSetup(request.setupId);
    return "Hello Evaton Lifestyle, I'd like a quote for a corporate event.\n" +
      `Company: ${request.company.trim()}\n` +
      `Date: ${request.date}\n` +
      `Set-up: ${setup.name}\n` +
      `Guests: ${Number(request.guests)}`;
}

function setUpQuoteForm() {
    const form = document.getElementById("quote-form");
    const errorBox = document.getElementById("quote-error");
    document.getElementById("q-date").min = todayText();

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const request = {
            company: document.getElementById("q-company").value,
            date: document.getElementById("q-date").value,
            setupId: document.getElementById("q-setup").value,
            guests: document.getElementById("q-guests").value,
        };
        const problem = checkQuote(request, todayText());
        errorBox.textContent = problem;
        if (problem !== "") {
            return;
        }
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildQuoteMessage(request))}`;
        window.open(url, "_blank");
    });
}

showSetups();
setUpQuoteForm();
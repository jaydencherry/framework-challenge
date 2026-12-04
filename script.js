// Roadster order form
const roadsterForm = document.getElementById("roadster-form");
const orderSummary = document.getElementById("order-summary");

// Display a summary when the form is submitted
roadsterForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const exterior = document.getElementById("exterior-color");
    const interior = document.getElementById("interior-color");
    const wheels = document.getElementById("wheels");
    const region = document.getElementById("region");

    const exteriorChoice = exterior.selectedOptions[0].textContent;
    const interiorChoice = interior.selectedOptions[0].textContent;
    const wheelChoice = wheels.selectedOptions[0].textContent;
    const regionChoice = region.selectedOptions[0].textContent;

    orderSummary.innerHTML = `
        <h3 class="h5 fw-bold">Your Roadster Configuration</h3>
        <p><strong>Exterior:</strong> ${exteriorChoice}</p>
        <p><strong>Interior:</strong> ${interiorChoice}</p>
        <p><strong>Wheels:</strong> ${wheelChoice}</p>
        <p><strong>Delivery Region:</strong> ${regionChoice}</p>
        <p class="mb-0 text-muted">
            This is a demonstration only. No order has been placed.
        </p>
    `;

    orderSummary.classList.remove("d-none");
});
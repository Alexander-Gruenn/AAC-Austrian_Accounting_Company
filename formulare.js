"use strict";

const status = document.getElementById("result");
const order = document.getElementById("order");
const contact = document.getElementById("contact");

if (order) {
  const plan = document.getElementById("plan");
  const company = document.getElementById("company");
  const review = document.getElementById("order-review");
  const reviewHeading = document.getElementById("review-heading");
  const reviewPlan = document.getElementById("review-plan");
  const reviewCompany = document.getElementById("review-company");
  if (new URLSearchParams(location.search).get("tarif") === "dbh") {
    plan.value = "dbh";
  }
  order.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    reviewPlan.textContent = plan.selectedOptions[0].textContent;
    reviewCompany.textContent = company.value;
    order.hidden = true;
    review.hidden = false;
    reviewHeading.focus();
  });
  document.getElementById("order-edit").addEventListener("click", () => {
    review.hidden = true;
    order.hidden = false;
    plan.focus();
  });
  document.getElementById("order-confirm").addEventListener("click", () => {
    const selectedPlan = plan.value;
    status.textContent = "Deine Bestellung ist eingegangen. Gewählter Tarif: " + reviewPlan.textContent;
    order.reset();
    plan.value = selectedPlan;
    reviewCompany.textContent = "";
    review.hidden = true;
    order.hidden = false;
    status.focus();
  });
  order.hidden = false;
}

if (contact) {
  contact.addEventListener("submit", (event) => {
    event.preventDefault();
    contact.reset();
    status.textContent = "Vielen Dank. Deine Nachricht ist eingegangen.";
  });
  contact.hidden = false;
}


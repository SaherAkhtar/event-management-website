// Booking form submission logic
const form = document.getElementById("bookingForm");

if (form) {
  const messageDiv = document.querySelector(".form-message");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    messageDiv.textContent = "";
    messageDiv.style.color = "";
    messageDiv.style.display = "block";

    const bookingData = {
  name: form.name.value.trim(),
  email: form.email.value.trim(),
  date: form.date.value,
  eventType: form.eventType.value,
  decor: form.decor.value,
  food: form.food.value,
  budget: Number(form.budget.value),  // convert to number here
  details: form.details.value.trim(),
};


    try {
      const response = await fetch("http://localhost:5000/book-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      if (response.ok) {
        messageDiv.style.color = "green";
        messageDiv.textContent =
          "Booking successful! Our team will contact you shortly.";

        form.reset();
      } else {
        throw new Error("Booking failed");
      }
    } catch (error) {
      messageDiv.style.color = "red";
      messageDiv.textContent =
        "Error submitting booking. Please try again later.";

      console.error("Booking error:", error);
    }
  });
}

// Contact form logic (optional)
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const contactMsg = document.getElementById("contactMessage");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    contactMsg.style.color = "green";
    contactMsg.textContent =
      "Thanks for reaching out! We will get back to you soon.";
    contactForm.reset();
  });
}

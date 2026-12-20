
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(
        'form[name="njcc-contact-formsubmit"]'
    );

    if (!form) return;

    const button = form.querySelector('button[type="submit"]');
    const buttonText = button?.querySelector("span");

    // Create feedback message if it doesn't already exist
    let feedback = document.getElementById("sc-form-feedback");

    if (!feedback) {
        feedback = document.createElement("p");
        feedback.id = "sc-form-feedback";
        feedback.className = "sc-form-feedback";
        feedback.setAttribute("role", "status");
        feedback.setAttribute("aria-live", "polite");
        form.appendChild(feedback);
    }

    const showMessage = (message, type) => {
        feedback.textContent = message;
        feedback.className = `sc-form-feedback show ${type}`;
    };

    form.addEventListener("submit", (event) => {
        // Allow the browser to validate required fields
        if (!form.checkValidity()) {
            event.preventDefault();
            form.reportValidity();

            showMessage(
                "Please check all required fields and enter a valid email.",
                "error"
            );

            return;
        }

        // FormSubmit honeypot protection
        const honeypot = form.elements["_honey"];

        if (honeypot && honeypot.value.trim() !== "") {
            event.preventDefault();
            showMessage("Unable to process this submission.", "error");
            return;
        }

        // Let the normal HTML form submit to FormSubmit
        if (button) {
            button.disabled = true;
            if (buttonText) buttonText.textContent = "Sending...";
        }

        showMessage("Sending your message. Please wait...", "success");
    });
});

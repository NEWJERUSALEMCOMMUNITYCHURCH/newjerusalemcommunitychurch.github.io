document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(
        'form[name="njcc-contact-formsubmit"]'
    );

    if (!form) return;

    const button = form.querySelector('button[type="submit"]');
    const buttonText = button?.querySelector("span");
    const feedback = document.getElementById("sc-form-feedback");

    let isSending = false;

    const showMessage = (message, type = "") => {
        feedback.textContent = message;
        feedback.className = `sc-form-feedback show ${type}`;
    };

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (isSending) return;

        if (!form.checkValidity()) {
            form.reportValidity();

            showMessage(
                "Please check all required fields and enter a valid email.",
                "error"
            );

            return;
        }

        // Check the hidden spam-protection field
        const honeypot = form.elements["botcheck"];

        if (honeypot && honeypot.checked) {
            showMessage(
                "Unable to process this submission.",
                "error"
            );
            return;
        }

        isSending = true;

        const originalText = buttonText
            ? buttonText.textContent
            : "Send message";

        if (button) {
            button.disabled = true;
        }

        if (buttonText) {
            buttonText.textContent = "Sending...";
        }

        showMessage("Sending your message. Please wait...");

        try {
            const formData = new FormData(form);

            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: formData,
                    headers: {
                        Accept: "application/json"
                    }
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Your message could not be sent."
                );
            }

            showMessage(
                "Thank you for contacting NJCC! Your message has been sent successfully. Our church team will respond as soon as possible.",
                "success"
            );

            form.reset();

        } catch (error) {
            console.error("NJCC contact form error:", error);

            showMessage(
                "Sorry, your message could not be sent right now. Please try again or contact us through WhatsApp.",
                "error"
            );

        } finally {
            isSending = false;

            if (button) {
                button.disabled = false;
            }

            if (buttonText) {
                buttonText.textContent = originalText;
            }
        }
    });
});

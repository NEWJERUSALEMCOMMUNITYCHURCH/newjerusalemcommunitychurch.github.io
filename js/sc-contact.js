
<div class="sc-form-panel" id="message-form">

    <div class="sc-form-head">
        <span class="sc-kicker">SEND A MESSAGE</span>
        <h2>How can we <em>serve you?</em></h2>
        <p>Complete the form below. Fields marked * are required.</p>
    </div>

    <form
        class="sc-form"
        name="njcc-contact-formsubmit"
        method="POST"
        action="https://formsubmit.co/bentumugabe9@gmail.com"
    >

        <!-- Spam protection -->
        <input type="text" name="_honey" style="display:none">

        <!-- Email subject -->
        <input
            type="hidden"
            name="_subject"
            value="New message from NJCC website"
        >

        <div class="sc-form-row">

            <div class="sc-field">
                <label for="sc-name">Your name *</label>
                <input
                    id="sc-name"
                    name="name"
                    type="text"
                    autocomplete="name"
                    placeholder="e.g. Sarah"
                    minlength="2"
                    maxlength="90"
                    required
                >
            </div>

            <div class="sc-field">
                <label for="sc-email">Email address *</label>
                <input
                    id="sc-email"
                    name="email"
                    type="email"
                    autocomplete="email"
                    placeholder="you@example.com"
                    maxlength="150"
                    required
                >
            </div>

        </div>

        <div class="sc-field">
            <label for="sc-topic">
                What would you like to contact us about?
            </label>

            <select id="sc-topic" name="topic">
                <option value="General inquiry">General inquiry</option>
                <option value="Prayer request">Prayer request</option>
                <option value="Plan a visit">Plan a visit</option>
                <option value="Church services">Church services</option>
                <option value="Community support">Community support</option>
                <option value="Other">Other</option>
            </select>
        </div>

        <div class="sc-field">
            <label for="sc-message">Your message *</label>

            <textarea
                id="sc-message"
                name="message"
                rows="6"
                minlength="10"
                maxlength="4000"
                placeholder="Write your message or prayer request here…"
                required
            ></textarea>

            <small class="sc-field-note">
                Please write at least 10 characters.
            </small>
        </div>

        <label class="sc-consent">
            <input
                type="checkbox"
                name="consent"
                value="yes"
                required
            >

            <span>
                I understand NJCC will use my details to respond to this message.
            </span>
        </label>

        <button
            class="sc-btn sc-btn-gold sc-submit"
            type="submit"
        >
            <span>Send message</span>
            <i class="fa-solid fa-paper-plane"></i>
        </button>

        <p class="sc-form-note">
            <i class="fa-solid fa-lock"></i>
            Your message is intended for the church team.
            Please avoid sharing sensitive account or financial information.
        </p>

    </form>
</div>

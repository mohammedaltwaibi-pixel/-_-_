document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".contact-form form");
    const message = document.querySelector("#contactMessage");

    if (!form || !message) {
        return;
    }

    const translate = (value) => window.appI18n?.translate?.(value) ?? value;

    const textarea = form.querySelector("#message");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if ((textarea.value || "").trim().length < 10) {
            textarea.classList.add("invalid");
            message.className = "status-message";
            message.dataset.originalText = "يرجى كتابة رسالة أوضح حتى نتمكن من مساعدتك بشكل أفضل.";
            message.textContent = translate(message.dataset.originalText);
            return;
        }

        textarea.classList.remove("invalid");
        message.className = "status-message success";
        message.dataset.originalText = "تم إرسال رسالتك بنجاح. سنراجع طلبك ونتواصل معك خلال 24 ساعة.";
        message.textContent = translate(message.dataset.originalText);
        form.reset();
    });

    document.addEventListener("app:languagechange", () => {
        if (message.dataset.originalText) {
            message.textContent = translate(message.dataset.originalText);
        }
    });
});

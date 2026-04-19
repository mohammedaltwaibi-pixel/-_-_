document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".read-more");
    const translate = (value) => window.appI18n?.translate?.(value) ?? value;
    const updateButtonLabel = (button) => {
        const content = button.previousElementSibling;
        button.textContent = content.classList.contains("hidden-content")
            ? translate("اقرأ المزيد")
            : translate("إخفاء التفاصيل");
    };

    buttons.forEach(button => {
        updateButtonLabel(button);

        button.addEventListener("click", () => {
            const content = button.previousElementSibling;
            content.classList.toggle("hidden-content");
            updateButtonLabel(button);
        });
    });

    document.addEventListener("app:languagechange", () => {
        buttons.forEach(updateButtonLabel);
    });
});

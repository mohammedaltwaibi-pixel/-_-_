document.addEventListener("DOMContentLoaded", () => {
    const questions = document.querySelectorAll(".faq-question");
    const searchInput = document.querySelector("#faqSearch");
    const items = document.querySelectorAll(".faq-item");

    questions.forEach((question) => {
        question.setAttribute("aria-expanded", "false");
        question.addEventListener("click", () => {
            const answer = question.nextElementSibling;
            const isOpen = answer.style.display === "block";
            answer.style.display = isOpen ? "none" : "block";
            question.setAttribute("aria-expanded", String(!isOpen));
        });
    });

    if (!searchInput) {
        return;
    }

    searchInput.addEventListener("input", () => {
        const term = searchInput.value.trim().toLowerCase();
        items.forEach((item) => {
            item.hidden = term && !item.textContent.toLowerCase().includes(term);
        });
    });
});

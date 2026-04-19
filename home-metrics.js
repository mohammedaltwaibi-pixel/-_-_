document.addEventListener("DOMContentLoaded", () => {
    const checkoutForm = document.querySelector("#bookingForm");
    if (!checkoutForm) {
        return;
    }

    const translate = (value) => window.appI18n?.translate?.(value) ?? value;
    const getLanguage = () => window.appI18n?.getLanguage?.() || "ar";

    const fields = {
        package: document.querySelector("#package"),
        arrival: document.querySelector("#arrival"),
        departure: document.querySelector("#departure")
    };

    const summaryPackage = document.querySelector("#summaryPackage");
    const summaryDuration = document.querySelector("#summaryDuration");
    const summaryArrival = document.querySelector("#summaryArrival");
    const summaryDeparture = document.querySelector("#summaryDeparture");
    const message = document.querySelector("#bookingMessage");

    const formatDate = (value) => {
        if (!value) {
            return "-";
        }
        const date = new Date(value);
        return date.toLocaleDateString(getLanguage() === "en" ? "en-US" : "ar-EG", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    };

    const getDuration = () => {
        if (!fields.arrival.value || !fields.departure.value) {
            return "-";
        }
        const start = new Date(fields.arrival.value);
        const end = new Date(fields.departure.value);
        const diff = Math.round((end - start) / 86400000);
        if (diff <= 0) {
            return "-";
        }

        if (getLanguage() === "en") {
            return `${diff} ${diff === 1 ? "day" : "days"}`;
        }

        return `${diff} يوم`;
    };

    const updateSummary = () => {
        summaryPackage.textContent = fields.package.options[fields.package.selectedIndex].textContent;
        summaryDuration.textContent = getDuration();
        summaryArrival.textContent = formatDate(fields.arrival.value);
        summaryDeparture.textContent = formatDate(fields.departure.value);
    };

    const setFieldError = (field, text) => {
        field.classList.add("invalid");
        let error = field.parentElement.querySelector(`[data-error-for="${field.id}"]`);
        if (!error) {
            error = document.createElement("p");
            error.className = "field-error";
            error.dataset.errorFor = field.id;
            field.insertAdjacentElement("afterend", error);
        }
        error.dataset.originalText = text;
        error.textContent = translate(text);
    };

    const clearFieldError = (field) => {
        field.classList.remove("invalid");
        const error = field.parentElement.querySelector(`[data-error-for="${field.id}"]`);
        if (error) {
            error.remove();
        }
    };

    const validateDates = () => {
        clearFieldError(fields.arrival);
        clearFieldError(fields.departure);

        if (!fields.arrival.value || !fields.departure.value) {
            return false;
        }

        const start = new Date(fields.arrival.value);
        const end = new Date(fields.departure.value);

        if (end <= start) {
            setFieldError(fields.departure, "يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول.");
            return false;
        }

        return true;
    };

    [fields.package, fields.arrival, fields.departure].forEach((field) => {
        field.addEventListener("input", updateSummary);
        field.addEventListener("change", updateSummary);
    });

    checkoutForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!validateDates()) {
            message.className = "status-message";
            message.dataset.originalText = "يرجى مراجعة التواريخ قبل إرسال طلب الحجز.";
            message.textContent = translate(message.dataset.originalText);
            return;
        }

        updateSummary();
        message.className = "status-message success";
        message.dataset.originalText = "تم إرسال طلب الحجز بنجاح. يظهر أمامك ملخص الطلب لمراجعته قبل المتابعة مع الفريق.";
        message.textContent = translate(message.dataset.originalText);
    });

    document.addEventListener("app:languagechange", () => {
        updateSummary();
        document.querySelectorAll(".field-error[data-original-text]").forEach((error) => {
            error.textContent = translate(error.dataset.originalText || "");
        });

        if (message.dataset.originalText) {
            message.textContent = translate(message.dataset.originalText);
        }
    });

    updateSummary();
});

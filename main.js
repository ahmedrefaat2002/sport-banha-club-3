(() => {
    "use strict";

    const root = document.documentElement;
    const languageButton = document.getElementById("languageToggle");
    const menuButton = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const languageStorageKey = "banha-language";
    const menuLabels = {
        en: { open: "Open navigation", close: "Close navigation" },
        ar: { open: "فتح القائمة", close: "إغلاق القائمة" }
    };
    const pageTitle = {
        en: "Banha Sporting Club | نادي بنها الرياضي",
        ar: "نادي بنها الرياضي"
    };
    const pageDescription = {
        en: "Discover Banha Sporting Club — sports, memberships, facilities, events and community.",
        ar: "اكتشف نادي بنها الرياضي — الرياضة والعضويات والمنشآت والفعاليات والمجتمع."
    };
    const unavailableMessages = {
        membership: {
            en: "Membership requests are not connected yet. Please contact the club at +20 13 3222619.",
            ar: "طلبات العضوية غير متصلة حالياً. يرجى التواصل مع النادي على الرقم +20 13 3222619."
        },
        booking: {
            en: "Booking requests are not connected yet. Please contact the club at +20 13 3222619.",
            ar: "طلبات الحجز غير متصلة حالياً. يرجى التواصل مع النادي على الرقم +20 13 3222619."
        },
        contact: {
            en: "Messages are not connected yet. Please contact the club at +20 13 3222619.",
            ar: "الرسائل غير متصلة حالياً. يرجى التواصل مع النادي على الرقم +20 13 3222619."
        }
    };

    function getSavedLanguage() {
        try {
            const savedLanguage = window.localStorage.getItem(languageStorageKey);
            return savedLanguage === "ar" || savedLanguage === "en"
                ? savedLanguage
                : (root.lang === "ar" ? "ar" : "en");
        } catch (error) {
            console.error("Could not read the saved language preference.", error);
            return root.lang === "ar" ? "ar" : "en";
        }
    }

    function setLanguage(language) {
        root.lang = language;
        root.dir = language === "ar" ? "rtl" : "ltr";

        document.querySelectorAll("[data-en][data-ar]").forEach((element) => {
            const translatedText = element.getAttribute(`data-${language}`);
            if (translatedText !== null) {
                element.textContent = translatedText;
            }
        });

        document.querySelectorAll("[data-en-placeholder][data-ar-placeholder]").forEach((element) => {
            element.placeholder = element.getAttribute(`data-${language}-placeholder`);
        });

        document.querySelectorAll("[data-en-aria-label][data-ar-aria-label]").forEach((element) => {
            element.setAttribute("aria-label", element.getAttribute(`data-${language}-aria-label`));
        });

        document.title = pageTitle[language];
        document.querySelector('meta[name="description"]').content = pageDescription[language];

        if (languageButton) {
            languageButton.textContent = language === "en" ? "العربية" : "English";
            languageButton.setAttribute(
                "aria-label",
                language === "en" ? "Switch language to Arabic" : "Switch language to English"
            );
        }

        if (menuButton) {
            const isOpen = menuButton.getAttribute("aria-expanded") === "true";
            menuButton.setAttribute("aria-label", menuLabels[language][isOpen ? "close" : "open"]);
        }
    }

    let currentLanguage = getSavedLanguage();
    setLanguage(currentLanguage);

    if (languageButton) {
        languageButton.addEventListener("click", () => {
            currentLanguage = currentLanguage === "en" ? "ar" : "en";
            setLanguage(currentLanguage);

            try {
                window.localStorage.setItem(languageStorageKey, currentLanguage);
            } catch (error) {
                console.error("Could not save the language preference.", error);
            }
        });
    }

    function closeMobileMenu() {
        if (!menuButton || !navLinks) {
            return;
        }

        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", menuLabels[currentLanguage].open);
    }

    if (menuButton && navLinks) {
        menuButton.setAttribute("aria-controls", "navLinks");
        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("is-open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute("aria-label", menuLabels[currentLanguage][isOpen ? "close" : "open"]);
        });

        navLinks.addEventListener("click", (event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
                closeMobileMenu();
            }
        });

        document.addEventListener("click", (event) => {
            if (
                navLinks.classList.contains("is-open") &&
                event.target instanceof Element &&
                !event.target.closest(".navbar")
            ) {
                closeMobileMenu();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
                closeMobileMenu();
                menuButton.focus();
            }
        });

        window.matchMedia("(min-width: 761px)").addEventListener("change", (event) => {
            if (event.matches) {
                closeMobileMenu();
            }
        });
    }

    const currentYear = document.getElementById("currentYear");
    if (currentYear) {
        currentYear.textContent = String(new Date().getFullYear());
    }

    [
        { formId: "membershipForm", messageId: "membershipMessage", messageType: "membership" },
        { formId: "bookingForm", messageId: "bookingMessage", messageType: "booking" },
        { formId: "contactForm", messageId: "contactMessage", messageType: "contact" }
    ].forEach(({ formId, messageId, messageType }) => {
        const form = document.getElementById(formId);
        const message = document.getElementById(messageId);

        if (!form || !message) {
            return;
        }

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            message.textContent = unavailableMessages[messageType][currentLanguage];
        });
    });
})();

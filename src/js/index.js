import {
    renderTopHeader,
    renderNavbar,
    renderHeroSection,
    renderPartnerSection,
    renderToursSection,
    renderActivitiesSection,
    renderFullWidthBanner,
    renderPromoBannerSection,
    renderFlightOfferDeals,
    renderGetInspiration,
    renderPaymentMethods,
    renderJoinNewsletter,
    renderMediaStrip,
    renderFAQSection,
    renderFooter
} from "./components.js";

import {
    initThemeToggle,
    initHeroTabs,
    initHeroSlider,
    initToursSlider,
    initFlightSlider,
    initDynamicInspiration,
    initNewsletterForm,
    initFAQAccordion
} from "./components.js";

const app = document.getElementById("app");

app.innerHTML += renderTopHeader();
app.innerHTML += renderNavbar();
app.innerHTML += renderHeroSection();
app.innerHTML += renderPartnerSection();
app.innerHTML += renderToursSection();
app.innerHTML += renderActivitiesSection();
app.innerHTML += renderFullWidthBanner();
app.innerHTML += renderPromoBannerSection();
app.innerHTML += renderFlightOfferDeals();
app.innerHTML += renderGetInspiration();
app.innerHTML += renderPaymentMethods();
app.innerHTML += renderJoinNewsletter();
app.innerHTML += renderMediaStrip();
app.innerHTML += renderFAQSection();
app.innerHTML += renderFooter();


document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initHeroTabs();
    initHeroSlider();
    initFAQAccordion();
    initToursSlider();
    initFlightSlider();
    initNewsletterForm();
    initDynamicInspiration();

});

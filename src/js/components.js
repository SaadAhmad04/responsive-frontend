export function renderTopHeader() {
    return `
    <div class="w-full bg-[#FFF0EC] border-b border-gray-200 py-2">

        <div class="max-w-screen-2xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2">

            <!-- LEFT -->
            <div class="flex flex-wrap items-center gap-4 text-[13px] md:text-[14px] text-gray-700">
                <div class="flex items-center gap-2">
                    <img src="src/assets/icons/phone.png" class="w-4 h-4">
                    <span>+1 222-555-33-99</span>
                </div>

                <div class="flex items-center gap-2">
                    <img src="src/assets/icons/email.png" class="w-4 h-4">
                    <span>support@travila.com</span>
                </div>
            </div>

            <!-- CENTER MESSAGE (Hidden on mobile) -->
            <div class="hidden xl:flex items-center gap-3 text-center">
                <p class="text-[14px] font-medium text-gray-700">
                    Unlock the Magic of Travel with Travila – Your Gateway to Extraordinary Experiences
                </p>
                <a href="#" class="flex items-center gap-1 text-[#F09814] text-[14px] font-bold">
                    Get This Now
                    <img src="src/assets/icons/arrow-right.png" class="w-3 h-3">
                </a>
            </div>

            <!-- RIGHT -->
            <div class="flex items-center">

                <div class="flex items-center gap-1 px-3 h-full border-r border-gray-300">
                    <img src="src/assets/icons/globe.png" class="w-4 h-4">
                    <span class="text-[14px] font-medium">EN</span>
                </div>

                <div class="flex items-center gap-1 px-3 h-full border-r border-gray-300">
                    <span class="text-[14px] font-medium">USD</span>
                </div>

                <button id="themeToggle" class="px-3">
                    <img src="src/assets/icons/sun.png" class="w-6 h-6">
                </button>

            </div>
        </div>

    </div>
    `;
}


export function initThemeToggle() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });
}


export function renderNavbar() {
    return `
    <nav class="w-full bg-white border-b border-gray-200 py-3">
        <div class="max-w-screen-2xl mx-auto px-4 flex items-center justify-between">

            <!-- LOGO -->
            <img src="src/assets/icons/logo.png" class="w-32 md:w-36">

            <!-- MENU (Desktop) -->
            <ul class="hidden lg:flex items-center gap-6 text-[15px] text-gray-700">
                ${renderNavItem("Home", true)}
                ${renderNavItem("Tours")}
                ${renderNavItem("Destinations")}
                ${renderNavItem("Activities")}
                ${renderNavItem("Hotel")}
                ${renderNavItem("Rental")}
                ${renderNavItem("Tickets")}
                ${renderNavItem("Pages")}
                ${renderNavItem("Blog")}
                ${renderNavItem("Contact", false)}
            </ul>

            <!-- RIGHT -->
            <div class="flex items-center gap-3">

                <!-- Become Expert -->
                <button class="hidden md:block bg-black text-white text-[14px] font-semibold
                    px-6 py-2 rounded-full">
                    Become Local Expert
                </button>

                <!-- Mobile Menu -->
                <div id="mobileMenuBtn" class="lg:hidden cursor-pointer bg-[#FEFA17] p-2 rounded-lg">
                    <img src="src/assets/icons/menu.png" class="w-6 h-6">
                </div>

            </div>

        </div>
    </nav>
    `;
}

function renderNavItem(label, hasDropdown = true) {
    return `
        <li class="flex items-center gap-1 cursor-pointer hover:text-[#F09814]">
            ${label}
            ${hasDropdown ? `<img src="src/assets/icons/arrow-down.png" class="w-[10px] h-[10px]">` : ""}
        </li>
    `;
}

export function initNavbar() {
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener("click", () => {
            alert("Mobile menu coming soon...");
        });
    }
}


export function renderHeroSection() {
    return `
    <section class="w-full bg-[#E3F0FF] pt-10 pb-36 relative">

        <div class="max-w-screen-2xl mx-auto px-4">

            <!-- SLIDER -->
            <div class="relative">
                <div class="hero-slide active">
                    <div class="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">

                        <!-- LEFT TEXT -->
                        <div>
                            <h1 class="font-extrabold text-gray-900 text-[36px] sm:text-[48px] lg:text-[64px] leading-tight">
                                Begin Your<br>
                                <span class="text-[50px] sm:text-[64px] lg:text-[80px] leading-none block">
                                    Fantastic Travel
                                </span>
                                Experience Here
                            </h1>

                            <p class="mt-4 text-gray-600 text-[16px] sm:text-[18px] max-w-md">
                                Discover handcrafted travel experiences that blend adventure and luxury.
                            </p>

                            <div class="mt-6 flex items-center gap-4 flex-wrap">
                                <a class="bg-[#FFE537] px-6 py-3 rounded-full font-semibold text-[16px]">
                                    Discover Now
                                </a>

                                <div class="flex items-center gap-2 cursor-pointer" id="heroPlayBtn">
                                    <span class="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-black">
                                        <img src="src/assets/icons/play.png" class="w-6 h-6">
                                    </span>
                                    <span class="text-[16px] font-medium">How It Work?</span>
                                </div>
                            </div>
                        </div>

                        <!-- HERO IMAGE -->
                        <img src="src/assets/images/banner.png" class="w-full max-w-[500px] mx-auto">
                    </div>
                </div>
            </div>

            <!-- SEARCH CARD -->
            <div class="w-full bg-white border rounded-2xl shadow mt-10 p-6">

                <!-- TABS -->
                <div class="flex gap-3 mb-6 overflow-x-auto">
                    <button class="hero-tab bg-black text-white px-4 py-2 rounded-full">Tours</button>
                    <button class="hero-tab text-gray-600 px-4 py-2 rounded-full">Hotels</button>
                    <button class="hero-tab text-gray-600 px-4 py-2 rounded-full">Tickets</button>
                    <button class="hero-tab text-gray-600 px-4 py-2 rounded-full">Rental</button>
                    <button class="hero-tab text-gray-600 px-4 py-2 rounded-full">Activities</button>
                </div>

                <!-- FIELDS -->
                <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">

                    ${renderHeroField("Location", "New York, USA", "user.png")}
                    ${renderHeroField("Check In", "02 January 2024", "calendar.png")}
                    ${renderHeroField("Check Out", "02 January 2024", "calendar.png")}
                    ${renderHeroField("Guest", "2 adults, 2 children", "user.png")}

                    <!-- Search Button -->
                    <button class="bg-black text-white rounded-xl text-[15px] py-3">
                        Search
                    </button>

                </div>

            </div>

        </div>

    </section>
    `;
}

function renderHeroField(label, value, icon) {
    return `
    <div class="flex flex-col">
        <span class="font-bold text-[14px]">${label}</span>
        <button class="mt-1 border rounded-md flex items-center justify-between px-3 py-2">
            <span class="text-[14px]">${value}</span>
            <img src="src/assets/icons/arrow-down.png" class="w-3 h-3">
        </button>
    </div>`;
}



export function initHeroTabs() {
    const tabs = document.querySelectorAll(".hero-tab");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("bg-black", "text-white"));
            tabs.forEach(t => t.classList.add("text-gray-600"));

            tab.classList.add("bg-black", "text-white");
        });
    });
}

export function initHeroSlider() {
    // placeholder for slider
    console.log("Hero slider initialized");
}


export function renderPartnerSection() {
    return `
    <section class="w-full bg-white border-b border-gray-200 py-10">

        <div class="max-w-screen-2xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

            <!-- LEFT CARD -->
            <div class="flex items-center gap-4 border rounded-xl p-4">

                <div class="flex -space-x-3">
                    <img src="src/assets/icons/person1.png" class="w-12 h-12 rounded-full border">
                    <img src="src/assets/icons/person2.png" class="w-12 h-12 rounded-full border">
                    <img src="src/assets/icons/person3.png" class="w-12 h-12 rounded-full border">
                    <div class="w-12 h-12 flex items-center justify-center rounded-full bg-[#FEFA17] font-bold">
                        +
                    </div>
                </div>

                <div class="text-sm">
                    <p class="font-bold">1684 people used Travila in</p>
                    <p class="text-gray-700">the last 24 hours</p>
                </div>
            </div>

            <!-- CENTER TEXT -->
            <div class="text-center md:text-left">
                <h3 class="text-[22px] font-extrabold">Partner with</h3>
                <p class="text-gray-600 text-[14px] max-w-xs">
                    We are a trusted partner of airlines and payment gateways worldwide.
                </p>
            </div>

            <!-- PAYMENT LOGOS -->
            <div class="flex flex-wrap justify-center md:justify-end gap-4">
                ${["paypal", "stripe", "mastercard", "skrill"].map(p => `
                    <div class="border rounded-md p-2 w-24 h-12 flex items-center justify-center">
                        <img src="src/assets/images/${p}.png" class="h-6">
                    </div>
                `).join("")}
            </div>

        </div>

    </section>
    `;
}

export function renderToursSection() {
    return `
    <section class="w-full bg-white py-16 border-b border-gray-200">

        <div class="max-w-screen-2xl mx-auto px-4">

            <!-- TITLE -->
            <h2 class="text-3xl md:text-4xl font-extrabold text-center mb-10">
                Popular Tours
            </h2>

            <!-- SLIDER WRAPPER -->
            <div class="relative">

                <!-- LEFT BUTTON -->
                <button 
                    class="tours-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 
                    bg-white shadow rounded-full w-10 h-10 hidden md:flex 
                    items-center justify-center hover:bg-gray-100">
                    <img src="src/assets/icons/arrow-left.png" class="w-5">
                </button>

                <!-- CARDS SCROLLER -->
                <div id="toursSlider"
                    class="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth px-1 py-4">

                    ${renderTourCard("src/assets/images/tour.png", "Top Rated", "#FFC700",
        "Singapore Skylines: Urban Exploration",
        "2 days 3 nights • 4–6 guest", "$48.25")}

                    ${renderTourCard("src/assets/images/tour2.png", "Best Sale", "#2ecc71",
            "Icelandic Legends: Mystical Trails Journey",
            "3 days 3 nights • 4–6 guest", "$17.32")}

                    ${renderTourCard("src/assets/images/tour3.png", "25% Off", "#ff8c00",
                "Napa Valley Delights: Wine Country Retreat",
                "2 days 3 nights • 4–6 guest", "$15.63")}

                    ${renderTourCard("src/assets/images/tour4.png", "Top Rated", "#FFC700",
                    "Napa Valley Delights: Country Retreat",
                    "2 days 3 nights • 4–6 guest", "$48.25")}

                </div>

                <!-- RIGHT BUTTON -->
                <button 
                    class="tours-next absolute right-0 top-1/2 -translate-y-1/2 z-10 
                    bg-white shadow rounded-full w-10 h-10 hidden md:flex 
                    items-center justify-center hover:bg-gray-100">
                    <img src="src/assets/icons/arrow-right.png" class="w-5">
                </button>

            </div>

        </div>
    </section>
    `;
}

function renderTourCard(image, badgeText, badgeColor, title, details, price) {
    return `
    <div class="bg-white border border-gray-300 rounded-3xl overflow-hidden 
                relative shadow-sm min-w-[300px] md:min-w-[350px] lg:min-w-[400px] flex-shrink-0">

        <!-- Image -->
        <div class="relative">
            <img src="${image}" class="w-full h-60 object-cover">

            <button class="absolute top-3 right-3 bg-white border rounded-full w-9 h-9 flex items-center justify-center shadow">
                <img src="src/assets/icons/heart.png" class="w-4 h-4">
            </button>

            <span class="absolute top-3 left-3 bg-white border px-3 py-1 rounded-full font-bold text-sm"
                  style="color:${badgeColor}">
                ${badgeText}
            </span>
        </div>

        <div class="p-5">
            <div class="flex items-center gap-1 bg-white border rounded-full px-3 py-1 w-fit text-xs shadow-sm mb-3">
                <img src="src/assets/icons/star.png" class="w-3 h-3">
                <span class="font-semibold">4.96</span>
                <span class="text-gray-500">(127 reviews)</span>
            </div>

            <h3 class="text-lg font-extrabold leading-tight mb-1">${title}</h3>
            <p class="text-gray-600 text-sm mb-4">${details}</p>

            <div class="flex items-center justify-between">
                <p>
                    <span class="text-xl font-extrabold">${price}</span>
                    <span class="text-gray-500 text-sm">/ person</span>
                </p>

                <button class="border border-black px-4 py-2 rounded-full text-sm font-semibold">
                    Book Now
                </button>
            </div>
        </div>

    </div>
    `;
}

export function initToursSlider() {
    const slider = document.getElementById("toursSlider");
    if (!slider) return;

    const nextBtn = document.querySelector(".tours-next");
    const prevBtn = document.querySelector(".tours-prev");

    const scrollAmount = slider.clientWidth * 0.8;

    nextBtn?.addEventListener("click", () => {
        slider.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });

    prevBtn?.addEventListener("click", () => {
        slider.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });
}



export function renderActivitiesSection() {
    return `
    <section class="w-full bg-white py-16">

        <div class="max-w-screen-2xl mx-auto px-4">

            <h2 class="text-3xl md:text-4xl font-extrabold text-center">Travel By Activities</h2>
            <p class="text-gray-600 text-center mt-2 text-lg">Navigate the Globe with Confidence</p>

            <!-- Category Buttons -->
            <div class="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-6 mt-10">

                ${renderActivityCategory("src/assets/icons/activity1.png", "Explore Ruins")}
                ${renderActivityCategory("src/assets/icons/activity2.png", "Beach Snorkel")}
                ${renderActivityCategory("src/assets/icons/activity3.png", "City Cycling")}
                ${renderActivityCategory("src/assets/icons/activity4.png", "Mountain Trek")}
                ${renderActivityCategory("src/assets/icons/activity5.png", "Food Tour")}
                ${renderActivityCategory("src/assets/icons/activity6.png", "River Cruise")}
                ${renderActivityCategory("src/assets/icons/activity7.png", "Spa Retreat")}
                ${renderActivityCategory("src/assets/icons/activity8.png", "Road Trip")}

            </div>

            <!-- Activity Cards -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">

                ${renderActivityCard("src/assets/images/group1.png", "Adventure Activities")}
                ${renderActivityCard("src/assets/images/group2.png", "Cultural Exploration")}
                ${renderActivityCard("src/assets/images/group3.png", "Wildlife Experiences")}

            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">

                ${renderActivityCard("src/assets/images/group4.png", "Relaxation Travel")}
                ${renderActivityCard("src/assets/images/group5.png", "Wellness Tours")}

                <!-- PROMO CARD -->
                <div class="bg-[#E9F7FF] rounded-3xl p-8 relative overflow-hidden">
                    <h3 class="text-2xl font-extrabold leading-tight">
                        Save your time!<br>
                        Explore, Book, Soar:<br>
                        Your Journey Awaits!
                    </h3>

                    <button class="mt-6 bg-black text-white text-sm px-6 py-3 rounded-full">
                        View More
                    </button>

                    <img src="src/assets/images/group6.png" class="absolute bottom-0 right-0 w-44 h-40 object-contain">
                </div>

            </div>

            <!-- LOAD MORE -->
            <div class="flex justify-center mt-16">
                <button class="px-8 py-3 rounded-full bg-black text-white text-lg font-semibold flex items-center gap-2">
                    <img src="src/assets/icons/SVG.png" class="w-4 h-4">
                    Load More Tours
                </button>
            </div>

        </div>

    </section>
    `;
}



function renderActivityCategory(icon, label) {
    return `
        <div class="w-[144.25px] h-[165px] flex flex-col items-center">
            <img src="${icon}" class="w-[90px] h-[90px] rounded-full object-cover">
            <p class="mt-3 text-[14px] font-medium">${label}</p>
        </div>
    `;
}


function renderActivityCard(image, title) {
    return `
    <div class="w-[392px] h-[482px] border border-[#E4E6E8] rounded-[32px] relative bg-white">

        <div class="absolute top-[1px] left-[1px] w-[390px] h-[246px] rounded-[32px] overflow-hidden">
            <img src="${image}" class="w-[390px] h-[246px] object-cover rounded-[32px]">
        </div>

        <div class="absolute top-[207px] left-[1px] w-[390px] h-[274px] bg-white rounded-[30px] p-[20px]">

            <h3 class="text-[20px] font-extrabold mb-2">${title}</h3>

            <!-- 2 COLUMNS -->
            <div class="grid grid-cols-2 text-[14px] text-gray-600 leading-[24px] gap-x-4">
                <p>Mountain Hiking</p>
                <p>Tropical Zip-lining</p>

                <p>Rock Climbing</p>
                <p>Coastal Paragliding</p>

                <p>Rafting Excursion</p>
            </div>

        </div>

        <div class="absolute top-[210px] right-[20px] flex items-center bg-white border border-[#E4E6E8]
            px-3 py-1 rounded-full text-[12px]">
            <img src="src/assets/icons/Vector.png" class="w-4 h-4 mr-1">
            365 Tours
        </div>

    </div>
    `;
}


export function renderFullWidthBanner() {
    return `
    <section class="w-full my-20">
        <img src="src/assets/images/bg_image1.png"
             class="w-full h-[240px] sm:h-[300px] md:h-[350px] object-cover rounded-lg"/>
    </section>
    `;
}


export function renderPromoBannerSection() {
    return `
    <section class="w-full py-16 bg-white">
        <div class="max-w-screen-2xl mx-auto px-4">

            <!-- TOP ROW -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

                ${renderPromoCard("image1.png", "Waking up<br>in a far away place")}
                ${renderPromoCard("image2.png", "Adventure<br>starts today")}

            </div>

            <!-- BOTTOM ROW -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">

                ${renderPromoCard("image3.png", "Explore The World<br>Waking up in a far away place")}
                ${renderPromoCard("image4.png", "Dream Vacation<br>Start your Journey Now")}
                ${renderPromoCard("image5.png", "Sale Off<br>Best Deals Available")}

            </div>

        </div>
    </section>
    `;
}

function renderPromoCard(image, title) {
    return `
    <div class="rounded-xl relative overflow-hidden h-64 sm:h-72 md:h-80">
        <img src="src/assets/images/${image}" class="w-full h-full object-cover">

        <h3 class="absolute top-5 left-5 text-white text-2xl font-bold leading-tight drop-shadow">
            ${title}
        </h3>

        <button class="absolute bottom-5 left-5 bg-[#FFEB00] px-5 py-2 rounded-full font-bold flex items-center">
            View More
            <img src="src/assets/icons/arrow-right.png" class="w-4 h-4 ml-2">
        </button>
    </div>`;
}

export function renderFlightOfferDeals() {
    const cards = [
        renderFlightCard("flight1.png"),
        renderFlightCard("flight2.png"),
        renderFlightCard("flight3.png"),
        renderFlightCard("flight4.png"),
    ];

    // Duplicate + shuffle to get 3 slides (12 cards)
    const allSlides = [...cards, ...cards.sort(() => Math.random() - 0.5), ...cards.sort(() => Math.random() - 0.5)];

    // Group into chunks of 4 cards
    const slides = [];
    for (let i = 0; i < allSlides.length; i += 4) {
        slides.push(allSlides.slice(i, i + 4));
    }

    return `
    <section class="w-full py-16 bg-white">
        <div class="max-w-screen-2xl mx-auto px-4">

            <div class="text-center mb-10">
                <h2 class="text-3xl md:text-4xl font-extrabold">Flight Offer Deals</h2>
                <p class="text-gray-600 text-lg mt-2">Competitive fares for your route-specific searches.</p>
            </div>

            <!-- Slider Wrapper -->
            <div class="relative">

                <!-- Slides -->
                <div id="flightSlider" class="overflow-hidden relative">
                    <div class="flex transition-transform duration-500" id="flightSliderInner">
                        ${slides
            .map(
                (group) => `
                                <div class="min-w-full grid grid-cols-1 md:grid-cols-2 gap-8 px-2">
                                    ${group.join("")}
                                </div>
                            `
            )
            .join("")}
                    </div>
                </div>

                <!-- Arrow Buttons -->
                <div class="flex justify-center gap-4 mt-8">
                    <button id="flightPrev"
                        class="w-10 h-10 bg-white border shadow-md rounded-full flex items-center justify-center">
                        <img src="src/assets/icons/arrow-left.png" class="w-5">
                    </button>

                    <button id="flightNext"
                        class="w-10 h-10 bg-white border shadow-md rounded-full flex items-center justify-center">
                        <img src="src/assets/icons/arrow-right.png" class="w-5">
                    </button>
                </div>

            </div>

        </div>
    </section>
    `;
}


export function initFlightSlider() {
    const slider = document.getElementById("flightSliderInner");
    if (!slider) return;

    const totalSlides = slider.children.length;
    let index = 0;

    const prevBtn = document.getElementById("flightPrev");
    const nextBtn = document.getElementById("flightNext");

    function updateSlide() {
        slider.style.transform = `translateX(-${index * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
        index = (index + 1) % totalSlides;
        updateSlide();
    });

    prevBtn.addEventListener("click", () => {
        index = (index - 1 + totalSlides) % totalSlides;
        updateSlide();
    });
}



function renderFlightCard(image) {
    return `
    <div class="flex flex-col sm:flex-row bg-white border rounded-2xl overflow-hidden shadow-sm">

        <!-- Left Image -->
        <div class="sm:w-1/2 h-56 sm:h-auto relative">
            <img src="src/assets/images/${image}" class="w-full h-full object-cover">

            <button class="absolute top-4 right-4 bg-white border rounded-full w-8 h-8 flex items-center justify-center shadow">
                <img src="src/assets/icons/heart.png" class="w-4 h-4">
            </button>
        </div>

        <!-- Right -->
        <div class="sm:w-1/2 p-5 border-l">

            <div class="flex justify-between text-sm text-gray-500">
                <div>📅 09 Jun 2024 <br><span class="font-bold text-black">Denmark</span></div>
                <div>↔ 16 Jun 2024 <br><span class="font-bold text-black">New York</span></div>
            </div>

            <div class="flex justify-between mt-4 text-sm">
                <div>
                    <p class="text-gray-500">Business</p>
                    <p class="text-xl font-bold">$288.15</p>
                </div>
                <div>
                    <p class="text-gray-500">Business</p>
                    <p class="text-xl font-bold">$288.15</p>
                </div>
            </div>

            <div class="mt-4 flex justify-between items-center">
                <p class="text-gray-500 text-sm">18 Seats left</p>
                <button class="px-6 py-2 border border-black text-sm rounded-full">
                    Book Now
                </button>
            </div>

        </div>

    </div>
    `;
}


export function renderGetInspiration() {
    return `
    <section class="w-full py-16 bg-white">
        <div class="max-w-screen-2xl mx-auto px-4">

            <!-- Heading -->
            <div class="flex flex-col md:flex-row md:items-end justify-between mb-12">
                <div>
                    <h2 class="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
                        Get inspiration for your next trip
                    </h2>
                    <p class="text-gray-600 text-lg mt-2">
                        Favorite destinations based on customer reviews
                    </p>
                </div>
            </div>

            <!-- Search Bar -->
            <div class="mb-8 max-w-md">
                <input 
                    id="inspirationSearch"
                    type="text"
                    placeholder="Search articles..."
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-700 focus:ring-2 focus:ring-black outline-none"
                />
            </div>

            <!-- Dynamic Cards -->
            <div id="inspirationCards"
                class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            </div>

        </div>
    </section>
    `;
}

let inspirationPosts = []; // store global posts

export async function initDynamicInspiration() {
    const container = document.getElementById("inspirationCards");
    const searchInput = document.getElementById("inspirationSearch");
    if (!container || !searchInput) return;

    try {
        const res = await fetch("src/data/inspiration.json");
        inspirationPosts = await res.json();

        renderFilteredPosts(inspirationPosts);

        // Search event
        searchInput.addEventListener("input", () => {
            const keyword = searchInput.value.toLowerCase().trim();

            const filtered = inspirationPosts.filter(post =>
                post.title.toLowerCase().includes(keyword) ||
                post.badge.toLowerCase().includes(keyword)
            );

            renderFilteredPosts(filtered);
        });

    } catch (err) {
        container.innerHTML = `<p class="text-center text-red-500">Failed to load posts...</p>`;
    }
}


function renderFilteredPosts(posts) {
    const container = document.getElementById("inspirationCards");
    if (!container) return;

    if (posts.length === 0) {
        container.innerHTML = `
            <p class="text-center text-gray-500 col-span-3">No matching results found.</p>
        `;
        return;
    }

    container.innerHTML = posts.map(post =>
        renderDynamicLocalCard(post)
    ).join("");
}


function renderDynamicLocalCard(post) {
    return `
    <div class="border border-gray-200 rounded-3xl bg-white overflow-hidden transition hover:shadow-lg">

        <!-- Image -->
        <div class="relative h-64 w-full overflow-hidden">
            <img src="src/assets/images/${post.image}" class="w-full h-full object-cover">

            <!-- Heart -->
            <button class="absolute top-3 right-3 w-9 h-9 bg-white border border-gray-200
                rounded-full flex items-center justify-center shadow">
                <img src="src/assets/icons/heart.png" class="w-4 h-4">
            </button>

            <!-- Badge -->
            <div class="absolute top-3 left-3 bg-white border border-gray-200 px-3 py-1 rounded-full
                text-sm font-semibold">
                ${post.badge}
            </div>
        </div>

        <!-- Text -->
        <div class="p-5">
            <div class="flex items-center gap-4 text-sm text-gray-500 mb-2">
                <span>📅 ${post.date}</span>
                <span>⏱ ${post.readTime}</span>
                <span>💬 ${post.comments} comments</span>
            </div>

            <h3 class="text-lg font-bold leading-7">
                ${post.title}
            </h3>

            <div class="flex items-center justify-between mt-4">
                <div class="flex items-center gap-2">
                    <img src="src/assets/images/avatar.png" class="w-7 h-7 rounded-full">
                    <span class="text-sm font-semibold">${post.author}</span>
                </div>

                <button class="px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold">
                    Keep Reading
                </button>
            </div>
        </div>

    </div>
    `;
}



export function renderPaymentMethods() {
    const imgs = [
        "payment1.png", "payment2.png", "payment3.png",
        "payment4.png", "payment5.png", "payment6.png", "payment7.png"
    ];

    return `
    <section class="w-full py-10 bg-white">
        <div class="max-w-screen-2xl mx-auto px-4">

            <div class="flex flex-wrap justify-center md:justify-between gap-6">
                ${imgs.map(img => `
                    <div class="flex items-center justify-center w-28 h-10">
                        <img src="src/assets/images/${img}" class="h-6 object-contain">
                    </div>
                `).join("")}
            </div>

        </div>
    </section>
    `;
}

export function renderJoinNewsletter() {
    return `
    <section class="w-full py-16 bg-white">
        <div class="max-w-screen-2xl mx-auto px-4">

            <div class="grid grid-cols-1 lg:grid-cols-2 bg-[#E9F7FF] rounded-3xl overflow-hidden">

                <!-- Left -->
                <div class="p-8 md:p-12 relative">
                    
                    <button class="px-6 py-3 bg-[#FEFA17] rounded-full text-[16px] font-bold">
                        Join our newsletter
                    </button>

                    <h3 class="text-2xl md:text-3xl font-extrabold mt-6 leading-[38px]">
                        Subscribe to see secret deals<br>
                        prices drop the moment you sign up!
                    </h3>

                    <!-- Input -->
                    <div class="flex mt-8 gap-4 w-full max-w-md">
                        <div id="newsletterInputWrapper"
                            class="flex-1 bg-white border border-gray-300 rounded-full px-5 py-3 flex items-center transition">
                            <input type="email" id="newsletterEmail"
                                class="w-full text-[16px] outline-none"
                                placeholder="Your Email" />
                        </div>

                        <button id="newsletterSubmit"
                            class="px-6 py-3 bg-black text-white rounded-full font-semibold">
                            Subscribe
                        </button>
                    </div>

                    <!-- Message -->
                    <p id="newsletterMessage"
                        class="mt-3 text-sm font-medium opacity-0 transition-all duration-300">
                    </p>


                    <p class="mt-4 text-sm text-gray-600">No ads. No trials. No commitments.</p>
                </div>

                <!-- Right image -->
                <div class="hidden lg:block">
                    <img src="src/assets/images/bg_image2.png"
                        class="w-full h-full object-cover rounded-tr-3xl rounded-br-3xl">
                </div>

            </div>

        </div>
    </section>
    `;
}

export function initNewsletterForm() {
    const emailInput = document.getElementById("newsletterEmail");
    const submitBtn = document.getElementById("newsletterSubmit");
    const msg = document.getElementById("newsletterMessage");
    const inputWrapper = document.getElementById("newsletterInputWrapper");

    if (!emailInput || !submitBtn) return;

    submitBtn.addEventListener("click", () => {
        const email = emailInput.value.trim();

        // Email regex
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Error: empty
        if (email === "") {
            showMessage("Please enter your email.", false);
            setError();
            return;
        }

        // Error: invalid email
        if (!validEmail.test(email)) {
            showMessage("Please enter a valid email address.", false);
            setError();
            return;
        }

        // Success
        showMessage("✔ Successfully subscribed!", true);
        setSuccess();
        emailInput.value = "";
    });

    function showMessage(text, success) {
        msg.innerText = text;
        msg.style.color = success ? "green" : "red";
        msg.style.opacity = "1";
    }

    function setError() {
        inputWrapper.classList.remove("border-gray-300");
        inputWrapper.classList.add("border-red-500");
    }

    function setSuccess() {
        inputWrapper.classList.remove("border-red-500");
        inputWrapper.classList.add("border-green-500");
        setTimeout(() => {
            msg.style.opacity = "0";
        }, 3000);
    }
}


export function renderMediaStrip() {
    const images = [
        "media1.png", "media2.png", "media3.png",
        "media4.png", "media5.png", "media6.png", "media7.png"
    ];

    return `
    <section class="w-full py-10 bg-white overflow-hidden">
        <div class="max-w-screen-2xl mx-auto px-4">

            <div class="flex gap-4 overflow-x-auto no-scrollbar">
                ${images.map(img => `
                    <img src="src/assets/images/${img}"
                        class="w-64 h-40 object-cover rounded-xl flex-shrink-0">
                `).join("")}
            </div>

        </div>
    </section>
    `;
}

export function renderFAQSection() {
    return `
    <!-- FAQ / Accordion Section -->
    <section class="w-full bg-white py-20">
        <div class="max-w-[900px] mx-auto px-5">

            <!-- Heading -->
            <h2 class="text-[36px] font-extrabold text-center mb-6">
                Frequently Asked Questions
            </h2>
            <p class="text-center text-gray-600 mb-12 text-[16px]">
                Clear answers to help you plan your perfect journey.
            </p>

            <!-- Accordion Wrapper -->
            <div id="faqAccordion" class="space-y-4">

                ${renderFAQItem(
        "How do I book a tour on Travila?",
        "Booking is simple! Choose your desired destination, select your dates, add guest details, and complete the payment. You will receive an instant confirmation email."
    )}

                ${renderFAQItem(
        "Can I cancel or modify my booking?",
        "Yes, most bookings can be canceled or modified depending on the tour provider’s policy. Check the cancellation terms on the tour page or in your confirmation email."
    )}

                ${renderFAQItem(
        "Are there any hidden charges?",
        "No. All costs, taxes, and fees are displayed upfront. You pay exactly what you see at checkout."
    )}

                ${renderFAQItem(
        "Do you offer customer support?",
        "Absolutely! Our support team is available 24/7 via chat, email, and phone to assist with any questions."
    )}

            </div>
        </div>
    </section>
    `;
}

export function initFAQAccordion() {
    const items = document.querySelectorAll("#faqAccordion .faq-toggle");

    items.forEach(btn => {
        btn.addEventListener("click", () => {
            const parent = btn.parentElement;
            const content = parent.querySelector(".faq-content");
            const arrow = parent.querySelector(".faq-arrow");

            const isOpen = content.style.maxHeight && content.style.maxHeight !== "0px";

            // Close all other items
            document.querySelectorAll(".faq-content").forEach(c => c.style.maxHeight = "0px");
            document.querySelectorAll(".faq-arrow").forEach(a => a.classList.remove("rotate-180"));

            // If clicking already open item → close only
            if (isOpen) {
                content.style.maxHeight = "0px";
                arrow.classList.remove("rotate-180");
                return;
            }

            // Open clicked item
            content.style.maxHeight = content.scrollHeight + "px";
            arrow.classList.add("rotate-180");
        });
    });
}


function renderFAQItem(question, answer) {
    return `
    <div class="border border-[#E4E6E8] rounded-2xl overflow-hidden">

        <!-- Button -->
        <button class="w-full flex items-center justify-between px-6 py-4 text-left faq-toggle">
            <span class="text-[18px] font-semibold text-gray-800">${question}</span>
            <img src="src/assets/icons/arrow-down.png"
                 class="w-5 h-5 transition-transform duration-300 faq-arrow">
        </button>

        <!-- Content -->
        <div class="faq-content max-h-0 overflow-hidden transition-all duration-300 px-6">
            <p class="text-gray-600 text-[15px] py-4 leading-[24px]">
                ${answer}
            </p>
        </div>
    </div>
    `;
}

export function renderFooter() {
    return `
    <footer class="w-full bg-white border-t border-gray-200">

        <div class="max-w-screen-2xl mx-auto px-4 py-12">

            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-10">

                <!-- LEFT -->
                <div class="md:col-span-2">
                    <img src="src/assets/icons/logo.png" class="w-32 mb-4">

                    <p class="text-gray-600 text-sm leading-6 max-w-xs">
                        Dive into local recommendations for a truly authentic experience.
                    </p>

                    <div class="mt-6 flex items-start gap-3">
                        <img src="src/assets/icons/phone.png" class="w-6 h-6">
                        <div>
                            <p class="text-sm text-gray-600">Need help? Call us</p>
                            <p class="text-lg font-bold text-[#FF8A00]">1-800-222-8888</p>
                        </div>
                    </div>
                </div>

                ${renderFooterColumn("Company", [
        "About Us", "Community Blog", "Jobs & Careers", "Contact Us", "Our Awards"
    ])}

                ${renderFooterColumn("Services", [
        "Tour Guide", "Tour Booking", "Hotel Booking", "Ticket Booking", "Rental Services"
    ])}

                ${renderFooterColumn("Legal", [
        "Terms of Service", "Privacy Policy", "Cookies Policy", "Data Processing", "Data Policy"
    ])}

                ${renderFooterColumn("Support", [
        "Forum Support", "Help Center", "How it Works", "Security"
    ])}

            </div>

            <!-- bottom -->
            <div class="border-t border-gray-200 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
                <p>© 2024 Travila Inc. All rights reserved.</p>

                <div class="flex items-center gap-3 mt-4 md:mt-0">
                    <span>Follow us</span>
                    <img src="src/assets/icons/arrow-up.png" class="w-8 h-8">
                </div>
            </div>

        </div>

    </footer>
    `;
}


function renderFooterColumn(title, items) {
    return `
    <div>
        <h3 class="font-bold mb-3 text-[16px]">${title}</h3>
        <div class="space-y-2">
            ${items.map(i => `<p class="text-gray-600 text-sm cursor-pointer hover:text-black">${i}</p>`).join("")}
        </div>
    </div>
    `;
}




const occupancyBar = document.getElementById("occupancyBar");
const occupancyPanel = document.getElementById("occupancyPanel");
const doneButton = document.getElementById("doneButton");
const summaryText = document.getElementById("summaryText");
const arrow = document.getElementById("arrow");

// Store the current values
const occupancy = {
    adults: 2,
    children: 0,
    rooms: 1,
};

// Open and close the popup
occupancyBar.addEventListener("click", function () {
    const isOpen = !occupancyPanel.hidden;
    occupancyPanel.hidden = isOpen;
    arrow.textContent = isOpen ? "⌄" : "⌃";
});

// Handle all + and - buttons
document.querySelectorAll(".counter button").forEach((button) => {
    button.addEventListener("click", () => {
        const type = button.dataset.type;
        if (button.classList.contains("plus")) {
            occupancy[type]++;
        } else {
            const minimum = type === "adults" || type === "rooms" ? 1 : 0;
            if (occupancy[type] > minimum) {
                occupancy[type]--;
            }
        }
        updateCounts();
    });
});

function updateCounts() {
    document.getElementById("adultsCount").textContent = occupancy.adults;
    document.getElementById("childrenCount").textContent = occupancy.children;
    document.getElementById("roomsCount").textContent = occupancy.rooms;

    document.querySelectorAll(".counter button").forEach((button) => {
        const type = button.dataset.type;
        const isMinus = button.classList.contains("minus");

        const minimum = type === "adults" || type === "rooms" ? 1 : 0;

        button.disabled = isMinus && occupancy[type] <= minimum;
    });
}

// Save the summary when Done is clicked
doneButton.addEventListener("click", () => {
    summaryText.textContent =
        `${occupancy.adults} adults · ` +
        `${occupancy.children} children · ` +
        `${occupancy.rooms} room${occupancy.rooms === 1 ? "" : "s"}`;

    occupancyPanel.hidden = true;
    arrow.textContent = "⌄";
});

// Set the initial button states
updateCounts();

const stays = [
    {
        name: "Tru By Hilton St Louis Downtown MO",
        address: "St Louis, United States",
        nightlyPrice: 116,
        amenities: ["breakfast", "wheelchair_accessible", "wifi", "air_conditioning", "free_parking"],
        rating: 4,
        imgURLs: [
            "pictures/stay1/tru-hilton-outside.jpg",
            "pictures/stay1/tru-hilton-bedroom.jpg",
            "pictures/stay1/tru-hilton-bathroom.jpg",
            "pictures/stay1/tru-hilton-breakfast.jpg",
        ],
    },

    {
        name: "Element by Marriott St. Louis Midtown",
        address: "St Louis, United States",
        nightlyPrice: 129,
        amenities: ["pool", "breakfast", "wifi", "air_conditioning", "pet_friendly"],
        rating: 5,
        imgURLs: [
            "pictures/stay2/element-outside.jpg",
            "pictures/stay2/element-bedroom.jpg",
            "pictures/stay2/element-bathroom.jpg",
            "pictures/stay2/element-pool.jpg",
        ],
    },

    {
        name: "Hampton Inn By Hilton St Louis Airport",
        address: "St Louis, United States",
        nightlyPrice: 158,
        amenities: ["wifi", "pet_friendly", "pool", "wheelchair_accessible", "free_parking"],
        rating: 3,
        imgURLs: [
            "pictures/stay3/hampton-outside.jpg",
            "pictures/stay3/hampton-bedroom.jpg",
            "pictures/stay3/hampton-bathroom.jpg",
            "pictures/stay3/hampton-breakfast.jpg",
            "pictures/stay3/hampton-pool.jpg",
        ],
    },

    {
        name: "Days Inn by Wyndham Downtown St. Louis",
        address: "St Louis, United States",
        nightlyPrice: 70,
        amenities: ["breakfast", "wifi", "air_conditioning", "free_parking"],
        rating: 4,
        imgURLs: [
            "pictures/stay4/days-outside.jpg",
            "pictures/stay4/days-reception.jpg",
            "pictures/stay4/days-bedroom.jpg",
            "pictures/stay4/days-bathroom.jpg",
        ],
    },
    {
        name: "Forest Park Hotel",
        address: "St Louis, United States",
        nightlyPrice: 94,
        amenities: ["free_parking", "pool", "pet_friendly", "wifi"],
        rating: 2,
        imgURLs: [
            "pictures/stay5/forest-reception.jpg",
            "pictures/stay5/forest-bedroom.jpg",
            "pictures/stay5/forest-bedroom2.jpg",
            "pictures/stay5/forest-bathroom.jpg",
        ],
    },
];

const template = document.getElementById("placeTemplate");
template.hidden = true;

const searchButton = document.getElementById("searchButton");
searchButton.addEventListener("click", () => {
    console.log("Search button clicked!");
    displayStays(stays);
});

function displayStays(stays) {
    const container = document.getElementById("placeContainer");
    const template = document.getElementById("placeTemplate");

    container.querySelectorAll(".placeCard:not(#placeTemplate)").forEach((card) => card.remove());

    stays.forEach((stay) => {
        const card = template.cloneNode(true);
        card.removeAttribute("id");
        card.hidden = false;

        card.dataset.amenities = JSON.stringify(stay.amenities);
        card.dataset.rating = stay.rating;

        //card info
        const name = card.querySelector(".name");
        const address = card.querySelector(".address");
        const totalPrice = card.querySelector(".totalPrice");
        const nightlyPrice = card.querySelector(".nightlyPrice");
        const rating = card.querySelector(".rating");

        //calculate total cost for stay
        const checkIn = new Date(document.getElementById("checkIn").value);
        const checkOut = new Date(document.getElementById("checkOut").value);

        //insert values
        name.textContent = stay.name;
        address.textContent = stay.address;
        nightlyPrice.textContent = `Nightly: $${stay.nightlyPrice}`;

        card.dataset.nightlyPrice = stay.nightlyPrice;

        if (!isNaN(checkIn) && !isNaN(checkOut)) {
            const days = (checkOut - checkIn) / (24 * 3600 * 1000);
            const nightlyPrice = Number(stay.nightlyPrice);

            if (days > 0 && Number.isFinite(nightlyPrice)) {
                const totalPriceVal = days * nightlyPrice;
                totalPrice.textContent = `$${totalPriceVal.toFixed(2)}`;
            } else {
                totalPrice.textContent = "Price unavailable";
            }
        } else {
            totalPrice.textContent = "Select dates";
        }

        if (occupancy.rooms > 1) {
            totalPrice *= occupancy.rooms;
            totalPrice.textContent = `$${totalPrice}`;
        }

        switch (stay.rating) {
            case 2: {
                rating.textContent = "★★☆☆☆";
                break;
            }
            case 3: {
                rating.textContent = "★★★☆☆";
                break;
            }
            case 4: {
                rating.textContent = "★★★★☆";
                break;
            }
            case 5: {
                rating.textContent = "★★★★★";
                break;
            }
        }

        //image slider
        const image = card.querySelector(".placeImg");
        const prevButton = card.querySelector(".prevButton");
        const nextButton = card.querySelector(".nextButton");
        let currentImage = 0;
        image.src = stay.imgURLs[currentImage];

        nextButton.addEventListener("click", () => {
            currentImage++;
            if (currentImage >= stay.imgURLs.length) {
                currentImage = 0;
            }
            image.src = stay.imgURLs[currentImage];
        });

        prevButton.addEventListener("click", () => {
            currentImage--;
            if (currentImage < 0) {
                currentImage = stay.imgURLs.length - 1;
            }
            image.src = stay.imgURLs[currentImage];
        });

        //amenities panel
        const amenPanel = card.querySelector(".amenitiesPanel");
        const amenities = amenPanel.querySelector(".amenities");
        const amenButton = card.querySelector(".amenitiesButton");
        const amenArrow = card.querySelector(".amenArrow");

        amenities.textContent = stay.amenities.map((amenity) => amenity.replaceAll("_", " ")).join(", ");

        amenButton.addEventListener("click", function () {
            const isOpen = !amenPanel.hidden;
            amenPanel.hidden = isOpen;
            amenArrow.textContent = isOpen ? "⌄" : "⌃";
        });

        container.appendChild(card);
    });

    filterStays();
}

const amenBoxes = document.querySelectorAll("input[type=checkbox][name=amenities]");
const ratingBoxes = document.querySelectorAll("input[type=checkbox][name=rating]");
const priceFilter = document.querySelectorAll("input[type=number]");
let enabledAmenities = [];
let enabledRatings = [];
let enabledPrices = [];

amenBoxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", filterStays);
});

ratingBoxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", filterStays);
});

priceFilter.forEach(function (price) {
    price.addEventListener("change", filterStays);
});

function filterStays() {
    enabledAmenities = Array.from(amenBoxes)
    .filter((i) => i.checked)
    .map((i) => i.value);

    enabledRatings = Array.from(ratingBoxes)
    .filter((i) => i.checked)
    .map((i) => i.value);

    enabledPrices = Array.from(priceFilter).map((i) => i.value);

    const cards = document.querySelectorAll(".placeCard:not(#placeTemplate)");
    cards.forEach((card) => {
        const cardAmenities = JSON.parse(card.dataset.amenities);
        const cardRating = card.dataset.rating;

        const hasAmenities = enabledAmenities.every((amenity) => cardAmenities.includes(amenity));
        const hasRating = enabledRatings.length === 0 || Number(cardRating) >= Math.min(...enabledRatings.map(Number));

        const nightlyPrice = Number(card.dataset.nightlyPrice);
        const minInput = document.getElementById("minPrice");
        const maxInput = document.getElementById("maxPrice");
        const minPrice = enabledPrices[0] === "" ? 0 : Number(minInput.value);
        const maxPrice = enabledPrices[1] === "" ? Infinity : Number(maxInput.value);
        const hasPrice = nightlyPrice >= minPrice && nightlyPrice <= maxPrice;


        if (hasAmenities && hasRating && hasPrice) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}



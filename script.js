
// Hotel Data

const hotels = [

    {
        name: "Hotel Maurya",
        location: "Patna",
        rating: 4.5,
        price: 3500,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600"
    },

    {
        name: "The Grand Empire",
        location: "Patna",
        rating: 4.3,
        price: 2800,
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600"
    },

    {
        name: "Lemon Tree Hotel",
        location: "Delhi",
        rating: 4.6,
        price: 4200,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600"
    },

    {
        name: "Taj Palace",
        location: "Delhi",
        rating: 4.8,
        price: 6500,
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600"
    },

    {
        name: "Hotel Marine Plaza",
        location: "Mumbai",
        rating: 4.4,
        price: 5000,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600"
    },

    {
        name: "The Orchid Hotel",
        location: "Mumbai",
        rating: 4.2,
        price: 3200,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600"
    },

    {
        name: "Hotel Royal Orchid",
        location: "Bangalore",
        rating: 4.5,
        price: 3800,
        image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600"
    },

    {
        name: "The Park Hotel",
        location: "Kolkata",
        rating: 4.3,
        price: 2900,
        image: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=600"
    },

    {
        name: "Radisson Blu",
        location: "Jaipur",
        rating: 4.7,
        price: 4500,
        image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=600"
    }

];


// Display Hotels

function displayHotels(hotelList) {

    const container = document.getElementById("hotelContainer");

    const count = document.getElementById("hotelCount");

    const noResult = document.getElementById("noResult");

    container.innerHTML = "";

    count.innerText = hotelList.length + " Hotels Found";

    if (hotelList.length === 0) {

        noResult.style.display = "block";

        return;

    }

    noResult.style.display = "none";


    hotelList.forEach((hotel) => {

        const card = document.createElement("div");

        card.className = "hotel-card";

        card.innerHTML = `
            <img src="${hotel.image}" alt="${hotel.name}">

            <div class="hotel-info">

                <h3>${hotel.name}</h3>

                <p class="location">
                    📍 ${hotel.location}
                </p>

                <p class="rating">
                    ★ ${hotel.rating} / 5
                </p>

                <p class="price">
                    ₹${hotel.price}
                    <small>/ per night</small>
                </p>

                <button class="details-btn"
                    onclick="viewDetails('${hotel.name}')">
                    View Details
                </button>

            </div>
        `;

        container.appendChild(card);

    });

}


// Search Hotels

function searchHotels() {

    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    const filteredHotels = hotels.filter((hotel) => {

        return hotel.name.toLowerCase().includes(searchValue) ||
               hotel.location.toLowerCase().includes(searchValue);

    });

    displayHotels(filteredHotels);

}


// Search on Enter Key

document.getElementById("searchInput")
    .addEventListener("keyup", function(event) {

        if (event.key === "Enter") {

            searchHotels();

        }

    });


// View Details Button

function viewDetails(hotelName) {

    alert("You selected: " + hotelName);

}


// Show All Hotels When Page Loads

displayHotels(hotels);

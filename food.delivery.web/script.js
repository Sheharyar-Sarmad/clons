document.addEventListener('DOMContentLoaded', () => {
    const restaurants = [
        {
            name: "The Grand Buffet",
            cuisine: "Continental, Italian",
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1555529731-0ee4a5c9f59f"
        },
        {
            name: "Spice Route",
            cuisine: "Indian, Mughlai",
            rating: 4.2,
            image: "https://images.unsplash.com/photo-1563729781448-6a0d2f440a7a"
        },
        {
            name: "Sushi Heaven",
            cuisine: "Japanese",
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1579737190022-794025a17e0b"
        },
        {
            name: "Pizzeria Fantastico",
            cuisine: "Italian",
            rating: 4.0,
            image: "https://images.unsplash.com/photo-1506354605035-77292276587c"
        },
    ];

    const restaurantList = document.querySelector('.restaurant-list');
    const restaurantSearch = document.getElementById('restaurant-search');

    function renderRestaurants(filteredRestaurants) {
        restaurantList.innerHTML = '';
        filteredRestaurants.forEach(restaurant => {
            const card = document.createElement('div');
            card.classList.add('restaurant-card');
            card.innerHTML = `
                <img src="${restaurant.image}" alt="${restaurant.name}">
                <div class="card-content">
                    <h3>${restaurant.name}</h3>
                    <p class="cuisine">${restaurant.cuisine}</p>
                    <div class="rating">
                        <span>${restaurant.rating} ⭐</span>
                    </div>
                </div>
            `;
            restaurantList.appendChild(card);
        });
    }

    // Initial render
    renderRestaurants(restaurants);

    // Search functionality
    restaurantSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = restaurants.filter(restaurant => 
            restaurant.name.toLowerCase().includes(searchTerm) ||
            restaurant.cuisine.toLowerCase().includes(searchTerm)
        );
        renderRestaurants(filtered);
    });
});
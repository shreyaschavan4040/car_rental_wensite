document.addEventListener('DOMContentLoaded', function() {
    // Sample car data
    const cars = [
        {
            id: 1,
            name: "Toyota Fortuner",
            brand: "Toyota",
            category: "suv",
            price: 3500,
            seats: 7,
            transmission: "automatic",
            fuelType: "diesel",
            image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
            features: ["GPS", "Bluetooth", "Sunroof", "Leather Seats"],
            description: "Premium SUV perfect for family trips and off-road adventures.",
            rating: 4.8,
            availability: true
        },
        {
            id: 2,
            name: "Maruti Swift",
            brand: "Maruti Suzuki",
            category: "hatchback",
            price: 1000,
            seats: 5,
            transmission: "manual",
            fuelType: "petrol",
            image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
            features: ["Air Conditioning", "Power Steering", "Music System"],
            description: "Economical and reliable hatchback for city driving.",
            rating: 4.5,
            availability: true
        },
        {
            id: 3,
            name: "Hyundai Creta",
            brand: "Hyundai",
            category: "suv",
            price: 2500,
            seats: 5,
            transmission: "automatic",
            fuelType: "petrol",
            image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
            features: ["Sunroof", "Touch Screen", "Rear Camera", "Auto AC"],
            description: "Compact SUV with premium features and comfort.",
            rating: 4.7,
            availability: true
        },
        {
            id: 4,
            name: "BMW 3 Series",
            brand: "BMW",
            category: "luxury",
            price: 5000,
            seats: 5,
            transmission: "automatic",
            fuelType: "petrol",
            image: "https://images.unsplash.com/photo-1555212697-194d092e3b8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
            features: ["Premium Sound", "Heated Seats", "Navigation", "Park Assist"],
            description: "Luxury sedan with ultimate driving experience.",
            rating: 4.9,
            availability: true
        },
        {
            id: 5,
            name: "Honda City",
            brand: "Honda",
            category: "sedan",
            price: 2000,
            seats: 5,
            transmission: "automatic",
            fuelType: "petrol",
            image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
            features: ["Push Start", "Touch Screen", "Climate Control", "Safety Kit"],
            description: "Reliable sedan with excellent fuel efficiency.",
            rating: 4.6,
            availability: true
        },
        {
            id: 6,
            name: "Mahindra Thar",
            brand: "Mahindra",
            category: "suv",
            price: 3000,
            seats: 4,
            transmission: "manual",
            fuelType: "diesel",
            image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
            features: ["4x4", "Convertible Top", "Off-road Capable", "LED Lights"],
            description: "Rugged off-roader for adventure enthusiasts.",
            rating: 4.7,
            availability: true
        }
    ];

    const carsGrid = document.querySelector('.cars-grid');
    const searchInput = document.getElementById('search-cars');
    const carTypeFilter = document.getElementById('car-type');
    const priceRangeFilter = document.getElementById('price-range');
    const transmissionFilter = document.getElementById('transmission');

    // Display cars
    function displayCars(filteredCars = cars) {
        carsGrid.innerHTML = '';
        
        if (filteredCars.length === 0) {
            carsGrid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-car"></i>
                    <h3>No Cars Found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                    <button class="btn btn-primary" onclick="resetFilters()">Reset Filters</button>
                </div>
            `;
            return;
        }
        
        filteredCars.forEach(car => {
            const carCard = document.createElement('div');
            carCard.className = 'car-card';
            carCard.innerHTML = `
                <div class="car-image">
                    <img src="${car.image}" alt="${car.name}">
                    <span class="car-badge ${car.category}">${car.category.toUpperCase()}</span>
                </div>
                <div class="car-info">
                    <h3>${car.name}</h3>
                    <span class="car-category">${car.brand}</span>
                    <div class="car-specs">
                        <span><i class="fas fa-users"></i> ${car.seats} Seats</span>
                        <span><i class="fas fa-gas-pump"></i> ${car.fuelType}</span>
                        <span><i class="fas fa-cogs"></i> ${car.transmission}</span>
                    </div>
                    <div class="car-rating">
                        <span class="stars">
                            ${getStarRating(car.rating)}
                        </span>
                        <span class="rating-number">${car.rating}</span>
                    </div>
                    <p class="car-description">${car.description}</p>
                    <div class="car-price">
                        <div>
                            <span class="price">₹${car.price}</span>
                            <span class="price-period">/day</span>
                        </div>
                        <a href="booking.html?car=${car.id}" class="btn-view">
                            <i class="fas fa-calendar-alt"></i> Book Now
                        </a>
                    </div>
                </div>
                <div class="car-features-list">
                    <ul>
                        ${car.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                    </ul>
                </div>
            `;
            
            carsGrid.appendChild(carCard);
        });
    }

    // Get star rating HTML
    function getStarRating(rating) {
        let stars = '';
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === fullStars && hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        return stars;
    }

    // Filter cars
    function filterCars() {
        const searchTerm = searchInput.value.toLowerCase();
        const typeFilter = carTypeFilter.value;
        const priceFilter = priceRangeFilter.value;
        const transmissionFilterValue = transmissionFilter.value;

        const filtered = cars.filter(car => {
            // Search filter
            const matchesSearch = car.name.toLowerCase().includes(searchTerm) ||
                                car.brand.toLowerCase().includes(searchTerm) ||
                                car.description.toLowerCase().includes(searchTerm);
            
            // Type filter
            const matchesType = !typeFilter || car.category === typeFilter;
            
            // Price filter
            let matchesPrice = true;
            if (priceFilter) {
                if (priceFilter === '0-2000') {
                    matchesPrice = car.price <= 2000;
                } else if (priceFilter === '2000-4000') {
                    matchesPrice = car.price > 2000 && car.price <= 4000;
                } else if (priceFilter === '4000+') {
                    matchesPrice = car.price > 4000;
                }
            }
            
            // Transmission filter
            const matchesTransmission = !transmissionFilterValue || 
                                      car.transmission === transmissionFilterValue;
            
            return matchesSearch && matchesType && matchesPrice && matchesTransmission;
        });

        displayCars(filtered);
    }

    // Event listeners for filters
    searchInput.addEventListener('input', filterCars);
    carTypeFilter.addEventListener('change', filterCars);
    priceRangeFilter.addEventListener('change', filterCars);
    transmissionFilter.addEventListener('change', filterCars);

    // Category filter buttons
    function createCategoryFilter() {
        const categories = ['all', 'suv', 'sedan', 'hatchback', 'luxury'];
        const container = document.createElement('div');
        container.className = 'categories-filter';
        
        categories.forEach(category => {
            const button = document.createElement('button');
            button.className = `category-btn ${category === 'all' ? 'active' : ''}`;
            button.textContent = category.charAt(0).toUpperCase() + category.slice(1);
            button.dataset.category = category;
            
            button.addEventListener('click', function() {
                document.querySelectorAll('.category-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                this.classList.add('active');
                
                if (category === 'all') {
                    carTypeFilter.value = '';
                } else {
                    carTypeFilter.value = category;
                }
                filterCars();
            });
            
            container.appendChild(button);
        });
        
        document.querySelector('.filter-container').insertBefore(container, document.querySelector('.filters'));
    }

    // Sort options
    function createSortOptions() {
        const sortContainer = document.createElement('div');
        sortContainer.className = 'sort-options';
        sortContainer.innerHTML = `
            <span class="sort-label">Sort by:</span>
            <select class="sort-select">
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
                <option value="rating">Rating</option>
            </select>
        `;
        
        const sortSelect = sortContainer.querySelector('.sort-select');
        sortSelect.addEventListener('change', function() {
            let sortedCars = [...cars];
            
            switch(this.value) {
                case 'price-low':
                    sortedCars.sort((a, b) => a.price - b.price);
                    break;
                case 'price-high':
                    sortedCars.sort((a, b) => b.price - a.price);
                    break;
                case 'name':
                    sortedCars.sort((a, b) => a.name.localeCompare(b.name));
                    break;
                case 'rating':
                    sortedCars.sort((a, b) => b.rating - a.rating);
                    break;
            }
            
            displayCars(sortedCars);
        });
        
        document.querySelector('.filter-container').appendChild(sortContainer);
    }

    // Reset filters function
    window.resetFilters = function() {
        searchInput.value = '';
        carTypeFilter.value = '';
        priceRangeFilter.value = '';
        transmissionFilter.value = '';
        filterCars();
    };

    // Initialize
    displayCars();
    createCategoryFilter();
    createSortOptions();

    // Add CSS for additional styles
    const style = document.createElement('style');
    style.textContent = `
        .car-rating {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin: 0.5rem 0;
        }
        
        .car-rating .stars {
            color: #fbbf24;
        }
        
        .car-rating .rating-number {
            font-weight: 600;
            color: #374151;
        }
        
        .car-badge.suv {
            background: linear-gradient(135deg, #3b82f6, #60a5fa);
        }
        
        .car-badge.sedan {
            background: linear-gradient(135deg, #10b981, #34d399);
        }
        
        .car-badge.hatchback {
            background: linear-gradient(135deg, #f59e0b, #fbbf24);
        }
        
        .car-badge.luxury {
            background: linear-gradient(135deg, #8b5cf6, #a78bfa);
        }
    `;
    document.head.appendChild(style);
});
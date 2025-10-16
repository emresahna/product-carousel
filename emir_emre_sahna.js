(() => {
    if (window.location.pathname !== '/') {
        console.log('Script must run in home page.');
        return;
    }

    console.log('Running homepage script...');

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .product-main-container {
            width: 100%;
            padding-bottom: 50px;
            padding-left: 15px;
            padding-right: 15px;
            max-width: 1180px;
            position: relative;
            margin: 0 auto;
        }
        
        .product-carousel-title {
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-family: Quicksand-SemiBold;
            font-weight: 700;
        }

        .product-carousel-title h2 {
            font-size: 24px;
            color: #333;
            margin: 0;
        }

        .product-carousel-container {
            position: relative;
            width: 100%;
            overflow: hidden;
            margin: 0 auto;
        }

        .product-carousel-wrapper {
            display: flex;
            gap: 0px;
            transition: transform 0.3s ease;
            padding: 20px 0;
            align-items: stretch; /* ensure cards have same height */
        }

        .product-card {
            position: relative;
            border: 1px solid rgba(224, 224, 224, 0.65);
            border-radius: 8px;
            min-width: 275.5px;
            max-width: 275.5px;
            flex: 0 0 275.5px;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
            text-decoration: none;
            color: inherit;
            display: flex;
            flex-direction: column;
            margin-right: 16px;
            overflow: hidden;
        }

        .product-card:hover {
            border: 1px solid #ccc;
        }

        .product-card img {
            width: 100%;
            height: 200px;
            object-fit: contain;
            margin: 0;
            background:rgb(255, 255, 255);
        }
        
        .product-image-wrapper {
            position: relative;
            width: 100%;
            overflow: hidden;
        }
        
        .product-info {
            padding: 12px;
            display: flex;
            flex-direction: column;
            flex-grow: 1;
        }

        .product-card h2 {
            margin: 0 0 6px 0;
            color: #333;
            font-size: 12px;
            line-height: 1.4;
            text-align: left;
            word-break: break-word;
            overflow-wrap: break-word;
        }
        
        .product-rating {
            display: flex;
            align-items: center;
            gap: 4px;
            margin-bottom: auto;
        }
        
        .stars {
            display: flex;
            gap: 2px;
            color: #ff8c00;
            font-size: 12px;
        }
        
        .star {
            
        }
        
        .rating-count {
            color: #999;
            font-size: 11px;
            margin-left: 2px;
        }
        
        .product-bottom {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-top: 50px;
            line-height: 20px;
        }

        .price-container {
            text-align: left;
            margin: 0;
        }

        .price {
            font-size: 20px;
            color: #000;
            font-weight: bold;
            display: flex;
            align-items: baseline;
            gap: 2px;
        }

        .price.has-discount {
            color: #00A365;
        }

        .price-decimals {
            font-size: 14px;
        }

        .currency {
            font-size: 14px;
            color: inherit;
            margin-left: 2px;
        }


        .original-price {
            display: inline-block;
            text-decoration: line-through;
            color: #999;
            font-size: 12px;
            margin-bottom: 2px;
            margin-right: 8px;
        }

        .discount-badge {
            background-color: #00A365;
            color: white;
            padding: 1px 4px;
            border-radius: 16px;
            font-size: 12px;
            font-weight: normal;
            display: inline-block;
        }

        .add-to-cart {
            width: 40px;
            height: 40px;
            border-radius: 100%;
            background-color: white;
            border: 1px solid rgba(224, 224, 224, 0.71);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .add-to-cart svg {
            width: 18px;
            height: 18px;
        }

        .add-to-cart svg path {
            stroke: rgb(44, 111, 255);
            stroke-width: 2.5;
        }

        .add-to-cart:hover {
            background-color: rgb(44, 111, 255);
            border-color:rgb(44, 111, 255);
        }

        .add-to-cart:hover svg path {
            stroke: white;
        }

        .heart-icon {
            position: absolute;
            top: 10px;
            right: 10px;
            width: 28px;
            height: 28px;
            z-index: 1;
            cursor: pointer;
            transition: all 0.3s;
            background: transparent;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .heart-icon svg {
            width: 20px;
            height: 20px;
        }

        .heart-icon svg path {
            stroke: #999;
            fill: transparent;
            stroke-width: 1;
        }
        
        .heart-icon:hover svg path {
            stroke:rgb(255, 140, 0);
        }

        .heart-icon.favorite svg path {
            fill: rgb(255, 140, 0);
            stroke: rgb(255, 140, 0);
        }

        .carousel-nav {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 40px;
            height: 40px;
            background: white;
            border-radius: 50%;
            border: 1px solid rgb(172, 172, 172);
            cursor: pointer;
            z-index: 10;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .carousel-nav.prev {
            left: -50px;
        }

        .carousel-nav.next {
            right: -50px;
        }

        .carousel-nav svg {
            width: 24px;
            height: 24px;
        }
        
        @media (max-width: 768px) {
            .product-main-container {
                padding-left: 45px;
                padding-right: 45px;
            }
            
            .carousel-nav.prev {
                left: 5px;
            }
            
            .carousel-nav.next {
                right: 5px;
            }
            
            .carousel-nav {
                width: 35px;
                height: 35px;
            }
            
            .carousel-nav svg {
                width: 20px;
                height: 20px;
            }
            
            .product-card h2 {
                font-size: 11px;
            }
        }
    `;
    document.head.appendChild(style);

    // Function to build the product carousel
    const buildProductCarousel = (products) => {
        const favorites = JSON.parse(localStorage.getItem('favoriteProducts') || '[]');

        const mainDiv = document.createElement('div');
        mainDiv.className = 'product-main-container';

        const titleDiv = document.createElement('div');
        titleDiv.className = 'product-carousel-title';
        titleDiv.innerHTML = `<h2>Beğenebileceğinizi Düşündüklerimiz</h2>`;

        const containerDiv = document.createElement('div');
        containerDiv.className = 'product-carousel-container';

        const prevButton = document.createElement('div');
        prevButton.className = 'carousel-nav prev';
        prevButton.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 18.75C10.9015 18.7505 10.8038 18.7313 10.7128 18.6935C10.6218 18.6557 10.5393 18.6001 10.47 18.53L4.47001 12.53C4.32956 12.3894 4.25067 12.1988 4.25067 12C4.25067 11.8013 4.32956 11.6107 4.47001 11.47L10.47 5.47003C10.6122 5.33755 10.8002 5.26543 10.9945 5.26885C11.1888 5.27228 11.3742 5.35099 11.5116 5.48841C11.649 5.62582 11.7278 5.81121 11.7312 6.00551C11.7346 6.19981 11.6625 6.38785 11.53 6.53003L6.06001 12L11.53 17.47C11.6705 17.6107 11.7494 17.8013 11.7494 18C11.7494 18.1988 11.6705 18.3894 11.53 18.53C11.4608 18.6001 11.3782 18.6557 11.2872 18.6935C11.1962 18.7313 11.0986 18.7505 11 18.75Z" fill="#000000"/>
                <path d="M19 12.75H5C4.80109 12.75 4.61032 12.671 4.46967 12.5303C4.32902 12.3897 4.25 12.1989 4.25 12C4.25 11.8011 4.32902 11.6103 4.46967 11.4697C4.61032 11.329 4.80109 11.25 5 11.25H19C19.1989 11.25 19.3897 11.329 19.5303 11.4697C19.671 11.6103 19.75 11.8011 19.75 12C19.75 12.1989 19.671 12.3897 19.5303 12.5303C19.3897 12.671 19.1989 12.75 19 12.75Z" fill="#000000"/>
            </svg>
        `;

        const nextButton = document.createElement('div');
        nextButton.className = 'carousel-nav next';
        nextButton.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 18.75C12.9015 18.7505 12.8038 18.7313 12.7128 18.6935C12.6218 18.6557 12.5393 18.6001 12.47 18.53C12.3296 18.3894 12.2507 18.1988 12.2507 18C12.2507 17.8013 12.3296 17.6107 12.47 17.47L17.94 12L12.47 6.53003C12.3375 6.38785 12.2654 6.19981 12.2688 6.00551C12.2723 5.81121 12.351 5.62582 12.4884 5.48841C12.6258 5.35099 12.8112 5.27228 13.0055 5.26885C13.1998 5.26543 13.3878 5.33755 13.53 5.47003L19.53 11.47C19.6705 11.6107 19.7494 11.8013 19.7494 12C19.7494 12.1988 19.6705 12.3894 19.53 12.53L13.53 18.53C13.4608 18.6001 13.3782 18.6557 13.2872 18.6935C13.1962 18.7313 13.0986 18.7505 13 18.75Z" fill="#000000"/>
                <path d="M19 12.75H5C4.80109 12.75 4.61032 12.671 4.46967 12.5303C4.32902 12.3897 4.25 12.1989 4.25 12C4.25 11.8011 4.32902 11.6103 4.46967 11.4697C4.61032 11.329 4.80109 11.25 5 11.25H19C19.1989 11.25 19.3897 11.329 19.5303 11.4697C19.671 11.6103 19.75 11.8011 19.75 12C19.75 12.1989 19.671 12.3897 19.5303 12.5303C19.3897 12.671 19.1989 12.75 19 12.75Z" fill="#000000"/>
            </svg>
        `;

        const wrapperDiv = document.createElement('div');
        wrapperDiv.className = 'product-carousel-wrapper';
        
        const productsHTML = products.map(product => {
            var discountRatio = 0;
            if (product.original_price > product.price) {
                discountRatio = Math.round(((product.original_price - product.price) / product.original_price) * 100)
            }
            
            const isFavorite = favorites.includes(product.id);
            
            return `
                <a href="${product.url}" class="product-card" target="_blank" rel="noopener noreferrer">
                    <div class="product-image-wrapper">
                        <div class="heart-icon ${isFavorite ? 'favorite' : ''}" data-product-id="${product.id}">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M21 8.99998C21 12.7539 15.7156 17.9757 12.5857 20.5327C12.2416 20.8137 11.7516 20.8225 11.399 20.5523C8.26723 18.1523 3 13.1225 3 8.99998C3 2.00001 12 2.00002 12 8C12 2.00001 21 1.99999 21 8.99998Z" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <img src="${product.img}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <h2><b>${product.brand} - </b>${product.name}</h2>
                        <div class="product-rating">
                            <div class="stars">★★★★★</div>
                            <span class="rating-count">(99)</span>
                        </div>
                        <div class="product-bottom">
                            <div class="price-container">
                                ${discountRatio > 0 
                                    ? `<div><span class="original-price">${product.original_price.toFixed(2)} TL</span><span class="discount-badge">%${discountRatio}</span></div>`
                                    : ''
                                }
                                <div class="price ${discountRatio > 0 ? 'has-discount' : ''}">
                                    ${product.price.toString().split('.')[0]}
                                    <span class="price-decimals">,${product.price.toFixed(2).split('.')[1]}</span>
                                    <span class="currency">TL</span>
                                </div>
                            </div>
                            <button class="add-to-cart" onclick="event.preventDefault()">
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 5V19M5 12H19" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                </a>
            `;
        }).join('');
        
        wrapperDiv.innerHTML = productsHTML;
        containerDiv.appendChild(wrapperDiv);

        mainDiv.appendChild(titleDiv);
        mainDiv.appendChild(containerDiv);
        mainDiv.appendChild(prevButton);
        mainDiv.appendChild(nextButton);

        // Carousel Navigation Logic
        let currentPosition = 0;
        const cardWidth = 275.5;
        const gap = 16;
        const itemWidth = cardWidth + gap;
        
        function getMaxPosition() {
            if (containerDiv.clientWidth < 600) {
                return products.length - 2;
            }
            return products.length - 4;
        }

        function updateCarouselPosition() {
            const slideAmount = currentPosition * itemWidth;
            wrapperDiv.style.transform = `translateX(${-slideAmount}px)`;
        }

        prevButton.addEventListener('click', () => {
            if (currentPosition > 0) {
                currentPosition--;
                updateCarouselPosition();
            }
        });

        nextButton.addEventListener('click', () => {
            const maxPos = getMaxPosition();
            if (currentPosition < maxPos) {
                currentPosition++;
                updateCarouselPosition();
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            const maxPos = getMaxPosition();
            if (currentPosition > maxPos) {
                currentPosition = maxPos;
            }
            updateCarouselPosition();
        });

        // Initial position update
        updateCarouselPosition();

        const targetElement = document.querySelector('eb-root cx-storefront main cx-page-layout  cx-page-slot.Section2A.has-components');
        targetElement.prepend(mainDiv);

        // Add event listener for favorite hearts
        containerDiv.addEventListener('click', (event) => {
            const heartIcon = event.target.closest('.heart-icon');
            if (heartIcon) {
                event.preventDefault();
                const productId = Number(heartIcon.dataset.productId);
                let favorites = JSON.parse(localStorage.getItem('favoriteProducts') || '[]');
                
                if (favorites.includes(productId)) {
                    // Remove from favorites
                    favorites = favorites.filter(id => id !== productId);
                    heartIcon.classList.remove('favorite');
                } else {
                    // Add to favorites
                    favorites.push(productId);
                    heartIcon.classList.add('favorite');
                }

                localStorage.setItem('favoriteProducts', JSON.stringify(favorites));
            }
        });
    };

    // Check if products are in local storage
    const cachedProducts = localStorage.getItem('carouselProducts');

    // Fetch products from local storage and build carousel
    if (cachedProducts) {
        console.log("Products loaded from cache...");
        buildProductCarousel(JSON.parse(cachedProducts));
        return;
    }

    // Fetch products from resource and build carousel
    console.log("Products loading from resource...");
    fetch('https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json')
        .then(response => response.json())
        .then(products => {
            console.log("Products saving to cache...");
            localStorage.setItem('carouselProducts', JSON.stringify(products));

            console.log("Products building for carousel...");
            buildProductCarousel(products);
        })
        .catch(error => {
            console.error('Error fetching products:', error);
        });
})();
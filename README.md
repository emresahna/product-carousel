# Product Carousel

Product carousel component that creates an interactive product showcase with navigation and favorites.

## Usage

1. Include the script in your HTML page:
```html
<script src="emir_emre_sahna.js"></script>
```

2. Ensure the target element exists in your DOM:
```html
<eb-root>
  <cx-storefront>
    <main>
      <cx-page-layout>
        <cx-page-slot class="Section2A has-components"></cx-page-slot>
      </cx-page-layout>
    </main>
  </cx-storefront>
</eb-root>
```

### Data Source

The carousel fetches data from:
```
https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json
```

## JSON Data Format

```json
[
    {
        "id": 1,
        "brand": "Apple",
        "name": "iPhone 15 Pro",
        "url": "https://example.com/product/1",
        "img": "https://example.com/images/iphone15.jpg",
        "price": 999.99,
        "original_price": 1199.99
    }
    // ...
]
```

## Local Storage

The component uses localStorage for:
- `carouselProducts`: Cached product data
- `favoriteProducts`: Array of favorite product IDs

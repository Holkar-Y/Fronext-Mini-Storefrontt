# API Notes – Fronext Mini Storefront

## 1. API Overview

**Base URL:**

`https://api.fronextgroup.com/api/v1`

The application uses the Fetch API to retrieve product data from the Fronext Group API.

The API returns a response envelope containing:

- `success`: Indicates whether the request was successful.
- `message`: Response message.
- `data`: Actual response data.

## 2. Endpoints Used

### A. Get Products

**Method:** GET

**Endpoint:**

`/products?page=1&limit=10`

Used to fetch products for the catalogue page.

The product list is available inside:

`data.list`

Product information includes fields such as:

- `_id`
- `name`
- `slug`
- `brand`
- `price`
- `primaryMedia`

### B. Search Products

**Method:** GET

**Endpoint:**

`/products/search?q=cooker&page=1&limit=10`

Used to search for products based on the search query.

The search response contains:

- `list`: Matching products.
- `pagination`: Pagination information.
- `aggregations`: Aggregated data.
- `meta`: Additional response metadata.

The application reads the matching products from `data.list`.

### C. Get Product Details

**Method:** GET

**Endpoint:**

`/products/slug/:slug`

Used to retrieve detailed information about a product using its slug.

The product detail response contains product information, including its gallery images.

## 3. Sample Response Structure

### Product Catalogue Response

```json
{
  "success": true,
  "message": "Success",
  "data": {
    "list": [
      {
        "_id": "product-id",
        "name": "Sample Product",
        "slug": "sample-product",
        "brand": "Sample Brand",
        "price": {
          "amount": 247500,
          "currency": "KZ"
        },
        "primaryMedia": {
          "mediaUrl": "product-image-url"
        }
      }
    ]
  },
  "requestId": "request-id"
}
```

## 4. Important API Observations

### A. Product Details Endpoint

During API exploration, requesting product details using:

`/products/:slug`

returned a 400 Bad Request response.

The correct endpoint is:

`/products/slug/:slug`

The application uses the correct endpoint to avoid this error.

### B. Empty Search Results

When a search query does not match any products, the API can return an empty product list.

The application handles this case by displaying an appropriate empty state instead of a blank page.

### C. Pagination

The product catalogue endpoint returns a product list but does not provide the same pagination metadata available in the search response.

The application uses the number of returned products to determine whether another page may be available.

### D. Different Product Image Fields

The catalogue and search responses use `primaryMedia` for product images, while the product detail response provides images through the `gallery` array.

The application handles these response structures separately.

## 5. Currency Handling

The API provides prices as integer amounts in minor currency units, with the currency label `KZ`.

For display, the application divides the amount by 100 and uses a centralized `formatCurrency` utility with `Intl.NumberFormat`.

This keeps currency formatting consistent throughout the application.

## 6. Error Handling

The API service checks the HTTP response status and the API's `success` field.

If a request fails, an error is thrown and handled by the respective page component.

The application displays loading, error, and empty states to provide feedback to users.

## 7. API Service Structure

API requests are centralized in:

`src/services/api.js`

The service contains:

- `getProducts()`
- `searchProducts()`
- `getProductBySlug()`

This separates API logic from UI components and makes the application easier to maintain.
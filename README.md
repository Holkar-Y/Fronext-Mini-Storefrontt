# Fronext Mini Storefront

A responsive product storefront built using React that allows users to browse products, search for products, and view individual product details using the Fronext Group API.

## Features

- **Product Catalogue:** Fetches and displays products from the API.
- **Product Search:** Search products by name using the search API.
- **Product Details:** View detailed information about an individual product.
- **Pagination:** Navigate through products page by page.
- **Loading and Error States:** Displays appropriate feedback while fetching data or when an error occurs.
- **Empty State:** Handles cases where no products are found.
- **Currency Formatting:** Converts minor currency units into a readable currency format.
- **Responsive Design:** Provides a layout suitable for different screen sizes.

## Tech Stack

- React
- JavaScript
- Vite
- Tailwind CSS
- React Router DOM
- Fetch API
- Vitest
- React Testing Library

## API

Base URL:

`https://api.fronextgroup.com/api/v1`

Endpoints used:

- `GET /products?page=&limit=`
- `GET /products/search?q=`
- `GET /products/slug/:slug`

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd fronext-mini-storefront
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Run tests

```bash
npm test
```

### 6. Create production build

```bash
npm run build
```

## Project Structure

```text
src/
├── components/
├── pages/
│   ├── Catalogue.jsx
│   ├── ProductDetails.jsx
│   └── Search.jsx
├── services/
│   └── api.js
├── utils/
│   └── formatCurrency.js
├── test/
│   └── setup.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Author

Yashasvi Holkar

Frontend Developer
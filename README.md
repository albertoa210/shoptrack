# ShopTrack

Small electronics shop tracker in JavaScript (prices in RWF) for working through products, customers, and orders.

## Setup & Structure

shoptrack/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   ├── basics.js
│   ├── helpers.js
│   ├── inventory.js
│   ├── customers.js
│   ├── orders.js
│   ├── models.js
│   └── app.js
└── README.md

## Script Load Order

`data.js` has to load first in `index.html` because it creates the global `products`, `customers`, and `orders` arrays that the other files use. Each file after that builds on earlier variables, helpers, or functions, so loading them out of order would cause missing-reference errors. Putting the `<script>` tags at the bottom of `<body>` also makes sure the HTML elements exist before `app.js` runs.
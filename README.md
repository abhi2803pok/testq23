# Swiggy Instamart - Frontend Application

A modern, fully functional e-commerce web application for quick delivery of essentials, built with vanilla HTML, CSS, and JavaScript.

## 🚀 Features

### Core Features
- **Product Catalog**: Browse 32+ products across 8 categories
- **Shopping Cart**: Add/remove products, adjust quantities, real-time updates
- **Product Filtering & Search**: Filter by category, price range, and search by name
- **Sorting Options**: Sort by name, price (low to high, high to low), and ratings
- **Product Details Page**: Detailed view with stock information and quantity selector
- **Checkout System**: Complete checkout flow with delivery address and payment method selection
- **Order Management**: View order history with status tracking
- **User Authentication**: Login and sign-up functionality
- **User Profile**: Save and manage user information
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Product Categories
- 🥛 Dairy Products
- 🥐 Bakery Items
- 🥬 Vegetables
- 🍎 Fruits
- 🍪 Snacks
- ☕ Beverages
- 🥩 Meat Products
- 🌶️ Spices

## 📁 Project Structure

```
frontend/
├── index.html       # Main HTML structure with all pages
├── styles.css       # Comprehensive CSS styling and responsive design
├── main.js         # Core JavaScript functionality
├── products.js     # Product data and local storage management
└── README.md       # This file
```

## 🏃 Getting Started

### Installation

1. **Clone or Extract the Project**
   ```bash
   cd frontend
   ```

2. **Open in Browser**
   - Simply open `index.html` in your web browser
   - No build tools or dependencies required!

### Quick Start

For a local development server with live reload:

**Using Python 3:**
```bash
python -m http.server 8000
```

**Using Node.js (http-server):**
```bash
npx http-server
```

**Using PHP:**
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 💻 Technology Stack

- **HTML5**: Semantic markup and page structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Pure JavaScript without any frameworks or dependencies

## 🎨 Design Features

### Color Scheme
- Primary Color: #FF5722 (Swiggy Orange)
- Secondary Colors: Gray shades for contrast
- Background: Light gray (#f5f5f5)

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px
- Small Mobile: < 480px

### Components
- Sticky Header with search and cart
- Category Navigation Bar
- Product Grid with Hover Effects
- Cart Summary Sidebar
- Toast Notifications
- Modal-like Page Navigation

## 🛒 Usage Guide

### Browsing Products
1. Click on category buttons to filter products
2. Use the search box to find specific items
3. Adjust max price filter to see products within budget
4. Sort by different criteria using the dropdown

### Shopping
1. Click "Add to Cart" on any product
2. View product details by clicking on the product card
3. Adjust quantity in product details page
4. Click cart icon to view your shopping cart

### Checkout
1. Review items in cart
2. Click "Proceed to Checkout"
3. Fill in delivery address
4. Select payment method
5. Click "Place Order"

### Account Management
1. Click on Account button (top right)
2. Login or Sign Up if not registered
3. View and edit profile information
4. Check order history

## 💾 Data Storage

All data is stored locally in your browser using **localStorage**:
- **cart**: Current shopping cart items
- **user**: Logged-in user information
- **orders**: Order history

No server is required - everything works offline!

## 📊 Sample Products

The application includes 32 pre-loaded products:

- **Dairy**: Milk, Yogurt, Cheese, Butter
- **Bakery**: Bread, Croissants, Cake, Cookies
- **Vegetables**: Tomato, Lettuce, Carrot, Cucumber
- **Fruits**: Apple, Banana, Orange, Strawberry
- **Snacks**: Chips, Popcorn, Nuts, Granola
- **Beverages**: Coffee, Tea, Juice, Energy Drinks
- **Meat**: Chicken, Fish, Mutton, Eggs
- **Spices**: Turmeric, Chili, Cumin, Coriander

## 🔧 Customization

### Adding New Products
Edit `products.js` and add to the `PRODUCTS` array:

```javascript
{
    id: 33,
    name: "Product Name",
    category: "category-name",
    price: 100,
    originalPrice: 150,
    icon: "🎯",
    rating: 4.5,
    reviews: 100,
    stock: 50,
    description: "Product description",
    discount: 33
}
```

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
background: linear-gradient(135deg, #FF5722 0%, #E64A19 100%);
```

### Adding New Categories
1. Add button in navbar section of `index.html`
2. Update category filtering in `main.js`

## 🐛 Browser Support

- Chrome/Edge: ✅ Full Support
- Firefox: ✅ Full Support
- Safari: ✅ Full Support
- IE 11: ⚠️ Partial Support (ES6 features)

## ⚡ Performance

- **Zero Dependencies**: No npm packages needed
- **Fast Load Time**: < 1 second on typical connection
- **Lightweight**: < 200KB total (HTML + CSS + JS)
- **Optimized Images**: Uses emoji for product icons (no image files)

## 📱 Mobile Features

- Touch-friendly buttons and inputs
- Responsive grid layout
- Optimized navigation for small screens
- Mobile-optimized checkout flow
- Sticky header for easy access

## 🎯 Future Enhancements

Potential features for future versions:
- Real backend API integration
- Payment gateway integration
- User reviews and ratings
- Wishlist functionality
- Order tracking with real-time updates
- Multiple language support
- Dark mode theme
- Push notifications
- Mobile app version

## 📝 Notes

- Data is stored only in browser's localStorage
- Clearing browser data will reset the cart and orders
- No real payment processing - for demo purposes only
- Order status doesn't change automatically - it's for UI demonstration

## 👨‍💻 Developer Notes

### Code Structure
- **HTML**: Semantic structure with multiple page divs
- **CSS**: Mobile-first responsive design with Flexbox/Grid
- **JavaScript**: Event-driven architecture with pure functions

### Key JavaScript Functions
- `renderProducts()`: Filters and displays products
- `addToCart()`: Manages cart operations
- `renderCart()`: Updates cart display
- `handleCheckout()`: Processes orders
- `showPage()`: Handles page navigation

### Local Storage Schema
```javascript
// Cart
[
  { id: 1, quantity: 2 },
  { id: 5, quantity: 1 }
]

// User
{
  id: "USER-123456",
  name: "John Doe",
  email: "john@example.com",
  phone: "1234567890",
  addresses: []
}

// Orders
[
  {
    id: "ORD-123456",
    items: [...],
    total: 500,
    status: "confirmed",
    createdAt: "2024-01-15T10:30:00Z"
  }
]
```

## 🤝 Contributing

Feel free to fork, modify, and use this project for your needs!

## 📄 License

This project is open source and available for educational and commercial use.

## 📧 Contact & Support

For questions or suggestions, please feel free to reach out.

---

**Happy Shopping! 🛍️**

Developed with ❤️ using vanilla HTML, CSS, and JavaScript.

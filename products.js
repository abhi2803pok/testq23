const PRODUCTS = [
    // Dairy Products
    {
        id: 1,
        name: "Fresh Milk",
        category: "dairy",
        price: 60,
        originalPrice: 75,
        icon: "🥛",
        rating: 4.5,
        reviews: 324,
        stock: 50,
        description: "Pure, fresh pasteurized milk. Great for your morning cereal and smoothies.",
        discount: 20
    },
    {
        id: 2,
        name: "Yogurt",
        category: "dairy",
        price: 40,
        originalPrice: 50,
        icon: "🥄",
        rating: 4.3,
        reviews: 215,
        stock: 40,
        description: "Creamy yogurt loaded with probiotics and calcium.",
        discount: 20
    },
    {
        id: 3,
        name: "Cheese Slice",
        category: "dairy",
        price: 150,
        originalPrice: 180,
        icon: "🧀",
        rating: 4.6,
        reviews: 186,
        stock: 25,
        description: "Processed cheese slices perfect for sandwiches and burgers.",
        discount: 17
    },
    {
        id: 4,
        name: "Butter",
        category: "dairy",
        price: 280,
        originalPrice: 350,
        icon: "🧈",
        rating: 4.4,
        reviews: 412,
        stock: 30,
        description: "Pure butter made from fresh cream. Great for cooking and baking.",
        discount: 20
    },

    // Bakery Products
    {
        id: 5,
        name: "Bread",
        category: "bakery",
        price: 50,
        originalPrice: 60,
        icon: "🥐",
        rating: 4.2,
        reviews: 298,
        stock: 60,
        description: "Freshly baked bread with a soft crust.",
        discount: 17
    },
    {
        id: 6,
        name: "Croissant",
        category: "bakery",
        price: 80,
        originalPrice: 100,
        icon: "🥐",
        rating: 4.4,
        reviews: 156,
        stock: 35,
        description: "Butter croissant with crispy layers.",
        discount: 20
    },
    {
        id: 7,
        name: "Cake",
        category: "bakery",
        price: 200,
        originalPrice: 250,
        icon: "🎂",
        rating: 4.5,
        reviews: 342,
        stock: 20,
        description: "Delicious chocolate cake.",
        discount: 20
    },
    {
        id: 8,
        name: "Cookies",
        category: "bakery",
        price: 120,
        originalPrice: 150,
        icon: "🍪",
        rating: 4.3,
        reviews: 278,
        stock: 45,
        description: "Crispy chocolate chip cookies.",
        discount: 20
    },

    // Vegetables
    {
        id: 9,
        name: "Tomato",
        category: "vegetables",
        price: 30,
        originalPrice: 40,
        icon: "🍅",
        rating: 4.1,
        reviews: 487,
        stock: 100,
        description: "Fresh red tomatoes. Perfect for salads and curries.",
        discount: 25
    },
    {
        id: 10,
        name: "Lettuce",
        category: "vegetables",
        price: 25,
        originalPrice: 35,
        icon: "🥬",
        rating: 4.0,
        reviews: 234,
        stock: 60,
        description: "Fresh green lettuce for salads.",
        discount: 29
    },
    {
        id: 11,
        name: "Carrot",
        category: "vegetables",
        price: 35,
        originalPrice: 50,
        icon: "🥕",
        rating: 4.2,
        reviews: 412,
        stock: 80,
        description: "Fresh orange carrots. Good for health.",
        discount: 30
    },
    {
        id: 12,
        name: "Cucumber",
        category: "vegetables",
        price: 20,
        originalPrice: 30,
        icon: "🥒",
        rating: 3.9,
        reviews: 198,
        stock: 70,
        description: "Fresh cucumber for salads.",
        discount: 33
    },

    // Fruits
    {
        id: 13,
        name: "Apple",
        category: "fruits",
        price: 80,
        originalPrice: 100,
        icon: "🍎",
        rating: 4.4,
        reviews: 567,
        stock: 50,
        description: "Fresh red apples. Rich in vitamin C.",
        discount: 20
    },
    {
        id: 14,
        name: "Banana",
        category: "fruits",
        price: 40,
        originalPrice: 60,
        icon: "🍌",
        rating: 4.2,
        reviews: 432,
        stock: 100,
        description: "Yellow bananas. Great source of potassium.",
        discount: 33
    },
    {
        id: 15,
        name: "Orange",
        category: "fruits",
        price: 60,
        originalPrice: 80,
        icon: "🍊",
        rating: 4.3,
        reviews: 289,
        stock: 45,
        description: "Juicy oranges. Full of vitamin C.",
        discount: 25
    },
    {
        id: 16,
        name: "Strawberry",
        category: "fruits",
        price: 150,
        originalPrice: 200,
        icon: "🍓",
        rating: 4.5,
        reviews: 198,
        stock: 30,
        description: "Fresh red strawberries. Perfect for desserts.",
        discount: 25
    },

    // Snacks
    {
        id: 17,
        name: "Chips",
        category: "snacks",
        price: 30,
        originalPrice: 40,
        icon: "🍟",
        rating: 4.0,
        reviews: 634,
        stock: 200,
        description: "Crispy potato chips with salt flavor.",
        discount: 25
    },
    {
        id: 18,
        name: "Popcorn",
        category: "snacks",
        price: 25,
        originalPrice: 35,
        icon: "🍿",
        rating: 4.1,
        reviews: 321,
        stock: 150,
        description: "Buttery popcorn perfect for movies.",
        discount: 29
    },
    {
        id: 19,
        name: "Nuts Mix",
        category: "snacks",
        price: 180,
        originalPrice: 250,
        icon: "🥜",
        rating: 4.4,
        reviews: 287,
        stock: 60,
        description: "Mixed nuts - almonds, cashews, walnuts.",
        discount: 28
    },
    {
        id: 20,
        name: "Granola Bar",
        category: "snacks",
        price: 50,
        originalPrice: 70,
        icon: "🍫",
        rating: 4.2,
        reviews: 234,
        stock: 100,
        description: "Healthy granola bar with honey.",
        discount: 29
    },

    // Beverages
    {
        id: 21,
        name: "Coffee",
        category: "beverages",
        price: 200,
        originalPrice: 280,
        icon: "☕",
        rating: 4.3,
        reviews: 412,
        stock: 40,
        description: "Premium ground coffee. Perfect for morning.",
        discount: 29
    },
    {
        id: 22,
        name: "Tea",
        category: "beverages",
        price: 120,
        originalPrice: 160,
        icon: "🫖",
        rating: 4.1,
        reviews: 298,
        stock: 50,
        description: "Loose leaf tea with natural flavors.",
        discount: 25
    },
    {
        id: 23,
        name: "Juice",
        category: "beverages",
        price: 100,
        originalPrice: 150,
        icon: "🧃",
        rating: 4.0,
        reviews: 234,
        stock: 60,
        description: "Fresh orange juice.",
        discount: 33
    },
    {
        id: 24,
        name: "Energy Drink",
        category: "beverages",
        price: 80,
        originalPrice: 120,
        icon: "⚡",
        rating: 3.8,
        reviews: 178,
        stock: 70,
        description: "Refreshing energy drink.",
        discount: 33
    },

    // Meat Products
    {
        id: 25,
        name: "Chicken Breast",
        category: "meat",
        price: 250,
        originalPrice: 350,
        icon: "🍗",
        rating: 4.4,
        reviews: 456,
        stock: 35,
        description: "Fresh chicken breast. Great for cooking.",
        discount: 29
    },
    {
        id: 26,
        name: "Fish",
        category: "meat",
        price: 300,
        originalPrice: 400,
        icon: "🐟",
        rating: 4.3,
        reviews: 234,
        stock: 25,
        description: "Fresh fish fillets.",
        discount: 25
    },
    {
        id: 27,
        name: "Mutton",
        category: "meat",
        price: 400,
        originalPrice: 550,
        icon: "🥩",
        rating: 4.2,
        reviews: 189,
        stock: 20,
        description: "Fresh mutton cut.",
        discount: 27
    },
    {
        id: 28,
        name: "Eggs",
        category: "meat",
        price: 60,
        originalPrice: 80,
        icon: "🥚",
        rating: 4.5,
        reviews: 678,
        stock: 100,
        description: "Pack of 12 fresh eggs.",
        discount: 25
    },

    // Spices
    {
        id: 29,
        name: "Turmeric Powder",
        category: "spices",
        price: 80,
        originalPrice: 120,
        icon: "🌶️",
        rating: 4.3,
        reviews: 234,
        stock: 50,
        description: "Pure turmeric powder.",
        discount: 33
    },
    {
        id: 30,
        name: "Chili Powder",
        category: "spices",
        price: 100,
        originalPrice: 150,
        icon: "🌶️",
        rating: 4.2,
        reviews: 187,
        stock: 40,
        description: "Hot chili powder.",
        discount: 33
    },
    {
        id: 31,
        name: "Cumin Seeds",
        category: "spices",
        price: 120,
        originalPrice: 180,
        icon: "🌾",
        rating: 4.1,
        reviews: 145,
        stock: 35,
        description: "Premium cumin seeds.",
        discount: 33
    },
    {
        id: 32,
        name: "Coriander",
        category: "spices",
        price: 90,
        originalPrice: 130,
        icon: "🌿",
        rating: 4.2,
        reviews: 156,
        stock: 45,
        description: "Ground coriander.",
        discount: 31
    }
];

// Cart storage
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let user = JSON.parse(localStorage.getItem('user')) || null;
let orders = JSON.parse(localStorage.getItem('orders')) || [];

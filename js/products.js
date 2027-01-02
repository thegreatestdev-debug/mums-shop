const products = [
    { name: "Bottle of Water", price: 3, image: "water/bottle-water.jpg", category: "Everyday items" },
    { name: "Sachet of Water", price: 1, image: "water/sachet-water.jpg", category: "Everyday items" },
    { name: "Happy Face Biscuit", price: 1, image: "Biscuit/happyface.jpg", category: "Everyday items" },
];

const categoryProducts = [
    { name: "Salt", price: 5, image: "product-images/salt.jpg", category: "Cooking ingredients" },
    { name: "Palm oil", price: 15, image: "product-images/palm_oil.jpg", category: "Cooking ingredients" },
    { name: "Salisa Tomato Paste", price: 10, image: "product-images/salisa_tomato_paste.jpg", category: "Cooking ingredients" },
    { name: "Cindy Sardine", price: 10, image: "product-images/cindy_sardine.jpg", category: "Cooking ingredients" },
    { name: "H&H Evaporated Milk", price: 10, image: "product-images/hh_evaporated_milk.jpg", category: "Cooking ingredients" },
    { name: "Loki Mackerel", price: 10, image: "product-images/loki_mackerel.jpg", category: "Cooking ingredients" },
    { name: "Cowbell Coffee", price: 5, image: "product-images/cowbell_coffee.jpg", category: "Cooking ingredients" },
    { name: "Alife Rose Soap", price: 5, image: "product-images/alife_rose_soap.jpg", category: "Bathing items" },
    { name: "Juliet Aloe Vera Soap", price: 10, image: "product-images/juliet_aloe_vera_soap.jpg", category: "Bathing items" },
    { name: "Juliet Cocoa Butter Soap", price: 10, image: "product-images/juliet_cocoa_butter_soap.jpg", category: "Bathing items" },
    { name: "Juliet Lemon Soap", price: 10, image: "product-images/juliet_lemon_soap.jpg", category: "Bathing items" },
    { name: "Geisha Black Soap", price: 10, image: "product-images/geisha_black_soap.jpg", category: "Bathing items" },
    { name: "Praise Toilet Roll", price: 3, image: "product-images/praise_toilet_roll.jpg", category: "Bathing items" },
    { name: "Pepsodent Toothpaste", price: 10, image: "product-images/pepsodent_toothpaste.jpg", category: "Bathing items" },
    { name: "Camel Antiseptic", price: 20, image: "product-images/camel_antiseptic.jpg", category: "Bathing items" },
    { name: "Yazz Toothbrush", price: 5, image: "product-images/yazz_toothbrush.jpg", category: "Bathing items" },
    { name: "Sure Men Spray", price: 40, image: "product-images/sure_men_spray.jpg", category: "Cosmetics" },
    { name: "Chairman Perfume", price: 20, image: "product-images/chairman_perfume.jpg", category: "Cosmetics" },
];

const cartProducts = [...products, ...categoryProducts];
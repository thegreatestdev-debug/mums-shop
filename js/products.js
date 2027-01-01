const products = [
    { name: "Bottle of Water", price: 3, image: "water/bottle-water.jpg" },
    { name: "Sachet of Water", price: 1, image: "water/sachet-water.jpg" },
    { name: "Happy Face Biscuit", price: 1, image: "Biscuit/happyface.jpg" },
];

const categoryProducts = [
    { name: "Salt", price: 10, image: "product-images/salt.jpg" },
    { name: "Palm oil", price: 15, image: "product-images/palm_oil.jpg" },
    { name: "Salisa Tomato Paste", price: 10, image: "product-images/salisa_tomato_paste.jpg" },
    { name: "Cindy Sardine", price: 10, image: "product-images/cindy_sardine.jpg" },
    { name: "H&H Evaporated Milk", price: 10, image: "product-images/hh_evaporated_milk.jpg" },
    { name: "Loki Mackerel", price: 10, image: "product-images/loki_mackerel.jpg" },
    { name: "Cowbell Coffee", price: 5, image: "product-images/cowbell_coffee.jpg" },
    { name: "Alife Rose Soap", price: 5, image: "product-images/alife_rose_soap.jpg" },
    { name: "Juliet Aloe Vera Soap", price: 10, image: "product-images/juliet_aloe_vera_soap.jpg" },
    { name: "Juliet Cocoa Butter Soap", price: 10, image: "product-images/juliet_cocoa_butter_soap.jpg" },
    { name: "Juliet Lemon Soap", price: 10, image: "product-images/juliet_lemon_soap.jpg" },
    { name: "Geisha Black Soap", price: 10, image: "product-images/geisha_black_soap.jpg" },
    { name: "Praise Toilet Roll", price: 3, image: "product-images/praise_toilet_roll.jpg" },
    { name: "Pepsodent Toothpaste", price: 10, image: "product-images/pepsodent_toothpaste.jpg" },
    { name: "Camel Antiseptic", price: 20, image: "product-images/camel_antiseptic.jpg" },
    { name: "Yazz Toothbrush", price: 5, image: "product-images/yazz_toothbrush.jpg" },
    { name: "Sure Men Spray", price: 40, image: "product-images/sure_men_spray.jpg" },
    { name: "Chairman Perfume", price: 20, image: "product-images/chairman_perfume.jpg" },
];

const cartProducts = [...products, ...categoryProducts];
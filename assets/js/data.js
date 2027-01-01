/* Central Business & Menu Configuration — Edit this file to update details, hours, prices, or items */
window.CAFE_DATA = {
  business: {
    name: 'Smart Café & Bakery',
    shortName: 'Smart Café',
    tagline: 'Slow-fermented sourdough, laminated butter pastries, and locally roasted coffee.',
    address: '214 Maple Grove Ave, Suite B, Portland, OR 97209',
    addressShort: '214 Maple Grove Ave, Portland',
    phone: '+1 (503) 555-0194',
    phoneHref: 'tel:+15035550194',
    whatsappNumber: '15035550194',
    email: 'hello@smartcafebakery.example',
    instagram: '@smartcafebakery',
    currency: '$',
    taxRate: 0.08,
    mapQuery: '214 Maple Grove Ave, Portland, OR 97209',
    // Opening hours indexed 0 (Sunday) through 6 (Saturday), 24h decimal
    hours: [
      { day: 'Sunday', short: 'Sun', open: 8, close: 16, label: '8:00 AM – 4:00 PM' },
      { day: 'Monday', short: 'Mon', open: 7, close: 17, label: '7:00 AM – 5:00 PM' },
      { day: 'Tuesday', short: 'Tue', open: 7, close: 17, label: '7:00 AM – 5:00 PM' },
      { day: 'Wednesday', short: 'Wed', open: 7, close: 17, label: '7:00 AM – 5:00 PM' },
      { day: 'Thursday', short: 'Thu', open: 7, close: 18, label: '7:00 AM – 6:00 PM' },
      { day: 'Friday', short: 'Fri', open: 7, close: 18, label: '7:00 AM – 6:00 PM' },
      { day: 'Saturday', short: 'Sat', open: 7.5, close: 17.5, label: '7:30 AM – 5:30 PM' }
    ]
  },

  categories: [
    { id: 'all', label: 'All Items' },
    { id: 'coffee', label: 'Coffee & Espresso' },
    { id: 'pastries', label: 'Pastries & Viennoiserie' },
    { id: 'breads', label: 'Artisan Breads' },
    { id: 'cakes', label: 'Cakes & Tarts' },
    { id: 'brunch', label: 'Breakfast & Sandwiches' },
    { id: 'cold', label: 'Matcha & Cold Drinks' }
  ],

  dietaryFilters: [
    { id: 'all', label: 'All Dietary' },
    { id: 'Popular', label: 'Popular' },
    { id: 'Vegan', label: 'Vegan' },
    { id: 'Gluten-Free', label: 'Gluten-Free' },
    { id: 'Nut-Free', label: 'Nut-Free' }
  ],

  menu: [
    // Coffee & Espresso
    {
      id: 'house-latte',
      category: 'coffee',
      name: 'Signature Velvet Latte',
      price: 5.25,
      description: 'Double shot of our house caramel-cocoa espresso folded into silky micro-foamed milk.',
      image: 'assets/images/coffee-table.webp',
      alt: 'Hands toasting velvety latte art cups and cold coffee over a warm oak table',
      tags: ['Popular', 'Gluten-Free', 'Nut-Free'],
      featured: true
    },
    {
      id: 'oat-flat-white',
      category: 'coffee',
      name: 'Oat Milk Flat White',
      price: 5.50,
      description: 'Ristretto-forward espresso paired with creamy barista oat milk for a smooth roasted finish.',
      image: 'assets/images/latte-art.webp',
      alt: 'Freshly ground espresso, roasted beans, and silky tulip latte art in portafilters',
      tags: ['Vegan', 'Gluten-Free', 'Nut-Free'],
      featured: false
    },
    {
      id: 'honey-cardamom-cortado',
      category: 'coffee',
      name: 'Honey Cardamom Cortado',
      price: 4.95,
      description: 'Equal parts bold espresso and warm milk gently spiced with wildflower honey and green cardamom.',
      image: 'assets/images/latte-art.webp',
      alt: 'Warm spiced honey cardamom cortado',
      tags: ['Popular', 'Gluten-Free', 'Nut-Free'],
      featured: false
    },
    {
      id: 'pour-over',
      category: 'coffee',
      name: 'Single-Origin Pour Over',
      price: 4.75,
      description: 'Hand-brewed seasonal Ethiopian or Colombian roast highlighting stone fruit and citrus aromatics.',
      image: 'assets/images/coffee-table.webp',
      alt: 'Hand-poured single-origin filter coffee',
      tags: ['Vegan', 'Gluten-Free', 'Nut-Free'],
      featured: false
    },

    // Pastries & Viennoiserie
    {
      id: 'butter-croissant',
      category: 'pastries',
      name: 'Classic Butter Croissant',
      price: 4.50,
      description: 'Three-day fermented pastry laminated with cultured European-style butter for shattering flaky layers.',
      image: 'assets/images/croissants.webp',
      alt: 'Freshly baked golden butter croissants on parchment tray',
      tags: ['Popular', 'Nut-Free'],
      featured: true
    },
    {
      id: 'pain-au-chocolat',
      category: 'pastries',
      name: 'Pain au Chocolat',
      price: 5.00,
      description: 'Crisp golden croissant dough wrapped around two batons of 70% dark single-estate chocolate.',
      image: 'assets/images/croissants.webp',
      alt: 'Golden laminated pain au chocolat pastries',
      tags: ['Popular', 'Nut-Free'],
      featured: false
    },
    {
      id: 'almond-morning-bun',
      category: 'pastries',
      name: 'Morning Cardamom Bun',
      price: 4.75,
      description: 'Swirled brioche dough brushed with orange zest, crushed cardamom, and pearl sugar.',
      image: 'assets/images/bakery-display.webp',
      alt: 'Artisan bakery counter stacked with fresh sourdough boules and golden baguettes',
      tags: ['Nut-Free'],
      featured: false
    },

    // Artisan Breads
    {
      id: 'country-sourdough',
      category: 'breads',
      name: 'Country Hearth Sourdough',
      price: 8.50,
      description: 'Naturally leavened 36-hour boule milled with organic wheat and dark rye. Crisp blistered crust.',
      image: 'assets/images/sourdough.webp',
      alt: 'Crusty country sourdough boule dusted with flour',
      tags: ['Popular', 'Vegan', 'Nut-Free'],
      featured: true
    },
    {
      id: 'seeded-levain',
      category: 'breads',
      name: 'Toasted Seed Levain',
      price: 9.25,
      description: 'Our signature sourdough studded with roasted flax, pumpkin, sesame, and sunflower seeds.',
      image: 'assets/images/milk-loaf.webp',
      alt: 'Artisan seeded bread loaf fresh from the deck oven',
      tags: ['Vegan', 'Nut-Free'],
      featured: false
    },
    {
      id: 'olive-rosemary-boule',
      category: 'breads',
      name: 'Rosemary Olive Boule',
      price: 9.00,
      description: 'Fragrant garden rosemary and briny Castelvetrano olives folded gently into open-crumb dough.',
      image: 'assets/images/hero-bakery.webp',
      alt: 'Freshly baked artisan sourdough loaves',
      tags: ['Vegan', 'Nut-Free'],
      featured: false
    },

    // Cakes & Tarts
    {
      id: 'berry-mascarpone-cup',
      category: 'cakes',
      name: 'Strawberry Panna Cotta Cup',
      price: 6.75,
      description: 'Silky vanilla bean cream set in glass jars and topped with macerated orchard strawberries.',
      image: 'assets/images/berry-dessert.webp',
      alt: 'Glass jars of vanilla cream panna cotta topped with fresh chopped strawberries',
      tags: ['Popular', 'Gluten-Free'],
      featured: true
    },
    {
      id: 'dark-chocolate-torte',
      category: 'cakes',
      name: 'Flourless Chocolate Torte',
      price: 6.50,
      description: 'Rich bittersweet cocoa ganache cake finished with flaky sea salt and lightly whipped cream.',
      image: 'assets/images/chocolate-cake.webp',
      alt: 'Rich dark chocolate layer cake slice',
      tags: ['Gluten-Free', 'Nut-Free'],
      featured: false
    },

    // Breakfast & Sandwiches
    {
      id: 'avo-sourdough-toast',
      category: 'brunch',
      name: 'Avocado & Egg Sourdough',
      price: 12.50,
      description: 'Thick toasted hearth sourdough, lemon-smashed avocado, soft egg, herbs, and chili crunch.',
      image: 'assets/images/avocado-toast.webp',
      alt: 'Toasted sourdough topped with avocado, egg, and fresh herbs',
      tags: ['Popular', 'Nut-Free'],
      featured: true
    },
    {
      id: 'roasted-veg-tartine',
      category: 'brunch',
      name: 'Garden Herb Tartine',
      price: 11.50,
      description: 'Whipped plant-based ricotta, seasonal roasted tomatoes, microgreens, and aged balsamic drizzle.',
      image: 'assets/images/avocado-toast.webp',
      alt: 'Open-faced sourdough tartine with garden greens',
      tags: ['Vegan', 'Nut-Free'],
      featured: false
    },

    // Cold Drinks & Teas
    {
      id: 'iced-matcha',
      category: 'cold',
      name: 'Ceremonial Matcha Latte',
      price: 5.75,
      description: 'Vibrant stone-ground Uji matcha whisked with silky steamed oat milk and delicate foam art.',
      image: 'assets/images/iced-matcha.webp',
      alt: 'Vibrant green matcha latte with rosetta foam art in a white ceramic cup',
      tags: ['Popular', 'Vegan', 'Gluten-Free', 'Nut-Free'],
      featured: true
    },
    {
      id: 'cold-brew',
      category: 'cold',
      name: 'Iced Cream Cold Brew',
      price: 4.95,
      description: '18-hour slow-steeped craft cold brew poured over crystal ice and swirled with sweet cream or oat milk.',
      image: 'assets/images/cold-brew.webp',
      alt: 'Swirling iced cream cold brew coffee over clear ice in a glass',
      tags: ['Vegan', 'Gluten-Free', 'Nut-Free'],
      featured: false
    }
  ],

  reviews: [
    {
      quote: 'The country sourdough stays crackly on the outside and tender for days. Easily the warmest morning stop in the neighborhood.',
      author: 'Hannah L.',
      role: 'Regular since 2023'
    },
    {
      quote: 'Best butter croissants outside of Paris—and their cardamom cortado actually tastes like real freshly ground spice.',
      author: 'David M.',
      role: 'Local Architect'
    },
    {
      quote: 'We ordered two breakfast pastry boxes and a custom berry cake for our team offsite. Every single piece vanished in ten minutes.',
      author: 'Priya S.',
      role: 'Studio Director'
    }
  ],

  gallery: [
    { src: 'assets/images/cafe-interior.webp', alt: 'Sunlit oak counter and seating inside Smart Café & Bakery', caption: 'Our morning café dining room & oak espresso bar.' },
    { src: 'assets/images/croissants.webp', alt: 'Tray of warm flaky butter croissants', caption: 'Fresh batch of laminated butter croissants at 7:00 AM.' },
    { src: 'assets/images/sourdough.webp', alt: 'Scored country sourdough loaves dusted with flour', caption: '36-hour naturally leavened country sourdough boules.' },
    { src: 'assets/images/latte-art.webp', alt: 'Barista latte art poured into stoneware cup', caption: 'Silky micro-foam over our house single-origin espresso.' },
    { src: 'assets/images/berry-dessert.webp', alt: 'Glass jars of strawberry vanilla panna cotta', caption: 'Small-batch strawberry vanilla cream cups made each morning.' },
    { src: 'assets/images/avocado-toast.webp', alt: 'Avocado toast breakfast on thick sourdough', caption: 'Hearty breakfast tartines served until 2:00 PM daily.' }
  ]
};

// Brijwasi Sweets - Shared Data Database
window.BrijwasiData = {
  categories: [
    {
      id: "sweets",
      name: "Sweets",
      description: "Traditional Indian mithai — peda, barfi, halwa, ladoo and more. Mathura's finest, prepared with pure ghee.",
      image: "assets/cat_sweets.png"
    },
    {
      id: "chocolates",
      name: "Chocolates",
      description: "Handcrafted chocolates and Brijwasi Delice premium chocolate range for the modern palette.",
      image: "assets/cat_chocolates.png"
    },
    {
      id: "namkeens",
      name: "Namkeens",
      description: "Crispy, spicy, authentic Indian snacks and savouries made with traditional recipes.",
      image: "assets/cat_namkeens.png"
    },
    {
      id: "bakery",
      name: "Bakery",
      description: "Sweet cookies, almond biscuits, and oven-fresh baked delights for anytime indulgence.",
      image: "assets/cat_bakery.png"
    },
    {
      id: "hampers",
      name: "Gift Hampers",
      description: "Special curated gift packs combining the best of sweets, chocolates, and snacks — perfect for festivals.",
      image: "assets/cat_hampers.png"
    }
  ],
  
  products: [
    // Sweets
    {
      id: "mathura-peda",
      category: "sweets",
      name: "Special Mathura Peda",
      description: "The pride of Mathura! Handcrafted caramelized milk fudge made from pure condensed milk, sugar, and cardamoms. It carries the signature golden-brown hue and authentic aroma of Lord Krishna's holy land.",
      longDescription: "Our Special Mathura Peda is cooked following a centuries-old secret recipe originating from the temple city. The milk is slow-simmered in large iron woks until it caramelizes, creating a rich texture and roasted flavor. Hand-shaped and dusted with cardamom powder, this is an offering fit for the gods.",
      image: "assets/cat_sweets.png",
      rating: 4.9,
      reviewsCount: 184,
      bestseller: true,
      new: false,
      variants: [
        { weight: "250g", price: 200 },
        { weight: "500g", price: 380 },
        { weight: "1kg", price: 720 }
      ],
      ingredients: "Condensed Milk (Khoya), Sugar, Pure Desi Ghee, Cardamom Powder",
      shelfLife: "15 Days"
    },
    {
      id: "kaju-katli",
      category: "sweets",
      name: "Royal Kaju Katli",
      description: "Delicate diamond-shaped cashew fudge cooked to perfection and embellished with pure silver leaf (varqk). Soft, melt-in-your-mouth luxury.",
      longDescription: "Brijwasi Kaju Katli is prepared with the finest quality Cashews sourced from South India. Cleaned, ground into a fine paste, and cooked in a light syrup, it is spread out and decorated with pure silver leaf. A timeless favorite for celebrations.",
      image: "assets/cat_sweets.png",
      rating: 4.8,
      reviewsCount: 210,
      bestseller: true,
      new: false,
      variants: [
        { weight: "250g", price: 250 },
        { weight: "500g", price: 480 },
        { weight: "1kg", price: 900 }
      ],
      ingredients: "Premium Cashew Nuts, Sugar, Silver Leaf (Vark)",
      shelfLife: "20 Days"
    },
    {
      id: "motichoor-ladoo",
      category: "sweets",
      name: "Desi Ghee Motichoor Ladoo",
      description: "Soft, golden spheres made from tiny gram flour droplets (boondi) fried in pure desi ghee, sweetened with saffron syrup, and studded with melon seeds.",
      longDescription: "Every bite of our Motichoor Ladoo releases a burst of pure desi ghee and saffron-infused sugar syrup. The tiny boondis are carefully fried, combined, and hand-rolled by master artisans. Perfect for religious offerings and festive distribution.",
      image: "assets/cat_sweets.png",
      rating: 4.7,
      reviewsCount: 95,
      bestseller: false,
      new: true,
      variants: [
        { weight: "500g", price: 300 },
        { weight: "1kg", price: 580 }
      ],
      ingredients: "Gram Flour (Besan), Pure Desi Ghee, Sugar, Melon Seeds, Saffron, Cardamom",
      shelfLife: "7 Days"
    },
    {
      id: "kesaria-petha",
      category: "sweets",
      name: "Kesaria Angoori Petha",
      description: "Juicy, saffron-infused ash gourd grape-shaped sweet dumplings. Sourced directly and cooked to a glistening translucent finish.",
      longDescription: "Brijwasi Kesaria Angoori Petha is a specialty made from selected white pumpkins (ash gourd). They are peeled, pierced, boiled, and steeped in aromatic saffron syrup, yielding a sweet, juicy interior that bursts with flavor.",
      image: "assets/cat_sweets.png",
      rating: 4.6,
      reviewsCount: 72,
      bestseller: false,
      new: false,
      variants: [
        { weight: "500g", price: 180 },
        { weight: "1kg", price: 340 }
      ],
      ingredients: "Ash Gourd (Pumpkin), Sugar, Saffron Extract, Rose Water",
      shelfLife: "10 Days"
    },

    // Chocolates
    {
      id: "brijwasi-delice-luxury",
      category: "chocolates",
      name: "Brijwasi Delice Luxury Truffles",
      description: "An assortment of premium handcrafted chocolate truffles in dark, milk, and white chocolate, infused with nuts, berries, and caramel.",
      longDescription: "Brijwasi Delice represents the pinnacle of chocolate craftsmanship. Using imported single-origin cocoa, our chocolatiers handcraft each truffle. This luxury assortment box features dark sea salt caramel, hazelnut praline, and classic milk ganache.",
      image: "assets/cat_chocolates.png",
      rating: 4.9,
      reviewsCount: 112,
      bestseller: true,
      new: false,
      variants: [
        { weight: "12 Pieces", price: 499 },
        { weight: "24 Pieces", price: 899 }
      ],
      ingredients: "Cocoa Butter, Cocoa Mass, Whole Milk Powder, Sugar, Hazelnuts, Sea Salt, Berries, Soy Lecithin",
      shelfLife: "60 Days"
    },
    {
      id: "almond-rocks",
      category: "chocolates",
      name: "Handcrafted Chocolate Almond Rocks",
      description: "Crunchy, oven-roasted California almonds clustered and enveloped in rich, velvety dark chocolate. A satisfying crunch in every bite.",
      longDescription: "Our Almond Rocks combine the rich bitterness of 60% dark chocolate with the nutty warmth of slow-roasted almonds. Sized perfectly for an evening treat or a gourmet token of appreciation.",
      image: "assets/cat_chocolates.png",
      rating: 4.8,
      reviewsCount: 64,
      bestseller: false,
      new: true,
      variants: [
        { weight: "200g", price: 350 }
      ],
      ingredients: "Roasted Almonds, Cocoa Solids, Sugar, Cocoa Butter, Emulsifier (INS 322)",
      shelfLife: "90 Days"
    },
    {
      id: "fruit-nut-slab",
      category: "chocolates",
      name: "Classic Fruit & Nut Chocolate Slab",
      description: "Fine, velvety milk chocolate slab packed to the brim with raisins, cashews, and premium almonds. Classic flavor done with premium ingredients.",
      longDescription: "A massive, thick slab of creamy milk chocolate featuring a generous scattering of plump raisins, crispy cashews, and golden almonds. Perfect for sharing or indulgent self-gifting.",
      image: "assets/cat_chocolates.png",
      rating: 4.5,
      reviewsCount: 41,
      bestseller: false,
      new: false,
      variants: [
        { weight: "100g", price: 150 }
      ],
      ingredients: "Milk Chocolate, Sugar, Cashews, Raisins, Almonds, Cocoa Butter, Milk Powder",
      shelfLife: "90 Days"
    },

    // Namkeens
    {
      id: "mathura-tikha-gathia",
      category: "namkeens",
      name: "Mathura Tikha Gathia",
      description: "Crispy, spicy, fried chickpea flour noodle sticks flavored with fresh black pepper, carom seeds, and secret red spices.",
      longDescription: "Prepared using traditional processes, Mathura Tikha Gathia is the ultimate tea-time companion. Made from high-protein gram flour (besan), spiced with coarsely crushed peppercorns, and deep-fried in quality vegetable oil, it remains crunchy and flavor-packed for weeks.",
      image: "assets/cat_namkeens.png",
      rating: 4.8,
      reviewsCount: 142,
      bestseller: true,
      new: false,
      variants: [
        { weight: "200g", price: 90 },
        { weight: "400g", price: 170 }
      ],
      ingredients: "Gram Flour, Edible Vegetable Oil, Black Pepper, Carom Seeds (Ajwain), Salt, Spices",
      shelfLife: "60 Days"
    },
    {
      id: "premium-shahi-mix",
      category: "namkeens",
      name: "Premium Shahi Mixture",
      description: "A royal sweet and spicy combination of lentils, corn flakes, potato sticks, raisins, cashews, and almonds, tossed in a subtle blend of spices.",
      longDescription: "Our Shahi Mixture offers a rich flavor profile. Crispy savory elements are balanced by sweet raisins and buttery cashews, spiced with mango powder, black salt, and chili. A staple snack for festive entertaining.",
      image: "assets/cat_namkeens.png",
      rating: 4.7,
      reviewsCount: 99,
      bestseller: false,
      new: false,
      variants: [
        { weight: "250g", price: 150 },
        { weight: "500g", price: 280 }
      ],
      ingredients: "Chickpea Flour, Cashews, Raisins, Corn Flakes, Split Chickpeas, Almonds, Spice Powders, Salt",
      shelfLife: "90 Days"
    },
    {
      id: "masala-kaju",
      category: "namkeens",
      name: "Special Masala Cashews",
      description: "Whole, premium grade-A cashews lightly roasted and coated in a spicy, tangy dry masala blend. Bold and highly addictive.",
      longDescription: "Roasted to a perfect pale gold, these cashews are immediately tossed with rock salt, black pepper, dry mango powder, and chili powder. A luxurious savory snack that pairs beautifully with drinks and high tea.",
      image: "assets/cat_namkeens.png",
      rating: 4.9,
      reviewsCount: 78,
      bestseller: false,
      new: true,
      variants: [
        { weight: "200g", price: 280 }
      ],
      ingredients: "Premium Whole Cashews, Edible Oil (for coating), Rock Salt, Black Pepper, Dry Mango Powder, Spices",
      shelfLife: "90 Days"
    },

    // Bakery
    {
      id: "kesar-pista-cookies",
      category: "bakery",
      name: "Royal Kesar Pista Cookies",
      description: "Crisp and crumbly baked butter cookies, loaded with aromatic saffron (kesar) and bits of crunchy green pistachios (pista).",
      longDescription: "These cookies are handmade in small batches in our bakery. Pure butter and flour are whipped with high-grade Kashmiri saffron threads and folded with crushed Iranian pistachios. Baked slowly to get a golden crust and a tender, melt-in-mouth core.",
      image: "assets/cat_bakery.png",
      rating: 4.9,
      reviewsCount: 130,
      bestseller: true,
      new: false,
      variants: [
        { weight: "250g", price: 180 }
      ],
      ingredients: "Wheat Flour, Butter, Sugar, Saffron Threads, Pistachio Pieces, Cardamom",
      shelfLife: "45 Days"
    },
    {
      id: "coconut-crunch",
      category: "bakery",
      name: "Toasted Coconut Crunch Cookies",
      description: "Oven-baked sweet cookies rolled in shredded desiccated coconut, resulting in a sweet caramelized crunchy outer layer.",
      longDescription: "Our Coconut Crunch Cookies offer a rich, toasted tropical flavor. The cookie dough is generously packed and coated with fine coconut shreds, creating a delightful double-crunch texture when bitten.",
      image: "assets/cat_bakery.png",
      rating: 4.6,
      reviewsCount: 52,
      bestseller: false,
      new: false,
      variants: [
        { weight: "250g", price: 140 }
      ],
      ingredients: "Wheat Flour, Desiccated Coconut, Butter, Sugar, Milk solids, Coconut Extract",
      shelfLife: "45 Days"
    },
    {
      id: "atta-biscuit",
      category: "bakery",
      name: "Traditional Atta Biscuits",
      description: "Crispy, eggless biscuits made from whole wheat flour, ghee, and milk. Sweetened minimally, making it perfect for daily tea dipping.",
      longDescription: "Brijwasi Atta Biscuit is a nostalgic recipe. Made from whole wheat (atta) instead of refined flour, it is sweetened lightly and spiced with cardamoms. Baked hard for that classic crisp dunking action.",
      image: "assets/cat_bakery.png",
      rating: 4.5,
      reviewsCount: 68,
      bestseller: false,
      new: false,
      variants: [
        { weight: "300g", price: 120 }
      ],
      ingredients: "Whole Wheat Flour (Atta), Vegetable Fat, Sugar, Milk, Cardamom",
      shelfLife: "60 Days"
    },

    // Gift Hampers
    {
      id: "shahi-utsav-hamper",
      category: "hampers",
      name: "Shahi Utsav Festive Hamper",
      description: "A grand curation containing Special Mathura Peda (250g), Royal Kaju Katli (250g), Premium Shahi Mixture (250g), and Kesar Pista Cookies (250g).",
      longDescription: "The Shahi Utsav Hamper brings together Brijwasi's absolute best-sellers across all categories. Beautifully housed in a hardboard maroon-and-gold casket with traditional Mughal motifs, it is a spectacular gift for Diwali, weddings, or corporate clients.",
      image: "assets/cat_hampers.png",
      rating: 5.0,
      reviewsCount: 92,
      bestseller: true,
      new: false,
      variants: [
        { weight: "1 Box", price: 999 }
      ],
      ingredients: "Mathura Peda, Kaju Katli, Shahi Mixture, Kesar Pista Cookies (See individual packs for details)",
      shelfLife: "15 Days"
    },
    {
      id: "krishna-janmashtami-hamper",
      category: "hampers",
      name: "Krishna Janmashtami Special Hamper",
      description: "Mathura's celebration box, including Special Mathura Peda (500g), Roasted Masala Cashews (200g), and a box of Brijwasi Delice Truffles (12 pcs).",
      longDescription: "Designed to commemorate the birth of Lord Krishna in Mathura, this special hamper combines our legendary caramelized pedas with spicy roasted cashews and modern handcrafted truffles. Includes a small metal flute and peacock feather decoration.",
      image: "assets/cat_hampers.png",
      rating: 4.9,
      reviewsCount: 45,
      bestseller: false,
      new: true,
      variants: [
        { weight: "1 Box", price: 1299 }
      ],
      ingredients: "Mathura Peda, Masala Cashews, Handcrafted Chocolates (See individual packs for details)",
      shelfLife: "15 Days"
    },
    {
      id: "celebration-delight-box",
      category: "hampers",
      name: "Celebration Delight Gift Box",
      description: "A compact and gorgeous gift pack containing Kesar Pista Cookies (250g), Mathura Tikha Gathia (200g), and 6 pieces of Delice Truffles.",
      longDescription: "The perfect sweet-savory balance for small occasions. This elegant box houses golden saffron-pistachio cookies, spicy crunchy chickpea sticks, and a drawer containing 6 luxurious chocolate truffles.",
      image: "assets/cat_hampers.png",
      rating: 4.7,
      reviewsCount: 38,
      bestseller: false,
      new: false,
      variants: [
        { weight: "1 Box", price: 649 }
      ],
      ingredients: "Kesar Pista Cookies, Tikha Gathia, Assorted Chocolates (See individual packs for details)",
      shelfLife: "30 Days"
    }
  ],

  reviews: [
    {
      name: "Ramesh Sharma",
      location: "New Delhi",
      rating: 5,
      text: "The Mathura Peda is absolutely divine! It has that exact caramelized texture and milk flavor that my grandfather used to bring from Mathura. Delivery to Delhi was super fast (came in just 1 day) and packaging was top-notch. Truly authentic!",
      date: "2026-05-18"
    },
    {
      name: "Priyanka Mishra",
      location: "Mumbai",
      rating: 5,
      text: "I ordered the Shahi Utsav Festive Hamper for my family during Raksha Bandhan. Every single item inside — from the Kaju Katli to the Kesar Pista Cookies — was fresh, aromatic, and delicious. Will definitely order again for Diwali!",
      date: "2026-05-24"
    },
    {
      name: "Vikram Malhotra",
      location: "Bangalore",
      rating: 5,
      text: "I was skeptical about ordering milk sweets online, but Brijwasi sweets arrived perfectly fresh, vacuum-packed, and tasting as if they were made just this morning. The Tikha Gathia is also superb with evening tea. Highly recommended!",
      date: "2026-05-30"
    },
    {
      name: "Aditi Rao",
      location: "Hyderabad",
      rating: 5,
      text: "The Brijwasi Delice truffles are exceptionally good. The dark chocolate sea salt caramel truffle is as good as any Belgian chocolate brand. Love this modern addition to a traditional brand!",
      date: "2026-06-02"
    }
  ]
};

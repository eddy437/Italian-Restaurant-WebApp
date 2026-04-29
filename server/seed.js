require('dotenv').config();
const mongoose = require('mongoose');
const AdminUser = require('./models/AdminUser');
const Dish = require('./models/Dish');

const SAMPLE_DISHES = [
  // ── Caviar ──────────────────────────────────────────
  {
    name: 'Beluga Caviar',
    description: 'Premium Beluga caviar served with warm blinis, crème fraîche and chopped shallots',
    category: 'caviar',
    price: 8500,
    tags: ['premium', 'luxury'],
    featured: true,
    available: true,
  },
  {
    name: 'Ossetra Caviar',
    description: 'Golden Ossetra caviar with quail eggs, brioche toast and lemon butter',
    category: 'caviar',
    price: 6500,
    tags: ['premium'],
    featured: true,
    available: true,
  },
  {
    name: 'Sevruga Caviar',
    description: 'Delicate Sevruga caviar served on mother-of-pearl spoons with chilled vodka shots',
    category: 'caviar',
    price: 4800,
    tags: ['luxury'],
    featured: false,
    available: true,
  },

  // ── Starters ─────────────────────────────────────────
  {
    name: 'Burrata Bruschetta',
    description: 'Creamy burrata on toasted sourdough with heirloom tomatoes, basil oil and aged balsamic',
    category: 'starters',
    price: 1450,
    tags: ['vegetarian', 'signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Beef Carpaccio',
    description: 'Paper-thin Wagyu beef carpaccio with rocket, shaved Parmigiano and truffle dressing',
    category: 'starters',
    price: 1850,
    tags: ['signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Grilled Octopus',
    description: 'Tender chargrilled octopus with confit potato, nduja oil and smoked paprika aioli',
    category: 'starters',
    price: 1750,
    tags: ['gluten-free'],
    featured: false,
    available: true,
  },
  {
    name: 'Vitello Tonnato',
    description: 'Classic Piedmontese veal with creamy tuna sauce, capers and pickled shallots',
    category: 'starters',
    price: 1650,
    tags: [],
    featured: false,
    available: true,
  },
  {
    name: 'Prawn & Avocado Cocktail',
    description: 'Tiger prawns with lime-dressed avocado mousse, micro herbs and Bloody Mary sauce',
    category: 'starters',
    price: 1550,
    tags: ['gluten-free'],
    featured: false,
    available: true,
  },

  // ── Salads ────────────────────────────────────────────
  {
    name: 'Classic Caesar Salad',
    description: 'Crisp romaine, house Caesar dressing, Parmigiano shavings and anchovy croutons',
    category: 'salads',
    price: 1200,
    tags: [],
    featured: false,
    available: true,
  },
  {
    name: 'Burrata & Peach Salad',
    description: 'Creamy burrata with grilled peach, rocket, candied walnuts and honey-balsamic glaze',
    category: 'salads',
    price: 1350,
    tags: ['vegetarian'],
    featured: true,
    available: true,
  },
  {
    name: 'Niçoise Salad',
    description: 'Seared yellowfin tuna, green beans, olives, soft egg and anchovy vinaigrette',
    category: 'salads',
    price: 1450,
    tags: ['gluten-free'],
    featured: false,
    available: true,
  },

  // ── Sandwiches ────────────────────────────────────────
  {
    name: 'Wagyu Beef Sandwich',
    description: 'Wagyu beef brisket on a brioche bun with caramelised onions and truffle aioli',
    category: 'sandwiches',
    price: 1850,
    tags: ['signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Club Royale',
    description: 'Triple-decker with smoked chicken, crispy pancetta, avocado and saffron mayonnaise',
    category: 'sandwiches',
    price: 1550,
    tags: [],
    featured: false,
    available: true,
  },
  {
    name: 'Lobster Roll',
    description: 'Cold-water lobster with tarragon mayonnaise, celery and chives in a toasted brioche roll',
    category: 'sandwiches',
    price: 2450,
    tags: ['signature', 'luxury'],
    featured: true,
    available: true,
  },

  // ── Soups ─────────────────────────────────────────────
  {
    name: 'French Onion Soup',
    description: 'Classic slow-cooked onion soup topped with Gruyère-glazed crouton',
    category: 'soups',
    price: 950,
    tags: ['vegetarian'],
    featured: false,
    available: true,
  },
  {
    name: 'Lobster Bisque',
    description: 'Rich and velvety bisque with cognac cream, lobster claw and chive oil',
    category: 'soups',
    price: 1650,
    tags: ['signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Roasted Tomato & Basil',
    description: 'Slow-roasted San Marzano tomatoes blended with basil oil and topped with focaccia croutons',
    category: 'soups',
    price: 850,
    tags: ['vegetarian', 'gluten-free'],
    featured: false,
    available: true,
  },

  // ── Small Plates ──────────────────────────────────────
  {
    name: 'Truffle Arancini',
    description: 'Crispy risotto balls filled with black truffle, fontina and aged Parmigiano',
    category: 'small-plates',
    price: 1350,
    tags: ['vegetarian', 'signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Tuna Tartare',
    description: 'Yellowfin tuna with sesame, mango, avocado cream and wonton crisps',
    category: 'small-plates',
    price: 1550,
    tags: ['signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Stracciatella Crostini',
    description: 'House-made crostini with stracciatella, 24-month Prosciutto and wild honey',
    category: 'small-plates',
    price: 1250,
    tags: [],
    featured: false,
    available: true,
  },
  {
    name: 'Salt & Pepper Calamari',
    description: 'Lightly battered calamari with smoked garlic aioli and charred lemon',
    category: 'small-plates',
    price: 1150,
    tags: [],
    featured: false,
    available: true,
  },

  // ── Pasta ──────────────────────────────────────────────
  {
    name: 'Cacio e Pepe',
    description: 'Fresh tonnarelli pasta with aged Pecorino Romano and freshly cracked black pepper',
    category: 'pasta',
    price: 1650,
    tags: ['vegetarian', 'signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Tagliatelle al Ragù',
    description: 'Egg tagliatelle with slow-braised Wagyu beef ragù, Parmigiano and fresh basil',
    category: 'pasta',
    price: 1950,
    tags: ['signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Linguine al Granchio',
    description: 'Fresh linguine with Dungeness crab, cherry tomatoes, white wine and chilli',
    category: 'pasta',
    price: 2250,
    tags: ['luxury'],
    featured: true,
    available: true,
  },
  {
    name: 'Pappardelle ai Funghi',
    description: 'Wide egg pappardelle with wild mushrooms, truffle cream and crispy sage',
    category: 'pasta',
    price: 1750,
    tags: ['vegetarian'],
    featured: false,
    available: true,
  },
  {
    name: 'Orecchiette con Salsiccia',
    description: 'House-made orecchiette with fennel sausage, broccoli rabe and Pecorino breadcrumbs',
    category: 'pasta',
    price: 1650,
    tags: [],
    featured: false,
    available: true,
  },
  {
    name: 'Lobster Ravioli',
    description: 'Hand-crafted ravioli stuffed with lobster and ricotta in a saffron butter sauce',
    category: 'pasta',
    price: 2650,
    tags: ['luxury', 'signature'],
    featured: true,
    available: true,
  },

  // ── Risotto ─────────────────────────────────────────────
  {
    name: 'Risotto al Tartufo Nero',
    description: 'Carnaroli risotto with black Périgord truffle, Parmigiano and aged butter',
    category: 'risotto',
    price: 2450,
    tags: ['vegetarian', 'luxury', 'signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Risotto ai Funghi Porcini',
    description: 'Classic porcini mushroom risotto with rosemary oil and crispy pancetta',
    category: 'risotto',
    price: 1750,
    tags: [],
    featured: true,
    available: true,
  },
  {
    name: 'Risotto all\'astice',
    description: 'Creamy risotto with whole langoustine, tomato bisque and micro basil',
    category: 'risotto',
    price: 2950,
    tags: ['luxury', 'signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Risotto al Limone e Gamberi',
    description: 'Lemon and herb risotto with sautéed tiger prawns and champagne foam',
    category: 'risotto',
    price: 2150,
    tags: ['gluten-free'],
    featured: false,
    available: true,
  },

  // ── Mains ─────────────────────────────────────────────
  {
    name: 'Grilled Mediterranean Seabass',
    description: 'Whole seabass grilled over charcoal with lemon, herb butter and salsa verde',
    category: 'mains',
    price: 3200,
    tags: ['gluten-free', 'signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Wagyu Tenderloin (200g)',
    description: 'A5 Wagyu beef tenderloin with bone marrow butter, truffle jus and potato gratin',
    category: 'mains',
    price: 8500,
    tags: ['premium', 'luxury', 'signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Rack of Lamb Scottadito',
    description: 'Herb-crusted rack of lamb with rosemary jus, white bean purée and mint gremolata',
    category: 'mains',
    price: 4800,
    tags: ['signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Branzino in Crosta di Sale',
    description: 'Whole sea bass baked in a salt crust, finished tableside with capers and olive oil',
    category: 'mains',
    price: 3600,
    tags: ['gluten-free'],
    featured: false,
    available: true,
  },
  {
    name: 'Pollo alla Diavola',
    description: 'Spatchcock free-range chicken marinated in chilli, garlic and lemon, grilled over coals',
    category: 'mains',
    price: 2450,
    tags: ['gluten-free'],
    featured: false,
    available: true,
  },
  {
    name: 'Osso Buco alla Milanese',
    description: 'Braised veal shank with saffron gremolata, served with Parmigiano risotto',
    category: 'mains',
    price: 3850,
    tags: ['signature'],
    featured: true,
    available: true,
  },

  // ── Bar ───────────────────────────────────────────────
  {
    name: 'Classic Negroni',
    description: 'Campari, sweet vermouth and gin stirred over ice with an orange twist',
    category: 'bar',
    price: 1200,
    tags: ['cocktail'],
    featured: false,
    available: true,
  },
  {
    name: 'Fuoco Spritz',
    description: 'Aperol, Prosecco, blood orange juice and fresh mint — our signature aperitivo',
    category: 'bar',
    price: 1100,
    tags: ['cocktail', 'signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Truffle Martini',
    description: 'Grey Goose vodka, dry vermouth, fresh truffle and Parmigiano-stuffed olives',
    category: 'bar',
    price: 1550,
    tags: ['cocktail', 'luxury'],
    featured: true,
    available: true,
  },
  {
    name: 'Aged Barolo Nebbiolo',
    description: 'Single-vineyard Barolo DOCG, 2018 — bold tannins with dark cherry and tobacco notes',
    category: 'bar',
    price: 2200,
    tags: ['wine'],
    featured: false,
    available: true,
  },

  // ── Coffee ────────────────────────────────────────────
  {
    name: 'Single Origin Espresso',
    description: 'Ethiopian Yirgacheffe single origin espresso — bright, floral and complex',
    category: 'coffee',
    price: 450,
    tags: ['hot'],
    featured: false,
    available: true,
  },
  {
    name: 'Truffle Cappuccino',
    description: 'House-blend espresso with velvety steamed milk and a dusting of black truffle',
    category: 'coffee',
    price: 750,
    tags: ['hot', 'signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Cold Brew Tonic',
    description: '18-hour cold brew over Schweppes tonic, served with a Sicilian lemon wedge',
    category: 'coffee',
    price: 650,
    tags: ['cold'],
    featured: false,
    available: true,
  },

  // ── Desserts ──────────────────────────────────────────
  {
    name: 'Tiramisu',
    description: 'House-made tiramisu with Savoiardi biscuits, mascarpone and double espresso',
    category: 'desserts',
    price: 950,
    tags: ['signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Deconstructed Cannoli',
    description: 'Crispy cannoli shells with ricotta cream, pistachio and candied blood orange',
    category: 'desserts',
    price: 850,
    tags: ['signature'],
    featured: true,
    available: true,
  },
  {
    name: 'Panna Cotta al Limone',
    description: 'Silky vanilla panna cotta with limoncello gel, fresh raspberries and lemon zest',
    category: 'desserts',
    price: 800,
    tags: ['vegetarian', 'gluten-free'],
    featured: false,
    available: true,
  },
  {
    name: 'Chocolate Fondant',
    description: 'Warm 70% Valrhona chocolate fondant with vanilla gelato and salted caramel',
    category: 'desserts',
    price: 950,
    tags: ['vegetarian'],
    featured: true,
    available: true,
  },
  {
    name: 'Affogato al Tartufo',
    description: 'Fiordilatte gelato drowned in hot single origin espresso with shaved dark truffle',
    category: 'desserts',
    price: 1050,
    tags: ['signature', 'luxury'],
    featured: true,
    available: true,
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('Connected to MongoDB');

    // Upsert admin user
    const existing = await AdminUser.findOne({ email: 'admin@fuoco.com' });
    if (existing) {
      console.log('Admin user already exists, skipping creation.');
    } else {
      await AdminUser.create({
        name: 'Fuoco Admin',
        email: 'admin@fuoco.com',
        password: 'admin123',
        role: 'super_admin',
      });
      console.log('Admin user created: admin@fuoco.com / admin123');
    }

    // Clear and re-seed dishes
    await Dish.deleteMany({});
    const created = await Dish.insertMany(SAMPLE_DISHES);
    console.log(`Seeded ${created.length} dishes`);

    console.log('Seed complete.');
  } catch (err) {
    console.error(`Seed error: ${err.message}`);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

seed();

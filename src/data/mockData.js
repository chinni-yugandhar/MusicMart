export const initialCategories = [
  { id: 1, name: "Guitars", slug: "guitars", image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&auto=format&fit=crop&q=60" },
  { id: 2, name: "Keyboards", slug: "keyboards", image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=600&auto=format&fit=crop&q=60" },
  { id: 3, name: "Drums & Percussion", slug: "drums", image: "https://images.unsplash.com/photo-1524412519660-a79b06a1bb29?w=600&auto=format&fit=crop&q=60" },
  { id: 4, name: "Wind Instruments", slug: "winds", image: "https://images.unsplash.com/photo-1528143358801-413788b362dd?w=600&auto=format&fit=crop&q=60" },
  { id: 5, name: "Accessories", slug: "accessories", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60" }
];

export const initialProducts = [
  {
    id: 1,
    name: "Fender Player Stratocaster Electric Guitar",
    category: "guitars",
    brand: "Fender",
    price: 849.99,
    rating: 4.8,
    stock: 12,
    image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&auto=format&fit=crop&q=60",
    description: "The inspiring sound of a Stratocaster is one of the foundations of Fender. Featuring this classic sound—bell-like high end, punchy mids and robust low end, combined with crystal-clear articulation—the Player Stratocaster is packed with authentic Fender feel and style.",
    isFeatured: true,
    specs: {
      "Body Material": "Alder",
      "Neck Material": "Maple",
      "Fingerboard": "Maple",
      "Scale Length": "25.5\"",
      "Pickups": "3x Player Series Alnico 5 Strat Single-Coil"
    },
    reviews: [
      { id: 1, userName: "John Doe", rating: 5, comment: "Absolutely love the tone and feel of this Strat. Best guitar in this price range!", date: "2026-06-15" },
      { id: 2, userName: "Sarah K.", rating: 4, comment: "Beautiful finish and plays great. Had to adjust the action a bit out of the box.", date: "2026-06-20" }
    ]
  },
  {
    id: 2,
    name: "Yamaha P-125 88-Key Weighted Digital Piano",
    category: "keyboards",
    brand: "Yamaha",
    price: 699.99,
    rating: 4.7,
    stock: 8,
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=600&auto=format&fit=crop&q=60",
    description: "The Yamaha P-125 is a compact digital piano that combines incredible piano performance with a user-friendly minimalist design. Easily portable and extremely accessible, this instrument is ready for you to make music your way.",
    isFeatured: true,
    specs: {
      "Keys": "88 GHS weighted keys",
      "Polyphony": "192 notes",
      "Voices": "24",
      "Speakers": "2x 7W",
      "Weight": "26 lbs"
    },
    reviews: [
      { id: 1, userName: "David L.", rating: 5, comment: "The key action feels very close to an acoustic piano. Excellent sound quality.", date: "2026-05-10" }
    ]
  },
  {
    id: 3,
    name: "Roland TD-17KVX V-Drums Electronic Drum Kit",
    category: "drums",
    brand: "Roland",
    price: 1899.99,
    rating: 4.9,
    stock: 5,
    image: "https://images.unsplash.com/photo-1524412519660-a79b06a1bb29?w=600&auto=format&fit=crop&q=60",
    description: "The TD-17KVX allows your technique to shine through, backed up with training tools to push you further. Combining a TD-50-class sound engine with newly developed pads results in an affordable electronic drum kit that's authentically close to playing acoustic drums.",
    isFeatured: true,
    specs: {
      "Drum Module": "TD-17",
      "Snare Pad": "PDX-12 (12-inch double-mesh)",
      "Toms": "3x PDX-8 (8-inch mesh)",
      "Hi-Hat": "VH-10 V-Hi-Hat",
      "Kick": "KD-10 Kick Trigger Pad"
    },
    reviews: [
      { id: 1, userName: "Marcus A.", rating: 5, comment: "Best electronic kit I've ever owned. Snare and hi-hat play beautifully.", date: "2026-07-01" }
    ]
  },
  {
    id: 4,
    name: "Gibson Les Paul Standard '60s Electric Guitar",
    category: "guitars",
    brand: "Gibson",
    price: 2799.00,
    rating: 4.9,
    stock: 3,
    image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5278f?w=600&auto=format&fit=crop&q=60",
    description: "The Les Paul Standard 60s has a solid mahogany body with an AA figured maple top, and a slim taper 60s-style mahogany neck with a rosewood fingerboard and trapezoid inlays. It's equipped with a classic-style Tune-O-Matic bridge.",
    isFeatured: true,
    specs: {
      "Body Material": "Mahogany with Figured Maple Top",
      "Neck Material": "Mahogany",
      "Fingerboard": "Rosewood",
      "Pickups": "Burstbucker 61R (Neck) & Burstbucker 61T (Bridge)"
    },
    reviews: []
  },
  {
    id: 5,
    name: "Jean Paul USA AS-400 Student Alto Saxophone",
    category: "winds",
    brand: "Jean Paul USA",
    price: 549.99,
    rating: 4.5,
    stock: 15,
    image: "https://images.unsplash.com/photo-1528143358801-413788b362dd?w=600&auto=format&fit=crop&q=60",
    description: "The Jean Paul AS-400 Alto Saxophone is the perfect sax for student musicians and beginners. It offers a generous, rich tone and highly responsive keys for smooth playability.",
    isFeatured: false,
    specs: {
      "Key": "Eb",
      "Finish": "Lacquer",
      "Case": "Contoured Carrying Case Included",
      "Level": "Student / Beginner"
    },
    reviews: []
  },
  {
    id: 6,
    name: "Audio-Technica ATH-M50x Monitor Headphones",
    category: "accessories",
    brand: "Audio-Technica",
    price: 149.00,
    rating: 4.6,
    stock: 50,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60",
    description: "As the most critically acclaimed model in the M-Series line, the ATH-M50x is praised by top audio engineers and pro audio reviewers year after year. From the large aperture drivers to sound isolating earcups, these are designed for studio monitoring.",
    isFeatured: false,
    specs: {
      "Driver": "45 mm",
      "Frequency Range": "15 - 28,000 Hz",
      "Impedance": "38 ohms",
      "Weight": "285g without cable"
    },
    reviews: [
      { id: 1, userName: "Emily R.", rating: 5, comment: "Extremely clear sound staging. Ideal for monitoring my keyboard practice.", date: "2026-06-25" }
    ]
  },
  {
    id: 7,
    name: "Taylor GS Mini-e Mahogany Acoustic-Electric Guitar",
    category: "guitars",
    brand: "Taylor",
    price: 699.00,
    rating: 4.8,
    stock: 2, /* Low Stock example */
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&auto=format&fit=crop&q=60",
    description: "This mahogany-top edition of the GS Mini-e offers a deep, rich acoustic voice in a scaled-down size that is incredibly comfortable to play. With the built-in ES-B pickup and preamp, it's ready to plug in and perform.",
    isFeatured: false,
    specs: {
      "Top Wood": "Solid Tropical Mahogany",
      "Back & Sides": "Layered Sapele",
      "Bracing": "GS Mini with Relief Rout",
      "Electronics": "ES-B Expression System"
    },
    reviews: []
  },
  {
    id: 8,
    name: "Korg Minilogue XD Hybrid Synthesizer",
    category: "keyboards",
    brand: "Korg",
    price: 649.99,
    rating: 4.7,
    stock: 6,
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&auto=format&fit=crop&q=60",
    description: "The Korg Minilogue XD is a four-voice polyphonic analog synthesizer that adds a customizable digital multi-engine, stereo digital effects, and a revamped sequencer, making it a highly creative instrument.",
    isFeatured: false,
    specs: {
      "Voice": "4-Voice Polyphony",
      "Keyboard": "37 Slim-keys (velocity sensitive)",
      "Engine": "Analog + Multi-Engine (Noise, VPM, User)",
      "Effects": "Delay, Reverb, Modulation"
    },
    reviews: []
  }
];

export const initialOrders = [
  {
    id: "ORD-98213",
    customerName: "John Doe",
    customerEmail: "user@musicmart.com",
    date: "2026-07-05",
    items: [
      { productId: 1, name: "Fender Player Stratocaster Electric Guitar", price: 849.99, quantity: 1 }
    ],
    total: 849.99,
    status: "Delivered",
    shippingAddress: "123 Music Lane, Rock City, RC 94020",
    paymentMethod: "Credit Card"
  },
  {
    id: "ORD-12845",
    customerName: "Sarah K.",
    customerEmail: "sarah@example.com",
    date: "2026-07-08",
    items: [
      { productId: 2, name: "Yamaha P-125 88-Key Weighted Digital Piano", price: 699.99, quantity: 1 },
      { productId: 6, name: "Audio-Technica ATH-M50x Monitor Headphones", price: 149.00, quantity: 1 }
    ],
    total: 848.99,
    status: "Pending",
    shippingAddress: "456 Brass Blvd, Wind Ville, WV 30291",
    paymentMethod: "PayPal"
  }
];

export const initialUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "user@musicmart.com",
    password: "password123",
    role: "customer",
    phone: "123-456-7890",
    address: "123 Music Lane, Rock City, RC 94020"
  },
  {
    id: 2,
    name: "Admin Boss",
    email: "admin@musicmart.com",
    password: "admin123",
    role: "admin",
    phone: "987-654-3210",
    address: "HQ Penthouse, Sound Avenue, NY 10001"
  }
];

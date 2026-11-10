import { RentalProduct, RoomBundle, LiveNotification } from '../types/rental';

export const HERO_ROOM_IMAGE = '/src/assets/images/hero_student_room_1794287788175.jpg';

export const CAMPUS_LIST = [
  'All Campuses',
  'IIT Delhi (Hauz Khas)',
  'Delhi University (North Campus)',
  'BITS Pilani (Pilani Campus)',
  'Manipal University (MIT Campus)',
  'VIT Vellore (Main Campus)',
  'IIT Bombay (Powai)'
];

export const INITIAL_PRODUCTS: RentalProduct[] = [
  {
    id: 'prod-calc-01',
    title: 'Casio fx-991CW ClassWiz Scientific Calculator',
    category: 'Study & Tech',
    tagline: 'Essential for Engineering Math & Mid-Sem exams',
    description: 'Latest high-resolution natural textbook display with spreadsheet & matrix solvers. Allowed in all university examination halls.',
    dailyPrice: 15,
    weeklyPrice: 60,
    monthlyPrice: 180,
    retailPrice: 1695,
    securityDeposit: 200,
    image: '/src/assets/images/product_casio_calculator_1794287789211.jpg',
    campus: 'IIT Delhi (Hauz Khas)',
    hostelBlock: 'Nilgiri Hostel, 3rd Floor',
    availability: 'Available Today',
    isPopular: true,
    rating: 4.9,
    lender: {
      name: 'Rohan Sharma',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=160&q=80',
      rating: 4.95,
      reviewsCount: 28,
      department: 'Electrical Engg. (3rd Yr)',
      hostel: 'Nilgiri Hostel',
      verified: true,
      responseTime: 'Under 10 mins'
    },
    specs: ['540+ Functions', 'Approved for Exams', 'Dual Power Solar/Battery', 'Matrix & Vector solver']
  },
  {
    id: 'prod-kettle-02',
    title: 'Aequor 1.2L Matte Sage Electric Gooseneck Kettle',
    category: 'Hostel Kitchen',
    tagline: 'Late night ramen, black coffee & herbal teas',
    description: 'Food-grade stainless steel inside with cool-touch exterior. Boil auto-shutoff and boil-dry safety protection tailored for hostel power sockets.',
    dailyPrice: 18,
    weeklyPrice: 70,
    monthlyPrice: 210,
    retailPrice: 2499,
    securityDeposit: 250,
    image: '/src/assets/images/product_electric_kettle_1794287790502.jpg',
    campus: 'Delhi University (North Campus)',
    hostelBlock: 'Hansraj PG Enclave, Kamla Nagar',
    availability: 'Available Today',
    isPopular: true,
    rating: 4.8,
    lender: {
      name: 'Ananya Verma',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
      rating: 4.9,
      reviewsCount: 19,
      department: 'Economics Hons (2nd Yr)',
      hostel: 'Hansraj PG',
      verified: true,
      responseTime: 'Under 5 mins'
    },
    specs: ['1200W Rapid Boil', 'Auto Shut-Off', 'Cordless 360° Base', 'Cool-Touch Handle']
  },
  {
    id: 'prod-lamp-03',
    title: 'Nordic Architectural Minimalist LED Study Lamp',
    category: 'Room Living',
    tagline: 'Gentle amber warm glow for all-night coding & reading',
    description: 'Stepless dimming with 3 color temperatures (warm, natural, cool). Zero flicker, USB rechargeable with 12-hour cordless backup battery during room power cuts.',
    dailyPrice: 12,
    weeklyPrice: 45,
    monthlyPrice: 140,
    retailPrice: 1850,
    securityDeposit: 180,
    image: '/src/assets/images/product_study_lamp_1794287790111.jpg',
    campus: 'BITS Pilani (Pilani Campus)',
    hostelBlock: 'Shankar Bhavan, Room 214',
    availability: 'Available Today',
    isPopular: true,
    rating: 4.95,
    lender: {
      name: 'Aditya Kulkarni',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
      rating: 4.98,
      reviewsCount: 34,
      department: 'Computer Science (4th Yr)',
      hostel: 'Shankar Bhavan',
      verified: true,
      responseTime: 'Immediate'
    },
    specs: ['Stepless Dimming', 'No Eye Strain', '12hr Battery Backup', 'Flexible Gooseneck']
  },
  {
    id: 'prod-headphones-04',
    title: 'Arlo Studio Pro Active Noise-Cancelling Headphones',
    category: 'Study & Tech',
    tagline: 'Block out noisy hostel corridors during study week',
    description: 'Hybrid ANC with transparency mode, memory foam plush earcups, and 40-hour ultra battery life. Crystal clear mic for online interviews and viva.',
    dailyPrice: 35,
    weeklyPrice: 130,
    monthlyPrice: 360,
    retailPrice: 5999,
    securityDeposit: 500,
    image: '/src/assets/images/product_wireless_headphones_1794287790384.jpg',
    campus: 'IIT Delhi (Hauz Khas)',
    hostelBlock: 'Karakoram Hostel, Ground Floor',
    availability: 'Available in 2 hrs',
    isPopular: true,
    rating: 4.9,
    lender: {
      name: 'Vikramaditya Sen',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
      rating: 4.88,
      reviewsCount: 22,
      department: 'Mechanical Engg. (3rd Yr)',
      hostel: 'Karakoram Hostel',
      verified: true,
      responseTime: 'Under 15 mins'
    },
    specs: ['35dB Hybrid ANC', '40hr Playback', 'Plush Memory Foam', 'Multipoint Bluetooth 5.3']
  },
  {
    id: 'prod-iron-05',
    title: 'Philips Compact Dual-Voltage Travel Steam Iron',
    category: 'Room Living',
    tagline: 'Crisp shirts for placement drives & formal presentations',
    description: 'Lightweight, foldable handle steam iron with non-stick ceramic soleplate. Heats up in 30 seconds. Anti-drip technology keeps formal suits spotless.',
    dailyPrice: 12,
    weeklyPrice: 40,
    monthlyPrice: 120,
    retailPrice: 1499,
    securityDeposit: 150,
    image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=600&q=80',
    campus: 'Manipal University (MIT Campus)',
    hostelBlock: 'Block 14, 2nd Floor Common Area',
    availability: 'Available Today',
    isPopular: false,
    rating: 4.75,
    lender: {
      name: 'Pooja Hegde',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80',
      rating: 4.92,
      reviewsCount: 15,
      department: 'Biotechnology (2nd Yr)',
      hostel: 'Block 14',
      verified: true,
      responseTime: 'Under 10 mins'
    },
    specs: ['Non-Stick Ceramic', 'Foldable Compact Grip', 'Continuous Steam Burst', 'Safe for Hostels']
  },
  {
    id: 'prod-backpack-06',
    title: 'Osprey 28L Collegiate Weatherproof Campus Backpack',
    category: 'Travel & Essentials',
    tagline: 'Ideal for weekend treks, hackathons & inter-college fests',
    description: 'Padded 16" laptop sleeve, water-resistant ripstop canvas, ergonomic load-lifter straps and hidden anti-theft passport pocket.',
    dailyPrice: 22,
    weeklyPrice: 80,
    monthlyPrice: 220,
    retailPrice: 3899,
    securityDeposit: 350,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    campus: 'VIT Vellore (Main Campus)',
    hostelBlock: 'Mens Hostel Block D',
    availability: 'Available Today',
    isPopular: true,
    rating: 4.85,
    lender: {
      name: 'Karthik Raja',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=160&q=80',
      rating: 4.85,
      reviewsCount: 14,
      department: 'Information Tech (3rd Yr)',
      hostel: 'Block D',
      verified: true,
      responseTime: 'Under 30 mins'
    },
    specs: ['16" Laptop Padded Sleeve', 'IPX4 Water Resistant', 'Ergonomic AirMesh Back', 'Anti-Theft Pocket']
  },
  {
    id: 'prod-monitor-07',
    title: 'Dell UltraSharp 24" USB-C IPS Study & Coding Display',
    category: 'Study & Tech',
    tagline: 'Dual screen setup for coding marathons & thesis research',
    description: 'Full HD 1080p matte anti-glare screen with 99% sRGB color accuracy. USB-C 65W single-cable video + laptop power pass-through.',
    dailyPrice: 45,
    weeklyPrice: 160,
    monthlyPrice: 480,
    retailPrice: 15999,
    securityDeposit: 900,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
    campus: 'IIT Bombay (Powai)',
    hostelBlock: 'Hostel 16, Room 302',
    availability: 'Available Today',
    isPopular: true,
    rating: 4.97,
    lender: {
      name: 'Tanmay Joshi',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80',
      rating: 4.96,
      reviewsCount: 41,
      department: 'Aerospace Engg. (M.Tech)',
      hostel: 'Hostel 16',
      verified: true,
      responseTime: 'Under 5 mins'
    },
    specs: ['65W USB-C Single Cable', '99% sRGB Color Accuracy', 'Height & Pivot Adjustable', 'HDMI & DP Ports']
  },
  {
    id: 'prod-cooler-08',
    title: 'Symphony Personal Room Air Cooler (Hostel Special)',
    category: 'Room Living',
    tagline: 'Beat summer exam heat without blowing your semester budget',
    description: '12L honeycomb cooling pads with i-Pure multi-stage air purification. Whisper-quiet blower with low 80W power consumption.',
    dailyPrice: 28,
    weeklyPrice: 110,
    monthlyPrice: 320,
    retailPrice: 5490,
    securityDeposit: 500,
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=600&q=80',
    campus: 'BITS Pilani (Pilani Campus)',
    hostelBlock: 'Vyas Bhavan, Ground Floor',
    availability: 'Available in 2 hrs',
    isPopular: true,
    rating: 4.8,
    lender: {
      name: 'Saurabh Agarwal',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80',
      rating: 4.87,
      reviewsCount: 18,
      department: 'Chemical Engg. (3rd Yr)',
      hostel: 'Vyas Bhavan',
      verified: true,
      responseTime: 'Under 20 mins'
    },
    specs: ['12L Water Tank Capacity', 'Honeycomb Cooling Pad', 'Low 80W Power Draw', 'Inverter Compatible']
  }
];

export const ROOM_BUNDLES: RoomBundle[] = [
  {
    id: 'bundle-night-owl',
    title: 'The Night Owl Study Kit',
    tagline: 'Crush mid-sems without disturbing your roommate',
    monthlyPrice: 390,
    buyNewPrice: 9400,
    savedPercentage: 89,
    colorScheme: 'from-emerald-950 via-teal-900 to-emerald-900',
    items: [
      'Nordic Stepless LED Study Lamp',
      'Arlo Studio Pro ANC Noise-Cancelling Headphones',
      'Ergonomic Memory Foam Back Support Cushion'
    ],
    description: 'Engineered for late-night research, coding sessions, and exam cramming in shared hostel rooms.',
    iconName: 'Moon'
  },
  {
    id: 'bundle-hostel-chef',
    title: 'Hostel Chef Combo',
    tagline: 'Healthy breakfasts, midnight chai & weekend comfort meals',
    monthlyPrice: 420,
    buyNewPrice: 6800,
    savedPercentage: 84,
    colorScheme: 'from-teal-900 via-emerald-900 to-green-950',
    items: [
      'Aequor 1.2L Matte Sage Electric Kettle',
      'Prestige Induction Cooktop with Timer',
      'Non-Stick Soup & Noodle Pan with Glass Lid'
    ],
    description: 'Safe for hostel wattage limits. Say goodbye to oily mess canteen food when you want something fresh.',
    iconName: 'UtensilsCrossed'
  },
  {
    id: 'bundle-exam-cram',
    title: 'Semester Exam Cram Pack',
    tagline: 'All high-grade computing & presentation gear in one go',
    monthlyPrice: 560,
    buyNewPrice: 18500,
    savedPercentage: 92,
    colorScheme: 'from-forest-900 via-emerald-950 to-teal-950',
    items: [
      'Casio fx-991CW ClassWiz Scientific Calculator',
      'Dell UltraSharp 24" Secondary Monitor',
      'Logitech Ergonomic Silent Mouse & Keyboard'
    ],
    description: 'Double your study productivity. Rent it for just the 30-day exam period and return cleanly.',
    iconName: 'GraduationCap'
  },
  {
    id: 'bundle-comfort-living',
    title: 'Hostel Comfort Living Essentials',
    tagline: 'Instant room upgrade for freshers arriving on campus',
    monthlyPrice: 380,
    buyNewPrice: 7990,
    savedPercentage: 88,
    colorScheme: 'from-emerald-900 via-green-950 to-emerald-950',
    items: [
      'Symphony Personal Air Cooler',
      'Philips Compact Travel Steam Iron',
      'Heavy-Duty Surge Protected Extension Spike (6 Sockets)'
    ],
    description: 'Transforms bare four-wall hostel rooms into comfortable living quarters without packing heavy luggage.',
    iconName: 'Home'
  }
];

export const LIVE_NOTIFICATIONS: LiveNotification[] = [
  {
    id: 'notif-1',
    text: 'A scientific calculator just got rented nearby for ₹15/day!',
    type: 'rental',
    campus: 'Nilgiri Hostel, IIT Delhi',
    timeAgo: '2m ago'
  },
  {
    id: 'notif-2',
    text: '₹520 saved by a student this week on RentNest!',
    type: 'savings',
    campus: 'North Campus, DU',
    timeAgo: '8m ago'
  },
  {
    id: 'notif-3',
    text: 'Electric kettle rented at ₹18/day near your campus!',
    type: 'new_item',
    campus: 'Shankar Bhavan, BITS Pilani',
    timeAgo: '14m ago'
  },
  {
    id: 'notif-4',
    text: 'Arlo ANC Headphones rented for 2 weeks with CAMPUS20 coupon!',
    type: 'rental',
    campus: 'Hostel 16, IIT Bombay',
    timeAgo: '21m ago'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Discover Nearby Gear',
    description: 'Filter items right down to your hostel wing, campus library or PG lane. See genuine photos, student profiles and daily rates.',
    tag: 'Instant Map & Campus Filter'
  },
  {
    step: '02',
    title: 'Pick Rental Calendar Dates',
    description: 'Select exact start and return dates on the interactive calendar. Enjoy automatic long-stay discounts (up to 30% off for semester stays).',
    tag: 'Interactive Calendar'
  },
  {
    step: '03',
    title: 'Campus Handshake',
    description: 'Meet safely at your campus lawn, canteen or hostel reception. Test the gear together on the spot and shake hands.',
    tag: 'Zero Delivery Fees'
  },
  {
    step: '04',
    title: 'Easy Return or Extend',
    description: 'Done with your mid-sems? Hand it back or extend for end-sems with 1 tap. Deposit is credited back into your UPI instantly.',
    tag: 'Instant Deposit Refund'
  }
];

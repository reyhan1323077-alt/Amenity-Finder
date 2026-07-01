import { Facility } from './types';

export const INITIAL_FACILITIES: Facility[] = [
  {
    id: 'f1',
    name: 'Central Park Restroom',
    category: 'restroom',
    distance: 120,
    rating: 4.8,
    ratingCount: 142,
    locationName: 'Main Entrance, South Wing',
    address: 'Central Park, New York, NY 10024, United States',
    latitude: 35,
    longitude: 55,
    features: ['Accessible', 'Baby Care'],
    openStatus: 'Open now until 10 PM',
    isOpen: true,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8_o3rgFJ7lTCUq4PY4B6cFd15hgWGCOpZldj_mbUcdNlebGwSjGwsDb6nnyW1_6rOJb9mVfKURwgDTBdOubqKZEhxeBewpskgcVFv-d1M1DOJNx_HwDiV_rXUYhJ0HOUQF_CO4kMQ0KLlTPK7HAVw9vSUDEzOex5pkFVJYZGjcNEQYnQZGxP4OAuVAvLvWuLDI6v1vruSNY5LNR3cjSzngPV5mli9xcoVg0d2s_Obtkr4SXM0qJzHn-FWHfpaQGdZdIgTQaZvFIk',
    phone: '+1 212-310-6600',
    reviews: [
      {
        id: 'r1_1',
        userName: 'Jane Doe',
        userInitials: 'JD',
        rating: 4.8,
        timeAgo: '2 days ago',
        content: 'Extremely clean and well-lit. Appreciate the baby care features! Very safe location.'
      },
      {
        id: 'r1_2',
        userName: 'Marcus Aurelius',
        userInitials: 'MA',
        rating: 4.5,
        timeAgo: '5 days ago',
        content: 'Clean and responsive automatic taps. The hand dryer is high powered. Usually a short queue during weekends.'
      }
    ]
  },
  {
    id: 'f2',
    name: 'Metro Station Fountain',
    category: 'fountain',
    distance: 350,
    rating: 4.5,
    ratingCount: 89,
    locationName: 'Platform 2, Near Elevator',
    address: '59th St Columbus Circle Metro, New York, NY 10019, United States',
    latitude: 60,
    longitude: 30,
    features: ['Filtered'],
    openStatus: '24/7 Access',
    isOpen: true,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC95WiXn3Sl1mhYVILmQcifAl9dY_3_zi7sumb4WuOmuzXrdst25yKovN_V4W-ewk2ggBOmfWtmqUd5muMj9ss7X1kPsL6CM10H_vP4NEL7CsbTUN7fVM4FJzwskixO4BogLcxnVRDZcaFT_gOI2tyBFdQZCJyPjkOodTAoMkMcWdSPVc12c2q51tRgBA2qgYF8s3cQNXkZadT2MbsI7VM5fJ4k1lhIgVX1ks6cSOgv9nWdPS4SoH9X7uTbut0v3YzLXuqU4o1u0PM',
    phone: '+1 212-535-1234',
    reviews: [
      {
        id: 'r2_1',
        userName: 'Liam Carter',
        userInitials: 'LC',
        rating: 5.0,
        timeAgo: '1 day ago',
        content: 'Water is ice cold and tastes great! It has a dual spout for water bottles too. Very useful when commuting.'
      },
      {
        id: 'r2_2',
        userName: 'Sophia Rodriguez',
        userInitials: 'SR',
        rating: 4.0,
        timeAgo: '1 week ago',
        content: 'Good water pressure, filter indicator is green. Hard to find public water fountains in metro stations that work this well!'
      }
    ]
  },
  {
    id: 'f3',
    name: 'Community Center',
    category: 'restroom',
    distance: 600,
    rating: 4.2,
    ratingCount: 56,
    locationName: 'Library Basement Level',
    address: 'Library Basement Level, 150 Amsterdam Ave, New York, NY 10023, United States',
    latitude: 25,
    longitude: 20,
    features: ['Lift Access'],
    openStatus: 'Closing in 15m',
    isOpen: true,
    isClosingSoon: true,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKN9RGFQ_S2JJ12b4FmQLw9QOTJQd_B78NMfFussVGvtItB9aW2aLs_rnoycB1MOkW9GstZ7lGr88z2F_9XDaHrnuTojb7GKMahUNL0O5-K-U3BJm-I3vcdLFL8hRdvJeEkmo1fflxuSPpszdOE4XbHxjktAqZynHwcH4Dr6C5azezlusiZnSDuIZWageP0uBvLQGC2fbidGl3g4huEmK83OLy0VJeWZKKeu02UzxUfOLKIYj9PWQJMx3fRcmd6iGNkyGhCA796t8',
    phone: '+1 212-870-1600',
    reviews: [
      {
        id: 'r3_1',
        userName: 'Sarah Connor',
        userInitials: 'SC',
        rating: 4.0,
        timeAgo: '5 days ago',
        content: 'Standard community facility. The lift works perfectly. Staff are friendly and keep it tidy.'
      }
    ]
  },
  {
    id: 'f4',
    name: 'Central Station Family Room',
    category: 'family',
    distance: 250,
    rating: 4.8,
    ratingCount: 124,
    locationName: 'Floor 2, Near Platform 9',
    address: 'Grand Central Terminal, 89 E 42nd St, New York, NY 10017, United States',
    latitude: 45,
    longitude: 70,
    features: ['Changing Table', 'Wheelchair Accessible', 'Private', 'Nursing Area'],
    openStatus: 'Open Now',
    isOpen: true,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzZXtqiqexTv3rAVBFLJGZ6jkY7sCMV59X0yVmAZU1ZRr79vaFZDsFBBS7ck6CwBLZ3eT2oEGL5CeaGY5Y-G_2pzGxGRw9A7l97xB4McoUIiG2_RUGTMDL2twmhGu1ViSwIUrlbzLoEbgXc_AJy6hCh5RrvD_4XfLHNbFvLr-y3W2nmtxSRrJ9IMkSRwEW49v6YJyEYxbpwwgcOzKPnsXjDV7UuUEdRAtN0zLzSOzmd74ilnLCo010b9RIerqG2e47z-cYmASJd6E',
    phone: '+1 212-340-2583',
    reviews: [
      {
        id: 'r4_1',
        userName: 'Jane Doe',
        userInitials: 'JD',
        rating: 4.8,
        timeAgo: '2 days ago',
        content: 'Amazing family room! It has a secure lockable door, electrical sockets for breast pumps, a cushioned nursing chair, and a clean wide changing table.'
      },
      {
        id: 'r4_2',
        userName: 'Emily Blunt',
        userInitials: 'EB',
        rating: 5.0,
        timeAgo: '1 week ago',
        content: 'Absolute sanctuary for traveling mothers! Well-heated, peaceful, and super hygienic.'
      }
    ]
  },
  {
    id: 'f5',
    name: 'Sunset View Bench',
    category: 'bench',
    distance: 650,
    rating: 4.6,
    ratingCount: 37,
    locationName: 'Overlook Point',
    address: 'Riverside Park Overlook, New York, NY 10025, United States',
    latitude: 28,
    longitude: 45,
    features: ['Scenic View', 'Backrest'],
    openStatus: '24/7 Access',
    isOpen: true,
    imageUrl: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=500&q=80',
    reviews: [
      {
        id: 'r5_1',
        userName: 'Arthur Pendragon',
        userInitials: 'AP',
        rating: 4.7,
        timeAgo: '1 week ago',
        content: 'Beautiful spot to sit during sunset. Bench is sturdy, made of timber, and offers a peaceful view of the Hudson.'
      }
    ]
  },
  {
    id: 'f6',
    name: 'Period Product Kiosk',
    category: 'period',
    distance: 320,
    rating: 4.9,
    ratingCount: 42,
    locationName: 'North Wing Corridor',
    address: 'Grand Central Terminal, 89 E 42nd St, New York, NY 10017, United States',
    latitude: 48,
    longitude: 65,
    features: ['Free Products', 'Dispenser', 'Private Dispenser'],
    openStatus: 'Open now until 9 PM',
    isOpen: true,
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80',
    reviews: [
      {
        id: 'r6_1',
        userName: 'Diana Prince',
        userInitials: 'DP',
        rating: 5.0,
        timeAgo: '3 days ago',
        content: 'Total lifesaver! The dispenser was fully stocked with quality organic tampons and pads. Completely free and clean environment.'
      }
    ]
  },
  {
    id: 'f7',
    name: 'Park Plaza Trash & Recycling',
    category: 'trash',
    distance: 180,
    rating: 4.3,
    ratingCount: 22,
    locationName: 'East Gate Walkway',
    address: 'Central Park East Gate, New York, NY 10028, United States',
    latitude: 38,
    longitude: 58,
    features: ['Recycling Bin', 'Compost', 'Foot Pedal'],
    openStatus: '24/7 Access',
    isOpen: true,
    imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=500&q=80',
    reviews: [
      {
        id: 'r7_1',
        userName: 'George Green',
        userInitials: 'GG',
        rating: 4.0,
        timeAgo: '4 days ago',
        content: 'Modern bin station with separation for general waste, paper, and plastic. Clean and does not smell.'
      }
    ]
  }
];

export const MAP_BACKGROUND_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAurMa8ymm_ukYUyJKGuQ0TQ9VionJGvwQEA9qPFxm1sfblx0ViDnsDFaxsAXB1BcGW5ySbhMt4cxcBAK0E3KaDkpKYIhCRpVod0vINMcEs8YM_EUNqxiAFMJTAVW7FR98ZSuFbGK-fQGSlYFEKZ29NIKP7sc7mmNGv3UC3AT-PmZ8sdV0i410o54bJ63XXHlGHSuTOKbVQiwOO5TiSTTovWDJnmn8bIPLh53-Og60j4-cv3tvLySomZZpFNJXkSsrZOoJqDAD7iBc';

export const HERO_BACKGROUND_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzZXtqiqexTv3rAVBFLJGZ6jkY7sCMV59X0yVmAZU1ZRr79vaFZDsFBBS7ck6CwBLZ3eT2oEGL5CeaGY5Y-G_2pzGxGRw9A7l97xB4McoUIiG2_RUGTMDL2twmhGu1ViSwIUrlbzLoEbgXc_AJy6hCh5RrvD_4XfLHNbFvLr-y3W2nmtxSRrJ9IMkSRwEW49v6YJyEYxbpwwgcOzKPnsXjDV7UuUEdRAtN0zLzSOzmd74ilnLCo010b9RIerqG2e47z-cYmASJd6E';

export const TOPDOWN_MAP_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCORlbA2Q71xq3FNqhWIw-3CIpY-IJWIaGmtRiR5aozDIZkIqWAtIlkcG9rZUR8PbFGkx7IWiVhrulvkKt8zNz8huWzvz0h4JE3zTLe-cdl45C5jsuQzpSZePvLqb_lzaOmpcUQQ7GaoEt0FLWHpdAnHqq1Jw-JXsik97lWpH8oLFsdVIUJOcWgcA-ErqzhUs12U7tOtCXZos6zUDqlgsL5ysphnYEUjpWRko-1RV_FSUIlCxIHE6LPhZA_gQ04HcHSKMFH06akQAY';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "The Amazing Spider-Man #1",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&h=600&fit=crop",
    description: "The debut issue of one of Marvel's most iconic heroes. Peter Parker discovers his incredible spider-powers and learns that with great power comes great responsibility.",
    category: "Spider-Man",
    featured: true,
  },
  {
    id: 2,
    name: "Avengers: Endgame",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&h=600&fit=crop",
    description: "The epic conclusion to the Infinity Saga. Earth's Mightiest Heroes assemble one final time to undo Thanos' devastating snap.",
    category: "Avengers",
    featured: true,
  },
  {
    id: 3,
    name: "X-Men: Dark Phoenix Saga",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=400&h=600&fit=crop",
    description: "Jean Grey transforms into the all-powerful Dark Phoenix in this legendary X-Men storyline that changed comics forever.",
    category: "X-Men",
    featured: true,
  },
  {
    id: 4,
    name: "Black Panther: Wakanda Forever",
    price: 27.99,
    image: "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=400&h=600&fit=crop",
    description: "T'Challa defends Wakanda from threats both external and internal in this groundbreaking series celebrating African culture and heroism.",
    category: "Black Panther",
  },
  {
    id: 5,
    name: "Spider-Man: Into the Spider-Verse",
    price: 22.99,
    image: "https://images.unsplash.com/photo-1604200213928-ba3cf4fc8436?w=400&h=600&fit=crop",
    description: "Miles Morales takes up the mantle of Spider-Man in this groundbreaking multiverse adventure across dimensions.",
    category: "Spider-Man",
  },
  {
    id: 6,
    name: "Thor: God of Thunder",
    price: 31.99,
    image: "https://images.unsplash.com/photo-1559535332-db9971090158?w=400&h=600&fit=crop",
    description: "The God of Thunder faces Gorr the God Butcher across three timelines in this epic saga of gods and monsters.",
    category: "Avengers",
    featured: true,
  },
  {
    id: 7,
    name: "Wolverine: Old Man Logan",
    price: 26.99,
    image: "https://images.unsplash.com/photo-1620336655055-088d06e36bf0?w=400&h=600&fit=crop",
    description: "In a dystopian future where villains have won, an aged Wolverine embarks on one last journey across a broken America.",
    category: "X-Men",
  },
  {
    id: 8,
    name: "Captain America: Winter Soldier",
    price: 28.99,
    image: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=400&h=600&fit=crop",
    description: "Steve Rogers faces his greatest challenge when his old friend Bucky Barnes returns as the deadly Winter Soldier.",
    category: "Avengers",
  },
  {
    id: 9,
    name: "Guardians of the Galaxy Vol. 1",
    price: 23.99,
    image: "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=400&h=600&fit=crop",
    description: "A ragtag group of cosmic misfits band together to save the galaxy from the fanatical Ronan the Accuser.",
    category: "Guardians",
  },
  {
    id: 10,
    name: "Doctor Strange: Sorcerer Supreme",
    price: 25.99,
    image: "https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=400&h=600&fit=crop",
    description: "Stephen Strange masters the mystic arts and becomes Earth's protector against interdimensional threats.",
    category: "Avengers",
  },
  {
    id: 11,
    name: "Deadpool: Merc with a Mouth",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1560343776-97e7d202ff0e?w=400&h=600&fit=crop",
    description: "The Merc with a Mouth breaks the fourth wall in this hilarious and action-packed adventure that only Deadpool could deliver.",
    category: "X-Men",
  },
  {
    id: 12,
    name: "Iron Man: Extremis",
    price: 32.99,
    image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
    description: "Tony Stark upgrades his armor with bleeding-edge technology to face a new breed of super-powered terrorists.",
    category: "Avengers",
    featured: true,
  },
];

export const categories = [
  { name: "Spider-Man", icon: "🕷️", color: "from-red-600 to-blue-600" },
  { name: "Avengers", icon: "🛡️", color: "from-blue-600 to-red-600" },
  { name: "X-Men", icon: "⚡", color: "from-yellow-500 to-blue-700" },
  { name: "Black Panther", icon: "🐾", color: "from-purple-600 to-black" },
  { name: "Guardians", icon: "🚀", color: "from-orange-500 to-purple-600" },
];

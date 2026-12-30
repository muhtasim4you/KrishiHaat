export const districts = [
  "Bagerhat","Bandarban","Barguna","Barishal","Bhola","Bogura","Brahmanbaria","Chandpur",
  "Chattogram","Chuadanga","Cumilla","Cox's Bazar","Dhaka","Dinajpur","Faridpur","Feni",
  "Gaibandha","Gazipur","Gopalganj","Habiganj","Jamalpur","Jashore","Jhalokathi","Jhenaidah",
  "Joypurhat","Khagrachhari","Khulna","Kishoreganj","Kurigram","Kushtia","Lakshmipur","Lalmonirhat",
  "Madaripur","Magura","Manikganj","Meherpur","Moulvibazar","Munshiganj","Mymensingh","Naogaon",
  "Narail","Narayanganj","Narsingdi","Natore","Nawabganj","Netrakona","Nilphamari","Noakhali",
  "Pabna","Panchagarh","Patuakhali","Pirojpur","Rajbari","Rajshahi","Rangamati","Rangpur",
  "Satkhira","Shariatpur","Sherpur","Sirajganj","Sunamganj","Sylhet","Tangail","Thakurgaon"
];

export const crops = [
  { id: "crop-mango", name: "Himsagar Mango", category: "Fruit", image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=85", season: "May to July", isActive: true },
  { id: "crop-lychee", name: "Lychee", category: "Fruit", image: "https://images.unsplash.com/photo-1596390773722-f9cbe3aa3d7a?auto=format&fit=crop&w=900&q=85", season: "May to June", isActive: true },
  { id: "crop-rice", name: "Chinigura Rice", category: "Rice & Grain", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85", season: "November to January", isActive: true },
  { id: "crop-honey", name: "Sundarbans Honey", category: "Honey & Dairy", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=85", season: "March to May", isActive: true },
  { id: "crop-fish", name: "Pabda Fish", category: "Fish", image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=900&q=85", season: "Year round", isActive: true },
  { id: "crop-tomato", name: "Organic Tomato", category: "Vegetable", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa812?auto=format&fit=crop&w=900&q=85", season: "November to March", isActive: true },
];

export const batches = [
  { id: "mango-rajshahi", cropId: "crop-mango", cropName: "Himsagar Mango", category: "Fruit", title: "Rajshahi Himsagar Mango", description: "Naturally ripened, pesticide-conscious mangoes packed straight from family orchards in Rajshahi.", image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1400&q=85", district: "Rajshahi", harvestDate: "2026-06-12", totalKg: 2000, availableKg: 1240, pricePerKg: 120, minOrderKg: 5, deliveryCharge: 160, status: "open", operatorName: "Abdul Karim", operatorEmail: "karim@barind.test", farmName: "Barind Mango Growers" },
  { id: "lychee-dinajpur", cropId: "crop-lychee", cropName: "Lychee", category: "Fruit", title: "Dinajpur Spring Lychee", description: "Sweet, aromatic lychee harvested from an old-growth orchard.", image: "https://images.unsplash.com/photo-1596390773722-f9cbe3aa3d7a?auto=format&fit=crop&w=1400&q=85", district: "Dinajpur", harvestDate: "2026-05-28", totalKg: 800, availableKg: 210, pricePerKg: 180, minOrderKg: 3, deliveryCharge: 180, status: "open", operatorName: "Nasrin Akter", operatorEmail: "nasrin@lychee.test", farmName: "North Bengal Orchards" },
  { id: "rice-jashore", cropId: "crop-rice", cropName: "Chinigura Rice", category: "Rice & Grain", title: "Jashore Aromatic Chinigura", description: "Small-grain fragrant rice, sun-dried and freshly milled after harvest.", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1400&q=85", district: "Jashore", harvestDate: "2026-12-08", totalKg: 3000, availableKg: 1850, pricePerKg: 95, minOrderKg: 10, deliveryCharge: 200, status: "open", operatorName: "Rahim Uddin", operatorEmail: "rahim@field.test", farmName: "Jashore Seed Circle" },
  { id: "honey-sundarban", cropId: "crop-honey", cropName: "Sundarbans Honey", category: "Honey & Dairy", title: "Wild Sundarbans Honey", description: "Raw forest honey collected responsibly by registered honey collectors.", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=1400&q=85", district: "Khulna", harvestDate: "2026-04-30", totalKg: 500, availableKg: 0, pricePerKg: 850, minOrderKg: 2, deliveryCharge: 220, status: "open", operatorName: "Shahriar Hossain", operatorEmail: "shahriar@forest.test", farmName: "Sundar Honey Collective" },
  { id: "fish-pabda", cropId: "crop-fish", cropName: "Pabda Fish", category: "Fish", title: "Pabna Pabda Harvest", description: "Fresh river fish harvested and ice-packed for direct city delivery.", image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=1400&q=85", district: "Pabna", harvestDate: "2026-05-05", totalKg: 650, availableKg: 320, pricePerKg: 420, minOrderKg: 2, deliveryCharge: 260, status: "open", operatorName: "Shafiq Ahmed", operatorEmail: "shafiq@river.test", farmName: "Pabna River Growers" },
  { id: "tomato-bogura", cropId: "crop-tomato", cropName: "Organic Tomato", category: "Vegetable", title: "Bogura Organic Tomatoes", description: "Vine-ripened tomatoes grown without synthetic growth boosters.", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa812?auto=format&fit=crop&w=1400&q=85", district: "Bogura", harvestDate: "2026-03-28", totalKg: 1200, availableKg: 760, pricePerKg: 65, minOrderKg: 5, deliveryCharge: 140, status: "open", operatorName: "Farzana Yasmin", operatorEmail: "farzana@bogura.test", farmName: "Green Bogura Collective" },
  { id: "mango-chapainawabganj", cropId: "crop-mango", cropName: "Amrapali Mango", category: "Fruit", title: "Chapainawabganj Amrapali", description: "Small, intensely sweet mangoes ready for careful pre-harvest allocation.", image: "https://images.unsplash.com/photo-1605027990121-4a0ca3c2f2d6?auto=format&fit=crop&w=1400&q=85", district: "Nawabganj", harvestDate: "2026-06-18", totalKg: 900, availableKg: 0, pricePerKg: 110, minOrderKg: 5, deliveryCharge: 180, status: "dispatched", operatorName: "Abdul Karim", operatorEmail: "karim@barind.test", farmName: "Barind Mango Growers" },
];

export const demoOrders = [
  { id: "ord-1001", batchId: "mango-rajshahi", batchTitle: "Rajshahi Himsagar Mango", image: batches[0].image, farmName: "Barind Mango Growers", quantityKg: 12, totalAmount: 1600, harvestDate: "2026-06-12", status: "confirmed", paymentStatus: "paid", tranId: "KH-260612-1001" },
  { id: "ord-1002", batchId: "rice-jashore", batchTitle: "Jashore Aromatic Chinigura", image: batches[2].image, farmName: "Jashore Seed Circle", quantityKg: 20, totalAmount: 2100, harvestDate: "2026-12-08", status: "dispatched", paymentStatus: "paid", tranId: "KH-261208-1002" },
  { id: "ord-1003", batchId: "tomato-bogura", batchTitle: "Bogura Organic Tomatoes", image: batches[5].image, farmName: "Green Bogura Collective", quantityKg: 8, totalAmount: 660, harvestDate: "2026-03-28", status: "delivered", paymentStatus: "paid", tranId: "KH-260328-1003" },
];

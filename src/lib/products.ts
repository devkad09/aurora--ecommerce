import vase from "@/assets/product-vase.jpg";
import bag from "@/assets/product-bag.jpg";
import headphones from "@/assets/product-headphones.jpg";
import watch from "@/assets/product-watch.jpg";
import sweater from "@/assets/product-sweater.jpg";
import lamp from "@/assets/product-lamp.jpg";
import coffee from "@/assets/product-coffee.jpg";
import notebook from "@/assets/product-notebook.jpg";

export type Category = "Objects" | "Apparel" | "Tech" | "Living";
export type Material = "Ceramic" | "Leather" | "Cashmere" | "Brass" | "Glass" | "Linen" | "Aluminum";

export type Review = {
  id: string;
  author: string;
  rating: number;
  title: string;
  text: string;
  date: string;
  helpful: number;
};

export type Product = {
  id: string;
  name: string;
  tagline: string;
  description?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: Category;
  material: Material;
  colors?: string[];
  color: string;
  sizes?: string[];
  image: string;
  isNew?: boolean;
  rating?: number;
  reviewCount?: number;
  reviews?: Review[];
  inStock?: boolean;
  isBestseller?: boolean;
};

export const products: Product[] = [
  { 
    id: "p1", 
    name: "Selene Vase", 
    tagline: "Hand-thrown stoneware", 
    description: "Graceful hand-thrown ceramic vase with subtle glaze variations.",
    price: 148, 
    category: "Objects", 
    material: "Ceramic", 
    colors: ["Bone", "Charcoal"],
    color: "Bone", 
    image: vase, 
    isNew: true,
    rating: 4.8,
    reviewCount: 24,
    inStock: true,
    reviews: [
      { id: "r1", author: "Sarah M.", rating: 5, title: "Perfect", text: "Beautifully crafted, exactly as described.", date: "2024-11-15", helpful: 12 },
      { id: "r2", author: "James L.", rating: 5, title: "Quality piece", text: "The glaze work is stunning.", date: "2024-10-20", helpful: 8 },
    ]
  },
  { 
    id: "p2", 
    name: "Atelier Tote", 
    tagline: "Full-grain cognac leather", 
    description: "Spacious full-grain leather tote with reinforced stitching.",
    price: 480, 
    originalPrice: 520,
    discount: 8,
    category: "Apparel", 
    material: "Leather", 
    colors: ["Cognac", "Black", "Chocolate"],
    color: "Cognac", 
    image: bag,
    rating: 4.9,
    reviewCount: 67,
    inStock: true,
    isBestseller: true,
  },
  { 
    id: "p3", 
    name: "Resonance 02", 
    tagline: "Wireless over-ear, 40h", 
    description: "Premium wireless headphones with 40-hour battery life.",
    price: 360, 
    category: "Tech", 
    material: "Aluminum", 
    colors: ["Onyx", "Silver"],
    color: "Onyx", 
    image: headphones, 
    isNew: true,
    rating: 4.7,
    reviewCount: 43,
    inStock: true,
  },
  { 
    id: "p4", 
    name: "Meridian Field", 
    tagline: "Sapphire crystal, leather", 
    description: "Swiss-style watch with sapphire crystal and leather strap.",
    price: 720, 
    category: "Apparel", 
    material: "Leather", 
    colors: ["Russet", "Black"],
    color: "Russet", 
    image: watch,
    rating: 4.9,
    reviewCount: 89,
    inStock: true,
    isBestseller: true,
  },
  { 
    id: "p5", 
    name: "Halcyon Crewneck", 
    tagline: "Mongolian cashmere", 
    description: "Luxurious cashmere crewneck sweater for ultimate comfort.",
    price: 285, 
    category: "Apparel", 
    material: "Cashmere", 
    colors: ["Oat", "Charcoal", "Cream"],
    sizes: ["XS", "S", "M", "L", "XL"],
    color: "Oat", 
    image: sweater,
    rating: 4.9,
    reviewCount: 112,
    inStock: true,
  },
  { 
    id: "p6", 
    name: "Solene Task Lamp", 
    tagline: "Solid brushed brass", 
    description: "Adjustable task lamp with hand-finished brass base.",
    price: 395, 
    originalPrice: 425,
    discount: 7,
    category: "Living", 
    material: "Brass", 
    color: "Brass", 
    image: lamp,
    rating: 4.8,
    reviewCount: 56,
    inStock: true,
  },
  { 
    id: "p7", 
    name: "Kanto Pour-Over", 
    tagline: "Porcelain & borosilicate", 
    description: "Minimalist pour-over coffee setup with precision engineering.",
    price: 84, 
    category: "Living", 
    material: "Glass", 
    colors: ["Ivory", "Smoke"],
    color: "Ivory", 
    image: coffee,
    rating: 4.6,
    reviewCount: 38,
    inStock: true,
  },
  { 
    id: "p8", 
    name: "Quarto Journal", 
    tagline: "Linen-bound, 240pp", 
    description: "Premium hardcover journal with quality paper and linen binding.",
    price: 42, 
    originalPrice: 48,
    discount: 12,
    category: "Objects", 
    material: "Linen", 
    colors: ["Forest", "Navy", "Sage"],
    color: "Forest", 
    image: notebook,
    rating: 4.7,
    reviewCount: 29,
    inStock: true,
  },
];

export const categories: Category[] = ["Objects", "Apparel", "Tech", "Living"];
export const materials: Material[] = ["Ceramic", "Leather", "Cashmere", "Brass", "Glass", "Linen", "Aluminum"];

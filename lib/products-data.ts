import type { Product } from "./cart-context"

export const products: Product[] = [
  {
    id: 1,
    name: "Digital Stethoscope Pro",
    brand: "3M Littmann",
    price: 299.99,
    originalPrice: 349.99,
    rating: 4.8,
    reviews: 124,
    image: "/placeholder.svg?height=400&width=400&text=Digital+Stethoscope&bg=f0f9ff&color=1e40af",
    inStock: true,
    isNew: true,
    certifications: ["FDA", "CE"],
    description:
      "The 3M™ Littmann® Digital Stethoscope Pro represents the pinnacle of diagnostic technology, combining traditional acoustic excellence with advanced digital capabilities. This professional-grade instrument delivers superior sound quality and innovative features that enhance clinical decision-making.",
    specifications: {
      Weight: "180g (6.3 oz)",
      Length: "69cm (27 inches)",
      Amplification: "Up to 40x",
      "Battery Life": "12 hours continuous",
      Connectivity: "Bluetooth 5.0",
    },
  },
  {
    id: 2,
    name: "Automatic Blood Pressure Monitor",
    brand: "Omron Healthcare",
    price: 89.99,
    rating: 4.6,
    reviews: 89,
    image: "/placeholder.svg?height=400&width=400&text=BP+Monitor&bg=f0fdf4&color=166534",
    inStock: true,
    isNew: false,
    certifications: ["FDA"],
    description:
      "Professional-grade automatic blood pressure monitor with advanced accuracy technology. Features large display, memory storage, and irregular heartbeat detection.",
    specifications: {
      "Cuff Size": "22-42cm",
      Memory: "100 readings",
      Display: "Large LCD",
      Power: "4 AA batteries",
    },
  },
  {
    id: 3,
    name: "Infrared Thermometer",
    brand: "Braun",
    price: 45.99,
    rating: 4.7,
    reviews: 203,
    image: "/placeholder.svg?height=400&width=400&text=IR+Thermometer&bg=fef3c7&color=92400e",
    inStock: false,
    isNew: false,
    certifications: ["FDA", "CE"],
    description:
      "Fast and accurate infrared thermometer with patented Age Precision technology. Provides professional accuracy with color-coded fever guidance.",
    specifications: {
      "Measurement Time": "1 second",
      Memory: "9 readings",
      "Age Range": "0-100+ years",
      Accuracy: "±0.2°C",
    },
  },
  {
    id: 4,
    name: "Pulse Oximeter",
    brand: "Masimo",
    price: 129.99,
    rating: 4.9,
    reviews: 67,
    image: "/placeholder.svg?height=400&width=400&text=Pulse+Oximeter&bg=fdf2f8&color=be185d",
    inStock: true,
    isNew: true,
    certifications: ["FDA"],
    description:
      "Professional pulse oximeter with advanced signal processing technology. Provides accurate readings even during patient movement and low perfusion conditions.",
    specifications: {
      "SpO2 Range": "70-100%",
      "Pulse Rate": "30-250 BPM",
      Display: "OLED",
      "Battery Life": "30 hours",
    },
  },
  {
    id: 5,
    name: "ECG Machine Portable",
    brand: "Philips",
    price: 1299.99,
    rating: 4.5,
    reviews: 34,
    image: "/placeholder.svg?height=400&width=400&text=ECG+Machine&bg=f0f4ff&color=3730a3",
    inStock: true,
    isNew: false,
    certifications: ["FDA", "CE"],
    description:
      "Portable 12-lead ECG machine with advanced interpretation algorithms. Features wireless connectivity and cloud-based data management.",
    specifications: {
      Leads: "12-lead",
      Display: "8.4 inch touchscreen",
      Battery: "4 hours continuous",
      Connectivity: "WiFi, Bluetooth",
    },
  },
  {
    id: 6,
    name: "Otoscope Diagnostic Set",
    brand: "Welch Allyn",
    price: 189.99,
    rating: 4.6,
    reviews: 78,
    image: "/placeholder.svg?height=400&width=400&text=Otoscope+Set&bg=f0fdfa&color=047857",
    inStock: true,
    isNew: false,
    certifications: ["FDA"],
    description:
      "Professional otoscope set with fiber optic illumination and magnification. Includes multiple specula sizes and carrying case.",
    specifications: {
      Magnification: "3x",
      "Light Source": "Fiber optic",
      Specula: "4 sizes included",
      Power: "Rechargeable battery",
    },
  },
  {
    id: 7,
    name: "Surgical Scissors Set",
    brand: "Aesculap",
    price: 149.99,
    rating: 4.7,
    reviews: 92,
    image: "/placeholder.svg?height=400&width=400&text=Surgical+Scissors&bg=fef7f0&color=c2410c",
    inStock: true,
    isNew: false,
    certifications: ["FDA", "CE"],
    description:
      "Premium surgical scissors set made from high-grade stainless steel. Includes various sizes for different surgical procedures.",
    specifications: {
      Material: "Stainless Steel",
      Sizes: "3 different sizes",
      Sterilization: "Autoclave compatible",
      Warranty: "2 years",
    },
  },
  {
    id: 8,
    name: "Wheelchair Standard",
    brand: "Drive Medical",
    price: 299.99,
    rating: 4.4,
    reviews: 156,
    image: "/placeholder.svg?height=400&width=400&text=Wheelchair&bg=f8fafc&color=475569",
    inStock: true,
    isNew: false,
    certifications: ["FDA"],
    description:
      "Standard wheelchair with comfortable padded seat and backrest. Features removable footrests and adjustable armrests.",
    specifications: {
      "Seat Width": "18 inches",
      "Weight Capacity": "300 lbs",
      "Wheel Size": "24 inch rear",
      Weight: "36 lbs",
    },
  },
]

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  // For demo purposes, return all products
  return products
}

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Stethoscope, Scissors, Heart, Activity, Shield, Bed } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    id: "diagnostic",
    name: "Diagnostic Devices",
    description: "Stethoscopes, BP monitors, thermometers",
    icon: Stethoscope,
    image: "/placeholder.svg?height=300&width=400&text=Diagnostic+Equipment&bg=f0f9ff&color=1e40af",
    productCount: "1,200+ products",
  },
  {
    id: "surgical",
    name: "Surgical Instruments",
    description: "Scalpels, forceps, surgical kits",
    icon: Scissors,
    image: "/placeholder.svg?height=300&width=400&text=Surgical+Tools&bg=fef3c7&color=92400e",
    productCount: "800+ products",
  },
  {
    id: "patient-care",
    name: "Patient Care",
    description: "Wheelchairs, walkers, mobility aids",
    icon: Heart,
    image: "/placeholder.svg?height=300&width=400&text=Patient+Care&bg=fdf2f8&color=be185d",
    productCount: "600+ products",
  },
  {
    id: "rehabilitation",
    name: "Rehabilitation",
    description: "Physical therapy, exercise equipment",
    icon: Activity,
    image: "/placeholder.svg?height=300&width=400&text=Rehab+Equipment&bg=f0fdf4&color=166534",
    productCount: "400+ products",
  },
  {
    id: "ppe",
    name: "PPE & Safety",
    description: "Masks, gloves, protective equipment",
    icon: Shield,
    image: "/placeholder.svg?height=300&width=400&text=PPE+Safety&bg=fef7f0&color=c2410c",
    productCount: "900+ products",
  },
  {
    id: "furniture",
    name: "Hospital Furniture",
    description: "Beds, chairs, medical furniture",
    icon: Bed,
    image: "/placeholder.svg?height=300&width=400&text=Hospital+Furniture&bg=f8fafc&color=475569",
    productCount: "300+ products",
  },
]

export function CategoriesGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find the medical equipment you need from our comprehensive selection of professional-grade healthcare
            products.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Card
                key={category.id}
                className="group hover:shadow-xl transition-shadow duration-300 border-gray-200 hover:border-blue-300"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg">
                      <IconComponent className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-gray-600 mb-3">{category.description}</p>
                    <p className="text-sm text-blue-600 font-medium mb-4">{category.productCount}</p>

                    <Link href={`/category/${category.id}`}>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Browse Category</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

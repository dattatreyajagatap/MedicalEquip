import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Truck, Award } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-blue-50 to-teal-50 py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                Professional Medical Equipment
                <span className="text-blue-600"> You Can Trust</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Discover premium medical devices, surgical instruments, and healthcare solutions from certified
                manufacturers. Trusted by hospitals and clinics worldwide.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/category/diagnostic">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
                  Shop Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="px-8 py-4 border-gray-300 bg-transparent">
                Request Quote
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <Shield className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">FDA Certified</p>
                  <p className="text-sm text-gray-600">Quality Assured</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Truck className="w-8 h-8 text-teal-600" />
                <div>
                  <p className="font-semibold text-gray-900">Fast Delivery</p>
                  <p className="text-sm text-gray-600">2-3 Business Days</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Award className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Expert Support</p>
                  <p className="text-sm text-gray-600">24/7 Available</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="/placeholder.svg?height=600&width=800&text=Medical+Equipment+Showcase&bg=f0f9ff&color=1e40af"
              alt="Medical Equipment Showcase"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold text-lg">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">10,000+ Products</p>
                  <p className="text-sm text-gray-600">In Stock & Ready to Ship</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

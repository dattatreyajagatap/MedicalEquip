import { Shield, Award, Truck, CreditCard, Phone, Globe } from "lucide-react"

export function TrustBadges() {
  return (
    <section className="py-16 bg-white border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose MedEquip Pro?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Trusted by over 10,000 healthcare professionals worldwide
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">FDA Certified</h3>
            <p className="text-gray-600">
              All our medical equipment meets FDA standards and regulations for safety and quality.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Truck className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Fast Delivery</h3>
            <p className="text-gray-600">
              Free shipping on orders over $100 with 2-3 business day delivery nationwide.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
              <Award className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Expert Support</h3>
            <p className="text-gray-600">24/7 technical support from certified medical equipment specialists.</p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto">
              <CreditCard className="w-8 h-8 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Secure Payment</h3>
            <p className="text-gray-600">
              SSL encrypted checkout with multiple payment options and purchase protection.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
              <Phone className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Warranty Coverage</h3>
            <p className="text-gray-600">
              Comprehensive warranty coverage with easy claims process and repair services.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
              <Globe className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Global Reach</h3>
            <p className="text-gray-600">
              Serving healthcare facilities in over 50 countries with local support teams.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

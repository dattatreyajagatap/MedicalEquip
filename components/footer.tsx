import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Mail, Phone, MapPin, Shield, Truck, Award, CreditCard } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">M</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">MedEquip Pro</h3>
                <p className="text-xs text-gray-400">Professional Medical Equipment</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Your trusted partner for professional medical equipment and healthcare solutions. Serving hospitals,
              clinics, and healthcare professionals worldwide.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-400" />
                <span>1-800-MEDEQUIP</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <span>support@medequippro.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>123 Medical Plaza, Healthcare City, CA 90210</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/diagnostic" className="text-gray-400 hover:text-white">
                  Diagnostic Devices
                </Link>
              </li>
              <li>
                <Link href="/category/surgical" className="text-gray-400 hover:text-white">
                  Surgical Instruments
                </Link>
              </li>
              <li>
                <Link href="/category/patient-care" className="text-gray-400 hover:text-white">
                  Patient Care
                </Link>
              </li>
              <li>
                <Link href="/category/rehabilitation" className="text-gray-400 hover:text-white">
                  Rehabilitation
                </Link>
              </li>
              <li>
                <Link href="/category/ppe" className="text-gray-400 hover:text-white">
                  PPE & Safety
                </Link>
              </li>
              <li>
                <Link href="/category/furniture" className="text-gray-400 hover:text-white">
                  Hospital Furniture
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-gray-400 hover:text-white">
                  Support Center
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-gray-400 hover:text-white">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-gray-400 hover:text-white">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="text-gray-400 hover:text-white">
                  Warranty
                </Link>
              </li>
              <li>
                <Link href="/bulk-orders" className="text-gray-400 hover:text-white">
                  Bulk Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Stay Updated</h4>
            <p className="text-gray-400 text-sm">
              Subscribe to our newsletter for the latest medical equipment updates and special offers.
            </p>
            <div className="space-y-2">
              <Input
                placeholder="Enter your email"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
              />
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Subscribe</Button>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="flex items-center space-x-2">
            <Shield className="w-6 h-6 text-blue-400" />
            <div>
              <p className="font-medium text-sm">FDA Certified</p>
              <p className="text-xs text-gray-400">Quality Assured</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Truck className="w-6 h-6 text-green-400" />
            <div>
              <p className="font-medium text-sm">Free Shipping</p>
              <p className="text-xs text-gray-400">Orders over $100</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Award className="w-6 h-6 text-purple-400" />
            <div>
              <p className="font-medium text-sm">Expert Support</p>
              <p className="text-xs text-gray-400">24/7 Available</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <CreditCard className="w-6 h-6 text-teal-400" />
            <div>
              <p className="font-medium text-sm">Secure Payment</p>
              <p className="text-xs text-gray-400">SSL Protected</p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex space-x-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-gray-400 hover:text-white">
              Cookie Policy
            </Link>
          </div>
          <p className="text-gray-400 text-sm">© 2024 MedEquip Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

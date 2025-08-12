"use client"

import { Search, ShoppingCart, Heart, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"

export function Header() {
  const { state } = useCart()

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-2 text-sm text-gray-600 border-b border-gray-100">
          <div className="flex items-center space-x-4">
            <span>Free shipping on orders over $500</span>
            <span>•</span>
            <span>24/7 Customer Support</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/support" className="hover:text-blue-600">
              Support
            </Link>
            <Link href="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">MedEquip Pro</h1>
              <p className="text-xs text-gray-500">Professional Medical Equipment</p>
            </div>
          </Link>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search medical equipment, brands, or categories..."
                className="pl-10 pr-4 py-3 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="relative">
              <Heart className="w-5 h-5" />
              <Badge className="absolute -top-2 -right-2 bg-teal-500 text-white text-xs px-1.5 py-0.5">3</Badge>
            </Button>

            <Link href="/cart">
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {state.itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs px-1.5 py-0.5">
                    {state.itemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <User className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Link href="/profile">My Account</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/orders">Order History</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Navigation */}
        <nav className="py-3 border-t border-gray-100">
          <div className="flex items-center space-x-8">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-1">
                  <Menu className="w-4 h-4" />
                  <span>All Categories</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Link href="/category/diagnostic">Diagnostic Devices</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/category/surgical">Surgical Instruments</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/category/patient-care">Patient Care</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/category/rehabilitation">Rehabilitation</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/category/ppe">PPE & Safety</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/category/furniture">Hospital Furniture</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/brands" className="text-gray-700 hover:text-blue-600 font-medium">
              Brands
            </Link>
            <Link href="/new-arrivals" className="text-gray-700 hover:text-blue-600 font-medium">
              New Arrivals
            </Link>
            <Link href="/deals" className="text-gray-700 hover:text-blue-600 font-medium">
              Special Deals
            </Link>
            <Link href="/bulk-orders" className="text-gray-700 hover:text-blue-600 font-medium">
              Bulk Orders
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

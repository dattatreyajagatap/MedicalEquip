"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import { useState } from "react"

export function ShoppingCartDetails() {
  const { state, dispatch } = useCart()
  const [promoCode, setPromoCode] = useState("")

  const updateQuantity = (id: number, newQuantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", productId: id, quantity: newQuantity })
  }

  const removeItem = (id: number) => {
    dispatch({ type: "REMOVE_FROM_CART", productId: id })
  }

  const subtotal = state.total
  const shipping = subtotal > 100 ? 0 : 15.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  if (state.items.length === 0) {
    return (
      <div className="text-center py-16">
        <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-600 mb-6">Add some medical equipment to get started</p>
        <Link href="/category/diagnostic">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">Continue Shopping</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Shopping Cart ({state.itemCount} items)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {state.items.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />

                <div className="flex-1 space-y-2">
                  <div>
                    <p className="text-sm text-blue-600 font-medium">{item.brand}</p>
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Badge className="bg-green-100 text-green-800">In Stock</Badge>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{item.quantity}</span>
                  <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                  <p className="text-sm text-gray-600">${item.price.toFixed(2)} each</p>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem(item.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Continue Shopping */}
        <div className="flex justify-between items-center">
          <Link href="/category/diagnostic">
            <Button variant="outline">← Continue Shopping</Button>
          </Link>
          <Button variant="outline" onClick={() => dispatch({ type: "CLEAR_CART" })}>
            Clear Cart
          </Button>
        </div>
      </div>

      {/* Order Summary */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Shipping</span>
              <span className="font-medium">
                {shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Tax</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>

            <Separator />

            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <Link href="/checkout">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4">Proceed to Checkout</Button>
            </Link>
          </CardContent>
        </Card>

        {/* Promo Code */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Promo Code</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Enter promo code" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} />
            <Button variant="outline" className="w-full bg-transparent">
              Apply Code
            </Button>
          </CardContent>
        </Card>

        {/* Shipping Calculator */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Shipping Calculator</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="ZIP Code" />
            <Button variant="outline" className="w-full bg-transparent">
              Calculate Shipping
            </Button>
            <p className="text-sm text-gray-600">Free shipping on orders over $100</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

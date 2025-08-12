"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, ShoppingCart, Share2, Truck, Shield, Award, Plus, Minus } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { type Product, useCart } from "@/lib/cart-context"

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const { dispatch } = useCart()

  const images = [product.image, product.image, product.image, product.image]

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch({ type: "ADD_TO_CART", product })
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-12 mb-16">
      {/* Product Images */}
      <div className="space-y-4">
        <div className="relative bg-gray-50 rounded-lg overflow-hidden">
          <img
            src={images[selectedImage] || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-96 object-cover"
          />
          <Button size="sm" variant="secondary" className="absolute top-4 right-4">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`relative bg-gray-50 rounded-lg overflow-hidden border-2 ${
                selectedImage === index ? "border-blue-600" : "border-transparent"
              }`}
            >
              <img
                src={image || "/placeholder.svg"}
                alt={`Product view ${index + 1}`}
                className="w-full h-20 object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <p className="text-blue-600 font-medium mb-2">{product.brand}</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

          <div className="flex items-center space-x-4 mb-4">
            <div className="flex text-yellow-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < Math.floor(product.rating) ? "" : "text-gray-300"}>
                  ★
                </span>
              ))}
            </div>
            <span className="text-gray-600">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          <div className="flex items-center space-x-4 mb-6">
            <span className="text-3xl font-bold text-gray-900">${product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                <Badge className="bg-red-500 text-white">
                  Save ${(product.originalPrice - product.price).toFixed(0)}
                </Badge>
              </>
            )}
          </div>

          <div className="flex gap-2 mb-6">
            {product.certifications.map((cert) => (
              <Badge key={cert} variant="outline">
                {cert} Approved
              </Badge>
            ))}
            <Badge className={product.inStock ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
              {product.inStock ? "In Stock" : "Out of Stock"}
            </Badge>
          </div>
        </div>

        <Separator />

        {/* Product Options */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Minus className="w-4 h-4" />
              </Button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <Button variant="outline" size="sm" onClick={() => setQuantity(quantity + 1)}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <Separator />

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            size="lg"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            disabled={!product.inStock}
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </Button>
          <Button size="lg" variant="outline" className="w-full bg-transparent">
            <Heart className="w-5 h-5 mr-2" />
            Add to Wishlist
          </Button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 pt-6">
          <div className="text-center">
            <Truck className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm font-medium">Free Shipping</p>
            <p className="text-xs text-gray-600">Orders over $100</p>
          </div>
          <div className="text-center">
            <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm font-medium">2 Year Warranty</p>
            <p className="text-xs text-gray-600">Full coverage</p>
          </div>
          <div className="text-center">
            <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm font-medium">Expert Support</p>
            <p className="text-xs text-gray-600">24/7 available</p>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="lg:col-span-2 mt-16">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({product.reviews})</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Product Description</h3>
                <div className="prose max-w-none text-gray-700">
                  <p className="mb-4">{product.description}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="specifications" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Technical Specifications</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Specifications</h4>
                    <dl className="space-y-2 text-sm">
                      {product.specifications &&
                        Object.entries(product.specifications).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <dt className="text-gray-600">{key}:</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                    </dl>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certifications" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Certifications & Compliance</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    {product.certifications.map((cert) => (
                      <div key={cert} className="flex items-center space-x-3">
                        <Badge className="bg-blue-100 text-blue-800">{cert}</Badge>
                        <div>
                          <p className="font-medium">{cert} Approved</p>
                          <p className="text-sm text-gray-600">Certified for medical use</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Customer Reviews</h3>
                <div className="space-y-6">
                  {[1, 2, 3].map((review) => (
                    <div key={review} className="border-b border-gray-200 pb-6 last:border-b-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <div className="flex text-yellow-400">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <span key={i}>★</span>
                              ))}
                            </div>
                            <span className="font-medium">Dr. Sarah Johnson</span>
                          </div>
                          <p className="text-sm text-gray-600">Verified Purchase • 2 weeks ago</p>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        Excellent product with crystal clear performance. The quality is as advertised and the build
                        feels premium. Highly recommended for professional use.
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

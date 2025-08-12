import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

export function ProductFilters() {
  return (
    <div className="space-y-6">
      {/* Active Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Active Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="flex items-center gap-1">
              In Stock
              <X className="w-3 h-3 cursor-pointer" />
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-1">
              $100 - $500
              <X className="w-3 h-3 cursor-pointer" />
            </Badge>
          </div>
          <Button variant="outline" size="sm" className="w-full bg-transparent">
            Clear All Filters
          </Button>
        </CardContent>
      </Card>

      {/* Price Range */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Price Range</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider defaultValue={[100, 500]} max={2000} min={0} step={10} className="w-full" />
          <div className="flex justify-between text-sm text-gray-600">
            <span>$0</span>
            <span>$2,000+</span>
          </div>
        </CardContent>
      </Card>

      {/* Availability */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Availability</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox id="in-stock" defaultChecked />
            <label htmlFor="in-stock" className="text-sm font-medium">
              In Stock (1,156)
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="pre-order" />
            <label htmlFor="pre-order" className="text-sm font-medium">
              Pre-order (91)
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Brand */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Brand</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {["3M", "Philips", "GE Healthcare", "Medtronic", "Siemens"].map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox id={brand.toLowerCase()} />
              <label htmlFor={brand.toLowerCase()} className="text-sm font-medium">
                {brand}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Rating */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Customer Rating</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <Checkbox id={`rating-${rating}`} />
              <label htmlFor={`rating-${rating}`} className="text-sm font-medium flex items-center">
                <div className="flex text-yellow-400 mr-2">
                  {Array.from({ length: rating }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                  {Array.from({ length: 5 - rating }).map((_, i) => (
                    <span key={i} className="text-gray-300">
                      ★
                    </span>
                  ))}
                </div>
                & Up
              </label>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

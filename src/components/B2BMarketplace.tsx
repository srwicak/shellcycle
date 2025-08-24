import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ShoppingCart, Package, Truck, Award, FileText, Star, 
  CheckCircle, Clock, Plus, Search, Filter
} from 'lucide-react';

export function B2BMarketplace() {
  const [searchTerm, setSearchTerm] = useState('');
  const [cartCount, setCartCount] = useState(2);

  const products = [
    {
      id: 1,
      name: 'Premium Shell-derived CaCO₃',
      purity: '99.2%',
      price: 'Rp 15,000',
      unit: 'per KG',
      minOrder: '100 KG',
      certification: 'ISO 14001',
      source: 'Muara Angke Shells',
      inStock: true,
      rating: 4.8,
      description: 'High-purity calcium carbonate from processed seafood shells'
    },
    {
      id: 2,
      name: 'Industrial Grade Shell CaCO₃',
      purity: '98.5%',
      price: 'Rp 12,500',
      unit: 'per KG',
      minOrder: '500 KG',
      certification: 'Green Cert',
      source: 'Jakarta Bay Shells',
      inStock: true,
      rating: 4.6,
      description: 'Cost-effective solution for construction applications'
    },
    {
      id: 3,
      name: 'Pharmaceutical Grade CaCO₃',
      purity: '99.9%',
      price: 'Rp 25,000',
      unit: 'per KG',
      minOrder: '50 KG',
      certification: 'GMP Certified',
      source: 'Premium Shell Sources',
      inStock: false,
      rating: 4.9,
      description: 'Ultra-pure grade for pharmaceutical and cosmetic use'
    }
  ];

  const orders = [
    {
      id: 'ORD-2024-001',
      product: 'Premium Shell-derived CaCO₃',
      quantity: '500 KG',
      amount: 'Rp 7,500,000',
      status: 'delivered',
      date: '2024-03-15',
      tracking: 'TRK123456789'
    },
    {
      id: 'ORD-2024-002',
      product: 'Industrial Grade Shell CaCO₃',
      quantity: '1,000 KG',
      amount: 'Rp 12,500,000',
      status: 'in_transit',
      date: '2024-03-18',
      tracking: 'TRK987654321'
    },
    {
      id: 'ORD-2024-003',
      product: 'Premium Shell-derived CaCO₃',
      quantity: '250 KG',
      amount: 'Rp 3,750,000',
      status: 'processing',
      date: '2024-03-20',
      tracking: 'Processing'
    }
  ];

  return (
    <div className="p-4">
      <Tabs defaultValue="products" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="orders">My Orders</TabsTrigger>
          <TabsTrigger value="contracts">Contracts</TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-4">
          {/* Search and Filter */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-green-200 focus:border-green-400"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-1" />
              Filter
            </Button>
            <Button size="sm" className="bg-green-600 hover:bg-green-700 relative">
              <ShoppingCart className="w-4 h-4 mr-1" />
              Cart
              {cartCount > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full p-0 flex items-center justify-center">
                  {cartCount}
                </Badge>
              )}
            </Button>
          </div>

          {/* Products Grid */}
          <div className="space-y-4">
            {products.map((product) => (
              <Card key={product.id} className={!product.inStock ? 'opacity-75' : ''}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-green-800 flex items-center gap-2">
                        {product.name}
                        <Badge className="bg-green-100 text-green-700 text-xs">
                          {product.certification}
                        </Badge>
                      </CardTitle>
                      <CardDescription className="mt-1">
                        {product.description}
                      </CardDescription>
                    </div>
                    {!product.inStock && (
                      <Badge variant="secondary" className="bg-gray-100 text-gray-600">
                        Out of Stock
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-600">Purity</p>
                      <p className="font-semibold text-green-700">{product.purity}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Min Order</p>
                      <p className="font-semibold">{product.minOrder}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Source</p>
                      <p className="font-semibold text-blue-700">{product.source}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Rating</p>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{product.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-green-700">
                        {product.price}
                        <span className="text-sm font-normal text-gray-600 ml-1">{product.unit}</span>
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        disabled={!product.inStock}
                      >
                        View Details
                      </Button>
                      <Button 
                        size="sm" 
                        className="bg-green-600 hover:bg-green-700"
                        disabled={!product.inStock}
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Certification Info */}
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-800">
                <Award className="w-5 h-5" />
                Quality Assurance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-blue-700">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>All products are eco-certified and traceable to source</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Quality testing reports available for every batch</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Competitive pricing with stable long-term contracts</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          <div className="space-y-3">
            {orders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">Order #{order.id}</p>
                        <Badge 
                          className={
                            order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'in_transit' ? 'bg-blue-100 text-blue-700' :
                            'bg-yellow-100 text-yellow-700'
                          }
                        >
                          {order.status === 'delivered' ? 'Delivered' :
                           order.status === 'in_transit' ? 'In Transit' :
                           'Processing'}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{order.product}</p>
                      <p className="text-xs text-gray-500">Ordered on {order.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-700">{order.amount}</p>
                      <p className="text-xs text-gray-600">{order.quantity}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {order.status === 'delivered' && (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      )}
                      {order.status === 'in_transit' && (
                        <Truck className="w-4 h-4 text-blue-600" />
                      )}
                      {order.status === 'processing' && (
                        <Clock className="w-4 h-4 text-yellow-600" />
                      )}
                      <span className="text-sm text-gray-600">
                        Tracking: {order.tracking}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Track Order
                      </Button>
                      {order.status === 'delivered' && (
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          Reorder
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <Card className="bg-gradient-to-r from-green-600/10 to-emerald-600/10 border-green-200">
            <CardHeader>
              <CardTitle className="text-green-800">Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-700">3</div>
                  <div className="text-xs text-green-600">Total Orders</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-700">1,750 KG</div>
                  <div className="text-xs text-green-600">Total Quantity</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-700">Rp 23.7M</div>
                  <div className="text-xs text-green-600">Total Value</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contracts" className="space-y-4">
          {/* Long-term Contracts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Long-term Supply Contracts</CardTitle>
              <CardDescription>Secure stable pricing with long-term agreements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border border-green-200 rounded-lg bg-green-50">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold text-green-800">Annual CaCO₃ Supply Contract</p>
                    <p className="text-sm text-green-600">Premium Grade • 12 months</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Active</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Monthly Quantity:</p>
                    <p className="font-semibold">2,000 KG</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Contract Price:</p>
                    <p className="font-semibold">Rp 13,500/KG</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Start Date:</p>
                    <p className="font-semibold">Jan 1, 2024</p>
                  </div>
                  <div>
                    <p className="text-gray-600">End Date:</p>
                    <p className="font-semibold">Dec 31, 2024</p>
                  </div>
                </div>
              </div>

              <Button className="w-full" variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Request New Contract
              </Button>
            </CardContent>
          </Card>

          {/* Contract Benefits */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Contract Benefits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">Guaranteed Supply</p>
                    <p className="text-xs text-gray-600">Priority allocation and consistent quality</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Stable Pricing</p>
                    <p className="text-xs text-gray-600">Fixed rates protected from market volatility</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <FileText className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium">Complete Traceability</p>
                    <p className="text-xs text-gray-600">Full documentation from source to delivery</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
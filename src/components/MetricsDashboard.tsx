import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  MapPin, TrendingUp, Leaf, Factory, Users, Download, 
  Share2, Award, Target, BarChart3, Globe, Zap, 
  Calendar, FileText, Camera, Heart, ThumbsUp
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function MetricsDashboard() {
  const [selectedRegion, setSelectedRegion] = useState('jakarta');
  const [timeframe, setTimeframe] = useState('month');

  const regionalData = {
    jakarta: {
      name: 'Jakarta Region',
      totalWaste: '12.4',
      co2Reduced: '28.6',
      activeBusinesses: 456,
      industries: 23,
      locations: [
        { name: 'Muara Angke', waste: '4.2 tons', businesses: 156, active: true },
        { name: 'Pluit', waste: '3.1 tons', businesses: 98, active: true },
        { name: 'Ancol', waste: '2.8 tons', businesses: 87, active: true },
        { name: 'Kelapa Gading', waste: '2.3 tons', businesses: 115, active: false }
      ]
    },
    banten: {
      name: 'Banten Region',
      totalWaste: '8.7',
      co2Reduced: '19.2',
      activeBusinesses: 234,
      industries: 12,
      locations: [
        { name: 'Tangerang', waste: '3.5 tons', businesses: 89, active: true },
        { name: 'Serang', waste: '2.8 tons', businesses: 67, active: true },
        { name: 'Cilegon', waste: '2.4 tons', businesses: 78, active: false }
      ]
    }
  };

  const impactMetrics = {
    totalWasteProcessed: '245.6',
    co2EmissionsReduced: '567.8',
    limestoneEquivalent: '1,234',
    treesEquivalent: '2,890',
    energySaved: '45.2',
    waterSaved: '12.8'
  };

  const monthlyTrends = [
    { month: 'Jan', waste: 18.2, co2: 42.1, businesses: 234 },
    { month: 'Feb', waste: 22.8, co2: 48.6, businesses: 267 },
    { month: 'Mar', waste: 28.5, co2: 61.4, businesses: 298 }
  ];

  const ecosystemImpact = [
    {
      category: 'Marine Life Protection',
      value: '89%',
      description: 'Reduction in shell waste entering waterways',
      icon: '🐠'
    },
    {
      category: 'Quarry Impact Reduction',
      value: '1,234 tons',
      description: 'Limestone mining avoided',
      icon: '⛏️'
    },
    {
      category: 'Carbon Footprint',
      value: '567.8 tons CO₂',
      description: 'Greenhouse gases prevented',
      icon: '🌍'
    },
    {
      category: 'Circular Economy',
      value: '94% efficiency',
      description: 'Waste to resource conversion rate',
      icon: '♻️'
    }
  ];

  const socialMedia = [
    {
      platform: 'Instagram',
      handle: '@sarisseafood',
      followers: '2.4K',
      engagement: '12.5%',
      ecoBadge: 'Eco Warrior'
    },
    {
      platform: 'Facebook',
      handle: 'Sari Seafood Restaurant',
      followers: '1.8K',
      engagement: '8.9%',
      ecoBadge: 'Green Business'
    }
  ];

  return (
    <div className="p-4">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 text-xs">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="regional">Regional</TabsTrigger>
          <TabsTrigger value="impact">Impact</TabsTrigger>
          <TabsTrigger value="social">Social</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Key Metrics Summary */}
          <Card className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-6 h-6" />
                Regional Impact Summary
              </CardTitle>
              <CardDescription className="text-green-100">
                Real-time environmental metrics across Jakarta & Banten
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{impactMetrics.totalWasteProcessed}</div>
                  <div className="text-green-100 text-sm">Tons Processed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{impactMetrics.co2EmissionsReduced}</div>
                  <div className="text-green-100 text-sm">Tons CO₂ Saved</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Monthly Performance */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-green-800">Monthly Performance Trends</CardTitle>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant={timeframe === 'month' ? 'default' : 'outline'}
                    onClick={() => setTimeframe('month')}
                  >
                    Month
                  </Button>
                  <Button 
                    size="sm" 
                    variant={timeframe === 'year' ? 'default' : 'outline'}
                    onClick={() => setTimeframe('year')}
                  >
                    Year
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyTrends.map((month, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">{month.month} 2024</p>
                        <p className="text-xs text-gray-600">{month.businesses} active businesses</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-700">{month.waste} tons</p>
                      <p className="text-xs text-blue-600">{month.co2} CO₂ saved</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Live Environmental Indicators */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Zap className="w-5 h-5" />
                Live Environmental Indicators
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-blue-700">Water Quality Index</span>
                    <Badge className="bg-blue-100 text-blue-700">Good</Badge>
                  </div>
                  <Progress value={82} className="mb-2" />
                  <p className="text-xs text-blue-600">82% improvement in coastal areas</p>
                </div>
                
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-green-700">Air Quality</span>
                    <Badge className="bg-green-100 text-green-700">Excellent</Badge>
                  </div>
                  <Progress value={94} className="mb-2" />
                  <p className="text-xs text-green-600">94% CO₂ reduction achieved</p>
                </div>

                <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-purple-700">Biodiversity Index</span>
                    <Badge className="bg-purple-100 text-purple-700">Rising</Badge>
                  </div>
                  <Progress value={76} className="mb-2" />
                  <p className="text-xs text-purple-600">Marine ecosystem recovery</p>
                </div>

                <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-orange-700">Waste Diversion</span>
                    <Badge className="bg-orange-100 text-orange-700">Optimal</Badge>
                  </div>
                  <Progress value={89} className="mb-2" />
                  <p className="text-xs text-orange-600">89% diverted from landfills</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="regional" className="space-y-4">
          {/* Regional Selector */}
          <div className="flex gap-2">
            <Button 
              size="sm" 
              variant={selectedRegion === 'jakarta' ? 'default' : 'outline'}
              onClick={() => setSelectedRegion('jakarta')}
              className="flex-1"
            >
              Jakarta Region
            </Button>
            <Button 
              size="sm" 
              variant={selectedRegion === 'banten' ? 'default' : 'outline'}
              onClick={() => setSelectedRegion('banten')}
              className="flex-1"
            >
              Banten Region
            </Button>
          </div>

          {/* Interactive Map */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Regional Collection Points</CardTitle>
              <CardDescription>
                Real-time waste collection data with location tracking
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1722082839885-49f018c75614?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYWthcnRhJTIwaW5kb25lc2lhJTIwbWFwJTIwc2F0ZWxsaXRlfGVufDF8fHx8MTc1NTc3NDA3MHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Jakarta Region Map"
                  className="w-full h-48 object-cover rounded-lg"
                />
                
                {/* Overlay markers */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {/* Muara Angke Point */}
                    <div className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse border-2 border-white shadow-lg"></div>
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                        <div className="bg-white px-2 py-1 rounded text-xs font-medium shadow-lg">
                          Muara Angke
                        </div>
                      </div>
                    </div>
                    
                    {/* Pluit Point */}
                    <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse border-2 border-white shadow-lg"></div>
                    </div>
                    
                    {/* Ancol Point */}
                    <div className="absolute top-2/5 right-1/3 transform translate-x-1/2 -translate-y-1/2">
                      <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse border-2 border-white shadow-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 text-center">
                <Badge className="bg-red-100 text-red-700">
                  🔴 Active Collection Points • Live Data
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Location Details */}
          <div className="space-y-3">
            <h3 className="font-semibold text-green-800">
              {regionalData[selectedRegion].name} - Collection Points
            </h3>
            {regionalData[selectedRegion].locations.map((location, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        location.active ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        <MapPin className={`w-5 h-5 ${
                          location.active ? 'text-green-600' : 'text-gray-400'
                        }`} />
                      </div>
                      <div>
                        <p className="font-medium">{location.name}</p>
                        <p className="text-sm text-gray-600">{location.businesses} businesses</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-700">{location.waste}</p>
                      <Badge 
                        className={location.active ? 
                          'bg-green-100 text-green-700' : 
                          'bg-gray-100 text-gray-600'
                        }
                      >
                        {location.active ? 'Active' : 'Scheduled'}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Regional Summary */}
          <Card className="bg-gradient-to-r from-blue-600/10 to-green-600/10 border-blue-200">
            <CardHeader>
              <CardTitle className="text-green-800">
                {regionalData[selectedRegion].name} Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-green-700">
                    {regionalData[selectedRegion].totalWaste} tons
                  </div>
                  <div className="text-xs text-green-600">Total Waste Collected</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-blue-700">
                    {regionalData[selectedRegion].co2Reduced} tons
                  </div>
                  <div className="text-xs text-blue-600">CO₂ Emissions Reduced</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-purple-700">
                    {regionalData[selectedRegion].activeBusinesses}
                  </div>
                  <div className="text-xs text-purple-600">Active Businesses</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-orange-700">
                    {regionalData[selectedRegion].industries}
                  </div>
                  <div className="text-xs text-orange-600">Partner Industries</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="impact" className="space-y-4">
          {/* Environmental Impact Tracker */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Leaf className="w-5 h-5" />
                Environmental Impact Tracker
              </CardTitle>
              <CardDescription>
                Comprehensive environmental benefits from shell waste recycling
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {ecosystemImpact.map((impact, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg bg-gradient-to-r from-green-50 to-blue-50">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{impact.icon}</div>
                      <div>
                        <p className="font-medium text-green-800">{impact.category}</p>
                        <p className="text-sm text-gray-600">{impact.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-700">{impact.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* CO₂ Comparison */}
          <Card className="bg-gradient-to-r from-green-600/10 to-emerald-600/10 border-green-200">
            <CardHeader>
              <CardTitle className="text-green-800">CO₂ Impact vs Limestone Mining</CardTitle>
              <CardDescription>
                Environmental benefits compared to traditional limestone extraction
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                  <div>
                    <p className="font-medium text-green-800">Shell Recycling Process</p>
                    <p className="text-sm text-green-600">Current ShellCycle method</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-700">2.1 kg CO₂/ton</p>
                    <Badge className="bg-green-100 text-green-700">Clean Energy</Badge>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <p className="font-medium text-red-800">Limestone Mining</p>
                    <p className="text-sm text-red-600">Traditional extraction method</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-red-700">890 kg CO₂/ton</p>
                    <Badge className="bg-red-100 text-red-700">High Impact</Badge>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-700">99.76%</p>
                    <p className="text-sm text-blue-600">CO₂ Emission Reduction</p>
                    <p className="text-xs text-gray-600 mt-2">
                      Equivalent to planting {impactMetrics.treesEquivalent} trees annually
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resource Conservation */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Resource Conservation Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 border rounded-lg text-center">
                  <div className="text-lg font-bold text-blue-700">{impactMetrics.energySaved} MWh</div>
                  <div className="text-xs text-blue-600">Energy Saved</div>
                  <div className="text-xs text-gray-500">vs mining operations</div>
                </div>
                <div className="p-3 border rounded-lg text-center">
                  <div className="text-lg font-bold text-green-700">{impactMetrics.waterSaved} ML</div>
                  <div className="text-xs text-green-600">Water Conserved</div>
                  <div className="text-xs text-gray-500">processing efficiency</div>
                </div>
                <div className="p-3 border rounded-lg text-center">
                  <div className="text-lg font-bold text-purple-700">{impactMetrics.limestoneEquivalent} tons</div>
                  <div className="text-xs text-purple-600">Limestone Replaced</div>
                  <div className="text-xs text-gray-500">mining avoided</div>
                </div>
                <div className="p-3 border rounded-lg text-center">
                  <div className="text-lg font-bold text-orange-700">156 ha</div>
                  <div className="text-xs text-orange-600">Land Preserved</div>
                  <div className="text-xs text-gray-500">from quarrying</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Generate Impact Report */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <FileText className="w-5 h-5" />
                Generate Impact Report
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full bg-green-600 hover:bg-green-700">
                <Download className="w-4 h-4 mr-2" />
                Download Environmental Impact Report
              </Button>
              <Button className="w-full" variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Share Impact Story
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-4">
          {/* Eco Badges */}
          <Card className="bg-gradient-to-r from-yellow-400/20 to-green-500/20 border-yellow-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Award className="w-5 h-5 text-yellow-600" />
                Your Eco Achievements
              </CardTitle>
              <CardDescription>Share your environmental impact on social media</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">🏆</div>
                    <div>
                      <p className="font-medium">Eco Warrior Badge</p>
                      <p className="text-xs text-gray-600">156 KG waste collected</p>
                    </div>
                  </div>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    <Camera className="w-4 h-4 mr-1" />
                    Share
                  </Button>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">🌱</div>
                    <div>
                      <p className="font-medium">Green Business Leader</p>
                      <p className="text-xs text-gray-600">Top 3 this month</p>
                    </div>
                  </div>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <Camera className="w-4 h-4 mr-1" />
                    Share
                  </Button>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">🌍</div>
                    <div>
                      <p className="font-medium">CO₂ Reduction Champion</p>
                      <p className="text-xs text-gray-600">2.3 tons CO₂ saved</p>
                    </div>
                  </div>
                  <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                    <Camera className="w-4 h-4 mr-1" />
                    Share
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Social Media Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Social Media Impact</CardTitle>
              <CardDescription>Your eco-branding performance across platforms</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {socialMedia.map((platform, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Share2 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">{platform.platform}</p>
                      <p className="text-xs text-gray-600">{platform.handle}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-blue-700">{platform.followers}</p>
                    <p className="text-xs text-gray-500">{platform.engagement} engagement</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Shareable Content */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Create Shareable Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-green-800">Monthly Impact Story</h4>
                  <Badge className="bg-green-100 text-green-700">Ready</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  "This month, Sari Seafood Restaurant prevented 2.3 tons of CO₂ emissions by recycling shell waste with ShellCycle! 🌍♻️ #EcoWarrior #SustainableBusiness"
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-pink-600 hover:bg-pink-700">
                    <Heart className="w-4 h-4 mr-1" />
                    Instagram
                  </Button>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <ThumbsUp className="w-4 h-4 mr-1" />
                    Facebook
                  </Button>
                  <Button size="sm" variant="outline">
                    <Share2 className="w-4 h-4 mr-1" />
                    WhatsApp
                  </Button>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-blue-800">Achievement Unlocked</h4>
                  <Badge className="bg-yellow-100 text-yellow-700">New!</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  "🏆 Achieved Eco Warrior status! Our restaurant has collected 156 KG of shell waste, helping protect Jakarta's marine ecosystem. #GreenBusiness #CircularEconomy"
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    <Camera className="w-4 h-4 mr-1" />
                    Create Post
                  </Button>
                  <Button size="sm" variant="outline">
                    <Share2 className="w-4 h-4 mr-1" />
                    Share Story
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Brand Recognition */}
          <Card className="bg-gradient-to-r from-purple-600/10 to-pink-600/10 border-purple-200">
            <CardHeader>
              <CardTitle className="text-purple-800">Brand Recognition Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-700">+34%</div>
                  <div className="text-xs text-purple-600">Brand Awareness</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-pink-700">+28%</div>
                  <div className="text-xs text-pink-600">Customer Loyalty</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-700">+15%</div>
                  <div className="text-xs text-blue-600">Revenue Growth</div>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-3 text-center">
                Data shows eco-certified businesses see improved customer engagement
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
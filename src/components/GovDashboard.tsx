import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BarChart3, TrendingUp, Download, FileText, MapPin, 
  Calendar, Target, Leaf, Factory, Users
} from 'lucide-react';

export function GovDashboard() {
  const regionStats = {
    totalWaste: '2,847',
    co2Reduced: '12.4',
    activeBusinesses: '156',
    monthlyGrowth: '+23%'
  };

  const monthlyData = [
    { month: 'Jan', waste: 2134, businesses: 145 },
    { month: 'Feb', waste: 2456, businesses: 152 },
    { month: 'Mar', waste: 2847, businesses: 156 },
  ];

  const topPerformers = [
    { name: 'Warung Bu Indira', waste: '324 KG', district: 'Muara Angke' },
    { name: 'Seafood Pak Joko', waste: '289 KG', district: 'Muara Angke' },
    { name: 'Sari Seafood Restaurant', waste: '256 KG', district: 'Muara Angke' },
  ];

  return (
    <div className="p-4">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-green-700">{regionStats.totalWaste}</p>
                    <p className="text-xs text-gray-600">KG Waste Collected</p>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-600">{regionStats.monthlyGrowth} this month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-blue-700">{regionStats.co2Reduced}</p>
                    <p className="text-xs text-gray-600">Tons CO₂ Reduced</p>
                  </div>
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <Target className="w-3 h-3 text-blue-600" />
                  <span className="text-xs text-blue-600">62% of annual target</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-purple-700">{regionStats.activeBusinesses}</p>
                    <p className="text-xs text-gray-600">Active Businesses</p>
                  </div>
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="w-3 h-3 text-purple-600" />
                  <span className="text-xs text-purple-600">+11 new this month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-orange-700">8</p>
                    <p className="text-xs text-gray-600">Partner Industries</p>
                  </div>
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <Factory className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <Badge className="bg-orange-100 text-orange-700 text-xs">Active</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Regional Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Regional Performance - Muara Angke</CardTitle>
              <CardDescription>Real-time waste collection monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium">North Jakarta District</p>
                      <p className="text-xs text-gray-600">Primary collection area</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Active</Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="text-center p-3 border rounded-lg">
                    <div className="font-bold text-green-700">94%</div>
                    <div className="text-xs text-gray-600">Compliance Rate</div>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="font-bold text-blue-700">2.3x</div>
                    <div className="text-xs text-gray-600">Efficiency Gain</div>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="font-bold text-purple-700">156</div>
                    <div className="text-xs text-gray-600">SME Partners</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Performing Businesses */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Top Performing Businesses</CardTitle>
              <CardDescription>Leading contributors this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topPerformers.map((business, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-yellow-700">#{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{business.name}</p>
                        <p className="text-xs text-gray-600">{business.district}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">{business.waste}</p>
                      <p className="text-xs text-gray-500">collected</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          {/* Monthly Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Monthly Trends</CardTitle>
              <CardDescription>Waste collection and business participation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyData.map((data, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{data.month} 2024</p>
                        <p className="text-xs text-gray-600">{data.businesses} active businesses</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-700">{data.waste}</p>
                      <p className="text-xs text-gray-500">KG collected</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* ESG Compliance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">ESG Compliance Metrics</CardTitle>
              <CardDescription>Environmental, Social & Governance indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium text-green-800">Environmental Impact</p>
                    <p className="text-xs text-green-600">CO₂ reduction & waste diversion</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Excellent</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-blue-800">Social Engagement</p>
                    <p className="text-xs text-blue-600">Community participation & education</p>
                  </div>
                  <Badge className="bg-blue-100 text-blue-700">Good</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div>
                    <p className="font-medium text-purple-800">Governance Standards</p>
                    <p className="text-xs text-purple-600">Transparency & compliance</p>
                  </div>
                  <Badge className="bg-purple-100 text-purple-700">Excellent</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          {/* Report Generation */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Generate Reports</CardTitle>
              <CardDescription>Download comprehensive reports for stakeholders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Monthly Waste Collection Report</p>
                      <p className="text-xs text-gray-600">March 2024 • PDF Format</p>
                    </div>
                  </div>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium">ESG Compliance Summary</p>
                      <p className="text-xs text-gray-600">Q1 2024 • Excel Format</p>
                    </div>
                  </div>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Leaf className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="font-medium">Environmental Impact Analysis</p>
                      <p className="text-xs text-gray-600">March 2024 • PDF Format</p>
                    </div>
                  </div>
                  <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Report Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Automated Reporting</CardTitle>
              <CardDescription>Schedule regular report generation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Weekly Collection Summary</p>
                    <p className="text-xs text-gray-600">Every Monday at 9:00 AM</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Monthly ESG Report</p>
                    <p className="text-xs text-gray-600">1st of every month</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Quarterly Impact Analysis</p>
                    <p className="text-xs text-gray-600">End of each quarter</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
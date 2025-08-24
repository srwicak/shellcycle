import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Calendar, Clock, MapPin, Package, Truck, Plus, 
  CheckCircle, AlertCircle, Timer, Phone
} from 'lucide-react';

export function WasteCollection() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [wasteAmount, setWasteAmount] = useState('');

  const upcomingPickups = [
    {
      id: 1,
      date: 'Tomorrow',
      time: '10:00 AM',
      amount: '30 KG (estimated)',
      status: 'confirmed',
      address: 'Sari Seafood Restaurant, Muara Angke'
    },
    {
      id: 2,
      date: 'Jan 25, 2024',
      time: '2:00 PM',
      amount: '25 KG (estimated)',
      status: 'pending',
      address: 'Sari Seafood Restaurant, Muara Angke'
    }
  ];

  const recentPickups = [
    {
      id: 1,
      date: 'Jan 20, 2024',
      time: '10:30 AM',
      amount: '28 KG',
      earnings: 'Rp 56,000',
      points: '56 pts',
      status: 'completed'
    },
    {
      id: 2,
      date: 'Jan 18, 2024',
      time: '2:15 PM',
      amount: '22 KG',
      earnings: 'Rp 44,000',
      points: '44 pts',
      status: 'completed'
    },
    {
      id: 3,
      date: 'Jan 15, 2024',
      time: '9:00 AM',
      amount: '35 KG',
      earnings: 'Rp 70,000',
      points: '70 pts',
      status: 'completed'
    }
  ];

  return (
    <div className="p-4">
      <Tabs defaultValue="request" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="request">New Request</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="request" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Plus className="w-5 h-5" />
                Request Shell Waste Pickup
              </CardTitle>
              <CardDescription>
                Schedule a convenient time for our team to collect your shell waste
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Waste Amount */}
              <div className="space-y-2">
                <Label htmlFor="amount">Estimated Amount (KG)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="e.g., 25"
                  value={wasteAmount}
                  onChange={(e) => setWasteAmount(e.target.value)}
                  className="border-green-200 focus:border-green-400"
                />
              </div>

              {/* Date Selection */}
              <div className="space-y-2">
                <Label htmlFor="date">Preferred Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="border-green-200 focus:border-green-400"
                />
              </div>

              {/* Time Selection */}
              <div className="space-y-2">
                <Label htmlFor="time">Preferred Time</Label>
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    variant={selectedTime === 'morning' ? 'default' : 'outline'}
                    onClick={() => setSelectedTime('morning')}
                    className="text-sm"
                  >
                    9-12 AM
                  </Button>
                  <Button
                    variant={selectedTime === 'afternoon' ? 'default' : 'outline'}
                    onClick={() => setSelectedTime('afternoon')}
                    className="text-sm"
                  >
                    1-4 PM
                  </Button>
                  <Button
                    variant={selectedTime === 'evening' ? 'default' : 'outline'}
                    onClick={() => setSelectedTime('evening')}
                    className="text-sm"
                  >
                    5-7 PM
                  </Button>
                </div>
              </div>

              {/* Address Confirmation */}
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-green-800">Pickup Address</p>
                      <p className="text-sm text-green-600">
                        Sari Seafood Restaurant<br />
                        Jl. Muara Angke No. 123<br />
                        Muara Angke, Jakarta Utara
                      </p>
                      <Button variant="link" className="p-0 h-auto text-green-600">
                        Change address
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Estimated Earnings */}
              {wasteAmount && (
                <Card className="bg-gradient-to-r from-green-600/10 to-emerald-600/10 border-green-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-green-800">Estimated Earnings</p>
                        <p className="text-sm text-green-600">{wasteAmount} KG × Rp 2,000/KG</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-green-700">
                          Rp {(parseInt(wasteAmount || '0') * 2000).toLocaleString()}
                        </p>
                        <p className="text-sm text-green-600">
                          +{parseInt(wasteAmount || '0')} points
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <Button 
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                size="lg"
              >
                Schedule Pickup
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="space-y-3">
            {upcomingPickups.map((pickup) => (
              <Card key={pickup.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Truck className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium">{pickup.date}</p>
                          <Badge 
                            variant={pickup.status === 'confirmed' ? 'default' : 'secondary'}
                            className={pickup.status === 'confirmed' ? 'bg-green-100 text-green-700' : ''}
                          >
                            {pickup.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Clock className="w-4 h-4" />
                            <span>{pickup.time}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Package className="w-4 h-4" />
                            <span>{pickup.amount}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span className="text-xs">{pickup.address}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button size="sm" variant="outline" className="text-xs">
                        <Phone className="w-3 h-3 mr-1" />
                        Call Driver
                      </Button>
                      {pickup.status === 'pending' && (
                        <Button size="sm" variant="ghost" className="text-xs text-red-600">
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {upcomingPickups.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-medium text-gray-800 mb-2">No Upcoming Pickups</h3>
                <p className="text-sm text-gray-600 mb-4">Schedule your next pickup to start earning rewards</p>
                <Button size="sm">Schedule Now</Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <div className="space-y-3">
            {recentPickups.map((pickup) => (
              <Card key={pickup.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium">{pickup.date}</p>
                          <Badge className="bg-green-100 text-green-700">
                            Completed
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {pickup.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Package className="w-3 h-3" />
                              {pickup.amount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">{pickup.earnings}</p>
                      <p className="text-xs text-gray-500">{pickup.points}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Summary Stats */}
          <Card className="bg-gradient-to-r from-green-600/10 to-emerald-600/10 border-green-200">
            <CardHeader>
              <CardTitle className="text-green-800">This Month Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-700">156 KG</div>
                  <div className="text-xs text-green-600">Total Waste</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-700">Rp 312K</div>
                  <div className="text-xs text-green-600">Total Earned</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-700">6</div>
                  <div className="text-xs text-green-600">Pickups</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
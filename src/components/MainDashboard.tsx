import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  TrendingUp, Package, Coins, Calendar, Clock, Star, 
  Trophy, Target, ChevronRight, Plus, Leaf
} from 'lucide-react';

export function MainDashboard() {
  return (
    <div className="p-4 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Hello, Mrs. Sari! 👋</h2>
            <p className="text-green-100 text-sm">Ready to make a difference today?</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">1,247</div>
            <div className="text-green-100 text-xs">Total Points</div>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center">
            <div className="text-lg font-bold">156</div>
            <div className="text-green-100 text-xs">KG This Month</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold">Rp 312K</div>
            <div className="text-green-100 text-xs">Earned</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold">#3</div>
            <div className="text-green-100 text-xs">Leaderboard</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="font-semibold text-green-800 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <Button className="h-20 bg-white border-2 border-green-200 text-green-700 hover:bg-green-50 flex flex-col gap-2">
            <Plus className="w-6 h-6" />
            <span className="text-sm">Request Pickup</span>
          </Button>
          <Button className="h-20 bg-white border-2 border-green-200 text-green-700 hover:bg-green-50 flex flex-col gap-2">
            <Calendar className="w-6 h-6" />
            <span className="text-sm">Schedule Collection</span>
          </Button>
        </div>
      </div>

      {/* This Month's Progress */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-green-800">Monthly Progress</CardTitle>
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              78% Complete
            </Badge>
          </div>
          <CardDescription>Target: 200 KG shell waste collection</CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={78} className="mb-3" />
          <div className="flex justify-between text-sm text-green-600">
            <span>156 KG collected</span>
            <span>44 KG remaining</span>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-green-800">Recent Activity</h3>
          <Button variant="ghost" size="sm" className="text-green-600">
            View All <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        
        <div className="space-y-3">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Package className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Pickup Completed</p>
                    <p className="text-xs text-gray-600">25 KG shell waste • 2 hours ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">+50 pts</p>
                  <p className="text-xs text-gray-500">Rp 50K</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Achievement Unlocked!</p>
                    <p className="text-xs text-gray-600">Eco Warrior - 100+ KG collected</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="bg-amber-100 text-amber-700">New!</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Pickup Scheduled</p>
                    <p className="text-xs text-gray-600">Tomorrow 10:00 AM</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="border-blue-200 text-blue-700">
                    Pending
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Environmental Impact */}
      <Card className="bg-gradient-to-r from-green-600/10 to-emerald-600/10 border-green-200">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-green-800">
            <Leaf className="w-5 h-5" />
            Your Environmental Impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-white/60 rounded-lg">
              <div className="text-lg font-bold text-green-700">2.3 tons</div>
              <div className="text-xs text-green-600">CO₂ Reduced</div>
            </div>
            <div className="text-center p-3 bg-white/60 rounded-lg">
              <div className="text-lg font-bold text-green-700">456 KG</div>
              <div className="text-xs text-green-600">Total Recycled</div>
            </div>
          </div>
          <p className="text-xs text-green-600 mt-3 text-center">
            You've helped save the equivalent of 12 limestone quarries! 🌍
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
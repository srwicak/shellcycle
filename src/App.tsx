import { useState } from 'react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Progress } from './components/ui/progress';
import { 
  Eye, EyeOff, Phone, Lock, MapPin, Leaf, Home, Calendar, Gift, 
  BarChart3, ShoppingCart, Users, Truck, Clock, Star, Trophy,
  TrendingUp, Package, Coins, Bell, ChevronRight, Plus, Target, Activity
} from 'lucide-react';
import { MainDashboard } from './components/MainDashboard';
import { WasteCollection } from './components/WasteCollection';
import { RewardsSystem } from './components/RewardsSystem';
import { GovDashboard } from './components/GovDashboard';
import { B2BMarketplace } from './components/B2BMarketplace';
import { CommunityHub } from './components/CommunityHub';
import { MetricsDashboard } from './components/MetricsDashboard';
import shellCycleLogo from './sc.png';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [showPassword, setShowPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex flex-col">
        {/* Header with location */}
        <div className="flex items-center justify-center pt-8 pb-4 px-4">
          <div className="flex items-center text-green-600 gap-1">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Muara Angke, Jakarta</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center px-6 pb-8">
          {/* Logo and Welcome */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <img 
                src={shellCycleLogo} 
                alt="ShellCycle Logo" 
                className="h-20 w-auto"
              />
            </div>
            <h1 className="text-2xl font-bold text-green-800 mb-2">Welcome to ShellCycle!</h1>
            <p className="text-green-600 text-sm px-4">
              Turn your shell waste into environmental blessings and earn rewards
            </p>
          </div>

          {/* Login Card */}
          <Card className="w-full max-w-sm mx-auto shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-xl text-center text-green-800">Sign In</CardTitle>
              <CardDescription className="text-center text-green-600">
                Enter your phone number and password
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Phone Number Input */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-green-700">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500 w-4 h-4" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="08xx-xxxx-xxxx"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="pl-10 border-green-200 focus:border-green-400 focus:ring-green-400"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-green-700">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500 w-4 h-4" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 border-green-200 focus:border-green-400 focus:ring-green-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <button className="text-sm text-green-600 hover:text-green-800 underline">
                  Forgot password?
                </button>
              </div>

              {/* Login Button */}
              <Button 
                onClick={handleLogin}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-md"
                size="lg"
              >
                Sign In
              </Button>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-green-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-green-600">or</span>
                </div>
              </div>

              {/* Register Link */}
              <div className="text-center">
                <p className="text-sm text-green-600">
                  Don't have an account?{" "}
                  <button className="font-semibold text-green-700 hover:text-green-800 underline">
                    Register now
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Bottom Message */}
          <div className="mt-8 text-center px-4">
            <div className="flex items-center justify-center gap-2 text-green-600 mb-2">
              <Leaf className="w-4 h-4" />
              <span className="text-sm font-medium">For Mrs. Sari & Seafood Restaurants</span>
            </div>
            <p className="text-xs text-green-500">
              Join the eco-friendly movement and earn rewards from your shell waste
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pb-6 text-xs text-green-500">
          © 2024 ShellCycle • Muara Angke, Jakarta
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-green-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={shellCycleLogo} 
              alt="ShellCycle Logo" 
              className="h-8 w-auto"
            />
            <div>
              <p className="text-xs text-green-600">Muara Angke, Jakarta</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-green-600" />
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-xs font-medium text-green-800">S</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {activeTab === 'home' && <MainDashboard />}
        {activeTab === 'collection' && <WasteCollection />}
        {activeTab === 'rewards' && <RewardsSystem />}
        {activeTab === 'metrics' && <MetricsDashboard />}
        {activeTab === 'marketplace' && <B2BMarketplace />}
        {activeTab === 'community' && <CommunityHub />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-green-200 px-1 py-2">
        <div className="flex justify-around">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors ${
              activeTab === 'home' ? 'bg-green-100 text-green-700' : 'text-green-600'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="text-xs mt-1">Home</span>
          </button>
          <button
            onClick={() => setActiveTab('collection')}
            className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors ${
              activeTab === 'collection' ? 'bg-green-100 text-green-700' : 'text-green-600'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span className="text-xs mt-1">Pickup</span>
          </button>
          <button
            onClick={() => setActiveTab('rewards')}
            className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors ${
              activeTab === 'rewards' ? 'bg-green-100 text-green-700' : 'text-green-600'
            }`}
          >
            <Gift className="w-4 h-4" />
            <span className="text-xs mt-1">Rewards</span>
          </button>
          <button
            onClick={() => setActiveTab('metrics')}
            className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors ${
              activeTab === 'metrics' ? 'bg-green-100 text-green-700' : 'text-green-600'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span className="text-xs mt-1">Metrics</span>
          </button>
          <button
            onClick={() => setActiveTab('marketplace')}
            className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors ${
              activeTab === 'marketplace' ? 'bg-green-100 text-green-700' : 'text-green-600'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-xs mt-1">Market</span>
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors ${
              activeTab === 'community' ? 'bg-green-100 text-green-700' : 'text-green-600'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="text-xs mt-1">Community</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Trophy, Star, Gift, Crown, Medal, Target, 
  TrendingUp, Coins, Award, Zap
} from 'lucide-react';

export function RewardsSystem() {
  const achievements = [
    {
      id: 1,
      title: 'Eco Warrior',
      description: 'Collect 100+ KG of shell waste',
      icon: '🏆',
      progress: 156,
      target: 100,
      completed: true,
      points: 100
    },
    {
      id: 2,
      title: 'Monthly Champion',
      description: 'Top 3 in monthly leaderboard',
      icon: '👑',
      progress: 3,
      target: 3,
      completed: true,
      points: 150
    },
    {
      id: 3,
      title: 'Consistency Master',
      description: 'Complete 10 pickups in a month',
      icon: '⭐',
      progress: 6,
      target: 10,
      completed: false,
      points: 75
    },
    {
      id: 4,
      title: 'Green Pioneer',
      description: 'Save 5 tons of CO₂ emissions',
      icon: '🌱',
      progress: 2.3,
      target: 5,
      completed: false,
      points: 200
    }
  ];

  const leaderboard = [
    {
      rank: 1,
      name: 'Warung Bu Indira',
      points: 2847,
      wasteCollected: '324 KG',
      avatar: '👩'
    },
    {
      rank: 2,
      name: 'Seafood Pak Joko',
      points: 1892,
      wasteCollected: '289 KG',
      avatar: '👨'
    },
    {
      rank: 3,
      name: 'Sari Seafood Restaurant',
      points: 1247,
      wasteCollected: '156 KG',
      avatar: '👩',
      isCurrentUser: true
    },
    {
      rank: 4,
      name: 'Depot Bu Sinta',
      points: 986,
      wasteCollected: '124 KG',
      avatar: '👩'
    },
    {
      rank: 5,
      name: 'RM Bahari',
      points: 734,
      wasteCollected: '98 KG',
      avatar: '👨'
    }
  ];

  const rewardTiers = [
    {
      tier: 'Bronze',
      minPoints: 0,
      maxPoints: 499,
      benefits: ['Basic cashback', 'Monthly reports'],
      color: 'bg-orange-100 text-orange-700 border-orange-200'
    },
    {
      tier: 'Silver',
      minPoints: 500,
      maxPoints: 1499,
      benefits: ['1.2x cashback', 'Priority pickup', 'Eco certificates'],
      color: 'bg-gray-100 text-gray-700 border-gray-200'
    },
    {
      tier: 'Gold',
      minPoints: 1500,
      maxPoints: 2999,
      benefits: ['1.5x cashback', 'Free pickup', 'Marketing support'],
      color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      current: true
    },
    {
      tier: 'Platinum',
      minPoints: 3000,
      maxPoints: Infinity,
      benefits: ['2x cashback', 'Premium support', 'Partnership opportunities'],
      color: 'bg-purple-100 text-purple-700 border-purple-200'
    }
  ];

  return (
    <div className="p-4">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Points Balance */}
          <Card className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">1,247</CardTitle>
                  <CardDescription className="text-yellow-100">ShellCycle Points</CardDescription>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Coins className="w-6 h-6" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-sm">
                  <span className="text-yellow-100">Lifetime Earnings:</span>
                  <span className="font-semibold ml-2">Rp 625,000</span>
                </div>
                <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                  Redeem Points
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Current Tier */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Crown className="w-5 h-5 text-yellow-600" />
                Your Current Tier: Gold
              </CardTitle>
              <CardDescription>253 points to reach Platinum tier</CardDescription>
            </CardHeader>
            <CardContent>
              <Progress value={41.6} className="mb-4" />
              <div className="flex justify-between text-sm">
                <span className="text-green-600">Gold (1,500 pts)</span>
                <span className="text-purple-600">Platinum (3,000 pts)</span>
              </div>
              
              <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <h4 className="font-medium text-yellow-800 mb-2">Gold Benefits Active:</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• 1.5x cashback on all collections</li>
                  <li>• Free pickup service</li>
                  <li>• Eco-friendly marketing support</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Tier Progress */}
          <div className="space-y-2">
            <h3 className="font-semibold text-green-800">Reward Tiers</h3>
            {rewardTiers.map((tier, index) => (
              <Card 
                key={index} 
                className={`${tier.current ? 'ring-2 ring-yellow-400 border-yellow-300' : ''}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Badge className={tier.color}>
                        {tier.tier}
                      </Badge>
                      <div>
                        <p className="text-sm font-medium">
                          {tier.minPoints} - {tier.maxPoints === Infinity ? '∞' : tier.maxPoints} points
                        </p>
                        <p className="text-xs text-gray-600">
                          {tier.benefits.slice(0, 2).join(', ')}
                        </p>
                      </div>
                    </div>
                    {tier.current && (
                      <Badge className="bg-green-100 text-green-700">
                        Current
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <div className="space-y-3">
            {achievements.map((achievement) => (
              <Card key={achievement.id} className={achievement.completed ? 'bg-green-50 border-green-200' : ''}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                        achievement.completed ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{achievement.title}</h4>
                          {achievement.completed && (
                            <Badge className="bg-green-100 text-green-700">
                              Completed
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{achievement.description}</p>
                        {!achievement.completed && (
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                              <span>Progress</span>
                              <span>{achievement.progress} / {achievement.target}</span>
                            </div>
                            <Progress 
                              value={(achievement.progress / achievement.target) * 100} 
                              className="h-2"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-yellow-600">
                        <Coins className="w-4 h-4" />
                        <span className="font-medium">{achievement.points}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Achievement Stats */}
          <Card className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 border-purple-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-purple-800">
                <Trophy className="w-5 h-5" />
                Achievement Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-purple-700">2</div>
                  <div className="text-xs text-purple-600">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-purple-700">2</div>
                  <div className="text-xs text-purple-600">In Progress</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-purple-700">250</div>
                  <div className="text-xs text-purple-600">Points Earned</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Trophy className="w-5 h-5 text-yellow-600" />
                Monthly Leaderboard
              </CardTitle>
              <CardDescription>Top performers in Muara Angke region</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {leaderboard.map((user) => (
                <div
                  key={user.rank}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    user.isCurrentUser 
                      ? 'bg-green-50 border border-green-200' 
                      : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      user.rank === 1 ? 'bg-yellow-100 text-yellow-700' :
                      user.rank === 2 ? 'bg-gray-100 text-gray-700' :
                      user.rank === 3 ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {user.rank <= 3 ? (
                        user.rank === 1 ? '👑' :
                        user.rank === 2 ? '🥈' : '🥉'
                      ) : (
                        `#${user.rank}`
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{user.avatar}</span>
                      <div>
                        <p className={`font-medium ${user.isCurrentUser ? 'text-green-800' : ''}`}>
                          {user.name}
                          {user.isCurrentUser && (
                            <Badge className="ml-2 bg-green-100 text-green-700">You</Badge>
                          )}
                        </p>
                        <p className="text-xs text-gray-600">{user.wasteCollected} collected</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-yellow-600">
                      <Star className="w-4 h-4" />
                      <span className="font-semibold">{user.points}</span>
                    </div>
                    <p className="text-xs text-gray-600">points</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Your Rank Movement */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <TrendingUp className="w-5 h-5" />
                Your Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-lg font-bold text-green-700">#3</div>
                  <div className="text-xs text-green-600">Current Rank</div>
                  <div className="text-xs text-gray-500">↑ from #5 last week</div>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-700">645</div>
                  <div className="text-xs text-blue-600">Points to #2</div>
                  <div className="text-xs text-gray-500">Keep going!</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
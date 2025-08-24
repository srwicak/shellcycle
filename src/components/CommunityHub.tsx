import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BookOpen, Users, MessageCircle, ThumbsUp, Share2, 
  Play, Clock, Eye, Heart, Search, Filter, Plus
} from 'lucide-react';

export function CommunityHub() {
  const articles = [
    {
      id: 1,
      title: 'Best Practices for Shell Waste Separation',
      author: 'Dr. Marine Sustainability',
      readTime: '5 min read',
      likes: 24,
      views: 156,
      category: 'Tips',
      excerpt: 'Learn effective methods to separate and prepare shell waste for maximum recycling value...',
      image: '📚'
    },
    {
      id: 2,
      title: 'The Circular Economy in Seafood Industry',
      author: 'Green Business Network',
      readTime: '8 min read',
      likes: 31,
      views: 203,
      category: 'Education',
      excerpt: 'Understanding how shell recycling contributes to sustainable business practices...',
      image: '♻️'
    },
    {
      id: 3,
      title: 'Success Story: From Waste to Profit',
      author: 'Pak Joko - Restaurant Owner',
      readTime: '6 min read',
      likes: 45,
      views: 287,
      category: 'Success Story',
      excerpt: 'How one restaurant transformed their shell waste into a profitable side business...',
      image: '🏆'
    }
  ];

  const videos = [
    {
      id: 1,
      title: 'Shell Waste Processing Basics',
      duration: '12:34',
      views: '1.2K',
      author: 'ShellCycle Academy',
      category: 'Tutorial'
    },
    {
      id: 2,
      title: 'Maximizing Your Rewards Points',
      duration: '8:15',
      views: '856',
      author: 'Community Expert',
      category: 'Tips'
    }
  ];

  const forumPosts = [
    {
      id: 1,
      title: 'How to increase pickup frequency?',
      author: 'Bu Sari',
      replies: 8,
      lastActivity: '2h ago',
      category: 'Questions',
      isHot: true
    },
    {
      id: 2,
      title: 'Best storage containers for shell waste',
      author: 'Pak Ahmad',
      replies: 12,
      lastActivity: '4h ago',
      category: 'Tips',
      isHot: false
    },
    {
      id: 3,
      title: 'Government incentives for green businesses',
      author: 'Green Initiative Team',
      replies: 24,
      lastActivity: '1d ago',
      category: 'Policy',
      isHot: true
    }
  ];

  const courses = [
    {
      id: 1,
      title: 'Sustainable Waste Management',
      description: 'Learn the fundamentals of circular economy in seafood business',
      duration: '2 hours',
      modules: 6,
      enrolled: 234,
      rating: 4.8,
      price: 'Free'
    },
    {
      id: 2,
      title: 'Business Growth with Green Practices',
      description: 'How to market your eco-friendly initiatives for business growth',
      duration: '3 hours',
      modules: 8,
      enrolled: 189,
      rating: 4.7,
      price: 'Rp 150,000'
    }
  ];

  return (
    <div className="p-4">
      <Tabs defaultValue="articles" className="w-full">
        <TabsList className="grid w-full grid-cols-4 text-xs">
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="forum">Forum</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="network">Network</TabsTrigger>
        </TabsList>

        <TabsContent value="articles" className="space-y-4">
          {/* Search */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search articles..."
                className="pl-10 border-green-200 focus:border-green-400"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4" />
            </Button>
          </div>

          {/* Featured Articles */}
          <div className="space-y-4">
            {articles.map((article) => (
              <Card key={article.id}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center text-2xl">
                      {article.image}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-green-800 mb-1">{article.title}</h3>
                          <p className="text-xs text-gray-600">
                            by {article.author} • {article.readTime}
                          </p>
                        </div>
                        <Badge 
                          className={
                            article.category === 'Tips' ? 'bg-blue-100 text-blue-700' :
                            article.category === 'Education' ? 'bg-purple-100 text-purple-700' :
                            'bg-yellow-100 text-yellow-700'
                          }
                        >
                          {article.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            <span>{article.likes}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            <span>{article.views}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Share2 className="w-4 h-4" />
                          </Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            Read More
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Video Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Play className="w-5 h-5" />
                Video Tutorials
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {videos.map((video) => (
                <div key={video.id} className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="w-16 h-12 bg-red-100 rounded flex items-center justify-center">
                    <Play className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{video.title}</p>
                    <p className="text-xs text-gray-600">
                      {video.author} • {video.duration} • {video.views} views
                    </p>
                  </div>
                  <Badge variant="outline">{video.category}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forum" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-green-800">Community Discussion</h3>
            <Button size="sm" className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-1" />
              New Post
            </Button>
          </div>

          <div className="space-y-3">
            {forumPosts.map((post) => (
              <Card key={post.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-green-800">{post.title}</h4>
                        {post.isHot && (
                          <Badge className="bg-red-100 text-red-700 text-xs">🔥 Hot</Badge>
                        )}
                        <Badge 
                          variant="outline"
                          className={
                            post.category === 'Questions' ? 'border-blue-200 text-blue-700' :
                            post.category === 'Tips' ? 'border-green-200 text-green-700' :
                            'border-purple-200 text-purple-700'
                          }
                        >
                          {post.category}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>by {post.author}</span>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="w-4 h-4" />
                          <span>{post.replies} replies</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.lastActivity}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ThumbsUp className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Forum Categories */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Popular Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 border rounded-lg text-center">
                  <div className="text-lg font-bold text-blue-700">42</div>
                  <div className="text-xs text-blue-600">Questions</div>
                </div>
                <div className="p-3 border rounded-lg text-center">
                  <div className="text-lg font-bold text-green-700">28</div>
                  <div className="text-xs text-green-600">Tips & Tricks</div>
                </div>
                <div className="p-3 border rounded-lg text-center">
                  <div className="text-lg font-bold text-purple-700">15</div>
                  <div className="text-xs text-purple-600">Policy Updates</div>
                </div>
                <div className="p-3 border rounded-lg text-center">
                  <div className="text-lg font-bold text-yellow-700">23</div>
                  <div className="text-xs text-yellow-600">Success Stories</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="space-y-4">
          <div className="space-y-4">
            {courses.map((course) => (
              <Card key={course.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-green-800">{course.title}</CardTitle>
                      <CardDescription className="mt-1">{course.description}</CardDescription>
                    </div>
                    <Badge 
                      className={course.price === 'Free' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}
                    >
                      {course.price}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{course.modules} modules</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{course.enrolled} enrolled</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">⭐ {course.rating}</span>
                    </div>
                  </div>
                  <Button 
                    className={
                      course.price === 'Free' 
                        ? 'w-full bg-green-600 hover:bg-green-700' 
                        : 'w-full bg-blue-600 hover:bg-blue-700'
                    }
                  >
                    {course.price === 'Free' ? 'Start Free Course' : 'Enroll Now'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Course Categories */}
          <Card className="bg-gradient-to-r from-green-600/10 to-emerald-600/10 border-green-200">
            <CardHeader>
              <CardTitle className="text-green-800">Learning Paths</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                  <span className="font-medium">Beginner: Waste Management Basics</span>
                  <Badge className="bg-green-100 text-green-700">3 courses</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                  <span className="font-medium">Intermediate: Business Growth</span>
                  <Badge className="bg-blue-100 text-blue-700">5 courses</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                  <span className="font-medium">Advanced: Industry Leadership</span>
                  <Badge className="bg-purple-100 text-purple-700">4 courses</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="network" className="space-y-4">
          {/* Networking Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Users className="w-5 h-5" />
                Connect with SMEs & Industries
              </CardTitle>
              <CardDescription>Build partnerships in the circular economy</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 border rounded-lg text-center">
                  <div className="text-lg font-bold text-green-700">156</div>
                  <div className="text-xs text-green-600">SME Partners</div>
                </div>
                <div className="p-3 border rounded-lg text-center">
                  <div className="text-lg font-bold text-blue-700">8</div>
                  <div className="text-xs text-blue-600">Industries</div>
                </div>
              </div>

              <Button className="w-full bg-green-600 hover:bg-green-700">
                <Users className="w-4 h-4 mr-2" />
                Find Partners
              </Button>
            </CardContent>
          </Card>

          {/* Regional Communities */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Regional Communities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-700 font-semibold">JU</span>
                  </div>
                  <div>
                    <p className="font-medium">Jakarta Utara SME Network</p>
                    <p className="text-xs text-gray-600">234 members</p>
                  </div>
                </div>
                <Button size="sm" variant="outline">Join</Button>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-700 font-semibold">MA</span>
                  </div>
                  <div>
                    <p className="font-medium">Muara Angke Seafood Alliance</p>
                    <p className="text-xs text-gray-600">89 members</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700">Joined</Badge>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-700 font-semibold">ID</span>
                  </div>
                  <div>
                    <p className="font-medium">Indonesia Green Industry</p>
                    <p className="text-xs text-gray-600">567 members</p>
                  </div>
                </div>
                <Button size="sm" variant="outline">Join</Button>
              </div>
            </CardContent>
          </Card>

          {/* Events */}
          <Card>
            <CardHeader>
              <CardTitle className="text-green-800">Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 border border-green-200 rounded-lg bg-green-50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-medium text-green-800">Circular Economy Workshop</p>
                    <p className="text-xs text-green-600">March 25, 2024 • 2:00 PM</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Free</Badge>
                </div>
                <p className="text-sm text-green-600 mb-3">Learn best practices for sustainable waste management</p>
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Register Now
                </Button>
              </div>

              <div className="p-3 border border-blue-200 rounded-lg bg-blue-50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-medium text-blue-800">B2B Networking Event</p>
                    <p className="text-xs text-blue-600">April 2, 2024 • 6:00 PM</p>
                  </div>
                  <Badge className="bg-blue-100 text-blue-700">Paid</Badge>
                </div>
                <p className="text-sm text-blue-600 mb-3">Connect with industry buyers and suppliers</p>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
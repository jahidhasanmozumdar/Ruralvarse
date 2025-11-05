"use client";
import { useState } from 'react';
import { Home, Gavel, MessageCircle, User, Package, Wrench, TrendingUp, Sprout, Bell, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from './components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { Badge } from './components/ui/badge';

export default function Page() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-amber-50 flex flex-col">
      {/* Top Bar */}
      <div className="bg-white border-b border-emerald-100 px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-3">
            {/* Voice Profile with Wave Animation */}
            <div className="relative">
              <Avatar className="w-12 h-12 border-2 border-emerald-400">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              {/* Wave Animation Rings */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-emerald-400"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.8, 0, 0.8],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-emerald-400"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.8, 0, 0.8],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              />
            </div>
            <div>
              <p className="text-emerald-900">John Doe</p>
              <p className="text-xs text-emerald-600">Verified Seller</p>
            </div>
          </div>
          <button className="relative p-2 rounded-full hover:bg-emerald-50 transition-colors">
            <Bell className="w-6 h-6 text-emerald-700" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto pb-20">
        <div className="max-w-md mx-auto px-4 py-6 space-y-6">
          {/* Welcome Section */}
          <div>
            <h1 className="text-emerald-900 mb-2">Welcome to RURALVERSE</h1>
            <p className="text-emerald-600">Empowering rural communities through digital connection</p>
          </div>

          {/* My Products */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-emerald-600" />
                <h2 className="text-emerald-900">My Products</h2>
              </div>
              <button className="text-emerald-600 text-sm flex items-center gap-1 hover:gap-2 transition-all">
                View All
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-4 hover:shadow-md transition-shadow border-emerald-100">
                <div className="w-full aspect-square bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg mb-3 flex items-center justify-center">
                  <Sprout className="w-8 h-8 text-amber-700" />
                </div>
                <p className="text-emerald-900 mb-1">Organic Rice</p>
                <p className="text-xs text-emerald-600 mb-2">25 kg available</p>
                <p className="text-emerald-700">₹1,200/bag</p>
              </Card>
              <Card className="p-4 hover:shadow-md transition-shadow border-emerald-100">
                <div className="w-full aspect-square bg-gradient-to-br from-green-100 to-green-200 rounded-lg mb-3 flex items-center justify-center">
                  <Sprout className="w-8 h-8 text-green-700" />
                </div>
                <p className="text-emerald-900 mb-1">Fresh Vegetables</p>
                <p className="text-xs text-emerald-600 mb-2">50 kg available</p>
                <p className="text-emerald-700">₹60/kg</p>
              </Card>
            </div>
          </section>

          {/* My Services */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-emerald-600" />
                <h2 className="text-emerald-900">My Services</h2>
              </div>
              <button className="text-emerald-600 text-sm flex items-center gap-1 hover:gap-2 transition-all">
                View All
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <Card className="p-4 flex items-center gap-4 hover:shadow-md transition-shadow border-emerald-100">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-6 h-6 text-blue-700" />
                </div>
                <div className="flex-1">
                  <p className="text-emerald-900 mb-1">Tractor Rental</p>
                  <p className="text-xs text-emerald-600">5 bookings this month</p>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Active</Badge>
              </Card>
              <Card className="p-4 flex items-center gap-4 hover:shadow-md transition-shadow border-emerald-100">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-6 h-6 text-purple-700" />
                </div>
                <div className="flex-1">
                  <p className="text-emerald-900 mb-1">Crop Advisory</p>
                  <p className="text-xs text-emerald-600">12 consultations</p>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Active</Badge>
              </Card>
            </div>
          </section>

          {/* Earnings */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <h2 className="text-emerald-900">Earnings</h2>
            </div>
            <Card className="p-5 bg-gradient-to-br from-emerald-500 to-emerald-600 border-none text-white">
              <p className="text-emerald-100 mb-2">Total Earnings</p>
              <p className="text-3xl mb-4">₹45,680</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-emerald-100 mb-1">This Month</p>
                  <p className="text-xl">₹8,420</p>
                </div>
                <div>
                  <p className="text-xs text-emerald-100 mb-1">Pending</p>
                  <p className="text-xl">₹1,200</p>
                </div>
              </div>
            </Card>
          </section>

          {/* Skill Feed */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Sprout className="w-5 h-5 text-emerald-600" />
              <h2 className="text-emerald-900">Skill Feed</h2>
            </div>
            <div className="space-y-3">
              <Card className="p-4 hover:shadow-md transition-shadow border-emerald-100">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" />
                    <AvatarFallback>SA</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-emerald-900">Sarah Ahmed</p>
                    <p className="text-xs text-emerald-600">Organic Farming Expert</p>
                  </div>
                </div>
                <p className="text-emerald-700 text-sm mb-3">
                  Just learned a new technique for natural pest control using neem leaves. Sharing a quick video tutorial!
                </p>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-xs border-emerald-300 text-emerald-700">Organic Farming</Badge>
                  <Badge variant="outline" className="text-xs border-emerald-300 text-emerald-700">Tutorial</Badge>
                </div>
              </Card>
              <Card className="p-4 hover:shadow-md transition-shadow border-emerald-100">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul" />
                    <AvatarFallback>RA</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-emerald-900">Rahul Kumar</p>
                    <p className="text-xs text-emerald-600">Dairy Farmer</p>
                  </div>
                </div>
                <p className="text-emerald-700 text-sm mb-3">
                  Looking to collaborate on a milk cooperative project. Anyone interested in the northern region?
                </p>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-xs border-emerald-300 text-emerald-700">Collaboration</Badge>
                  <Badge variant="outline" className="text-xs border-emerald-300 text-emerald-700">Dairy</Badge>
                </div>
              </Card>
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-emerald-100 px-4 py-3 z-10">
        <div className="max-w-md mx-auto flex items-center justify-around">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
              activeTab === 'home' ? 'text-emerald-600' : 'text-emerald-400'
            }`}
          >
            <Home className={`w-6 h-6 ${activeTab === 'home' ? 'fill-current' : ''}`} />
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => setActiveTab('auctions')}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
              activeTab === 'auctions' ? 'text-emerald-600' : 'text-emerald-400'
            }`}
          >
            <Gavel className={`w-6 h-6 ${activeTab === 'auctions' ? 'fill-current' : ''}`} />
            <span className="text-xs">Auctions</span>
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors relative ${
              activeTab === 'chat' ? 'text-emerald-600' : 'text-emerald-400'
            }`}
          >
            <MessageCircle className={`w-6 h-6 ${activeTab === 'chat' ? 'fill-current' : ''}`} />
            <span className="text-xs">Chat</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
              activeTab === 'profile' ? 'text-emerald-600' : 'text-emerald-400'
            }`}
          >
            <User className={`w-6 h-6 ${activeTab === 'profile' ? 'fill-current' : ''}`} />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}

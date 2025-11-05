"use client";
import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  MessageCircle, 
  Eye, 
  UserPlus, 
  MapPin, 
  Calendar, 
  Star, 
  Award, 
  Mic, 
  Shield,
  TrendingUp,
  Package,
  Users,
  Share2
} from 'lucide-react';
import { Card } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './components/ui/avatar';
import { Separator } from './components/ui/separator';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

interface ProfileData {
  name: string;
  avatar: string;
  coverImage: string;
  location: string;
  memberSince: string;
  trustScore: number;
  rating: number;
  totalReviews: number;
  totalSales: number;
  followers: number;
  skills: string[];
  bio: string;
  isVerifiedVoice: boolean;
  isTopSeller: boolean;
  recentProducts: Array<{
    id: number;
    image: string;
    title: string;
    price: string;
  }>;
}

const profileData: ProfileData = {
  name: "Sultana Begum",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sultana",
  coverImage: "https://images.unsplash.com/photo-1500472141701-084e6fa44840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya3Nob3B8ZW58MXx8fHwxNzYyMTM0NzAzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  location: "Rangpur Village, Bangladesh",
  memberSince: "Jan 2023",
  trustScore: 92,
  rating: 4.9,
  totalReviews: 186,
  totalSales: 342,
  followers: 1240,
  skills: ["Bamboo Crafts", "Basket Weaving", "Traditional Pottery", "Natural Dyes"],
  bio: "Traditional artisan specializing in handwoven bamboo baskets and eco-friendly crafts. Passionate about preserving rural craftsmanship and empowering local communities.",
  isVerifiedVoice: true,
  isTopSeller: true,
  recentProducts: [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1722718462088-36ae9afb073f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHByb2R1Y3RzJTIwZGlzcGxheXxlbnwxfHx8fDE3NjIxOTcyNzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Handwoven Basket",
      price: "₹450"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1622701893201-9bc9eb616690?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGNyYWZ0JTIwd29ya3xlbnwxfHx8fDE3NjIxOTcyNzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Traditional Pottery",
      price: "₹850"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1663082076072-838f8dafec13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXJhbCUyMHNlbGxlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MjE5NzI3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Bamboo Crafts",
      price: "₹620"
    }
  ]
};

const RadialTrustGraph = ({ score }: { score: number }) => {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg className="w-full h-full transform -rotate-90">
        {/* Background circle */}
        <circle
          cx="96"
          cy="96"
          r={radius}
          stroke="#e5e7eb"
          strokeWidth="12"
          fill="none"
        />
        {/* Progress circle */}
        <motion.circle
          cx="96"
          cy="96"
          r={radius}
          stroke="url(#trustGradient)"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        {/* Gradient definition */}
        <defs>
          <linearGradient id="trustGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        >
          <p className="text-4xl text-emerald-700">{score}%</p>
          <p className="text-sm text-slate-600">AI Trust</p>
        </motion.div>
      </div>

      {/* Animated glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: [
            "0 0 20px rgba(16, 185, 129, 0.3)",
            "0 0 40px rgba(16, 185, 129, 0.5)",
            "0 0 20px rgba(16, 185, 129, 0.3)"
          ]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
    </div>
  );
};

export default function App() {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <ArrowLeft className="w-6 h-6 text-slate-700" />
              </button>
              <h1 className="text-slate-900">Seller Profile</h1>
            </div>
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <Share2 className="w-6 h-6 text-slate-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src={profileData.coverImage}
          alt="Cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
      </div>

      {/* Profile Content */}
      <div className="max-w-5xl mx-auto px-4 -mt-20 relative z-10 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Card */}
            <Card className="p-6 bg-white/95 backdrop-blur-sm border-slate-200 shadow-xl">
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Avatar */}
                <div className="relative">
                  <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
                    <AvatarImage src={profileData.avatar} />
                    <AvatarFallback className="bg-emerald-100 text-emerald-700 text-3xl">
                      {profileData.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  
                  {/* Badge overlays */}
                  {profileData.isVerifiedVoice && (
                    <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white p-2 rounded-full shadow-lg">
                      <Mic className="w-4 h-4" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h2 className="text-slate-900">{profileData.name}</h2>
                        {profileData.isVerifiedVoice && (
                          <Badge className="bg-blue-500 hover:bg-blue-500 text-white text-xs">
                            <Shield className="w-3 h-3 mr-1" />
                            Voice Verified
                          </Badge>
                        )}
                        {profileData.isTopSeller && (
                          <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-500 hover:to-orange-500 text-white text-xs">
                            <Award className="w-3 h-3 mr-1" />
                            Top Seller
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {profileData.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Since {profileData.memberSince}
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                          <span className="text-slate-900">{profileData.rating}</span>
                        </div>
                        <span className="text-slate-600 text-sm">({profileData.totalReviews} reviews)</span>
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-slate-600 mb-4">
                    {profileData.bio}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-emerald-50 rounded-lg">
                      <Package className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                      <p className="text-slate-900">{profileData.totalSales}</p>
                      <p className="text-xs text-slate-600">Sales</p>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <Users className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                      <p className="text-slate-900">{profileData.followers}</p>
                      <p className="text-xs text-slate-600">Followers</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                      <p className="text-slate-900">{profileData.totalReviews}</p>
                      <p className="text-xs text-slate-600">Reviews</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <Separator className="my-6" />
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Button className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white">
                  <Eye className="w-4 h-4 mr-2" />
                  View Products
                </Button>
                <Button variant="outline" className="border-slate-300 hover:bg-slate-50">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`border-slate-300 ${
                    isFollowing 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100' 
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  {isFollowing ? 'Following' : 'Follow'}
                </Button>
              </div>
            </Card>

            {/* Skills */}
            <Card className="p-6 bg-white/95 backdrop-blur-sm border-slate-200">
              <h3 className="text-slate-900 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-600" />
                Skills & Expertise
              </h3>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Badge variant="outline" className="text-sm px-4 py-2 border-emerald-200 text-emerald-700 bg-emerald-50">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Recent Products */}
            <Card className="p-6 bg-white/95 backdrop-blur-sm border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-slate-900 flex items-center gap-2">
                  <Package className="w-5 h-5 text-emerald-600" />
                  Recent Products
                </h3>
                <button className="text-emerald-600 text-sm hover:underline">
                  View All
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {profileData.recentProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group cursor-pointer"
                  >
                    <div className="aspect-square rounded-lg overflow-hidden mb-2 relative">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    </div>
                    <p className="text-sm text-slate-700 truncate">{product.title}</p>
                    <p className="text-emerald-700">{product.price}</p>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Trust Score */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-white/95 backdrop-blur-sm border-slate-200 sticky top-24">
              <h3 className="text-slate-900 mb-6 text-center flex items-center justify-center gap-2">
                <Shield className="w-5 h-5 text-emerald-600" />
                AI Trust Level
              </h3>
              
              {/* Radial Graph */}
              <RadialTrustGraph score={profileData.trustScore} />

              {/* Trust Breakdown */}
              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-600">Delivery Rate</span>
                    <span className="text-slate-900">98%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-emerald-500 to-green-500"
                      initial={{ width: 0 }}
                      animate={{ width: '98%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-600">Response Time</span>
                    <span className="text-slate-900">95%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                      initial={{ width: 0 }}
                      animate={{ width: '95%' }}
                      transition={{ duration: 1, delay: 0.7 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-600">Product Quality</span>
                    <span className="text-slate-900">94%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                      initial={{ width: 0 }}
                      animate={{ width: '94%' }}
                      transition={{ duration: 1, delay: 0.9 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-600">Customer Satisfaction</span>
                    <span className="text-slate-900">96%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-amber-500 to-orange-500"
                      initial={{ width: 0 }}
                      animate={{ width: '96%' }}
                      transition={{ duration: 1, delay: 1.1 }}
                    />
                  </div>
                </div>
              </div>

              {/* Trust Info */}
              <div className="mt-6 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                <p className="text-xs text-emerald-700 text-center">
                  AI Trust Score is calculated based on delivery history, customer reviews, response time, and overall seller behavior.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

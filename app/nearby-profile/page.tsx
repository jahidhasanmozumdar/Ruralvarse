"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Navigation, 
  Phone, 
  X, 
  Store, 
  GraduationCap, 
  Users, 
  Star,
  Clock,
  ArrowLeft,
  Locate,
  Layers
} from 'lucide-react';

import { Button } from '../profile/components/ui/button';
import { Card } from '../profile/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../seller-dashboard/components/ui/avatar';
import { Badge } from '../seller-dashboard/components/ui/badge';

interface Location {
  id: number;
  type: 'seller' | 'training' | 'hub';
  name: string;
  description: string;
  address: string;
  distance: string;
  rating?: number;
  verified: boolean;
  position: { x: number; y: number };
  phone?: string;
  hours?: string;
  avatar?: string;
}

const locations: Location[] = [
  {
    id: 1,
    type: 'hub',
    name: 'Rangpur Community Hub',
    description: 'Main marketplace and meeting point',
    address: 'Rangpur Sadar, Rangpur',
    distance: '0.8 km',
    verified: true,
    position: { x: 50, y: 45 },
    phone: '+880 1712-345678',
    hours: '8 AM - 6 PM',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hub1'
  },
  {
    id: 2,
    type: 'seller',
    name: 'Sultana\'s Handicrafts',
    description: 'Verified seller - Bamboo & Basket Crafts',
    address: 'Village Road, Kusumpur',
    distance: '1.2 km',
    rating: 4.9,
    verified: true,
    position: { x: 65, y: 30 },
    phone: '+880 1798-123456',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sultana'
  },
  {
    id: 3,
    type: 'training',
    name: 'Rural Skills Training Center',
    description: 'Learn digital marketplace skills',
    address: 'Main Market Road, Rangpur',
    distance: '2.1 km',
    verified: true,
    position: { x: 35, y: 55 },
    phone: '+880 1856-789012',
    hours: '9 AM - 5 PM',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Training'
  },
  {
    id: 4,
    type: 'seller',
    name: 'Rajesh Pottery Workshop',
    description: 'Verified seller - Traditional Pottery',
    address: 'Pottery Lane, Mithapukur',
    distance: '1.8 km',
    rating: 4.8,
    verified: true,
    position: { x: 70, y: 60 },
    phone: '+880 1923-456789',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh'
  },
  {
    id: 5,
    type: 'hub',
    name: 'North Village Kiosk',
    description: 'Digital services point',
    address: 'North Bazar, Pirganj',
    distance: '3.5 km',
    verified: true,
    position: { x: 45, y: 20 },
    phone: '+880 1634-567890',
    hours: '7 AM - 7 PM',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kiosk'
  },
  {
    id: 6,
    type: 'seller',
    name: 'Meera\'s Organic Farm',
    description: 'Verified seller - Fresh Vegetables',
    address: 'Farm Road, Badarganj',
    distance: '2.8 km',
    rating: 5.0,
    verified: true,
    position: { x: 25, y: 35 },
    phone: '+880 1745-678901',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meera'
  }
];

const getMarkerColor = (type: string) => {
  switch (type) {
    case 'hub':
      return { bg: 'bg-emerald-500', border: 'border-emerald-600', text: 'text-emerald-700' };
    case 'seller':
      return { bg: 'bg-amber-500', border: 'border-amber-600', text: 'text-amber-700' };
    case 'training':
      return { bg: 'bg-blue-500', border: 'border-blue-600', text: 'text-blue-700' };
    default:
      return { bg: 'bg-slate-500', border: 'border-slate-600', text: 'text-slate-700' };
  }
};

const getMarkerIcon = (type: string) => {
  switch (type) {
    case 'hub':
      return Users;
    case 'seller':
      return Store;
    case 'training':
      return GraduationCap;
    default:
      return MapPin;
  }
};

export default function App() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [mapView, setMapView] = useState<'terrain' | 'satellite'>('terrain');

  return (
    <div className="h-screen bg-gradient-to-br from-emerald-100 via-green-50 to-lime-100 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-emerald-200 shadow-sm z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-emerald-50 rounded-full transition-colors">
                <ArrowLeft className="w-6 h-6 text-emerald-700" />
              </button>
              <div>
                <h1 className="text-emerald-900">Nearby Locations</h1>
                <p className="text-sm text-emerald-600">Verified sellers & community hubs</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setMapView(mapView === 'terrain' ? 'satellite' : 'terrain')}
                className="border-emerald-300 text-emerald-700 hover:bg-emerald-50"
              >
                <Layers className="w-4 h-4 mr-2" />
                {mapView === 'terrain' ? 'Satellite' : 'Terrain'}
              </Button>
              <Button
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <Locate className="w-4 h-4 mr-2" />
                My Location
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative overflow-hidden">
        {/* Map Background with Rural Bangladesh aesthetic */}
        <div className="absolute inset-0">
          {/* Base terrain */}
          <div className={`w-full h-full ${
            mapView === 'terrain' 
              ? 'bg-gradient-to-br from-emerald-100 via-lime-50 to-green-100' 
              : 'bg-gradient-to-br from-green-200 via-emerald-300 to-lime-200'
          }`}>
            {/* Rivers/Waterways */}
            <svg className="absolute inset-0 w-full h-full opacity-30">
              <path
                d="M 0 300 Q 200 250, 400 280 T 800 320 L 800 350 Q 600 380, 400 340 T 0 330 Z"
                fill="#60a5fa"
                opacity="0.4"
              />
              <path
                d="M 600 0 Q 650 150, 620 300 T 640 600"
                stroke="#3b82f6"
                strokeWidth="8"
                fill="none"
                opacity="0.3"
              />
            </svg>

            {/* Roads */}
            <svg className="absolute inset-0 w-full h-full opacity-20">
              <line x1="0" y1="200" x2="1000" y2="220" stroke="#78716c" strokeWidth="4" strokeDasharray="10,5" />
              <line x1="300" y1="0" x2="350" y2="600" stroke="#78716c" strokeWidth="4" strokeDasharray="10,5" />
              <line x1="0" y1="400" x2="1000" y2="380" stroke="#78716c" strokeWidth="3" strokeDasharray="10,5" />
            </svg>

            {/* Rice fields pattern */}
            <div className="absolute inset-0" style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 50px,
                rgba(34, 197, 94, 0.05) 50px,
                rgba(34, 197, 94, 0.05) 100px
              )`
            }} />

            {/* Village clusters (decorative) */}
            <div className="absolute top-[20%] left-[30%] w-8 h-8 bg-amber-300/30 rounded-full blur-sm" />
            <div className="absolute top-[60%] right-[25%] w-12 h-12 bg-amber-300/30 rounded-full blur-sm" />
            <div className="absolute bottom-[30%] left-[60%] w-10 h-10 bg-amber-300/30 rounded-full blur-sm" />
          </div>
        </div>

        {/* Location Markers */}
        <div className="absolute inset-0">
          {locations.map((location, index) => {
            const colors = getMarkerColor(location.type);
            const Icon = getMarkerIcon(location.type);
            const isSelected = selectedLocation?.id === location.id;

            return (
              <motion.div
                key={location.id}
                className="absolute"
                style={{
                  left: `${location.position.x}%`,
                  top: `${location.position.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
              >
                {/* Pulse animation for selected */}
                {isSelected && (
                  <motion.div
                    className={`absolute inset-0 ${colors.bg} rounded-full -z-10`}
                    animate={{
                      scale: [1, 2, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />
                )}

                {/* Marker */}
                <motion.button
                  onClick={() => setSelectedLocation(location)}
                  className={`relative ${colors.bg} rounded-full p-3 shadow-lg border-2 ${colors.border} ${
                    isSelected ? 'ring-4 ring-white' : ''
                  } hover:scale-110 transition-transform`}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-5 h-5 text-white" />
                  
                  {location.verified && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    </div>
                  )}
                </motion.button>

                {/* Label */}
                <div className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-md border border-emerald-200 whitespace-nowrap text-xs ${
                  isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}>
                  <span className="text-emerald-900">{location.name}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Current location indicator */}
        <motion.div
          className="absolute"
          style={{ left: '50%', top: '45%', transform: 'translate(-50%, -50%)' }}
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <div className="relative">
            <div className="w-4 h-4 bg-blue-500 border-4 border-white rounded-full shadow-lg" />
            <motion.div
              className="absolute inset-0 bg-blue-400 rounded-full -z-10"
              animate={{
                scale: [1, 3, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </div>
        </motion.div>

        {/* Legend */}
        <Card className="absolute top-4 left-4 p-4 bg-white/95 backdrop-blur-sm border-emerald-200 shadow-lg z-10">
          <p className="text-sm text-emerald-900 mb-3">Location Types</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 bg-emerald-500 rounded-full" />
              <span className="text-slate-700">Community Hubs</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 bg-amber-500 rounded-full" />
              <span className="text-slate-700">Verified Sellers</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <span className="text-slate-700">Training Centers</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 bg-blue-500 border-4 border-white rounded-full" />
              <span className="text-slate-700">Your Location</span>
            </div>
          </div>
        </Card>

        {/* Stats Card */}
        <Card className="absolute top-4 right-4 p-4 bg-white/95 backdrop-blur-sm border-emerald-200 shadow-lg z-10">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl text-emerald-700">{locations.filter(l => l.type === 'seller').length}</p>
              <p className="text-xs text-slate-600">Sellers</p>
            </div>
            <div>
              <p className="text-2xl text-emerald-700">{locations.filter(l => l.type === 'hub').length}</p>
              <p className="text-xs text-slate-600">Hubs</p>
            </div>
            <div>
              <p className="text-2xl text-emerald-700">{locations.filter(l => l.type === 'training').length}</p>
              <p className="text-xs text-slate-600">Training</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Details Card */}
      <AnimatePresence>
        {selectedLocation && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-0 left-0 right-0 z-30"
          >
            <Card className="m-4 p-6 bg-white/98 backdrop-blur-sm border-emerald-200 shadow-2xl rounded-2xl">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  {/* Avatar */}
                  <Avatar className="w-16 h-16 border-2 border-emerald-200">
                    <AvatarImage src={selectedLocation.avatar} />
                    <AvatarFallback className="bg-emerald-100 text-emerald-700">
                      {selectedLocation.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-emerald-900">{selectedLocation.name}</h3>
                      {selectedLocation.verified && (
                        <Badge className="bg-green-500 hover:bg-green-500 text-white text-xs">
                          Verified
                        </Badge>
                      )}
                      <Badge variant="outline" className={`text-xs border-current ${getMarkerColor(selectedLocation.type).text}`}>
                        {selectedLocation.type === 'hub' ? 'Hub' : selectedLocation.type === 'seller' ? 'Seller' : 'Training'}
                      </Badge>
                    </div>
                    
                    <p className="text-slate-600 mb-2">{selectedLocation.description}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {selectedLocation.address}
                      </div>
                      <div className="flex items-center gap-1">
                        <Navigation className="w-4 h-4" />
                        {selectedLocation.distance}
                      </div>
                      {selectedLocation.rating && (
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          {selectedLocation.rating}
                        </div>
                      )}
                      {selectedLocation.hours && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {selectedLocation.hours}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Close button */}
                <button
                  onClick={() => setSelectedLocation(null)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white">
                  <Navigation className="w-4 h-4 mr-2" />
                  Navigate
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Support
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Call Support Button (always visible) */}
      {!selectedLocation && (
        <motion.button
          className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full shadow-2xl z-20"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: [
              '0 10px 30px rgba(249, 115, 22, 0.4)',
              '0 10px 40px rgba(239, 68, 68, 0.6)',
              '0 10px 30px rgba(249, 115, 22, 0.4)',
            ],
          }}
          transition={{
            boxShadow: {
              duration: 2,
              repeat: Infinity,
            },
          }}
        >
          <Phone className="w-6 h-6" />
        </motion.button>
      )}
    </div>
  );
}

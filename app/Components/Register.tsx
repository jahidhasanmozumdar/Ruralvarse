"use client";
import { useState } from 'react';
import { motion } from 'motion/react';
import { Mic, Globe, HelpCircle, Sparkles } from 'lucide-react';


export default function Register() {
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState<'bn' | 'en'>('bn');

  const handleMicClick = () => {
    setIsListening(!isListening);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-lime-50 to-amber-100 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-30">
        {/* Bamboo pattern texture */}
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 80px,
            rgba(34, 197, 94, 0.1) 80px,
            rgba(34, 197, 94, 0.1) 82px
          )`
        }} />
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 100px,
            rgba(251, 191, 36, 0.1) 100px,
            rgba(251, 191, 36, 0.1) 102px
          )`
        }} />
        
        {/* Floating decorative circles */}
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-emerald-200 to-green-300 rounded-full blur-3xl"
          animate={{
            y: [0, 30, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-40 right-20 w-40 h-40 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full blur-3xl"
          animate={{
            y: [0, -40, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 right-10 w-24 h-24 bg-gradient-to-br from-lime-200 to-green-200 rounded-full blur-3xl"
          animate={{
            y: [0, 20, 0],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Header Icons */}
      <div className="absolute top-6 left-0 right-0 flex justify-between px-6 z-10">
        <motion.button 
          className="p-3 rounded-full bg-white/80 backdrop-blur-md hover:bg-white shadow-lg hover:shadow-xl transition-all border border-emerald-200"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
        >
          <Globe className="w-5 h-5 text-emerald-700" />
        </motion.button>
        <motion.button 
          className="p-3 rounded-full bg-white/80 backdrop-blur-md hover:bg-white shadow-lg hover:shadow-xl transition-all border border-emerald-200"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <HelpCircle className="w-5 h-5 text-emerald-700" />
        </motion.button>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center flex-1 max-w-md w-full relative z-10">
        {/* Logo/Brand Name */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-8 h-8 text-amber-600" />
            <h1 className="text-3xl text-emerald-800">RURALVERSE</h1>
            <Sparkles className="w-8 h-8 text-amber-600" />
          </div>
          <p className="text-center text-emerald-700 text-sm">গ্রামীণ বাজার</p>
        </motion.div>

        {/* Main Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-emerald-900 text-center mb-4 px-4 leading-relaxed">
            আপনি কি একটি নতুন অ্যাকাউন্ট খুলতে চান?
          </h2>
          <p className="text-emerald-700 text-center text-sm px-4">
            {isListening 
              ? (language === 'bn' ? 'শুনছি...' : 'Listening...') 
              : (language === 'bn' ? 'মাইক্রোফোনে আপনার নাম বলুন' : 'Speak your name to the microphone')}
          </p>
        </motion.div>

        {/* Microphone Button */}
        <motion.div 
          className="relative mb-16"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        >
          {/* Animated Glow Rings */}
          {isListening && (
            <>
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 to-green-400"
                style={{
                  width: '200px',
                  height: '200px',
                  left: '50%',
                  top: '50%',
                  x: '-50%',
                  y: '-50%',
                }}
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.6, 0, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 to-orange-400"
                style={{
                  width: '200px',
                  height: '200px',
                  left: '50%',
                  top: '50%',
                  x: '-50%',
                  y: '-50%',
                }}
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.6, 0, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-lime-400 to-green-400"
                style={{
                  width: '200px',
                  height: '200px',
                  left: '50%',
                  top: '50%',
                  x: '-50%',
                  y: '-50%',
                }}
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.6, 0, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.2,
                }}
              />
            </>
          )}

          {/* Main Button */}
          <motion.button
            onClick={handleMicClick}
            className="relative w-44 h-44 rounded-full bg-gradient-to-br from-white to-emerald-50 shadow-2xl flex items-center justify-center cursor-pointer border-4 border-white"
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            animate={isListening ? {
              boxShadow: [
                "0 0 40px rgba(16, 185, 129, 0.6)",
                "0 0 80px rgba(251, 191, 36, 0.8)",
                "0 0 40px rgba(16, 185, 129, 0.6)",
              ],
              rotate: [0, 5, -5, 0],
            } : {
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
            }}
            transition={{
              boxShadow: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              },
              rotate: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }
            }}
          >
            {/* Inner gradient circle */}
            <div className={`absolute inset-4 rounded-full ${
              isListening 
                ? 'bg-gradient-to-br from-emerald-400 via-green-500 to-lime-500' 
                : 'bg-gradient-to-br from-emerald-500 via-green-600 to-lime-600'
            }`} />
            
            <motion.div
              className="relative z-10"
              animate={isListening ? { 
                scale: [1, 1.15, 1],
                rotate: [0, 0, 0],
              } : {}}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Mic 
                className="w-20 h-20 text-white drop-shadow-lg"
                fill={isListening ? 'currentColor' : 'none'}
                strokeWidth={isListening ? 0 : 2}
              />
            </motion.div>

            {/* Sparkle effects */}
            {isListening && (
              <>
                <motion.div
                  className="absolute top-8 right-8"
                  animate={{
                    scale: [0, 1, 0],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Sparkles className="w-6 h-6 text-amber-400" />
                </motion.div>
                <motion.div
                  className="absolute bottom-8 left-8"
                  animate={{
                    scale: [0, 1, 0],
                    rotate: [0, -180, -360],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                >
                  <Sparkles className="w-6 h-6 text-emerald-400" />
                </motion.div>
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Subtext */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <p className="text-slate-600 text-sm mb-4 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            Powered by AI Voice ID (Bangla + English)
            <Sparkles className="w-4 h-4 text-amber-600" />
          </p>
          
          {/* Alternative options */}
          <div className="flex gap-3 justify-center mt-6">
            <button 
        
              className="border-emerald-300 text-emerald-700 hover:bg-emerald-50 text-sm"
            >
              {language === 'bn' ? 'লগইন করুন' : 'Login'}
            </button>
            <button 
           
              className="border-amber-300 text-amber-700 hover:bg-amber-50 text-sm"
            >
              {language === 'bn' ? 'নিবন্ধন করুন' : 'Sign Up'}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 text-center text-xs text-emerald-600"
      >
        <p>সুরক্ষিত ও বিশ্বস্ত • Secure & Trusted</p>
      </motion.div>
    </div>
  );
}

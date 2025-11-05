import { useState } from 'react';
import { motion } from 'motion/react';
import { Mic } from 'lucide-react';
import { VoiceWaves } from './VoiceWaves';

export function Step2Work() {
  const [isRecording, setIsRecording] = useState(false);

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  return (
    <div className="text-center space-y-8">
      <div>
        <h2 className="text-gray-800 mb-3">What Is Your Work?</h2>
        <p className="text-gray-600">Tell us about your occupation</p>
      </div>

      <div className="flex flex-col items-center">
        {/* Voice Input Button */}
        <motion.button
          onClick={toggleRecording}
          className={`relative px-8 py-6 rounded-2xl shadow-lg transition-all ${
            isRecording
              ? 'bg-gradient-to-r from-green-500 to-green-600'
              : 'bg-gradient-to-r from-green-600 to-green-700'
          }`}
          whileTap={{ scale: 0.95 }}
          animate={
            isRecording
              ? {
                  boxShadow: [
                    '0 4px 20px rgba(34, 197, 94, 0.3)',
                    '0 8px 30px rgba(34, 197, 94, 0.5)',
                    '0 4px 20px rgba(34, 197, 94, 0.3)',
                  ],
                }
              : {}
          }
          transition={{
            duration: 1.5,
            repeat: isRecording ? Infinity : 0,
            ease: 'easeInOut',
          }}
        >
          <div className="flex items-center gap-3">
            <Mic className="w-8 h-8 text-white" />
            <span className="text-white">Voice Input</span>
          </div>
        </motion.button>

        {/* Voice Waves */}
        {isRecording && (
          <div className="mt-8">
            <VoiceWaves />
          </div>
        )}

        {/* Status Text */}
        <motion.p
          className={`mt-6 ${isRecording ? 'text-green-700' : 'text-gray-500'}`}
          animate={isRecording ? { opacity: [1, 0.6, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {isRecording ? '🎤 Recording...' : 'Tap to start recording'}
        </motion.p>

        {/* Example suggestions */}
        <div className="mt-8 flex flex-wrap gap-2 justify-center">
          <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm">
            Farmer
          </span>
          <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm">
            Teacher
          </span>
          <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm">
            Shopkeeper
          </span>
        </div>
      </div>
    </div>
  );
}

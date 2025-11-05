import { useState } from 'react';
import { motion } from 'motion/react';
import { Mic } from 'lucide-react';
import { VoiceWaves } from './VoiceWaves';

export function Step1Name() {
  const [isRecording, setIsRecording] = useState(false);

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  return (
    <div className="text-center space-y-8">
      <div>
        <h2 className="text-gray-800 mb-3">Say Your Name</h2>
        <p className="text-gray-600">Press the microphone and speak clearly</p>
      </div>

      <div className="flex flex-col items-center">
        {/* Microphone Button */}
        <motion.button
          onClick={toggleRecording}
          className="relative"
          whileTap={{ scale: 0.95 }}
        >
          {/* Glowing rings */}
          {isRecording && (
            <>
              <motion.div
                className="absolute inset-0 rounded-full bg-green-400"
                style={{ scale: 1 }}
                animate={{
                  scale: [1, 1.5, 1.8],
                  opacity: [0.6, 0.3, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-yellow-400"
                style={{ scale: 1 }}
                animate={{
                  scale: [1, 1.3, 1.6],
                  opacity: [0.5, 0.2, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeOut',
                  delay: 0.3,
                }}
              />
            </>
          )}

          {/* Main microphone button */}
          <motion.div
            className={`relative w-32 h-32 rounded-full flex items-center justify-center shadow-2xl ${
              isRecording
                ? 'bg-gradient-to-br from-green-500 to-green-600'
                : 'bg-gradient-to-br from-green-600 to-green-700'
            }`}
            animate={
              isRecording
                ? {
                    boxShadow: [
                      '0 0 20px rgba(34, 197, 94, 0.5)',
                      '0 0 40px rgba(34, 197, 94, 0.8)',
                      '0 0 20px rgba(34, 197, 94, 0.5)',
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
            <Mic className="w-16 h-16 text-white" />
          </motion.div>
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
          {isRecording ? '🎤 Listening...' : 'Tap to record'}
        </motion.p>
      </div>
    </div>
  );
}

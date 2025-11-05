import { motion } from 'motion/react';

export function VoiceWaves() {
  const bars = [0, 1, 2, 3, 4];

  return (
    <div className="flex items-center justify-center gap-1.5">
      {bars.map((i) => (
        <motion.div
          key={i}
          className="w-1.5 bg-gradient-to-t from-green-600 to-green-400 rounded-full"
          animate={{
            height: ['12px', '32px', '12px'],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  );
}

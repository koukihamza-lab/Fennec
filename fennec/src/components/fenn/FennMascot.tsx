import { motion } from 'framer-motion';
import { cn } from '../../utils/cn.ts';

interface FennMascotProps {
  className?: string;
  pose?: 'standing' | 'sitting' | 'waving' | 'sleeping' | 'excited' | 'listening';
  expression?: 'neutral' | 'happy' | 'sleepy' | 'excited' | 'sad';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeMap = { sm: 80, md: 120, lg: 180, xl: 260 };

export default function FennMascot({
  className,
  pose = 'standing',
  expression = 'neutral',
  size = 'md',
}: FennMascotProps) {
  const px = sizeMap[size];
  const isSleepy = expression === 'sleepy' || pose === 'sleeping';
  const isExcited = expression === 'excited' || pose === 'excited';
  const isWaving = pose === 'waving';
  const isListening = pose === 'listening';
  const isHappy = expression === 'happy';
  const isSad = expression === 'sad';

  return (
    <svg
      viewBox="0 0 200 200"
      width={px}
      height={px}
      className={cn('overflow-visible', className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Tail */}
      <motion.path
        d="M170,150 Q185,130 190,110 Q195,90 185,80"
        stroke="#E8893A"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
        animate={
          isExcited
            ? { d: [
                "M170,150 Q185,130 190,110 Q195,90 185,80",
                "M170,150 Q190,120 195,105 Q200,85 185,75",
                "M170,150 Q185,130 190,110 Q195,90 185,80",
              ]}
            : {}
        }
        transition={isExcited ? { duration: 0.4, repeat: Infinity } : {}}
      />

      {/* Body */}
      <ellipse cx="90" cy="130" rx="45" ry="35" fill="#E8893A" />
      <ellipse cx="90" cy="138" rx="35" ry="18" fill="#D4782E" />

      {/* Chest */}
      <ellipse cx="90" cy="120" rx="22" ry="20" fill="#F5C491" />

      {/* Left Ear */}
      <motion.path
        d="M50,65 Q35,20 55,30 Q60,35 58,55"
        fill="#E8893A"
        stroke="#D4782E"
        strokeWidth="2"
        animate={isListening ? { rotate: [-5, 5, -5] } : {}}
        transition={isListening ? { duration: 2, repeat: Infinity } : {}}
      />
      <path d="M52,55 Q42,30 55,35 Q57,40 56,52" fill="#F5C491" />

      {/* Right Ear */}
      <motion.path
        d="M130,65 Q145,20 125,30 Q120,35 122,55"
        fill="#E8893A"
        stroke="#D4782E"
        strokeWidth="2"
        animate={isListening ? { rotate: [5, -5, 5] } : {}}
        transition={isListening ? { duration: 2, repeat: Infinity } : {}}
      />
      <path d="M128,55 Q138,30 125,35 Q123,40 124,52" fill="#F5C491" />

      {/* Head */}
      <ellipse cx="90" cy="85" rx="38" ry="30" fill="#E8893A" />
      <ellipse cx="90" cy="90" rx="32" ry="20" fill="#F5C491" />

      {/* Eyes */}
      {!isSleepy ? (
        <>
          <motion.ellipse
            cx="76" cy="82" rx="5" ry="6" fill="#2D1A0A"
            animate={isExcited ? { scaleY: 0.3 } : {}}
            transition={isExcited ? { duration: 0.15, repeat: Infinity, repeatType: 'mirror' } : {}}
          />
          <motion.ellipse
            cx="104" cy="82" rx="5" ry="6" fill="#2D1A0A"
            animate={isExcited ? { scaleY: 0.3 } : {}}
            transition={isExcited ? { duration: 0.15, repeat: Infinity, repeatType: 'mirror', delay: 0.05 } : {}}
          />
          {/* Eye shine */}
          <ellipse cx="74" cy="79" rx="2" ry="2" fill="white" opacity="0.6" />
          <ellipse cx="102" cy="79" rx="2" ry="2" fill="white" opacity="0.6" />
        </>
      ) : (
        <>
          <line x1="70" y1="84" x2="80" y2="84" stroke="#2D1A0A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="100" y1="84" x2="110" y2="84" stroke="#2D1A0A" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {/* Nose */}
      <ellipse cx="90" cy="92" rx="4" ry="3" fill="#2D1A0A" />

      {/* Mouth */}
      {isHappy ? (
        <path d="M82,98 Q90,106 98,98" stroke="#2D1A0A" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : isSad ? (
        <path d="M84,100 Q90,95 96,100" stroke="#2D1A0A" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : isExcited ? (
        <path d="M82,98 Q90,108 98,98" stroke="#2D1A0A" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M85,98 Q90,101 95,98" stroke="#2D1A0A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      )}

      {/* Whiskers */}
      <line x1="65" y1="90" x2="52" y2="86" stroke="#2D1A0A" strokeWidth="1" opacity="0.3" />
      <line x1="65" y1="94" x2="50" y2="94" stroke="#2D1A0A" strokeWidth="1" opacity="0.3" />
      <line x1="65" y1="98" x2="52" y2="102" stroke="#2D1A0A" strokeWidth="1" opacity="0.3" />
      <line x1="115" y1="90" x2="128" y2="86" stroke="#2D1A0A" strokeWidth="1" opacity="0.3" />
      <line x1="115" y1="94" x2="130" y2="94" stroke="#2D1A0A" strokeWidth="1" opacity="0.3" />
      <line x1="115" y1="98" x2="128" y2="102" stroke="#2D1A0A" strokeWidth="1" opacity="0.3" />

      {/* Left arm */}
      <motion.g
        animate={isWaving ? { rotate: [0, -25, 0, -25, 0] } : {}}
        transition={isWaving ? { duration: 0.8, repeat: Infinity } : {}}
        style={{ transformOrigin: '55px 125px' }}
      >
        <path d="M50,120 Q35,110 30,100" stroke="#D4782E" strokeWidth="8" strokeLinecap="round" fill="none" />
        <circle cx="30" cy="98" r="5" fill="#F5C491" />
      </motion.g>

      {/* Right arm */}
      {isWaving && (
        <motion.g
          animate={{ rotate: [0, 25, 0, 25, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          style={{ transformOrigin: '125px 125px' }}
        >
          <path d="M130,120 Q145,110 150,100" stroke="#D4782E" strokeWidth="8" strokeLinecap="round" fill="none" />
          <circle cx="150" cy="98" r="5" fill="#F5C491" />
        </motion.g>
      )}

      {/* Feet */}
      <ellipse cx="70" cy="160" rx="15" ry="6" fill="#D4782E" />
      <ellipse cx="110" cy="160" rx="15" ry="6" fill="#D4782E" />

      {/* Float animation wrapper */}
      <motion.g
        animate={isSleepy ? {} : { y: [0, -6, 0] }}
        transition={isSleepy ? {} : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* duplicate head + body + ears in here if we want full float */}
      </motion.g>
    </svg>
  );
}

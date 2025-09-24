import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

export default function HeroSection() {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'AI-Powered Violence Detection';
  const subtitle = 'Bảo vệ các cộng đồng với các hệ thống giám sát trí tuệ nhân tạo tiên tiến';

  // Dãy màu neon xen kẽ
  const colors = ["#fff"];

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden tech-lines">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1650172452637-8a1c183f2524?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJ2ZWlsbGFuY2UlMjBjYW1lcmElMjBzZWN1cml0eSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU4Njk5NDEzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="AI Surveillance Background"
          className="w-full h-full object-cover text-black opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A23] text-black via-[#0A0A23]/90 to-transparent"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-10">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#00E5FF] rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0
            }}
            animate={{
              y: -10,
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="space-y-8"
        >
          {/* Main Title with Typewriter Effect + Multi-color */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold">
              {displayedText.split("").map((char, index) => (
                <span
                  key={index}
                  style={{ color: colors[index % colors.length] }}
                  className="drop-shadow-[0_0_8px_rgba(0,229,255,0.6)]"
                >
                  {char}
                </span>
              ))}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="text-[#00E5FF]"
              >
                |
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 1 }}
              className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed"
            >
              {subtitle}
            </motion.p>
          </div>

          {/* Detection Demo Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative mx-auto max-w-md rounded-2xl p-6 bg-[#1A1A2E]/90 border border-[#FF3B30]/40 shadow-lg"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="mx-auto w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF3B30] to-[#FF6B3B] shadow-lg"
            >
              <span className="text-white text-2xl">⚠️</span>
            </motion.div>
            <div className="mt-4 px-6 py-3 rounded-lg bg-[#FF3B30]/20 border border-[#FF3B30]/70 text-center">
              <span className="text-[#FF3B30] font-bold text-lg tracking-wide">
                BẠO LỰC ĐƯỢC PHÁT HIỆN
              </span>
            </div>
            <p className="text-white/70 mt-3 text-sm text-center">
              Phân tích mối đe dọa theo thời gian thực & gửi cảnh báo tức thì
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12"
          >
            {/* <Button
              size="lg"
              className="group relative px-8 py-4 bg-gradient-to-r from-[#00E5FF] to-[#0A84FF] hover:from-[#0A84FF] hover:to-[#00E5FF] text-[#0A0A23] font-bold text-lg border-0 animate-pulse-neon transform hover:scale-105 transition-all duration-300"
            >
              Get Started
              <motion.div
                className="absolute inset-0 bg-white/20 rounded-lg"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </Button> */}

            <Button
              variant="outline"
              size="lg"
              className="px-8 py-4 border-2 border-[#FF2D92] text-[#FF2D92] bg-transparent hover:bg-[#FF2D92]/20 font-bold text-lg neon-glow-magenta transform hover:scale-105 transition-all duration-300"
            >
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-[#00E5FF] rounded-full flex justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
            className="w-1 h-3 bg-[#00E5FF] rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

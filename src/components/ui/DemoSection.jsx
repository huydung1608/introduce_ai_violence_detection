import { motion } from 'framer-motion';
import { useState } from 'react';
import { Play, Pause, Volume2, Maximize } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

export default function DemoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  const handlePlayDemo = () => {
    setIsPlaying(!isPlaying);

    if (!isPlaying) {
      // Simulate detection after 3 seconds
      setTimeout(() => {
        setShowAlert(true);
        // Hide alert after 3 seconds
        setTimeout(() => setShowAlert(false), 3000);
      }, 3000);
    } else {
      setShowAlert(false);
    }
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Circuit Pattern */}
      <div className="absolute inset-0 tech-lines opacity-10"></div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#FF2D92]">
            Trải nghiệm AI phát hiện bạo lực trong thực tế
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Theo dõi hệ thống AI tiên tiến của chúng tôi nhận diện và phản ứng với các mối đe dọa trong các tình huống giám sát thời gian thực.          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Demo Video Container */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* 3D Device Frame */}
            <div className="relative perspective-1000">
              <motion.div
                className="relative glassmorphism rounded-3xl p-6 transform-gpu"
                whileHover={{ rotateY: 5, rotateX: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{
                  transformStyle: "preserve-3d"
                }}
              >
                {/* Screen Bezel */}
                <div className="bg-gradient-to-br from-[#0A0A23] to-[#1a1a3a] rounded-2xl p-4 relative overflow-hidden">
                  {/* Corner LEDs */}
                  <div className="absolute top-2 left-2 w-3 h-3 bg-[#00E5FF] rounded-full animate-pulse"></div>
                  <div className="absolute top-2 right-2 w-3 h-3 bg-[#FF2D92] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>

                  {/* Video Display */}
                  <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-[#00E5FF]/30">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1650172452637-8a1c183f2524?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJ2ZWlsbGFuY2UlMjBjYW1lcmElMjBzZWN1cml0eSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU4Njk5NDEzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Surveillance Demo"
                      className="w-full h-full object-cover"
                    />

                    {/* Play Overlay */}
                    {!isPlaying && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <motion.button
                          onClick={handlePlayDemo}
                          className="w-20 h-20 bg-gradient-to-r from-[#00E5FF] to-[#0A84FF] rounded-full flex items-center justify-center text-[#0A0A23] hover:from-[#0A84FF] hover:to-[#00E5FF] transition-all duration-300"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Play size={32} className="ml-1" />
                        </motion.button>
                      </div>
                    )}

                    {/* Detection Overlay */}
                    {isPlaying && (
                      <div className="absolute inset-0">
                        {/* Scanning Lines */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00E5FF]/20 to-transparent h-8"
                          animate={{ y: [-32, 400] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />

                        {/* Detection Boxes */}
                        <motion.div
                          className="absolute w-32 h-40 border-2 border-[#00E5FF] rounded"
                          style={{ top: '30%', left: '20%' }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0, 1, 0] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 1 }}
                        />

                        <motion.div
                          className="absolute w-28 h-36 border-2 border-[#00E5FF] rounded"
                          style={{ top: '40%', right: '25%' }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0, 1, 0] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 1.5 }}
                        />

                        {/* Violence Detection Alert */}
                        {showAlert && (
                          <motion.div
                            className="absolute w-40 h-44 border-4 border-[#FF3B30] rounded bg-[#FF3B30]/20"
                            style={{ top: '25%', left: '35%' }}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{
                              scale: [0, 1.1, 1],
                              opacity: 1,
                              boxShadow: [
                                '0 0 20px #FF3B30',
                                '0 0 40px #FF3B30',
                                '0 0 20px #FF3B30'
                              ]
                            }}
                            transition={{ duration: 0.5 }}
                          >
                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#FF3B30] text-white px-3 py-1 rounded text-sm font-bold">
                              VIOLENCE DETECTED
                            </div>
                          </motion.div>
                        )}
                      </div>
                    )}

                    {/* Video Controls */}
                    {isPlaying && (
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-black/80 rounded-lg px-4 py-2">
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={handlePlayDemo}
                            className="text-white hover:text-[#00E5FF] transition-colors"
                          >
                            <Pause size={20} />
                          </button>
                          <button className="text-white hover:text-[#00E5FF] transition-colors">
                            <Volume2 size={20} />
                          </button>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-white text-sm">00:05 / 00:30</span>
                          <button className="text-white hover:text-[#00E5FF] transition-colors">
                            <Maximize size={20} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Status Indicators */}
                <div className="mt-4 flex justify-between items-center text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-white/70">LIVE</span>
                  </div>
                  <div className="text-[#00E5FF]">Camera 01 - Main Entrance</div>
                </div>
              </motion.div>
            </div>

            {/* Alert Notification */}
            {showAlert && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 0.8 }}
                className="absolute -bottom-4 right-4 bg-[#FF3B30] text-white px-6 py-4 rounded-xl shadow-2xl max-w-xs"
              >
                <div className="flex items-center space-x-3">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5, repeat: 3 }}
                  >
                    🚨
                  </motion.div>
                  <div>
                    <div className="font-bold text-sm">SECURITY ALERT</div>
                    <div className="text-xs opacity-90">Violence detected at Camera 01</div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Demo Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white font-['Orbitron']">
                Phân tích thời gian thực nâng cao
              </h3>
              <p className="text-lg text-white/80 leading-relaxed">
                Hệ thống AI của chúng tôi liên tục phân tích luồng video, xác định các mối đe dọa tiềm ẩn với độ chính xác chưa từng có. Hãy quan sát cách nó phát hiện ngay lập tức hành vi bạo lực và gửi cảnh báo tức thời đến đội ngũ an ninh.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              {[
                { icon: "🎯", title: "Phát hiện chính xác", desc: "99,7% độ chính xác trong việc xác định các sự cố bạo lực" },
                { icon: "⚡", title: "Phản ứng tức thì", desc: "Tạo và gửi cảnh báo trong thời gian dưới một giây." },
                { icon: "🔍", title: "Hỗ trợ đa camera", desc: "Giám sát đồng thời hàng nghìn camera." },
                { icon: "🛡️", title: "Giảm thiểu báo động giả", desc: "Các thuật toán tiên tiến giúp hạn chế cảnh báo sai." }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 glassmorphism rounded-xl p-4"
                >
                  <span className="text-2xl">{feature.icon}</span>
                  <div>
                    <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                    <p className="text-white/70 text-sm">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-[#FF2D92] to-[#FF3B30] hover:from-[#FF3B30] hover:to-[#FF2D92] text-white font-bold py-4 border-0 neon-glow-magenta transform hover:scale-105 transition-all duration-300"
              >
                Yêu cầu bản demo đầy đủ
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
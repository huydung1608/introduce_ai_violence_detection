import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Camera, Brain, AlertTriangle, Shield } from 'lucide-react';

const pipelineSteps = [
  {
    icon: Camera,
    title: "Đầu vào từ camera",
    description: "Luồng video độ phân giải cao từ các camera an ninh.",
    color: "#00E5FF",
    delay: 0
  },
  {
    icon: Brain,
    title: "AI phân tích",
    description: "Các thuật toán học máy tiên tiến xử lý dữ liệu hình ảnh.",
    color: "#0A84FF",
    delay: 0.5
  },
  {
    icon: AlertTriangle,
    title: "Phát hiện mối đe dọa”",
    description: "Nhận diện theo thời gian thực các hành vi và sự cố bạo lực.",
    color: "#FF2D92",
    delay: 1
  },
  {
    icon: Shield,
    title: "Cảnh báo tức thì",
    description: "Gửi thông báo ngay lập tức tới đội ngũ an ninh và cơ quan chức năng.",
    color: "#FF3B30",
    delay: 1.5
  }
];

export default function PipelineSection() {
  const [activeStep, setActiveStep] = useState(-1);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Start the animation sequence
          pipelineSteps.forEach((_, index) => {
            setTimeout(() => {
              setActiveStep(index);
            }, index * 1000 + 500);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Animated Circuit Lines */}
        <svg className="absolute w-full h-full opacity-20" viewBox="0 0 1200 600">
          <motion.path
            d="M 0 300 L 300 300 L 600 300 L 900 300 L 1200 300"
            stroke="url(#gradient)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="10,5"
            initial={{ pathLength: 0 }}
            animate={isVisible ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="33%" stopColor="#0A84FF" />
              <stop offset="66%" stopColor="#FF2D92" />
              <stop offset="100%" stopColor="#FF3B30" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#FF2D92]">
            Cách hoạt động của AI Pipeline của chúng tôi
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Từ đầu vào video đến cảnh báo tức thì - các quy trình của hệ thống AI tiên tiến của chúng tôi
          </p>
        </motion.div>

        {/* Desktop Pipeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connection Lines */}
            <div className="absolute top-1/2 left-0 right-0 h-1 transform -translate-y-1/2 flex justify-between items-center px-32">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="flex-1 flex items-center">
                  <motion.div
                    className="h-1 bg-gradient-to-r from-[#00E5FF] to-[#0A84FF] flex-1"
                    initial={{ scaleX: 0 }}
                    animate={activeStep > index ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.5 + 0.8 }}
                    style={{ transformOrigin: 'left' }}
                  />
                  <motion.div
                    className="w-4 h-4 bg-[#00E5FF] rounded-full ml-2"
                    initial={{ scale: 0 }}
                    animate={activeStep > index ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.5 + 1 }}
                  />
                </div>
              ))}
            </div>

            {/* Pipeline Steps */}
            <div className="grid grid-cols-4 gap-8">
              {pipelineSteps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50, scale: 0.8 }}
                    animate={
                      activeStep >= index
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0.3, y: 50, scale: 0.8 }
                    }
                    transition={{
                      duration: 0.6,
                      delay: step.delay,
                      type: "spring",
                      stiffness: 100
                    }}
                    className="relative group"
                  >
                    <div className="glassmorphism rounded-2xl p-8 text-center relative overflow-hidden transform group-hover:scale-105 transition-all duration-300">
                      {/* Glowing Background */}
                      <motion.div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20"
                        style={{ backgroundColor: step.color }}
                        animate={activeStep >= index ? {
                          opacity: [0, 0.2, 0],
                        } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                      />

                      {/* Icon */}
                      <div className="relative z-10 mb-6">
                        <motion.div
                          className="w-20 h-20 mx-auto rounded-full flex items-center justify-center border-2"
                          style={{ borderColor: step.color }}
                          animate={activeStep >= index ? {
                            boxShadow: [
                              `0 0 20px ${step.color}40`,
                              `0 0 40px ${step.color}60`,
                              `0 0 20px ${step.color}40`
                            ]
                          } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <IconComponent
                            size={40}
                            style={{ color: step.color }}
                          />
                        </motion.div>
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-bold text-white mb-4 font-['Orbitron']">
                        {step.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed">
                        {step.description}
                      </p>

                      {/* Step Number */}
                      <div
                        className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2"
                        style={{
                          borderColor: step.color,
                          backgroundColor: activeStep >= index ? step.color : 'transparent',
                          color: activeStep >= index ? '#0A0A23' : step.color
                        }}
                      >
                        {index + 1}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Pipeline */}
        <div className="lg:hidden space-y-8">
          {pipelineSteps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={
                  activeStep >= index
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0.3, x: -50 }
                }
                transition={{
                  duration: 0.6,
                  delay: step.delay,
                  type: "spring",
                  stiffness: 100
                }}
                className="relative"
              >
                <div className="glassmorphism rounded-2xl p-6 flex items-center space-x-6">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center border-2 flex-shrink-0"
                    style={{ borderColor: step.color }}
                  >
                    <IconComponent
                      size={32}
                      style={{ color: step.color }}
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-2 font-['Orbitron']">
                      {step.title}
                    </h3>
                    <p className="text-white/70 text-sm">
                      {step.description}
                    </p>
                  </div>

                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 flex-shrink-0"
                    style={{
                      borderColor: step.color,
                      backgroundColor: activeStep >= index ? step.color : 'transparent',
                      color: activeStep >= index ? '#0A0A23' : step.color
                    }}
                  >
                    {index + 1}
                  </div>
                </div>

                {/* Connection Line for Mobile */}
                {index < pipelineSteps.length - 1 && (
                  <motion.div
                    className="w-1 h-8 bg-gradient-to-b from-[#00E5FF] to-[#0A84FF] mx-8 my-2"
                    initial={{ scaleY: 0 }}
                    animate={activeStep > index ? { scaleY: 1 } : { scaleY: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.5 + 0.8 }}
                    style={{ transformOrigin: 'top' }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Performance Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glassmorphism rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-6 font-['Orbitron']">
              Khả năng xử lý theo thời gian thực
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#00E5FF] mb-2">300ms</div>
                <div className="text-white/70">Thời gian xử lý trung bình
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF2D92] mb-2">99.7%</div>
                <div className="text-white/70">Tỷ lệ chính xác</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF3B30] mb-2">24/7</div>
                <div className="text-white/70">Giám sát liên tục</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
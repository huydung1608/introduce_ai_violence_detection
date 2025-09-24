import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

const stats = [
  { number: 99.7, suffix: "%", label: "Độ chính xác phát hiện", description: "Độ chính xác trong việc xác định các sự cố bạo lực" },
  { number: 0.3, suffix: "s", label: "Thời gian phản hồi", description: "Nhận dạng mối đe dọa cực nhanh" },
  { number: 10, suffix: "+", label: "Camera kết nối", description: "Có thể mở rộng trên nhiều vị trí" },
  { number: 24, suffix: "/7", label: "Giám sát", description: "Bảo vệ giám sát liên tục" }
];

function AnimatedCounter({ target, suffix, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target, isVisible]);

  return (
    <span className="text-neon">
      {target === 24 ? Math.floor(count) : count.toFixed(1)}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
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
      {/* Background Grid */}
      <div className="absolute inset-0 tech-lines opacity-20"></div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#FF2D92]">
            Các chỉ số hiệu năng mạnh mẽ
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Công nghệ AI hàng đầu trong ngành, mang lại độ chính xác và tốc độ vượt trội trong phát hiện bạo lực.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="glassmorphism rounded-2xl p-8 text-center relative overflow-hidden transform group-hover:scale-105 transition-all duration-300">
                {/* Animated Background Glow */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/10 to-[#FF2D92]/10 rounded-2xl"
                  animate={{
                    background: [
                      "linear-gradient(135deg, rgba(0, 229, 255, 0.1), rgba(255, 45, 146, 0.1))",
                      "linear-gradient(135deg, rgba(255, 45, 146, 0.1), rgba(0, 229, 255, 0.1))",
                      "linear-gradient(135deg, rgba(0, 229, 255, 0.1), rgba(255, 45, 146, 0.1))"
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                {/* Glowing Border */}
                <div className="absolute inset-0 rounded-2xl border border-[#00E5FF]/30 group-hover:border-[#00E5FF]/60 transition-colors duration-300"></div>

                {/* Content */}
                <div className="relative z-10">
                  <motion.div
                    className="text-5xl md:text-6xl font-bold mb-4"
                    animate={isVisible ? {
                      textShadow: [
                        "0 0 20px rgba(0, 229, 255, 0.8)",
                        "0 0 40px rgba(0, 229, 255, 0.8)",
                        "0 0 20px rgba(0, 229, 255, 0.8)"
                      ]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <AnimatedCounter
                      target={stat.number}
                      suffix={stat.suffix}
                      isVisible={isVisible}
                    />
                  </motion.div>

                  <h3 className="text-xl font-bold text-white mb-3 font-['Orbitron']">
                    {stat.label}
                  </h3>

                  <p className="text-white/60 leading-relaxed">
                    {stat.description}
                  </p>
                </div>

                {/* Corner Accents */}
                <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#00E5FF] opacity-50"></div>
                <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#00E5FF] opacity-50"></div>
                <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#00E5FF] opacity-50"></div>
                <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#00E5FF] opacity-50"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="glassmorphism rounded-2xl p-8 max-w-2xl mx-auto">
            <p className="text-lg text-white/80 mb-4">
              Tham gia hàng ngàn tổ chức trên toàn thế giới bảo vệ cộng đồng của họ
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-[#00E5FF]">
              <span>✓ Bảo mật cấp độ doanh nghiệp</span>
              <span>✓ 24/7 Hỗ trợ</span>
              <span>✓ Triển khai trên Cloud và tại chỗ</span>
              <span>✓ Tích hợp dễ dàng</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
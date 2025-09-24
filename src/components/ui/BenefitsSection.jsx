import { useState } from 'react';
import { Shield, Clock, Users, TrendingUp, AlertTriangle, Eye, Zap, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
  {
    icon: Shield,
    title: "Tăng cường an ninh",
    description: "Phát hiện mối đe dọa chủ động, ngăn chặn sự cố trước khi leo thang",
    color: "#00E5FF",
    rotation: 0
  },
  {
    icon: Clock,
    title: "Giám sát 24/7",
    description: "Theo dõi liên tục, loại bỏ rủi ro do mệt mỏi hoặc bỏ sót của con người",
    color: "#0A84FF",
    rotation: 5
  },
  {
    icon: Users,
    title: "An toàn nhân sự",
    description: "Bảo vệ nhân viên và khách bằng khả năng nhận diện mối đe dọa thông minh",
    color: "#FF2D92",
    rotation: -3
  },
  {
    icon: TrendingUp,
    title: "Giảm chi phí",
    description: "Tối ưu chi phí nhân sự an ninh đồng thời mở rộng phạm vi giám sát",
    color: "#FF3B30",
    rotation: 2
  },
  {
    icon: AlertTriangle,
    title: "Cảnh báo tức thì",
    description: "Thông báo thời gian thực cho phép phản ứng ngay với mối đe dọa",
    color: "#00E5FF",
    rotation: -5
  },
  {
    icon: Eye,
    title: "Phủ sóng toàn diện",
    description: "Giám sát đồng thời nhiều địa điểm với độ chính xác của AI",
    color: "#0A84FF",
    rotation: 4
  },
  {
    icon: Zap,
    title: "Tốc độ siêu nhanh",
    description: "Phát hiện và tạo cảnh báo dưới 1 giây",
    color: "#FF2D92",
    rotation: -2
  },
  {
    icon: Lock,
    title: "Bảo mật dữ liệu",
    description: "Chuẩn mã hóa và bảo vệ quyền riêng tư ở cấp độ doanh nghiệp",
    color: "#FF3B30",
    rotation: 1
  }
];


export default function BenefitsSection() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#00E5FF] rounded-full opacity-30"
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              opacity: [0.3, 0.8, 0.3]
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

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#FF2D92]">
            Tại sao nên chọn giải pháp an ninh AI của chúng tôi
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Biến đổi hạ tầng an ninh của bạn với công nghệ AI tiên tiến, mang lại khả năng bảo vệ vượt trội và sự an tâm tuyệt đối.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative"
              >
                <motion.div
                  className="glassmorphism rounded-2xl p-6 text-center relative overflow-hidden h-full cursor-pointer"
                  whileHover={{
                    scale: 1.05,
                    rotateY: benefit.rotation,
                    z: 50
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    perspective: "1000px"
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20
                  }}
                >
                  {/* Animated Background Glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20"
                    style={{ backgroundColor: benefit.color }}
                    animate={hoveredCard === index ? {
                      opacity: [0, 0.3, 0.1],
                      scale: [1, 1.1, 1]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  />

                  {/* Neon Border Effect */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-opacity-60 transition-all duration-300"
                    style={{ borderColor: benefit.color }}
                    animate={hoveredCard === index ? {
                      boxShadow: [
                        `0 0 20px ${benefit.color}40`,
                        `0 0 40px ${benefit.color}60`,
                        `0 0 20px ${benefit.color}40`
                      ]
                    } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />

                  {/* Icon Container */}
                  <div className="relative z-10 mb-6">
                    <motion.div
                      className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center border-2 group-hover:border-opacity-80 transition-all duration-300"
                      style={{ borderColor: benefit.color }}
                      animate={hoveredCard === index ? {
                        rotateY: [0, 360],
                        scale: [1, 1.1, 1]
                      } : {}}
                      transition={{
                        rotateY: { duration: 1, ease: "easeInOut" },
                        scale: { duration: 0.5 }
                      }}
                    >
                      <IconComponent
                        size={32}
                        style={{ color: benefit.color }}
                      />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 space-y-4">
                    <h3 className="text-lg font-bold text-white font-['Orbitron'] group-hover:text-opacity-100 transition-all duration-300">
                      {benefit.title}
                    </h3>

                    <p className="text-white/70 text-sm leading-relaxed group-hover:text-white/90 transition-all duration-300">
                      {benefit.description}
                    </p>
                  </div>

                  {/* Corner Decorations */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 opacity-30 group-hover:opacity-70 transition-opacity duration-300" style={{ borderColor: benefit.color }}></div>
                  <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 opacity-30 group-hover:opacity-70 transition-opacity duration-300" style={{ borderColor: benefit.color }}></div>
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 opacity-30 group-hover:opacity-70 transition-opacity duration-300" style={{ borderColor: benefit.color }}></div>
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 opacity-30 group-hover:opacity-70 transition-opacity duration-300" style={{ borderColor: benefit.color }}></div>

                  {/* Hover Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                    animate={hoveredCard === index ? {
                      x: [-200, 400]
                    } : {}}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="glassmorphism rounded-3xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-4 font-['Orbitron']">
                Được tin dùng bởi các tập đoàn hàng đầu
              </h3>
              <p className="text-white/70">
                Hàng nghìn tổ chức trên toàn thế giới tin tưởng giải pháp an ninh AI của chúng tôi
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#00E5FF] mb-2">1000+</div>
                <div className="text-white/70 text-sm">Triển khai đang hoạt động</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#0A84FF] mb-2">99.9%</div>
                <div className="text-white/70 text-sm">Độ tin cậy thời gian hoạt động</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF2D92] mb-2">50M+</div>
                <div className="text-white/70 text-sm">Giờ giám sát</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF3B30] mb-2">10K+</div>
                <div className="text-white/70 text-sm">Mối đe dọa được ngăn chặn</div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
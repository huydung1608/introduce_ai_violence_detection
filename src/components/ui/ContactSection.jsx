import { motion } from 'framer-motion';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', company: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "Huydung160104@gmail.com",
      color: "#00E5FF"
    },
    {
      icon: Phone,
      title: "Số điện thoại",
      value: "+84 867632954",
      color: "#0A84FF"
    },
    {
      icon: MapPin,
      title: "Vị Trí",
      value: "Triều Khúc, Thanh Xuân, Hà Nội",
      color: "#FF2D92"
    }
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Particles */}
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#00E5FF] rounded-full opacity-30"
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: Math.random() * 4 + 3,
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
          <h2 className="text-4xl md:text-5xl py-2 font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#FF2D92]">
            Sẵn sàng bảo vệ tương lai của bạn?
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Hãy liên hệ với đội ngũ chuyên gia của chúng tôi để trao đổi về cách hệ thống phát hiện bạo lực ứng dụng AI có thể chuyển đổi hạ tầng an ninh và nâng cao khả năng bảo vệ toàn diện.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glassmorphism rounded-3xl p-8 relative overflow-hidden">
              {/* Form Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-4 font-['Orbitron']">
                  Yêu Cầu Demo
                </h3>
                <p className="text-white/70">
                  Vui lòng điền vào biểu mẫu dưới đây, đội ngũ của chúng tôi sẽ liên hệ trong vòng 24 giờ
                </p>
              </div>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 1, repeat: 2 }}
                    className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <span className="text-white text-2xl">✓</span>
                  </motion.div>
                  <h4 className="text-xl font-bold text-white mb-2">Đã gửi thành công!</h4>
                  <p className="text-white/70">
                    Cảm ơn bạn đã quan tâm. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-white/80 text-sm">Họ và Tên *</label>
                      <motion.div
                        whileFocus={{ scale: 1.02 }}
                        className="relative"
                      >
                        <Input
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="glassmorphism border-[#00E5FF]/30 text-white placeholder-white/50 focus:border-[#00E5FF] focus:ring-2 focus:ring-[#00E5FF]/20 transition-all duration-300"
                          placeholder="Nhập họ và tên đầy đủ"
                        />
                        <motion.div
                          className="absolute inset-0 rounded-lg border-2 border-[#00E5FF] opacity-0 pointer-events-none"
                          whileFocus={{ opacity: 0.3 }}
                        />
                      </motion.div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-white/80 text-sm">Địa chỉ Email *</label>
                      <motion.div
                        whileFocus={{ scale: 1.02 }}
                        className="relative"
                      >
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="glassmorphism border-[#00E5FF]/30 text-white placeholder-white/50 focus:border-[#00E5FF] focus:ring-2 focus:ring-[#00E5FF]/20 transition-all duration-300"
                          placeholder="Nhập địa chỉ email"
                        />
                        <motion.div
                          className="absolute inset-0 rounded-lg border-2 border-[#00E5FF] opacity-0 pointer-events-none"
                          whileFocus={{ opacity: 0.3 }}
                        />
                      </motion.div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-white/80 text-sm">Công ty</label>
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      className="relative"
                    >
                      <Input
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="glassmorphism border-[#00E5FF]/30 text-white placeholder-white/50 focus:border-[#00E5FF] focus:ring-2 focus:ring-[#00E5FF]/20 transition-all duration-300"
                        placeholder="Nhập tên công ty"
                      />
                      <motion.div
                        className="absolute inset-0 rounded-lg border-2 border-[#00E5FF] opacity-0 pointer-events-none"
                        whileFocus={{ opacity: 0.3 }}
                      />
                    </motion.div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-white/80 text-sm">Tin nhắn *</label>
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      className="relative"
                    >
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        className="glassmorphism border-[#00E5FF]/30 text-white placeholder-white/50 focus:border-[#00E5FF] focus:ring-2 focus:ring-[#00E5FF]/20 transition-all duration-300 resize-none"
                        placeholder="Mô tả yêu cầu hoặc nhu cầu bảo mật của bạn..."
                      />
                      <motion.div
                        className="absolute inset-0 rounded-lg border-2 border-[#00E5FF] opacity-0 pointer-events-none"
                        whileFocus={{ opacity: 0.3 }}
                      />
                    </motion.div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#00E5FF] to-[#0A84FF] hover:from-[#0A84FF] hover:to-[#00E5FF] text-[#0A0A23] font-bold py-4 border-0 relative overflow-hidden group disabled:opacity-50"
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.5 }}
                    />
                    <span className="relative z-10 flex items-center justify-center space-x-2">
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 border-2 border-[#0A0A23] border-t-transparent rounded-full"
                          />
                          <span>Đang gửi...</span>
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          <span>Gửi Tin Nhắn</span>
                        </>
                      )}
                    </span>
                  </Button>
                </form>
              )}

              {/* Decorative Elements */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#00E5FF] opacity-30"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#00E5FF] opacity-30"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#00E5FF] opacity-30"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#00E5FF] opacity-30"></div>
            </div>

          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="glassmorphism rounded-2xl p-6 flex items-center space-x-4 group hover:border-opacity-60 transition-all duration-300 border border-transparent"
                    style={{ borderColor: `${info.color}40` }}
                  >
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center border-2 group-hover:border-opacity-100 transition-all duration-300"
                      style={{ borderColor: info.color }}
                    >
                      <IconComponent size={24} style={{ color: info.color }} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">{info.title}</h4>
                      <p className="text-white/70 text-sm">{info.value}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Business Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="glassmorphism rounded-2xl p-6"
            >
              <h4 className="font-bold text-white mb-4 font-['Orbitron']">Giờ Làm Việc</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/70">Thứ Hai - Thứ Sáu</span>
                  <span className="text-[#00E5FF]">09:00 - 18:00 (PST)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Thứ Bảy</span>
                  <span className="text-[#00E5FF]">10:00 - 16:00 (PST)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Chủ Nhật</span>
                  <span className="text-white/50">Nghỉ</span>
                </div>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <div className="flex justify-between">
                    <span className="text-white/70">Hỗ Trợ Khẩn Cấp</span>
                    <span className="text-[#FF3B30]">Có mặt 24/7</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Response Time Guarantee */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="glassmorphism rounded-2xl p-6 text-center"
            >
              <h4 className="font-bold text-white mb-4 font-['Orbitron']">Cam Kết Thời Gian Phản Hồi</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-2xl">⚡</span>
                  <span className="text-[#00E5FF] font-bold">24 Giờ</span>
                </div>
                <p className="text-white/70 text-sm">
                  Chúng tôi cam kết phản hồi mọi yêu cầu trong vòng 24 giờ vào ngày làm việc
                </p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
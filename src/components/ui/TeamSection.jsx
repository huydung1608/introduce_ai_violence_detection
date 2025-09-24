import { motion } from "framer-motion";
import { useState } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";


// Import local images
import sarahChenImg from "@/assets/image/Dung.jpg";
import marcusRodriguezImg from "@/assets/image/trinh.jpg";
import aishaPatelImg from "@/assets/image/tu.jpg";

const teamMembers = [
  {
    name: "Nguyễn Huy Dũng",
    role: "Web Developer",
    description:
      "Build ra Website giới thiệu dự án và website demo , có 6 tháng kinh nghiệm tại CMC và 6 tháng kinh nghiệm làm tại Beex Cloud Camera",
    image:
      sarahChenImg,
    expertise: ["Front_End","Back_End"],
    color: "#00E5FF",
  },
  {
    name: "Phạm Ngọc Trinh",
    role: "Machine learning",
    description:
      "Chưa xác định",
    image:
      marcusRodriguezImg,
    expertise: ["Chưa xác định"],
    color: "#0A84FF",
  },
  {
    name: "Nguyễn Xuân Tự ",
    role: "Machine learning",
    description:
      "Chưa xác định",
    image:
      aishaPatelImg,
    expertise: ["Chưa xác định"],
    color: "#FF2D92",
  },
];

export default function TeamSection() {
  const [flippedCard, setFlippedCard] = useState(null);

  const handleCardClick = (index) => {
    setFlippedCard(flippedCard === index ? null : index);
  };

  return (
    <section className="py-20 px-6 relative overflow-hidden bg-[#0d1117]">
      <div className="absolute inset-0 tech-lines opacity-5"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#FF2D92] font-['Orbitron']">
            Gặp gỡ đội ngũ chuyên gia
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Những bộ óc hàng đầu trong lĩnh vực AI, an ninh và khoa học dữ liệu
            cùng nhau kiến tạo tương lai an toàn hơn.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer"
              onClick={() => handleCardClick(index)}
            >
              <div className="relative w-full h-[420px] perspective-1000">
                <motion.div
                  className="relative w-full h-full"
                  animate={{ rotateY: flippedCard === index ? 180 : 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* FRONT */}
                  <div
                    className="absolute inset-0 w-full h-full rounded-3xl p-6 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#141e30] to-[#243b55] shadow-lg shadow-black/40 border border-white/10"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    {/* Neon Corners */}
                    <div className="absolute inset-0 pointer-events-none">
                      {/* Top-left */}
                      <div
                        className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 rounded-tl-lg"
                        style={{
                          borderColor: member.color,
                          boxShadow: `0 0 12px ${member.color}`,
                        }}
                      />
                      {/* Top-right */}
                      <div
                        className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 rounded-tr-lg"
                        style={{
                          borderColor: member.color,
                          boxShadow: `0 0 12px ${member.color}`,
                        }}
                      />
                      {/* Bottom-left */}
                      <div
                        className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 rounded-bl-lg"
                        style={{
                          borderColor: member.color,
                          boxShadow: `0 0 12px ${member.color}`,
                        }}
                      />
                      {/* Bottom-right */}
                      <div
                        className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 rounded-br-lg"
                        style={{
                          borderColor: member.color,
                          boxShadow: `0 0 12px ${member.color}`,
                        }}
                      />
                    </div>

                    <div className="relative mb-6">
                      <motion.div
                        className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4"
                        style={{
                          borderImage: `linear-gradient(45deg, ${member.color}, #ffffff30) 1`,
                        }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <ImageWithFallback
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                      {/* Glow */}
                      <div
                        className="absolute inset-0 rounded-full blur-2xl opacity-20"
                        style={{ backgroundColor: member.color }}
                      ></div>
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-2 font-['Orbitron']">
                      {member.name}
                    </h3>
                    <p className="text-sm mb-4 text-white/60">{member.role}</p>

                    <p className="text-xs text-white/50 group-hover:text-white/80 transition">
                      Click để xem chi tiết
                    </p>
                  </div>

                  {/* BACK */}
                  <div
                    className="absolute inset-0 w-full h-full rounded-3xl p-6 flex flex-col justify-center text-center bg-gradient-to-b from-[#243b55] to-[#141e30] border border-white/10 shadow-lg"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <h3 className="text-lg font-bold text-white mb-2 font-['Orbitron']">
                      {member.name}
                    </h3>
                    <p className="text-sm text-white/70 mb-4">{member.role}</p>
                    <p className="text-white/80 text-sm leading-relaxed mb-4">
                      {member.description}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {member.expertise.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 text-xs rounded-full border border-white/20 bg-white/5 text-white/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Company Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { number: "2+", label: "Năm kinh nghiệm tích lũy", color: "#00E5FF" },
            { number: "100+", label: "Bài báo nghiên cứu đã công bố", color: "#FF2D92" },
            { number: "25+", label: "Bằng sáng chế & đổi mới", color: "#FF3B30" },
          ].map((stat, i) => (
            <div
              key={i}
              className="glassmorphism rounded-2xl p-6 text-center shadow-md shadow-black/30"
            >
              <div
                className="text-3xl font-bold mb-2"
                style={{ color: stat.color }}
              >
                {stat.number}
              </div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

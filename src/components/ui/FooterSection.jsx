import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';

export default function FooterSection() {
  const socialLinks = [
    { icon: Facebook, href: "#", color: "#00E5FF" },
    { icon: Twitter, href: "#", color: "#0A84FF" },
    { icon: Linkedin, href: "#", color: "#FF2D92" },
    { icon: Github, href: "#", color: "#FF3B30" }
  ];

  const footerLinks = {
    product: [
      { label: "Features", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "API Documentation", href: "#" },
      { label: "Integration Guide", href: "#" }
    ],
    company: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press Kit", href: "#" },
      { label: "Contact", href: "#" }
    ],
    support: [
      { label: "Help Center", href: "#" },
      { label: "24/7 Support", href: "#" },
      { label: "System Status", href: "#" },
      { label: "Community", href: "#" }
    ],
    legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Security", href: "#" },
      { label: "Compliance", href: "#" }
    ]
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-t from-[#0A0A23] to-[#0A0A23]/90 border-t border-[#00E5FF]/20">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Tech Grid */}
        <div className="absolute inset-0 tech-lines opacity-10"></div>
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#00E5FF] rounded-full opacity-20"
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2]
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#FF2D92] font-['Orbitron'] mb-4">
                AI Violence Detection
              </h3>
              <p className="text-white/70 leading-relaxed">
                Protecting communities worldwide with cutting-edge AI technology that detects and prevents violence in real-time.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3 text-white/60">
                <Mail size={16} className="text-[#00E5FF]" />
                <span>contact@aiviolencedetection.com</span>
              </div>
              <div className="flex items-center space-x-3 text-white/60">
                <Phone size={16} className="text-[#0A84FF]" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-white/60">
                <MapPin size={16} className="text-[#FF2D92]" />
                <span>Silicon Valley, CA</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 rounded-full border-2 flex items-center justify-center group transition-all duration-300"
                    style={{ borderColor: `${social.color}40` }}
                    whileHover={{ 
                      scale: 1.1,
                      borderColor: social.color,
                      boxShadow: `0 0 20px ${social.color}40`
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <IconComponent 
                      size={18} 
                      style={{ color: social.color }}
                      className="group-hover:scale-110 transition-transform duration-300"
                    />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-bold text-white mb-6 font-['Orbitron'] capitalize">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href={link.href}
                      className="text-white/60 hover:text-[#00E5FF] transition-colors duration-300 text-sm"
                      whileHover={{ x: 5 }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="glassmorphism rounded-2xl p-8 mb-12"
        >
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h4 className="text-xl font-bold text-white mb-2 font-['Orbitron']">
                Stay Updated
              </h4>
              <p className="text-white/70">
                Get the latest updates on AI security technology and industry insights.
              </p>
            </div>
            <div className="flex space-x-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 glassmorphism border border-[#00E5FF]/30 rounded-lg text-white placeholder-white/50 focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/20 transition-all duration-300"
              />
              <motion.button
                className="px-6 py-3 bg-gradient-to-r from-[#00E5FF] to-[#0A84FF] text-[#0A0A23] font-bold rounded-lg hover:from-[#0A84FF] hover:to-[#00E5FF] transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white/60 text-sm">
              © 2025 AI Violence Detection. All rights reserved.
            </div>
            
            {/* Certifications */}
            <div className="flex items-center space-x-6 text-xs text-white/50">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-[#00E5FF] rounded border"></div>
                <span>SOC 2 Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-[#0A84FF] rounded border"></div>
                <span>ISO 27001</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-[#FF2D92] rounded border"></div>
                <span>GDPR Compliant</span>
              </div>
            </div>
            
            <div className="text-white/60 text-sm">
              Made with ❤️ for a safer world
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Glow Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00E5FF] via-[#FF2D92] to-[#FF3B30] opacity-50"></div>
    </footer>
  );
}

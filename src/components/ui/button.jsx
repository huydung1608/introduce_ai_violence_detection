export function Button({ children, className = "", size = "md", variant = "default", ...props }) {
  const sizeClasses = size === "sm"
    ? "px-4 py-2 text-sm"
    : size === "lg"
    ? "px-7 py-3.5 text-base"
    : "px-5 py-2.5 text-sm";

  const variants = {
    default: "bg-gradient-to-r from-[#00E5FF] to-[#0A84FF] text-[#0A0A23] hover:from-[#0A84FF] hover:to-[#00E5FF]",
    outline: "bg-transparent border-2 border-[#00E5FF] text-[#00E5FF] hover:bg-[#00E5FF]/10",
    ghost: "bg-transparent text-white hover:bg-white/10",
  };

  const base = "rounded-lg font-bold tracking-wide transition-all duration-300 shadow-lg shadow-[#00E5FF]/10 hover:shadow-[#00E5FF]/30";

  return (
    <button className={`${base} ${sizeClasses} ${variants[variant] || variants.default} ${className}`} {...props}>
      {children}
    </button>
  );
}

export default Button;



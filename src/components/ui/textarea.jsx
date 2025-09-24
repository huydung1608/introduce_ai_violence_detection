export function Textarea(props) {
  return (
    <textarea
      {...props}
      className={`px-4 py-2 rounded-lg bg-transparent border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/20 ${props.className || ''}`}
    />
  );
}

export default Textarea;



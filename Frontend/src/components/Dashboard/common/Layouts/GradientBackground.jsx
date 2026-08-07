const GradientBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0A0E1A]">
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[120px]" />
      <div className="absolute top-1/3 -right-32 w-[450px] h-[450px] bg-indigo-500/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-32 left-1/4 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[120px]" />

      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] via-transparent to-transparent" />
    </div>
  );
};

export default GradientBackground;
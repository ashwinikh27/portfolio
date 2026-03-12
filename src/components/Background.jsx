function Background({ children }) {
  return (
    <div className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">

      {/* left glow */}
      <div className="absolute w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl top-[-200px] left-[-200px]" />

      {/* right glow */}
      <div className="absolute w-[450px] h-[450px] bg-purple-500/20 rounded-full blur-3xl bottom-[-200px] right-[-200px]" />

      <div className="relative z-10">
        {children}
      </div>

    </div>
  );
}

export default Background;
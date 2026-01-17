import Image from "next/image";

export function Header() {
  return (
    <header className="relative z-10 p-6 flex flex-col items-center border-b border-cyan-900/30 bg-black/20 backdrop-blur-md">
      {/* The Logo from your public folder */}
      <div className="relative mb-3">
        <img 
          src="/logo.png" 
          alt="Zomi AI by Pete Logo" 
          className="h-20 w-auto drop-shadow-[0_0_15px_rgba(6,182,212,0.7)] transition-transform hover:scale-105"
        />
      </div>
      
      {/* The Brand Name */}
      <div className="text-center">
        <h1 className="text-2xl font-black tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 uppercase">
          Zomi AI by Pete
        </h1>
        <div className="flex items-center justify-center gap-2 mt-1">
          <span className="h-[1px] w-8 bg-cyan-900"></span>
          <p className="text-[10px] text-cyan-500/70 tracking-widest uppercase font-bold">
            Advanced Zomi Intelligence
          </p>
          <span className="h-[1px] w-8 bg-cyan-900"></span>
        </div>
      </div>
    </header>
  );
}
"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
      <section
        className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0a0a2e 0%, #0c1a4d 15%, #0e3080 30%, #1a5fbd 45%, #3B82F6 55%, #06B6D4 68%, #67e8f9 78%, #a5f3fc 88%, #e0f7ff 100%)",
        }}
      >
        {/* Icy top shimmer */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(6,182,212,0.35) 0%, transparent 60%)",
          }}
        />

        {/* Deep blue fire glow at bottom */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 110%, rgba(59,130,246,0.6) 0%, rgba(6,182,212,0.3) 30%, transparent 65%)",
          }}
        />

        {/* Subtle frost texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage:
              "repeating-linear-gradient(60deg, rgba(255,255,255,0.15) 0px, transparent 1px, transparent 40px, rgba(255,255,255,0.08) 41px)",
          }}
        />

        {/* Floating ice shards / flame sparks */}
        {[
          { top: "10%", left: "8%", size: 6, opacity: 0.6, blur: 1 },
          { top: "20%", left: "90%", size: 4, opacity: 0.5, blur: 0.5 },
          { top: "75%", left: "15%", size: 8, opacity: 0.45, blur: 1.5 },
          { top: "80%", left: "80%", size: 5, opacity: 0.55, blur: 1 },
          { top: "40%", left: "4%", size: 3, opacity: 0.4, blur: 0.5 },
          { top: "55%", left: "93%", size: 7, opacity: 0.5, blur: 1 },
          { top: "30%", left: "50%", size: 4, opacity: 0.3, blur: 0.5 },
          { top: "65%", left: "60%", size: 5, opacity: 0.35, blur: 1 },
          { top: "88%", left: "40%", size: 6, opacity: 0.4, blur: 1 },
          { top: "5%", left: "65%", size: 3, opacity: 0.5, blur: 0.5 },
        ].map((shard, i) => (
          <div
            key={i}
            className="absolute rounded-sm pointer-events-none"
            style={{
              top: shard.top,
              left: shard.left,
              width: shard.size * 2,
              height: shard.size * 3,
              opacity: shard.opacity,
              filter: `blur(${shard.blur}px)`,
              background:
                "linear-gradient(180deg, rgba(165,243,252,0.9), rgba(6,182,212,0.5))",
              transform: `rotate(${(i * 37) % 60 - 30}deg)`,
            }}
          />
        ))}

        {/* Central glow halo behind text */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: "480px",
            height: "480px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(6,182,212,0.25) 0%, rgba(59,130,246,0.15) 40%, transparent 70%)",
            filter: "blur(40px)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* COOL text */}
        <h1
          className="relative z-10 font-black tracking-[0.25em] select-none uppercase"
          style={{
            fontSize: "clamp(5rem, 20vw, 18rem)",
            lineHeight: 1,
            background:
              "linear-gradient(180deg, #e0f7ff 0%, #a5f3fc 20%, #06B6D4 45%, #3B82F6 65%, #1a3fa8 85%, #0a0a2e 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter:
              "drop-shadow(0 0 40px rgba(6,182,212,0.8)) drop-shadow(0 0 80px rgba(59,130,246,0.5)) drop-shadow(0 2px 4px rgba(0,0,30,0.6))",
          }}
        >
          COOL
        </h1>
      </section>
    </main>
  );
}
